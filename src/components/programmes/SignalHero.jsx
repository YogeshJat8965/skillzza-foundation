import Photo from '../ui/Photo';

// The AI for Impact pages share one hero: a photo under a scanning line, and a gold "signal"
// of dots and lines drawn over it. Each page draws its own shape: a leaf for sustainability,
// a heartbeat for health, a constellation for the fellows, a launch curve for the launchpad.
const PATTERNS = {
  leaf: [
    [
      [60, 340],
      [72, 250],
      [122, 170],
      [200, 112],
      [292, 76],
      [334, 70],
      [322, 150],
      [282, 230],
      [212, 298],
      [132, 334],
      [60, 340],
    ],
    [
      [60, 340],
      [160, 236],
      [250, 146],
    ],
  ],
  pulse: [
    [
      [10, 344],
      [92, 344],
      [112, 322],
      [130, 344],
      [162, 344],
      [182, 262],
      [204, 390],
      [226, 344],
      [272, 344],
      [290, 318],
      [308, 344],
      [390, 344],
    ],
  ],
  stars: [
    [
      [56, 306],
      [112, 222],
      [184, 254],
      [232, 162],
      [304, 194],
      [344, 98],
    ],
    [
      [232, 162],
      [252, 78],
      [344, 98],
    ],
  ],
  launch: [
    [
      [40, 362],
      [112, 334],
      [172, 284],
      [222, 222],
      [262, 152],
      [292, 82],
    ],
    [
      [266, 102],
      [292, 82],
      [306, 112],
    ],
  ],
};

const pathOf = (segments) => segments.map((seg) => `M${seg.map(([x, y]) => `${x} ${y}`).join(' L')}`).join(' ');

const dotsOf = (segments) => {
  const seen = new Set();
  return segments.flat().filter(([x, y]) => {
    const key = `${x},${y}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export default function SignalHero({ image, signal }) {
  const segments = PATTERNS[signal];
  return (
    <div className={`sig sig-${signal}`}>
      <span className="sig-grid" aria-hidden="true" />
      <figure className="sig-photo">
        <Photo id={image} priority sizes="(min-width: 1024px) 440px, 78vw" />
        <span className="sig-scan" aria-hidden="true" />
      </figure>
      <svg className="sig-net" viewBox="0 0 400 400" aria-hidden="true">
        <path className="sig-line" d={pathOf(segments)} pathLength="1" />
        {dotsOf(segments).map(([x, y], i) => (
          <circle key={`${x}-${y}`} className="sig-dot" cx={x} cy={y} r="5.5" style={{ '--i': i }} />
        ))}
      </svg>
    </div>
  );
}
