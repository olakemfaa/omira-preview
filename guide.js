// The guide pages: menu, moving backgrounds, and one hands-on piece per guide. Every word is already in the page; this only shows and hides it.
import { paint } from './life.js'; import { BIZ, ORDER, RATE, at } from './data.js'; import { icon } from './pick.js';
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, main = $('#main'), usd = (n, d = 0) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const up = $('.logo').getAttribute('href').split('#')[0], fill = i => i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min) * 100 + '%');
$('#indm').innerHTML = `<p><a href="${up}industries/">Industries we serve</a></p>` + ORDER.map(k => `<a href="${up}${at(k)}"><i>${icon(k)}</i>${BIZ[k].name}</a>`).join('');
const menu = v => { $('#nav').classList.toggle('open', v); $('#burger').setAttribute('aria-expanded', v); $('#burger').textContent = v ? 'Close' : 'Menu'; }, sub = v => { $('#indm').hidden = !v; $('#ind').setAttribute('aria-expanded', v); };
$('#burger').onclick = () => menu(!$('#nav').classList.contains('open')); $('#ind').onclick = e => { e.stopPropagation(); sub($('#indm').hidden); }; document.addEventListener('click', e => { if (!e.target.closest('.sub')) sub(false); }); addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#indm').hidden) $('#ind').focus(); sub(false); menu(false); } });
document.addEventListener('input', e => { if (e.target.type === 'range') fill(e.target); });

// ---------- what every guide shares: details typed once, email or text, copy, and where you are on the page
const vals = {}; $$('[data-in]').forEach(i => vals[i.dataset.in] = i.value);
const spread = (r = document) => $$('[data-f]', r).forEach(b => { b.textContent = vals[b.dataset.f] || '[' + ({ name: 'name', job: 'job', price: 'price', until: 'date', me: 'your name', biz: 'your business', amt: 'amount', no: 'number' })[b.dataset.f] + ']'; });
document.addEventListener('input', e => { const k = e.target.dataset?.in; if (k) { vals[k] = e.target.value.trim(); $$(`[data-in="${k}"]`).forEach(i => i !== e.target && (i.value = e.target.value)); spread(); } }); spread();
main.addEventListener('click', async e => {
  const t = e.target.closest('.tg2 button'); if (t) { const box = t.closest('.mail,.paper'); $$('.tg2 button', box).forEach(b => b.setAttribute('aria-pressed', b === t)); if (box.matches('.mail')) $$('.msg', box).forEach(m => m.hidden = !m.classList.contains(t.dataset.v)); else letter(); }
  const c = e.target.closest('.cp'); if (c) { const m = $$('.msg', c.parentNode).find(x => !x.hidden), was = c.dataset.t ||= c.textContent; try { await navigator.clipboard.writeText(m.innerText.replace(/^Subject: .*\n+/, '')); c.textContent = 'Copied'; } catch { getSelection().selectAllChildren(m); c.textContent = 'Selected. Press copy.'; } setTimeout(() => c.textContent = was, 2200); }
});
if (innerWidth < 1000) $('aside details')?.removeAttribute('open');
$('aside ol')?.addEventListener('click', () => { if (innerWidth < 1000) $('aside details').open = false; });
{ const secs = $$('article>section'), links = $$('aside a'); if (secs.length) { const o = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) links.forEach(a => a.getAttribute('href') === '#' + x.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-20% 0px -70%' }); secs.forEach(s => o.observe(s)); } }
const seen = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('go'); seen.unobserve(x.target); } }), { threshold: .25 }); $$('.rng,.zones,.two2,.ladder').forEach(x => seen.observe(x));

