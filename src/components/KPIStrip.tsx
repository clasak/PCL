import {
  Calendar,
  DollarSign,
  Zap,
  Shield,
  ClipboardCheck,
  TrendingUp,
  TrendingDown,
  Minus
} from 'lucide-react';
import type { KPIMetric } from '../types/dashboard';
import { clsx } from 'clsx';

interface KPIStripProps {
  kpis: KPIMetric[];
  overallProgress: number;
}

const iconMap: Record<string, React.ReactNode> = {
  schedule: <Calendar className="w-5 h-5" />,
  cost: <DollarSign className="w-5 h-5" />,
  mw_installed: <Zap className="w-5 h-5" />,
  safety: <Shield className="w-5 h-5" />,
  quality: <ClipboardCheck className="w-5 h-5" />,
};

const labelMap: Record<string, string> = {
  schedule: 'Schedule Variance',
  cost: 'Cost Forecast',
  mw_installed: 'MW Installed',
  safety: 'Total Recordable Rate',
  quality: 'Open NCRs',
};

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'neutral' }) {
  if (trend === 'up') return <TrendingUp className="w-4 h-4" />;
  if (trend === 'down') return <TrendingDown className="w-4 h-4" />;
  return <Minus className="w-4 h-4" />;
}

function KPICard({ kpi }: { kpi: KPIMetric }) {
  const isPositiveTrend =
    (kpi.id === 'safety' && kpi.trend === 'up') ||
    (kpi.id === 'quality' && kpi.trend === 'up') ||
    (kpi.id !== 'safety' && kpi.id !== 'quality' && kpi.trend === 'up');

  const trendColor = kpi.id === 'quality'
    ? (kpi.trend === 'down' ? 'text-status-red' : 'text-status-green')
    : (isPositiveTrend ? 'text-status-green' : 'text-status-red');

  return (
    <div className="kpi-card group">
      {/* Status indicator bar at top */}
      <div className={clsx(
        'h-1 -mx-4 -mt-4 mb-3 rounded-t-lg',
        kpi.status === 'green' && 'bg-status-green',
        kpi.status === 'amber' && 'bg-status-amber',
        kpi.status === 'red' && 'bg-status-red',
      )} />

      <div className="flex items-start justify-between mb-2">
        <div className={clsx(
          'p-2 rounded-lg',
          kpi.status === 'green' && 'bg-status-green/10 text-status-green',
          kpi.status === 'amber' && 'bg-status-amber/10 text-status-amber',
          kpi.status === 'red' && 'bg-status-red/10 text-status-red',
        )}>
          {iconMap[kpi.id]}
        </div>
        <div className={clsx('flex items-center gap-1 text-sm font-medium', trendColor)}>
          <TrendIcon trend={kpi.trend} />
          {kpi.variancePercent !== undefined && (
            <span>{Math.abs(kpi.variancePercent)}%</span>
          )}
        </div>
      </div>

      <div className="kpi-label mb-1">{labelMap[kpi.id] || kpi.label}</div>

      <div className="flex items-baseline gap-1">
        <span className="kpi-value">
          {kpi.id === 'cost' && '$'}
          {typeof kpi.value === 'number' ? kpi.value.toLocaleString() : kpi.value}
        </span>
        {kpi.unit && <span className="text-sm text-pcl-gray-500">{kpi.unit}</span>}
      </div>

      {kpi.target !== undefined && (
        <div className="mt-2 text-xs text-pcl-gray-500">
          Target: {kpi.id === 'cost' && '$'}{kpi.target.toLocaleString()}{kpi.unit && ` ${kpi.unit}`}
        </div>
      )}
    </div>
  );
}

export function KPIStrip({ kpis, overallProgress }: KPIStripProps) {
  return (
    <div className="bg-white border-b border-pcl-gray-200 px-6 py-4">
      <div className="flex items-center gap-6">
        {/* Overall Progress */}
        <div className="flex-shrink-0 w-48">
          <div className="text-xs font-medium text-pcl-gray-500 uppercase tracking-wide mb-2">
            Overall Progress
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-16 h-16">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#003366"
                  strokeWidth="3"
                  strokeDasharray={`${overallProgress}, 100`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-pcl-blue-500">
                  {overallProgress.toFixed(0)}%
                </span>
              </div>
            </div>
            <div className="text-sm text-pcl-gray-600">
              <div className="font-medium">On Track</div>
              <div className="text-pcl-gray-500">4 days ahead</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-16 w-px bg-pcl-gray-200" />

        {/* KPI Cards */}
        <div className="flex-1 grid grid-cols-5 gap-4">
          {kpis.map((kpi) => (
            <KPICard key={kpi.id} kpi={kpi} />
          ))}
        </div>
      </div>
    </div>
  );
}
