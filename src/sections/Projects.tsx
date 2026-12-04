import { projects } from '../data';
import { ProjectCard } from '../components/cards/ProjectCard';
import { Scene } from '../components/cinema/Scene';
import { SplitText } from '../components/ui/SplitText';

export function Projects() {
  return (
    <Scene id="projects" label="Projects" tone="dark" align="left" anchor={[0.55, 0, 1.2, 11]} stage="fruit" word="Work"
      note="Ideas that have ripened.">
      <p className="eyebrow">Selected work</p>
      <h2 className="reveal"><SplitText text="Projects" /></h2>
      <div className="project-list">
        {projects.map((p, i) => <ProjectCard key={p.name} project={p} index={i} />)}
      </div>
    </Scene>
  );
}
