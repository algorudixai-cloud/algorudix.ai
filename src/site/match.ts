// The matching behind the live demo in the hero: bank lines against open invoices, worked out for real.

export interface Invoice { no: string; customer: string; due: number }
export interface BankLine { id: string; text: string; amount: number }
export interface Match { invoice?: Invoice; by: 'ai' | 'person'; note: string }

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const letters = (s: string) => s.toUpperCase().replace(/[^A-Z]/g, '');

/** The customer's first word appears in the bank's text (banks cut and join names, so four letters are enough). */
const namesMatch = (line: string, customer: string) => {
  const first = letters(customer.split(' ')[0]);
  return letters(line).includes(first.slice(0, Math.max(4, first.length - 2)));
};

const compare = (amount: number, inv: Invoice, how: string): Match => {
  if (amount === inv.due) return { invoice: inv, by: 'ai', note: `${how} and amount agree` };
  const gap = Math.abs(inv.due - amount);
  return { invoice: inv, by: 'person', note: `${rupees(gap)} ${amount < inv.due ? 'short' : 'over'}, needs a decision` };
};

export function matchLine(line: BankLine, invoices: Invoice[]): Match {
  const byNumber = invoices.find((i) => line.text.includes(i.no.replace(/\D/g, '')));
  if (byNumber) return compare(line.amount, byNumber, 'Number');
  const byName = invoices.find((i) => namesMatch(line.text, i.customer));
  if (byName) return compare(line.amount, byName, 'Name');
  const byAmount = invoices.filter((i) => i.due === line.amount);
  if (byAmount.length === 1) return { invoice: byAmount[0], by: 'person', note: 'Amount fits, no name given' };
  return { by: 'person', note: 'No open invoice fits' };
}

/** Sample statements. The names are made up. */
export const STATEMENTS: { invoices: Invoice[]; lines: BankLine[] }[] = [
  {
    invoices: [
      { no: 'INV-2041', customer: 'Sharma Traders', due: 48200 },
      { no: 'INV-2042', customer: 'Kaveri Foods', due: 12950 },
      { no: 'INV-2043', customer: 'Nandi Logistics', due: 231400 },
      { no: 'INV-2044', customer: 'Lakeview Clinic', due: 9800 },
      { no: 'INV-2045', customer: 'Jayanagar Interiors', due: 74000 },
    ],
    lines: [
      { id: 'a1', text: 'NEFT SHARMA TRDRS INV2041', amount: 48200 },
      { id: 'a2', text: 'UPI KAVERIFOODS@BANK', amount: 12950 },
      { id: 'a3', text: 'RTGS NANDI LOGIST 2043', amount: 231400 },
      { id: 'a4', text: 'CASH DEP BRANCH 0417', amount: 9800 },
      { id: 'a5', text: 'IMPS JAYANAGAR INT 2045', amount: 73300 },
    ],
  },
  {
    invoices: [
      { no: 'INV-3108', customer: 'Malnad Coffee', due: 86500 },
      { no: 'INV-3109', customer: 'Hebbal Motors', due: 154000 },
      { no: 'INV-3110', customer: 'Tulsi Textiles', due: 37250 },
      { no: 'INV-3111', customer: 'Coastal Packaging', due: 61800 },
      { no: 'INV-3112', customer: 'Varuna Pumps', due: 22400 },
    ],
    lines: [
      { id: 'b1', text: 'NEFT MALNADCOF 3108', amount: 86500 },
      { id: 'b2', text: 'RTGS HEBBAL MOTORS PVT', amount: 154000 },
      { id: 'b3', text: 'UPI TULSITEX REF 88213', amount: 37250 },
      { id: 'b4', text: 'IMPS COASTAL PKG 3111', amount: 68100 },
      { id: 'b5', text: 'NEFT VARUNA PUMPS 3112', amount: 22400 },
    ],
  },
];
