import { section, site, type Faq as Item } from '../content';
import { Rise } from './Rise';

const Column = ({ items }: { items: Item[] }) => (
  <div className="faqs__col">
    {items.map((f) => (
      <details key={f.id} className="faq">
        <summary><h3 className="faq__q">{f.question}</h3><span className="faq__sign" aria-hidden="true" /></summary>
        <p>{f.answer}</p>
      </details>
    ))}
  </div>
);

/** Questions in two even columns; an answer opens under its question. */
export function Faq({ onBook }: { onBook: () => void }) {
  const s = section('faq');
  const list = site.faqs;
  if (!list.length) return null;
  const half = Math.ceil(list.length / 2);
  return (
    <section id="faq" className="section section--soft" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="head">
          <Rise id="faq-title" className="h2" text={s.heading} />
          {s.intro && <p className="lead" data-reveal>{s.intro}</p>}
        </div>
        <div className="faqs" data-reveal><Column items={list.slice(0, half)} /><Column items={list.slice(half)} /></div>
        <button type="button" className="btn after-btn" data-reveal onClick={onBook}>Ask your own question</button>
      </div>
    </section>
  );
}
