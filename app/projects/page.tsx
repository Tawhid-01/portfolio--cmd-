'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import styles from '../components/sections.module.scss';
import SiteHeader from '../components/SiteHeader';
import ProjectCard from '../components/ProjectCard';
import { projects, type ProjectCategory } from '../data/projects';

const filters: ('All' | ProjectCategory)[] = ['All', 'Frontend', 'Full-stack', 'Django', 'Creative'];

export default function AllProjects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const list = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter]);
  return (
    <main>
      <SiteHeader />
      <section className={`${styles.section} ${styles.pageTop}`}>
        <Link href="/#work" className={styles.back}><ArrowLeft size={15} /> BACK TO PORTFOLIO</Link>
        <h2 className={styles.bigTitle}>Every project,<br /><em>in one place.</em></h2>
        <p className={styles.lead}>The projects I have highlighted from my GitHub, from my first Bootstrap page to full-stack apps. Filter by type and hover a card for details.</p>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {filters.map((f) => <button key={f} className={filter === f ? styles.filterOn : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f.toUpperCase()}</button>)}
        </div>
        <div className={styles.cardGrid} key={filter}>
          {list.map((p, i) => <div key={p.slug} className={styles.pop} style={{ animationDelay: `${i * 70}ms` }}><ProjectCard p={p} /></div>)}
        </div>
        <a className={styles.allLink} href="https://github.com/Tawhid-01?tab=repositories" target="_blank" rel="noreferrer">
          <span><small>MY GITHUB HAS 55 PUBLIC REPOSITORIES</small>Browse every repository</span><ArrowUpRight size={22} />
        </a>
      </section>
    </main>
  );
}
