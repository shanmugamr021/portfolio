import { certifications, education } from '../data';
import { CertCard } from '../components/cards/CertCard';
import { EducationItem } from '../components/cards/EducationItem';
import { Scene } from '../components/cinema/Scene';
import { SplitText } from '../components/ui/SplitText';

export function Credentials() {
  return (
    <Scene label="Certifications and education" tone="cream" align="wide" anchor={[0.86, 2, 0.45, 19]} word="Learn">
      <p className="eyebrow">Credentials</p>
      <h2 className="reveal"><SplitText text="Certifications and education" highlight="education" /></h2>
      <div className="credentials">
        <div className="certs">
          {certifications.map((c, i) => <CertCard key={c.code} cert={c} index={i} />)}
        </div>
        <ul className="edu">
          {education.map((e, i) => <EducationItem key={e.degree} item={e} index={i} />)}
        </ul>
      </div>
    </Scene>
  );
}
