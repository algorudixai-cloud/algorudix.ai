import { section, site, type CaseStudy } from '../content';
import { CaseFigure } from './figures';
import { Rise } from './Rise';

/** Selected work: the first project large, the rest beside each other. */
export function Work({ onOpen }: { onOpen: (c: CaseStudy) => void }) {
  const s = section('work');
  const cases = site.case_studies;
  if (!cases.length) return null;
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <div className="cols head">
          <Rise id="work-title" className="h2" text={s.heading} />
          {s.intro && <p className="lead" data-reveal>{s.intro}</p>}
        </div>
        <div className="cases">
          {cases.map((c, i) => (
            <article key={c.id} className={`case${i === 0 ? ' case--lead' : ''}`} data-reveal aria-labelledby={`case-${c.id}`}>
              <CaseFigure c={c} />
              <div className="case__body">
                <h3 id={`case-${c.id}`} className="h3">{c.title}</h3>
                <p>{i === 0 ? c.description : c.tagline}</p>
                {i === 0 && c.results.length > 0 && <ul className="dots">{c.results.map((r) => <li key={r}>{r}</li>)}</ul>}
                {i > 0 && c.results[0] && <p className="case__result">{c.results[0]}</p>}
                <div className="case__links">
                  <button type="button" className="link" aria-label={`Read how it was done: ${c.title}`} onClick={() => onOpen(c)}>Read how it was done</button>
                  {c.url && <a className="link" href={c.url} target="_blank" rel="noopener noreferrer">See it live</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
