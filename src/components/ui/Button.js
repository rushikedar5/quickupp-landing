import Link from "next/link";

// Mirrors the "Button" component set in Figma: Primary, Secondary, On dark.
const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] px-6 py-3.5 text-base font-semibold leading-tight transition-colors sm:whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-scrub text-paper hover:bg-scrub-deep",
  secondary: "border-[1.5px] border-ink bg-paper text-ink hover:bg-mist",
  onDark: "bg-marigold text-ink hover:bg-[#ffc55a]",
};

export function buttonClass(variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function ButtonLink({ href, variant = "primary", className = "", children, ...rest }) {
  const cls = buttonClass(variant, className);
  if (href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return <a href={href} className={cls} {...rest}>{children}</a>;
  }
  return <Link href={href} className={cls} {...rest}>{children}</Link>;
}

export function Button({ variant = "primary", className = "", children, ...rest }) {
  return <button className={buttonClass(variant, className)} {...rest}>{children}</button>;
}
