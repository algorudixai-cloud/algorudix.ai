import { useState } from 'react';
import { section, site, type DevHubItem } from '../content';
import { useReveal } from './hooks';

const CATEGORIES: ('All' | DevHubItem['category'])[] = ['All', 'Websites', 'Projects', 'Tools', 'Resources'];

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

/** The Development Hub: the team's projects, tools and resources. */
export function DevHub({ onHome }: { onHome: () => void }) {
  const s = section('devhub');
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');
  const present = new Set(site.dev_hub_items.map((i) => i.category));
  const cats = CATEGORIES.filter((c) => c === 'All' || present.has(c as DevHubItem['category']));
  const items = site.dev_hub_items.filter((i) => cat === 'All' || i.category === cat);
  useReveal([cat]);
  return (
    <section className="section hub" aria-labelledby="devhub-title">
      <div className="wrap">
        <div className="cols head">
          <h1 id="devhub-title" className="h2" data-load>{s.heading}</h1>
          <div data-load>
            {s.intro && <p className="lead">{s.intro}</p>}
            <a className="link" href="#home" onClick={(e) => { e.preventDefault(); onHome(); }}>Back to the home page</a>
          </div>
        </div>
        <div className="filters" role="group" aria-label="Filter by category">
          {cats.map((c) => <button key={c} type="button" className="pill-tab" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <ul className="index">
          {items.map((i) => (
            <li key={i.id} className="index__row hub-card" data-reveal>
              <h2 className="h3">{i.url ? <a href={i.url} target="_blank" rel="noopener noreferrer">{i.title}</a> : i.title}</h2>
              <p>{i.description}</p>
              <p className="small">{[i.badge, i.updated && `updated ${formatDate(i.updated)}`].filter(Boolean).join(', ')}</p>
            </li>
          ))}
        </ul>
        {items.length === 0 && <p className="lead">Nothing in this category yet.</p>}
      </div>
    </section>
  );
}
