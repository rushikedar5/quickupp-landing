// A waypoint: ring with a lime core, the same stop used on the hero's enquiry timeline.
// The fill matches the surface, so a divider line running behind it is masked cleanly.
// tone sets colours for the surface it sits on so the core never disappears.
const tones = {
  light: { fill: "var(--color-white)", ring: "var(--color-forest)", core: "var(--color-lime)" },
  forest: { fill: "var(--color-forest)", ring: "var(--color-lime)", core: "var(--color-lime)" },
  lime: { fill: "var(--color-lime)", ring: "var(--color-forest-deep)", core: "var(--color-forest-deep)" },
};

export default function Node({ tone = "light", size = 18, className = "" }) {
  const t = tones[tone];
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="9" cy="9" r="8" fill={t.fill} stroke={t.ring} strokeWidth="1.5" />
      <circle cx="9" cy="9" r="4" fill={t.core} />
    </svg>
  );
}
