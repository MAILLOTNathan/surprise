function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const random = createRandom(20261225);

const stars = Array.from({ length: 84 }, () => ({
  left: `${(random() * 100).toFixed(2)}%`,
  top: `${(random() * 100).toFixed(2)}%`,
  size: `${(random() * 1.8 + 1).toFixed(2)}px`,
  opacity: (random() * 0.55 + 0.35).toFixed(2),
  delay: `${(random() * 6).toFixed(2)}s`,
  duration: `${(random() * 3.5 + 2.5).toFixed(2)}s`,
}));

const sparkles = [
  { left: "8%", top: "16%", size: 22, delay: "0s" },
  { left: "86%", top: "12%", size: 16, delay: "1.2s" },
  { left: "78%", top: "62%", size: 12, delay: "2.1s" },
  { left: "14%", top: "68%", size: 14, delay: "0.8s" },
  { left: "52%", top: "8%", size: 10, delay: "1.8s" },
  { left: "93%", top: "38%", size: 10, delay: "2.6s" },
];

export function ChristmasBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#040a15]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#0b2033_0%,#06111f_45%,#030913_100%)]" />

      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="aurora aurora-three" />

      <div className="absolute inset-0">
        {stars.map((star, index) => (
          <span
            key={index}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              opacity: Number(star.opacity),
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {sparkles.map((sparkle, index) => (
        <svg
          key={index}
          className="bg-sparkle"
          viewBox="-20 -20 40 40"
          style={{
            left: sparkle.left,
            top: sparkle.top,
            width: sparkle.size,
            height: sparkle.size,
            animationDelay: sparkle.delay,
          }}
        >
          <path
            d="M0 -18 C2 -4 4 -2 18 0 C4 2 2 4 0 18 C-2 4 -4 2 -18 0 C-4 -2 -2 -4 0 -18 Z"
            fill="#ffe6ad"
          />
        </svg>
      ))}

      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#040a15]/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#040a15] via-[#040a15]/60 to-transparent" />
    </div>
  );
}
