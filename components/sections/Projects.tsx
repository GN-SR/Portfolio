import {intro,projects,pharmacy} from "@/content/portfolio";
import ProjectCard from "../ui/ProjectCard";
import StockPreview from "../ui/StockPreview";

export default function Projects() {
  return <section id="work">
    <p className="label">My work</p><h2>Projects.</h2><p>{intro}</p>
    <div className="projects">
      <article className="featured">
        <p className="status">{pharmacy.status}</p>
        <h3>{pharmacy.name}</h3><p>{pharmacy.description}</p>
        <StockPreview />
        <h4>Scope</h4><ul>{pharmacy.scope.map(item => <li key={item}>{item}</li>)}</ul>
      </article>
      {projects.map(project => <ProjectCard key={project.name} project={project} />)}
    </div>
  </section>;
}
