import { section } from '../content';
import { Rise } from './Rise';

/** "More text" lists what goes in and what comes out: "Email, CRM | Dashboards, Alerts". */
export function parseFlow(body: string) {
  const [a = '', b = ''] = body.split('|');
  const list = (x: string) => x.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 6);
  return { inputs: list(a), outputs: list(b) };
}

const WE_DO = ['Map how the work happens', 'Connect your systems', 'Automate the routine', 'Flag what needs a person'];

/** From the systems a client has, through what we do, to what the team gets: three equal columns. */
export function Intro() {
  const s = section('intro');
  const { inputs, outputs } = parseFlow(s.body);
  const columns: [string, string[]][] = [['You have', inputs], ['We do', WE_DO], ['You get', outputs]];
  return (
    <section id="intro" className="section" aria-labelledby="intro-title">
      <div className="wrap">
        <div className="head">
          <Rise id="intro-title" className="h2" text={s.heading} />
          {s.intro && <p className="lead" data-reveal>{s.intro}</p>}
        </div>
        <div className="flow">
          {columns.filter(([, items]) => items.length).map(([title, items]) => (
            <div key={title} data-reveal><h3 className="h3">{title}</h3><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </div>
      </div>
    </section>
  );
}
