import type { CSSProperties } from 'react';
import { isShown, section, site } from '../content';
import { MatchDesk } from './MatchDesk';

/** The offer in one line, and a working piece of it underneath. */
export function Hero({ onBook, onShowTasks }: { onBook: () => void; onShowTasks: () => void }) {
  const hero = section('hero');
  const figures = site.highlights.slice(0, 4);
  const d = (s: number) => ({ ['--d' as string]: `${s}s` }) as CSSProperties;
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <h1 id="hero-title" className="hero__title" data-load style={d(0)}>{hero.heading}</h1>
        <div className="hero__row" data-load style={d(0.08)}>
          <p className="lead">{hero.intro}</p>
          <div className="hero__actions">
            <button type="button" className="btn" onClick={onBook}>{hero.cta_label || 'Book a free consultation'}</button>
            {isShown('tasks') && <a className="btn btn--quiet" href="#tasks" onClick={(e) => { e.preventDefault(); onShowTasks(); }}>See what we automate</a>}
          </div>
        </div>
        <div className="hero__desk" data-load style={d(0.16)}><MatchDesk note={hero.body} /></div>
        {figures.length > 0 && (
          <ul className="figures" aria-label={`${site.settings.name} in figures`}>
            {figures.map((f) => <li key={f.id}><b>{f.value}</b> {f.label}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
