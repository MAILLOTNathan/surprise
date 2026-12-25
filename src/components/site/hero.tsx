"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { ArrowDown, CalendarHeart, Gift, MapPin, Sparkles } from "lucide-react";

import { GiftBoxArt } from "@/components/site/gift-box-art";
import { useSound } from "@/components/site/sound-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";

type Phase = "closed" | "shaking" | "opening" | "revealed";

const CONFETTI_COLORS = [
  "#f1c97e",
  "#ffe6ad",
  "#b3223c",
  "#34d399",
  "#f7f0e1",
  "#7dd3fc",
];

function fireConfetti() {
  const defaults = {
    colors: CONFETTI_COLORS,
    shapes: ["star", "circle", "square"] as ("star" | "circle" | "square")[],
    disableForReducedMotion: true,
    zIndex: 60,
  };

  confetti({
    ...defaults,
    particleCount: 130,
    spread: 78,
    startVelocity: 46,
    origin: { y: 0.58 },
  });

  window.setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 70,
      angle: 58,
      spread: 62,
      origin: { x: 0, y: 0.72 },
    });
  }, 180);

  window.setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 70,
      angle: 122,
      spread: 62,
      origin: { x: 1, y: 0.72 },
    });
  }, 320);
}

export function Hero() {
  const [phase, setPhase] = useState<Phase>("closed");
  const tiltRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const reducedMotionRef = useRef(false);
  const { playChime } = useSound();

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timers = timersRef.current;

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const open = useCallback(() => {
    if (phase !== "closed") return;
    playChime();

    if (reducedMotionRef.current) {
      setPhase("revealed");
      return;
    }

    setPhase("shaking");
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase("opening");
        timersRef.current.push(
          window.setTimeout(() => {
            setPhase("revealed");
            fireConfetti();
          }, 850),
        );
      }, 520),
    );
  }, [phase, playChime]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotionRef.current) return;
    if (phase !== "closed" && phase !== "shaking") return;

    const element = tiltRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.setProperty("--tilt-x", `${(-y * 10).toFixed(2)}deg`);
    element.style.setProperty("--tilt-y", `${(x * 12).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const element = tiltRef.current;
    if (!element) return;
    element.style.setProperty("--tilt-x", "0deg");
    element.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section
      id="intro"
      className="relative z-10 flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-28"
    >
      {phase !== "revealed" ? (
        <div className="flex w-full max-w-3xl flex-col items-center text-center">
          <Badge
            variant="outline"
            className="h-auto border-gold/35 bg-white/5 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-gold/90 backdrop-blur-sm"
          >
            <Sparkles className="size-3" /> Une surprise vous attend
          </Badge>

          <p className="mt-6 font-script text-3xl text-gold sm:text-4xl">
            Pour {content.names}
          </p>

          <h1 className="mt-2 max-w-2xl font-display text-5xl leading-[0.95] text-cream sm:text-6xl md:text-7xl">
            Il y a un paquet{" "}
            <span className="text-gold-gradient italic">sous le sapin</span>
          </h1>

          <div
            className="gift-stage mt-8"
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
          >
            <div className="gift-aura" aria-hidden="true" />
            <button
              type="button"
              onClick={open}
              disabled={phase !== "closed"}
              aria-label="Ouvrir le paquet"
              className="gift-button"
            >
              <div className="gift-float">
                <div
                  ref={tiltRef}
                  className="gift-tilt"
                  data-phase={phase}
                >
                  <GiftBoxArt />
                </div>
              </div>
            </button>
          </div>

          <Button
            type="button"
            onClick={open}
            disabled={phase !== "closed"}
            className="mt-6 h-12 rounded-full bg-gradient-to-b from-[#ffe6ad] via-[#f1c97e] to-[#c99546] px-7 text-sm font-semibold tracking-wide text-[#2a1708] shadow-[0_0_40px_-8px_rgba(241,201,126,0.85)] transition hover:brightness-110 hover:shadow-[0_0_50px_-6px_rgba(241,201,126,0.95)] disabled:opacity-70"
          >
            <Gift className="size-4" />
            {phase === "closed" ? "Ouvrir le paquet" : "Ouverture…"}
          </Button>

          <p className="mt-4 text-[0.68rem] uppercase tracking-[0.24em] text-muted-foreground">
            Touche le paquet · secoue-le un peu
          </p>
        </div>
      ) : (
        <div className="relative flex w-full max-w-4xl flex-col items-center text-center">
          <div className="hero-halo" aria-hidden="true" />

          <div className="animate-fade-up">
            <Badge
              variant="outline"
              className="h-auto border-gold/35 bg-white/5 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-gold/90 backdrop-blur-sm"
            >
              <Sparkles className="size-3" /> Le paquet est ouvert
            </Badge>
          </div>

          <p
            className="animate-fade-up mt-6 font-script text-4xl text-gold sm:text-5xl"
            style={{ animationDelay: "120ms" }}
          >
            Joyeux Noël !
          </p>

          <h1
            className="animate-fade-up mt-2 font-display text-5xl leading-[0.92] text-cream sm:text-6xl md:text-8xl"
            style={{ animationDelay: "220ms" }}
          >
            Un{" "}
            <span className="text-gold-gradient italic">escape game</span>{" "}
            <br />
            en réalité virtuelle
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "320ms" }}
          >
            Une mission à vivre à deux, un casque sur les yeux et une porte qui
            se referme derrière vous. Bienvenue à {content.city}.
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "420ms" }}
          >
            <Button
              asChild
              className="h-12 rounded-full bg-gradient-to-b from-[#ffe6ad] via-[#f1c97e] to-[#c99546] px-7 text-sm font-semibold tracking-wide text-[#2a1708] shadow-[0_0_40px_-8px_rgba(241,201,126,0.85)] transition hover:brightness-110"
            >
              <a href="#bon">
                Découvrir le bon cadeau
                <ArrowDown className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-gold/40 bg-white/5 px-7 text-sm font-semibold text-cream backdrop-blur-sm transition hover:border-gold/70 hover:bg-white/10 hover:text-gold"
            >
              <a href="#mission">Voir le déroulé</a>
            </Button>
          </div>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-2"
            style={{ animationDelay: "520ms" }}
          >
            <Badge
              variant="outline"
              className="h-auto gap-1.5 border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.7rem] font-medium text-cream/80"
            >
              <MapPin className="size-3 text-gold" /> {content.city}
            </Badge>
            <Badge
              variant="outline"
              className="h-auto gap-1.5 border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.7rem] font-medium text-cream/80"
            >
              <CalendarHeart className="size-3 text-gold" /> {content.booking}
            </Badge>
            <Badge
              variant="outline"
              className="h-auto gap-1.5 border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.7rem] font-medium text-cream/80"
            >
              <Gift className="size-3 text-gold" /> Valable {content.validity}
            </Badge>
          </div>
        </div>
      )}

      {phase === "opening" && <div className="reveal-flash" aria-hidden="true" />}
    </section>
  );
}
