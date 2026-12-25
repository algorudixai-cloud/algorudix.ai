import { section, site } from '../content';
import { Rise } from './Rise';

/** The platforms we build on, listed by what they are for. */
export function Tools({ onBook }: { onBook: () => void }) {
  const s = section('tools');
  const groups = [...new Set(site.technologies.map((t) => t.category))];
  if (!groups.length) return null;
  return (
    <section id="tools" className="section" aria-labelledby="tools-title">
      <div className="wrap">
        <div className="cols head">
          <Rise id="tools-title" className="h2" text={s.heading} />
          <div data-reveal>
            {s.intro && <p className="lead">{s.intro}</p>}
            {s.cta_label && <button type="button" className="link" onClick={onBook}>{s.cta_label}</button>}
          </div>
        </div>
        <div className="tools">
          {groups.map((g) => (
            <div key={g} data-reveal>
              <h3 className="small">{g}</h3>
              <ul>{site.technologies.filter((t) => t.category === g).map((t) => <li key={t.id}>{t.name}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