// ---------- cost: guess the cheapest tag, then price your own hours
if ($('#tags')) {
  $('#tags ul').onclick = e => { const b = e.target.closest('.tag'); if (!b || $('#tags').classList.contains('open')) return; const i = +b.dataset.i; $('#tags').classList.add('open'); $$('.tag').forEach((t, j) => { t.classList.toggle('mine', j === i); t.classList.toggle('low', j === 3); $('.t2', t).removeAttribute('aria-hidden'); $('.t1', t).setAttribute('aria-hidden', 'true'); });
    $('#tq').innerHTML = i === 3 ? '<b>You looked past the big number.</b> Most of a price is hidden in the hours. Divide one by the other every time.' : `<b>That one’s ${$('.t2 b', b).textContent} an hour.</b> The biggest number on the wall was ${i === 2 ? 'cheaper than two of the others, and still not the lowest' : '$1,988, and it’s cheaper by the hour'}. Always divide the price by the hours.`; };
  const h = $('#hm'), f = () => { const n = +h.value, us = [n * 25, n * 45], os = [n * 4, n * 20], em = n * RATE.wage * (1 + RATE.tax), om = n >= 160 ? 600 : Math.min(600, Math.max(380, n * RATE.part)), max = us[1]; $('#hmo').textContent = n;
    const row = (t, a, b, us) => `<li${us ? ' class="us"' : ''}><span>${t}</span><i><u${a === b ? ' class="pt"' : ''} style="left:${a / max * 100}%${a === b ? '' : `;width:${(b - a) / max * 100}%`}"></u></i><b>${a === b ? usd(a) : `${usd(a)} to ${usd(b)}`}</b></li>`;
    $('#bars').innerHTML = row('Assistant in the U.S.', ...us) + row('Employee, with payroll tax', em, em) + row('Assistant overseas', ...os) + row('Omira', om, om, 1);
    $('#tip').innerHTML = n * 25 <= 380 ? `<b>We’re not the best fit at ${n} hours.</b> Our minimum is 80. Buy a small block from someone who sells by the hour.` : n < 80 ? `<b>You’d pay for 80 hours and use ${n}.</b> That works if there’s more you could hand over. If not, buy fewer hours somewhere else.` : n < 130 ? `<b>${n} hours at $4.75.</b> That’s about ${Math.round(n * 12 / 52)} hours a week. A cheap freelancer could cost less, so compare who’s checking their work.` : '<b>Take full-time.</b> From about 127 hours, $600 for the whole 160 is the lower price.'; };
  h.oninput = f; f(); fill(h);
}

// ---------- hire: ask five questions, pick the better answer, make the call
if ($('#room')) {
  const Q = $$('.qs>li'), picks = []; let n = 0;
  $('#room').onclick = e => { const a = e.target.closest('[data-a]'), x = e.target.closest('.nxq'), v = e.target.closest('[data-h]');
    if (a && picks[n] === undefined) { const li = Q[n], w = +li.dataset.w; picks[n] = +a.dataset.a; li.classList.add('told'); $$('[data-a]', li).forEach((b, i) => { b.classList.toggle('better', i === w); b.classList.toggle('mine', i === picks[n]); b.disabled = true; }); $('.why1', li).hidden = false; $('.nxq', li).focus({ preventScroll: true }); }
    if (x) { Q[n].hidden = true; if (++n < 5) { Q[n].hidden = false; $('[data-a]', Q[n]).focus({ preventScroll: true }); $('#rs').textContent = `${n} down, ${5 - n} to go.`; } else { $('.qs').hidden = true; $('#verd').hidden = false; const g = picks.filter((p, i) => p === +Q[i].dataset.w).length; $('#rs').textContent = `You picked the stronger answer ${g} time${g === 1 ? '' : 's'} out of 5.`; $('#verd [data-h]').focus({ preventScroll: true }); } }
    if (v) { const b = v.dataset.h === '1'; $$('#verd [data-h]').forEach(y => y.setAttribute('aria-pressed', y === v)); $('#vout').innerHTML = b ? '<p><b>We would too.</b> B was less polished on the phone, and that takes ten minutes to teach. Asking first, owning mistakes and saying “I don’t know yet” take much longer.</p><p>Now use the same five questions on a real person. <a href="#questions">Here they are with what to listen for.</a></p>' : '<p><b>A is easy to like.</b> The greeting was great. But A gave a discount without asking, and says there are never any mistakes. You’d find out about those from a customer.</p><p>Go back over the answers, or see <a href="#questions">what to listen for in each one</a>.</p>'; } };
}

