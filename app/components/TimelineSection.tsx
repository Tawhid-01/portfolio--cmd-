'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import styles from './sections.module.scss';
import Reveal from './Reveal';
import { stages } from '../data/timeline';

export default function TimelineSection() {
  const listRef = useRef<HTMLOListElement | null>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const update = () => {
      const list = listRef.current;
      if (!list) return;
      const vh = window.innerHeight;
      const line = vh * 0.55; // the "reading line" the timeline fills to
      const rect = list.getBoundingClientRect();
      setProgress(Math.max(0, Math.min(1, (line - rect.top) / rect.height)));
      let r = -1;
      itemRefs.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top + 28 < line) r = i; });
      setReached(r);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const jump = (i: number) => itemRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  return (
    <section id="timeline" className={styles.section}>
      <div className={styles.sectionTop}><span className={styles.sectionIndex}>02 / MY LEARNING TIMELINE</span><span className={styles.sectionAside}>FRONTEND → BACKEND → FULL-STACK → NEXT</span></div>
      <Reveal><h2 className={styles.bigTitle}>How I got<br /><em>here.</em></h2></Reveal>
      <Reveal delay={80}><p className={styles.lead}>I started with frontend, moved to backend, then put them together as full-stack. My next goal is Android and desktop apps. Scroll to follow the path; each chapter links to its repositories.</p></Reveal>

      <div className={styles.rail} role="navigation" aria-label="Timeline phases">
        {stages.map((s, i) => (
          <button key={s.id} onClick={() => jump(i)} className={`${styles.railDot} ${i <= reached ? styles.railOn : ''}`} aria-label={`Go to ${s.title}`}><i /><span>{s.title}</span></button>
        ))}
      </div>

      <ol className={styles.timeline} ref={listRef} style={{ '--p': progress } as CSSProperties}>
        <span className={styles.tlTrack} aria-hidden="true" /><span className={styles.tlFill} aria-hidden="true" />
        {stages.map((s, i) => {
          const on = i <= reached;
          return (
            <li key={s.id} ref={(el) => { itemRefs.current[i] = el; }} className={`${styles.tlItem} ${i % 2 ? styles.tlRight : ''} ${on ? styles.tlOn : ''} ${s.state === 'now' ? styles.tlNow : ''} ${s.state === 'next' ? styles.tlNext : ''}`}>
              <span className={styles.tlNode} aria-hidden="true"><i /></span>
              <article className={styles.tlCard}>
                <header><span className={styles.tlPhase}>{s.phase}{s.when ? ` · ${s.when}` : ''}</span><h3>{s.title}</h3><p className={styles.tlSummary}>{s.summary}</p></header>
                <div className={styles.tlBody}><div>
                  <p>{s.detail}</p>
                  <div className={styles.chips}>{s.skills.map((k) => <span key={k} className={styles.chip}>{k}</span>)}</div>
                  {s.proofs && <div className={styles.proofs}>{s.proofs.map((pr) => <a key={pr.href} className={styles.proof} href={pr.href} target="_blank" rel="noreferrer">{pr.label.toUpperCase()} <ArrowUpRight size={13} /></a>)}</div>}
                </div></div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
