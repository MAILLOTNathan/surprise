import { ArrowUp, Snowflake } from "lucide-react";

import { content } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative z-10 px-5 pb-12 pt-8 text-center sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-center gap-4 text-gold/60">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40" />
          <Snowflake className="size-4" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40" />
        </div>

        <p className="mt-8 font-script text-4xl text-gold sm:text-5xl">
          Joyeux Noël, {content.names}
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Fait avec de la neige, quelques étoiles et beaucoup d&apos;amour.
          Maintenant, il ne reste plus qu&apos;à choisir une date.
        </p>

        <a
          href="#intro"
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-cream/75 transition hover:border-gold/40 hover:text-gold"
        >
          <ArrowUp className="size-3.5" /> Retour en haut
        </a>
      </div>
    </footer>
  );
}
