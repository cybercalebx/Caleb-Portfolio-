import ProjectExplorer from "./ProjectExplorer";
import { PROJECTS } from "@/lib/content";

export default function Projects() {
  const { shield, umuco, lab, ledger, veyra } = PROJECTS;
  return (
    <section id="work" className="work" data-tone="light" aria-labelledby="work-title">
      <div className="section-head">
        <p className="kicker mono" data-reveal>
          <span>03</span> Selected work
        </p>
        <h2 id="work-title" className="display" data-reveal>
          Built, shipped and live on the web.
        </h2>
        <p className="section-intro" data-reveal>
          Security tools, training environments and commercial websites. Pick a project to see it: every preview is the real site, running live, or a
          screenshot taken from the running project.
        </p>
      </div>
      <ProjectExplorer projects={[shield, umuco, lab, ledger, veyra]} />
    </section>
  );
}
