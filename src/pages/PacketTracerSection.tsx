import React, { useState } from 'react';
import type {
  LocaleContent,
  PacketTracerLink,
  PacketTracerNode,
  PacketTracerTopology,
} from '../types/resume';

interface PacketTracerSectionProps {
  active: boolean;
  content: LocaleContent;
}

const ACCENT_MAP: Record<'sin' | 'cos' | 'tan' | 'gold', { stroke: string; fill: string; text: string }> = {
  sin: { stroke: 'rgba(56, 189, 248, 0.55)', fill: 'rgba(56, 189, 248, 0.08)', text: '#38bdf8' },
  cos: { stroke: 'rgba(52, 211, 153, 0.55)', fill: 'rgba(52, 211, 153, 0.08)', text: '#34d399' },
  tan: { stroke: 'rgba(244, 114, 182, 0.55)', fill: 'rgba(244, 114, 182, 0.08)', text: '#f472b6' },
  gold: { stroke: 'rgba(251, 191, 36, 0.55)', fill: 'rgba(251, 191, 36, 0.08)', text: '#fbbf24' },
};

const renderDeviceIcon = (kind: PacketTracerNode['kind'], isSelected: boolean) => {
  const stroke = isSelected ? '#34d399' : '#38bdf8';
  const fill = isSelected ? 'rgba(52, 211, 153, 0.2)' : 'rgba(15, 23, 42, 0.92)';

  if (kind === 'router') {
    return (
      <g>
        <circle r={22} fill={fill} stroke={stroke} strokeWidth={2} />
        <path
          d="M-9 -4 L-3 0 L-9 4 M9 -4 L3 0 L9 4 M-4 -9 L0 -3 L4 -9 M-4 9 L0 3 L4 9"
          stroke={stroke}
          strokeWidth={1.7}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (kind === 'switch-l3') {
    return (
      <g>
        <rect x={-22} y={-20} width={44} height={40} rx={6} fill={fill} stroke="#34d399" strokeWidth={2} />
        <circle r={9} fill="none" stroke="#34d399" strokeWidth={1.5} />
        <path
          d="M-14 0 L-9 0 M9 0 L14 0 M0 -14 L0 -9 M0 9 L0 14 M-10 -10 L-6 -6 M6 6 L10 10 M10 -10 L6 -6 M-6 6 L-10 10"
          stroke="#34d399"
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (kind === 'switch-l2') {
    return (
      <g>
        <rect x={-24} y={-14} width={48} height={28} rx={5} fill={fill} stroke={stroke} strokeWidth={2} />
        <path
          d="M-14 -5 L12 -5 M8 -8 L13 -5 L8 -2 M14 5 L-12 5 M-8 2 L-13 5 L-8 8"
          stroke={stroke}
          strokeWidth={1.7}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (kind === 'ap') {
    return (
      <g>
        <rect x={-22} y={-11} width={44} height={22} rx={5} fill={fill} stroke="#38bdf8" strokeWidth={2} />
        <path d="M-10 -11 L-10 -19 M10 -11 L10 -19" stroke="#38bdf8" strokeWidth={1.8} strokeLinecap="round" />
        <path d="M-15 -16 Q-10 -22 -5 -16 M5 -16 Q10 -22 15 -16" stroke="#34d399" strokeWidth={1.3} fill="none" />
        <circle cx={-10} cy={0} r={2} fill="#34d399" />
        <circle cx={0} cy={0} r={2} fill="#34d399" />
        <circle cx={10} cy={0} r={2} fill="#34d399" />
      </g>
    );
  }

  if (kind === 'wlc') {
    return (
      <g>
        <rect x={-26} y={-15} width={52} height={30} rx={5} fill={fill} stroke="#fbbf24" strokeWidth={2} />
        <path d="M-16 -5 L16 -5 M-16 0 L16 0 M-16 5 L16 5" stroke="#fbbf24" strokeWidth={1.5} strokeLinecap="round" />
        <circle cx={-18} cy={-9} r={1.8} fill="#34d399" />
        <circle cx={-12} cy={-9} r={1.8} fill="#34d399" />
      </g>
    );
  }

  if (kind === 'wireless-router') {
    return (
      <g>
        <circle r={22} fill={fill} stroke="#38bdf8" strokeWidth={2} />
        <path d="M-11 -18 L-11 -28 M11 -18 L11 -28" stroke="#38bdf8" strokeWidth={2} strokeLinecap="round" />
        <path d="M-16 -24 Q-11 -30 -6 -24 M6 -24 Q11 -30 16 -24" stroke="#34d399" strokeWidth={1.4} fill="none" />
        <path
          d="M-8 -4 L-3 0 L-8 4 M8 -4 L3 0 L8 4 M-4 -8 L0 -3 L4 -8 M-4 8 L0 3 L4 8"
          stroke={stroke}
          strokeWidth={1.6}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (kind === 'server') {
    return (
      <g>
        <rect x={-16} y={-22} width={32} height={44} rx={5} fill={fill} stroke="#f472b6" strokeWidth={2} />
        <line x1={-10} y1={-11} x2={10} y2={-11} stroke="#f472b6" strokeWidth={1.6} />
        <line x1={-10} y1={-3} x2={10} y2={-3} stroke="#f472b6" strokeWidth={1.6} />
        <circle cx={-8} cy={9} r={2.2} fill="#34d399" />
        <circle cx={-1} cy={9} r={2.2} fill="#38bdf8" />
      </g>
    );
  }

  if (kind === 'mobile') {
    return (
      <g>
        <rect x={-12} y={-19} width={24} height={38} rx={4} fill={fill} stroke={stroke} strokeWidth={1.9} />
        <rect x={-8} y={-13} width={16} height={24} rx={1.5} fill="rgba(56, 189, 248, 0.14)" />
        <circle cx={0} cy={15} r={1.6} fill={stroke} />
      </g>
    );
  }

  if (kind === 'packet') {
    return (
      <g>
        <rect x={-15} y={-11} width={30} height={22} rx={3} fill="rgba(251, 191, 36, 0.16)" stroke="#fbbf24" strokeWidth={1.7} />
        <path d="M-14 -10 L0 1 L14 -10" stroke="#fbbf24" strokeWidth={1.6} fill="none" />
      </g>
    );
  }

  return (
    <g>
      <rect x={-16} y={-15} width={32} height={21} rx={3} fill={fill} stroke={stroke} strokeWidth={1.8} />
      <rect x={-11} y={-11} width={22} height={13} rx={1.5} fill="rgba(56, 189, 248, 0.14)" />
      <path d="M-6 6 L6 6 M0 6 L0 11 M-11 11 L11 11" stroke={stroke} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
};

export const PacketTracerSection: React.FC<PacketTracerSectionProps> = ({ active, content }) => {
  const allTopologies = content.packetTracerTopologies;
  const [disciplineFilter, setDisciplineFilter] = useState<'all' | 'routing' | 'wireless'>('all');
  const topologies =
    disciplineFilter === 'all'
      ? allTopologies
      : allTopologies.filter((t) => t.discipline === disciplineFilter);
  const [selectedTopoId, setSelectedTopoId] = useState<string>(allTopologies[0]?.id || 'stp-challenge');

  const handleSelectDiscipline = (nextFilter: 'all' | 'routing' | 'wireless') => {
    setDisciplineFilter(nextFilter);
    const filtered =
      nextFilter === 'all'
        ? allTopologies
        : allTopologies.filter((t) => t.discipline === nextFilter);
    if (filtered.length > 0 && !filtered.some((t) => t.id === selectedTopoId)) {
      setSelectedTopoId(filtered[0].id);
      setSelectedNodeId(null);
      setZoom(1);
    }
  };
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);

  const activeTopo: PacketTracerTopology | undefined =
    topologies.find((t) => t.id === selectedTopoId) || topologies[0];

  const handleSelectTopology = (topoId: string) => {
    setSelectedTopoId(topoId);
    setSelectedNodeId(null);
    setZoom(1);
  };

  if (!activeTopo) return null;

  const nodeMap = new Map<string, PacketTracerNode>();
  activeTopo.nodes.forEach((n) => nodeMap.set(n.id, n));

  const selectedNode = selectedNodeId ? nodeMap.get(selectedNodeId) || null : null;
  const connectedLinks: PacketTracerLink[] = selectedNode
    ? activeTopo.links.filter((l) => l.from === selectedNode.id || l.to === selectedNode.id)
    : [];

  return (
    <section
      id="view-packettracer"
      className={`view-section ${active ? 'active' : ''}`}
      aria-labelledby="packetTracerHeading"
    >
      <div className="glass-panel">
        <div className="section-header">
          <div>
            <span className="section-tag">{content.packetTracerTag}</span>
            <h2 id="packetTracerHeading" className="section-title">
              {content.packetTracerHeading}
            </h2>
          </div>
          <p className="section-subtitle">{content.packetTracerSubtitle}</p>
        </div>

        {/* Discipline filter tabs */}
        <div
          role="tablist"
          aria-label="Disciplina"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={disciplineFilter === 'all'}
            className={`action-btn ${disciplineFilter === 'all' ? 'green' : ''}`}
            style={{ width: 'auto', padding: '7px 14px', fontSize: '0.8rem' }}
            onClick={() => handleSelectDiscipline('all')}
          >
            <span>
              {content.packetTracerFilterAll} ({allTopologies.length})
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={disciplineFilter === 'routing'}
            className={`action-btn ${disciplineFilter === 'routing' ? 'green' : ''}`}
            style={{ width: 'auto', padding: '7px 14px', fontSize: '0.8rem' }}
            onClick={() => handleSelectDiscipline('routing')}
          >
            <span>
              {content.packetTracerFilterRouting} ({allTopologies.filter((t) => t.discipline === 'routing').length})
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={disciplineFilter === 'wireless'}
            className={`action-btn ${disciplineFilter === 'wireless' ? 'green' : ''}`}
            style={{ width: 'auto', padding: '7px 14px', fontSize: '0.8rem' }}
            onClick={() => handleSelectDiscipline('wireless')}
          >
            <span>
              {content.packetTracerFilterWireless} ({allTopologies.filter((t) => t.discipline === 'wireless').length})
            </span>
          </button>
        </div>

        {/* Selector tabs for the lab topologies */}
        <div
          role="tablist"
          aria-label={content.packetTracerHeading}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '20px',
          }}
        >
          {topologies.map((topo) => {
            const isSelected = topo.id === activeTopo.id;
            return (
              <button
                key={topo.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`action-btn ${isSelected ? 'green' : ''}`}
                style={{ width: 'auto', padding: '8px 14px', fontSize: '0.82rem' }}
                onClick={() => handleSelectTopology(topo.id)}
              >
                <span>
                  {topo.code} • {topo.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active topology card + interactive SVG viewer */}
        <div className="sub-block" style={{ marginBottom: '20px' }}>
          <div className="role-top" style={{ marginBottom: '8px' }}>
            <div className="sub-block-title" style={{ marginBottom: 0 }}>
              {activeTopo.title}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
              <span className="tech-pill">
                {activeTopo.discipline === 'wireless'
                  ? content.packetTracerFilterWireless
                  : content.packetTracerFilterRouting}
              </span>
              <span className="badge-completed">{activeTopo.badge}</span>
            </div>
          </div>
          <p className="action-card-sub" style={{ marginBottom: '12px' }}>
            {activeTopo.summary}
          </p>

          <div className="tag-row" style={{ marginBottom: '16px' }}>
            {activeTopo.equipment.map((eq) => (
              <span key={eq} className="tech-pill">
                {eq}
              </span>
            ))}
            {activeTopo.subnets.map((sub) => (
              <span
                key={sub}
                className="tech-pill"
                style={{ borderColor: 'rgba(52, 211, 153, 0.45)', color: '#34d399' }}
              >
                {sub}
              </span>
            ))}
          </div>

          {/* Interactive Topology Canvas Toolbar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 14px',
              borderRadius: '12px 12px 0 0',
              background: 'rgba(9, 14, 26, 0.9)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderBottom: 'none',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '0.78rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#cbd5e1' }}>
                <span
                  style={{
                    width: '22px',
                    height: '2px',
                    background: '#38bdf8',
                    display: 'inline-block',
                  }}
                />
                {content.packetTracerCableStraight}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#cbd5e1' }}>
                <span
                  style={{
                    width: '22px',
                    height: '0',
                    borderTop: '2px dashed #f472b6',
                    display: 'inline-block',
                  }}
                />
                {content.packetTracerCableCrossover}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#cbd5e1' }}>
                <span
                  style={{
                    width: '22px',
                    height: '0',
                    borderTop: '2px dashed #fbbf24',
                    display: 'inline-block',
                  }}
                />
                {content.packetTracerCableTrunk}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#cbd5e1' }}>
                <span
                  style={{
                    width: '22px',
                    height: '0',
                    borderTop: '2px dotted #34d399',
                    display: 'inline-block',
                  }}
                />
                {content.packetTracerCableWireless}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                type="button"
                className="action-btn"
                style={{ width: 'auto', padding: '4px 10px', fontSize: '0.78rem' }}
                onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out"
              >
                −
              </button>
              <span style={{ fontSize: '0.78rem', color: '#94a3b8', minWidth: '42px', textAlign: 'center' }}>
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                className="action-btn"
                style={{ width: 'auto', padding: '4px 10px', fontSize: '0.78rem' }}
                onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in"
              >
                +
              </button>
              <button
                type="button"
                className="action-btn"
                style={{ width: 'auto', padding: '4px 10px', fontSize: '0.78rem' }}
                onClick={() => {
                  setZoom(1);
                  setSelectedNodeId(null);
                }}
              >
                Reset
              </button>
            </div>
          </div>

          {/* Interactive SVG Diagram */}
          <div
            style={{
              width: '100%',
              overflowX: 'auto',
              borderRadius: '0 0 12px 12px',
              background:
                'radial-gradient(circle at 50% 20%, rgba(56, 189, 248, 0.08), rgba(7, 11, 20, 0.96) 72%)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              padding: '12px',
            }}
          >
            <svg
              viewBox="0 0 920 490"
              style={{
                width: `${Math.round(100 * zoom)}%`,
                minWidth: '680px',
                height: 'auto',
                display: 'block',
                margin: '0 auto',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
              }}
              role="img"
              aria-label={activeTopo.title}
            >
              <defs>
                <pattern id="ptGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path
                    d="M 28 0 L 0 0 0 28"
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.07)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="920" height="490" fill="url(#ptGrid)" rx="8" />

              {/* VLAN / Subnet zones */}
              {(activeTopo.zones || []).map((zone) => {
                const style = ACCENT_MAP[zone.accent];
                return (
                  <g key={`${zone.label}-${zone.x}-${zone.y}`}>
                    <rect
                      x={zone.x}
                      y={zone.y}
                      width={zone.w}
                      height={zone.h}
                      rx={10}
                      fill={style.fill}
                      stroke={style.stroke}
                      strokeDasharray="5 4"
                      strokeWidth={1.2}
                    />
                    <text
                      x={zone.x + zone.w / 2}
                      y={zone.y + zone.h - 24}
                      textAnchor="middle"
                      fill={style.text}
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      {zone.label}
                    </text>
                    <text
                      x={zone.x + zone.w / 2}
                      y={zone.y + zone.h - 9}
                      textAnchor="middle"
                      fill="#cbd5e1"
                      fontSize="10.2"
                    >
                      {zone.sublabel}
                    </text>
                  </g>
                );
              })}

              {/* Links */}
              {activeTopo.links.map((link) => {
                const n1 = nodeMap.get(link.from);
                const n2 = nodeMap.get(link.to);
                if (!n1 || !n2) return null;

                const isHighlighted =
                  selectedNodeId !== null &&
                  (link.from === selectedNodeId || link.to === selectedNodeId);
                const dimmed = selectedNodeId !== null && !isHighlighted;

                const strokeColor =
                  link.cable === 'blocked'
                    ? '#f59e0b'
                    : link.cable === 'wireless'
                      ? '#34d399'
                      : link.cable === 'crossover'
                        ? '#f472b6'
                        : link.cable === 'trunk'
                          ? '#fbbf24'
                          : '#38bdf8';

                const dashArray =
                  link.cable === 'blocked'
                    ? '4 4'
                    : link.cable === 'wireless'
                      ? '2 5'
                      : link.cable === 'crossover'
                        ? '7 5'
                        : link.cable === 'trunk'
                          ? '5 4'
                          : undefined;

                const midX = (n1.x + n2.x) / 2;
                const midY = (n1.y + n2.y) / 2;

                const p1x = n1.x + (n2.x - n1.x) * 0.24;
                const p1y = n1.y + (n2.y - n1.y) * 0.24;
                const p2x = n2.x + (n1.x - n2.x) * 0.24;
                const p2y = n2.y + (n1.y - n2.y) * 0.24;

                return (
                  <g key={link.id} opacity={dimmed ? 0.28 : 1}>
                    <line
                      x1={n1.x}
                      y1={n1.y}
                      x2={n2.x}
                      y2={n2.y}
                      stroke={isHighlighted ? '#34d399' : strokeColor}
                      strokeWidth={isHighlighted ? 2.8 : 1.9}
                      strokeDasharray={dashArray}
                    />
                    {link.cable === 'blocked' && (
                      <circle cx={p1x} cy={p1y} r={5.5} fill="#f59e0b" stroke="#0f172a" strokeWidth={1.5} />
                    )}
                    {link.fromPort && (
                      <g transform={`translate(${p1x}, ${p1y})`}>
                        <rect
                          x={-21}
                          y={-9}
                          width={42}
                          height={16}
                          rx={3}
                          fill="rgba(15, 23, 42, 0.92)"
                          stroke="rgba(148, 163, 184, 0.35)"
                          strokeWidth={0.9}
                        />
                        <text
                          y={3}
                          textAnchor="middle"
                          fill="#e2e8f0"
                          fontSize="9.5"
                          fontWeight="600"
                        >
                          {link.fromPort}
                        </text>
                      </g>
                    )}
                    {link.toPort && (
                      <g transform={`translate(${p2x}, ${p2y})`}>
                        <rect
                          x={-21}
                          y={-9}
                          width={42}
                          height={16}
                          rx={3}
                          fill="rgba(15, 23, 42, 0.92)"
                          stroke="rgba(148, 163, 184, 0.35)"
                          strokeWidth={0.9}
                        />
                        <text
                          y={3}
                          textAnchor="middle"
                          fill="#e2e8f0"
                          fontSize="9.5"
                          fontWeight="600"
                        >
                          {link.toPort}
                        </text>
                      </g>
                    )}
                    {link.subnet && (
                      <text
                        x={midX}
                        y={midY - 11}
                        textAnchor="middle"
                        fill="#94a3b8"
                        fontSize="10"
                        fontWeight="600"
                      >
                        {link.subnet}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Device Nodes */}
              {activeTopo.nodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isNeighbor =
                  selectedNodeId !== null &&
                  connectedLinks.some((l) => l.from === node.id || l.to === node.id);
                const dimmed = selectedNodeId !== null && !isSelected && !isNeighbor;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    opacity={dimmed ? 0.35 : 1}
                    style={{ cursor: 'pointer' }}
                    onClick={() =>
                      setSelectedNodeId((prev) => (prev === node.id ? null : node.id))
                    }
                  >
                    {renderDeviceIcon(node.kind, isSelected)}
                    <text
                      y={34}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      {node.label}
                    </text>
                    {node.ip && (
                      <text
                        y={48}
                        textAnchor="middle"
                        fill="#34d399"
                        fontSize="10.2"
                        fontWeight="600"
                      >
                        {node.ip}
                      </text>
                    )}
                    {node.sublabel && (
                      <text
                        y={node.ip ? 61 : 48}
                        textAnchor="middle"
                        fill="#94a3b8"
                        fontSize="9.6"
                      >
                        {node.sublabel}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Node Inspector Bar */}
          <div
            style={{
              marginTop: '12px',
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            {selectedNode ? (
              <>
                <div>
                  <span style={{ color: '#38bdf8', fontWeight: 700, fontSize: '0.88rem' }}>
                    {content.packetTracerInspectorTitle}: {selectedNode.label}
                  </span>
                  <div style={{ color: '#cbd5e1', fontSize: '0.82rem', marginTop: '3px' }}>
                    {selectedNode.ip ? `IP: ${selectedNode.ip} • ` : ''}
                    {selectedNode.vlan ? `${selectedNode.vlan} • ` : ''}
                    {selectedNode.sublabel || selectedNode.kind.toUpperCase()}
                  </div>
                </div>
                <div className="tag-row">
                  {connectedLinks.map((l) => {
                    const peerId = l.from === selectedNode.id ? l.to : l.from;
                    const peer = nodeMap.get(peerId);
                    const localPort = l.from === selectedNode.id ? l.fromPort : l.toPort;
                    const peerPort = l.from === selectedNode.id ? l.toPort : l.fromPort;
                    return (
                      <span key={l.id} className="tech-pill">
                        {localPort || 'link'} ↔ {peer?.label || peerId} ({peerPort || l.cable})
                      </span>
                    );
                  })}
                </div>
              </>
            ) : (
              <span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>
                {content.packetTracerInspectorHint}
              </span>
            )}
          </div>
          {activeTopo.cliOutput && (
            <div
              style={{
                marginTop: '12px',
                padding: '14px 16px',
                borderRadius: '10px',
                background: 'rgba(9, 13, 22, 0.92)',
                border: '1px solid rgba(52, 211, 153, 0.28)',
              }}
            >
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#34d399',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                IOS CLI &amp; STP Verification
              </div>
              <pre
                style={{
                  margin: 0,
                  fontSize: '0.78rem',
                  lineHeight: 1.5,
                  color: '#e2e8f0',
                  overflowX: 'auto',
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                }}
              >
                {activeTopo.cliOutput}
              </pre>
              {activeTopo.verificationNotes && activeTopo.verificationNotes.length > 0 && (
                <div className="tag-row" style={{ marginTop: '10px' }}>
                  {activeTopo.verificationNotes.map((note) => (
                    <span
                      key={note}
                      className="tech-pill"
                      style={{ borderColor: 'rgba(52, 211, 153, 0.45)', color: '#34d399' }}
                    >
                      {note}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
