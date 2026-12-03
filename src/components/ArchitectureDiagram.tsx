import { useState } from 'react';
import type { ArchEdge, ArchNode } from '../data/types';

interface ArchitectureDiagramProps {
  nodes: ArchNode[];
  edges: ArchEdge[];
  title: string;
}

const LAYER_STYLES: Record<ArchNode['layer'], { stroke: string; badge: string }> = {
  source: { stroke: '#94A3B8', badge: 'Source' },
  pipeline: { stroke: '#38BDF8', badge: 'CI/CD' },
  security: { stroke: '#818CF8', badge: 'Security' },
  runtime: { stroke: '#10B981', badge: 'Runtime / Cloud' },
  data: { stroke: '#60A5FA', badge: 'Data / Registry' },
};

export function ArchitectureDiagram({ nodes, edges, title }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#080C14]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          Interactive Architecture Diagram — Click any component
        </span>
        <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400">
          <span>Source</span>
          <span>·</span>
          <span className="text-sky-600 dark:text-sky-400">CI/CD</span>
          <span>·</span>
          <span className="text-indigo-600 dark:text-indigo-400">Security</span>
          <span>·</span>
          <span className="text-emerald-600 dark:text-emerald-400">Cloud/Runtime</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 940 250"
          className="h-auto min-w-[640px] w-full"
          role="img"
          aria-label={`Architecture diagram for ${title}`}
        >
          <defs>
            <marker
              id="arch-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" fillOpacity="0.7" />
            </marker>
          </defs>

          {edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const x1 = from.x + 64;
            const y1 = from.y;
            const x2 = to.x - 66;
            const y2 = to.y;
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2;
            const highlighted = selectedId === from.id || selectedId === to.id;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={highlighted ? '#38BDF8' : '#64748B'}
                  strokeOpacity={highlighted ? 0.9 : 0.4}
                  strokeWidth={highlighted ? 2.2 : 1.5}
                  className={highlighted ? 'animate-packet' : undefined}
                  markerEnd="url(#arch-arrow)"
                />
                {edge.label && (
                  <text
                    x={midX}
                    y={midY - 7}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {nodes.map((node) => {
            const isSelected = node.id === selectedId;
            const style = LAYER_STYLES[node.layer];
            return (
              <g
                key={node.id}
                transform={`translate(${node.x - 62}, ${node.y - 28})`}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                aria-label={`${node.label}: ${node.sublabel}`}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  width="124"
                  height="56"
                  rx="10"
                  className={
                    isSelected
                      ? 'fill-sky-500/15 dark:fill-sky-500/20'
                      : 'fill-white dark:fill-slate-900'
                  }
                  stroke={isSelected ? '#38BDF8' : style.stroke}
                  strokeWidth={isSelected ? 2 : 1.3}
                  strokeOpacity={isSelected ? 1 : 0.55}
                />
                <text
                  x="62"
                  y="24"
                  textAnchor="middle"
                  className="fill-slate-900 font-display text-[11px] font-bold dark:fill-slate-100"
                >
                  {node.label}
                </text>
                <text
                  x="62"
                  y="41"
                  textAnchor="middle"
                  className="fill-slate-500 font-mono text-[9.5px] dark:fill-slate-400"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {selectedNode && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/80">
          <div>
            <span className="font-semibold text-slate-900 dark:text-white">
              {selectedNode.label}
            </span>{' '}
            <span className="font-mono text-[10px] text-sky-600 dark:text-sky-400">
              [{LAYER_STYLES[selectedNode.layer].badge}]
            </span>
            <p className="mt-0.5 text-slate-600 dark:text-slate-300">
              {selectedNode.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
