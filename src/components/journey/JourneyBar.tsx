import { chapterId, chapters } from './chapters';

// A small timeline under each role: where we are in the story, and a jump to any chapter.
export function JourneyBar({ current }: { current: number }) {
  return (
    <nav className="journey" aria-label="Career chapters">
      <ol>
        {chapters.map((c, i) => (
          <li key={c.org} className={i <= current ? 'done' : ''}>
            <a href={`#${chapterId(i)}`} aria-current={i === current ? 'step' : undefined} title={c.org}>
              <span className="journey-year">{c.year}</span>
              <span className="journey-word">{c.word}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
