import type { ReactNode } from "react";

const mono = "var(--font-plex-mono)";

function Box({
  x,
  y,
  w,
  h,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: boolean;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="3"
      stroke="currentColor"
      className={accent ? "text-copper" : undefined}
    />
  );
}

const diagrams: Record<string, ReactNode> = {
  wirelens: (
    <>
      <path d="M24 94 H76 L92 74 H124 L138 94 H190 L206 58 H234 L248 94 H296" />
      <path d="M24 112 H296" strokeDasharray="2 6" opacity="0.35" />
      <Box x={24} y={30} w={36} h={24} />
      <Box x={66} y={30} w={36} h={24} accent />
      <Box x={108} y={30} w={36} h={24} />
      <Box x={150} y={30} w={36} h={24} />
      <g fill="currentColor" stroke="none" fontFamily={mono} fontSize="9" className="text-paper">
        <text x={32} y={46}>48</text>
        <text x={74} y={46}>45</text>
        <text x={116} y={46}>58</text>
        <text x={158} y={46}>0A</text>
      </g>
    </>
  ),
  promptforge: (
    <>
      <Box x={20} y={54} w={66} h={32} accent />
      <path d="M86 70 H112 V34 H146 M112 70 V106 H146" />
      <Box x={146} y={16} w={150} h={38} />
      <Box x={146} y={86} w={150} h={38} accent />
      <g opacity="0.55">
        <path d="M160 28 H272 M160 38 H232 M160 98 H272 M160 108 H218" />
      </g>
    </>
  ),
  flowstate: (
    <>
      <path d="M52 32 L112 32 L112 70 L174 70 L174 108 L256 108" strokeDasharray="3 5" />
      <path d="M52 32 L112 32 L112 70 L174 70" className="text-copper" />
      <circle cx="52" cy="32" r="7" />
      <circle cx="112" cy="32" r="7" className="text-copper" />
      <circle cx="112" cy="70" r="7" className="text-copper" />
      <circle cx="174" cy="70" r="7" className="text-copper" />
      <circle cx="174" cy="108" r="7" />
      <circle cx="256" cy="108" r="7" />
    </>
  ),
  ghostping: (
    <>
      <path d="M24 96 H92 L104 96 L112 74 L122 96 H148 L156 62 L166 96 H238 L250 84 L258 96 H296" />
      <path d="M132 48 A26 26 0 0 1 158 48 M122 36 A42 42 0 0 1 168 36" opacity="0.45" />
      <circle cx="145" cy="62" r="3" fill="currentColor" className="text-copper" />
      <path d="M24 116 H296" strokeDasharray="2 6" opacity="0.35" />
    </>
  ),
  datapulse: (
    <>
      <path d="M24 30 V108 H296" opacity="0.45" />
      <path d="M38 92 L72 86 L104 90 L136 80 L164 84 L188 36 L210 82 L244 74 L282 78" />
      <path d="M164 84 L188 36 L210 82" className="text-copper" />
      <circle cx="188" cy="36" r="4" fill="currentColor" className="text-copper" />
    </>
  ),
  smartcharge: (
    <>
      <Box x={58} y={38} w={174} h={62} />
      <Box x={238} y={54} w={10} h={30} />
      <Box x={76} y={56} w={26} h={26} accent />
      <Box x={110} y={56} w={26} h={26} accent />
      <Box x={144} y={56} w={26} h={26} accent />
      <Box x={178} y={56} w={26} h={26} />
      <path d="M192 30 L182 48 H194 L186 64" className="text-copper" />
    </>
  ),
  "ecommerce-microservices": (
    <>
      <Box x={20} y={56} w={54} h={28} />
      <path d="M74 70 H112" />
      <Box x={112} y={46} w={76} h={48} accent />
      <path d="M188 70 H216 V28 H252 M216 70 H252 M216 70 V112 H252" />
      <Box x={252} y={14} w={48} h={28} />
      <Box x={252} y={56} w={48} h={28} />
      <Box x={252} y={98} w={48} h={28} />
      <Box x={212} y={102} w={40} h={20} />
    </>
  ),
  "toko-microservices-rabbitmq": (
    <>
      <Box x={18} y={46} w={62} h={48} />
      <path d="M80 70 H108" />
      <Box x={108} y={42} w={108} h={56} accent />
      <path d="M126 54 H198 M126 70 H198 M126 86 H174" strokeDasharray="3 4" />
      <path d="M216 70 H246" />
      <Box x={246} y={26} w={54} h={30} />
      <Box x={246} y={78} w={54} h={30} />
      <path d="M246 41 H270 M246 93 H282" opacity="0.5" />
    </>
  ),
  grpclab6: (
    <>
      <Box x={20} y={48} w={68} h={44} />
      <Box x={232} y={48} w={68} h={44} accent />
      <path d="M88 62 H136 M184 62 H232 M88 78 H136 M184 78 H232" />
      <path d="M184 78 H232" strokeDasharray="3 4" opacity="0.6" />
      <rect x={140} y={48} width={40} height={44} rx="3" className="text-copper" stroke="currentColor" fill="var(--color-panel)" />
      <text x={146} y={75} fill="currentColor" stroke="none" fontFamily={mono} fontSize="9" className="text-copper">
        rpc
      </text>
    </>
  ),
  "tugas-graphql": (
    <>
      <circle cx="62" cy="70" r="11" className="text-copper" />
      <path d="M72 64 L134 34 M73 70 H142 M72 76 L134 106" />
      <circle cx="150" cy="30" r="8" />
      <circle cx="158" cy="70" r="8" className="text-copper" />
      <circle cx="150" cy="110" r="8" />
      <path d="M166 30 H254 M174 70 H266 M166 110 H254" strokeDasharray="3 5" opacity="0.6" />
    </>
  ),
  "toko-microservices-api-gateway": (
    <>
      <Box x={18} y={56} w={54} h={28} />
      <path d="M72 70 H106" />
      <Box x={106} y={46} w={74} h={48} accent />
      <path d="M180 70 H208 V28 H246 M180 70 H246 M180 70 V112 H246" />
      <Box x={246} y={16} w={54} h={24} />
      <Box x={246} y={58} w={54} h={24} />
      <Box x={246} y={100} w={54} h={24} />
    </>
  ),
  "nn-visualizer": (
    <>
      <g opacity="0.35">
        <path d="M56 32 L152 22 M56 32 L152 58 M56 32 L152 92 M56 32 L152 120 M56 70 L152 22 M56 70 L152 58 M56 70 L152 92 M56 70 L152 120 M56 108 L152 22 M56 108 L152 58 M56 108 L152 92 M56 108 L152 120 M152 22 L256 40 M152 22 L256 84 M152 58 L256 40 M152 58 L256 84 M152 92 L256 40 M152 92 L256 84 M152 120 L256 84" />
      </g>
      <path d="M56 70 L152 58 L256 84" className="text-copper" />
      <circle cx="56" cy="32" r="7" />
      <circle cx="56" cy="70" r="7" className="text-copper" />
      <circle cx="56" cy="108" r="7" />
      <circle cx="152" cy="22" r="7" />
      <circle cx="152" cy="58" r="7" className="text-copper" />
      <circle cx="152" cy="92" r="7" />
      <circle cx="152" cy="120" r="7" />
      <circle cx="256" cy="40" r="7" />
      <circle cx="256" cy="84" r="7" className="text-copper" />
    </>
  ),
  "generative-art": (
    <>
      <path d="M24 84 C58 30 86 122 120 72 S178 44 208 78 S260 112 296 54" />
      <path d="M24 102 C64 64 92 124 128 94 S184 72 218 98 S266 122 296 86" opacity="0.4" />
      <g fill="currentColor" stroke="none">
        <circle cx="52" cy="44" r="2.5" className="text-copper" />
        <circle cx="96" cy="102" r="2" opacity="0.6" />
        <circle cx="154" cy="36" r="3" className="text-copper" />
        <circle cx="188" cy="106" r="2" opacity="0.6" />
        <circle cx="242" cy="58" r="2.5" />
        <circle cx="274" cy="112" r="2" opacity="0.6" />
      </g>
    </>
  ),
  "prompt-playground": (
    <>
      <Box x={22} y={24} w={126} h={92} />
      <Box x={172} y={24} w={126} h={92} accent />
      <path d="M40 46 H122 M40 62 H104 M40 78 H132 M40 94 H88 M190 44 H264 M190 60 H246 M190 76 H276 M190 92 H226" opacity="0.45" />
      <path d="M188 106 H280" strokeDasharray="3 4" />
      <circle cx="232" cy="106" r="4" fill="currentColor" stroke="none" className="text-copper" />
    </>
  ),
  "mesh-simulator": (
    <>
      <path d="M72 34 L160 24 L244 52 L262 100 L178 116 L88 104 Z" />
      <path d="M72 34 L160 24 M244 52 L178 116 M72 34 L178 116 M160 24 L262 100" />
      <path d="M88 104 L160 24 L244 52" className="text-copper" />
      <circle cx="72" cy="34" r="6" />
      <circle cx="160" cy="24" r="6" className="text-copper" />
      <circle cx="244" cy="52" r="6" className="text-copper" />
      <circle cx="262" cy="100" r="6" />
      <circle cx="178" cy="116" r="6" />
      <circle cx="88" cy="104" r="6" />
    </>
  ),
  _fallback: (
    <>
      <Box x={112} y={38} w={96} h={64} accent />
      <path d="M112 52 H64 M112 70 H48 M112 88 H72 M208 52 H264 M208 70 H280 M208 88 H252" />
      <circle cx="160" cy="70" r="10" />
      <path d="M160 60 V80 M150 70 H170" />
    </>
  ),
};

export function ProjectDiagram({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 320 140"
      aria-hidden="true"
      className={`h-full w-full text-board ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {diagrams[slug] ?? diagrams._fallback}
    </svg>
  );
}
