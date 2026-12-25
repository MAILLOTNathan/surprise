import { Snowflake } from "lucide-react";

import { SoundToggle } from "@/components/site/sound-toggle";
import { content } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
      <a
        href="#intro"
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#06101d]/70 px-4 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-cream/80 backdrop-blur-md transition hover:border-gold/40 hover:text-gold"
      >
        <Snowflake className="size-3.5 text-gold" />
        Noël · {content.city}
      </a>
      <SoundToggle />
    </header>
  );
}
