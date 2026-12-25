"use client";

import { useRef } from "react";
import { CalendarHeart, MapPin, Users } from "lucide-react";

import { content } from "@/lib/content";

export function GiftVoucher() {
  const voucherRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = voucherRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    element.style.setProperty("--voucher-rx", `${((0.5 - y) * 8).toFixed(2)}deg`);
    element.style.setProperty("--voucher-ry", `${((x - 0.5) * 10).toFixed(2)}deg`);
    element.style.setProperty("--voucher-mx", `${(x * 100).toFixed(1)}%`);
    element.style.setProperty("--voucher-my", `${(y * 100).toFixed(1)}%`);
  };

  const resetTilt = () => {
    const element = voucherRef.current;
    if (!element) return;
    element.style.setProperty("--voucher-rx", "0deg");
    element.style.setProperty("--voucher-ry", "0deg");
    element.style.setProperty("--voucher-mx", "50%");
    element.style.setProperty("--voucher-my", "40%");
  };

  return (
    <div
      className="voucher-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <article
        ref={voucherRef}
        className="voucher"
        aria-label={`Bon cadeau escape game en réalité virtuelle pour ${content.names}, à ${content.city}, valable ${content.validity}, ${content.booking.toLowerCase()}`}
      >
        <div className="voucher-shine" aria-hidden="true" />

        <div className="voucher-main">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-[#8a5a1f]">
                Bon cadeau
              </p>
              <h3 className="voucher-title mt-2 font-display text-[1.7rem] leading-[1.05] text-[#2a1708] sm:text-5xl sm:leading-none">
                Escape Game <span className="italic">VR</span>
              </h3>
            </div>
            <div className="voucher-seal" aria-hidden="true">
              <span>✦</span>
            </div>
          </div>

          <div className="mt-5">
            <p className="font-script text-3xl leading-none text-[#7c1c2e] sm:text-4xl">
              Pour {content.names}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#5d4530] sm:text-sm">
              Une aventure à vivre à deux, casques sur les yeux et énigmes sous
              pression.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#6b4a24] sm:text-[0.68rem]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {content.city}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarHeart className="size-3.5" /> {content.booking}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5" /> {content.players}
            </span>
          </div>
        </div>

        <div className="voucher-stub">
          <p className="text-[0.56rem] font-semibold uppercase tracking-[0.26em] text-[#8a5a1f]">
            Valable
          </p>
          <p className="mt-1 font-display text-3xl leading-none text-[#2a1708]">
            {content.validity}
          </p>
          <div className="my-3 h-px w-8 bg-[#b9853f]/50" />
          <p className="text-[0.55rem] font-semibold uppercase leading-relaxed tracking-[0.2em] text-[#6b4a24]">
            {content.serial}
          </p>
          <span
            className="voucher-stub-note mt-3 font-script text-lg leading-none text-[#7c1c2e]"
            aria-hidden="true"
          >
            Joyeux Noël
          </span>
        </div>

        <div className="voucher-notch voucher-notch-top" aria-hidden="true" />
        <div className="voucher-notch voucher-notch-bottom" aria-hidden="true" />
      </article>
    </div>
  );
}
