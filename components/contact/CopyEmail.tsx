"use client";
import {useState, useSyncExternalStore} from "react";

const subscribe = () => () => {};

export default function CopyEmail({email}: {email: string}) {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [message, setMessage] = useState("");
  if (!ready) return null;
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email address copied");
    } catch {
      setMessage("Couldn’t copy. Select the address above.");
    }
  }
  return <>
    <button type="button" className="ghost" onClick={copy}>Copy email</button>
    <span role="status">{message}</span>
  </>;
}
