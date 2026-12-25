"use client";

import { Volume2, VolumeX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSound } from "@/components/site/sound-provider";

export function SoundToggle() {
  const { enabled, toggle } = useSound();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={enabled ? "Couper le son" : "Activer le son"}
      aria-pressed={enabled}
      title={enabled ? "Couper le son" : "Activer le son"}
      className="pointer-events-auto size-10 rounded-full border border-white/10 bg-[#06101d]/70 text-cream/80 backdrop-blur-md transition hover:border-gold/40 hover:bg-white/10 hover:text-gold"
    >
      {enabled ? (
        <Volume2 className="size-4" />
      ) : (
        <VolumeX className="size-4" />
      )}
    </Button>
  );
}
