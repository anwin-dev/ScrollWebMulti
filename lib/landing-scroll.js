// Landing page scroll choreography (GSAP + ScrollTrigger + Lenis).
// Ported from the original single-file site; logic is unchanged.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createLife } from './lifecycle';

/** Starts the scroll animations. Returns a cleanup function. */
export function initLandingScroll() {
  const life = createLife();
  try { run(life); } catch (err) { console.error('[landing-scroll]', err); }
  return life.dispose;
}

function run(life) {
  // Track window listeners and the animation loop so everything is torn down on unmount.
  const addEventListener = (...a) => { window.addEventListener(...a); life.add(() => window.removeEventListener(...a)); };
  const requestAnimationFrame = cb => (life.disposed ? 0 : (life.raf = window.requestAnimationFrame(cb)));

  // Shared state read by the WebGL particle scene below.
  window.RD = { p: 0, alpha: 0.9 };

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  // ---- smooth scrolling
  let lenis = null;
  if (!reduce && Lenis) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = t => lenis.raf(t * 1000);
  gsap.ticker.add(raf);
  life.add(() => { gsap.ticker.remove(raf); lenis.destroy(); });
    gsap.ticker.lagSmoothing(0);
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const el = id.length > 1 && document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: 'smooth' });
  }));

  // ---- nav: hide on scroll down, show on scroll up
  const nav = document.querySelector('.nav');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: s => {
      const y = s.scroll();
      nav.classList.toggle('scrolled', y > 40);
      nav.classList.toggle('hidden', s.direction === 1 && y > 300);
    }
  });

  // ---- hero intro + exit
  gsap.from('.hero-title .line > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.12, delay: 0.15 });
  gsap.from(['.hero .eyebrow', '.hero-sub', '.hero-cta', '.scroll-hint'], { y: 30, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.55 });
  gsap.to('.hero-inner', { yPercent: -25, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // ---- particle story: each step morphs the particles to the next shape
  const steps = gsap.utils.toArray('.step');
  const prog = [0, 0, 0, 0, 0];
  const sync = () => {
    RD.p = prog.reduce((a, b) => a + b, 0);
    RD.alpha = 0.9 - 0.6 * prog[4];
  };
  const track = i => s => { prog[i] = s.progress; sync(); };
  steps.forEach((el, i) => {
    ScrollTrigger.create({ trigger: el, start: 'top 100%', end: 'top 35%', onUpdate: track(i), onToggle: track(i), onRefresh: track(i) });
    gsap.from(el.querySelectorAll('.step-body > *'), { y: 60, opacity: 0, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 30%', scrub: 1 } });
  });
  ScrollTrigger.create({ trigger: '.hscroll', start: 'top 95%', end: 'top 15%', onUpdate: track(4), onToggle: track(4), onRefresh: track(4) });

  // step counter
  const counter = document.querySelector('.step-counter');
  const scNum = counter.querySelector('.sc-current');
  const scBar = counter.querySelector('.sc-bar i');
  ScrollTrigger.create({ trigger: '.steps', start: 'top center', end: 'bottom center',
    toggleClass: { targets: counter, className: 'on' },
    onUpdate: s => gsap.set(scBar, { scaleX: s.progress }) });
  steps.forEach((el, i) => ScrollTrigger.create({ trigger: el, start: 'top center', end: 'bottom center',
    onToggle: s => { if (s.isActive) scNum.textContent = String(i + 1).padStart(2, '0'); } }));

  // ---- horizontal feature scroll (pinned)
  const hTrack = document.querySelector('.hs-track');
  const dist = () => Math.max(0, hTrack.scrollWidth - innerWidth);
  const hTween = gsap.to(hTrack, { x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: '.hscroll', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
      onUpdate: s => gsap.set('.hs-progress i', { scaleX: s.progress }) } });
  gsap.utils.toArray('.card').forEach(card => {
    gsap.from(card, { y: 90, rotate: 5, opacity: 0.2, ease: 'power2.out',
      scrollTrigger: { trigger: card, containerAnimation: hTween, start: 'left 100%', end: 'left 65%', scrub: true } });
    gsap.from(card.querySelector('.card-icon'), { rotate: -90, scale: 0.4, ease: 'back.out(2)',
      scrollTrigger: { trigger: card, containerAnimation: hTween, start: 'left 95%', end: 'left 60%', scrub: true } });
  });

  // ---- live receipt (pinned, scrubbed)
  const subEl = document.querySelector('.r-sub'), cgEl = document.querySelector('.r-cgst'),
        sgEl = document.querySelector('.r-sgst'), roEl = document.querySelector('.r-round'), grEl = document.querySelector('.r-grand');
  const money = n => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const bill = { sub: 0 };
  const renderBill = () => {
    const sub = Math.round(bill.sub * 100) / 100;
    const g = Math.round(sub * 2.5) / 100;          // 2.5% each for CGST and SGST
    const raw = sub + 2 * g, total = Math.round(raw), ro = total - raw;
    subEl.textContent = money(sub); cgEl.textContent = money(g); sgEl.textContent = money(g);
    roEl.textContent = (ro < 0 ? '−' : '+') + Math.abs(ro).toFixed(2);
    grEl.textContent = '₹' + total.toLocaleString('en-IN');
  };
  renderBill();
  const points = gsap.utils.toArray('.b-points li');
  gsap.set('.r-paid', { rotate: -10, xPercent: -50 });
  const btl = gsap.timeline({ defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.billing', start: 'top top', end: '+=260%', pin: true, scrub: 0.8 } });
  btl.from('.receipt', { yPercent: 25, rotate: -5, opacity: 0, duration: 1, ease: 'power2.out' })
     .to(points[0], { opacity: 1, duration: 0.3 }, '-=0.3');
  let acc = 0;
  gsap.utils.toArray('.r-items li').forEach(li => {
    acc += +li.dataset.amount;
    btl.from(li, { opacity: 0, x: -24, duration: 0.4, ease: 'power2.out' })
       .to(bill, { sub: acc, duration: 0.4, onUpdate: renderBill }, '<');
  });
  btl.to(points[1], { opacity: 1, duration: 0.3 })
     .from('.r-tax', { opacity: 0.15, stagger: 0.12, duration: 0.3 }, '<')
     .to(points[2], { opacity: 1, duration: 0.3 })
     .fromTo('.r-paid', { opacity: 0, scale: 2.4 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2.2)' }, '<')
     .to(points[3], { opacity: 1, duration: 0.3 })
     .fromTo('.wa-chip', { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, '<')
     .to({}, { duration: 0.6 });

  // ---- manifesto: word-by-word highlight
  const mf = document.querySelector('.mf-text');
  const nodes = [...mf.childNodes];
  mf.textContent = '';
  nodes.forEach(n => {
    const accent = n.nodeType === 1;
    n.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { mf.append(' '); return; }
      const s = document.createElement('span');
      s.className = 'w' + (accent ? ' w-accent' : '');
      s.textContent = part;
      mf.append(s);
    });
  });
  gsap.to('.mf-text .w', { opacity: 1, stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: '.manifesto', start: 'top 65%', end: 'bottom 75%', scrub: true } });

  // ---- marquee that speeds up / reverses with scroll velocity
  const mq = gsap.to('.mq-track', { xPercent: -50, repeat: -1, duration: 30, ease: 'none' });
  mq.totalTime(mq.duration() * 1000);
  if (reduce) mq.pause();
  else ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => {
    const v = Math.min(Math.abs(s.getVelocity()) / 350, 6);
    gsap.to(mq, { timeScale: s.direction * (1 + v), duration: 0.25, overwrite: true });
    gsap.to(mq, { timeScale: s.direction, duration: 1.4, delay: 0.25 });
  }});

  // ---- stacking cards
  const sCards = gsap.utils.toArray('.s-card');
  sCards.forEach((c, i) => {
    if (i === sCards.length - 1) return;
    gsap.to(c, { scale: 0.9, opacity: 0.45, ease: 'none',
      scrollTrigger: { trigger: sCards[i + 1], start: 'top bottom', end: 'top 15%', scrub: true } });
  });

  // ---- CTA circle reveal (pinned)
  gsap.timeline({ scrollTrigger: { trigger: '.cta', start: 'top top', end: '+=110%', pin: true, scrub: 0.8 } })
    .fromTo('.cta-circle', { clipPath: 'circle(0% at 50% 62%)' }, { clipPath: 'circle(150% at 50% 62%)', ease: 'power1.in', duration: 1 })
    .from('.cta-content > *', { y: 70, opacity: 0, stagger: 0.12, duration: 0.6, ease: 'power3.out' }, '-=0.45');

  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
}
