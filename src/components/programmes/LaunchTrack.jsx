import { useRef, useState } from 'react';
import { PiRocketLaunchDuotone } from 'react-icons/pi';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import Photo from '../ui/Photo';
import { Eyebrow } from '../ui/primitives';

// "Idea to enterprise": a rocket travels the track as you scroll (across on desktop, down on
// phones), and each stage lights up as the rocket reaches it.
export default function LaunchTrack({ eyebrow, title, stages }) {
  const ref = useRef(null);
  const [reached, setReached] = useState(-1);
  useScrollProgress(ref, {
    start: 0.7,
    onChange: (p) => setReached(Math.min(stages.length - 1, Math.floor(p * stages.length + 0.35) - 1)),
  });

  return (
    <section id="stages" className="launch section-y" aria-labelledby="launch-title" tabIndex={-1}>
      <div className="container-x">
        <div className="launch-head">
          <Eyebrow accent="red">{eyebrow}</Eyebrow>
          <h2 id="launch-title" className="launch-title">
            {title}
          </h2>
        </div>

        <div ref={ref} className="launch-track">
          <span className="launch-line" aria-hidden="true">
            <span className="launch-line-fill" />
            <span className="launch-rocket">
              <PiRocketLaunchDuotone />
            </span>
          </span>
          <ol className="launch-stages">
            {stages.map((stage, i) => (
              <li
                key={stage.title}
                className={`launch-stage ${i <= reached ? 'is-reached' : ''}`}
                data-reveal
                style={{ '--i': i }}
              >
                <span className="launch-node" aria-hidden="true">
                  0{i + 1}
                </span>
                <figure className="launch-photo">
                  <Photo id={stage.image} sizes="(min-width: 1024px) 280px, (min-width: 640px) 60vw, 80vw" />
                </figure>
                <h3 className="launch-stage-title">{stage.title}</h3>
                <p className="launch-text">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
