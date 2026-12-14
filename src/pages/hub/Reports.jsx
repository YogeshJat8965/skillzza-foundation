import HubPage from '../../components/hub/HubPage';
import { ArrowLink, Button, Eyebrow } from '../../components/ui/primitives';
import { isPlaceholder } from '../../data/facts';
import { reports } from '../../data/hub';

// A report cover drawn in CSS: the foundation's mark, the title and the year.
function Cover({ title, year, tone, className = '' }) {
  return (
    <span className={`cover cover-${tone} ${className}`} aria-hidden="true">
      <span className="cover-brand">Skillzza Foundation</span>
      <span className="cover-title">{title}</span>
      <span className="cover-year">{year}</span>
    </span>
  );
}

export default function Reports() {
  const { meta, hero, publications, quote, transparency, closing } = reports;
  const shelf = publications.items.slice(0, 3);

  return (
    <HubPage
      id="reports"
      meta={meta}
      hero={hero}
      actions={
        <>
          <Button href="#enquire" data-focus="report">
            {hero.primary}
          </Button>
          <Button href="#transparency" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        <div className="rph">
          {shelf.map((item, i) => (
            <Cover key={item.id} {...item} className={`rph-cover rph-cover-${i}`} />
          ))}
        </div>
      }
      closing={{ ...closing, href: '#newsletter-email' }}
    >
      <section id="publications" className="pubs section-y" aria-labelledby="pubs-title" tabIndex={-1}>
        <div className="container-x">
          <Eyebrow accent="navy">{publications.eyebrow}</Eyebrow>
          <h2 id="pubs-title" className="hub-title">
            {publications.title}
          </h2>
          <ul className="pubs-list">
            {publications.items.map((item, i) => (
              <li key={item.id} id={item.id} className="pub" data-reveal style={{ '--i': i }} tabIndex={-1}>
                <Cover {...item} className="pub-cover" />
                <div className="pub-body">
                  <h3 className="pub-title">{item.title}</h3>
                  <p className={`pub-status ${item.status === 'On request' ? 'is-open' : ''}`}>{item.status}</p>
                  {item.note && <p className="pub-note">{item.note}</p>}
                  <ArrowLink
                    href={item.cta?.href ?? '#enquire'}
                    data-focus={item.cta?.focus ?? 'report'}
                    className="pub-link"
                  >
                    {`${item.cta?.label ?? publications.request} →`}
                  </ArrowLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x rquote" aria-labelledby="rquote-title">
        <div className="rquote-inner" data-reveal>
          <h2 id="rquote-title" className="rquote-title">
            {quote.title}
          </h2>
          <p className="rquote-body">{quote.body}</p>
        </div>
      </section>

      <section id="transparency" className="transp section-y" aria-labelledby="transp-title" tabIndex={-1}>
        <div className="container-x">
          <Eyebrow accent="navy">{transparency.eyebrow}</Eyebrow>
          <h2 id="transp-title" className="hub-title">
            {transparency.title}
          </h2>
          <dl className="transp-list">
            {transparency.rows.map((row, i) => (
              <div
                key={row.id}
                id={row.id === 'board' || row.id === 'grievance' ? row.id : undefined}
                className="transp-row"
                data-reveal
                style={{ '--i': i }}
                tabIndex={-1}
              >
                <dt className="transp-label">{row.label}</dt>
                <dd className="transp-value">
                  {row.value && (
                    <span className={isPlaceholder(row.value) ? 'pending' : 'transp-plain'}>{row.value}</span>
                  )}
                  {row.note && <span className="transp-note">{row.note}</span>}
                  {row.link && <ArrowLink href={row.link.href}>{`${row.link.label} →`}</ArrowLink>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </HubPage>
  );
}
