import { PiRocketLaunchDuotone } from 'react-icons/pi';
import { Eyebrow } from '../ui/primitives';

// Numbered steps for the AI for Impact pages. "row" lays them side by side on a dashed line;
// "ladder" climbs from bottom left to top right, with a rocket waiting at the top.
export default function AiSteps({ id, eyebrow, title, items, variant = 'row' }) {
  return (
    <section id={id} className={`asteps asteps-${variant} section-y`} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <div className="container-x">
        <div className="asteps-head">
          <Eyebrow accent="navy">{eyebrow}</Eyebrow>
          <h2 id={`${id}-title`} className="asteps-title">
            {title}
          </h2>
        </div>
        <div className="asteps-body">
          {variant === 'ladder' && (
            <span className="asteps-rocket" aria-hidden="true" data-reveal>
              <PiRocketLaunchDuotone />
            </span>
          )}
          <ol className="asteps-list">
            {items.map((step, i) => (
              <li key={step.title} className="astep" data-reveal style={{ '--i': i }}>
                <span className="astep-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="astep-title">{step.title}</h3>
                <p className="astep-text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
