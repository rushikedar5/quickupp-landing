// The reference's two-dot marker: a disc and two half-discs, used as a divider and bullet.
// tone sets colours for the surface it sits on so neither dot disappears.
const tones = {
  light: ["var(--color-lime)", "var(--color-forest)"],
  forest: ["var(--color-lime)", "var(--color-white)"],
  lime: ["var(--color-forest)", "var(--color-white)"],
};

export default function Pips({ tone = "light", className = "" }) {
  const [a, b] = tones[tone];
  return (
    <svg width="30" height="16" viewBox="0 0 30 16" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="8" cy="8" r="8" fill={a} />
      <path d="M15 0a8 8 0 0 1 0 16Z" fill={b} />
      <path d="M21 0a8 8 0 0 1 0 16Z" fill={b} />
    </svg>
  );
}
