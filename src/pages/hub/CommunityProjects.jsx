import {
  PiBrainDuotone,
  PiFlaskDuotone,
  PiHandHeartDuotone,
  PiMapPinDuotone,
  PiMapTrifoldDuotone,
} from 'react-icons/pi';
import HubPage from '../../components/hub/HubPage';
import Photo from '../../components/ui/Photo';
import { ArrowLink, Button, Eyebrow } from '../../components/ui/primitives';
import { isPlaceholder } from '../../data/facts';
import { communityProjects } from '../../data/hub';

const NOTE_ICONS = {
  labs: PiFlaskDuotone,
  chapters: PiHandHeartDuotone,
  ai: PiBrainDuotone,
  district: PiMapTrifoldDuotone,
};
const NOTE_TONES = ['orange', 'violet', 'blue', 'red'];
const STORY_TONES = ['orange', 'blue', 'violet'];

export default function CommunityProjects() {
  const { meta, hero, board, where, stories, closing } = communityProjects;

  return (
    <HubPage
      id="community-projects"
      meta={meta}
      hero={hero}
      actions={
        <>
          <Button href="#get-involved">{hero.primary}</Button>
          <Button href="#projects" variant="outline">
            {hero.secondary}
          </Button>
        </>
      }
      visual={
        // Three snapshots pinned up together, like the board below.
        <div className="cph">
          {hero.images.map((image, i) => (
            <figure key={image} className={`cph-shot cph-shot-${i}`} style={{ '--i': i }}>
              <span className="cph-pin" aria-hidden="true" />
              <Photo id={image} priority={i === 0} sizes={i === 0 ? '(min-width: 1024px) 380px, 62vw' : '200px'} />
            </figure>
          ))}
        </div>
      }
      closing={closing}
    >
      <section id="projects" className="board-wrap section-y" aria-labelledby="board-title" tabIndex={-1}>
        <div className="container-x">
          <Eyebrow accent="gold">{board.eyebrow}</Eyebrow>
          <h2 id="board-title" className="hub-title">
            {board.title}
          </h2>
          <ul className="board">
            {board.items.map((item, i) => {
              const Icon = NOTE_ICONS[item.id];
              return (
                <li key={item.id} className={`note accent-${NOTE_TONES[i]}`} data-reveal style={{ '--i': i }}>
                  <span className="note-pin" aria-hidden="true" />
                  <span className="note-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className="note-title">{item.title}</h3>
                  <p className="note-text">{item.text}</p>
                  <ArrowLink href={item.link.href} data-focus={item.link.focus} className="note-link">
                    {`${item.link.label} →`}
                  </ArrowLink>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="container-x where-band" aria-labelledby="where-title">
        <div className="where-band-inner" data-reveal>
          <h2 id="where-title" className="where-band-title">
            {where.eyebrow}
          </h2>
          <ul className="where-states">
            {where.states.map((state, i) => (
              <li key={state} style={{ '--i': i }}>
                <PiMapPinDuotone aria-hidden="true" />
                {state}
              </li>
            ))}
          </ul>
          <ArrowLink href="#impact" data-focus="map">{`${where.link} →`}</ArrowLink>
        </div>
      </section>

      <section className="container-x pstories section-y" aria-labelledby="pstories-title">
        <Eyebrow accent="gold">{stories.eyebrow}</Eyebrow>
        <h2 id="pstories-title" className="hub-title">
          {stories.title}
        </h2>
        <ul className="pstories-list">
          {stories.items.map((story, i) => (
            <li
              key={i}
              className={`pstory accent-${STORY_TONES[i % STORY_TONES.length]} ${isPlaceholder(story.title) ? 'is-pending' : ''}`}
              data-reveal
              style={{ '--i': i }}
            >
              <span className="pstory-place">{story.place}</span>
              <h3 className="pstory-title">{story.title}</h3>
              <p className="pstory-text">{story.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </HubPage>
  );
}
