import { section, site } from '../content';
import { Rise } from './Rise';

/** The answers are short, so all of them are simply on the page. */
export function Faq({ onBook }: { onBook: () => void }) {
  const s = section('faq');
  if (!site.faqs.length) return null;
  const { email } = site.settings;
  return (
    <section id="faq" className="section section--soft" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="cols head">
          <Rise id="faq-title" className="h2" text={s.heading} />
          <p className="lead" data-reveal>
            {s.intro ? `${s.intro} ` : 'Not answered here? '}
            Write to <a href={`mailto:${email}`}>{email}</a> or <button type="button" className="link" onClick={onBook}>book a free consultation</button>.
          </p>
        </div>
        <div className="faqs">
          {site.faqs.map((f) => <div key={f.id} className="faq" data-reveal><h3 className="h3">{f.question}</h3><p>{f.answer}</p></div>)}
        </div>
      </div>
    </section>
  );
}
