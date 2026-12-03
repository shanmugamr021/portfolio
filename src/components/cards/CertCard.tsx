import type { Cert } from '../../data';
import { TiltCard } from '../ui/TiltCard';
import { delay } from '../ui/delay';

export function CertCard({ cert, index }: { cert: Cert; index: number }) {
  return (
    <TiltCard className="cert" style={delay(index)}>
      <span className="cert-code">{cert.code}</span>
      <h3>Microsoft Certified: {cert.name}</h3>
      <p className="muted">{cert.issuer} · Issued {cert.date}</p>
    </TiltCard>
  );
}
