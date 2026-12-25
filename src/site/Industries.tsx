import { section, site } from '../content';
import { Rise } from './Rise';

/** Every industry at once, each with the jobs we would look at first. */
export function Industries({ onBook }: { onBook: () => void }) {
  const s = section('industries');
  if (!site.industries.length) return null;
  return (
    <section id="industries" className="section section--soft" aria-labelledby="industries-title">
      <div className="wrap">
        <div className="cols head">
          <Rise id="industries-title" className="h2" text={s.heading} />
          {s.intro && <p className="lead" data-reveal>{s.intro}</p>}
        </div>
        <ul className="inds">
          {site.industries.map((x) => (
            <li key={x.id} data-reveal>
              <h3 className="h3">{x.name}</h3>
              <ul>{x.use_cases.map((u) => <li key={u.label}>{u.label}</li>)}</ul>
              {x.impact && <p className="small">Example result: {x.impact}</p>}
            </li>
          ))}
          <li data-reveal className="inds__ask">
            <h3 className="h3">Something else?</h3>
            <p>Tell us what your team repeats, whatever the business.</p>
            {s.cta_label && <button type="button" className="link" onClick={onBook}>{s.cta_label}</button>}
          </li>
        </ul>
      </div>
    </section>
  );
}
