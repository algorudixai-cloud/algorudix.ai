import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { section, site } from '../content';
import { Rise } from './Rise';

/** The live explainer: pick a repeated task and see how it runs once automated. */
export function Tasks({ onAsk }: { onAsk: (taskName: string) => void }) {
  const s = section('tasks');
  const tasks = site.tasks;
  const [active, setActive] = useState(tasks.length > 1 ? 1 : 0); // the hero already shows the first one
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  if (!tasks.length) return null;
  const task = tasks[Math.min(active, tasks.length - 1)];

  const onKey = (e: KeyboardEvent, i: number) => {
    const last = tasks.length - 1;
    const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="tasks" className="section section--soft" aria-labelledby="tasks-title">
      <div className="wrap">
        <div className="cols head">
          <Rise id="tasks-title" className="h2" text={s.heading} />
          {s.intro && <p className="lead" data-reveal>{s.intro}</p>}
        </div>
        <div className="cols tasks">
          <div className="tasks__tabs" role="tablist" aria-label="Tasks" aria-orientation="vertical" data-reveal>
            {tasks.map((t, i) => (
              <button key={t.id} ref={(el) => { tabs.current[i] = el; }} id={`${base}-tab-${i}`} type="button" role="tab" className="task-tab"
                aria-selected={i === active} aria-controls={`${base}-panel`} tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)} onKeyDown={(e) => onKey(e, i)}>
                {t.name}
              </button>
            ))}
          </div>
          <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="run" data-reveal>
            <div key={task.id} className="run__in">
              <h3 className="h3">Today</h3>
              <p>{task.today}</p>
              <h3 className="h3">Once automated</h3>
              <ol className="steps">
                {task.steps.map((st, i) => (
                  <li key={i} className={`step step--${st.who}`}><b>{st.who === 'ai' ? 'AI' : 'Your team'}</b><span>{st.text}</span></li>
                ))}
              </ol>
              {task.result && <p className="run__result">{task.result}</p>}
              <div className="run__foot">
                <button type="button" className="btn" onClick={() => onAsk(task.name)}>{s.cta_label || 'Ask us about this task'}</button>
                {task.built_with && <p className="small">Built with {task.built_with.charAt(0).toLowerCase() + task.built_with.slice(1)}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
