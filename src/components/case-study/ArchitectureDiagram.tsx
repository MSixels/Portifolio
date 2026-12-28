/* ------------------------------------------------------------------ *
 * Request flow of the escuta… platform, drawn as inline SVG in the same
 * cyan-neon palette as the rest of the site.
 *
 *   Stripe (REST)   Mercado Pago (REST)   UptimeRobot (HEAD /health)
 *          \               |                    /
 * Next.js ──HTTPS──> Cloudflare ──REST/JSON──> API Go ──SQL──> PostgreSQL
 * (Vercel)           (Render edge)             (Render)        (Supabase)
 *
 * Prose lives in i18n and arrives through `labels`; everything hard-coded
 * here is a product name or a wire protocol, which is not translated.
 * ------------------------------------------------------------------ */

const ACCENT = "#5a8cff";
const CYAN = "#2bd9ff";
const INK = "#eef1f5";
const MUTED = "#aeb6c2";

type NodeBoxProps = {
  x: number;
  y: number;
  w?: number;
  title: string;
  host: string;
  role: string;
  dim?: boolean;
};

function NodeBox({ x, y, w = 220, title, host, role, dim }: NodeBoxProps) {
  const stroke = dim ? "rgba(90,140,255,0.35)" : "rgba(43,217,255,0.55)";
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={82}
        rx={14}
        fill={dim ? "rgba(90,140,255,0.05)" : "rgba(43,217,255,0.07)"}
        stroke={stroke}
        strokeWidth={1.2}
      />
      <text
        x={x + 18}
        y={y + 24}
        fill={MUTED}
        fontSize={9.5}
        letterSpacing={2}
        fontFamily="var(--font-mono)"
      >
        {role.toUpperCase()}
      </text>
      <text
        x={x + 18}
        y={y + 47}
        fill={INK}
        fontSize={17}
        fontFamily="var(--font-body)"
      >
        {title}
      </text>
      <text
        x={x + 18}
        y={y + 67}
        fill={dim ? MUTED : CYAN}
        fontSize={11.5}
        fontFamily="var(--font-mono)"
      >
        {host}
      </text>
    </g>
  );
}

function EdgeLabel({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <text
      x={x}
      y={y}
      fill={CYAN}
      fontSize={10.5}
      letterSpacing={1.4}
      textAnchor="middle"
      fontFamily="var(--font-mono)"
    >
      {text}
    </text>
  );
}

export function ArchitectureDiagram({
  labels,
  title,
}: {
  labels: { front: string; api: string; db: string; edge: string };
  /** Accessible name for the whole figure (already translated). */
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 1040 310"
      role="img"
      aria-label={title}
      className="h-auto w-full min-w-[760px]"
    >
      <defs>
        <marker
          id="arch-arrow"
          markerWidth={9}
          markerHeight={9}
          refX={7}
          refY={3}
          orient="auto"
        >
          <path d="M0,0 L7,3 L0,6 z" fill={CYAN} />
        </marker>
        <filter id="arch-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g filter="url(#arch-glow)" opacity={0.9}>
        {/* Peripherals feed into the Go API */}
        <path
          d="M422 112 L422 154 L590 154 L590 188"
          fill="none"
          stroke={ACCENT}
          strokeWidth={1.2}
          strokeDasharray="5 5"
          markerEnd="url(#arch-arrow)"
        />
        <line
          x1={643}
          y1={112}
          x2={643}
          y2={188}
          stroke={ACCENT}
          strokeWidth={1.2}
          strokeDasharray="5 5"
          markerEnd="url(#arch-arrow)"
        />
        <path
          d="M864 112 L864 154 L696 154 L696 188"
          fill="none"
          stroke={ACCENT}
          strokeWidth={1.2}
          strokeDasharray="5 5"
          markerEnd="url(#arch-arrow)"
        />
        {/* Main request path */}
        <line
          x1={207}
          y1={231}
          x2={267}
          y2={231}
          stroke={CYAN}
          strokeWidth={1.4}
          markerEnd="url(#arch-arrow)"
        />
        <line
          x1={462}
          y1={231}
          x2={538}
          y2={231}
          stroke={CYAN}
          strokeWidth={1.4}
          markerEnd="url(#arch-arrow)"
        />
        <line
          x1={743}
          y1={231}
          x2={815}
          y2={231}
          stroke={CYAN}
          strokeWidth={1.4}
          markerEnd="url(#arch-arrow)"
        />
      </g>

      <EdgeLabel x={237} y={219} text="HTTPS" />
      <EdgeLabel x={500} y={219} text="REST/JSON" />
      <EdgeLabel x={779} y={219} text="SQL" />
      <text
        x={506}
        y={145}
        fill={MUTED}
        fontSize={10}
        letterSpacing={1.2}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
      >
        webhook
      </text>
      <text
        x={652}
        y={136}
        fill={MUTED}
        fontSize={10}
        letterSpacing={1.2}
        fontFamily="var(--font-mono)"
      >
        REST
      </text>
      <text
        x={780}
        y={145}
        fill={MUTED}
        fontSize={10}
        letterSpacing={1.2}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
      >
        HEAD /health
      </text>

      <NodeBox x={330} y={30} w={185} title="Stripe" host="REST" role={labels.edge} dim />
      <NodeBox x={551} y={30} w={185} title="Mercado Pago" host="REST" role={labels.edge} dim />
      <NodeBox x={772} y={30} w={185} title="UptimeRobot" host="cron 5 min" role={labels.edge} dim />

      <NodeBox x={20} y={190} w={185} title="Next.js" host="Vercel" role={labels.front} />
      <NodeBox x={275} y={190} w={185} title="Cloudflare" host="Render / Edge" role={labels.edge} dim />
      <NodeBox x={546} y={190} w={195} title="API Go" host="Render" role={labels.api} />
      <NodeBox x={823} y={190} w={197} title="PostgreSQL" host="Supabase" role={labels.db} />
    </svg>
  );
}
