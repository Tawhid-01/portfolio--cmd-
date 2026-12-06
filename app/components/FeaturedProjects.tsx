import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './sections.module.scss';
import Reveal from './Reveal';
import ProjectCard from './ProjectCard';
import { featuredProjects, projects } from '../data/projects';

export default function FeaturedProjects() {
  return (
    <section id="work" className={styles.section}>
      <div className={styles.sectionTop}><span className={styles.sectionIndex}>03 / BEST OF 3</span><span className={styles.sectionAside}>HOVER A CARD TO EXPLORE</span></div>
      <Reveal><h2 className={styles.bigTitle}>Three projects<br /><em>worth opening.</em></h2></Reveal>
      <Reveal delay={80}><p className={styles.lead}>My strongest work so far: a shopping experience, a full-stack dashboard and a 3D portfolio. All three are live and open source.</p></Reveal>
      <div className={styles.cardGrid}>
        {featuredProjects.map((p, i) => <Reveal key={p.slug} delay={i * 120}><ProjectCard p={p} /></Reveal>)}
      </div>
      <Reveal>
        <Link href="/projects" className={styles.allLink}>
          <span><small>THERE&apos;S MORE</small>See all {projects.length} projects</span><ArrowRight size={22} />
        </Link>
      </Reveal>
    </section>
  );
}
