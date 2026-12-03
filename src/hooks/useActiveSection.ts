import { useEffect, useState } from 'react';
import { onScene } from '../components/cinema/sceneEvents';

// The nav item for the scene nearest the middle of the screen, matched by its label.
export function useActiveSection(sections: readonly { id: string; label: string }[]) {
  const [active, setActive] = useState('');
  useEffect(
    () =>
      onScene(({ label }) => {
        const match = sections.find((s) => label.startsWith(s.label) || (s.id === 'experience' && label.startsWith('Certifications')));
        setActive(match?.id ?? '');
      }),
    [sections],
  );
  return active;
}
