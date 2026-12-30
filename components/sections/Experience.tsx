import Image from "next/image";
import {basal, employment} from "@/content/portfolio";
import {asset} from "@/lib/asset";

export default function Experience() {
  const [intern] = basal;
  return <section id="experience">
    <p className="label">What I have done so far</p><h2>Work Experience.</h2>
    <div className="company">
      <h3><Image src={asset("/company/deloitte.png")} width={36} height={36} alt="" />Deloitte</h3>
      <ol>{employment.map(job => <li key={job.title}>
        <h4>{job.title}</h4><p>{job.date} <span aria-hidden="true">·</span> {job.detail}</p>
        <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
      </li>)}</ol>
    </div>
    <div className="company">
      <h3><Image src={asset(intern.icon)} width={36} height={36} alt="" />{intern.company_name}</h3>
      <ol><li><h4>{intern.title}</h4><p>{intern.date}</p>
        <ul>{intern.points.map(point => <li key={point}>{point}</li>)}</ul>
      </li></ol>
    </div>
  </section>;
}
