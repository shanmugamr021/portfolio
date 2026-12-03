import { profile } from '../../data';
import { MagneticLink } from '../ui/MagneticLink';

export function ContactLink({ label, href }: { label: string; href: string }) {
  const isResume = href === profile.links.resume;
  return (
    <li>
      <MagneticLink href={href} external={href.startsWith('http') && !isResume} download={isResume ? profile.resumeFileName : undefined}>{label}</MagneticLink>
    </li>
  );
}
