import { useState } from 'react';

// Scale: 1m = 60px
const S = 60;

// Greenhouse definitions
// length = dimension along W→E axis (horizontal in plan)
// depth  = dimension along N→S axis (vertical in plan)
const GH = {
  t1: { length: 11, depth: 4, name: 'Теплиця №1', sub: 'Стара', fnd: 0.25, color: { fill: 'rgba(239,68,68,0.12)', stroke: '#dc2626', text: '#991b1b', fndStroke: '#b45309' } },
  t2: { length: 10, depth: 3, name: 'Теплиця №2', sub: 'Плівкова дуга', fnd: 0.03, color: { fill: 'rgba(251,191,36,0.15)', stroke: '#d97706', text: '#92400e', fndStroke: '#78716c' } },
  t3: { length: 20, depth: 6, name: 'Теплиця №3', sub: 'Основна', fnd: 0.06, color: { fill: 'rgba(34,197,94,0.12)', stroke: '#16a34a', text: '#14532d', fndStroke: '#15803d' } },
} as const;

const GAP12 = 2.5; // N→S gap between T1 and T2 (metres)

// ── X positions (W→E, left = West) ─────────────────────────
const t1X = 0;          // T1 west wall on the western line
const t3X = GH.t2.length;          // T3 west wall on the western line (widest, sets the line)
const t2X = 0; // centre T2 over T3  → (20-10)/2 = 5 m

// ── Y positions (N→S, top = North) ──────────────────────────
const t1Y = 0;
const t2Y = GH.t1.depth + GAP12;          // 4 + 2.5 = 6.5 m
const t3Y = t2Y - GH.t2.depth / 2;            // 6.5 + 3 = 9.5 m

// ── Canvas totals ────────────────────────────────────────────
const TOTAL_W = GH.t2.length + GH.t3.length;             // 20 m
const TOTAL_H = t3Y + GH.t3.depth;        // 15.5 m

// ── Compass position (to the right of T1, which is only 11 m wide) ──
const CX = 14.5 * S;
const CY = 2 * S;

// ── Helper: two-headed dimension line (horizontal) ──────────
function HDim({
  x1, x2, y, label, color = '#374151',
}: { x1: number; x2: number; y: number; label: string; color?: string }) {
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth="1.5"
        markerStart="url(#arrowS)" markerEnd="url(#arrowE)" />
      <line x1={x1} y1={y - 6} x2={x1} y2={y + 6} stroke={color} strokeWidth="1.2" />
      <line x1={x2} y1={y - 6} x2={x2} y2={y + 6} stroke={color} strokeWidth="1.2" />
      <text x={mid} y={y - 8} fill={color} fontSize="13" fontWeight="600" textAnchor="middle">{label}</text>
    </g>
  );
}

// ── Helper: two-headed dimension line (vertical) ─────────────
function VDim({
  x, y1, y2, label, color = '#374151', side = 'left',
}: { x: number; y1: number; y2: number; label: string; color?: string; side?: 'left' | 'right' }) {
  const mid = (y1 + y2) / 2;
  const offset = side === 'left' ? -10 : 10;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={color} strokeWidth="1.5"
        markerStart="url(#arrowS)" markerEnd="url(#arrowE)" />
      <line x1={x - 6} y1={y1} x2={x + 6} y2={y1} stroke={color} strokeWidth="1.2" />
      <line x1={x - 6} y1={y2} x2={x + 6} y2={y2} stroke={color} strokeWidth="1.2" />
      <text x={x + offset} y={mid} fill={color} fontSize="13" fontWeight="600"
        textAnchor="middle" dominantBaseline="middle"
        transform={`rotate(-90,${x + offset},${mid})`}>{label}</text>
    </g>
  );
}

