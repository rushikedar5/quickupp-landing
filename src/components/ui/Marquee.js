import Node from "./Node";

// Endless sideways strip. The row is drawn twice so the loop is seamless; the copy is hidden from screen readers.
// Pauses on hover; stays still for reduced motion (see .marquee-track in globals.css).
export default function Marquee({ items, renderItem, label, tone = "light", className = "", itemClass = "" }) {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : label}>
      {items.map((item, i) => (
        <li key={i} className={`flex items-center gap-10 whitespace-nowrap pr-10 ${itemClass}`}>
          {renderItem(item)}
          <Node tone={tone} size={16} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
