import React, { useEffect, useState } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';

export type FlowTone = 'cyan' | 'violet' | 'amber' | 'danger' | 'neutral';

export type AnchorSide = 'top' | 'right' | 'bottom' | 'left';

export interface FlowNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle?: string;
  detail?: string;
  tag?: string;
  tone?: FlowTone;
}

export interface FlowEdge {
  from: string;
  to: string;
  fromSide?: AnchorSide;
  toSide?: AnchorSide;
  label?: string;
  dashed?: boolean;
  tone?: FlowTone;
  loopX?: number;
  bendOffsetY?: number;
}

interface FlowchartDiagramProps {
  title?: string;
  caption?: string;
  width: number;
  height: number;
  nodes: FlowNode[];
  edges: FlowEdge[];
  selectedNodeId?: string;
  onSelectNode?: (nodeId: string) => void;
  stepOrder?: string[];
  enablePlayback?: boolean;
  maxHeightClass?: string;
}

const TONE_PALETTE: Record<
  FlowTone,
  { stroke: string; fill: string; text: string; pillBg: string }
> = {
  cyan: {
    stroke: '#55E6D0',
    fill: '#0E2B28',
    text: '#55E6D0',
    pillBg: '#0E2B28',
  },
  violet: {
    stroke: '#9B8CFF',
    fill: '#191634',
    text: '#C7BEFF',
    pillBg: '#191634',
  },
  amber: {
    stroke: '#F4BD67',
    fill: '#2A2113',
    text: '#F4BD67',
    pillBg: '#2A2113',
  },
  danger: {
    stroke: '#F2666B',
    fill: '#2A1418',
    text: '#F79A9D',
    pillBg: '#2A1418',
  },
  neutral: {
    stroke: '#4B5569',
    fill: '#171C27',
    text: '#C8D0DF',
    pillBg: '#171C27',
  },
};

function clampLabel(text: string, maxWidthPx: number, charWidthPx: number): string {
  const maxChars = Math.max(8, Math.floor(maxWidthPx / charWidthPx));
  if (text.length <= maxChars) return text;
  const candidate = text.slice(0, Math.max(3, maxChars - 1));
  const lastSpace = candidate.lastIndexOf(' ');
  const trimmed = lastSpace > 4 ? candidate.slice(0, lastSpace) : candidate.trimEnd();
  return `${trimmed.trimEnd()}…`;
}

function getAnchor(node: FlowNode, side: AnchorSide): { x: number; y: number } {
  switch (side) {
    case 'top':
      return { x: node.x + node.w / 2, y: node.y };
    case 'bottom':
      return { x: node.x + node.w / 2, y: node.y + node.h };
    case 'left':
      return { x: node.x, y: node.y + node.h / 2 };
    case 'right':
      return { x: node.x + node.w, y: node.y + node.h / 2 };
  }
}

