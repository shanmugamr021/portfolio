import { profile, sections } from '../../data';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MagneticLink } from '../ui/MagneticLink';
import { Brand } from './Brand';
import { NavLink } from './NavLink';

export function Nav() {
  const active = useActiveSection(sections);
  return (
    <header className="nav">
      <Brand name={profile.name} />
      <nav aria-label="Primary">
        <ul>
          {sections.map((s) => <NavLink key={s.id} id={s.id} label={s.label} active={active === s.id} />)}
        </ul>
      </nav>
      <div className="nav-cta">
        <MagneticLink href="#contact" variant="small">Hire me</MagneticLink>
      </div>
    </header>
  );
}
