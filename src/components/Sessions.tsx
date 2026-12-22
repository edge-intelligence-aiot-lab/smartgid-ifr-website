import { useLayoutEffect, useRef, useState } from 'react';
import { sessions } from '../content';
import { gsap, ScrollTrigger, reduced, onAnchor } from '../lib/smooth';

// Tabbed platform overview on the original full green field.
export default function Sessions() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(sessions.tabs[0].id);
  const tab = sessions.tabs.find((t) => t.id === active) ?? sessions.tabs[0];
  const isLog = active === 'log';

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // The section opens out of a capsule, echoing the photo pills in the mosaic above.
      if (!reduced) {
        gsap.fromTo(root.current,
          { clipPath: 'inset(0% 26% 0% 26% round 50vh)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0vh)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 10%', scrub: true } });
      }
      // The green CTA would vanish on the green field: switch it to ink while the header sits over it.
      ScrollTrigger.create({ trigger: root.current, start: 'top 60px', end: 'bottom 60px', toggleClass: { targets: document.body, className: 'on-green' } });
      gsap.fromTo('.ss__title .ss__big', { yPercent: 100 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.ss__title', start: 'top 85%' } });
      gsap.fromTo('.ss__title .scribble', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, delay: 0.4, ease: 'power2.inOut', scrollTrigger: { trigger: '.ss__title', start: 'top 85%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  // Rows rise in on first view and on every tab switch.
  useLayoutEffect(() => {
    const rows = list.current!.querySelectorAll('.ss__row');
    const tw = gsap.fromTo(rows, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: reduced ? 0 : 0.9, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: list.current, start: 'top 85%' } });
    gsap.fromTo(list.current!.querySelectorAll('.ss__fill'), { scaleX: 0 }, { scaleX: (_i: number, el: HTMLElement) => Number(el.dataset.v), duration: 1.2, ease: 'expo.out', delay: 0.2, stagger: 0.06, scrollTrigger: { trigger: list.current, start: 'top 85%' } });
    return () => tw.scrollTrigger?.kill();
  }, [active]);

  return (
    <section className="ss band" id="sessions" ref={root}>
      <div className="ss__head">
        <h2 className="ss__title">
          <span className="ss__mask"><span className="ss__big">{sessions.title}</span></span>
          <span className="scribble scribble--light">{sessions.scribble}</span>
        </h2>
        <div className="ss__tabs" role="tablist" aria-label="Timetable views">
          {sessions.tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={t.id === active} className={`ss__tab${t.id === active ? ' is-on' : ''}`} onClick={() => setActive(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="ss__list" ref={list} key={active}>
        {tab.rows.map((r, i) => (
          <li className="ss__row" key={i}>
            <span className="ss__date">{r.date}</span>
            <span className="ss__session">{r.name}</span>
            <span className="ss__temp">{r.temp}</span>
            <span className="ss__track" aria-hidden="true"><span className="ss__fill" data-v={r.fill} /></span>
            {isLog ? (
              <span className="ss__count">{r.count}</span>
            ) : (
              <a className={`ss__btn${r.fill >= 1 ? ' is-ghost' : ''}`} href="#contact" onClick={onAnchor}>{r.action}</a>
            )}
          </li>
        ))}
      </ul>

      <a className="ss__more" href={sessions.more.href} onClick={onAnchor}>
        {sessions.more.label}
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 L15 5 M7 5 H15 V13" /></svg>
      </a>
    </section>
  );
}
