import {email} from "@/content/portfolio";

export default function Contact() {
  return <section id="contact">
    <p className="label">Get in Touch</p><h2>Contact.</h2>
    <fieldset disabled>
      <label>Name<input type="text" /></label>
      <label>Email<input type="email" /></label>
      <label>Message<textarea rows={4} /></label>
      <button type="button" className="button">Send message</button>
    </fieldset>
    <a href={"mailto:"+email}>{email}</a>
  </section>;
}
