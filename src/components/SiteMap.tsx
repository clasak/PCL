import { useState } from 'react';
import { MapPin, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import type { ZoneData, StatusLevel } from '../types/dashboard';
import { clsx } from 'clsx';

interface SiteMapProps {
  zones: ZoneData[];
  onZoneSelect?: (zone: ZoneData) => void;
}

const statusColors: Record<StatusLevel, { bg: string; border: string; text: string }> = {
  green: { bg: 'bg-status-green/20', border: 'border-status-green', text: 'text-status-green' },
  amber: { bg: 'bg-status-amber/20', border: 'border-status-amber', text: 'text-status-amber' },
  red: { bg: 'bg-status-red/20', border: 'border-status-red', text: 'text-status-red' },
};

const StatusIcon = ({ status }: { status: StatusLevel }) => {
  if (status === 'green') return <CheckCircle className="w-4 h-4" />;
  if (status === 'amber') return <AlertCircle className="w-4 h-4" />;
  return <XCircle className="w-4 h-4" />;
};

// Zone positions for the hexagonal-ish layout
const zonePositions = [
  { x: 15, y: 10, width: 35, height: 38 },  // Zone A - North
  { x: 52, y: 10, width: 35, height: 38 },  // Zone B - East
  { x: 15, y: 50, width: 35, height: 38 },  // Zone C - Central
  { x: 52, y: 50, width: 35, height: 38 },  // Zone D - West
  { x: 15, y: 90, width: 35, height: 38 },  // Zone E - South
  { x: 52, y: 90, width: 35, height: 38 },  // Zone F - Southeast
];

export function SiteMap({ zones, onZoneSelect }: SiteMapProps) {
  const [selectedZone, setSelectedZone] = useState<ZoneData | null>(null);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  const handleZoneClick = (zone: ZoneData) => {
    setSelectedZone(zone);
    onZoneSelect?.(zone);
  };

  return (
    <div className="dashboard-card h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-pcl-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-pcl-blue-500" />
            <h3 className="font-semibold text-pcl-gray-800">Site Overview</h3>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-status-green" />
              <span className="text-pcl-gray-600">On Track</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-status-amber" />
              <span className="text-pcl-gray-600">At Risk</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-status-red" />
              <span className="text-pcl-gray-600">Behind</span>
            </div>
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 p-4 flex gap-4">
        {/* SVG Site Map */}
        <div className="flex-1 relative bg-pcl-gray-50 rounded-lg overflow-hidden solar-grid-pattern">
          <svg viewBox="0 0 100 140" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Site boundary */}
            <rect
              x="5"
              y="5"
              width="90"
              height="130"
              fill="none"
              stroke="#003366"
              strokeWidth="0.5"
              strokeDasharray="2,2"
              rx="2"
            />

            {/* Access road */}
            <path
              d="M 0 70 L 12 70"
              stroke="#9ca3af"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M 12 70 L 50 70"
              stroke="#9ca3af"
              strokeWidth="2"
              strokeDasharray="4,2"
              fill="none"
            />

            {/* Substation marker */}
            <rect x="2" y="66" width="8" height="8" fill="#003366" rx="1" />
            <text x="6" y="72" textAnchor="middle" fill="white" fontSize="4" fontWeight="bold">SUB</text>

            {/* Zone blocks */}
            {zones.map((zone, index) => {
              const pos = zonePositions[index];
              const isHovered = hoveredZone === zone.id;
              const isSelected = selectedZone?.id === zone.id;
              const colors = statusColors[zone.status];

              return (
                <g
                  key={zone.id}
                  className="cursor-pointer transition-all duration-200"
                  onClick={() => handleZoneClick(zone)}
                  onMouseEnter={() => setHoveredZone(zone.id)}
                  onMouseLeave={() => setHoveredZone(null)}
                >
                  {/* Zone rectangle */}
                  <rect
                    x={pos.x}
                    y={pos.y}
                    width={pos.width}
                    height={pos.height}
                    className={clsx(
                      'transition-all duration-200',
                      zone.status === 'green' && 'fill-status-green/20 stroke-status-green',
                      zone.status === 'amber' && 'fill-status-amber/20 stroke-status-amber',
                      zone.status === 'red' && 'fill-status-red/20 stroke-status-red',
                    )}
                    strokeWidth={isSelected ? 2 : isHovered ? 1.5 : 1}
                    rx="2"
                  />

                  {/* Solar panel grid pattern inside zone */}
                  <g opacity="0.3">
                    {[...Array(4)].map((_, row) => (
                      [...Array(6)].map((_, col) => (
                        <rect
                          key={`${row}-${col}`}
                          x={pos.x + 2 + col * 5.5}
                          y={pos.y + 8 + row * 8}
                          width="4"
                          height="6"
                          fill="#003366"
                          opacity={Math.random() > (1 - zone.completionPercent / 100) ? 0.8 : 0.15}
                          rx="0.5"
                        />
                      ))
                    ))}
                  </g>

                  {/* Zone label */}
                  <text
                    x={pos.x + pos.width / 2}
                    y={pos.y + 5}
                    textAnchor="middle"
                    fill="#003366"
                    fontSize="4"
                    fontWeight="600"
                  >
                    {zone.name.split(' - ')[0]}
                  </text>

                  {/* Completion percentage */}
                  <text
                    x={pos.x + pos.width / 2}
                    y={pos.y + pos.height - 3}
                    textAnchor="middle"
                    className={clsx(
                      zone.status === 'green' && 'fill-status-green',
                      zone.status === 'amber' && 'fill-status-amber',
                      zone.status === 'red' && 'fill-status-red',
                    )}
                    fontSize="5"
                    fontWeight="700"
                  >
                    {zone.completionPercent}%
                  </text>
                </g>
              );
            })}

            {/* North indicator */}
            <g transform="translate(90, 12)">
              <circle cx="0" cy="0" r="5" fill="#003366" opacity="0.1" />
              <text x="0" y="2" textAnchor="middle" fill="#003366" fontSize="5" fontWeight="bold">N</text>
              <path d="M 0 -7 L 0 -10" stroke="#003366" strokeWidth="1" />
              <path d="M 0 -10 L -2 -8 M 0 -10 L 2 -8" stroke="#003366" strokeWidth="0.8" fill="none" />
            </g>
          </svg>
        </div>

        {/* Zone Details Panel */}
        <div className="w-64 flex flex-col">
          {selectedZone ? (
            <div className="flex-1">
              <div className={clsx(
                'p-3 rounded-lg mb-3',
                statusColors[selectedZone.status].bg,
                'border',
                statusColors[selectedZone.status].border,
              )}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-pcl-gray-800">{selectedZone.name}</h4>
                  <div className={statusColors[selectedZone.status].text}>
                    <StatusIcon status={selectedZone.status} />
                  </div>
                </div>
                <div className={clsx(
                  'text-2xl font-bold mb-1',
                  statusColors[selectedZone.status].text
                )}>
                  {selectedZone.completionPercent}% Complete
                </div>
                <div className="text-sm text-pcl-gray-600">
                  {selectedZone.scheduleVariance > 0 ? '+' : ''}{selectedZone.scheduleVariance} days variance
                </div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-3">
                <ProgressItem
                  label="Piles"
                  current={selectedZone.pilesInstalled}
                  target={selectedZone.pilesPlanned}
                />
                <ProgressItem
                  label="Trackers"
                  current={selectedZone.trackersInstalled}
                  target={selectedZone.trackersPlanned}
                />
                <ProgressItem
                  label="Modules"
                  current={selectedZone.modulesInstalled}
                  target={selectedZone.modulesPlanned}
                />
              </div>

              {/* Quality Score */}
              <div className="mt-4 p-3 bg-pcl-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-pcl-gray-600">Quality Score</span>
                  <span className="text-lg font-bold text-pcl-blue-500">{selectedZone.qualityScore}%</span>
                </div>
                {selectedZone.openNCRs > 0 && (
                  <div className="text-xs text-status-amber mt-1">
                    {selectedZone.openNCRs} open NCR{selectedZone.openNCRs > 1 ? 's' : ''}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-pcl-gray-400 text-sm">
              <div className="text-center">
                <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>Select a zone to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProgressItem({ label, current, target }: { label: string; current: number; target: number }) {
  const percent = (current / target) * 100;

  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1">
        <span className="text-pcl-gray-600">{label}</span>
        <span className="font-medium text-pcl-gray-800">
          {current.toLocaleString()} / {target.toLocaleString()}
        </span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-bar-fill progress-bar-fill-blue"
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
    </div>
  );
}
