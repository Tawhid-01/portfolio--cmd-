import type { Project } from '../data/projects';
import styles from './sections.module.scss';

// Original illustrations drawn for each project (not screenshots).
export default function Thumbnail({ kind }: { kind: Project['thumb'] }) {
  return (
    <svg className={styles.thumbSvg} viewBox="0 0 640 400" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`bg-${kind}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#10252b" /><stop offset="1" stopColor="#07090d" /></linearGradient>
        <radialGradient id={`orb-${kind}`} cx="38%" cy="32%" r="70%"><stop offset="0" stopColor="#c8fbff" /><stop offset=".35" stopColor="#63e6f2" /><stop offset="1" stopColor="#0b3d46" /></radialGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#bg-${kind})`} />
      <g opacity=".12" stroke="#63e6f2">{Array.from({ length: 9 }).map((_, i) => <line key={i} x1="0" x2="640" y1={i * 50} y2={i * 50} />)}</g>
      {kind === 'shop' && (
        <g>
          <rect x="40" y="34" width="560" height="332" rx="10" fill="#0b0e12" stroke="#63e6f244" />
          <rect x="40" y="34" width="560" height="34" rx="10" fill="#121419" />
          <circle cx="62" cy="51" r="5" fill="#ef3340" /><circle cx="80" cy="51" r="5" fill="#e8b98a" /><circle cx="98" cy="51" r="5" fill="#63e6f2" />
          <text x="70" y="106" fill="#f0f0e9" fontFamily="Space Grotesk, sans-serif" fontSize="22" fontWeight="600">STUDIO</text>
          <text x="400" y="106" fill="#a3a9b3" fontFamily="IBM Plex Mono, monospace" fontSize="11">SHOP   COLLECTION   CART (2)</text>
          {[0, 1, 2].map((i) => (
            <g key={i} className={styles.floatItem} style={{ animationDelay: `${i * 0.5}s` }}>
              <rect x={70 + i * 175} y="140" width="155" height="150" rx="8" fill="#121419" stroke="#63e6f233" />
              <rect x={82 + i * 175} y="152" width="131" height="86" rx="6" fill={['#63e6f2', '#e8b98a', '#ef3340'][i]} opacity=".75" />
              <rect x={82 + i * 175} y="250" width="80" height="8" rx="4" fill="#f0f0e9" opacity=".8" />
              <rect x={82 + i * 175} y="268" width="44" height="8" rx="4" fill="#63e6f2" />
            </g>
          ))}
          <g className={styles.cartPulse}><circle cx="560" cy="330" r="20" fill="#63e6f2" /><path d="M551 324h4l3 10h10l3-8h-16" stroke="#050608" strokeWidth="2.2" fill="none" strokeLinecap="round" /></g>
        </g>
      )}
      {kind === 'dashboard' && (
        <g>
          <rect x="40" y="34" width="560" height="332" rx="10" fill="#0b0e12" stroke="#63e6f244" />
          <rect x="40" y="34" width="110" height="332" rx="10" fill="#121419" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x="56" y={64 + i * 34} width="78" height="10" rx="5" fill={i === 0 ? '#63e6f2' : '#ffffff22'} />)}
          {[0, 1, 2].map((i) => (<g key={i}><rect x={170 + i * 142} y="56" width="128" height="62" rx="8" fill="#121419" stroke="#63e6f233" /><rect x={182 + i * 142} y="70" width="50" height="7" rx="3" fill="#a3a9b3" /><rect x={182 + i * 142} y="88" width="84" height="14" rx="4" fill="#63e6f2" opacity={0.9 - i * 0.2} /></g>))}
          <rect x="170" y="136" width="270" height="206" rx="8" fill="#121419" stroke="#63e6f233" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} className={styles.bar} style={{ animationDelay: `${i * 0.15}s`, transformOrigin: `${196 + i * 34}px 320px` }} x={186 + i * 34} y={320 - [60, 100, 80, 140, 110, 160, 130][i]} width="20" height={[60, 100, 80, 140, 110, 160, 130][i]} rx="3" fill="#63e6f2" opacity=".85" />)}
          <rect x="456" y="136" width="130" height="206" rx="8" fill="#121419" stroke="#63e6f233" />
          <circle cx="521" cy="214" r="38" fill="none" stroke="#ffffff1a" strokeWidth="14" />
          <circle className={styles.ring} cx="521" cy="214" r="38" fill="none" stroke="#63e6f2" strokeWidth="14" strokeDasharray="160 240" strokeLinecap="round" transform="rotate(-90 521 214)" />
          <rect x="474" y="278" width="94" height="8" rx="4" fill="#ffffff33" /><rect x="474" y="296" width="60" height="8" rx="4" fill="#ffffff22" />
        </g>
      )}
      {kind === 'three' && (
        <g>
          <ellipse cx="320" cy="205" rx="250" ry="70" fill="none" stroke="#63e6f244" className={styles.spin} />
          <ellipse cx="320" cy="205" rx="190" ry="130" fill="none" stroke="#63e6f233" className={styles.spinRev} />
          <circle cx="320" cy="200" r="95" fill="url(#orb-three)" className={styles.pulseOrb} />
          <g className={styles.spin}><circle cx="570" cy="205" r="9" fill="#e8b98a" /></g>
          <g className={styles.spinRev}><circle cx="130" cy="205" r="6" fill="#ef3340" /></g>
          <text x="320" y="352" textAnchor="middle" fill="#f0f0e9" fontFamily="Space Grotesk, sans-serif" fontSize="24" fontWeight="600" letterSpacing="4">DIGITAL DIMENSION</text>
        </g>
      )}
      {kind === 'books' && (
        <g>
          <rect x="60" y="300" width="520" height="12" rx="4" fill="#63e6f2" opacity=".6" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} className={styles.floatItem} style={{ animationDelay: `${i * 0.25}s` }} x={90 + i * 66} y={300 - [150, 190, 130, 210, 160, 180, 140][i]} width="48" height={[150, 190, 130, 210, 160, 180, 140][i]} rx="4" fill={['#63e6f2', '#e8b98a', '#ef3340', '#63e6f2', '#e8b98a', '#a3a9b3', '#ef3340'][i]} opacity=".78" />
          ))}
          <text x="60" y="70" fill="#f0f0e9" fontFamily="Space Grotesk, sans-serif" fontSize="28" fontWeight="600">BOOKSHELF</text>
          <text x="60" y="96" fill="#a3a9b3" fontFamily="IBM Plex Mono, monospace" fontSize="11">DJANGO · SELL · MANAGE</text>
        </g>
      )}
      {kind === 'calories' && (
        <g>
          <circle cx="220" cy="200" r="100" fill="none" stroke="#ffffff1a" strokeWidth="26" />
          <circle className={styles.ring} cx="220" cy="200" r="100" fill="none" stroke="#63e6f2" strokeWidth="26" strokeDasharray="400 628" strokeLinecap="round" transform="rotate(-90 220 200)" />
          <text x="220" y="208" textAnchor="middle" fill="#f0f0e9" fontFamily="Space Grotesk, sans-serif" fontSize="34" fontWeight="600">DAILY</text>
          <text x="220" y="232" textAnchor="middle" fill="#a3a9b3" fontFamily="IBM Plex Mono, monospace" fontSize="11">INTAKE</text>
          {[0, 1, 2].map((i) => (<g key={i}><rect x="380" y={120 + i * 56} width="190" height="12" rx="6" fill="#ffffff14" /><rect className={styles.barX} style={{ animationDelay: `${i * 0.2}s` }} x="380" y={120 + i * 56} width={[150, 110, 70][i]} height="12" rx="6" fill={['#63e6f2', '#e8b98a', '#ef3340'][i]} /></g>))}
        </g>
      )}
      {kind === 'portfolio' && (
        <g>
          <rect x="70" y="50" width="500" height="300" rx="10" fill="#0b0e12" stroke="#63e6f244" />
          <circle cx="150" cy="140" r="34" fill="#63e6f2" opacity=".8" />
          <rect x="210" y="118" width="190" height="14" rx="5" fill="#f0f0e9" /><rect x="210" y="144" width="130" height="9" rx="4" fill="#a3a9b3" />
          {[0, 1, 2].map((i) => <rect key={i} className={styles.floatItem} style={{ animationDelay: `${i * 0.4}s` }} x={100 + i * 150} y="210" width="130" height="110" rx="8" fill="#121419" stroke="#63e6f233" />)}
        </g>
      )}
      <rect className={styles.scanBar} x="0" y="0" width="640" height="40" fill="#63e6f2" opacity=".06" />
    </svg>
  );
}
