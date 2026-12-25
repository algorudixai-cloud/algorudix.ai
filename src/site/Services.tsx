import { section, site, type Service } from '../content';
import { Rise } from './Rise';

/** The services as a plain index: what it is, what it does for you, what it is built with. */
export function Services({ onOpen, onBook }: { onOpen: (s: Service) => void; onBook: () => void }) {
  const s = section('services');
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <div className="cols head">
          <Rise id="services-title" className="h2" text={s.heading} />
          {s.intro && <p className="lead" data-reveal>{s.intro}</p>}
        </div>
        <ul className="index">
          {site.services.map((svc) => (
            <li key={svc.id} className="index__row" data-reveal>
              <h3 className="h3"><button type="button" onClick={() => onOpen(svc)}>{svc.title}</button></h3>
              <p>{svc.summary}</p>
              <p className="small">{svc.tech.slice(0, 5).join(', ')}</p>
            </li>
          ))}
        </ul>
        {(s.body || s.cta_label) && (
          <div className="after" data-reveal>
            {s.body && <p>{s.body}</p>}
            {s.cta_label && <button type="button" className="btn" onClick={onBook}>{s.cta_label}</button>}
          </div>
        )}
      </div>
    </section>
  );
}
