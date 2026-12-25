import { content } from "@/lib/content";

function Sparkle({
  x,
  y,
  size,
  delay,
}: {
  x: number;
  y: number;
  size: number;
  delay: string;
}) {
  const inner = size * 0.14;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className="sparkle"
        style={{ animationDelay: delay }}
        d={`M0 ${-size} C${inner} ${-inner} ${inner} ${-inner} ${size} 0 C${inner} ${inner} ${inner} ${inner} 0 ${size} C${-inner} ${inner} ${-inner} ${inner} ${-size} 0 C${-inner} ${-inner} ${-inner} ${-inner} 0 ${-size} Z`}
      />
    </g>
  );
}

export function GiftBoxArt() {
  return (
    <svg
      viewBox="0 0 420 470"
      className="gift-svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="boxFront" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b32642" />
          <stop offset="48%" stopColor="#8a1530" />
          <stop offset="100%" stopColor="#560b1d" />
        </linearGradient>
        <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3c0715" />
          <stop offset="100%" stopColor="#24030c" />
        </linearGradient>
        <linearGradient id="lidFront" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="#cd304c" />
          <stop offset="55%" stopColor="#9b1a31" />
          <stop offset="100%" stopColor="#6d0f24" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe9b8" />
          <stop offset="35%" stopColor="#f0c575" />
          <stop offset="70%" stopColor="#c99546" />
          <stop offset="100%" stopColor="#9c6b2a" />
        </linearGradient>
        <linearGradient id="goldLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3d1" />
          <stop offset="55%" stopColor="#edc174" />
          <stop offset="100%" stopColor="#b5813a" />
        </linearGradient>
        <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fff1cf" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#ffd88a" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ffd88a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="shadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="burstGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff8e6" stopOpacity="0.95" />
          <stop offset="38%" stopColor="#ffd98d" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffd98d" stopOpacity="0" />
        </radialGradient>
        <pattern
          id="boxPattern"
          width="34"
          height="34"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(15)"
        >
          <path
            d="M17 4 L19.4 12.2 L27.6 14.6 L19.4 17 L17 25.2 L14.6 17 L6.4 14.6 L14.6 12.2 Z"
            fill="#ffd98d"
            opacity="0.1"
          />
        </pattern>
      </defs>

      <ellipse cx="210" cy="436" rx="158" ry="22" fill="url(#shadow)" />

      <g className="gift-beam">
        <path d="M118 180 L302 180 L398 -30 L22 -30 Z" fill="url(#beam)" />
        <circle cx="210" cy="170" r="165" fill="url(#burstGlow)" />
      </g>

      <g className="gift-body">
        <rect x="78" y="182" width="264" height="240" rx="16" fill="url(#boxFront)" />
        <rect x="78" y="182" width="264" height="240" rx="16" fill="url(#boxPattern)" />
        <path
          d="M300 182h28a14 14 0 0 1 14 14v212a14 14 0 0 1-14 14h-28z"
          fill="url(#boxSide)"
          opacity="0.6"
        />
        <rect x="78" y="386" width="264" height="36" rx="16" fill="#1f020b" opacity="0.32" />
        <rect x="78" y="282" width="264" height="42" fill="url(#gold)" />
        <rect x="78" y="282" width="264" height="6" fill="#fff2cf" opacity="0.4" />
        <rect x="78" y="318" width="264" height="6" fill="#5c3a12" opacity="0.35" />
        <rect x="187" y="182" width="46" height="240" fill="url(#gold)" />
        <rect x="199" y="182" width="10" height="240" fill="#fff2cf" opacity="0.42" />
        <rect x="220" y="182" width="8" height="240" fill="#5c3a12" opacity="0.32" />
        <rect
          x="78"
          y="182"
          width="264"
          height="240"
          rx="16"
          fill="none"
          stroke="#ffb7c4"
          strokeOpacity="0.26"
          strokeWidth="1.5"
        />
      </g>

      <g className="gift-lid">
        <rect x="60" y="146" width="300" height="64" rx="16" fill="url(#lidFront)" />
        <rect x="60" y="146" width="300" height="12" rx="6" fill="#ff9db0" opacity="0.35" />
        <rect x="60" y="196" width="300" height="14" fill="#3a0714" opacity="0.35" />
        <rect x="187" y="146" width="46" height="64" fill="url(#gold)" />
        <rect x="199" y="146" width="10" height="64" fill="#fff2cf" opacity="0.42" />
        <rect x="220" y="146" width="8" height="64" fill="#5c3a12" opacity="0.32" />
        <rect
          x="60"
          y="146"
          width="300"
          height="64"
          rx="16"
          fill="none"
          stroke="#ffb7c4"
          strokeOpacity="0.3"
          strokeWidth="1.5"
        />

        <g className="gift-bow">
          <path
            d="M206 152 C186 196 160 214 140 236 C156 238 178 230 198 206 C204 196 208 176 210 160 Z"
            fill="url(#gold)"
          />
          <path
            d="M214 152 C234 196 260 214 280 236 C264 238 242 230 222 206 C216 196 212 176 210 160 Z"
            fill="url(#gold)"
          />
          <path
            d="M206 150 C160 70 92 84 110 138 C122 174 172 168 206 150 Z"
            fill="url(#goldLight)"
          />
          <path
            d="M214 150 C260 70 328 84 310 138 C298 174 248 168 214 150 Z"
            fill="url(#goldLight)"
          />
          <path
            d="M196 148 C166 100 124 104 128 134 C132 154 166 156 196 148 Z"
            fill="#8a5a1f"
            opacity="0.55"
          />
          <path
            d="M224 148 C254 100 296 104 292 134 C288 154 254 156 224 148 Z"
            fill="#8a5a1f"
            opacity="0.55"
          />
          <rect x="192" y="132" width="36" height="36" rx="12" fill="url(#gold)" />
          <ellipse cx="203" cy="142" rx="8" ry="4" fill="#fff6dc" opacity="0.55" />
        </g>
      </g>

      <g className="gift-tag">
        <path
          d="M236 168 C260 190 276 208 300 224"
          fill="none"
          stroke="#e7c27b"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <g transform="rotate(7 322 238)">
          <rect
            x="262"
            y="214"
            width="128"
            height="50"
            rx="8"
            fill="#fbf4e4"
            stroke="#d9b26a"
            strokeWidth="2"
          />
          <circle cx="274" cy="239" r="4" fill="#0a1524" opacity="0.35" />
          <text
            x="330"
            y="233"
            textAnchor="middle"
            fill="#3a2514"
            style={{
              fontFamily: "var(--font-script)",
              fontSize: "19px",
              fontWeight: 600,
            }}
          >
            Pour
          </text>
          <text
            x="330"
            y="253"
            textAnchor="middle"
            fill="#3a2514"
            style={{
              fontFamily: "var(--font-script)",
              fontSize: "19px",
              fontWeight: 600,
            }}
          >
            {content.names}
          </text>
        </g>
      </g>

      <g className="gift-sparkles" fill="#ffe6ad">
        <Sparkle x={48} y={112} size={16} delay="0s" />
        <Sparkle x={362} y={82} size={13} delay="0.9s" />
        <Sparkle x={388} y={262} size={11} delay="1.7s" />
        <Sparkle x={38} y={318} size={12} delay="2.3s" />
        <Sparkle x={336} y={398} size={9} delay="0.4s" />
      </g>
    </svg>
  );
}
