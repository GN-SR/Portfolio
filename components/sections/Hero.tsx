import {hero} from "@/content/portfolio";
import ResumeLink from "../ui/ResumeLink";

export default function Hero() {
  return <section className="hero">
    <p className="greeting">{hero.greeting}</p>
    <h1><span>{hero.title.slice(0,10)}</span>{" "}<em>{hero.title.slice(11)}</em></h1>
    <p className="lead">{hero.description}</p>
    <p className="current"><span>Current role</span>{hero.role}</p>
    <div className="actions"><a className="button" href="#work">View projects <span aria-hidden="true">↓</span></a><ResumeLink /></div>
  </section>;
}
