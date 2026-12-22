// Phulkari motifs, drawn as running stitches. Every stitched line carries
// pathLength=1 so a mask can "sew" it in from start to end.

const pts = (a) => a.map((p) => p.join(',')).join(' ');
const diamond = (r, cx = 0, cy = 0) => pts([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]]);
const star = (ro, ri, n = 8) => pts(Array.from({ length: n * 2 }, (_, i) => {
  const a = (Math.PI / n) * i - Math.PI / 2, r = i % 2 ? ri : ro;
  return [+(Math.cos(a) * r).toFixed(2), +(Math.sin(a) * r).toFixed(2)];
}));

// the lines of the bagh medallion, outermost first (the order they are sewn)
const LINES = [diamond(94), diamond(78), star(60, 27), diamond(40), star(22, 10)];
const BUDS = [[0, -86], [86, 0], [0, 86], [-86, 0]];          // tiny silk diamonds between the outer lines
const KNOTS = [[-56, -56], [56, -56], [56, 56], [-56, 56]];     // silk diamonds on the diagonals

export function Medallion({ id, className }) {
  return (
    <svg className={`med ${className || ''}`} viewBox="-100 -100 200 200" aria-hidden="true">
      <defs>
        <mask id={`sew-${id}`} maskUnits="userSpaceOnUse" x="-100" y="-100" width="200" height="200">
          {LINES.map((p, i) => <polygon key={i} className="sew" points={p} pathLength="1" fill="none" stroke="#fff" strokeWidth="9" />)}
        </mask>
      </defs>
      <g mask={`url(#sew-${id})`} className="thread">
        {LINES.map((p, i) => <polygon key={i} points={p} />)}
      </g>
      <g className="silk">
        {BUDS.map(([x, y], i) => <polygon key={i} points={diamond(5, x, y)} />)}
        {KNOTS.map(([x, y], i) => <polygon key={i} points={diamond(8, x, y)} />)}
        <polygon points={diamond(5)} />
      </g>
    </svg>
  );
}

// a woven border, like the edge of a phulkari dupatta
export function Border({ id, flip }) {
  return (
    <svg className={`bd${flip ? ' flip' : ''}`} aria-hidden="true">
      <defs>
        <pattern id={`bd-${id}`} width="24" height="26" patternUnits="userSpaceOnUse">
          <path className="b-line" d="M0 3H24M0 23H24" />
          <path className="b-line" d="M0 19L12 7L24 19" />
          <polygon className="b-silk" points="12,12 15.5,15.5 12,19 8.5,15.5" />
        </pattern>
      </defs>
      <rect width="100%" height="26" fill={`url(#bd-${id})`} />
    </svg>
  );
}
