'use strict';
{
const KEY = 'katya-traty-v1';
const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => L.iso(new Date());

// ---------- Справочники ----------
const ICON = {
  food: '<path d="M4 9h16l-1.6 10.5H5.600zM8 9l3-6M16 9l-3-6M9.500 13v3M14.500 13v3"/>', cafe: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 3v3M12.500 3v3"/>',
  bus: '<rect x="4" y="4" width="16" height="14" rx="3"/><path d="M4 12h16M8 18v2.500M16 18v2.500M8 15h.01M16 15h.01"/>', home: '<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>',
  bag: '<path d="M5 8h14l1 12H4zM8.500 10V7a3.500 3.500 0 0 1 7 0v3"/>', beauty: '<path d="M9 11h6v9H9zM10 11V6l4-3v8M9 15h6"/>', health: '<path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.700C20 15 12 20 12 20zM9 12h6M12 9.500v5"/>',
  fun: '<path d="M4 7h16v3.500a1.500 1.500 0 0 0 0 3V17H4v-3.500a1.500 1.500 0 0 0 0-3zM14 7v10"/>', phone: '<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>', study: '<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13"/>',
  trip: '<path d="M3 13l18-9-6 17-3.500-6.500zM11.500 14.500L21 4"/>', other: '<circle cx="12" cy="12" r="8.500"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
  day: '<path d="M12 10c-2-2-2.500-5 0-7 2.500 2 2 5 0 7zM12 10c2-2 5-2.500 7 0-2 2.500-5 2-7 0zM12 10c-2-2-5-2.500-7 0 2 2.500 5 2 7 0zM12 10v11M12 18c2 0 4-1 5-3"/>',
  stat: '<path d="M4 20V11h4v9zM10 20V4h4v16zM16 20v-6h4v6z"/>', plan: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>', debt: '<circle cx="8" cy="8" r="3.500"/><circle cx="16.500" cy="9.500" r="2.500"/><path d="M2.500 20c0-4 2-6 5.500-6s5.500 2 5.500 6zM15 14.500c4-.5 6 1.500 6.500 5.500H17"/>', me: '<path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.700C20 15 12 20 12 20z"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ICON.other}</svg>`;
const CATS = { food: 'Продукты', cafe: 'Кафе', bus: 'Транспорт', home: 'Жильё', bag: 'Покупки', beauty: 'Красота', health: 'Здоровье', fun: 'Отдых', phone: 'Связь', study: 'Учёба', trip: 'Поездки', other: 'Другое' };
const catName = c => CATS[c] || CATS.other;
const CUR = { EUR: 'Евро', USD: 'Доллар США', RUB: 'Российский рубль', GBP: 'Фунт стерлингов', TRY: 'Турецкая лира', GEL: 'Грузинский лари', AMD: 'Армянский драм', KZT: 'Казахстанский тенге', AED: 'Дирхам ОАЭ', RSD: 'Сербский динар', PLN: 'Польский злотый', CZK: 'Чешская крона', CHF: 'Швейцарский франк', SEK: 'Шведская крона', NOK: 'Норвежская крона', HUF: 'Венгерский форинт', ILS: 'Израильский шекель', THB: 'Тайский бат', VND: 'Вьетнамский донг', IDR: 'Индонезийская рупия', INR: 'Индийская рупия', CNY: 'Китайский юань', KRW: 'Южнокорейская вона', JPY: 'Японская иена', CAD: 'Канадский доллар', AUD: 'Австралийский доллар', ARS: 'Аргентинское песо', BRL: 'Бразильский реал', MXN: 'Мексиканское песо', EGP: 'Египетский фунт', UZS: 'Узбекский сум', KGS: 'Киргизский сом', BYN: 'Белорусский рубль', UAH: 'Украинская гривна' };
const ZONES = { 'Europe/Kaliningrad': 'Калининград', 'Europe/Moscow': 'Москва, Петербург', 'Europe/Samara': 'Самара', 'Asia/Yekaterinburg': 'Екатеринбург', 'Asia/Omsk': 'Омск', 'Asia/Novosibirsk': 'Новосибирск', 'Asia/Krasnoyarsk': 'Красноярск', 'Asia/Irkutsk': 'Иркутск', 'Asia/Yakutsk': 'Якутск', 'Asia/Vladivostok': 'Владивосток', 'Asia/Kamchatka': 'Камчатка', 'Europe/Minsk': 'Минск', 'Europe/Kiev': 'Киев', 'Asia/Almaty': 'Алматы', 'Asia/Tashkent': 'Ташкент', 'Asia/Bishkek': 'Бишкек', 'Asia/Tbilisi': 'Тбилиси', 'Asia/Yerevan': 'Ереван', 'Asia/Baku': 'Баку' };
const REP = { none: 'Один раз', week: 'Каждую неделю', month: 'Каждый месяц', year: 'Каждый год' };

// ---------- Данные ----------
let S = L.blank(), saveOk = true;
try {
  const raw = localStorage.getItem(KEY);
  if (raw) {
    let c = null; try { c = L.clean(JSON.parse(raw)); } catch {}
    if (c) S = c; else localStorage.setItem(KEY + '-broken-' + Date.now(), raw); // повреждённое не затираем
  }
} catch { saveOk = false; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); saveOk = true; } catch { saveOk = false; } };
const change = (fn, msg) => { // любое изменение можно отменить из всплывашки
  const before = JSON.stringify(S); fn(); save(); render();
  if (!saveOk) toast('Не получилось сохранить: память телефона недоступна');
  else if (msg) toast(msg, () => { S = JSON.parse(before); save(); render(); });
};
let toastT;
const toast = (msg, undo) => {
  const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button>Вернуть</button>' : ''}`; t.classList.add('on');
  if (undo) t.querySelector('button').onclick = () => { t.classList.remove('on'); undo(); };
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), undo ? 6000 : 4000);
};