export const FlowchartDiagram: React.FC<FlowchartDiagramProps> = ({
  title,
  caption,
  width,
  height,
  nodes,
  edges,
  selectedNodeId,
  onSelectNode,
  stepOrder,
  enablePlayback = true,
  maxHeightClass = 'max-h-[540px]',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const diagramLabel = title ?? 'Process flow diagram';
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const [internalNodeId, setInternalNodeId] = useState<string | undefined>(undefined);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (ev: MediaQueryListEvent) => setReducedMotion(ev.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const traceOrder = stepOrder && stepOrder.length ? stepOrder : nodes.map((n) => n.id);
  const activeNodeId = selectedNodeId ?? internalNodeId;
  const activeNode = activeNodeId ? nodeMap.get(activeNodeId) : undefined;

  const selectNode = (id: string) => {
    setInternalNodeId(id);
    onSelectNode?.(id);
  };

  const stepBy = (delta: number) => {
    if (!traceOrder.length) return;
    const curIdx = activeNodeId ? traceOrder.indexOf(activeNodeId) : -1;
    const nextIdx =
      curIdx < 0
        ? delta >= 0
          ? 0
          : traceOrder.length - 1
        : (curIdx + delta + traceOrder.length) % traceOrder.length;
    selectNode(traceOrder[nextIdx]);
  };

  useEffect(() => {
    if (!isPlaying || reducedMotion || !traceOrder.length) return;
    const timer = window.setTimeout(() => {
      const curIdx = activeNodeId ? traceOrder.indexOf(activeNodeId) : -1;
      const nextIdx = (curIdx + 1) % traceOrder.length;
      selectNode(traceOrder[nextIdx]);
    }, 1700);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, reducedMotion, activeNodeId, traceOrder.join('|')]);

  return (
    <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 sm:p-5">
      {(title || caption || (enablePlayback && nodes.length > 1)) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#212734] pb-2.5">
          <div className="min-w-0">
            {title && (
              <div className="font-mono text-[10px] font-bold tracking-wider text-[#55E6D0] uppercase">
                {title}
              </div>
            )}
            {caption && <div className="mt-0.5 text-[11px] text-[#A5ADBD]">{caption}</div>}
          </div>

          {enablePlayback && nodes.length > 1 && (
            <div className="flex shrink-0 items-center gap-1 rounded-full border border-[#292F3C] bg-[#171C27] p-0.5 text-[10px] font-bold">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  stepBy(-1);
                }}
                aria-label={`Previous step in ${diagramLabel}`}
                className="rounded-full p-1.5 text-[#A5ADBD] transition-colors hover:bg-[#1E2432] hover:text-[#F5F6FA]"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => {
                    if (!isPlaying && !activeNodeId && traceOrder.length) {
                      selectNode(traceOrder[0]);
                    }
                    setIsPlaying((p) => !p);
                  }}
                  aria-label={`${isPlaying ? 'Pause' : 'Play'} steps in ${diagramLabel}`}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                    isPlaying
                      ? 'bg-[#0E2B28] text-[#55E6D0]'
                      : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-2.5 w-2.5" aria-hidden="true" />
                  )}
                  <span>{isPlaying ? 'Pause' : 'Play steps'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  stepBy(1);
                }}
                aria-label={`Next step in ${diagramLabel}`}
                className="rounded-full p-1.5 text-[#A5ADBD] transition-colors hover:bg-[#1E2432] hover:text-[#F5F6FA]"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={`h-auto w-full select-none ${maxHeightClass}`}
        role="img"
        aria-label={diagramLabel}
      >
        <defs>
          {(Object.keys(TONE_PALETTE) as FlowTone[]).map((t) => (
            <marker
              key={t}
              id={`arrow-${uid}-${t}`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill={TONE_PALETTE[t].stroke} />
            </marker>
          ))}
        </defs>

        {(() => {
          const resolvedEdges = edges
            .map((e) => {
              const fromNode = nodeMap.get(e.from);
              const toNode = nodeMap.get(e.to);
              if (!fromNode || !toNode) return null;

              const fromSide = e.fromSide ?? 'bottom';
              const toSide = e.toSide ?? 'top';
              const p1 = getAnchor(fromNode, fromSide);
              const p2 = getAnchor(toNode, toSide);
              const tone: FlowTone = e.tone ?? 'neutral';

              let d = '';
              let labelPos = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };

              if (typeof e.loopX === 'number') {
                d = `M ${p1.x} ${p1.y} L ${e.loopX} ${p1.y} L ${e.loopX} ${p2.y} L ${p2.x} ${p2.y}`;
                labelPos = { x: e.loopX, y: (p1.y + p2.y) / 2 };
              } else if (
                (fromSide === 'bottom' && toSide === 'top') ||
                (fromSide === 'top' && toSide === 'bottom')
              ) {
                if (Math.abs(p1.x - p2.x) < 2) {
                  d = `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`;
                  labelPos = { x: p1.x, y: (p1.y + p2.y) / 2 };
                } else {
                  const midY = p1.y + (p2.y - p1.y) * (e.bendOffsetY ?? 0.5);
                  d = `M ${p1.x} ${p1.y} L ${p1.x} ${midY} L ${p2.x} ${midY} L ${p2.x} ${p2.y}`;
                  labelPos = { x: (p1.x + p2.x) / 2, y: midY };
                }
              } else if (fromSide === 'right' && toSide === 'left') {
                if (Math.abs(p1.y - p2.y) < 2) {
                  d = `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`;
                  labelPos = { x: (p1.x + p2.x) / 2, y: p1.y };
                } else {
                  const midX = (p1.x + p2.x) / 2;
                  d = `M ${p1.x} ${p1.y} L ${midX} ${p1.y} L ${midX} ${p2.y} L ${p2.x} ${p2.y}`;
                  labelPos = { x: midX, y: (p1.y + p2.y) / 2 };
                }
              } else if (
                (fromSide === 'right' || fromSide === 'left') &&
                (toSide === 'top' || toSide === 'bottom')
              ) {
                d = `M ${p1.x} ${p1.y} L ${p2.x} ${p1.y} L ${p2.x} ${p2.y}`;
                labelPos = { x: p2.x, y: (p1.y + p2.y) / 2 };
              } else {
                d = `M ${p1.x} ${p1.y} L ${p1.x} ${p2.y} L ${p2.x} ${p2.y}`;
                labelPos = { x: (p1.x + p2.x) / 2, y: p2.y };
              }

              return { e, d, labelPos, tone };
            })
            .filter((item): item is NonNullable<typeof item> => Boolean(item));

          return (
            <>
              {resolvedEdges.map(({ e, d, tone }, idx) => {
                const isConnected =
                  Boolean(activeNodeId) &&
                  (e.from === activeNodeId || e.to === activeNodeId);
                const dimmed = Boolean(activeNodeId) && !isConnected;

                return (
                  <g key={`line-${e.from}-${e.to}-${idx}`}>
                    {isConnected && (
                      <path
                        d={d}
                        fill="none"
                        stroke={TONE_PALETTE[tone].stroke}
                        strokeWidth="4.5"
                        strokeOpacity="0.2"
                      />
                    )}
                    <path
                      d={d}
                      fill="none"
                      stroke={TONE_PALETTE[tone].stroke}
                      strokeWidth={isConnected ? 2.1 : 1.45}
                      strokeOpacity={isConnected ? 1 : dimmed ? 0.35 : e.dashed ? 0.72 : 0.85}
                      strokeDasharray={e.dashed ? '5 4' : undefined}
                      markerEnd={`url(#arrow-${uid}-${tone})`}
                      className={!reducedMotion && (e.dashed || isConnected) ? 'animate-flow-dash-slow' : undefined}
                    />
                  </g>
                );
              })}

              {nodes.map((node) => {
                const isSelected = activeNodeId === node.id;
                const tone: FlowTone = node.tone ?? 'neutral';
                const pal = TONE_PALETTE[tone];
                const centerX = node.x + node.w / 2;

                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-label={
                      node.subtitle
                        ? `${node.title}: ${node.subtitle}`
                        : node.title
                    }
                    onClick={() => {
                      setIsPlaying(false);
                      selectNode(node.id);
                    }}
                    onKeyDown={(ev) => {
                      if (ev.key === 'Enter' || ev.key === ' ') {
                        ev.preventDefault();
                        setIsPlaying(false);
                        selectNode(node.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {isSelected && (
                      <rect
                        x={node.x - 3}
                        y={node.y - 3}
                        width={node.w + 6}
                        height={node.h + 6}
                        rx="13"
                        fill="none"
                        stroke={pal.stroke}
                        strokeOpacity="0.45"
                        strokeWidth="2"
                      />
                    )}
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.w}
                      height={node.h}
                      rx="10"
                      fill={isSelected ? pal.fill : '#171C27'}
                      stroke={isSelected ? pal.stroke : tone === 'neutral' ? '#364154' : pal.stroke}
                      strokeOpacity={isSelected ? 1 : tone === 'neutral' ? 1 : 0.5}
                      strokeWidth={isSelected ? 1.8 : 1.1}
                    />

                    {node.tag && (
                      <g>
                        <rect
                          x={node.x + 10}
                          y={node.y + 8}
                          width={Math.max(46, node.tag.length * 5.6 + 12)}
                          height="15"
                          rx="7.5"
                          fill={pal.pillBg}
                          stroke={pal.stroke}
                          strokeOpacity="0.45"
                          strokeWidth="0.7"
                        />
                        <text
                          x={node.x + 10 + Math.max(46, node.tag.length * 5.6 + 12) / 2}
                          y={node.y + 18.2}
                          textAnchor="middle"
                          fill={pal.text}
                          className="font-mono text-[7.8px] font-bold"
                        >
                          {node.tag}
                        </text>
                      </g>
                    )}

                    <text
                      x={node.tag ? node.x + 12 : centerX}
                      y={node.tag ? node.y + 38 : node.subtitle ? node.y + node.h / 2 - 4 : node.y + node.h / 2 + 4}
                      textAnchor={node.tag ? 'start' : 'middle'}
                      className="fill-[#F5F6FA] font-sans text-[11px] font-bold"
                    >
                      {clampLabel(node.title, node.w - 22, 6.2)}
                    </text>

                    {node.subtitle && (
                      <text
                        x={node.tag ? node.x + 12 : centerX}
                        y={node.tag ? node.y + 53 : node.y + node.h / 2 + 12}
                        textAnchor={node.tag ? 'start' : 'middle'}
                        className="fill-[#A5ADBD] font-sans text-[9px]"
                      >
                        {clampLabel(node.subtitle, node.w - 22, 4.9)}
                      </text>
                    )}
                  </g>
                );
              })}

              {resolvedEdges.map(({ e, labelPos, tone }, idx) => {
                if (!e.label) return null;
                const stroke = TONE_PALETTE[tone].stroke;
                const pillWidth = Math.min(280, Math.max(40, e.label.length * 5.6 + 18));
                const textLabel = clampLabel(e.label, pillWidth - 14, 5.2);
                return (
                  <g key={`lbl-${e.from}-${e.to}-${idx}`}>
                    <rect
                      x={labelPos.x - pillWidth / 2}
                      y={labelPos.y - 9}
                      width={pillWidth}
                      height="18"
                      rx="9"
                      fill="#090B10"
                      stroke={stroke}
                      strokeOpacity="0.6"
                      strokeWidth="0.9"
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y + 3}
                      textAnchor="middle"
                      className="font-mono text-[8.5px] font-semibold"
                      fill={TONE_PALETTE[tone].text}
                    >
                      {textLabel}
                    </text>
                  </g>
                );
              })}
            </>
          );
        })()}
      </svg>

      {activeNode?.detail && (
        <div
          className="mt-3 rounded-xl border border-[#292F3C] bg-[#171C27]/90 px-3.5 py-2.5 text-xs"
          aria-live="polite"
        >
          <span
            className="mr-2 font-mono text-[10px] font-bold uppercase"
            style={{ color: TONE_PALETTE[activeNode.tone ?? 'cyan'].text }}
          >
            {activeNode.title}:
          </span>
          <span className="text-[#F5F6FA]">{activeNode.detail}</span>
        </div>
      )}

      {/* Accessible static reading sequence */}
      <ol className="sr-only">
        {nodes.map((n) => (
          <li key={`seq-${n.id}`}>
            {n.title}
            {n.subtitle ? ` — ${n.subtitle}` : ''}
            {n.detail ? `: ${n.detail}` : ''}
          </li>
        ))}
      </ol>
    </div>
  );
};
