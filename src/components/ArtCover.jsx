// Generated poster-style artwork used when a project has no cover image yet.
// Styles: orbit | grid | wave | mono | stripes | bloom

function Art({ art, c, title }) {
  const [bg, a, fg] = c
  switch (art) {
    case 'orbit':
      return (
        <>
          <rect width="1200" height="900" fill={bg} />
          <g className="spin" style={{ transformOrigin: '780px 430px' }}>
            {[340, 280, 220, 160].map((r, i) => (
              <circle key={r} cx="780" cy="430" r={r} fill="none" stroke={a} strokeOpacity={0.25 + i * 0.15} strokeWidth="2" strokeDasharray={i % 2 ? '6 14' : 'none'} />
            ))}
            <circle cx="1120" cy="430" r="14" fill={fg} />
            <circle cx="780" cy="150" r="9" fill={a} />
          </g>
          <circle cx="780" cy="430" r="110" fill={a} />
          <path d="M780 320 A110 110 0 0 1 780 540 Z" fill={fg} opacity="0.9" />
        </>
      )
    case 'grid':
      return (
        <>
          <rect width="1200" height="900" fill={bg} />
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={'v' + i} x1={i * 100} y1="0" x2={i * 100} y2="900" stroke={fg} strokeOpacity="0.07" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={'h' + i} x1="0" y1={i * 100} x2="1200" y2={i * 100} stroke={fg} strokeOpacity="0.07" />
          ))}
          <rect x="560" y="140" width="520" height="620" rx="28" fill={fg} />
          <rect x="600" y="190" width="200" height="24" rx="12" fill={bg} />
          <rect x="600" y="250" width="440" height="200" rx="18" fill={a} />
          <rect x="600" y="480" width="210" height="120" rx="16" fill={bg} opacity="0.9" />
          <rect x="830" y="480" width="210" height="120" rx="16" fill={a} opacity="0.35" />
          <rect x="600" y="630" width="140" height="44" rx="22" fill={bg} />
          <path className="draw" d="M620 420 L700 360 L780 390 L860 300 L940 330 L1020 270" stroke={fg} strokeWidth="6" fill="none" strokeLinecap="round" />
        </>
      )
    case 'wave':
      return (
        <>
          <rect width="1200" height="900" fill={bg} />
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={i}
              className="wave"
              style={{ animationDelay: `${i * -0.25}s` }}
              d={`M0 ${300 + i * 28} C 300 ${140 + i * 30}, 500 ${520 + i * 12}, 800 ${300 + i * 26} S 1100 ${200 + i * 30}, 1200 ${320 + i * 24}`}
              fill="none"
              stroke={i % 3 === 0 ? fg : a}
              strokeOpacity={0.25 + (i / 14) * 0.75}
              strokeWidth="3"
            />
          ))}
        </>
      )
    case 'mono':
      return (
        <>
          <rect width="1200" height="900" fill={bg} />
          <circle cx="760" cy="450" r="300" fill="none" stroke={a} strokeWidth="3" />
          <circle cx="760" cy="450" r="300" fill={a} opacity="0.06" />
          <text x="760" y="610" textAnchor="middle" fontFamily="Syne Variable, sans-serif" fontWeight="800" fontSize="440" fill={fg}>
            {title.charAt(0)}
          </text>
          <rect x="460" y="446" width="600" height="8" fill={a} className="slide" />
        </>
      )
    case 'stripes':
      return (
        <>
          <rect width="1200" height="900" fill={bg} />
          <g transform="skewX(-20)">
            {Array.from({ length: 9 }).map((_, i) => (
              <rect key={i} className="streak" style={{ animationDelay: `${i * 0.18}s` }} x={500 + i * 70} y="0" width={i % 2 ? 22 : 44} height="900" fill={i % 3 === 0 ? fg : a} opacity={0.35 + (i % 3) * 0.3} />
            ))}
          </g>
          <circle cx="840" cy="450" r="150" fill="none" stroke={fg} strokeWidth="4" />
          <path d="M800 380 L910 450 L800 520 Z" fill={fg} />
        </>
      )
    case 'bloom':
    default:
      return (
        <>
          <rect width="1200" height="900" fill={bg} />
          <g className="spin-slow" style={{ transformOrigin: '780px 450px' }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse key={i} cx="780" cy="300" rx="60" ry="150" fill={i % 2 ? a : fg} opacity={i % 2 ? 0.85 : 0.12} transform={`rotate(${i * 30} 780 450)`} />
            ))}
          </g>
          <circle cx="780" cy="450" r="56" fill={bg} />
          <circle cx="780" cy="450" r="22" fill={a} />
        </>
      )
  }
}

export default function ArtCover({ project, showTitle = false }) {
  const c = project.palette || ['#0b0b0c', '#d7ff3a', '#edebe6']
  return (
    <svg className="artcover" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label={project.title}>
      <Art art={project.art} c={c} title={project.title} />
      {showTitle && (
        <g fontFamily="Syne Variable, sans-serif" fill={c[2]}>
          <text x="70" y="120" fontSize="26" letterSpacing="4" opacity="0.7">
            {project.category.toUpperCase()} / {project.year}
          </text>
          <text x="66" y="790" fontSize="96" fontWeight="800" letterSpacing="-3">
            {project.title}
          </text>
          <text x="70" y="836" fontSize="24" opacity="0.6">{project.summary}</text>
        </g>
      )}
    </svg>
  )
}

// Shows the real cover image when available, otherwise the generated art
export function Cover({ project, showTitle, className = '' }) {
  if (project.cover) {
    return <img className={`cover-img ${className}`} src={project.cover} alt={project.title} loading="lazy" />
  }
  return <ArtCover project={project} showTitle={showTitle} />
}
