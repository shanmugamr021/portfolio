import { profile } from '../data';
import { Scene } from '../components/cinema/Scene';
import { MagneticLink } from '../components/ui/MagneticLink';
import { SocialLinks } from '../components/ui/SocialLinks';
import { delay } from '../components/ui/delay';
import { HeroArt } from './HeroArt';

// Opening shot: half the tree reaches in from the left edge, then the text and the portrait.
export function Hero() {
  return (
    <Scene id="top" label="Hello" tone="light" align="wide" anchor={[-0.9, -0.15, 2, 0]} stage="hero"
      className="hero-scene"
      footer={<a className="scroll-cue" href="#services">Scroll down <span aria-hidden="true">↓</span></a>}
    >
      <div className="hero">
        <div className="hero-text">
          <p className="eyebrow rise" style={delay(0)}>{profile.title}</p>
          <h1>
            <span className="line"><span className="rise" style={delay(1)}>Hi, I'm</span></span>
            <span className="line"><span className="rise hl" style={delay(2)}>{profile.firstName}</span></span>
          </h1>
          <p className="lead rise" style={delay(4)}>{profile.intro}</p>
          <div className="hero-cta rise" style={delay(5)}>
            <MagneticLink href="#experience">See my experience</MagneticLink>
            <MagneticLink href="#contact" variant="ghost">Get in touch</MagneticLink>
            <MagneticLink href={profile.links.resume} variant="ghost" download={profile.resumeFileName}>Download resume</MagneticLink>
          </div>
          <div className="rise hero-foot" style={delay(6)}>
            <SocialLinks />
          </div>
        </div>
        <HeroArt />
      </div>
    </Scene>
  );
}