// ---------- quote: four decisions, and the customer's side of each one
if ($('#wait')) {
  const D = $$('.day1'), dots = $$('.dots li'); let n = 0, good = 0; const show = i => { D.forEach((d, j) => d.hidden = j !== i); dots.forEach((l, j) => { l.classList.toggle('at', j === i); }); };
  $('#wait').onclick = e => { const o = e.target.closest('[data-o]'), x = e.target.closest('.nxd'), d = D[n];
    if (o?.matches('button') && !d.classList.contains('told')) { d.classList.add('told'); const g = +o.dataset.g; good += g; dots[n].classList.add(g ? 'y' : 'n'); $$('button[data-o]', d).forEach(b => { b.classList.toggle('mine', b === o); b.disabled = true; }); $('.hid', d).hidden = true; $('.shown', d).hidden = false; $$('.out', d).forEach(p => p.hidden = p.dataset.o !== o.dataset.o); $('.inb', d).classList.add(g ? 'top' : 'sink'); $('.nxd', d).focus({ preventScroll: true }); }
    if (x) { n++; show(n); if (n < 4) $('button', D[n]).focus({ preventScroll: true }); else { const [h, p] = good >= 3 ? ['“Yes, let’s start on the 1st.”', 'Dana needed two answers, a date and a little patience. You gave all of them in four short messages. Some customers will still say no. The point is that you find out.'] : good === 2 ? ['“We went with someone else, but I’ll keep your number.”', 'It was close. The other company answered the question Dana’s partner asked. You can answer it first next time.'] : ['No reply.', 'Dana never decided against you. They just never had a reason to write back. That’s how most quotes end, and it’s fixable.']; $('#dh').textContent = h; $('#dp').textContent = p; $('#dh').tabIndex = -1; $('#dh').focus({ preventScroll: true }); } }
    if (e.target.id === 'again') { n = good = 0; D.forEach(q => { q.classList.remove('told'); $$('button[data-o]', q).forEach(b => { b.disabled = false; b.classList.remove('mine'); }); $('.inb', q)?.classList.remove('top', 'sink'); if ($('.hid', q)) { $('.hid', q).hidden = false; $('.shown', q).hidden = true; } }); dots.forEach(l => l.className = ''); show(0); } };
}

// ---------- past due: one letter, seven days, less and less patience
const STAMP = ['Not due yet', 'Due today', '3 days late', '10 days late', '21 days late', '30 days late', 'Final notice'], BILLS = $$('.bills .mail');
function letter() { const i = +$('#dl').value, m = BILLS[i], v = $('.paper [aria-pressed=true]').dataset.v, L = $('#letter'); $('#late').closest('.gx').dataset.s = i; $('#dlo').textContent = $('header time', m).textContent; $('#dl').setAttribute('aria-valuetext', $('header time', m).textContent); $('#tone').innerHTML = `<b>${$('h3', m).textContent}.</b> ${$('header p', m).textContent}`; L.innerHTML = $('.msg.' + v, m).innerHTML; L.className = 'msg ' + v; $('#stamp').textContent = STAMP[i]; if (!calm) { $('.paper').getAnimations({ subtree: true }).forEach(a => a.cancel()); $('#stamp').animate([{ opacity: 0, scale: 1.9 }, { opacity: 1, scale: 1 }], { duration: 260, easing: 'cubic-bezier(.3,0,.2,1)' }); $$('p', L).forEach(p => p.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 -10% 0)' }], { duration: 420, easing: 'ease-out' })); } }
if ($('#late')) { $('#dl').oninput = letter; letter(); }

$$('input[type=range]').forEach(fill); paint(main); document.documentElement.classList.add('js-m'); document.body.dataset.ready = '1';
