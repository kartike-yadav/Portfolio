'use client';
import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export default function Effects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const ac = new AbortController(), signal = ac.signal;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer: fine)').matches;
    $('#year').textContent = new Date().getFullYear();

    let lenis, tick;
    if (!reduce) {
      lenis = new Lenis(); lenis.on('scroll', ScrollTrigger.update);
      tick = t => lenis.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    }
    const nav = $('#nav'), toggle = $('.nav__toggle');
    const setOpen = o => { nav.classList.toggle('open', o); toggle.setAttribute('aria-expanded', String(o)); };
    addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), { passive: true, signal });
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')), { signal });
    addEventListener('keydown', e => e.key === 'Escape' && setOpen(false), { signal });
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = $(a.getAttribute('href')); if (!t) return;
      setOpen(false); if (lenis) { e.preventDefault(); lenis.scrollTo(t); }
    }, { signal }));
    const ast = $('.astage');
    if (ast && fine) ast.addEventListener('pointermove', e => {
      const r = ast.getBoundingClientRect();
      ast.style.setProperty('--x', e.clientX - r.left + 'px'); ast.style.setProperty('--y', e.clientY - r.top + 'px');
    }, { signal });
    const links = $$('.nav__links a');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.id === 'interests' ? 'about' : e.target.id;
      links.forEach(l => l.hash === '#' + id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
    }), { threshold: 0.4 });
    $$('main section[id]').forEach(s => io.observe(s));

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.9 })
        .from('.ch', { yPercent: 110, opacity: 0, stagger: 0.04, duration: 1 }, 'title')
        .from('.nav', { y: -30, opacity: 0, duration: 0.8 }, 'title')
        .from('.hero__tag, .hero__intro, .cta, .scroll', { y: 24, opacity: 0, stagger: 0.1, duration: 0.8 }, 'title+=.5')
        .from('.hero__img', { scale: 1.06, yPercent: 5, duration: 1.4 }, 'title');
      $$('[data-reveal]').forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      gsap.to('.hero__visual', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      if (fine) {
        const cut = $('.hero__fig'), q = (t, p, d = 0.9) => gsap.quickTo(t, p, { duration: d, ease: 'power3' });
        gsap.set(cut, { transformPerspective: 900 });
        const ry = q(cut, 'rotationY'), rx = q(cut, 'rotationX'), ox = q('.orb', 'x', 1.2), oy = q('.orb', 'y', 1.2), hx = q('.hero h1', 'x', 1.2);
        addEventListener('pointermove', e => {
          const px = e.clientX / innerWidth - 0.5, py = e.clientY / innerHeight - 0.5;
          const rc = cut.getBoundingClientRect(); cut.style.setProperty('--x', e.clientX - rc.left + 'px'); cut.style.setProperty('--y', e.clientY - rc.top + 'px');
          ry(px * 14); rx(-py * 7); ox(px * -50); oy(py * -35); hx(px * -26);
        }, { signal });
        $$('[data-magnet]').forEach(b => {
          const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
          b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.3); }, { signal });
          b.addEventListener('pointerleave', () => { x(0); y(0); }, { signal });
        });
      }
    });
    return () => { ac.abort(); io.disconnect(); mm.revert(); if (tick) gsap.ticker.remove(tick); lenis?.destroy(); };
  }, []);
  return null;
}

export function ContactForm() {
  const [status, setStatus] = useState('');
  async function submit(e) {
    e.preventDefault(); const f = e.currentTarget;
    if (!f.checkValidity()) return setStatus('Please complete all fields correctly.');
    setStatus('Sending…');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
      const d = await r.json(); if (!r.ok) throw new Error(d.error);
      f.reset(); setStatus('Message sent. Thank you!');
    } catch (err) { setStatus(err.message || 'Something went wrong.'); }
  }
  return (
    <form onSubmit={submit} noValidate data-reveal>
      <input name="company" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>NAME<input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
      <label>EMAIL<input name="email" type="email" required autoComplete="email" /></label>
      <label>MESSAGE<textarea name="message" rows={4} required minLength={10} maxLength={2000} /></label>
      <button className="btn" data-magnet type="submit">SEND MESSAGE</button>
      <p id="status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
