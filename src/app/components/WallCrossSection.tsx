import React from 'react';

export function WallCrossSection() {
  const scale = 1; // 1 SVG unit = 1 mm

  // Widths for Layers 1,2,4,5 (same structure)
  const pL = 10; // plaster left
  const epps1 = 30; // XPS 1
  const epps2 = 30; // XPS 2
  const pine = 150; // Pine
  const epps3 = 50; // XPS 3
  const pR = 10; // plaster right
  const totalW = pL + epps1 + epps2 + pine + epps3 + pR; // 280

  // Widths for Layer 3 (different - hemp concrete)
  const epps1L3 = 30; // XPS left in Layer 3
  const hempConcrete = 180; // Hemp concrete
  const epps3L3 = 50; // XPS right in Layer 3
  const totalWL3 = pL + epps1L3 + hempConcrete + epps3L3 + pR; // 280

  // Heights
  const pT = 10; // plaster top
  const h1 = 30; // Layer 1
  const h2 = 50; // Layer 2
  const h3 = 1000; // Layer 3
  const h4 = 50; // Layer 4
  const h5 = 30; // Layer 5
  const pB = 10; // plaster bottom
  const totalH = pT + h1 + h2 + h3 + h4 + h5 + pB; // 1180

  const floorH = 200; // floor height
  const floorW = 260; // floor width

  const y1 = pT; // 10
  const y2 = y1 + h1; // 40
  const y3 = y2 + h2; // 90
  const y4 = y3 + h3; // 1090
  const y5 = y4 + h4; // 1140

  const x0 = pL; // 10
  const x1 = x0 + epps1; // 40
  const x2 = x1 + epps2; // 70
  const x3 = x2 + pine; // 220

  // For Layer 3
  const x0L3 = pL; // 10
  const x1L3 = x0L3 + epps1L3; // 40
  const x2L3 = x1L3 + hempConcrete; // 220

  return (
    <div className="w-full bg-white rounded-lg p-6 overflow-x-auto">
      <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
        Розріз Огороджувальної Конструкції (Стіна + Підлога)
      </h3>
      <div className="w-full flex justify-start lg:justify-center gap-8 overflow-x-auto pb-6">
        <svg
          viewBox="-100 -100 800 1600"
          className="flex-shrink-0 w-[600px] h-auto bg-gray-50 border border-gray-100 rounded-lg shadow-inner"
        >
          <defs>
            <marker id="arrowStart" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse">
              <path d="M 8 0 L 0 4 L 8 8 Z" fill="#4b5563" />
            </marker>
            <marker id="arrowEnd" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#4b5563" />
            </marker>

            {/* Patterns */}
            <pattern id="plaster" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#d1d5db" />
              <circle cx="2" cy="2" r="0.5" fill="#9ca3af" />
              <circle cx="7" cy="6" r="0.8" fill="#9ca3af" />
              <circle cx="3" cy="8" r="0.4" fill="#6b7280" />
            </pattern>

            <pattern id="epps" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="20" height="20" fill="#bfdbfe" />
              <path d="M0,10 L20,10 M10,0 L10,20" stroke="#93c5fd" strokeWidth="0.5" strokeDasharray="2,2" />
            </pattern>

            <pattern id="epps-dense" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#93c5fd" />
              <path d="M0,5 L10,5 M5,0 L5,10" stroke="#60a5fa" strokeWidth="0.5" strokeDasharray="1,1" />
            </pattern>

            <pattern id="pine-long" width="20" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
              <rect width="20" height="40" fill="#fcd34d" />
              <path d="M0,10 Q10,15 20,10 M0,25 Q10,20 20,25" stroke="#d97706" fill="none" strokeWidth="1" />
            </pattern>

            {/* End grain for transverse pine */}
            <pattern id="pine-transverse" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="#fcd34d" />
              <circle cx="20" cy="20" r="8" fill="none" stroke="#d97706" strokeWidth="1" />
              <circle cx="20" cy="20" r="14" fill="none" stroke="#d97706" strokeWidth="1" />
              <circle cx="20" cy="20" r="20" fill="none" stroke="#d97706" strokeWidth="1" />
              <path d="M5,5 L10,10 M35,5 L30,10" stroke="#d97706" strokeWidth="1" />
            </pattern>

            <pattern id="coquina" width="30" height="30" patternUnits="userSpaceOnUse">
              <rect width="30" height="30" fill="#fef08a" />
              <path d="M5,5 Q10,0 15,5 T25,5" stroke="#ca8a04" fill="none" strokeWidth="1" strokeDasharray="2,2" />
              <path d="M5,15 Q10,20 15,15 T25,25" stroke="#ca8a04" fill="none" strokeWidth="1" strokeDasharray="2,2" />
              <circle cx="10" cy="25" r="1.5" fill="#ca8a04" />
              <circle cx="25" cy="15" r="1" fill="#ca8a04" />
              <circle cx="5" cy="10" r="1" fill="#ca8a04" />
            </pattern>

            <pattern id="hemp-concrete" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="20" height="20" fill="#86efac" />
              <path d="M0,0 L5,5 M5,0 L10,5 M10,0 L15,5 M15,0 L20,5" stroke="#22c55e" strokeWidth="0.5" />
              <path d="M0,5 L5,10 M5,5 L10,10 M10,5 L15,10 M15,5 L20,10" stroke="#22c55e" strokeWidth="0.5" />
              <path d="M0,10 L5,15 M5,10 L10,15 M10,10 L15,15 M15,10 L20,15" stroke="#22c55e" strokeWidth="0.5" />
              <path d="M0,15 L5,20 M5,15 L10,20 M10,15 L15,20 M15,15 L20,20" stroke="#22c55e" strokeWidth="0.5" />
              <circle cx="3" cy="8" r="0.8" fill="#16a34a" />
              <circle cx="12" cy="16" r="0.6" fill="#16a34a" />
              <circle cx="17" cy="4" r="0.7" fill="#16a34a" />
            </pattern>
          </defs>

          <g transform="translate(100, 50)">
            {/* Plaster Wrap */}
            <rect x="0" y="0" width={totalW} height={totalH} fill="url(#plaster)" stroke="#9ca3af" strokeWidth="1" />

            {/* Inner Layout (starts at 10,10) */}

            {/* Layer 1 */}
            <rect x={x0} y={y1} width={260} height={h1} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Layer 2 */}
            <rect x={x0} y={y2} width={epps1} height={h2} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x1} y={y2} width={epps2} height={h2} fill="url(#epps-dense)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x2} y={y2} width={pine} height={h2} fill="url(#pine-long)" stroke="#d97706" strokeWidth="1" />
            <rect x={x3} y={y2} width={epps3} height={h2} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Layer 3 */}
            <rect x={x0L3} y={y3} width={epps1L3} height={h3} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x1L3} y={y3} width={hempConcrete} height={h3} fill="url(#hemp-concrete)" stroke="#22c55e" strokeWidth="1" />
            <rect x={x2L3} y={y3} width={epps3L3} height={h3} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Layer 4 */}
            <rect x={x0} y={y4} width={epps1} height={h4} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x1} y={y4} width={epps2} height={h4} fill="url(#epps-dense)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x2} y={y4} width={pine} height={h4} fill="url(#pine-long)" stroke="#d97706" strokeWidth="1" />
            <rect x={x3} y={y4} width={epps3} height={h4} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Layer 5 */}
            <rect x={x0} y={y5} width={260} height={h5} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Floor (Coquina) */}
            <rect
              x={pL}
              y={totalH}
              width={floorW}
              height={floorH}
              fill="url(#coquina)"
              stroke="#ca8a04"
              strokeWidth="2"
            />

            {/* Labels and Arrows */}
            {/* Left side total dimension */}
            <line x1="-30" y1="0" x2="-30" y2={totalH} stroke="#4b5563" strokeWidth="2" markerStart="url(#arrowStart)" markerEnd="url(#arrowEnd)" />
            <text x="-40" y={totalH / 2} fill="#4b5563" fontSize="16" textAnchor="middle" transform={`rotate(-90, -40, ${totalH / 2})`}>Стіна: 1180 мм</text>

            {/* Layer dimensions on the left */}
            <g fontSize="14" fill="#374151" textAnchor="end">
              {/* L1 */}
              <line x1="-10" y1={y1} x2="0" y2={y1} stroke="#9ca3af" />
              <line x1="-10" y1={y2} x2="0" y2={y2} stroke="#9ca3af" />
              <text x="-15" y={y1 + h1 / 2 + 5}>30</text>
              {/* L2 */}
              <line x1="-10" y1={y3} x2="0" y2={y3} stroke="#9ca3af" />
              <text x="-15" y={y2 + h2 / 2 + 5}>50</text>
              {/* L3 */}
              <line x1="-10" y1={y4} x2="0" y2={y4} stroke="#9ca3af" />
              <text x="-15" y={y3 + h3 / 2 + 5}>1000</text>
              {/* L4 */}
              <line x1="-10" y1={y5} x2="0" y2={y5} stroke="#9ca3af" />
              <text x="-15" y={y4 + h4 / 2 + 5}>50</text>
              {/* L5 */}
              <line x1="-10" y1={totalH - pB} x2="0" y2={totalH - pB} stroke="#9ca3af" />
              <text x="-15" y={y5 + h5 / 2 + 5}>30</text>
            </g>

            {/* Floor dimension */}
            <line x1="-30" y1={totalH} x2="-30" y2={totalH + floorH} stroke="#4b5563" strokeWidth="2" markerStart="url(#arrowStart)" markerEnd="url(#arrowEnd)" />
            <text x="-40" y={totalH + floorH / 2} fill="#4b5563" fontSize="16" textAnchor="middle" transform={`rotate(-90, -40, ${totalH + floorH / 2})`}>200 мм</text>

            {/* Floor width dimension */}
            <line x1={pL} y1={totalH + floorH + 30} x2={pL + floorW} y2={totalH + floorH + 30} stroke="#4b5563" strokeWidth="2" markerStart="url(#arrowStart)" markerEnd="url(#arrowEnd)" />
            <text x={pL + floorW / 2} y={totalH + floorH + 20} fill="#4b5563" fontSize="16" textAnchor="middle">260 мм</text>

            {/* Top Width Dimensions */}
            <g fontSize="14" fill="#374151" textAnchor="middle">
              {/* Lines going up */}
              <line x1="0" y1="-10" x2="0" y2="0" stroke="#9ca3af" />
              <line x1={x0} y1="-10" x2={x0} y2="0" stroke="#9ca3af" />
              <line x1={x1} y1="-10" x2={x1} y2={y2} stroke="#9ca3af" strokeDasharray="4,4" />
              <line x1={x2} y1="-10" x2={x2} y2={y2} stroke="#9ca3af" strokeDasharray="4,4" />
              <line x1={x3} y1="-10" x2={x3} y2={y2} stroke="#9ca3af" strokeDasharray="4,4" />
              <line x1={totalW - pR} y1="-10" x2={totalW - pR} y2="0" stroke="#9ca3af" />
              <line x1={totalW} y1="-10" x2={totalW} y2="0" stroke="#9ca3af" />

              {/* Text */}
              <text x={x0 / 2} y="-15">10</text>
              <text x={x0 + epps1 / 2} y="-15">30</text>
              <text x={x1 + epps2 / 2} y="-15">30</text>
              <text x={x2 + pine / 2} y="-15">150</text>
              <text x={x3 + epps3 / 2} y="-15">50</text>
              <text x={totalW - pR / 2} y="-15">10</text>
            </g>

            {/* Descriptive Labels on the Right */}
            <g fontSize="16" fill="#1f2937">
              {/* Plaster Top */}
              <line x1={totalW} y1={pT / 2} x2={totalW + 40} y2={pT / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={pT / 2 + 5}>Штукатурка: 10мм</text>

              {/* L1 */}
              <line x1={totalW} y1={y1 + h1 / 2} x2={totalW + 40} y2={y1 + h1 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y1 + h1 / 2 + 5} fontWeight="bold">Шар 1 (30мм)</text>
              <text x={totalW + 45} y={y1 + h1 / 2 + 25} fontSize="14" fill="#4b5563">ЕППС 260мм</text>

              {/* L2 */}
              <line x1={totalW} y1={y2 + h2 / 2} x2={totalW + 40} y2={y2 + h2 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y2 + h2 / 2 - 5} fontWeight="bold">Шар 2 (50мм)</text>
              <text x={totalW + 45} y={y2 + h2 / 2 + 15} fontSize="14" fill="#4b5563">ЕППС 30+30, Сосна поздовж 150, ЕППС 50</text>

              {/* L3 */}
              <line x1={totalW} y1={y3 + h3 / 2} x2={totalW + 40} y2={y3 + h3 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y3 + h3 / 2 - 5} fontWeight="bold">Шар 3 (1000мм)</text>
              <text x={totalW + 45} y={y3 + h3 / 2 + 15} fontSize="14" fill="#4b5563">ЕППС 30, Конопляний бетон 180, ЕППС 50</text>

              {/* L4 */}
              <line x1={totalW} y1={y4 + h4 / 2} x2={totalW + 40} y2={y4 + h4 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y4 + h4 / 2 - 5} fontWeight="bold">Шар 4 (50мм)</text>
              <text x={totalW + 45} y={y4 + h4 / 2 + 15} fontSize="14" fill="#4b5563">ЕППС 30+30, Сосна поздовж 150, ЕППС 50</text>

              {/* L5 */}
              <line x1={totalW} y1={y5 + h5 / 2} x2={totalW + 40} y2={y5 + h5 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y5 + h5 / 2 + 5} fontWeight="bold">Шар 5 (30мм)</text>
              <text x={totalW + 45} y={y5 + h5 / 2 + 25} fontSize="14" fill="#4b5563">ЕППС 260мм</text>

              {/* Floor */}
              <line x1={pL + floorW} y1={totalH + floorH / 2} x2={totalW + 40} y2={totalH + floorH / 2} stroke="#ca8a04" strokeWidth="1" />
              <text x={totalW + 45} y={totalH + floorH / 2 + 5} fontWeight="bold" fill="#a16207">Підлога (200мм)</text>
              <text x={totalW + 45} y={totalH + floorH / 2 + 25} fontSize="14" fill="#a16207">Ракушняк 260мм (ш)</text>
            </g>
          </g>
        </svg>
        <svg
          viewBox="-100 -100 800 1600"
          className="flex-shrink-0 w-[600px] h-auto bg-gray-50 border border-gray-100 rounded-lg shadow-inner"
        >
          <defs>
            <marker id="arrowStart" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse">
              <path d="M 8 0 L 0 4 L 8 8 Z" fill="#4b5563" />
            </marker>
            <marker id="arrowEnd" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 Z" fill="#4b5563" />
            </marker>

            {/* Patterns */}
            <pattern id="plaster" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#d1d5db" />
              <circle cx="2" cy="2" r="0.5" fill="#9ca3af" />
              <circle cx="7" cy="6" r="0.8" fill="#9ca3af" />
              <circle cx="3" cy="8" r="0.4" fill="#6b7280" />
            </pattern>

            <pattern id="epps" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="20" height="20" fill="#bfdbfe" />
              <path d="M0,10 L20,10 M10,0 L10,20" stroke="#93c5fd" strokeWidth="0.5" strokeDasharray="2,2" />
            </pattern>

            <pattern id="epps-dense" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#93c5fd" />
              <path d="M0,5 L10,5 M5,0 L5,10" stroke="#60a5fa" strokeWidth="0.5" strokeDasharray="1,1" />
            </pattern>

            <pattern id="pine-long" width="20" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
              <rect width="20" height="40" fill="#fcd34d" />
              <path d="M0,10 Q10,15 20,10 M0,25 Q10,20 20,25" stroke="#d97706" fill="none" strokeWidth="1" />
            </pattern>

            {/* End grain for transverse pine */}
            <pattern id="pine-transverse" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="#fcd34d" />
              <circle cx="20" cy="20" r="8" fill="none" stroke="#d97706" strokeWidth="1" />
              <circle cx="20" cy="20" r="14" fill="none" stroke="#d97706" strokeWidth="1" />
              <circle cx="20" cy="20" r="20" fill="none" stroke="#d97706" strokeWidth="1" />
              <path d="M5,5 L10,10 M35,5 L30,10" stroke="#d97706" strokeWidth="1" />
            </pattern>

            <pattern id="coquina" width="30" height="30" patternUnits="userSpaceOnUse">
              <rect width="30" height="30" fill="#fef08a" />
              <path d="M5,5 Q10,0 15,5 T25,5" stroke="#ca8a04" fill="none" strokeWidth="1" strokeDasharray="2,2" />
              <path d="M5,15 Q10,20 15,15 T25,25" stroke="#ca8a04" fill="none" strokeWidth="1" strokeDasharray="2,2" />
              <circle cx="10" cy="25" r="1.5" fill="#ca8a04" />
              <circle cx="25" cy="15" r="1" fill="#ca8a04" />
              <circle cx="5" cy="10" r="1" fill="#ca8a04" />
            </pattern>
          </defs>

          <g transform="translate(100, 50)">
            {/* Plaster Wrap */}
            <rect x="0" y="0" width={totalW} height={totalH} fill="url(#plaster)" stroke="#9ca3af" strokeWidth="1" />

            {/* Inner Layout (starts at 10,10) */}

            {/* Layer 1 */}
            <rect x={x0} y={y1} width={260} height={h1} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Layer 2 */}
            <rect x={x0} y={y2} width={epps1} height={h2} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x1} y={y2} width={epps2} height={h2} fill="url(#epps-dense)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x2} y={y2} width={pine} height={h2} fill="url(#pine-long)" stroke="#d97706" strokeWidth="1" />
            <rect x={x3} y={y2} width={epps3} height={h2} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Layer 3 */}
            <rect x={x0} y={y3} width={epps1} height={h3} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x1} y={y3} width={epps2} height={h3} fill="url(#epps-dense)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x2} y={y3} width={pine} height={h3} fill="url(#pine-transverse)" stroke="#d97706" strokeWidth="1" />
            <rect x={x3} y={y3} width={epps3} height={h3} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Layer 4 */}
            <rect x={x0} y={y4} width={epps1} height={h4} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x1} y={y4} width={epps2} height={h4} fill="url(#epps-dense)" stroke="#60a5fa" strokeWidth="1" />
            <rect x={x2} y={y4} width={pine} height={h4} fill="url(#pine-long)" stroke="#d97706" strokeWidth="1" />
            <rect x={x3} y={y4} width={epps3} height={h4} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Layer 5 */}
            <rect x={x0} y={y5} width={260} height={h5} fill="url(#epps)" stroke="#60a5fa" strokeWidth="1" />

            {/* Floor (Coquina) */}
            <rect
              x={pL}
              y={totalH}
              width={floorW}
              height={floorH}
              fill="url(#coquina)"
              stroke="#ca8a04"
              strokeWidth="2"
            />

            {/* Labels and Arrows */}
            {/* Left side total dimension */}
            <line x1="-30" y1="0" x2="-30" y2={totalH} stroke="#4b5563" strokeWidth="2" markerStart="url(#arrowStart)" markerEnd="url(#arrowEnd)" />
            <text x="-40" y={totalH / 2} fill="#4b5563" fontSize="16" textAnchor="middle" transform={`rotate(-90, -40, ${totalH / 2})`}>Стіна: 1180 мм</text>

            {/* Layer dimensions on the left */}
            <g fontSize="14" fill="#374151" textAnchor="end">
              {/* L1 */}
              <line x1="-10" y1={y1} x2="0" y2={y1} stroke="#9ca3af" />
              <line x1="-10" y1={y2} x2="0" y2={y2} stroke="#9ca3af" />
              <text x="-15" y={y1 + h1 / 2 + 5}>30</text>
              {/* L2 */}
              <line x1="-10" y1={y3} x2="0" y2={y3} stroke="#9ca3af" />
              <text x="-15" y={y2 + h2 / 2 + 5}>50</text>
              {/* L3 */}
              <line x1="-10" y1={y4} x2="0" y2={y4} stroke="#9ca3af" />
              <text x="-15" y={y3 + h3 / 2 + 5}>1000</text>
              {/* L4 */}
              <line x1="-10" y1={y5} x2="0" y2={y5} stroke="#9ca3af" />
              <text x="-15" y={y4 + h4 / 2 + 5}>50</text>
              {/* L5 */}
              <line x1="-10" y1={totalH - pB} x2="0" y2={totalH - pB} stroke="#9ca3af" />
              <text x="-15" y={y5 + h5 / 2 + 5}>30</text>
            </g>

            {/* Floor dimension */}
            <line x1="-30" y1={totalH} x2="-30" y2={totalH + floorH} stroke="#4b5563" strokeWidth="2" markerStart="url(#arrowStart)" markerEnd="url(#arrowEnd)" />
            <text x="-40" y={totalH + floorH / 2} fill="#4b5563" fontSize="16" textAnchor="middle" transform={`rotate(-90, -40, ${totalH + floorH / 2})`}>200 мм</text>

            {/* Floor width dimension */}
            <line x1={pL} y1={totalH + floorH + 30} x2={pL + floorW} y2={totalH + floorH + 30} stroke="#4b5563" strokeWidth="2" markerStart="url(#arrowStart)" markerEnd="url(#arrowEnd)" />
            <text x={pL + floorW / 2} y={totalH + floorH + 20} fill="#4b5563" fontSize="16" textAnchor="middle">260 мм</text>

            {/* Top Width Dimensions */}
            <g fontSize="14" fill="#374151" textAnchor="middle">
              {/* Lines going up */}
              <line x1="0" y1="-10" x2="0" y2="0" stroke="#9ca3af" />
              <line x1={x0} y1="-10" x2={x0} y2="0" stroke="#9ca3af" />
              <line x1={x1} y1="-10" x2={x1} y2={y2} stroke="#9ca3af" strokeDasharray="4,4" />
              <line x1={x2} y1="-10" x2={x2} y2={y2} stroke="#9ca3af" strokeDasharray="4,4" />
              <line x1={x3} y1="-10" x2={x3} y2={y2} stroke="#9ca3af" strokeDasharray="4,4" />
              <line x1={totalW - pR} y1="-10" x2={totalW - pR} y2="0" stroke="#9ca3af" />
              <line x1={totalW} y1="-10" x2={totalW} y2="0" stroke="#9ca3af" />

              {/* Text */}
              <text x={x0 / 2} y="-15">10</text>
              <text x={x0 + epps1 / 2} y="-15">30</text>
              <text x={x1 + epps2 / 2} y="-15">30</text>
              <text x={x2 + pine / 2} y="-15">150</text>
              <text x={x3 + epps3 / 2} y="-15">50</text>
              <text x={totalW - pR / 2} y="-15">10</text>
            </g>

            {/* Descriptive Labels on the Right */}
            <g fontSize="16" fill="#1f2937">
              {/* Plaster Top */}
              <line x1={totalW} y1={pT / 2} x2={totalW + 40} y2={pT / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={pT / 2 + 5}>Штукатурка: 10мм</text>

              {/* L1 */}
              <line x1={totalW} y1={y1 + h1 / 2} x2={totalW + 40} y2={y1 + h1 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y1 + h1 / 2 + 5} fontWeight="bold">Шар 1 (30мм)</text>
              <text x={totalW + 45} y={y1 + h1 / 2 + 25} fontSize="14" fill="#4b5563">ЕППС 260мм</text>

              {/* L2 */}
              <line x1={totalW} y1={y2 + h2 / 2} x2={totalW + 40} y2={y2 + h2 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y2 + h2 / 2 - 5} fontWeight="bold">Шар 2 (50мм)</text>
              <text x={totalW + 45} y={y2 + h2 / 2 + 15} fontSize="14" fill="#4b5563">ЕППС 30+30, Сосна поздовж 150, ЕППС 50</text>

              {/* L3 */}
              <line x1={totalW} y1={y3 + h3 / 2} x2={totalW + 40} y2={y3 + h3 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y3 + h3 / 2 - 5} fontWeight="bold">Шар 3 (1000мм)</text>
              <text x={totalW + 45} y={y3 + h3 / 2 + 15} fontSize="14" fill="#4b5563">ЕППС 30+30, Сосна поперек 150, ЕППС 50</text>

              {/* L4 */}
              <line x1={totalW} y1={y4 + h4 / 2} x2={totalW + 40} y2={y4 + h4 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y4 + h4 / 2 - 5} fontWeight="bold">Шар 4 (50мм)</text>
              <text x={totalW + 45} y={y4 + h4 / 2 + 15} fontSize="14" fill="#4b5563">ЕППС 30+30, Сосна поздовж 150, ЕППС 50</text>

              {/* L5 */}
              <line x1={totalW} y1={y5 + h5 / 2} x2={totalW + 40} y2={y5 + h5 / 2} stroke="#9ca3af" strokeWidth="1" />
              <text x={totalW + 45} y={y5 + h5 / 2 + 5} fontWeight="bold">Шар 5 (30мм)</text>
              <text x={totalW + 45} y={y5 + h5 / 2 + 25} fontSize="14" fill="#4b5563">ЕППС 260мм</text>

              {/* Floor */}
              <line x1={pL + floorW} y1={totalH + floorH / 2} x2={totalW + 40} y2={totalH + floorH / 2} stroke="#ca8a04" strokeWidth="1" />
              <text x={totalW + 45} y={totalH + floorH / 2 + 5} fontWeight="bold" fill="#a16207">Підлога (200мм)</text>
              <text x={totalW + 45} y={totalH + floorH / 2 + 25} fontSize="14" fill="#a16207">Ракушняк 260мм (ш)</text>
            </g>
          </g>
        </svg>
      </div>


      {/* Detailed Legend under the drawing */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded border border-gray-300" style={{ background: '#d1d5db' }}></div>
          <div>
            <p className="font-semibold text-gray-800">Цементна штукатурка</p>
            <p className="text-sm text-gray-600">Товщина 10мм по периметру</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded border border-blue-300" style={{ background: '#bfdbfe' }}></div>
          <div>
            <p className="font-semibold text-gray-800">ЕППС (Екструдований пінополістирол)</p>
            <p className="text-sm text-gray-600">Листи 30мм та 50мм</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded border border-amber-500" style={{ background: '#fcd34d' }}></div>
          <div>
            <p className="font-semibold text-gray-800">Сосновий брус (150мм)</p>
            <p className="text-sm text-gray-600">Поперечний і поздовжній переріз</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded border border-green-400" style={{ background: '#86efac' }}></div>
          <div>
            <p className="font-semibold text-gray-800">Конопляний бетон (180мм)</p>
            <p className="text-sm text-gray-600">Екологічний заповнювач (Шар 3)</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded border border-yellow-500" style={{ background: '#fef08a' }}></div>
          <div>
            <p className="font-semibold text-gray-800">Ракушняк</p>
            <p className="text-sm text-gray-600">Блок 260мм (ш) × 200мм (в) для підлоги</p>
          </div>
        </div>
      </div>


    </div>


  );
}