import { useLayoutEffect, useRef } from 'react';
import { fifty } from '../content';
import { gsap } from '../lib/smooth';

function Portrait({ src, name, initials }: { src: string; name: string; initials: string }) {
  return (
    <div className="ff__portrait" aria-label={`${name} portrait`}>
      <span className="ff__initials" aria-hidden="true">{initials}</span>
      <img
        src={src}
        alt={name}
        loading="lazy"
        decoding="async"
        onError={(event) => { event.currentTarget.style.display = 'none'; }}
      />
    </div>
  );
}

// The project leader and student mentees are featured; remaining contributors are credited below.
export default function Fifty() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.ff__big', { yPercent: 100 }, {
        yPercent: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      });
      gsap.fromTo('.ff__feature', { opacity: 0, y: 28 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.ff__featured', start: 'top 82%' },
      });
      gsap.fromTo('.ff__credit', { opacity: 0, y: 12 }, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.04,
        scrollTrigger: { trigger: '.ff__credits', start: 'top 88%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="ff band" id="fifty" ref={root}>
      <div className="ff__head">
        <h2 className="ff__title"><span className="ff__mask"><span className="ff__big">{fifty.title}</span></span></h2>
        <p className="ff__intro">{fifty.intro}</p>
      </div>

      <div className="ff__featured" aria-label="Project leadership and student mentees">
        {fifty.featured.map((person, index) => (
          <article className={`ff__feature${index === 0 ? ' ff__feature--leader' : ' ff__feature--mentee'}`} key={person.name}>
            <Portrait src={person.image} name={person.name} initials={person.initials} />
            <div className="ff__person-info">
              <span className="ff__role">{person.role}</span>
              <h3 className="ff__person-name">{person.name}</h3>
              {person.note && <p className="ff__person-note">{person.note}</p>}
            </div>
          </article>
        ))}
      </div>

      <div className="ff__credits">
        <div className="ff__credits-head">
          <span className="ff__credits-kicker">With contributions from</span>
          <h3>Research team credits</h3>
        </div>
        <ul className="ff__credit-list">
          {fifty.credits.map((name, index) => (
            <li className="ff__credit" key={name}>
              <span className="ff__n">{String(index + 1).padStart(2, '0')}</span>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
