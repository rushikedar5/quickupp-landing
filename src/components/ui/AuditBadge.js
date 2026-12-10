// Circular seal with words round the ring and an arrow at the centre; links to the audit form.
export default function AuditBadge({ id, size = 112, label = "Free growth audit", className = "" }) {
  const r = 40;
  const teeth = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    return `${60 + Math.cos(a) * 58},${60 + Math.sin(a) * 58}`;
  });
  return (
    <a href="#audit" aria-label="Get your free healthcare growth audit" className={`badge group block shrink-0 rounded-full ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
        <defs>
          <path id={`${id}-ring`} d={`M60,60 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`} />
        </defs>
        {teeth.map((p, i) => {
          const [x, y] = p.split(",");
          return <circle key={i} cx={x} cy={y} r="4.2" fill="var(--color-forest)" />;
        })}
        <circle cx="60" cy="60" r="57" fill="var(--color-forest)" />
        <circle cx="60" cy="60" r="51" fill="none" stroke="var(--color-white)" strokeOpacity="0.35" strokeDasharray="1.5 3" />
        <g className="badge-ring-spin">
        <g className="badge-ring" style={{ transformOrigin: "60px 60px" }}>
          <text fill="var(--color-white)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-display)">
            <textPath href={`#${id}-ring`} textLength={Math.round(2 * Math.PI * r) - 4} lengthAdjust="spacing">
              {`${label} · ${label} ·`.toUpperCase()}
            </textPath>
          </text>
        </g>
        </g>
        <circle cx="60" cy="60" r="17" fill="var(--color-lime)" />
        <path d="M53 60h13M61 54.5 66.5 60 61 65.5" fill="none" stroke="var(--color-forest)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
