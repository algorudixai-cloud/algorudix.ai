import { useEffect, useMemo, useState } from 'react';
import { Mark } from './icons';
import { matchLine, rupees, STATEMENTS } from './match';

const digits = (s: string) => Number(s.replace(/\D/g, '').slice(0, 9)) || 0;

/** A working piece of the product: a bank statement matched to open invoices. Any amount can be changed. */
export function MatchDesk({ note }: { note: string }) {
  const [set, setSet] = useState(0);
  const [amounts, setAmounts] = useState<Record<string, number>>({});
  const [done, setDone] = useState(Infinity); // how many rows have been worked through
  const { invoices, lines } = STATEMENTS[set];
  const rows = useMemo(
    () => lines.map((l) => { const line = { ...l, amount: amounts[l.id] ?? l.amount }; return { line, match: matchLine(line, invoices) }; }),
    [lines, invoices, amounts],
  );
  const matched = rows.filter((r) => r.match.by === 'ai').length;
  const running = done < rows.length;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setDone((n) => n + 1), 260);
    return () => window.clearTimeout(t);
  }, [running, done]);

  const next = () => {
    setAmounts({});
    setSet((s) => (s + 1) % STATEMENTS.length);
    setDone(matchMedia('(prefers-reduced-motion: reduce)').matches ? Infinity : 0);
  };

  return (
    <div className="desk" data-ui>
      <div className="desk__bar">
        <Mark />
        <b>Invoice matching</b>
        <span className="desk__sum" role="status">{running ? 'Matching…' : `${matched} matched, ${rows.length - matched} for your team`}</span>
        <button type="button" className="desk__btn" onClick={next} disabled={running}>Load another statement</button>
      </div>
      <table className="desk__table">
        <thead><tr><th scope="col">Bank line</th><th scope="col" className="num">Received</th><th scope="col">Invoice</th><th scope="col" className="num">Due</th><th scope="col">Result</th></tr></thead>
        <tbody>
          {rows.map(({ line, match }, i) => {
            const ready = i < done;
            return (
              <tr key={line.id}>
                <td className="desk__line">{line.text}</td>
                <td className="num desk__amt">
                  <span className="desk__in"><span aria-hidden="true">₹</span>
                    <input inputMode="numeric" aria-label={`Amount received, ${line.text}`} value={line.amount.toLocaleString('en-IN')}
                      onChange={(e) => setAmounts((a) => ({ ...a, [line.id]: digits(e.target.value) }))} />
                  </span>
                </td>
                <td className="desk__inv">{ready && match.invoice ? <><b>{match.invoice.customer}</b> <span>{match.invoice.no}</span></> : <span>–</span>}</td>
                <td className="num desk__due">{ready && match.invoice ? rupees(match.invoice.due) : '–'}</td>
                <td className="desk__res">
                  {ready
                    ? <span key={match.note} className={`res res--${match.by}`}><b>{match.by === 'ai' ? 'Matched' : 'Your team'}</b> {match.note}</span>
                    : <span className="res res--wait"><b>Reading</b></span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {note && <p className="desk__note">{note}</p>}
    </div>
  );
}
