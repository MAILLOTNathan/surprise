import { CalendarHeart, DoorOpen, Headset, Sparkles } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const steps = [
  {
    number: "01",
    icon: CalendarHeart,
    title: "Choisir le moment",
    description:
      "Un soir où vous êtes libres tous les deux. Le bon est valable un an : aucune excuse pour repousser l'aventure.",
  },
  {
    number: "02",
    icon: Headset,
    title: "Enfiler le casque",
    description:
      "Le décor vous entoure à 360°. Vous êtes dans la même mission, avec les mêmes énigmes et le même chrono.",
  },
  {
    number: "03",
    icon: DoorOpen,
    title: "S'évader",
    description:
      "Coopérez, criez un peu, trouvez la sortie. Vous ressortez avec une histoire à raconter pendant des années.",
  },
];

const rules = [
  "Personne ne panique — ou alors très discrètement.",
  "Celui qui résout l'énigme a le droit de s'en vanter. Beaucoup.",
  "On n'a le droit de se moquer qu'après être sorti de la salle.",
];

export function MissionSection() {
  return (
    <section
      id="mission"
      className="relative z-10 scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Le plan de la soirée"
          title={
            <>
              Comment se déroule{" "}
              <span className="text-gold-gradient italic">l&apos;évasion</span>
            </>
          }
          description="Trois étapes, zéro risque de s'ennuyer. Et aucune expérience en réalité virtuelle n'est nécessaire."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <Card
              key={step.number}
              className="group relative gap-0 overflow-hidden rounded-3xl border-0 bg-white/[0.035] py-0 text-cream ring-1 ring-white/10 backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:bg-white/[0.06] hover:ring-gold/35"
            >
              <span
                className="pointer-events-none absolute -right-1 -top-6 font-display text-[7rem] leading-none text-white/[0.05] transition-colors duration-300 group-hover:text-gold/10"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <CardHeader className="px-6 pb-0 pt-7">
                <div className="flex size-11 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-gold shadow-[0_0_30px_-10px_rgba(241,201,126,0.7)]">
                  <step.icon className="size-5" />
                </div>
                <CardTitle className="mt-4 font-display text-2xl leading-none text-cream">
                  {step.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-7 pt-3">
                <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-gold/15 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-transparent p-6 backdrop-blur-md sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xs">
              <p className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-gold/85">
                <Sparkles className="size-3.5" /> Règles non négociables
              </p>
              <h3 className="mt-3 font-display text-3xl leading-none text-cream">
                Le code de la <span className="italic text-gold">mission</span>
              </h3>
            </div>
            <ul className="grid flex-1 gap-3 md:max-w-xl">
              {rules.map((rule, index) => (
                <li
                  key={rule}
                  className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-[#040a15]/40 px-4 py-3 text-sm text-cream/85"
                >
                  <span className="font-display text-lg italic leading-none text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