export function ThreeGreenhousesComplex() {
  const [showGrid, setShowGrid] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  const [showFoundations, setShowFoundations] = useState(true);

  // viewBox margins: left 130, top 80, right 80, bottom 80
  // Expanded viewBox margins: left -200, top -120 to fit all labels
  const vbX = -200, vbY = -120;
  const vbW = TOTAL_W * S + 400;
  const vbH = TOTAL_H * S + 240;

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 to-green-50 p-6 overflow-visible">
      <div className="max-w-7xl mx-auto">


        {/* ── Header ── */}
        <div className="mb-6">
          <h1 className="text-3xl text-gray-800 mb-1">
            Комплекс теплиць для аквакультури (креветка)
          </h1>
          <p className="text-gray-500 text-sm">
            План — вид зверху &nbsp;|&nbsp; Масштаб 1:50 (1 м = 60 px)
            &nbsp;|&nbsp; Орієнтація W → E
          </p>
        </div>

        {/* ── Controls ── */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-5 py-3 mb-5 flex flex-wrap gap-6">
          {[
            { label: 'Сітка', val: showGrid, set: setShowGrid },
            { label: 'Розміри', val: showDimensions, set: setShowDimensions },
            { label: 'Фундаменти', val: showFoundations, set: setShowFoundations },
          ].map(({ label, val, set }) => (
            <label key={label} className="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" checked={val} onChange={e => set(e.target.checked)}
                className="w-4 h-4 accent-green-600" />
              <span className="text-sm text-gray-700">{label}</span>
            </label>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 overflow-x-auto pb-10">
          <div className="min-w-[900px]">
            <svg
              viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
              className="w-full h-auto overflow-visible"
            >
              <defs>
                {/* Grid */}
                <pattern id="grid1m" width={S} height={S} patternUnits="userSpaceOnUse">
                  <path d={`M ${S} 0 L 0 0 0 ${S}`} fill="none" stroke="#e2e8f0" strokeWidth="0.6" />
                </pattern>
                <pattern id="grid5m" width={5 * S} height={5 * S} patternUnits="userSpaceOnUse">
                  <path d={`M ${5 * S} 0 L 0 0 0 ${5 * S}`} fill="none" stroke="#cbd5e1" strokeWidth="1" />
                </pattern>
                {/* Arrow markers */}
                <marker id="arrowS" viewBox="0 0 10 10" refX="5" refY="5"
                  markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 0 5 L 10 0 L 10 10 z" fill="#374151" />
                </marker>
                <marker id="arrowE" viewBox="0 0 10 10" refX="5" refY="5"
                  markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#374151" />
                </marker>
              </defs>

              {/* ── Background grid ── */}
              {showGrid && (
                <g>
                  <rect x={0} y={0} width={TOTAL_W * S} height={TOTAL_H * S} fill="url(#grid1m)" />
                  <rect x={0} y={0} width={TOTAL_W * S} height={TOTAL_H * S} fill="url(#grid5m)" />
                </g>
              )}

              {/* ── Western alignment line (x = 0) ── */}
              <line x1={0} y1={-60} x2={0} y2={(TOTAL_H + 0.5) * S}
                stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="12,5" />
              <text x={-8} y={TOTAL_H * S / 2} fill="#64748b" fontSize="11"
                textAnchor="middle" dominantBaseline="middle"
                transform={`rotate(-90,-8,${TOTAL_H * S / 2})`}>
                Захід (W) — спільна лінія Т1 та Т3
              </text>

              {/* ── Direction arrows W→E at top ── */}
              <g transform={`translate(0,${-55})`}>
                <line x1={0} y1={0} x2={TOTAL_W * S} y2={0}
                  stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="6,4" markerEnd="url(#arrowE)" />
                <text x={0} y={-8} fill="#3b82f6" fontSize="11">W</text>
                <text x={TOTAL_W * S - 2} y={-8} fill="#3b82f6" fontSize="11" textAnchor="end">E</text>
              </g>

              {/* ════════════ ТЕПЛИЦЯ №1 ════════════ */}
              <g id="t1">
                {showFoundations && (
                  <rect
                    x={(t1X - GH.t1.fnd) * S}
                    y={(t1Y - GH.t1.fnd) * S}
                    width={(GH.t1.length + 2 * GH.t1.fnd) * S}
                    height={(GH.t1.depth + 2 * GH.t1.fnd) * S}
                    fill="rgba(180,160,120,0.15)"
                    stroke={GH.t1.color.fndStroke}
                    strokeWidth="2"
                    strokeDasharray="8,4"
                  />
                )}
                <rect
                  x={t1X * S} y={t1Y * S}
                  width={GH.t1.length * S} height={GH.t1.depth * S}
                  fill={GH.t1.color.fill}
                  stroke={GH.t1.color.stroke}
                  strokeWidth="3.5"
                />
                {/* Label */}
                <text x={(t1X + GH.t1.length / 2) * S} y={(t1Y + GH.t1.depth / 2 - 0.25) * S}
                  fill={GH.t1.color.text} fontSize="16" textAnchor="middle" dominantBaseline="middle">
                  {GH.t1.name}
                </text>
                <text x={(t1X + GH.t1.length / 2) * S} y={(t1Y + GH.t1.depth / 2 + 0.35) * S}
                  fill={GH.t1.color.text} fontSize="12" textAnchor="middle" dominantBaseline="middle">
                  {GH.t1.sub} &nbsp;·&nbsp; {GH.t1.length}м × {GH.t1.depth}м
                </text>
              </g>

              {/* ── Gap indicator T1→T2 ── */}
              {showDimensions && (
                <g>
                  <VDim
                    x={-1.5 * S}
                    y1={(t1Y + GH.t1.depth) * S}
                    y2={t2Y * S}
                    label={`${GAP12} м`}
                    color="#6366f1"
                    side="left"
                  />
                  <text x={-2.5 * S} y={((t1Y + GH.t1.depth + t2Y) / 2) * S}
                    fill="#4f46e5" fontSize="10" textAnchor="middle" dominantBaseline="middle"
                    transform={`rotate(-90,${-2.5 * S},${((t1Y + GH.t1.depth + t2Y) / 2) * S})`}>
                    відступ
                  </text>
                </g>
              )}

              {/* ════════════ ТЕПЛИЦЯ №2 ════════════ */}
              <g id="t2">
                {showFoundations && (
                  <rect
                    x={(t2X - GH.t2.fnd) * S}
                    y={(t2Y - GH.t2.fnd) * S}
                    width={(GH.t2.length + 2 * GH.t2.fnd) * S}
                    height={(GH.t2.depth + 2 * GH.t2.fnd) * S}
                    fill="rgba(59,130,246,0.08)"
                    stroke={GH.t2.color.fndStroke}
                    strokeWidth="2"
                    strokeDasharray="8,4"
                  />
                )}
                <rect
                  x={t2X * S} y={t2Y * S}
                  width={GH.t2.length * S} height={GH.t2.depth * S}
                  fill={GH.t2.color.fill}
                  stroke={GH.t2.color.stroke}
                  strokeWidth="3.5"
                />
                {/* T2 centre axis line (N→S) */}
                <line
                  x1={(t2X + GH.t2.length / 2) * S} y1={t2Y * S}
                  x2={(t2X + GH.t2.length / 2) * S} y2={(t2Y + GH.t2.depth) * S}
                  stroke={GH.t2.color.stroke} strokeWidth="1.2" strokeDasharray="5,3"
                />
                {/* Label */}
                <text x={(t2X + GH.t2.length / 2) * S} y={(t2Y + GH.t2.depth / 2 - 0.22) * S}
                  fill={GH.t2.color.text} fontSize="14" textAnchor="middle" dominantBaseline="middle">
                  {GH.t2.name}
                </text>
                <text x={(t2X + GH.t2.length / 2) * S} y={(t2Y + GH.t2.depth / 2 + 0.35) * S}
                  fill={GH.t2.color.text} fontSize="11" textAnchor="middle" dominantBaseline="middle">
                  {GH.t2.sub} &nbsp;·&nbsp; {GH.t2.length}м × {GH.t2.depth}м
                </text>
              </g>

              {/* ── T2 offset indicator (5 m from western line) ── */}
              {showDimensions && (
                <g>
                  <HDim
                    x1={0} x2={t2X * S}
                    y={(t2Y - 0.55) * S}
                    label={`${t2X} м`}
                    color="#8b5cf6"
                  />
                  <text x={(t2X / 2) * S} y={(t2Y - 1.0) * S}
                    fill="#7c3aed" fontSize="10" textAnchor="middle">зміщення T2</text>
                </g>
              )}

              {/* ── Centre-alignment tie between T2 and T3 ── */}
              {/* vertical dashed line at the shared centreline x = 10 m */}
              <line
                x1={(t2X + GH.t2.length / 2) * S} y1={(t2Y - 0.2) * S}
                x2={(t2X + GH.t2.length / 2) * S} y2={(t3Y + GH.t3.depth + 0.3) * S}
                stroke="#10b981" strokeWidth="1.2" strokeDasharray="6,4"
                opacity="0.6"
              />
              <text
                x={(t2X + GH.t2.length / 2) * S + 6}
                y={(t3Y + GH.t3.depth + 0.15) * S}
                fill="#059669" fontSize="10">
                Спільна вісь (T2 ≡ T3)
              </text>

              {/* ════════════ ТЕПЛИЦЯ №3 ════════════ */}
              <g id="t3">
                {showFoundations && (
                  <rect
                    x={(t3X - GH.t3.fnd) * S}
                    y={(t3Y - GH.t3.fnd) * S}
                    width={(GH.t3.length + 2 * GH.t3.fnd) * S}
                    height={(GH.t3.depth + 2 * GH.t3.fnd) * S}
                    fill="rgba(34,197,94,0.08)"
                    stroke={GH.t3.color.fndStroke}
                    strokeWidth="2"
                    strokeDasharray="8,4"
                  />
                )}
                <rect
                  x={t3X * S} y={t3Y * S}
                  width={GH.t3.length * S} height={GH.t3.depth * S}
                  fill={GH.t3.color.fill}
                  stroke={GH.t3.color.stroke}
                  strokeWidth="3.5"
                />
                {/* T3 centre axis */}
                <line
                  x1={(t3X + GH.t3.length / 2) * S} y1={t3Y * S}
                  x2={(t3X + GH.t3.length / 2) * S} y2={(t3Y + GH.t3.depth) * S}
                  stroke={GH.t3.color.stroke} strokeWidth="1.2" strokeDasharray="5,3"
                />
                {/* Label */}
                <text x={(t3X + GH.t3.length / 2) * S} y={(t3Y + GH.t3.depth / 2 - 0.35) * S}
                  fill={GH.t3.color.text} fontSize="18" textAnchor="middle" dominantBaseline="middle">
                  {GH.t3.name}
                </text>
                <text x={(t3X + GH.t3.length / 2) * S} y={(t3Y + GH.t3.depth / 2 + 0.35) * S}
                  fill={GH.t3.color.text} fontSize="13" textAnchor="middle" dominantBaseline="middle">
                  {GH.t3.sub} &nbsp;·&nbsp; {GH.t3.length}м × {GH.t3.depth}м
                </text>
              </g>

              {/* ── Dimension lines ── */}
              {showDimensions && (
                <g>
                  {/* T1 — length W→E */}
                  <HDim x1={t1X * S} x2={(t1X + GH.t1.length) * S}
                    y={(t1Y - 0.6) * S} label={`${GH.t1.length} м`} />
                  {/* T1 — depth N→S */}
                  <VDim x={(t1X - 0.6) * S} y1={t1Y * S} y2={(t1Y + GH.t1.depth) * S}
                    label={`${GH.t1.depth} м`} side="left" />

                  {/* T2 — length W→E */}
                  <HDim x1={t2X * S} x2={(t2X + GH.t2.length) * S}
                    y={(t2Y + GH.t2.depth + 0.55) * S} label={`${GH.t2.length} м`} />
                  {/* T2 — depth N→S (right side) */}
                  <VDim x={(t2X + GH.t2.length + 0.6) * S} y1={t2Y * S} y2={(t2Y + GH.t2.depth) * S}
                    label={`${GH.t2.depth} м`} side="right" />

                  {/* T3 — length W→E */}
                  <HDim x1={t3X * S} x2={(t3X + GH.t3.length) * S}
                    y={(t3Y + GH.t3.depth + 0.6) * S} label={`${GH.t3.length} м`} />
                  {/* T3 — depth N→S */}
                  <VDim x={(t3X - 0.6) * S} y1={t3Y * S} y2={(t3Y + GH.t3.depth) * S}
                    label={`${GH.t3.depth} м`} side="left" />
                </g>
              )}

              {/* ── North labels on the sides ── */}
              <text x={TOTAL_W * S + 15} y={0} fill="#64748b" fontSize="11" dominantBaseline="middle">N</text>
              <text x={TOTAL_W * S + 15} y={TOTAL_H * S} fill="#64748b" fontSize="11" dominantBaseline="middle">S</text>

              {/* ── Compass Rose ── */}
              <g transform={`translate(${CX},${CY})`}>
                <circle cx={0} cy={0} r={32} fill="white" stroke="#cbd5e1" strokeWidth="1.5" />
                {/* N */}
                <path d="M 0 -28 L -7 -8 L 0 -13 L 7 -8 Z" fill="#ef4444" />
                <path d="M 0 -13 L -7 -8 L 0 2 L 7 -8 Z" fill="#94a3b8" />
                {/* S */}
                <path d="M 0 28 L -5 14 L 0 18 L 5 14 Z" fill="#94a3b8" />
                {/* W */}
                <path d="M -28 0 L -14 -5 L -18 0 L -14 5 Z" fill="#94a3b8" />
                {/* E */}
                <path d="M 28 0 L 14 -5 L 18 0 L 14 5 Z" fill="#94a3b8" />
                {/* Labels */}
                <text x={0} y={-36} fill="#ef4444" fontSize="12" textAnchor="middle">N</text>
                <text x={0} y={46} fill="#64748b" fontSize="12" textAnchor="middle">S</text>
                <text x={-42} y={4} fill="#64748b" fontSize="12" textAnchor="middle">W</text>
                <text x={42} y={4} fill="#64748b" fontSize="12" textAnchor="middle">E</text>
              </g>

              {/* ── Scale bar ── */}
              <g transform={`translate(${CX - S},${CY + 55})`}>
                <rect x={0} y={0} width={S * 2} height={7} fill="#374151" />
                <rect x={0} y={0} width={S} height={7} fill="white" stroke="#374151" strokeWidth="1" />
                <text x={0} y={-4} fill="#374151" fontSize="10" textAnchor="start">0</text>
                <text x={S} y={-4} fill="#374151" fontSize="10" textAnchor="middle">1 м</text>
                <text x={S * 2} y={-4} fill="#374151" fontSize="10" textAnchor="end">2 м</text>
                <text x={S} y={18} fill="#374151" fontSize="10" textAnchor="middle">Масштаб 1:50</text>
              </g>
            </svg>
          </div>
        </div>

        {/* ── Legend + Specs ── */}
        <div className="mt-5 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="text-gray-800 mb-4" style={{ fontWeight: 600 }}>Легенда та специфікації</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Greenhouses */}
            <div>
              <h4 className="text-gray-700 text-sm mb-3" style={{ fontWeight: 600 }}>Теплиці</h4>
              <div className="space-y-2 text-sm">
                {[
                  { bg: 'bg-red-100', border: 'border-red-500', label: 'Т1 — Стара (11×4 м)', area: 44 },
                  { bg: 'bg-amber-100', border: 'border-amber-500', label: 'Т2 — Плівкова дуга (10×3 м)', area: 30 },
                  { bg: 'bg-green-100', border: 'border-green-600', label: 'Т3 — Основна (20×6 м)', area: 120 },
                ].map(({ bg, border, label, area }) => (
                  <div key={label} className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded ${bg} border-2 ${border} shrink-0`} />
                    <span className="text-gray-700">{label} — <strong>{area} м²</strong></span>
                  </div>
                ))}
              </div>
            </div>

            {/* Foundations */}
            <div>
              <h4 className="text-gray-700 text-sm mb-3" style={{ fontWeight: 600 }}>Фундаменти</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p>• Т1: конур в межах стін (250 мм)</p>
                <p>• Т2: зовнішній контур +30 мм (ЕППС)</p>
                <p>• Т3: зовнішній контур +60 мм (ЕППС + штукатурка)</p>
              </div>
            </div>

            {/* Orientation */}
            <div>
              <h4 className="text-gray-700 text-sm mb-3" style={{ fontWeight: 600 }}>Розміщення</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p>• Довга вісь теплиць: W → E</p>
                <p>• Послідовність (N→S): Т1, Т2, Т3</p>
                <p>• Відступ Т1–Т2: 2,5 м</p>
                <p>• Т2 і Т3: вирівняні по центру, примикають</p>
                <p>• Зміщення T2 від зах. лінії: +5 м</p>
              </div>
            </div>
          </div>

          {/* Totals */}
          <div className="mt-5 pt-4 border-t border-gray-100">
            <h4 className="text-gray-800 text-sm mb-3" style={{ fontWeight: 600 }}>Загальна площа комплексу</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Теплиця №1', val: 44, bg: 'bg-red-50', txt: 'text-red-800' },
                { label: 'Теплиця №2', val: 30, bg: 'bg-amber-50', txt: 'text-amber-800' },
                { label: 'Теплиця №3', val: 120, bg: 'bg-green-50', txt: 'text-green-800' },
                { label: 'ВСЬОГО', val: 194, bg: 'bg-slate-100', txt: 'text-slate-900' },
              ].map(({ label, val, bg, txt }) => (
                <div key={label} className={`${bg} rounded-lg p-3`}>
                  <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                  <p className={`text-xl ${txt}`} style={{ fontWeight: 700 }}>{val} м²</p>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500 space-y-1">
            <p>• Довга вісь всіх теплиць спрямована зі Сходу на Захід (W→E).</p>
            <p>• Теплиці №2 та №3 вирівняні по спільній центральній осі (x = 10 м від зах. лінії). Т2 зміщена +5 м від зах. лінії, Т3 — з нуля.</p>
            <p>• Т1 та Т3 вирівняні по Западній лінії (x = 0). Т2 примикає до Т3 безпосередньо.</p>
            <p>• ЕППС — екструдований пінополістирол (теплоізоляція).</p>
          </div>
        </div>

      </div>
    </div>
  );
}
