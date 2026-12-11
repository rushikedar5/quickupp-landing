import Link from "next/link";

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5">
      <path d="M3 8h9.5M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3.5 text-[0.875rem] sm:px-6 sm:text-[0.9375rem] font-semibold leading-tight transition-[background-color,border-color,color] duration-150 ease-out sm:whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-forest text-white hover:bg-forest-deep",
  secondary: "border border-carbon/25 bg-white text-carbon hover:border-carbon",
  onDark: "bg-lime text-forest-deep hover:bg-lime-deep",
  ghostLight: "border border-white/30 text-white hover:border-white",
  light: "bg-white text-forest-deep hover:bg-lime",
};

export function buttonClass(variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function ButtonLink({ href, variant = "primary", arrow = true, className = "", children, ...rest }) {
  const cls = buttonClass(variant, className);
  const inner = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  if (href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return <a href={href} className={cls} {...rest}>{inner}</a>;
  }
  return <Link href={href} className={cls} {...rest}>{inner}</Link>;
}

export function Button({ variant = "primary", arrow = false, className = "", children, ...rest }) {
  return (
    <button className={buttonClass(variant, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
