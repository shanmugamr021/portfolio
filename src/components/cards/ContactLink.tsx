import { MagneticLink } from '../ui/MagneticLink';

export function ContactLink({ label, href }: { label: string; href: string }) {
  return (
    <li>
      <MagneticLink href={href} external={href.startsWith('http')}>{label}</MagneticLink>
    </li>
  );
}
