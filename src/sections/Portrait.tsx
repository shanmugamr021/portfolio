import { profile } from '../data';

// The cut-out photo. It stays still; only the 3D scene follows the mouse.
export function Portrait() {
  return (
    <div className="portrait">
      <div className="portrait-person">
        <img
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          width={900}
          height={1115}
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
