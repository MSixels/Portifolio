/* ------------------------------------------------------------------ *
 * Path of one question through the local MCP prototype, built from the
 * same primitives as the escuta… diagram. Everything sits on one PC.
 *
 *   Claude Code ──MCP/stdio──> Go server ──SQL──> PostgreSQL
 *                                  │
 *                                  └──HTTP──> BGE-M3 (Ollama, loopback)
 * ------------------------------------------------------------------ */
import { ACCENT, CYAN, EdgeLabel, NodeBox } from "./ArchitectureDiagram";

export function McpDiagram({
  title,
  labels,
}: {
  /** Accessible name for the whole figure (already translated). */
  title: string;
  labels: { client: string; server: string; db: string; model: string; dbHost: string };
}) {
  return (
    <svg
      viewBox="0 0 840 270"
      role="img"
      aria-label={title}
      className="h-auto w-full min-w-[640px]"
    >
      <defs>
        <marker id="mcp-arrow" markerWidth={9} markerHeight={9} refX={7} refY={3} orient="auto">
          <path d="M0,0 L7,3 L0,6 z" fill={CYAN} />
        </marker>
      </defs>

      <g fill="none" markerEnd="url(#mcp-arrow)">
        <line x1={222} y1={61} x2={316} y2={61} stroke={CYAN} strokeWidth={1.4} />
        <line x1={522} y1={61} x2={616} y2={61} stroke={CYAN} strokeWidth={1.4} />
        <line x1={420} y1={104} x2={420} y2={166} stroke={ACCENT} strokeWidth={1.2} strokeDasharray="5 5" />
      </g>

      <EdgeLabel x={269} y={49} text="MCP / stdio" />
      <EdgeLabel x={569} y={49} text="SQL" />
      <EdgeLabel x={466} y={140} text="loopback" />

      <NodeBox x={20} y={20} w={200} title="Claude Code" host="JSON-RPC" role={labels.client} dim />
      <NodeBox x={320} y={20} w={200} title="Go" host="MCP" role={labels.server} />
      <NodeBox x={620} y={20} w={200} title="PostgreSQL" host={labels.dbHost} role={labels.db} />
      <NodeBox x={320} y={170} w={200} title="BGE-M3" host="Ollama" role={labels.model} />
    </svg>
  );
}