// ---------- Формат ----------
const fmt = (n, cur = S.cur) => {
  const o = { style: 'currency', currency: cur, minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 };
  try { return new Intl.NumberFormat('ru-RU', { ...o, currencyDisplay: 'narrowSymbol' }).format(n); } catch { return n + ' ' + cur; }
};
const sym = cur => fmt(0, cur).replace(/[\d\s\u00a0]/g, '');
const short = n => n >= 1e6 ? (n / 1e6).toFixed(n < 1e7 ? 1 : 0).replace('.', ',') + 'м' : n >= 1e4 ? Math.round(n / 1e3) + 'к' : String(Math.round(n));
const homeAmt = n => S.home && S.rate ? `≈ ${fmt(Math.round(n * S.rate), S.home)}` : '';
const fit = (s, base) => `style="--fs:${Math.min(base, 118 / s.length).toFixed(1)}vw"`;
const df = (d, o) => L.day(d).toLocaleDateString('ru-RU', o);
const dm = d => df(d, { day: 'numeric', month: 'long', ...(d.slice(0, 4) !== today().slice(0, 4) && { year: 'numeric' }) });
const nice = d => { const n = L.diff(today(), d); return n === 0 ? 'Сегодня' : n === -1 ? 'Вчера' : n === 1 ? 'Завтра' : dm(d); };
const inDays = d => { const n = L.diff(today(), d); return n < 0 ? `просрочено на ${-n} ${L.plural(n, 'день', 'дня', 'дней')}` : n < 2 ? nice(d).toLowerCase() : `через ${n} ${L.plural(n, 'день', 'дня', 'дней')}`; };
const cap = s => s[0].toUpperCase() + s.slice(1);
const myName = () => S.name || PERSONAL.name;

// ---------- Пион ----------
const petal = 'M0 0C-20 -22 -46 -62 -27 -90C-19 -101 -8 -99 0 -91C8 -99 19 -101 27 -90C46 -62 20 -22 0 0Z';
let shown = null;
const flower = lost => {
  const N = 10, start = shown === null ? lost : shown;
  const place = (i, n) => i < n
    ? `translate(${[60, 128, 338, 188, 286, 24, 236, 372, 96, 312][i]}px,${[300, 309, 306, 297, 312, 311, 304, 297, 296, 300][i]}px) rotate(${[80, -70, 100, 62, -96, 110, -60, 75, -110, 95][i]}deg) scale(.46,.4)`
    : `translate(264px,130px) rotate(${i * 36}deg) scale(1.18)`;
  shown = lost;
  if (start !== lost) requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll('.petal').forEach(g => g.style.transform = place(+g.dataset.i, lost))));
  const p = (r, s, f) => `<path d="${petal}" fill="url(#${f})" transform="rotate(${r}) scale(${s})"/>`;
  return `<svg class="flower" viewBox="0 0 400 320" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><defs>
<linearGradient id="g0" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--p0)"/><stop offset="1" stop-color="var(--p4)"/></linearGradient>
<linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--p1)"/><stop offset="1" stop-color="var(--p2)"/></linearGradient>
<linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--p3)"/><stop offset="1" stop-color="var(--p4)"/></linearGradient></defs>
<path d="M-120 304C60 268 260 268 420 292V330H-120Z" fill="var(--bg)" opacity=".62"/>
<path d="M264 140C268 200 254 250 262 300" stroke="var(--leaf)" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M260 262C296 204 344 214 366 226C350 258 306 276 260 262Z" fill="var(--leaf)"/><path d="M260 262C300 246 330 234 366 226C350 258 306 276 260 262Z" fill="#1d3a2a" opacity=".18"/>
<path d="M261 286C236 246 208 246 190 252C198 280 228 296 261 286Z" fill="var(--leaf)"/>
${Array.from({ length: N }, (_, i) => `<g class="petal" data-i="${i}" style="transform:${place(i, start)}"><path d="${petal}" fill="url(#g0)"/><path d="M0 -12C-3 -38 -2 -60 0 -78" stroke="var(--p2)" stroke-width="1.500" fill="none" opacity=".45"/></g>`).join('')}
<g transform="translate(264 130)">${[...Array(8)].map((_, i) => p(i * 45 + 14, .84, 'g2')).join('')}${[...Array(7)].map((_, i) => p(i * 51.4, .58, 'g1')).join('')}${[...Array(5)].map((_, i) => p(i * 72 + 20, .35, 'g2')).join('')}
${[...Array(9)].map((_, i) => `<circle r="2.600" cx="${(9 * Math.cos(i * .7)).toFixed(1)}" cy="${(9 * Math.sin(i * .7)).toFixed(1)}" fill="#ffd98a"/>`).join('')}<circle r="4" fill="#ffd98a"/></g></svg>`;
};

// ---------- Экраны ----------
let tab = 'day';
const ui = { kind: 'month', ref: today(), pick: '', cat: '', q: '', month: today().slice(0, 8) + '01', planDay: '', col: 0 };
const TABS = { day: 'Сегодня', stat: 'Итоги', plan: 'Планы', debt: 'Долги', me: 'Личное' };

const expRow = x => `<li><button class="row" data-act="exp" data-id="${esc(x.id)}"><span class="ic">${ic(x.cat)}</span><span class="t"><b>${esc(x.note || catName(x.cat))}</b>${x.note ? `<span>${catName(x.cat)}</span>` : ''}</span><span class="num">${fmt(x.amt)}</span></button></li>`;
const newest = a => [...a].sort((x, y) => y.date.localeCompare(x.date) || y.ts - x.ts);
const planRow = o => `<li><div class="act"><button class="row" data-act="plan" data-id="${esc(o.p.id)}"><span class="ic">${ic(o.p.cat)}</span><span class="t"><b>${esc(o.p.title || catName(o.p.cat))}</b><span class="${o.date < today() ? 'late' : ''}">${o.date < today() ? cap(inDays(o.date)) : `${df(o.date, { day: 'numeric', month: 'short' }).replace('.', '')}, ${inDays(o.date)}`}</span></span><span class="num">${fmt(o.amt)}</span></button>${o.first ? `<button class="pill" data-act="pay" data-id="${esc(o.p.id)}" aria-label="Оплачено: ${esc(o.p.title || catName(o.p.cat))}">Оплачено</button>` : ''}</div></li>`;

