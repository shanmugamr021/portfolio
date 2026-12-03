import type { Project } from '../../data';
import { ChipList } from '../ui/ChipList';
import { TiltCard } from '../ui/TiltCard';
import { delay } from '../ui/delay';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <TiltCard className="project wipe" style={delay(index)}>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <ChipList items={project.stack} small />
      {project.links?.map((l) => (
        <a key={l.href} className="project-link" href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label}
        </a>
      ))}
    </TiltCard>
  );
}
