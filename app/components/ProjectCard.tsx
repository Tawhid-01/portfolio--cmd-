'use client';
import { useRef, type MouseEvent } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import styles from './sections.module.scss';
import Thumbnail from './Thumbnails';
import type { Project } from '../data/projects';

export default function ProjectCard({ p, big = false }: { p: Project; big?: boolean }) {
  const ref = useRef<HTMLElement | null>(null);
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current; if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 9).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(0)}%`);
    el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(0)}%`);
  };
  const onLeave = () => { const el = ref.current; if (!el) return; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
  return (
    <article ref={ref} className={`${styles.card} ${big ? styles.cardBig : ''}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className={styles.cardThumb}><Thumbnail kind={p.thumb} /><span className={styles.cardNum}>{p.n}</span><span className={styles.cardCat}>{p.category.toUpperCase()}</span><span className={styles.cardGlare} /></div>
      <div className={styles.cardBody}>
        <h3>{p.title}</h3>
        <p className={styles.cardTag}>{p.tagline}</p>
        <div className={styles.chips}>{p.stack.map((s) => <span key={s} className={styles.chip}>{s}</span>)}</div>
        <div className={styles.cardMore}><div>
          <p>{p.desc}</p>
          <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          <p className={styles.learned}><b>WHAT IT TAUGHT ME</b>{p.learned}</p>
        </div></div>
        <div className={styles.cardLinks}>
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className={styles.cardLive}>LIVE DEMO <ArrowUpRight size={14} /></a>}
          <a href={p.repo} target="_blank" rel="noreferrer"><Github size={14} /> SOURCE</a>
        </div>
      </div>
    </article>
  );
}
