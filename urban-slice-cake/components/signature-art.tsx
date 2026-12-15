import type { DesignId } from "@/lib/site";

function Tier({ top, r, height, fill, lid }: { top: number; r: number; height: number; fill: string; lid: string }) {
  const ry = r * 0.2;
  return (
    <g>
      <path d={`M${200 - r},${top} V${top + height} A${r},${ry} 0 0 0 ${200 + r},${top + height} V${top} Z`} fill={fill} />
      <ellipse cx="200" cy={top} rx={r} ry={ry} fill={lid} />
    </g>
  );
}

function Stand({ fill, shade }: { fill: string; shade: string }) {
  return (
    <g>
      <path d="M176,400 H224 L238,470 H162 Z" fill={shade} />
      <ellipse cx="200" cy="470" rx="62" ry="13" fill={shade} />
      <ellipse cx="200" cy="396" rx="150" ry="30" fill={fill} />
    </g>
  );
}

function Bloom({ x, y, scale, petal }: { x: number; y: number; scale: number; petal: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M0,0 C20,10 40,6 50,-8 C32,-18 12,-14 0,0 Z M0,0 C-20,14 -42,10 -50,-4 C-32,-14 -12,-12 0,0 Z"
        fill="#3f6b1f"
      />
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cy="-13" rx="9" ry="13" fill={petal} transform={`rotate(${angle})`} />
      ))}
      <circle r="6" fill="#fdd000" />
    </g>
  );
}

const common = { viewBox: "0 0 400 500", "aria-hidden": true } as const;

export function SignatureArt({ id, className }: { id: DesignId; className?: string }) {
  if (id === "botanical") {
    return (
      <svg {...common} className={className}>
        <Stand fill="#ffffff" shade="#7d9400" />
        <Tier top={258} r={116} height={128} fill="#fffdf4" lid="#ffffff" />
        <Tier top={134} r={84} height={120} fill="#fffdf4" lid="#ffffff" />
        <path
          d="M128,372 C160,330 170,300 250,280 M132,236 C170,220 200,190 262,160"
          fill="none"
          stroke="#3f6b1f"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <Bloom x={176} y={126} scale={1.3} petal="#ff5a8c" />
        <Bloom x={226} y={118} scale={1.05} petal="#f39200" />
        <Bloom x={148} y={226} scale={0.8} petal="#ff5a8c" />
        <Bloom x={196} y={204} scale={0.7} petal="#e30613" />
        <Bloom x={250} y={168} scale={0.8} petal="#f39200" />
        <Bloom x={128} y={364} scale={0.95} petal="#e30613" />
        <Bloom x={172} y={318} scale={0.8} petal="#ff5a8c" />
        <Bloom x={246} y={284} scale={1.05} petal="#f39200" />
        <Bloom x={284} y={344} scale={0.7} petal="#ff5a8c" />
      </svg>
    );
  }

  if (id === "midnight") {
    return (
      <svg {...common} className={className}>
        <Stand fill="#fdd000" shade="#c98a00" />
        <Tier top={232} r={128} height={152} fill="#a8441a" lid="#6b2408" />
        <path
          d="M72,232 A128,26 0 0 1 328,232 V296 a11,11 0 0 1 -22,0 V276 a12,12 0 0 0 -24,0 V338 a12,12 0 0 1 -24,0 V290 a13,13 0 0 0 -26,0 V318 a12,12 0 0 1 -24,0 V288 a13,13 0 0 0 -26,0 V352 a12,12 0 0 1 -24,0 V286 a12,12 0 0 0 -24,0 V312 a11,11 0 0 1 -22,0 V272 a10,10 0 0 0 -20,0 V290 a10,10 0 0 1 -20,0 Z"
          fill="#6b2408"
        />
        <ellipse cx="200" cy="232" rx="110" ry="18" fill="#8f3a12" />
        {[[130, 214], [164, 204], [200, 200], [236, 204], [270, 214], [182, 224], [220, 224]].map(([x, y], i) => (
          <g key={x}>
            <circle cx={x} cy={y} r="20" fill={i % 2 ? "#e30613" : "#b80f4a"} />
            <circle cx={x - 6} cy={y - 7} r="5" fill="#ff9dbb" />
          </g>
        ))}
        <g fill="#fdd000">
          {[[98, 330, 12], [146, 372, -20], [262, 366, 30], [300, 328, -14], [196, 380, 8], [232, 344, 44], [118, 284, 60]].map(
            ([x, y, angle]) => (
              <rect key={x} x={x} y={y} width="13" height="9" rx="2" transform={`rotate(${angle} ${x} ${y})`} />
            ),
          )}
        </g>
      </svg>
    );
  }

  return (
    <svg {...common} className={className}>
      <Stand fill="#8f2f00" shade="#5b1d05" />
      <Tier top={268} r={116} height={118} fill="#fff3cf" lid="#ffffff" />
      <Tier top={160} r={84} height={104} fill="#fff3cf" lid="#ffffff" />
      <path
        d="M284,388 C330,330 250,310 270,250 C286,200 236,180 252,126 C262,92 296,86 290,52 C340,96 322,140 312,172 C302,206 346,236 334,290 C328,326 336,352 316,384 Z"
        fill="#e30613"
      />
      <path
        d="M240,406 C290,350 200,320 226,262 C246,216 190,190 208,136 C220,100 258,96 258,62 C300,104 270,140 264,174 C258,210 306,240 290,294 C280,332 300,362 284,396 Z"
        fill="#ff5a8c"
      />
      <path
        d="M190,412 C244,366 150,336 178,276 C198,230 148,206 168,152 C180,122 210,122 214,94 C246,132 220,160 218,190 C214,222 262,252 242,306 C230,342 258,372 240,406 Z"
        fill="#8f2f00"
      />
    </svg>
  );
}
