import Icon from "../ui/Icon";
import { company } from "@/content/site";

// Sticky bottom bar on phones: most ad clicks come from mobile, so the two key actions stay in reach.
export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-carbon/10 bg-white/95 p-3 backdrop-blur-sm md:hidden">
      <a href={company.phoneHref} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-carbon/25 py-3 font-semibold text-carbon">
        <Icon name="phone" size={18} strokeWidth={1.6} /> Call us
      </a>
      <a href="#audit" className="flex flex-[1.6] items-center justify-center rounded-full bg-forest py-3 font-semibold text-white">
        Get free growth audit
      </a>
    </div>
  );
}
