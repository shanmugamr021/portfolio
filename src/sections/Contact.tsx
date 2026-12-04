import { profile } from '../data';
import { ContactLink } from '../components/cards/ContactLink';
import { CopyEmail } from '../components/cards/CopyEmail';
import { Scene } from '../components/cinema/Scene';
import { SplitText } from '../components/ui/SplitText';

const labels = { email: 'Email me', linkedin: 'LinkedIn', github: 'GitHub', resume: 'Download resume' } as const;

// Closing shot: the black card beside the full tree.
export function Contact() {
  const links = (Object.keys(labels) as (keyof typeof labels)[]).filter((k) => profile.links[k]);
  return (
    <Scene id="contact" label="Contact" tone="yellow" align="center" anchor={[0.5, 0.15, 1.85, 21]} stage="next" word="Hello">
      <div className="contact-card">
        <span className="contact-blob" aria-hidden="true" />
        <h2 className="reveal"><SplitText text="Let's build something great" highlight="great" /></h2>
        <p>Have a role or a project in mind? I'd like to hear about it.</p>
        <p className="contact-next">The next chapter could be one we build together.</p>
        <ul className="contact-links">
          {links.map((k) => <ContactLink key={k} label={labels[k]} href={profile.links[k]} />)}
        </ul>
        <CopyEmail mailto={profile.links.email} />
      </div>
    </Scene>
  );
}
