import { PiCheckBold, PiStudentDuotone } from 'react-icons/pi';
import HubPage from '../../components/hub/HubPage';
import Photo from '../../components/ui/Photo';
import { ArrowLink, Button, Eyebrow } from '../../components/ui/primitives';
import { isPlaceholder } from '../../data/facts';
import { howToApply } from '../../data/hub';
import { getProgramme } from '../../data/programmes';

export default function HowToApply() {
  const { meta, hero, eligibility, steps, closing } = howToApply;
  const padhoAage = getProgramme('padho-aage');

  return (
    <HubPage
      id="how-to-apply"
      meta={meta}
      hero={hero}
      actions={
        <>
          <Button href="#apply-scholarship">{hero.primary}</Button>
          <Button href="#eligibility" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        // Students on results day, with the scholarship's "up to 90%" drawn round in a ring.
        <div className="schh">
          <figure className="schh-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 440px, 78vw" />
          </figure>
          <div className="schh-badge" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <circle className="schh-track" cx="60" cy="60" r="52" />
              <circle className="schh-ring" cx="60" cy="60" r="52" pathLength="1" />
            </svg>
            <span className="schh-badge-copy">
              <small>{hero.badge.prefix}</small>
              <strong>
                {hero.badge.value}
                {hero.badge.unit}
              </strong>
              <small>{hero.badge.label}</small>
            </span>
          </div>
        </div>
      }
      closing={{ ...closing, tone: 'violet', href: '#apply-scholarship' }}
      next={padhoAage}
    >
      <section id="eligibility" className="elig section-y" aria-labelledby="elig-title" tabIndex={-1}>
        <div className="container-x elig-grid">
          <div>
            <Eyebrow accent="violet">{eligibility.eyebrow}</Eyebrow>
            <h2 id="elig-title" className="hub-title">
              {eligibility.title}
            </h2>
            <ul className="elig-list">
              {eligibility.items.map((item, i) => (
                <li
                  key={item.text}
                  className={`elig-item ${item.pending ? 'is-pending' : ''}`}
                  data-reveal
                  style={{ '--i': i }}
                >
                  <span className="elig-check" aria-hidden="true">
                    {!item.pending && <PiCheckBold />}
                  </span>
                  <span className="elig-text">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="elig-girls" data-reveal>
            <PiStudentDuotone aria-hidden="true" className="elig-girls-icon" />
            <p>{eligibility.girls.text}</p>
            <ArrowLink href={padhoAage.path}>{`${eligibility.girls.link} →`}</ArrowLink>
          </aside>
        </div>
      </section>

      <section id="apply" className="apply section-y" aria-labelledby="apply-title" tabIndex={-1}>
        <div className="container-x">
          <Eyebrow accent="violet">{steps.eyebrow}</Eyebrow>
          <h2 id="apply-title" className="hub-title">
            {steps.title}
          </h2>
          {/* An application ticket: four stops, torn along dotted lines, stamped when it arrives. */}
          <div className="ticket" data-reveal>
            <span className="ticket-stamp" aria-hidden="true">
              {steps.stamp}
            </span>
            <ol className="ticket-steps">
              {steps.items.map((step, i) => (
                <li key={step.title} className="ticket-step" style={{ '--i': i }}>
                  <span className="ticket-num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3 className="ticket-title">{step.title}</h3>
                  <p className="ticket-text">{step.text}</p>
                  {step.detail && (
                    <p className={`ticket-detail ${isPlaceholder(step.detail) ? 'is-pending' : ''}`}>{step.detail}</p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </HubPage>
  );
}
