import { SectionHeading } from "@/components/site/section-heading";
import { content } from "@/lib/content";

export function LetterSection() {
  return (
    <section
      id="lettre"
      className="relative z-10 scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Le petit mot"
          title={
            <>
              Quelques lignes,{" "}
              <span className="text-gold-gradient italic">avant l&apos;aventure</span>
            </>
          }
        />

        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gold/10 blur-3xl"
            aria-hidden="true"
          />
          <article className="letter-paper relative overflow-hidden rounded-[1.75rem] px-7 py-10 sm:px-12 sm:py-14">
            <div
              className="pointer-events-none absolute -right-14 -top-16 size-48 rounded-full bg-[#b3223c]/10 blur-2xl"
              aria-hidden="true"
            />

            <p className="font-script text-4xl leading-none text-[#7c1c2e] sm:text-5xl">
              {content.namesSalutation},
            </p>

            <div className="mt-6 space-y-4 font-display text-lg leading-relaxed text-[#3a2514] sm:text-xl">
              <p>
                Cette année, pas de paquet à déballer : le cadeau, c&apos;est
                une expérience. Une porte qui se referme, deux casques sur la
                tête, un chrono qui tourne et des énigmes à résoudre ensemble.
              </p>
              <p>
                Un escape game en réalité virtuelle, à {content.city}. La date
                est au choix, et le bon est valable {content.validity}.
              </p>
              <p>
                Il ne reste plus qu&apos;à choisir le soir, et à décider qui de
                vous deux criera le premier.
              </p>
            </div>

            <div className="mt-10 flex items-end justify-between gap-6">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-[#8a5a1f]">
                  Avec tout mon amour
                </p>
                <p className="mt-1 font-script text-4xl leading-none text-[#7c1c2e]">
                  Joyeux Noël
                </p>
              </div>
              <div className="voucher-seal relative -mr-2 -rotate-6 sm:-mr-4">
                <span>✦</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
