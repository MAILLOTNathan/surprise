import { CalendarHeart, MapPin, Timer, Users } from "lucide-react";

import { GiftVoucher } from "@/components/site/gift-voucher";
import { SectionHeading } from "@/components/site/section-heading";
import { VoucherActions } from "@/components/site/voucher-actions";
import { content } from "@/lib/content";

const details = [
  {
    icon: MapPin,
    label: "Lieu",
    value: content.city,
    note: "Le rendez-vous est fixé en Charente-Maritime.",
  },
  {
    icon: CalendarHeart,
    label: "Quand",
    value: content.booking,
    note: "À caler ensemble, quand vous voulez.",
  },
  {
    icon: Timer,
    label: "Validité",
    value: `Valable ${content.validity}`,
    note: "Le temps de trouver le moment parfait.",
  },
  {
    icon: Users,
    label: "Équipe",
    value: content.players,
    note: `${content.names}, casques sur les yeux.`,
  },
];

export function VoucherSection() {
  return (
    <section
      id="bon"
      className="relative z-10 scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Le précieux sésame"
          title={
            <>
              Votre bon,{" "}
              <span className="text-gold-gradient italic">prêt à servir</span>
            </>
          }
          description="Pas de chaussettes, pas de pull qui gratte. Un vrai bon pour une évasion à deux."
        />

        <div className="mt-14">
          <GiftVoucher />
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {details.map((detail) => (
            <div
              key={detail.label}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-gold/35 hover:bg-white/[0.06]"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-12 size-28 rounded-full bg-gold/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 lg:opacity-0"
                aria-hidden="true"
              />
              <div className="flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-gold/80">
                <detail.icon className="size-3.5" /> {detail.label}
              </div>
              <p className="mt-3 font-display text-2xl leading-none text-cream">
                {detail.value}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {detail.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <VoucherActions />
          <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
            Ce bon est votre sésame : une petite capture d&apos;écran ne fait
            jamais de mal, et il n&apos;y a rien à réserver depuis ce site.
          </p>
        </div>
      </div>
    </section>
  );
}
