import {intro,projects,pharmacy} from "@/content/portfolio";
import SpotlightGrid from "../ui/SpotlightGrid";
import ProjectCard from "../ui/ProjectCard";
import StockPreview from "../ui/StockPreview";

export default function Projects() {
  return <section id="work">
    <p className="label">My work</p><h2>Projects.</h2><p>{intro}</p>
    <SpotlightGrid>
      <article className="featured">
        <p className="status">{pharmacy.status}</p>
        <h3>{pharmacy.name}</h3><p>{pharmacy.description}</p>
        <div className="ledger"><StockPreview /></div>
        <h4>Scope</h4><ul className="scope">{pharmacy.scope.map(item => <li key={item}>{item}</li>)}</ul>
        <ul className="tags">{pharmacy.tags.map(tag => <li key={tag}>#{tag}</li>)}</ul>
      </article>
      {projects.map(project => <ProjectCard key={project.name} project={project} />)}
    </SpotlightGrid>
  </section>;
}
