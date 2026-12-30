import { useState } from 'react';
import { PiGraduationCapFill, PiPauseFill, PiPlayFill } from 'react-icons/pi';
import { SiElevenlabs } from 'react-icons/si';
import { ecosystem } from '../../data/home';
import { prefersReducedMotion } from '../../lib/motion';
import Marquee from '../ui/Marquee';
import { Eyebrow } from '../ui/primitives';

// Partners as small cards on two slow rows drifting in opposite directions; each row stops on
// hover and one button pauses both (WCAG 2.2.2). Each card shows the partner's own logo (files in
// public/logos, from the brands' official artwork) with what they bring underneath; a symbol-only
// logo gets the name beside it. The university network has no single logo, so it gets a cap.
const LOGOS = {
  Canva: { src: '/logos/canva.svg', ratio: 80 / 30 },
  Adobe: { src: '/logos/adobe.svg', ratio: 54.42 / 14.34 },
  Microsoft: { src: '/logos/microsoft.svg', ratio: 1, symbol: true },
  AWS: { src: '/logos/aws.svg', ratio: 304 / 182 },
  Meta: { src: '/logos/meta.svg', ratio: 948 / 191 },
  ElevenLabs: { Icon: SiElevenlabs, symbol: true },
  NASSCOM: { src: '/logos/nasscom.svg', ratio: 132.25 / 20.82 },
  Lovable: { src: '/logos/lovable.png', ratio: 562 / 96 },
  'AI LifeBOT': { src: '/logos/ai-lifebot.svg', ratio: 226 / 48 }, // redrawn as vector from their logo
  '50+ Universities': { Icon: PiGraduationCapFill, symbol: true, tone: 'ec-icon-cap' },
};
const ACCENTS = ['red', 'blue', 'orange', 'violet', 'gold', 'navy'];
const mark = (name) => (/^\d/.test(name) ? name.split(' ')[0] : name[0]);

function Partner({ partner, accent }) {
  const logo = LOGOS[partner.name];
  const wordmark = logo && !logo.symbol;
  return (
    <div
      className={`ec-partner accent-${accent} ${wordmark ? 'has-wordmark' : ''}`}
      data-mark={logo ? undefined : mark(partner.name)}
    >
      {logo?.src && (
        <img
          src={logo.src}
          alt=""
          className={logo.symbol ? 'ec-symbol' : 'ec-logo'}
          style={{ aspectRatio: logo.ratio }}
          loading="lazy"
          decoding="async"
        />
      )}
      {logo?.Icon && <logo.Icon className={`ec-symbol ec-icon ${logo.tone ?? ''}`} aria-hidden="true" />}
      <span className="ec-text">
        <span className={`ec-name ${wordmark ? 'sr-only' : ''}`}>{partner.name}</span>
        <span className="ec-category">{partner.category}</span>
      </span>
    </div>
  );
}

export default function Ecosystem() {
  const [paused, setPaused] = useState(prefersReducedMotion);

  return (
    <section id={ecosystem.id} className="ec" aria-labelledby="ecosystem-title">
      <div className="container-x ec-head">
        <div>
          <Eyebrow accent="gold">{ecosystem.eyebrow}</Eyebrow>
          <h2 id="ecosystem-title" className="ec-title" data-reveal>
            {ecosystem.title}
          </h2>
        </div>
        <div className="ec-side">
          <p className="ec-body" data-reveal style={{ '--i': 1 }}>
            {ecosystem.body}
          </p>
          <button
            type="button"
            className="ec-toggle"
            aria-label={paused ? 'Play the partner strip' : 'Pause the partner strip'}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <PiPlayFill aria-hidden="true" /> : <PiPauseFill aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="ec-rows">
        {[0, 1].map((row) => {
          const half = Math.ceil(ecosystem.partners.length / 2);
          return (
            <Marquee
              key={row}
              duration={42}
              reverse={row === 1}
              hoverPause
              className={`ec-strip ${paused ? 'is-paused' : ''}`}
            >
              {ecosystem.partners.slice(row * half, (row + 1) * half).map((p, i) => (
                <Partner key={p.name} partner={p} accent={ACCENTS[(row * half + i) % ACCENTS.length]} />
              ))}
            </Marquee>
          );
        })}
      </div>
    </section>
  );
}
