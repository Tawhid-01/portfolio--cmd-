import { ArrowUpRight } from 'lucide-react';
import styles from './sections.module.scss';
import Reveal from './Reveal';

const goals = [
  { n: '01', t: 'Build Android apps', d: 'Learn to make mobile apps, so what I design can live in people\'s pockets, not only in the browser.' },
  { n: '02', t: 'Build desktop applications', d: 'Take my web, API and database skills to real desktop software.' },
  { n: '03', t: 'Join a team that ships', d: 'Learn from experienced engineers and work on software real people use.' },
];

export default function FutureSection() {
  return (
    <section id="future" className={styles.section}>
      <div className={styles.sectionTop}><span className={styles.sectionIndex}>04 / WHAT&apos;S NEXT</span><span className={styles.sectionAside}>WHERE I&apos;M HEADING</span></div>
      <Reveal><h2 className={styles.bigTitle}>What I want<br /><em>to build next.</em></h2></Reveal>
      <div className={styles.goals}>
        {goals.map((g, i) => (
          <Reveal key={g.n} delay={i * 110} className={styles.goal}><span>{g.n}</span><h3>{g.t}</h3><p>{g.d}</p><i className={styles.goalBar} /></Reveal>
        ))}
      </div>
      <Reveal>
        <div className={styles.cta}>
          <div><p className={styles.ctaEyebrow}>OPEN TO OPPORTUNITIES</p><h3>Hiring, or building something useful?</h3></div>
          <a href="mailto:mdtawhidd020@gmail.com">SAY HELLO <ArrowUpRight size={17} /></a>
        </div>
      </Reveal>
    </section>
  );
}
