import { Blossoms } from './Blossoms';
import { Breeze } from './Breeze';
import { Butterflies } from './Butterflies';
import { Cloud } from './Cloud';
import { Fireflies } from './Fireflies';
import { Fruit } from './Fruit';
import { Ground } from './Ground';
import { Medals } from './Medals';
import { Nest } from './Nest';
import type { Materials } from './palette';
import { Part } from './Part';
import { Rain } from './Rain';
import { Roots } from './Roots';
import { Seed } from './Seed';
import { clusters } from './shape';
import { Sparks } from './Sparks';
import { Sprout } from './Sprout';
import type { Growth } from './stages';
import { Tree } from './Tree';

// The whole plant on its mound, with whatever this shot adds to it.
export function Plant({ m, growth }: { m: Materials; growth: () => Growth }) {
  const has = (key: keyof Growth) => () => !!growth()[key];
  return (
    <group position={[0, -1.75, 0]}>
      <Ground m={m} />
      <Part show={has('seed')}><Seed m={m} /></Part>
      <Part show={has('sprout')}><Sprout m={m} /></Part>
      <Tree m={m} growth={growth} />
      <Part show={has('roots')}><Roots m={m} /></Part>
      <Part show={has('blossom')}><Blossoms m={m} at={clusters} /></Part>
      <Part show={has('fruit')}><Fruit m={m} /></Part>
      <Breeze active={has('rooted')}>
        <Part show={has('medals')}><Medals m={m} /></Part>
        <Part show={has('fireflies')} position={[0, 2, 0.8]}><Fireflies m={m} /></Part>
      </Breeze>
      <Part show={has('nest')} position={[0.85, 1.55, 0.55]}><Nest m={m} /></Part>
      <Part show={has('cloud')} position={[1.35, 3.4, 0.2]}>
        <group scale={0.42}><Cloud m={m} /></group>
      </Part>
      <Part show={has('rain')} position={[0, 4, 0.2]}><Rain m={m} /></Part>
      <Part show={has('sparks')} position={[0, 2, 0.2]}><Sparks m={m} /></Part>
      <Part show={has('butterflies')} position={[0, 2, 1.1]}><Butterflies m={m} /></Part>
    </group>
  );
}