const V = {
  day() {
    const t = today(), list = newest(S.exp.filter(x => x.date === t)), spent = L.sum(list), left = L.round(S.limit - spent);
    const lost = S.limit ? Math.min(10, Math.floor(spent / S.limit * 10)) : 0;
    const h = new Date().getHours(), hi = h < 5 ? 'Доброй ночи' : h < 12 ? 'Доброе утро' : h < 18 ? 'Добрый день' : 'Добрый вечер';
    const soon = L.occur(S.plans, L.addDays(t, 7)).slice(0, 3), big = fmt(spent);
    const old = S.exp.length >= 10 && Date.now() - S.backup > 14 * 864e5;
    return `<section class="hero"><p class="hi">${hi}, ${esc(myName())}</p><h1 class="lab" style="font:500 15px/1.4 Onest">Потрачено сегодня, ${df(t, { day: 'numeric', month: 'long' })}</h1><p class="big" ${fit(big, 12)}>${big}</p><p class="sub">${spent ? homeAmt(spent) : ''}</p>
<div class="left">${S.limit ? `${left >= 0 ? 'Можно ещё' : 'Сверх лимита'}<b>${fmt(Math.abs(left))}</b><span class="muted">${left >= 0 ? `из ${fmt(S.limit)}` : 'Завтра зацветёт снова'}</span>` : '<button data-act="settings">Задать лимит на день</button>'}</div>${flower(lost)}</section>
${installHint()}
<section class="sec"><header><h2>Траты за день</h2></header>${list.length ? `<ul class="list">${list.map(expRow).join('')}</ul>` : '<p class="empty">Пока ни одной. Нажми на розовый плюс, когда что-нибудь купишь.</p>'}</section>
${soon.length ? `<section class="sec"><header><h2>Скоро платить</h2><button class="link" data-act="tab" data-tab="plan">Все планы</button></header><ul class="list">${soon.map(planRow).join('')}</ul></section>` : ''}
${old ? '<div class="hint"><b>Пора сохранить копию</b>Записи есть только на этом телефоне. Сохрани файл в iCloud или отправь себе.<br><button class="link" data-act="backup">Сохранить копию</button></div>' : ''}`;
  },
  stat() {
    const t = today(), [a, b] = L.period(ui.kind, ui.ref), inP = S.exp.filter(x => x.date >= a && x.date <= b), total = L.sum(inP), big = fmt(total);
    const [pa, pb] = L.period(ui.kind, L.shift(ui.kind, ui.ref, -1)), cur = t >= a && t <= b;
    // Текущий период сравниваем с такой же частью прошлого
    const n = cur ? L.diff(a, t) : L.diff(a, b), pEnd = cur ? [L.addDays(pa, n), pb].sort()[0] : pb;
    const prev = L.sum(S.exp.filter(x => x.date >= pa && x.date <= pEnd)), first = S.exp.reduce((m, x) => x.date < m ? x.date : m, t);
    const from = first > a && first <= b ? first : a, to = cur ? t : b, days = Math.max(1, L.diff(from, to) + 1), d = L.round(total - prev);
    const title = ui.kind === 'week' ? `${df(a, { day: 'numeric', month: 'short' })} – ${df(b, { day: 'numeric', month: 'short' })}` : ui.kind === 'month' ? cap(df(a, { month: 'long' })) + ' ' + a.slice(0, 4) : a.slice(0, 4) + ' год';
    const cols = ui.kind === 'year' ? [...Array(12)].map((_, i) => { const k = L.addMonths(a, i).slice(0, 7); return { k, lab: df(k + '-01', { month: 'narrow' }), name: cap(df(k + '-01', { month: 'long' })), now: t.startsWith(k) }; })
      : [...Array(L.diff(a, b) + 1)].map((_, i) => { const k = L.addDays(a, i); return { k, lab: ui.kind === 'week' ? df(k, { weekday: 'short' }) : [1, 8, 15, 22, 29].includes(i + 1) ? i + 1 : '', name: nice(k), now: k === t }; });
    for (const c of cols) c.v = L.sum(inP.filter(x => x.date.startsWith(c.k)));
    const max = Math.max(...cols.map(c => c.v), 1), sel = cols.find(c => c.k === ui.pick);
    const cats = Object.keys(CATS).map(c => ({ c, v: L.sum(inP.filter(x => (CATS[x.cat] ? x.cat : 'other') === c)) })).filter(x => x.v).sort((x, y) => y.v - x.v), cm = cats[0]?.v || 1;
    return `<section class="top"><h1>Итоги</h1>${seg('kind', { week: 'Неделя', month: 'Месяц', year: 'Год' }, ui.kind)}
<div class="step"><button data-act="shift" data-n="-1" aria-label="Раньше">${ic('prev')}</button><span>${title}</span><button data-act="shift" data-n="1" aria-label="Позже" ${b >= t ? 'disabled' : ''}>${ic('next')}</button></div>
<p class="fig" style="margin-top:10px;--fs:${Math.min(11, 118 / big.length)}vw">${big}</p><p class="muted">${total ? homeAmt(total) : ''}</p>
<div class="two"><div>В среднем за день<b>${fmt(Math.round(total / days))}</b></div><div>${prev ? `${d > 0 ? 'Больше' : 'Меньше'}, чем ${cur ? 'к этому дню ' : ''}${{ week: 'на прошлой неделе', month: 'в прошлом месяце', year: 'в прошлом году' }[ui.kind]}<b>${d ? 'на ' + fmt(Math.abs(d)) : 'поровну'}</b>` : ''}</div></div></section>
${total ? `<section class="sec"><h2>${ui.kind === 'year' ? 'По месяцам' : 'По дням'}</h2><p class="read" aria-live="polite">${sel ? `${sel.name}: <b>${fmt(sel.v)}</b>` : 'Нажми на столбик, чтобы увидеть траты'}</p>
<div class="cols">${cols.map(c => `<button class="${c.now ? 'now' : ''}" data-act="pick" data-k="${c.k}" aria-pressed="${c.k === ui.pick}" aria-label="${c.name}: ${fmt(c.v)}"><i style="height:${c.v ? Math.max(3, c.v / max * 100) : 0}%"></i></button>`).join('')}</div><div class="axis" aria-hidden="true">${cols.map(c => `<span>${c.lab}</span>`).join('')}</div></section>
<section class="sec"><h2>На что ушло</h2>${cats.map(x => `<button class="cat" data-act="cat" data-c="${x.c}" aria-pressed="${ui.cat === x.c}"><span class="ic">${ic(x.c)}</span><span><b>${CATS[x.c]}</b> <span class="muted">${Math.round(x.v / total * 100)}%</span></span><span class="num"><b>${fmt(x.v)}</b></span><span class="tr"><i style="width:${x.v / cm * 100}%"></i></span></button>`).join('')}</section>` : ''}
<section class="sec"><header><h2>Все записи</h2>${ui.pick || ui.cat ? '<button class="link" data-act="clear">Показать все</button>' : ''}</header><input id="search" class="f" type="search" placeholder="Поиск по заметкам" aria-label="Поиск по заметкам" value="${esc(ui.q)}"><div id="hist">${hist()}</div></section>`;
  },
  plan() {
    const t = today(), next = L.occur(S.plans, L.addDays(t, 30)), sum30 = L.sum(next), big = fmt(sum30);
    const a = ui.month, z = L.addDays(L.addMonths(a, 1), -1), occ = L.occur(S.plans, z).filter(o => o.date >= a), by = {};
    for (const o of occ) (by[o.date] ||= []).push(o);
    const thisM = t.slice(0, 8) + '01', ms = [...Array(6)].map((_, i) => L.addMonths(thisM, i)), all = L.occur(S.plans, L.addDays(L.addMonths(ms[5], 1), -1));
    const bars = ms.map((m, i) => ({ m, v: L.sum(all.filter(o => o.date.slice(0, 7) === m.slice(0, 7) || (!i && o.date < m))) })), max = Math.max(...bars.map(x => x.v), 1), sel = bars[ui.col];
    const shownList = ui.planDay ? by[ui.planDay] || [] : S.plans.map(p => ({ p, date: L.planDate(p), amt: p.amt, first: true })).sort((x, y) => x.date < y.date ? -1 : 1);
    return `<section class="top"><h1>Планы</h1><p style="margin-top:16px">Запланировано на 30 дней</p><p class="fig" style="margin-top:4px;--fs:${Math.min(11, 118 / big.length)}vw">${big}</p><p class="muted">${sum30 ? homeAmt(sum30) : 'Жильё, связь, подписки, билеты: всё, что придётся оплатить'}</p></section>
<section class="sec"><div class="step" style="margin:0"><button data-act="cal" data-n="-1" aria-label="Предыдущий месяц" ${a <= thisM ? 'disabled' : ''}>${ic('prev')}</button><h2>${cap(df(a, { month: 'long' }))} ${a.slice(0, 4)}</h2><button data-act="cal" data-n="1" aria-label="Следующий месяц">${ic('next')}</button></div>
<div class="cal">${['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'].map(x => `<small>${x}</small>`).join('')}${'<i></i>'.repeat(L.diff(L.weekStart(a), a))}${[...Array(L.diff(a, z) + 1)].map((_, i) => { const d = L.addDays(a, i), v = by[d] && L.sum(by[d]); return `<button data-act="planday" data-d="${d}" class="${v ? 'has' : ''} ${d === t ? 'today' : ''}" aria-pressed="${ui.planDay === d}" aria-label="${dm(d)}${v ? ', ' + fmt(v) : ''}">${i + 1}${v ? `<em>${short(v)}</em>` : ''}</button>`; }).join('')}</div></section>
<section class="sec"><header><h2>${ui.planDay ? nice(ui.planDay) : 'Ближайшие платежи'}</h2>${ui.planDay ? '<button class="link" data-act="planday" data-d="">Показать все</button>' : ''}</header>${shownList.length ? `<ul class="list">${shownList.map(planRow).join('')}</ul>` : ui.planDay ? '<p class="empty">На этот день ничего не запланировано.</p>' : ''}
${ui.planDay || !S.plans.length ? `<button class="main" style="margin-top:14px" data-act="newplan">Запланировать${ui.planDay ? ' на этот день' : ' трату'}</button>` : ''}</section>
${S.plans.length ? `<section class="sec"><h2>На полгода вперёд</h2><p class="read" aria-live="polite">${cap(df(sel.m, { month: 'long' }))}: <b>${fmt(sel.v)}</b></p><div class="cols">${bars.map((x, i) => `<button data-act="col" data-n="${i}" aria-pressed="${i === ui.col}" aria-label="${df(x.m, { month: 'long' })}: ${fmt(x.v)}"><span>${x.v ? short(x.v) : ''}</span><i style="height:${x.v ? Math.max(2, x.v / max * 84) : 0}%"></i></button>`).join('')}</div><div class="axis" aria-hidden="true">${ms.map(m => `<span>${df(m, { month: 'short' }).replace('.', '')}</span>`).join('')}</div></section>` : ''}`;
  },
  debt() {
    const open = S.debts.filter(d => L.debtLeft(d) > 0), done = S.debts.filter(d => !L.debtLeft(d));
    const of = k => open.filter(d => d.dir === k).sort((a, b) => (a.due || '9') < (b.due || '9') ? -1 : 1), tot = k => L.sum(of(k), L.debtLeft);
    const row = d => `<li><div class="act"><button class="row" data-act="debt" data-id="${esc(d.id)}"><span class="ic" style="font:600 17px var(--d)">${esc([...d.who][0].toUpperCase())}</span><span class="t"><b>${esc(d.who)}</b><span class="${d.due && d.due < today() && L.debtLeft(d) ? 'late' : ''}">${esc([d.note, d.pays.length && L.debtLeft(d) ? `из ${fmt(d.amt)}` : '', d.due && L.debtLeft(d) ? (d.due < today() ? inDays(d.due) : `до ${dm(d.due)}`) : ''].filter(Boolean).join(', ') || nice(d.date))}</span></span><span class="num">${fmt(L.debtLeft(d) || d.amt)}</span></button>${L.debtLeft(d) ? `<button class="pill" data-act="repay" data-id="${esc(d.id)}" aria-label="Вернуть: ${esc(d.who)}">Возврат</button>` : ''}</div></li>`;
    const block = (k, h) => of(k).length ? `<section class="sec"><h2>${h}</h2><ul class="list">${of(k).map(row).join('')}</ul></section>` : '';
    return `<section class="top"><h1>Долги</h1><div class="two"><div>Мне должны<b>${fmt(tot('in'))}</b></div><div>Я должна<b>${fmt(tot('out'))}</b></div></div></section>
${block('out', 'Я должна вернуть')}${block('in', 'Мне должны')}
${open.length ? '' : `<section class="sec"><h2>Никто никому не должен</h2><p class="empty" style="padding-top:8px">Скинулись на ужин или одолжила подруге? Запиши, чтобы не держать в голове.</p><button class="main" style="margin-top:12px" data-act="fab">Записать долг</button></section>`}
${done.length ? `<section class="sec"><h2>Закрытые</h2><ul class="list">${done.map(row).join('')}</ul></section>` : ''}`;
  },
  me() {
    const n = Math.floor(L.diff('2026-01-01', today())), msg = PERSONAL.daily[((n % PERSONAL.daily.length) + PERSONAL.daily.length) % PERSONAL.daily.length] || '';
    let clock = ''; try { if (S.tz) clock = new Date().toLocaleTimeString('ru-RU', { timeZone: S.tz, hour: '2-digit', minute: '2-digit' }); } catch {}
    return `<section class="top"><h1 style="font-size:17px">Для тебя, ${esc(myName())}</h1><p class="msg">${esc(msg)}</p><p class="sign">${esc(PERSONAL.sign)}</p>${clock ? `<p style="margin-top:20px">Дома сейчас <b>${clock}</b></p>` : ''}</section>
<section class="sec"><h2 style="margin-bottom:10px">Открой, когда…</h2><div class="envs">${PERSONAL.letters.map((l, i) => `<button class="env" data-act="letter" data-n="${i}"><svg viewBox="0 0 208 138" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H208L104 78Z" fill="var(--p1)"/><path d="M0 0L104 78L208 0" fill="none" stroke="var(--p2)" stroke-width="2"/><path d="M104 74s-13-8-13-17a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 9-13 17-13 17z" fill="var(--p4)"/></svg><span>${esc(l.when)}</span></button>`).join('')}</div></section>
<section class="sec"><header><h2>Копилка</h2><button class="link" data-act="newgoal">Добавить цель</button></header>${S.goals.length ? S.goals.map(g => `<div class="goal"><div class="ln"><button data-act="goal" data-id="${esc(g.id)}"><b>${esc(g.title)}</b></button><button class="pill" data-act="topup" data-id="${esc(g.id)}" aria-label="Отложить: ${esc(g.title)}">Отложить</button></div><div class="track"><i style="width:${Math.min(100, g.saved / g.amt * 100)}%"></i></div><span class="muted">${g.saved >= g.amt ? 'Накоплено! ' : ''}${fmt(g.saved)} из ${fmt(g.amt)}</span></div>`).join('') : '<p class="empty">Билет домой, новый телефон или выходные у моря: выбери цель и откладывай понемногу.</p>'}</section>
<section class="sec"><header><h2>Заметки</h2><button class="link" data-act="newnote">Новая заметка</button></header>${[...S.notes].sort((a, b) => b.ts - a.ts).map(x => `<button class="note" data-act="note" data-id="${esc(x.id)}">${esc(x.text.length > 220 ? x.text.slice(0, 220) + '…' : x.text)}<small>${dm(L.iso(new Date(x.ts)))}</small></button>`).join('') || '<p class="empty">Адреса, списки, мысли. Видишь их только ты.</p>'}</section>
<section class="sec"><h2>Настройки и данные</h2><ul class="list">${[['settings', 'Валюта, лимит, имя', `${CUR[S.cur] || S.cur}${S.limit ? `, ${fmt(S.limit)} в день` : ''}`], ['backup', 'Сохранить копию', S.backup ? `Последняя: ${nice(L.iso(new Date(S.backup))).toLowerCase()}` : 'Записи есть только на этом телефоне'], ['restore', 'Загрузить из копии', 'Например, на новом телефоне'], ['csv', 'Выгрузить траты в Excel', 'Таблица со всеми записями']].map(([a, t, s]) => `<li><button class="row" data-act="${a}"><span class="t"><b>${t}</b><span>${s}</span></span>${ic('next')}</button></li>`).join('')}</ul><input type="file" id="file" accept=".json,application/json" hidden></section>`;
  }
};
const seg = (name, o, v) => `<div class="seg" data-seg="${name}">${Object.entries(o).map(([k, t]) => `<button type="button" data-act="seg" data-v="${k}" aria-pressed="${k === v}">${t}</button>`).join('')}</div>`;
const hist = () => {
  const [a, b] = L.period(ui.kind, ui.ref), q = ui.q.trim().toLowerCase();
  const list = newest(S.exp.filter(x => q ? (x.note + ' ' + catName(x.cat)).toLowerCase().includes(q) : x.date >= a && x.date <= b && (!ui.pick || x.date.startsWith(ui.pick)) && (!ui.cat || (CATS[x.cat] ? x.cat : 'other') === ui.cat)));
  if (!list.length) return `<p class="empty">${q ? 'Ничего не нашлось.' : 'Здесь пока нет записей.'}</p>`;
  const by = new Map(); for (const x of list.slice(0, 300)) by.set(x.date, [...(by.get(x.date) || []), x]);
  return [...by].map(([d, xs]) => `<div class="dayhead"><span>${nice(d)}</span><span class="num">${fmt(L.sum(xs))}</span></div><ul class="list">${xs.map(expRow).join('')}</ul>`).join('') + (list.length > 300 ? '<p class="empty">Показаны последние 300 записей. Выбери период короче, чтобы увидеть остальные.</p>' : '');
};
const isApp = () => navigator.standalone === true || matchMedia('(display-mode:standalone)').matches;
const installHint = () => /iPhone|iPad/.test(navigator.userAgent) && !isApp() && self === top ? '<div class="hint"><b>Поставь приложение на экран</b>В Safari нажми «Поделиться», затем «На экран „Домой“». Записывай траты уже оттуда: у иконки и у Safari записи хранятся отдельно.</div>' : '';

const render = () => {
  document.body.classList.toggle('boot', !S.ready);
  if (!S.ready) {
    $('#view').innerHTML = `<section class="hero" style="height:auto;padding-bottom:275px"><h1 style="font-size:clamp(28px,8.600vw,42px);margin-top:14px;overflow-wrap:anywhere">Привет, ${esc(PERSONAL.name)}!</h1><p style="margin-top:14px;font-size:18px;max-width:30ch">Это твой личный дневник трат. Записи хранятся только на твоём телефоне.</p><p class="sign">${esc(PERSONAL.sign)}</p><div class="small-f">${flower(0)}</div></section>${installHint()}<section class="sec stack"><button class="main" data-act="settings">Начать</button><button class="pill" style="width:100%;min-height:54px" data-act="restore">У меня есть копия</button><input type="file" id="file" accept=".json,application/json" hidden></section>`;
    return;
  }
  $('#view').innerHTML = V[tab]();
  $('#tabs').innerHTML = Object.entries(TABS).map(([k, t]) => `<button data-act="tab" data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}>${ic(k)}${t}</button>`).join('');
  $('#fab').style.display = tab === 'me' ? 'none' : '';
  $('#fab').setAttribute('aria-label', { plan: 'Запланировать трату', debt: 'Записать долг' }[tab] || 'Записать трату');
};

// ---------- Шторка с формой ----------
const dlg = $('#sheet'); let onSave = null, form = {}, onSeg = null;
const sheet = ({ title, body, ok = 'Сохранить', save: fn, del, small, focus, seg: sg }) => {
  onSave = fn; onSeg = sg || null; dlg.className = small ? 'short' : '';
  dlg.innerHTML = `<form method="dialog" novalidate><div class="bar"><button type="button" data-act="close">${fn ? 'Отмена' : 'Закрыть'}</button><h2 id="sheetTitle">${esc(title)}</h2>${fn ? `<button class="ok">${ok}</button>` : '<span style="width:92px"></span>'}</div><div class="body">${body}<p class="err" role="alert"></p>${del ? `<button type="button" class="del">${del[0]}</button>` : ''}</div></form>`;
  if (del) dlg.querySelector('.del').onclick = del[1];
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  // Фокус в том же нажатии, иначе айфон не покажет клавиатуру
  if (focus) dlg.querySelector(focus)?.focus(); else dlg.querySelector('[data-act=close]').focus({ preventScroll: true });
};
const val = id => dlg.querySelector('#' + id)?.value.trim() ?? '';
const fail = m => { dlg.querySelector('.err').textContent = m; dlg.querySelector('.err').scrollIntoView({ block: 'nearest' }); return false; };
const amtField = (v = '', alt) => `<div class="amt"><input id="amt" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Сумма" value="${v ? String(v).replace('.', ',') : ''}">${alt ? `<button type="button" data-act="swap" aria-label="Сменить валюту ввода">${sym(form.cur)} ⇄</button>` : `<span>${sym(S.cur)}</span>`}</div><p class="muted" id="conv" style="min-height:21px"></p>`;
const field = (id, label, html, small = '') => `<label for="${id}">${label}${small ? `<small>${small}</small>` : ''}</label>${html}`;
const inp = (id, v = '', a = '') => `<input id="${id}" class="f" autocomplete="off" value="${esc(v)}" ${a}>`;
const sel = (id, o, v) => `<select id="${id}" class="f">${Object.entries(o).map(([k, t]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
const cats = () => `<div class="cats" role="group" aria-label="Категория">${Object.entries(CATS).map(([k, t]) => `<button type="button" data-act="setcat" data-c="${k}" aria-pressed="${form.cat === k}">${ic(k)}${t}</button>`).join('')}</div>`;
const conv = () => {
  const el = dlg.querySelector('#conv'), n = L.amount(val('amt')); if (!el) return;
  el.textContent = !(S.home && S.rate) || isNaN(n) ? '' : form.cur === S.home ? `≈ ${fmt(L.round(n / S.rate))}` : homeAmt(n);
};
const drop = (key, id, msg) => () => { dlg.close(); change(() => S[key] = S[key].filter(x => x.id !== id), msg); };
const put = (key, x, data) => { if (x) Object.assign(S[key].find(y => y.id === x.id), data); else S[key].push({ id: uid(), ...data }); };

const F = {
  exp(x) {
    form = { cat: x?.cat || newest(S.exp)[0]?.cat || 'food', cur: S.cur };
    if (!CATS[form.cat]) form.cat = 'other';
    sheet({ title: x ? 'Изменить трату' : 'Новая трата', focus: x ? '' : '#amt',
      body: amtField(x?.amt, S.home && S.rate) + cats() + field('note', 'Заметка', inp('note', x?.note, 'maxlength="200" placeholder="Кофе по дороге"')) + field('date', 'Когда', inp('date', x?.date || today(), 'type="date"')),
      del: x && ['Удалить трату', drop('exp', x.id, 'Трата удалена')],
      save() {
        let amt = L.amount(val('amt')); if (isNaN(amt)) return fail('Напиши сумму больше нуля, например 12,50');
        if (form.cur !== S.cur) amt = L.round(amt / S.rate);
        if (!(amt > 0)) return fail('Сумма получилась слишком маленькой');
        const date = val('date'); if (!L.isDay(date)) return fail('Выбери дату');
        change(() => put('exp', x, { amt, cat: form.cat, note: val('note'), date, ts: x?.ts || Date.now() }), x ? '' : `Записано: ${fmt(amt)}`);
      } });
    conv();
  },
  plan(x, date) {
    form = { cat: x?.cat || 'home', cur: S.cur };
    sheet({ title: x ? 'Изменить план' : 'Запланировать', focus: x ? '' : '#amt',
      body: amtField(x?.amt) + field('title', 'Что оплатить', inp('title', x?.title, 'maxlength="80" placeholder="Аренда комнаты"')) + field('date', x ? 'Ближайшая дата' : 'Когда', inp('date', x ? L.planDate(x) : date || today(), 'type="date"')) + field('rep', 'Повторять', sel('rep', REP, x?.rep || 'none')) + cats(),
      del: x && ['Удалить из планов', drop('plans', x.id, 'План удалён')],
      save() {
        const amt = L.amount(val('amt')), d = val('date'), rep = val('rep'); if (isNaN(amt)) return fail('Напиши сумму больше нуля');
        if (!L.isDay(d)) return fail('Выбери дату');
        const same = x && x.rep === rep && L.planDate(x) === d; // не теряем исходное число месяца
        change(() => put('plans', x, { amt, title: val('title'), cat: form.cat, rep, start: same ? x.start : d, idx: same ? x.idx : 0 }));
      } });
    conv();
  },
  debt(x) {
    form = { dir: x?.dir || 'in', cur: S.cur };
    const names = [...new Set(S.debts.map(d => d.who))];
    sheet({ title: x ? 'Долг' : 'Новый долг', focus: x ? '' : '#amt', seg: v => form.dir = v,
      body: seg('dir', { in: 'Мне должны', out: 'Я должна' }, form.dir) + amtField(x?.amt) + field('who', 'Кто', inp('who', x?.who, 'maxlength="60" placeholder="Имя" list="names"') + `<datalist id="names">${names.map(n => `<option value="${esc(n)}">`).join('')}</datalist>`) + field('note', 'За что', inp('note', x?.note, 'maxlength="200" placeholder="Ужин в пятницу"')) + field('due', 'Вернуть до', inp('due', x?.due, 'type="date"'), 'Можно не указывать')
        + (x?.pays.length ? `<h2 style="margin-top:24px">Возвраты</h2><ul class="list">${x.pays.map(p => `<li><div class="row"><span class="t">${nice(p.date)}</span><span class="num">${fmt(p.amt)}</span></div></li>`).join('')}</ul>` : ''),
      del: x && ['Удалить долг', drop('debts', x.id, 'Долг удалён')],
      save() {
        const amt = L.amount(val('amt')); if (isNaN(amt)) return fail('Напиши сумму больше нуля'); if (!val('who')) return fail('Напиши имя');
        change(() => put('debts', x, { amt, dir: form.dir, who: val('who'), note: val('note'), due: val('due'), date: x?.date || today(), pays: x?.pays || [] }));
      } });
    conv();
  },
  repay(d) {
    form = { cur: S.cur }; const left = L.debtLeft(d);
    sheet({ title: d.dir === 'in' ? 'Мне вернули' : 'Я вернула', small: true, body: `<p>${esc(d.who)}, осталось ${fmt(left)}. Можно записать и часть.</p>` + amtField(left),
      save() {
        const amt = L.amount(val('amt')); if (isNaN(amt)) return fail('Напиши сумму больше нуля'); if (amt > left) return fail(`Это больше остатка: ${fmt(left)}`);
        change(() => S.debts.find(x => x.id === d.id).pays.push({ id: uid(), amt, date: today() }), amt === left ? 'Долг закрыт' : 'Возврат записан');
      } });
    conv();
  },
  goal(x) {
    form = { cur: S.cur };
    sheet({ title: x ? 'Изменить цель' : 'Новая цель', focus: x ? '' : '#title', body: field('title', 'На что копим', inp('title', x?.title, 'maxlength="80" placeholder="Билет домой"')) + '<p style="margin-top:20px;font-weight:600">Сколько нужно</p>' + amtField(x?.amt),
      del: x && ['Удалить цель', drop('goals', x.id, 'Цель удалена')],
      save() { const amt = L.amount(val('amt')); if (!val('title')) return fail('Напиши, на что копим'); if (isNaN(amt)) return fail('Напиши сумму больше нуля'); change(() => put('goals', x, { title: val('title'), amt, saved: x?.saved || 0 })); } });
    conv();
  },
  topup(g) {
    form = { cur: S.cur, dir: 'in' };
    sheet({ title: g.title, small: true, focus: '#amt', seg: v => form.dir = v, body: seg('dir', { in: 'Отложить', out: 'Взять' }, 'in') + amtField() + `<p class="muted">Сейчас в копилке ${fmt(g.saved)}</p>`,
      save() {
        const amt = L.amount(val('amt')); if (isNaN(amt)) return fail('Напиши сумму больше нуля'); if (form.dir === 'out' && amt > g.saved) return fail(`В копилке только ${fmt(g.saved)}`);
        const sv = L.round(g.saved + (form.dir === 'in' ? amt : -amt)); change(() => S.goals.find(x => x.id === g.id).saved = sv, sv >= g.amt ? 'Цель достигнута!' : form.dir === 'in' ? 'Отложено' : 'Готово');
      } });
  },
  note(x) {
    sheet({ title: x ? 'Заметка' : 'Новая заметка', focus: x ? '' : '#text', body: `<textarea id="text" class="f" maxlength="5000" aria-label="Текст заметки" style="min-height:45dvh">${esc(x?.text || '')}</textarea>`, del: x && ['Удалить заметку', drop('notes', x.id, 'Заметка удалена')],
      save() { if (!val('text')) return fail('Заметка пустая'); change(() => put('notes', x, { text: val('text'), ts: Date.now() })); } });
  },
  settings() {
    const old = S.cur, has = [S.exp, S.plans, S.debts, S.goals].some(a => a.length);
    sheet({ title: S.ready ? 'Настройки' : 'Знакомство', ok: S.ready ? 'Сохранить' : 'Готово',
      body: field('name', 'Как тебя называть', inp('name', myName(), 'maxlength="30"')) + field('cur', 'Валюта, в которой тратишь', sel('cur', CUR, S.cur)) + `<div id="kbox" hidden>${field('k', '<span id="klab"></span>', inp('k', '', 'inputmode="decimal"'), 'По этому курсу пересчитаются все записи')}</div>`
        + field('home', 'Вторая валюта', sel('home', { '': 'Не показывать', ...CUR }, S.home), 'Покажу суммы и в ней, чтобы было понятнее') + `<div id="rbox">${field('rate', '<span id="rlab"></span>', inp('rate', S.rate ? String(S.rate).replace('.', ',') : '', 'inputmode="decimal" placeholder="0"'), 'Курс можно поменять в любой момент')}</div>`
        + field('limit', 'Лимит на день', inp('limit', S.limit ? String(S.limit).replace('.', ',') : '', 'inputmode="decimal" placeholder="Без лимита"'), 'Пион на главном экране теряет лепестки, когда лимит тратится') + field('tz', 'Время дома', sel('tz', { '': 'Не показывать', ...ZONES }, S.tz)),
      save() {
        const cur = val('cur'), home = val('home') === cur ? '' : val('home'), num = id => val(id) ? L.parse(val(id)) : 0, rate = num('rate'), limit = num('limit'), k = num('k');
        if (home && !(rate > 0)) return fail('Напиши курс второй валюты');
        if (isNaN(limit)) return fail('Лимит должен быть числом');
        if (has && cur !== old && !(k > 0)) return fail('Напиши курс, чтобы пересчитать записи');
        change(() => { const same = L.round(limit) === S.limit; S.limit = L.round(limit); if (has && cur !== old) { L.convert(S, k); if (!same) S.limit = L.round(limit); } Object.assign(S, { cur, home, rate: home ? rate : 0, name: val('name'), tz: val('tz'), ready: true }); });
        navigator.storage?.persist?.().catch(() => {});
      } });
    const upd = () => {
      const c = val('cur'), h = val('home');
      dlg.querySelector('#kbox').hidden = !(has && c !== old); dlg.querySelector('#klab').textContent = `Сколько ${sym(c)} в 1 ${sym(old)}`;
      dlg.querySelector('#rbox').hidden = !h || h === c; dlg.querySelector('#rlab').textContent = h ? `Сколько ${sym(h)} в 1 ${sym(c)}` : '';
    };
    dlg.querySelector('#cur').onchange = dlg.querySelector('#home').onchange = e => { dlg.querySelector('#rate').value = ''; upd(); }; upd();
  }
};
dlg.addEventListener('submit', e => { e.preventDefault(); const n = dlg.firstChild; if (onSave && onSave() !== false && dlg.firstChild === n) dlg.close(); });
dlg.addEventListener('input', e => { if (e.target.id === 'amt') conv(); });
dlg.addEventListener('close', () => { dlg.innerHTML = ''; onSave = null; });
let downOut = false; // закрываем только если и нажали, и отпустили мимо шторки
dlg.addEventListener('pointerdown', e => { downOut = e.target === dlg && e.clientY < dlg.getBoundingClientRect().top; });
dlg.addEventListener('click', e => { if (downOut && e.target === dlg) dlg.close(); });

// ---------- Копия и выгрузка ----------
const give = async (name, text, type) => {
  const file = new File([text], name, { type });
  if (/iPhone|iPad|Android/.test(navigator.userAgent) && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); return true;
};
const restore = async f => {
  let c = null; try { c = L.clean(JSON.parse(await f.text())); } catch {}
  if (!c) return toast('Это не похоже на файл копии');
  sheet({ title: 'Загрузить копию?', small: true, ok: 'Загрузить', body: `<p>В файле: траты (${c.exp.length}), планы (${c.plans.length}), долги (${c.debts.length}), заметки (${c.notes.length}).</p><p style="margin-top:10px">Записи, которые сейчас есть в приложении, заменятся на записи из файла.</p>`, save() { change(() => { S = c; S.ready = true; }, 'Копия загружена'); } });
};

// ---------- Нажатия ----------
const find = (k, id) => S[k].find(x => x.id === id);
const A = {
  tab(d) { tab = d.tab; if (tab === 'plan') ui.planDay = ''; if (tab === 'stat') Object.assign(ui, { ref: today(), pick: '', cat: '', q: '' }); render(); scrollTo(0, 0); },
  fab() { tab === 'plan' ? F.plan(null, ui.planDay) : tab === 'debt' ? F.debt() : F.exp(); },
  exp: d => F.exp(find('exp', d.id)), plan: d => F.plan(find('plans', d.id)), debt: d => F.debt(find('debts', d.id)), repay: d => F.repay(find('debts', d.id)),
  goal: d => F.goal(find('goals', d.id)), topup: d => F.topup(find('goals', d.id)), note: d => F.note(find('notes', d.id)),
  newplan: () => F.plan(null, ui.planDay), newgoal: () => F.goal(), newnote: () => F.note(), settings: () => F.settings(),
  pay(d) {
    const p = find('plans', d.id);
    change(() => { S.exp.push({ id: uid(), amt: p.amt, cat: p.cat, note: p.title, date: today(), ts: Date.now() }); if (p.rep === 'none') S.plans = S.plans.filter(x => x !== p); else p.idx++; }, 'Записано в траты за сегодня');
  },
  seg(d, el) {
    const box = el.parentNode; if (box.dataset.seg === 'kind') { ui.kind = d.v; ui.ref = today(); ui.pick = ui.cat = ''; return render(); }
    for (const b of box.children) b.setAttribute('aria-pressed', b === el); onSeg?.(d.v);
  },
  shift(d) { ui.ref = L.shift(ui.kind, ui.ref, +d.n); ui.pick = ui.cat = ''; render(); },
  pick(d) { ui.pick = ui.pick === d.k ? '' : d.k; ui.q = ''; render(); }, cat(d) { ui.cat = ui.cat === d.c ? '' : d.c; ui.q = ''; render(); }, clear() { ui.pick = ui.cat = ''; render(); },
  cal(d) { ui.month = L.addMonths(ui.month, +d.n); ui.planDay = ''; render(); }, planday(d) { ui.planDay = ui.planDay === d.d ? '' : d.d; render(); }, col(d) { ui.col = +d.n; render(); },
  letter(d) { const l = PERSONAL.letters[d.n]; sheet({ title: 'Письмо', small: true, body: `<h2>Открой, когда ${esc(l.when)}</h2><p class="letter">${esc(l.text)}</p><p class="sign" style="margin:0 0 16px">${esc(PERSONAL.sign)}</p>` }); },
  setcat(d) { form.cat = d.c; for (const b of dlg.querySelectorAll('.cats button')) b.setAttribute('aria-pressed', b.dataset.c === d.c); },
  swap(d, el) { form.cur = form.cur === S.cur ? S.home : S.cur; el.textContent = sym(form.cur) + ' ⇄'; conv(); dlg.querySelector('#amt').focus(); },
  close: () => dlg.close(), restore: () => $('#file').click(),
  async backup() { if (await give(`traty-kopiya-${today()}.json`, JSON.stringify({ ...S, backup: Date.now() }), 'application/json')) change(() => S.backup = Date.now()); },
  csv() { give(`traty-${today()}.csv`, L.csv(S, catName), 'text/csv'); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && A[b.dataset.act]) A[b.dataset.act](b.dataset, b); });
document.addEventListener('input', e => { if (e.target.id === 'search') { ui.q = e.target.value; $('#hist').innerHTML = hist(); } });
document.addEventListener('change', e => { if (e.target.id === 'file' && e.target.files[0]) { restore(e.target.files[0]); e.target.value = ''; } });

// Новый день или открыто в другой вкладке: обновляем экран
let last = today();
const wake = () => { if (document.hidden || dlg.open) return; const t = today(); if (t !== last) { last = t; ui.ref = t; ui.month = t.slice(0, 8) + '01'; render(); } else if (tab === 'me' && S.ready) { const y = scrollY; render(); scrollTo(0, y); } };
document.addEventListener('visibilitychange', wake); setInterval(wake, 6e4);
addEventListener('storage', e => { if (e.key === KEY && e.newValue) { try { S = L.clean(JSON.parse(e.newValue)) || S; } catch {} if (!dlg.open) render(); } });

render();
if (!saveOk) toast('Память недоступна: записи не сохранятся. Проверь, что это не приватная вкладка');
if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => {});
}
