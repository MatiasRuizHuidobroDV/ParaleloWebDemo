// Section heading: a small label over a giant word that scrolls in an endless loop.
// It stays still for reduced motion (see the CSS module).
import styles from './SectionTitle.module.css';

type Props = {
  word: string;
  color: string;
  /** Set to false when the section writes its own heading line. */
  showLabel?: boolean;
};

const COPIES = 2; // per half; one half must be wider than the screen
const SECONDS_PER_CHAR = 1.1; // keeps the speed similar for any word length

export default function SectionTitle({ word, color, showLabel = true }: Props) {
  const duration = COPIES * (word.length + 2) * SECONDS_PER_CHAR;

  return (
    <div className="relative z-10 text-center select-none">
      {showLabel && (
        <p className="text-sm font-bold uppercase tracking-[0.2em]" style={{ color }}>
          {word}
        </p>
      )}
      <h2 className="sr-only">{word}</h2>
      <div aria-hidden className={styles.strip}>
        {/* Two identical halves: sliding by -50% loops with no visible seam. */}
        <div className={styles.track} style={{ color, animationDuration: `${duration}s` }}>
          {Array.from({ length: COPIES * 2 }, (_, i) => (
            <span key={i} className="inline-flex items-center text-[20vw] font-bold uppercase leading-tight tracking-tight">
              {word}
              <span className="mx-[4vw] size-[0.13em] shrink-0 rounded-full bg-current" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
