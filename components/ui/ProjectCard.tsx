import Image from "next/image";
import type {projects} from "@/content/portfolio";
import {asset} from "@/lib/asset";

export default function ProjectCard({project}: {project: typeof projects[number]}) {
  return <article>
    <Image src={asset(project.image)} width={800} height={500} alt={project.name+" project artwork"} />
    <div className="copy">
      <h3>{project.url ? <a href={project.url}>{project.name} <span aria-hidden="true">↗</span></a> : project.name}</h3>
      <p>{project.description}</p>
      <ul className="tags">{project.tags.map(tag => <li key={tag}>#{tag}</li>)}</ul>
    </div>
  </article>;
}
