import { PiEnvelopeSimpleDuotone, PiNewspaperClippingDuotone } from 'react-icons/pi';
import HubPage from '../../components/hub/HubPage';
import Photo from '../../components/ui/Photo';
import { ArrowLink, Button, Eyebrow } from '../../components/ui/primitives';
import { isPlaceholder } from '../../data/facts';
import { newsEvents } from '../../data/hub';

// A tear-off calendar page: two rings, a red header and the date.
function CalendarTop({ date, place }) {
  return (
    <span className="cal-top">
      <span className="cal-rings" aria-hidden="true">
        <span />
        <span />
      </span>
      <span className="cal-date">{date}</span>
      {place && <span className="cal-place">{place}</span>}
    </span>
  );
}

export default function NewsEvents() {
  const { meta, hero, events, newsroom, closing } = newsEvents;

  return (
    <HubPage
      id="news-and-events"
      meta={meta}
      hero={hero}
      actions={
        <>
          <Button href="#newsletter-email">{hero.primary}</Button>
          <Button href="#events" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        <div className="nwh">
          <figure className="nwh-photo">
            <Photo id={hero.image} priority sizes="(min-width: 1024px) 460px, 80vw" />
          </figure>
          <div className="nwh-cal" aria-hidden="true">
            <CalendarTop date={hero.next.date} />
            <span className="nwh-cal-title">{hero.next.title}</span>
          </div>
        </div>
      }
      closing={closing}
    >
      <section id="events" className="events section-y" aria-labelledby="events-title" tabIndex={-1}>
        <div className="container-x">
          <Eyebrow accent="red">{events.eyebrow}</Eyebrow>
          <h2 id="events-title" className="hub-title">
            {events.title}
          </h2>
          <ul className="events-list">
            {events.items.map((event, i) => (
              <li key={event.title} className="event" data-reveal style={{ '--i': i }}>
                <CalendarTop date={event.date} place={event.place} />
                <div className="event-body">
                  <h3 className="event-title">{event.title}</h3>
                  <p className="event-text">{event.text}</p>
                  <ArrowLink href={event.link.href} className="event-link">{`${event.link.label} →`}</ArrowLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="news" className="container-x newsroom-wrap" aria-labelledby="newsroom-title" tabIndex={-1}>
        <div className="newsroom" data-reveal>
          <span className="newsroom-icon" aria-hidden="true">
            <PiNewspaperClippingDuotone />
          </span>
          <div className="newsroom-copy">
            <Eyebrow accent="red">{newsroom.eyebrow}</Eyebrow>
            <h2 id="newsroom-title" className="newsroom-title">
              {newsroom.title}
            </h2>
            <p className="newsroom-body">{newsroom.body}</p>
            <p className="newsroom-media">
              <PiEnvelopeSimpleDuotone aria-hidden="true" />
              {newsroom.media.label}:{' '}
              <span className={isPlaceholder(newsroom.media.value) ? 'pending' : 'newsroom-media-value'}>
                {newsroom.media.value}
              </span>
            </p>
          </div>
          <Button href="#newsletter-email" variant="accent">
            {newsroom.cta}
          </Button>
        </div>
      </section>
    </HubPage>
  );
}
