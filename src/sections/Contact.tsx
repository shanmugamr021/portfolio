import { profile } from '../data';
import { ContactLink } from '../components/cards/ContactLink';
import { Scene } from '../components/cinema/Scene';
import { SplitText } from '../components/ui/SplitText';

const labels = { email: 'Email me', linkedin: 'LinkedIn', github: 'GitHub', resume: 'Download resume' } as const;

// Closing shot: the sculpture comes to centre, large, behind the black card.
export function Contact() {
  const links = (Object.keys(labels) as (keyof typeof labels)[]).filter((k) => profile.links[k]);
  return (
    <Scene id="contact" label="Contact" tone="yellow" align="center" anchor={[0.62, 0.4, 1.2, 21]} word="Hello">
      <div className="contact-card">
        <span className="contact-blob" aria-hidden="true" />
        <h2 className="reveal"><SplitText text="Let's build something great" highlight="great" /></h2>
        <p>Have a role or a project in mind? I'd like to hear about it.</p>
        <ul className="contact-links">
          {links.map((k) => <ContactLink key={k} label={labels[k]} href={profile.links[k]} />)}
        </ul>
      </div>
    </Scene>
  );
}
