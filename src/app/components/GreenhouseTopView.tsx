import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { WallCrossSection } from './WallCrossSection';

export function GreenhouseTopView() {
  const [showGrid, setShowGrid] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);

  // Scale: 1m = 60px (doubled from 30px)
  const scale = 60;
  const length = 20; // meters
  const width = 6; // meters

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Теплиця - Вид Зверху</h1>
          <p className="text-gray-600">20м (Довжина) × 6м (Ширина)</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="w-4 h-4 rounded"
            />
            <span className="text-sm text-gray-700">Показати сітку</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showDimensions}
              onChange={(e) => setShowDimensions(e.target.checked)}
              className="w-4 h-4 rounded"
            />
            <span className="text-sm text-gray-700">Показати розміри</span>
          </label>
        </div>

        {/* Greenhouse Container */}
        <div className="bg-white rounded-lg shadow-xl p-8 overflow-auto">
          <svg
            viewBox={`-80 -80 ${length * scale + 160} ${width * scale + 160}`}
            className="w-full"
            style={{ maxHeight: '1000px' }}
          >
            <defs>
              {/* Grid Pattern */}
              <pattern id="grid" width={scale} height={scale} patternUnits="userSpaceOnUse">
                <path
                  d={`M ${scale} 0 L 0 0 0 ${scale}`}
                  fill="none"
                  stroke="#e0e0e0"
                  strokeWidth="0.5"
                />
              </pattern>

              {/* Plant Pattern */}
              <pattern id="plants" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="3" fill="#4ade80" opacity="0.6" />
              </pattern>

              {/* Water Pattern */}
              <pattern id="water" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M0,10 Q5,5 10,10 T20,10" stroke="#06b6d4" fill="none" strokeWidth="1" />
                <path d="M0,15 Q5,10 10,15 T20,15" stroke="#06b6d4" fill="none" strokeWidth="1" opacity="0.5" />
              </pattern>
            </defs>

            {/* Grid Background */}
            {showGrid && (
              <rect
                x="0"
                y="0"
                width={length * scale}
                height={width * scale}
                fill="url(#grid)"
              />
            )}

            {/* Greenhouse Outer Frame */}
            <rect
              x="0"
              y="0"
              width={length * scale}
              height={width * scale}
              fill="rgba(134, 239, 172, 0.1)"
              stroke="#22c55e"
              strokeWidth="4"
              rx="4"
            />

            {/* Entrance/Door at the center of left side */}
            <rect
              x="-4"
              y={(width * scale - 80) / 2}
              width="8"
              height="80"
              fill="#3b82f6"
            />
            <text
              x="20"
              y={(width * scale) / 2}
              fill="#3b82f6"
              fontSize="14"
              fontWeight="bold"
            >
              Двері
            </text>

            {/* Тамбур (2m x 6m) - Right side */}
            <rect
              x={scale * 18}
              y={0}
              width={scale * 2}
              height={width * scale}
              fill="rgba(251, 191, 36, 0.15)"
              stroke="#f59e0b"
              strokeWidth="3"
              strokeDasharray="8,4"
            />
            <text
              x={scale * 19}
              y={scale * 0.3}
              fill="#d97706"
              fontSize="16"
              fontWeight="bold"
              textAnchor="middle"
            >
              Тамбур
            </text>
            <text
              x={scale * 19}
              y={scale * 0.6}
              fill="#d97706"
              fontSize="12"
              textAnchor="middle"
            >
              (2м × 6м)
            </text>

            {/* Тепловий насос (ТН) в тамбурі - 1m x 0.8m */}
            <rect
              x={scale * 18.3}
              y={scale * 2.5}
              width={scale * 1}
              height={scale * 0.8}
              fill="#ef4444"
              stroke="#dc2626"
              strokeWidth="2"
              rx="3"
            />
            <text
              x={scale * 18.8}
              y={scale * 2.75}
              fill="white"
              fontSize="12"
              fontWeight="bold"
              textAnchor="middle"
            >
              ТН
            </text>
            <text
              x={scale * 18.8}
              y={scale * 3.1}
              fill="white"
              fontSize="9"
              textAnchor="middle"
            >
              1м×0.8м
            </text>

            {/* Пічка біля стіни - 1.2m x 1m */}
            <rect
              x={scale * 14}
              y={scale * 0.2}
              width={scale * 1.2}
              height={scale * 1}
              fill="#92400e"
              stroke="#78350f"
              strokeWidth="2"
              rx="2"
            />
            <text
              x={scale * 14.6}
              y={scale * 0.75}
              fill="#fef3c7"
              fontSize="13"
              fontWeight="bold"
              textAnchor="middle"
            >
              Пічка
            </text>

            {/* Труба від пічки через теплицю */}
            <line
              x1={scale * 14.6}
              y1={scale * 0.2}
              x2={scale * 14.6}
              y2={scale * -0.5}
              stroke="#78350f"
              strokeWidth="8"
            />
            <ellipse
              cx={scale * 14.6}
              cy={scale * 0.2}
              rx="8"
              ry="5"
              fill="#92400e"
              stroke="#78350f"
              strokeWidth="1"
            />
            <text
              x={scale * 14.6}
              y={scale * -0.6}
              fill="#78350f"
              fontSize="10"
              textAnchor="middle"
            >
              ↑ Труба димоходу
            </text>

            {/* Басейни (4 басейни по 5м² кожен) */}
            {/* Басейн 1: 2m x 2.5m */}
            <rect
              x={scale * 13.5}
              y={scale * 3.3}
              width={scale * 2}
              height={scale * 2.5}
              fill="url(#water)"
              stroke="#0891b2"
              strokeWidth="3"
            />
            <rect
              x={scale * 13.5}
              y={scale * 3.3}
              width={scale * 2}
              height={scale * 2.5}
              fill="rgba(6, 182, 212, 0.3)"
              stroke="#0891b2"
              strokeWidth="3"
            />
            <text
              x={scale * 14.5}
              y={scale * 4.6}
              fill="#0e7490"
              fontSize="13"
              fontWeight="bold"
              textAnchor="middle"
            >
              Басейн 1
            </text>
            <text
              x={scale * 14.5}
              y={scale * 4.9}
              fill="#0e7490"
              fontSize="10"
              textAnchor="middle"
            >
              5м²
            </text>

            {/* Басейн 2: 2m x 2.5m */}
            <rect
              x={scale * 15.7}
              y={scale * 3.3}
              width={scale * 2}
              height={scale * 2.5}
              fill="url(#water)"
              stroke="#0891b2"
              strokeWidth="3"
            />
            <rect
              x={scale * 15.7}
              y={scale * 3.3}
              width={scale * 2}
              height={scale * 2.5}
              fill="rgba(6, 182, 212, 0.3)"
              stroke="#0891b2"
              strokeWidth="3"
            />
            <text
              x={scale * 16.7}
              y={scale * 4.6}
              fill="#0e7490"
              fontSize="13"
              fontWeight="bold"
              textAnchor="middle"
            >
              Басейн 2
            </text>
            <text
              x={scale * 16.7}
              y={scale * 4.9}
              fill="#0e7490"
              fontSize="10"
              textAnchor="middle"
            >
              5м²
            </text>

            {/* Басейн 3: 2m x 2.5m */}
            <rect
              x={scale * 13.5}
              y={scale * 0.5}
              width={scale * 2}
              height={scale * 2.5}
              fill="url(#water)"
              stroke="#0891b2"
              strokeWidth="3"
            />
            <rect
              x={scale * 13.5}
              y={scale * 0.5}
              width={scale * 2}
              height={scale * 2.5}
              fill="rgba(6, 182, 212, 0.3)"
              stroke="#0891b2"
              strokeWidth="3"
            />
            <text
              x={scale * 14.5}
              y={scale * 1.8}
              fill="#0e7490"
              fontSize="13"
              fontWeight="bold"
              textAnchor="middle"
            >
              Басейн 3
            </text>
            <text
              x={scale * 14.5}
              y={scale * 2.1}
              fill="#0e7490"
              fontSize="10"
              textAnchor="middle"
            >
              5м²
            </text>

            {/* Басейн 4: 2m x 2.5m */}
            <rect
              x={scale * 15.7}
              y={scale * 0.5}
              width={scale * 2}
              height={scale * 2.5}
              fill="url(#water)"
              stroke="#0891b2"
              strokeWidth="3"
            />
            <rect
              x={scale * 15.7}
              y={scale * 0.5}
              width={scale * 2}
              height={scale * 2.5}
              fill="rgba(6, 182, 212, 0.3)"
              stroke="#0891b2"
              strokeWidth="3"
            />
            <text
              x={scale * 16.7}
              y={scale * 1.8}
              fill="#0e7490"
              fontSize="13"
              fontWeight="bold"
              textAnchor="middle"
            >
              Басейн 4
            </text>
            <text
              x={scale * 16.7}
              y={scale * 2.1}
              fill="#0e7490"
              fontSize="10"
              textAnchor="middle"
            >
              5м²
            </text>

            {/* Система труб */}
            {/* Труба від ТН до пічки */}
            <path
              d={`M ${scale * 18.3} ${scale * 2.9} L ${scale * 15.2} ${scale * 2.9} L ${scale * 15.2} ${scale * 0.7}`}
              stroke="#ef4444"
              strokeWidth="4"
              fill="none"
              strokeDasharray="2,2"
            />
            <text
              x={scale * 16.5}
              y={scale * 2.7}
              fill="#dc2626"
              fontSize="9"
              fontWeight="bold"
            >
              Труба від ТН
            </text>

            {/* Гребінка (розподілювач) */}
            <rect
              x={scale * 12.5}
              y={scale * 2.7}
              width={scale * 0.8}
              height={scale * 0.6}
              fill="#6366f1"
              stroke="#4f46e5"
              strokeWidth="2"
              rx="2"
            />
            <text
              x={scale * 12.9}
              y={scale * 3.05}
              fill="white"
              fontSize="9"
              fontWeight="bold"
              textAnchor="middle"
            >
              Гребінка
            </text>

            {/* Труба від пічки до гребінки */}
            <path
              d={`M ${scale * 14} ${scale * 0.7} L ${scale * 12.9} ${scale * 0.7} L ${scale * 12.9} ${scale * 2.7}`}
              stroke="#ef4444"
              strokeWidth="4"
              fill="none"
              strokeDasharray="2,2"
            />

            {/* Труби від гребінки до басейнів */}
            {/* До басейну 1 */}
            <path
              d={`M ${scale * 12.9} ${scale * 3.3} L ${scale * 12.9} ${scale * 4.55} L ${scale * 13.5} ${scale * 4.55}`}
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
            />

            {/* До басейну 2 */}
            <path
              d={`M ${scale * 12.9} ${scale * 3.3} L ${scale * 12.9} ${scale * 4.55} L ${scale * 12.2} ${scale * 4.55} L ${scale * 12.2} ${scale * 5.3} L ${scale * 15.7} ${scale * 5.3}`}
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
            />

            {/* До басейну 3 */}
            <path
              d={`M ${scale * 12.9} ${scale * 2.7} L ${scale * 12.9} ${scale * 1.75} L ${scale * 13.5} ${scale * 1.75}`}
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
            />

            {/* До басейну 4 */}
            <path
              d={`M ${scale * 12.9} ${scale * 2.7} L ${scale * 12.9} ${scale * 1.75} L ${scale * 12.2} ${scale * 1.75} L ${scale * 12.2} ${scale * 0.8} L ${scale * 15.7} ${scale * 0.8}`}
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
            />

            {/* Грядки що залишилися */}
            {/* Bed 1 */}
            <rect
              x={scale * 0.5}
              y={scale * 0.5}
              width={scale * 5.5}
              height={scale * 2}
              fill="url(#plants)"
              stroke="#16a34a"
              strokeWidth="2"
            />
            <text
              x={scale * 3.25}
              y={scale * 1.5}
              fill="#15803d"
              fontSize="12"
              textAnchor="middle"
              fontWeight="600"
            >
              Грядка 1
            </text>

            {/* Bed 2 */}
            <rect
              x={scale * 6.5}
              y={scale * 0.5}
              width={scale * 5.5}
              height={scale * 2}
              fill="url(#plants)"
              stroke="#16a34a"
              strokeWidth="2"
            />
            <text
              x={scale * 9.25}
              y={scale * 1.5}
              fill="#15803d"
              fontSize="12"
              textAnchor="middle"
              fontWeight="600"
            >
              Грядка 2
            </text>

            {/* Bed 4 */}
            <rect
              x={scale * 6.5}
              y={scale * 3.5}
              width={scale * 5.5}
              height={scale * 2}
              fill="url(#plants)"
              stroke="#16a34a"
              strokeWidth="2"
            />
            <text
              x={scale * 9.25}
              y={scale * 4.5}
              fill="#15803d"
              fontSize="12"
              textAnchor="middle"
              fontWeight="600"
            >
              Грядка 4
            </text>

            {/* Central Pathway */}
            <rect
              x={0}
              y={(width * scale - scale) / 2}
              width={scale * 13}
              height={scale}
              fill="#d1d5db"
              stroke="#9ca3af"
              strokeWidth="1"
            />

            {/* Dimension Lines */}
            {showDimensions && (
              <>
                {/* Length Dimension - Top */}
                <line
                  x1="0"
                  y1="-40"
                  x2={length * scale}
                  y2="-40"
                  stroke="#374151"
                  strokeWidth="2"
                  markerStart="url(#arrowStart)"
                  markerEnd="url(#arrowEnd)"
                />
                <text
                  x={(length * scale) / 2}
                  y="-50"
                  fill="#374151"
                  fontSize="16"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  20 метрів
                </text>

                {/* Width Dimension - Left */}
                <line
                  x1="-40"
                  y1="0"
                  x2="-40"
                  y2={width * scale}
                  stroke="#374151"
                  strokeWidth="2"
                  markerStart="url(#arrowStart)"
                  markerEnd="url(#arrowEnd)"
                />
                <text
                  x="-50"
                  y={(width * scale) / 2}
                  fill="#374151"
                  fontSize="16"
                  fontWeight="bold"
                  textAnchor="middle"
                  transform={`rotate(-90, -50, ${(width * scale) / 2})`}
                >
                  6 метрів
                </text>

                {/* Tambour dimension */}
                <line
                  x1={scale * 18}
                  y1={width * scale + 20}
                  x2={scale * 20}
                  y2={width * scale + 20}
                  stroke="#f59e0b"
                  strokeWidth="2"
                  markerStart="url(#arrowStart)"
                  markerEnd="url(#arrowEnd)"
                />
                <text
                  x={scale * 19}
                  y={width * scale + 38}
                  fill="#f59e0b"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  Тамбур: 2м
                </text>

                {/* Arrow markers */}
                <defs>
                  <marker
                    id="arrowStart"
                    viewBox="0 0 10 10"
                    refX="5"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 5 L 10 0 L 10 10 z" fill="#374151" />
                  </marker>
                  <marker
                    id="arrowEnd"
                    viewBox="0 0 10 10"
                    refX="5"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#374151" />
                  </marker>
                </defs>
              </>
            )}

            {/* Scale Reference */}
            <g transform={`translate(${scale * 0.5}, ${width * scale + 60})`}>
              <rect x="0" y="0" width={scale * 2} height="8" fill="#374151" />
              <text
                x={scale}
                y="25"
                fill="#374151"
                fontSize="12"
                textAnchor="middle"
                fontWeight="600"
              >
                Масштаб: 2 метри
              </text>
            </g>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-6 bg-white rounded-lg shadow-md p-6">
          <h3 className="font-bold text-gray-800 mb-4">Легенда</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-green-200 border-2 border-green-600 rounded"></div>
              <span className="text-sm text-gray-700">Грядки для рослин</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-300 border border-gray-500 rounded"></div>
              <span className="text-sm text-gray-700">Центральна доріжка</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-cyan-400 border-2 border-cyan-700 rounded"></div>
              <span className="text-sm text-gray-700">Басейни (5м² кожен)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-500 rounded"></div>
              <span className="text-sm text-gray-700">Вхід/Двері</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-amber-200 border-2 border-amber-600 rounded"></div>
              <span className="text-sm text-gray-700">Тамбур</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 rounded"></div>
              <span className="text-sm text-gray-700">Тепловий насос</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-amber-800 rounded"></div>
              <span className="text-sm text-gray-700">Пічка</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-indigo-500 rounded"></div>
              <span className="text-sm text-gray-700">Гребінка</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-1 bg-red-500"></div>
              <span className="text-sm text-gray-700">Труби (гаряча вода)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-1 bg-blue-500"></div>
              <span className="text-sm text-gray-700">Труби до басейнів</span>
            </div>
          </div>

          {/* Specifications */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3">Специфікації</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
              <div>• Загальна площа: 120 м²</div>
              <div>• Тамбур: 12 м² (2м × 6м)</div>
              <div>• Тепловий насос: 0.8 м² (1м × 0.8м)</div>
              <div>• Басейни: 4 × 5м² = 20 м²</div>
              <div>• Грядки: 3 грядки</div>
              <div>• Центральна доріжка: 13м довжина</div>
            </div>
          </div>

          {/* Heating System Description */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3">Система опалення та циркуляції</h4>
            <div className="text-sm text-gray-600 space-y-2">
              <p>1. Тепловий насос (ТН) у тамбурі нагріває воду</p>
              <p>2. Гаряча вода йде від ТН через пічку для додаткового нагріву</p>
              <p>3. Від пічки вода надходить до гребінки (розподілювача)</p>
              <p>4. Гребінка паралельно розподіляє воду до 4 басейнів</p>
              <p>5. Басейни акумулюють тепло та підтримують температуру в теплиці</p>
            </div>
          </div>
        </div>

        {/* Wall Construction Calculation */}
        <div className="mt-6 bg-white rounded-lg shadow-md p-6">
          <h3 className="font-bold text-gray-800 mb-4">Розрахунок Огороджувальних Конструкцій Стіни</h3>

          {/* EPPS Note */}
          <div className="mb-4 p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
            <p className="text-sm font-semibold text-blue-900">
              📋 Лист ЕППС 30мм (Екструдований пінополістирол)
            </p>
            <p className="text-xs text-blue-700 mt-1">
              Додатковий утеплювач для покращення теплоізоляції конструкції
            </p>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Перевірка огороджувальних конструкцій на відповідність вимогам ДБН В.2.6-31
          </p>

          <div className="flex justify-center">

          </div>

          {/* Technical Details */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column - Layer Description */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Опис шарів конструкції (№1.1):</h4>
              <div className="text-sm text-gray-600 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="font-semibold min-w-[30px]">①</span>
                  <div>
                    <p className="font-medium">Розчин цементно-піщаний</p>
                    <p className="text-xs text-gray-500">Товщина: 0.010 м (10 мм)</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold min-w-[30px]">②</span>
                  <div>
                    <p className="font-medium">Екструдований пінополістирол</p>
                    <p className="text-xs text-gray-500">ρ=30 кг/м³, товщина: 0.030 м (30 мм)</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold min-w-[30px]">③</span>
                  <div>
                    <p className="font-medium">Екструдований пінополістирол</p>
                    <p className="text-xs text-gray-500">ρ=30 кг/м³, товщина: 0.030 м (30 мм)</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold min-w-[30px]">④</span>
                  <div>
                    <p className="font-medium">Сосна вздовж волокон</p>
                    <p className="text-xs text-gray-500">ρ=500 кг/м³, товщина: 0.150 м (150 мм)</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold min-w-[30px]">⑤</span>
                  <div>
                    <p className="font-medium">Екструдований пінополістирол</p>
                    <p className="text-xs text-gray-500">ρ=30 кг/м³, товщина: 0.050 м (50 мм)</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold min-w-[30px]">⑥</span>
                  <div>
                    <p className="font-medium">Розчин цементно-піщаний</p>
                    <p className="text-xs text-gray-500">Товщина: 0.010 м (10 мм)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Thermal Characteristics */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Теплопровідність λ (Вт/(м·К)):</h4>
              <div className="text-sm text-gray-600 space-y-2">
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span>Розчин цементно-піщаний</span>
                  <span className="font-mono font-semibold">0.93</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                  <span>Екструдований пінополістирол</span>
                  <span className="font-mono font-semibold">0.036</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-amber-50 rounded">
                  <span>Сосна вздовж волокон</span>
                  <span className="font-mono font-semibold">0.35</span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-semibold text-gray-800 mb-3">Умови експлуатації:</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>• Будівлі: одноквартирний будинок</p>
                  <p>• Внутрішня температура: t_int = 18 °C</p>
                  <p>• Зовнішня температура: t_ext = -4.5 °C</p>
                  <p>• Вологісний режим: згідно з п.6.1 ДБН В.2.6-31:2021</p>
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">Висновок:</h4>
            <p className="text-sm text-green-800">
              Загальна товщина конструкції: <strong>280 мм</strong> (10+30+30+150+50+10 мм)
            </p>
            <p className="text-sm text-green-800 mt-1">
              Розрахункові значення відповідають вимогам ДБН В.2.6-31 для забезпечення
              необхідного термічного опору огороджувальної конструкції.
            </p>
          </div>
        </div>

        {/* Detailed Visual Cross Section */}
        <div className="mt-8">
          <WallCrossSection />
        </div>
      </div>
    </div>
  );
}