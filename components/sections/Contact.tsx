import {email} from "@/content/portfolio";
import CopyEmail from "../contact/CopyEmail";

export default function Contact() {
  return <section id="contact">
    <p className="label">Get in Touch</p><h2>Contact.</h2>
    <p>For enquiries, email me directly.</p>
    <p className="address">{email}</p>
    <div className="actions"><a className="button" href={"mailto:"+email}>Email me</a><CopyEmail email={email} /></div>
  </section>;
}
