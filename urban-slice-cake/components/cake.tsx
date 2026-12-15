import { useId } from "react";
import type { Flavour, Topping } from "@/lib/site";

const CX = 300;
const R = 150;
const RY = 34;
const DRIPS = [58, 104, 40, 72, 48, 116, 62, 88];

const curve = (x: number) => RY * Math.sqrt(Math.max(0, 1 - ((x - CX) / R) ** 2));
const n = (value: number) => value.toFixed(1);

/** Icing that covers the top of the cake and runs down the front in rounded drips. */
function icingPath(top: number) {
  const width = 24;
  const gap = (R * 2 - DRIPS.length * width) / (DRIPS.length - 1);
  let x = CX + R;
  let d = `M${CX - R},${top} A${R},${RY} 0 0 1 ${CX + R},${top}`;
  DRIPS.forEach((length, i) => {
    const bottom = top + curve(x - width / 2) + length;
    d += ` V${n(bottom)} a${width / 2},${width / 2} 0 0 1 ${-width},0`;
    x -= width;
    if (i < DRIPS.length - 1) {
      d += ` V${n(top + curve(x - gap / 2) + 26)} a${n(gap / 2)},${n(gap / 2)} 0 0 0 ${n(-gap)},0`;
      x -= gap;
    }
  });
  return `${d} Z`;
}

const ICING = icingPath(215);

const band = (y: number, height: number) =>
  `M150,${y} A150,34 0 0 0 450,${y} V${y + height} A150,34 0 0 1 150,${y + height} Z`;

function ToppingShape({ kind }: { kind: Topping }) {
  switch (kind) {
    case "berry":
      return (
        <g>
          <path d="M-36,-38 C-38,-66 38,-66 36,-38 C34,-8 12,14 0,14 C-12,14 -34,-8 -36,-38 Z" fill="#e30613" />
          <g fill="#3a1206">
            {[[-18, -36], [0, -40], [18, -36], [-10, -20], [10, -20], [0, -4]].map(([x, y]) => (
              <ellipse key={`${x},${y}`} cx={x} cy={y} rx="2.2" ry="3.6" />
            ))}
          </g>
          <path d="M0,-54 L-28,-64 L-12,-70 L-10,-86 L2,-72 L18,-84 L16,-68 L32,-60 Z" fill="#b5d30a" />
        </g>
      );
    case "citrus":
      return (
        <g transform="translate(0 -28)">
          <circle r="38" fill="#fdb400" />
          <circle r="32" fill="#fffbd0" />
          <g fill="#ffd500">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path key={angle} d="M0,-4 L-12,-25 A28,28 0 0 1 12,-25 Z" transform={`rotate(${angle})`} />
            ))}
          </g>
        </g>
      );
    case "shard":
      return (
        <g transform="rotate(-24)">
          <rect x="-24" y="-78" width="48" height="92" rx="9" fill="#8f2f00" />
          <path d="M-24,-50 L24,-66 V-44 L-24,-28 Z M-24,-12 L24,-28 V-8 L-24,8 Z" fill="#f39200" />
          <g fill="#fff">
            <circle cx="-8" cy="-60" r="3" />
            <circle cx="10" cy="-36" r="3" />
            <circle cx="-10" cy="-18" r="3" />
          </g>
        </g>
      );
    case "dollop":
      return (
        <g>
          <path
            d="M-36,2 C-42,-18 -26,-24 -24,-24 C-26,-40 -10,-42 -8,-42 C-8,-54 4,-58 8,-64 C10,-52 16,-48 12,-40 C26,-38 26,-26 22,-22 C40,-18 40,0 34,4 C18,16 -22,16 -36,2 Z"
            fill="#fff3cf"
          />
          <path
            d="M-24,-22 C-8,-12 12,-14 22,-22 M-10,-41 C-2,-35 8,-36 12,-40"
            fill="none"
            stroke="#e9c98a"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      );
    case "petal":
      return (
        <g transform="translate(0 -22)">
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse key={angle} cy="-20" rx="15" ry="21" fill="#ff5a8c" transform={`rotate(${angle})`} />
          ))}
          {[36, 108, 180, 252, 324].map((angle) => (
            <ellipse key={angle} cy="-11" rx="9" ry="13" fill="#ffb3c9" transform={`rotate(${angle})`} />
          ))}
          <circle r="7" fill="#fdd000" />
        </g>
      );
    case "mango":
      return (
        <g>
          <rect x="-34" y="-30" width="36" height="36" rx="7" fill="#ff9300" transform="rotate(-10 -16 -12)" />
          <rect x="0" y="-26" width="34" height="34" rx="7" fill="#ffb31a" transform="rotate(12 17 -9)" />
          <rect x="-16" y="-58" width="34" height="34" rx="7" fill="#ffd000" transform="rotate(20 1 -41)" />
        </g>
      );
  }
}

