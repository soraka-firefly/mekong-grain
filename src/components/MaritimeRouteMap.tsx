import { useState } from 'react';
import { Anchor, Clock, ArrowRight } from 'lucide-react';
import { MARITIME_PORTS, type Language, type MaritimePort } from '../data/mekongData';

interface MaritimeRouteMapProps {
  lang: Language;
  onSelectPortForQuote: (portName: string) => void;
}

export function MaritimeRouteMap({ lang, onSelectPortForQuote }: MaritimeRouteMapProps) {
  const [selectedPort, setSelectedPort] = useState<MaritimePort>(MARITIME_PORTS[0]);

  return (
    <div className="relative rounded-md bg-primary p-gutter-lg text-on-primary overflow-hidden flex flex-col gap-4">
      <svg
        viewBox="0 0 800 300"
        className="w-full h-56 md:h-64"
        role="img"
        aria-label={
          lang === 'vi'
            ? 'Bản đồ mô phỏng các tuyến vận chuyển gạo từ Việt Nam đi toàn cầu'
            : 'Interactive maritime shipping route map from Vietnam to global destination ports'
        }
      >
        {/* Subtle Latitude/Longitude Grid */}
        <g stroke="#274E3D" strokeWidth="1" strokeDasharray="4 4">
          <line x1="0" y1="75" x2="800" y2="75" />
          <line x1="0" y1="150" x2="800" y2="150" />
          <line x1="0" y1="225" x2="800" y2="225" />
          <line x1="200" y1="0" x2="200" y2="300" />
          <line x1="400" y1="0" x2="400" y2="300" />
          <line x1="600" y1="0" x2="600" y2="300" />
        </g>

        {/* Stylized Continents Silhouette */}
        <g fill="#274E3D" opacity="0.85">
          <path d="M70,55 L175,45 L210,95 L165,140 L110,125 L80,85 Z" />
          <path d="M170,165 L225,175 L210,255 L175,265 L155,205 Z" />
          <path d="M365,45 L455,40 L470,85 L410,95 L370,80 Z" />
          <path d="M375,110 L455,110 L475,180 L435,245 L395,215 L365,155 Z" />
          <path d="M475,45 L675,50 L700,120 L620,165 L560,175 L515,140 L475,105 Z" />
          <path d="M625,205 L705,205 L715,255 L645,260 Z" />
        </g>

        {/* Golden Harvest Shipping Routes */}
        {MARITIME_PORTS.map((port) => {
          const isSelected = selectedPort.id === port.id;
          return (
            <g
              key={port.id}
              fill="none"
              stroke="#FFC24F"
              strokeWidth={isSelected ? 3 : 1.6}
              strokeOpacity={isSelected ? 1 : 0.45}
              strokeLinecap="round"
              className="transition-opacity duration-150"
            >
              <path d={port.pathD} strokeDasharray={port.dashed ? '6 4' : undefined} />
              {port.secondaryPathD && (
                <path d={port.secondaryPathD} strokeDasharray={port.dashed ? '6 4' : undefined} />
              )}
            </g>
          );
        })}

        {/* Origin Hub: Mekong Delta / HCMC */}
        <g>
          <circle cx="585" cy="155" r="9" fill="#FFC24F" opacity="0.3" />
          <circle cx="585" cy="155" r="5.5" fill="#FFC24F" stroke="#FFFFFF" strokeWidth="2" />
        </g>

        {/* Interactive Destination Port Nodes */}
        {MARITIME_PORTS.map((port) => {
          const isSelected = selectedPort.id === port.id;
          return (
            <g
              key={port.id}
              onClick={() => setSelectedPort(port)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedPort(port);
                }
              }}
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              aria-label={`${port.name} — ${port.transitDays[lang]}`}
              className="cursor-pointer focus:outline-none"
            >
              {isSelected && (
                <circle
                  cx={port.coords.x}
                  cy={port.coords.y}
                  r="11"
                  fill="#FFC24F"
                  opacity="0.28"
                />
              )}
              <circle
                cx={port.coords.x}
                cy={port.coords.y}
                r={isSelected ? 6 : 4.5}
                fill="#FFC24F"
                stroke={isSelected ? '#FFFFFF' : 'none'}
                strokeWidth={isSelected ? 1.8 : 0}
              />
              {/* Larger invisible hit target for effortless clicking */}
              <circle cx={port.coords.x} cy={port.coords.y} r="18" fill="transparent" />
              <text
                x={port.labelPos.x}
                y={port.labelPos.y}
                fill={isSelected ? '#FFC24F' : '#FFFFFF'}
                fontFamily="Public Sans, sans-serif"
                fontSize="11"
                fontWeight={isSelected ? '700' : '600'}
              >
                {port.name}
              </text>
            </g>
          );
        })}

        <text
          x="598"
          y="168"
          fill="#FFFFFF"
          fontFamily="Public Sans, sans-serif"
          fontSize="11"
          fontWeight="700"
        >
          HCMC / Cần Thơ
        </text>
      </svg>

      {/* Interactive Port Details Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-on-primary/15 pt-3 text-body-sm">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-label text-label-md text-accent">
            <Anchor className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {selectedPort.name} ({selectedPort.region[lang]})
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-on-primary/85 tabular-nums">
            <Clock className="w-3.5 h-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              {lang === 'vi' ? 'Thời gian tàu:' : 'Transit:'} {selectedPort.transitDays[lang]}
            </span>
          </span>
          <span className="text-on-primary/75 hidden sm:inline">
            {selectedPort.originPort[lang]} · {selectedPort.frequency[lang]}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectPortForQuote(selectedPort.name)}
          className="inline-flex items-center gap-1.5 font-label text-label-md text-accent hover:underline cursor-pointer whitespace-nowrap"
        >
          <span>{lang === 'vi' ? `Báo giá tuyến ${selectedPort.name}` : `Quote ${selectedPort.name} lane`}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
