"use client";

import {useRef, useState, useSyncExternalStore, type FormEvent} from "react";
import {fields, validate, deliver, type Errors} from "@/lib/contact";

const subscribe = () => () => {};
const timeout = new Error("Timeout");

export default function ContactForm() {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const busy = useRef(false);
  const [sending,setSending] = useState(false);
  const [errors,setErrors] = useState<Errors>({});
  const [status,setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    const read = (key:string) => String(data.get(key) ?? "").trim();
    const values = {name:read("name"), email:read("email"), message:read("message")};
    const issues = validate(values);
    const address = form.elements.namedItem("email") as HTMLInputElement;
    if (address.validity.typeMismatch) issues.email = "Enter a valid email address.";
    setErrors(issues);
    const first = fields.find(field => issues[field.name]);
    if (first) {
      setStatus("Check the highlighted fields.");
      (form.elements.namedItem(first.name) as HTMLElement).focus();
      return;
    }

    busy.current = true;
    setSending(true);
    setStatus("Sending…");
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const result = await Promise.race([deliver(values), new Promise<never>((_,reject) => {
        timer = setTimeout(() => reject(timeout),15000);
      })]);
      setStatus(result);
      form.reset();
    } catch (error) {
      if (error === timeout) setStatus("Delivery could not be confirmed. Please check before retrying.");
      else if ((error as {status?:number})?.status === 429) setStatus("Too many requests. Please wait before retrying.");
      else setStatus("Message could not be sent. Try again or use the email link below.");
    } finally {
      clearTimeout(timer);
      busy.current = false;
      setSending(false);
    }
  }

  return <form noValidate onSubmit={submit}>
    <fieldset disabled={!ready || sending} aria-label="Contact details">
      {fields.map(({name,label,maxLength}) => {
        const attrs = {id:name,name,maxLength,required:true,"aria-invalid":!!errors[name],
          "aria-describedby":errors[name] ? name+"-error" : undefined};
        return <div className={name} key={name}>
          <label htmlFor={name}>{label}</label>
          {name === "message" ? <textarea {...attrs} minLength={10} rows={4} /> :
            <input {...attrs} type={name === "email" ? "email" : "text"} autoComplete={name} />}
          {errors[name] && <span id={name+"-error"}>{errors[name]}</span>}
        </div>;
      })}
      <input name="website" hidden tabIndex={-1} autoComplete="off" />
      <button type="submit" className="button" disabled={!ready || sending}>
        {sending ? "Sending…" : "Send message"}
      </button>
    </fieldset>
    <p role="status" aria-live="polite">{status}</p>
    <noscript>Use the email link below to get in touch.</noscript>
  </form>;
}
