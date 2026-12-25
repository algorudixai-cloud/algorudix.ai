import { section, site } from '../content';
import { Rise } from './Rise';

/** Who we are, and the facts a client asks first. */
export function About({ onBook }: { onBook: () => void }) {
  const s = section('about');
  const { settings } = site;
  const facts = ([['Based in', settings.location], ['Working hours', settings.hours], ['Support', settings.support_note]] as const).filter(([, v]) => v);
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap cols">
        <Rise id="about-title" className="h2" text={s.heading} />
        <div>
          <p className="lead" data-reveal>{s.intro}</p>
          {facts.length > 0 && <dl className="facts" data-reveal>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          {s.cta_label && <button type="button" className="btn" data-reveal onClick={onBook}>{s.cta_label}</button>}
        </div>
      </div>
    </section>
  );
}
