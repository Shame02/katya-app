'use strict';
// Чистые функции: даты, деньги, планы, проверка данных. Без работы со страницей.
const L = (() => {
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const isDay = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && iso(day(s)) === s;
  const addDays = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d); };
  const addMonths = (s, n) => { // 31 января + месяц = 28 февраля
    const [y, m, d] = s.split('-').map(Number);
    const last = new Date(y, m + n, 0, 12).getDate();
    return iso(new Date(y, m - 1 + n, Math.min(d, last), 12));
  };
  const diff = (a, b) => Math.round((day(b) - day(a)) / 864e5);
  const weekStart = s => addDays(s, -((day(s).getDay() + 6) % 7));
  const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const sum = (a, f = x => x.amt) => round(a.reduce((t, x) => t + f(x), 0));
  const parse = v => {
    const s = String(v).replace(/[\s\u00a0\u202f]/g, '').replace(',', '.');
    if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return Number(s);
  };
  const amount = v => { const n = round(parse(v)); return n > 0 && n < 1e12 ? n : NaN; };
  const plural = (n, a, b, c) => { n = Math.abs(n) % 100; const k = n % 10; return n > 10 && n < 20 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c; };

  // Планы. start — первая дата, idx — номер ближайшей неоплаченной.
  const planDate = (p, i = p.idx) => p.rep === 'week' ? addDays(p.start, 7 * i) : p.rep === 'month' ? addMonths(p.start, i) : p.rep === 'year' ? addMonths(p.start, 12 * i) : p.start;
  const occur = (plans, to) => {
    const out = [];
    for (const p of plans) for (let i = p.idx, n = 0; n < 1000; i++, n++) {
      const date = planDate(p, i);
      if (date > to) break;
      out.push({ p, date, amt: p.amt, first: i === p.idx });
      if (p.rep === 'none') break;
    }
    return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
  };
  const debtLeft = d => Math.max(0, round(d.amt - sum(d.pays)));

  const period = (kind, ref) => {
    if (kind === 'week') { const a = weekStart(ref); return [a, addDays(a, 6)]; }
    if (kind === 'month') { const a = ref.slice(0, 8) + '01'; return [a, addDays(addMonths(a, 1), -1)]; }
    return [ref.slice(0, 4) + '-01-01', ref.slice(0, 4) + '-12-31'];
  };
  const shift = (kind, ref, n) => kind === 'week' ? addDays(weekStart(ref), 7 * n) : addMonths(period(kind, ref)[0], kind === 'month' ? n : 12 * n);

  const blank = () => ({ v: 1, ready: false, name: '', cur: 'EUR', home: '', rate: 0, limit: 0, tz: '', backup: 0, exp: [], plans: [], debts: [], goals: [], notes: [] });
  // Приводит любые данные (в том числе из файла копии) к правильному виду.
  const clean = raw => {
    if (!raw || typeof raw !== 'object' || raw.v !== 1 || !Array.isArray(raw.exp)) return null;
    const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
    const num = v => typeof v === 'number' && isFinite(v) && v >= 0 ? v : 0;
    const cur = (v, d) => /^[A-Z]{3}$/.test(v) ? v : d;
    let k = 0;
    const list = (a, f) => (Array.isArray(a) ? a : []).filter(x => x && typeof x === 'object').map(x => ({ id: /^[\w-]{1,40}$/.test(x.id) ? x.id : 'r' + Date.now().toString(36) + k++, ...f(x) }));
    const money = x => x.amt > 0;
    return {
      ...blank(), ready: raw.ready === true, name: str(raw.name, 30), cur: cur(raw.cur, 'EUR'), home: cur(raw.home, ''),
      rate: num(raw.rate), limit: num(raw.limit), tz: str(raw.tz, 40), backup: num(raw.backup),
      exp: list(raw.exp, x => ({ amt: num(x.amt), cat: str(x.cat, 20), note: str(x.note, 200), date: x.date, ts: num(x.ts) })).filter(x => money(x) && isDay(x.date)),
      plans: list(raw.plans, x => ({ title: str(x.title, 80), amt: num(x.amt), cat: str(x.cat, 20), start: x.start, idx: Math.floor(num(x.idx)), rep: ['week', 'month', 'year'].includes(x.rep) ? x.rep : 'none' })).filter(x => money(x) && isDay(x.start)),
      debts: list(raw.debts, x => ({ who: str(x.who, 60), amt: num(x.amt), dir: x.dir === 'out' ? 'out' : 'in', note: str(x.note, 200), due: isDay(x.due) ? x.due : '', date: isDay(x.date) ? x.date : iso(new Date()), pays: list(x.pays, p => ({ amt: num(p.amt), date: isDay(p.date) ? p.date : iso(new Date()) })) })).filter(money),
      goals: list(raw.goals, x => ({ title: str(x.title, 80), amt: num(x.amt), saved: num(x.saved) })).filter(money),
      notes: list(raw.notes, x => ({ text: str(x.text, 5000), ts: num(x.ts) })).filter(x => x.text)
    };
  };
  const convert = (s, k) => { // пересчёт всех записей при смене валюты
    const c = n => round(n * k);
    s.limit = c(s.limit);
    for (const x of [...s.exp, ...s.plans, ...s.debts, ...s.goals]) x.amt = Math.max(.01, c(x.amt));
    for (const d of s.debts) for (const p of d.pays) p.amt = c(p.amt);
    for (const g of s.goals) g.saved = c(g.saved);
  };
  const csv = (s, catName) => {
    // Апостроф не даёт Excel принять заметку за формулу
    const q = v => { v = String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
    const n = v => String(v).replace('.', ',');
    return '\ufeff' + [['Дата', 'Сумма', 'Валюта', 'Категория', 'Заметка'].map(q).join(';'),
      ...[...s.exp].sort((a, b) => a.date < b.date ? -1 : 1).map(x => [x.date, n(x.amt), s.cur, q(catName(x.cat)), q(x.note)].join(';'))].join('\r\n');
  };
  return { iso, day, isDay, addDays, addMonths, diff, weekStart, round, sum, parse, amount, plural, planDate, occur, debtLeft, period, shift, blank, clean, convert, csv };
})();
if (typeof module !== 'undefined') module.exports = L;
