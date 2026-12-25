import { useRef, type CSSProperties } from 'react';
import { section, site } from '../content';
import { useInView } from './hooks';
import { Rise } from './Rise';

const WEEKS = 10;
/** "Weeks 3–8" → [3, 8]; anything without numbers ("Ongoing") runs on past the last week. */
const span = (duration: string): [number, number] => {
  const n = (duration.match(/\d+/g) ?? []).map(Number);
  return n.length ? [n[0], n[1] ?? n[0]] : [WEEKS + 1, WEEKS + 2];
};

/** The plan of a project, drawn as a plan: five stages against ten weeks. */
export function Process() {
  const s = section('process');
  const ref = useRef<HTMLOListElement>(null);
  const on = useInView(ref);
  if (!site.process_steps.length) return null;
  return (
    <section id="process" className="section section--navy" aria-labelledby="process-title">
      <div className="wrap">
        <div className="cols head">
          <Rise id="process-title" className="h2" text={s.heading} />
          {s.intro && <p className="lead" data-reveal>{s.intro}</p>}
        </div>
        <div className="plan" data-ui>
          <div className="plan__weeks" aria-hidden="true">
            <span className="plan__label">Week</span>
            <span className="plan__scale">{Array.from({ length: WEEKS }, (_, i) => <span key={i}>{i + 1}</span>)}<span className="plan__on">Ongoing</span></span>
          </div>
          <ol ref={ref} className={on ? 'is-on' : ''}>
            {site.process_steps.map((st, i) => {
              const [a, b] = span(st.duration);
              return (
                <li key={st.id} className="stage" style={{ ['--i' as string]: i } as CSSProperties}>
                  <div className="stage__what"><h3 className="h3">{st.title}</h3><p>{st.summary}</p></div>
                  <div className="stage__track"><span className="stage__bar" style={{ gridColumn: `${a} / ${b + 1}` }}><span className="sr-only">{st.duration}</span></span></div>
                  <div className="stage__get"><p className="stage__when">{st.duration}</p>{st.deliverables.length > 0 && <p>{st.deliverables.join(', ')}</p>}</div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
