import Icon from "../ui/Icon";
import { company } from "@/content/site";

// Sticky bottom bar on phones: most ad clicks come from mobile, so the two key actions stay in reach.
export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-paper/95 p-3 backdrop-blur md:hidden">
      <a href={company.phoneHref} className="flex flex-1 items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-ink py-3 font-semibold text-ink">
        <Icon name="phone" size={18} /> Call us
      </a>
      <a href="#audit" className="flex flex-[1.6] items-center justify-center rounded-[10px] bg-scrub py-3 font-semibold text-paper">
        Get free growth audit
      </a>
    </div>
  );
}
