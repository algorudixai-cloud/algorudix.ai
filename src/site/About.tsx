import { section, site } from '../content';
import { Rise } from './Rise';

/** Who we are in one line, and the facts a client asks first. */
export function About({ onBook }: { onBook: () => void }) {
  const s = section('about');
  const { settings } = site;
  const facts = ([['Based in', settings.location], ['Working hours', settings.hours], ['Support', settings.support_note]] as const).filter(([, v]) => v);
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <div className="head">
          <Rise id="about-title" className="h2" text={s.heading} />
          {s.intro && <p className="lead" data-reveal>{s.intro}</p>}
        </div>
        {facts.length > 0 && <dl className="facts">{facts.map(([k, v]) => <div key={k} data-reveal><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {s.cta_label && <button type="button" className="btn after-btn" data-reveal onClick={onBook}>{s.cta_label}</button>}
      </div>
    </section>
  );
}
