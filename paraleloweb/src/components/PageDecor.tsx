import { PARALELO_COLORS } from '../constants';

// Decorative blotches and shapes that run down the whole page, behind every section.
// It starts below the full-screen video intro.
// Positions are percentages of that height so they spread out at any length.
type Shape = {
  kind: 'blob' | 'ring' | 'diamond' | 'dot';
  top: string;
  left?: string;
  right?: string;
  size: number;
  color: string;
  opacity: number;
  anim: 'hero-float' | 'hero-float-alt';
};

const { cyan, pink, gold, blue, red } = PARALELO_COLORS;

const SHAPES: Shape[] = [
  { kind: 'blob', top: '3%', left: '-4%', size: 420, color: cyan, opacity: 0.52, anim: 'hero-float-alt' },
  { kind: 'blob', top: '10%', right: '-6%', size: 520, color: pink, opacity: 0.58, anim: 'hero-float' },
  { kind: 'dot', top: '16%', left: '46%', size: 130, color: gold, opacity: 0.28, anim: 'hero-float' },
  { kind: 'diamond', top: '8%', right: '10%', size: 64, color: blue, opacity: 0.35, anim: 'hero-float-alt' },
  { kind: 'dot', top: '20%', left: '8%', size: 48, color: red, opacity: 0.22, anim: 'hero-float' },

  { kind: 'blob', top: '30%', left: '-8%', size: 460, color: gold, opacity: 0.5, anim: 'hero-float' },
  { kind: 'ring', top: '34%', right: '6%', size: 150, color: cyan, opacity: 0.35, anim: 'hero-float-alt' },
  { kind: 'blob', top: '44%', right: '-8%', size: 480, color: blue, opacity: 0.36, anim: 'hero-float-alt' },
  { kind: 'diamond', top: '40%', left: '12%', size: 52, color: pink, opacity: 0.45, anim: 'hero-float' },

  { kind: 'blob', top: '56%', left: '-6%', size: 440, color: pink, opacity: 0.52, anim: 'hero-float-alt' },
  { kind: 'dot', top: '60%', right: '14%', size: 70, color: gold, opacity: 0.3, anim: 'hero-float' },
  { kind: 'ring', top: '66%', left: '10%', size: 110, color: blue, opacity: 0.3, anim: 'hero-float' },

  { kind: 'blob', top: '74%', right: '-6%', size: 500, color: cyan, opacity: 0.5, anim: 'hero-float' },
  { kind: 'diamond', top: '80%', left: '8%', size: 60, color: red, opacity: 0.3, anim: 'hero-float-alt' },
  { kind: 'blob', top: '88%', left: '30%', size: 420, color: gold, opacity: 0.4, anim: 'hero-float-alt' },
  { kind: 'ring', top: '92%', right: '12%', size: 130, color: pink, opacity: 0.4, anim: 'hero-float' },
  { kind: 'blob', top: '0%', left: '30%', size: 360, color: blue, opacity: 0.34, anim: 'hero-float' },
  { kind: 'blob', top: '22%', left: '55%', size: 380, color: cyan, opacity: 0.4, anim: 'hero-float-alt' },
  { kind: 'blob', top: '38%', left: '38%', size: 400, color: pink, opacity: 0.4, anim: 'hero-float' },
  { kind: 'blob', top: '52%', right: '20%', size: 360, color: gold, opacity: 0.42, anim: 'hero-float-alt' },
  { kind: 'blob', top: '66%', left: '40%', size: 420, color: blue, opacity: 0.34, anim: 'hero-float' },
  { kind: 'blob', top: '82%', right: '25%', size: 380, color: pink, opacity: 0.46, anim: 'hero-float-alt' },
  { kind: 'dot', top: '28%', right: '30%', size: 56, color: pink, opacity: 0.35, anim: 'hero-float-alt' },
  { kind: 'dot', top: '48%', left: '4%', size: 90, color: cyan, opacity: 0.25, anim: 'hero-float' },
  { kind: 'dot', top: '72%', right: '4%', size: 60, color: red, opacity: 0.22, anim: 'hero-float-alt' },
  { kind: 'ring', top: '14%', left: '30%', size: 90, color: gold, opacity: 0.4, anim: 'hero-float' },
  { kind: 'ring', top: '52%', left: '48%', size: 70, color: red, opacity: 0.25, anim: 'hero-float-alt' },
  { kind: 'diamond', top: '24%', right: '4%', size: 44, color: gold, opacity: 0.4, anim: 'hero-float' },
  { kind: 'diamond', top: '58%', right: '8%', size: 56, color: cyan, opacity: 0.35, anim: 'hero-float-alt' },
  { kind: 'diamond', top: '90%', left: '16%', size: 48, color: blue, opacity: 0.3, anim: 'hero-float' },
];

export default function PageDecor() {
  return (
    <div aria-hidden className="absolute inset-x-0 bottom-0 top-[100svh] overflow-hidden pointer-events-none z-0">
      {SHAPES.map((s, i) => {
        const base: React.CSSProperties = {
          top: s.top,
          left: s.left,
          right: s.right,
          width: s.size,
          height: s.size,
          opacity: s.opacity,
        };
        if (s.kind === 'blob') {
          return (
            <div
              key={i}
              className={`absolute rounded-full ${s.anim}`}
              // A gradient instead of a blur filter, which left faint rings.
              style={{
                ...base,
                scale: 1.25,
                background: `radial-gradient(closest-side, ${s.color}, ${s.color}b3 35%, ${s.color}40 70%, ${s.color}00)`,
              }}
            />
          );
        }
        if (s.kind === 'dot') {
          return (
            <div
              key={i}
              className={`absolute rounded-full ${s.anim}`}
              style={{ ...base, backgroundColor: s.color }}
            />
          );
        }
        if (s.kind === 'ring') {
          return (
            <div
              key={i}
              className={`absolute rounded-full border-4 ${s.anim}`}
              style={{ ...base, borderColor: s.color }}
            />
          );
        }
        return (
          <div
            key={i}
            className={`absolute border-4 rotate-45 ${s.anim}`}
            style={{ ...base, borderColor: s.color }}
          />
        );
      })}
    </div>
  );
}
