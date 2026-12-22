import { useLayoutEffect, useRef } from 'react';
import { club } from '../content';
import { gsap } from '../lib/smooth';
import Media from './Media';

// Big lists with a sticky aside.
export default function Club() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cl__h .cl__in', { yPercent: 105 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.cl__h', start: 'top 85%' } });
      gsap.utils.toArray<HTMLElement>('.cl__list').forEach((list) => {
        gsap.fromTo(list.querySelectorAll('.cl__item'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: list, start: 'top 85%' } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="cl band" id="club" ref={root}>
      <h2 className="cl__h">
        {club.headline.map((l, i) => (
          <span className="cl__mask" key={l}><span className={`cl__in${i === 1 ? ' is-accent' : ''}`}>{l}</span></span>
        ))}
      </h2>

      <div className="cl__grid">
        <aside className="cl__aside">
          <Media media={club.aside.media} className="cl__img" />
          <p className="cl__p">{club.aside.text}</p>
        </aside>

        <div className="cl__lists">
          {club.lists.map((l) => (
            <div className="cl__list" key={l.label}>
              <span className="cl__label">{l.label}</span>
              <ul>
                {l.items.map((it) => <li className="cl__item" key={it}>{it}</li>)}
                {l.more && <li className="cl__item cl__more">{l.more}</li>}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
