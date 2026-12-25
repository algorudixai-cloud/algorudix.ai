// Diagrams for the project cards: how each system works, drawn in the site's own colours.
import { mediaSrc, type CaseStudy } from '../content';

const Queue = () => (
  <ol className="dg-queue">
    {[['Write a product headline', 'Completed'], ['Create an Instagram caption', 'Processing'], ['List three benefits', 'Pending'], ['Draft the email', 'Pending']].map(([t, s]) => (
      <li key={t} className={`is-${s.toLowerCase()}`}><span>{t}</span><b>{s}</b></li>
    ))}
  </ol>
);

const Schema = () => (
  <div className="dg-schema">
    <div className="dg-table"><b>customers</b><span>id</span><span>name</span><span>city</span></div>
    <span className="dg-link" />
    <div className="dg-table"><b>orders</b><span>customer_id</span><span>order_id</span><span>amount</span></div>
    <div className="dg-files"><b>CSV</b><b>Excel</b><b>ZIP</b></div>
  </div>
);

const Layers = () => (
  <ol className="dg-layers">
    <li><b>Bronze</b><span>Raw files, as received</span></li>
    <li><b>Silver</b><span>Cleaned and checked</span></li>
    <li><b>Gold</b><span>Ready for reports</span></li>
  </ol>
);

const Modes = () => (
  <div className="dg-modes">
    <div><b>Scheduled batches</b><span>Full history in PostgreSQL</span></div>
    <div><b>Live stream</b><span>Each new transaction</span></div>
    <div className="dg-score"><b>Fraud model</b><span>Random Forest and anomaly detection</span></div>
  </div>
);

const KINDS = {
  queue: [Queue, 'Diagram: prompts in a queue, one completed, one processing, two pending.'],
  schema: [Schema, 'Diagram: two linked database tables turned into CSV, Excel and ZIP files.'],
  layers: [Layers, 'Diagram: bronze, silver and gold layers, from raw files to report-ready data.'],
  modes: [Modes, 'Diagram: scheduled batches and a live stream both feed one fraud model.'],
} as const;

export function CaseFigure({ c }: { c: CaseStudy }) {
  if (c.figure === 'image' && c.image) return <img className="case__img" src={mediaSrc(c.image)} alt={c.image_alt} loading="lazy" decoding="async" />;
  const k = KINDS[c.figure as keyof typeof KINDS];
  if (!k) return null;
  const [Diagram, label] = k;
  return <div className="dg" data-ui role="img" aria-label={label}><div className="dg__in" aria-hidden="true"><Diagram /></div></div>;
}
