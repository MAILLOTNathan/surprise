import { SectionHeading } from "@/components/site/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/lib/content";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative z-10 scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Questions existentielles"
          title={
            <>
              Tout ce que vous voulez{" "}
              <span className="text-gold-gradient italic">savoir</span>
            </>
          }
          description="Et si une question manque, elle se règlera autour d'un chocolat chaud."
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-5 backdrop-blur-md sm:px-8">
          <Accordion type="single" collapsible defaultValue="item-0">
            {faq.map((item, index) => (
              <AccordionItem
                key={item.question}
                value={`item-${index}`}
                className="border-white/10"
              >
                <AccordionTrigger className="gap-4 py-5 font-display text-lg leading-snug text-cream transition-colors hover:text-gold hover:no-underline sm:text-xl **:data-[slot=accordion-trigger-icon]:text-gold/70">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
