import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { regulars } from '../content';
import { gsap, ScrollTrigger, reduced } from '../lib/smooth';
import Media from './Media';

// Portrait carousel: native scroll-snap, mouse drag, arrows and keys; the centred card leads.
export default function Regulars() {
  const wrapper = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);
  const people = regulars.people;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.rg__big', { yPercent: 100 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } });
      gsap.fromTo('.rg__card', { x: 200, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: '.rg__track', start: 'top 85%' } });
    }, root);

    // Desktop sequence uses a native sticky wrapper rather than ScrollTrigger pinning.
    // This avoids pin-spacer/Lenis timing conflicts that could leave a blank section.
    const media = window.matchMedia('(min-width: 761px) and (pointer: fine)');
    const wrap = wrapper.current;
    const section = root.current;
    const el = track.current;
    let distance = 0;
    let raf = 0;

    const measure = () => {
      if (!wrap || !section || !el) return;
      if (!media.matches || reduced) {
        wrap.classList.remove('rg-sequence--enabled');
        section.classList.remove('rg--scroll-driven');
        wrap.style.height = '';
        el.scrollLeft = 0;
        return;
      }
      distance = Math.max(0, el.scrollWidth - el.clientWidth);
      wrap.classList.add('rg-sequence--enabled');
      section.classList.add('rg--scroll-driven');
      wrap.style.height = `${window.innerHeight + distance}px`;
      update();
    };

    const update = () => {
      if (!wrap || !el || !media.matches || reduced) return;
      const rect = wrap.getBoundingClientRect();
      const progress = distance > 0 ? Math.max(0, Math.min(1, -rect.top / distance)) : 0;
      el.scrollLeft = distance * progress;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure, { once: true });
    document.fonts?.ready.then(measure);
    media.addEventListener?.('change', measure);
    const observer = el ? new ResizeObserver(measure) : null;
    if (el) observer?.observe(el);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      media.removeEventListener?.('change', measure);
      observer?.disconnect();
      cancelAnimationFrame(raf);
      if (wrap) { wrap.classList.remove('rg-sequence--enabled'); wrap.style.height = ''; }
      section?.classList.remove('rg--scroll-driven');
      ctx.revert();
    };
  }, []);

  // Scale cards by distance from centre and track which one is active.
  useEffect(() => {
    const el = track.current!;
    let raf = 0;
    const update = () => {
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best = 0, bestD = Infinity;
      [...el.children].forEach((child, i) => {
        const card = child as HTMLElement;
        const r = card.getBoundingClientRect();
        const d = (r.left + r.width / 2 - mid) / r.width;
        const a = Math.min(Math.abs(d), 1.6);
        card.style.setProperty('--k', a.toFixed(3));
        card.style.setProperty('--d', Math.max(-1.6, Math.min(1.6, d)).toFixed(3));
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
      });
      setIdx(best);
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { el.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const goTo = (i: number) => {
    const el = track.current!;
    const n = Math.max(0, Math.min(people.length - 1, i));
    const card = el.children[n] as HTMLElement;
    const left = card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2;
    el.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
  };

  // Mouse drag (touch already scrolls natively).
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || root.current?.classList.contains('rg--scroll-driven')) return;
    const el = track.current!;
    const startX = e.clientX, start = el.scrollLeft;
    let moved = false;
    el.classList.add('is-drag');
    const move = (ev: globalThis.PointerEvent) => { const dx = ev.clientX - startX; if (Math.abs(dx) > 3) moved = true; el.scrollLeft = start - dx; };
    const up = (ev: globalThis.PointerEvent) => {
      el.classList.remove('is-drag');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      const dx = ev.clientX - startX;
      if (moved) goTo(idx + (dx < -40 ? 1 : dx > 40 ? -1 : 0));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(idx + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(idx - 1); }
  };

  // Floating "Drag" cursor over the track.
  const follow = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!follow.current) {
      follow.current = {
        x: gsap.quickTo(cursor.current, 'x', { duration: 0.5, ease: 'expo.out' }),
        y: gsap.quickTo(cursor.current, 'y', { duration: 0.5, ease: 'expo.out' }),
      };
    }
    const r = root.current!.getBoundingClientRect();
    follow.current.x(e.clientX - r.left);
    follow.current.y(e.clientY - r.top);
  };

  const p = people[idx];

  return (
    <div className="rg-sequence" ref={wrapper}>
    <section className="rg band" id="regulars" ref={root}>
      <div className="rg__head">
        <h2 className="rg__title">
          <span className="rg__mask"><span className="rg__big">{regulars.title}</span></span>
          <span className="scribble">{regulars.scribble}</span>
        </h2>
        <p className="rg__intro">{regulars.intro}</p>
      </div>

      <div className="rg__stage" onPointerMove={onMove}>
        <div className="rg__track" ref={track} tabIndex={0} onKeyDown={onKey} onPointerDown={onDown} aria-label="Explore each platform step. Scroll down to advance through the sequence, or use arrow keys to browse.">
          {people.map((m, i) => (
            <figure className="rg__card" key={m.name} onClick={() => goTo(i)} aria-current={i === idx}>
              <Media media={m.media} />
            </figure>
          ))}
        </div>
        <span className="rg__cursor" ref={cursor} aria-hidden="true">Explore</span>
      </div>

      <div className="rg__foot">
        <div className="rg__who" key={p.name}>
          <span className="rg__name">{p.name}</span>
          <q className="rg__quote">{p.quote}</q>
        </div>
        <div className="rg__ctrl">
          <button className="rg__arrow" onClick={() => goTo(idx - 1)} aria-label="Previous item" disabled={idx === 0}>
            <svg viewBox="0 0 24 24"><path d="M15 5 L8 12 L15 19" /></svg>
          </button>
          <button className="rg__arrow" onClick={() => goTo(idx + 1)} aria-label="Next item" disabled={idx === people.length - 1}>
            <svg viewBox="0 0 24 24"><path d="M9 5 L16 12 L9 19" /></svg>
          </button>
        </div>
      </div>
    </section>
    </div>
  );
}