const TOWERS = [
  [38, 372, 34, 120],
  [78, 310, 46, 190],
  [130, 262, 40, 240],
  [432, 300, 42, 200],
  [480, 250, 46, 250],
  [532, 356, 34, 140],
];

function Skyline() {
  return (
    <g fill="#f39200">
      {TOWERS.map(([x, y, width, height]) => (
        <g key={x}>
          <path d={`M${x},${y + 14} L${x + width},${y} V${y + height} H${x} Z`} />
          <g fill="#3a1206">
            {Array.from({ length: Math.floor((height - 40) / 20) }, (_, row) =>
              [0, 1, 2].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={n(x + 6 + (col * (width - 8)) / 3)}
                  y={y + 26 + row * 20}
                  width={n((width - 20) / 3)}
                  height="10"
                />
              )),
            )}
          </g>
        </g>
      ))}
    </g>
  );
}

const STARS = [
  [150, 168, 1],
  [212, 92, 1.5],
  [118, 226, 0.8],
  [400, 84, 1.1],
  [352, 44, 0.8],
  [470, 204, 0.9],
  [262, 42, 0.8],
];

/** The cake from the Urban Slice logo, re-iced for each flavour. */
export function Cake({
  flavour,
  message,
  ground = "#fdd000",
  className,
}: {
  flavour: Flavour;
  message?: string;
  ground?: string;
  className?: string;
}) {
  const clip = useId();
  const text = message?.trim();
  const paint = { transition: "fill 450ms cubic-bezier(0.22, 1, 0.36, 1)" };

  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      role="img"
      aria-label={`Illustration of a ${flavour.name.toLowerCase()} cake${text ? ` with the message “${text}”` : ""}`}
    >
      <clipPath id={clip}>
        <circle cx="300" cy="290" r="284" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect width="600" height="600" fill="#3a1206" />
        <Skyline />
        <path d="M0,486 C140,446 440,446 600,486 V600 H0 Z" fill={ground} />
      </g>
      <g fill="#fdd000">
        {STARS.map(([x, y, scale], i) => (
          <path
            key={x}
            className="twinkle"
            style={{ animationDelay: `${i * -0.7}s` }}
            d="M0,-13 Q2,-2 13,0 Q2,2 0,13 Q-2,2 -13,0 Q-2,-2 0,-13 Z"
            transform={`translate(${x} ${y}) scale(${scale})`}
          />
        ))}
        <path d="M436,96 a42,42 0 1 1 -18,76 a50,50 0 0 0 18,-76 Z" />
      </g>

      <ellipse cx="300" cy="462" rx="222" ry="50" fill="#8f2f00" />
      <ellipse cx="300" cy="450" rx="222" ry="50" fill="#f39200" />

      <path d="M150,215 V430 A150,34 0 0 0 450,430 V215 Z" fill={flavour.sponge} style={paint} />
      <path d={band(352, 30)} fill={flavour.filling} style={paint} />
      <path d={ICING} fill={flavour.icing} style={paint} />
      <ellipse cx="300" cy="215" rx="132" ry="25" fill={flavour.shine} opacity="0.45" style={paint} />

      <g transform="translate(300 190)">
        <rect x="-8" y="-104" width="16" height="104" rx="4" fill="#fff" />
        <path
          d="M-8,-86 L8,-98 V-86 L-8,-74 Z M-8,-62 L8,-74 V-62 L-8,-50 Z M-8,-38 L8,-50 V-38 L-8,-26 Z"
          fill="#ff5a8c"
        />
        <path className="flame" d="M0,-148 C14,-128 13,-110 0,-108 C-13,-110 -14,-128 0,-148 Z" fill="#fdd000" />
      </g>

      <g key={flavour.id}>
        {flavour.toppings.map((kind, i) => (
          <g key={i} transform={`translate(${[218, 300, 382][i]} ${[212, 226, 212][i]})`}>
            <g className="topping-drop" style={{ animationDelay: `${i * 70}ms` }}>
              <ToppingShape kind={kind} />
            </g>
          </g>
        ))}
      </g>

      {text ? (
        <g>
          <path
            d="M112,392 L150,400 V450 L112,442 L126,418 Z M488,392 L450,400 V450 L488,442 L474,418 Z"
            fill="#b80f4a"
          />
          <path d="M136,388 Q300,426 464,388 V442 Q300,480 136,442 Z" fill="#fff" />
          <text
            x="300"
            y="444"
            textAnchor="middle"
            fill="#3a1206"
            style={{ fontFamily: "var(--font-lilita)" }}
            fontSize={Math.min(34, 540 / text.length)}
          >
            {text}
          </text>
        </g>
      ) : null}
    </svg>
  );
}
