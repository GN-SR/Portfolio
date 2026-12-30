import {email} from "@/content/portfolio";

export default function Contact() {
  return <section id="contact">
    <p className="label">Get in Touch</p><h2>Contact.</h2>
    <p>For enquiries, email me directly.</p>
    <a href={"mailto:"+email}>{email}</a>
  </section>;
}
