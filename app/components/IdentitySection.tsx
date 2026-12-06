'use client';
import { useState } from 'react';
import styles from './sections.module.scss';
import Reveal, { CountUp } from './Reveal';
import { abilities, stats } from '../data/timeline';

export default function IdentitySection() {
  const [mode, setMode] = useState<'can' | 'next'>('can');
  const groups = abilities[mode];
  return (
    <section id="about" className={styles.section}>
      <div className={styles.sectionTop}><span className={styles.sectionIndex}>01 / WHO I AM</span><span className={styles.sectionAside}>WHAT I DO · WHERE I&apos;M GOING</span></div>
      <Reveal>
        <h2 className={styles.bigTitle}>A developer who wants<br /><em>to know why.</em></h2>
      </Reveal>
      <Reveal delay={80}>
        <p className={styles.lead}>I&apos;m a CSE diploma graduate from Dhaka learning to build full-stack web software. Switch the tabs to see what I can already do, and what I am working toward.</p>
      </Reveal>

      <div className={styles.stats}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className={styles.stat}>
            <b><CountUp to={s.value} />{s.label.startsWith('public') ? '+' : ''}</b><span>{s.label}</span>
          </Reveal>
        ))}
      </div>

      <div className={styles.switch} role="tablist" aria-label="Skills now or next">
        <button role="tab" aria-selected={mode === 'can'} className={mode === 'can' ? styles.switchOn : ''} onClick={() => setMode('can')}>WHAT I CAN DO</button>
        <button role="tab" aria-selected={mode === 'next'} className={mode === 'next' ? styles.switchOn : ''} onClick={() => setMode('next')}>WHAT I WANT TO DO</button>
        <span className={styles.switchThumb} data-pos={mode} aria-hidden="true" />
      </div>

      <div className={styles.groupGrid} key={mode}>
        {groups.map((g, gi) => (
          <div className={styles.group} key={g.group} style={{ animationDelay: `${gi * 90}ms` }}>
            <h3>{g.group}</h3>
            <div className={styles.chips}>
              {g.items.map((it, i) => <span key={it} className={`${styles.chip} ${mode === 'next' ? styles.chipNext : ''}`} style={{ animationDelay: `${gi * 90 + i * 55}ms` }}>{it}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
