import { section } from '../content';
import { Rise } from './Rise';

/** "More text" lists what goes in and what comes out: "Email, CRM | Dashboards, Alerts". */
export function parseFlow(body: string) {
  const [a = '', b = ''] = body.split('|');
  const list = (x: string) => x.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 6);
  return { inputs: list(a), outputs: list(b) };
}

/** The approach in words, with the systems it starts from and what the team gets back. */
export function Intro() {
  const s = section('intro');
  const { inputs, outputs } = parseFlow(s.body);
  return (
    <section id="intro" className="section" aria-labelledby="intro-title">
      <div className="wrap cols">
        <Rise id="intro-title" className="h2" text={s.heading} />
        <div>
          <p className="lead" data-reveal>{s.intro}</p>
          {inputs.length > 0 && outputs.length > 0 && (
            <div className="flow" data-reveal>
              <div><h3 className="h3">What you already have</h3><ul>{inputs.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div className="flow__out"><h3 className="h3">What your team gets</h3><ul>{outputs.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
