"use client";

import { Headset, ListChecks, MapPin, Ticket } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { content } from "@/lib/content";

const steps = [
  {
    icon: Ticket,
    title: "Choisir une date",
    text: "La date est entièrement au choix et le bon reste valable un an. Il suffit de trouver un soir où vous êtes libres tous les deux.",
  },
  {
    icon: MapPin,
    title: "Mettre le cap sur La Rochelle",
    text: "La salle vous accueille sur place. Les informations pratiques exactes vous seront confirmées au moment de réserver.",
  },
  {
    icon: Headset,
    title: "Enfiler les casques",
    text: "Vous recevez toutes les instructions au début de la session. Ensuite, à vous de jouer : coopérez, cherchez et sortez.",
  },
];

export function VoucherActions() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="h-11 rounded-full border-gold/35 bg-white/5 px-6 text-sm font-semibold text-cream backdrop-blur-sm transition hover:border-gold/70 hover:bg-white/10 hover:text-gold"
        >
          <ListChecks className="size-4" />
          Comment on utilise le bon ?
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto border border-gold/25 bg-[#071220] p-0 text-cream ring-0 sm:max-w-md [&>button[data-slot=dialog-close]]:text-cream/70 [&>button[data-slot=dialog-close]]:hover:bg-white/10 [&>button[data-slot=dialog-close]]:hover:text-gold">
        <div className="relative px-6 pb-6 pt-7">
          <div
            className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-gold/15 blur-3xl"
            aria-hidden="true"
          />
          <DialogHeader className="gap-2 text-left">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold/80">
              Mode d&apos;emploi
            </p>
            <DialogTitle className="font-display text-3xl leading-none text-cream">
              Le bon, concrètement
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
              Ce bon est votre sésame pour une évasion à deux à {content.city}.
              Voici comment ça se passe.
            </DialogDescription>
          </DialogHeader>

          <Separator className="my-5 bg-white/10" />

          <ol className="space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <step.icon className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-cream">
                    <span
                      aria-hidden="true"
                      className="mr-2 font-display text-base italic text-gold"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <DialogFooter className="mx-0 mb-0 rounded-none border-t border-white/10 bg-white/[0.03] px-6 py-4">
          <DialogClose asChild>
            <Button className="h-10 w-full rounded-full bg-gradient-to-b from-[#ffe6ad] via-[#f1c97e] to-[#c99546] text-sm font-semibold text-[#2a1708] hover:brightness-110 sm:w-auto">
              Compris, on va s&apos;évader
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
