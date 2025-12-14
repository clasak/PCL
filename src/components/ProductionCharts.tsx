import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';
import { BarChart3, Camera, Bot, TrendingUp } from 'lucide-react';
import type { ProductionDataPoint, ZoneData } from '../types/dashboard';
import { clsx } from 'clsx';

interface ProductionChartsProps {
  data: ProductionDataPoint[];
  zones: ZoneData[];
}

type MetricType = 'piles' | 'trackers' | 'modules';

const metricConfig: Record<MetricType, { label: string; color: string; unit: string }> = {
  piles: { label: 'Piles Driven', color: '#003366', unit: 'piles' },
  trackers: { label: 'Trackers Installed', color: '#0066cc', unit: 'trackers' },
  modules: { label: 'Modules Mounted', color: '#FFCC00', unit: 'modules' },
};

export function ProductionCharts({ data, zones }: ProductionChartsProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricType>('modules');

  // Calculate totals
  const totals = zones.reduce(
    (acc, zone) => ({
      pilesInstalled: acc.pilesInstalled + zone.pilesInstalled,
      pilesPlanned: acc.pilesPlanned + zone.pilesPlanned,
      trackersInstalled: acc.trackersInstalled + zone.trackersInstalled,
      trackersPlanned: acc.trackersPlanned + zone.trackersPlanned,
      modulesInstalled: acc.modulesInstalled + zone.modulesInstalled,
      modulesPlanned: acc.modulesPlanned + zone.modulesPlanned,
    }),
    {
      pilesInstalled: 0,
      pilesPlanned: 0,
      trackersInstalled: 0,
      trackersPlanned: 0,
      modulesInstalled: 0,
      modulesPlanned: 0,
    }
  );

  // Calculate weekly totals
  const weeklyTotals = data.reduce(
    (acc, day) => ({
      pilesActual: acc.pilesActual + day.pilesActual,
      pilesTarget: acc.pilesTarget + day.pilesTarget,
      trackersActual: acc.trackersActual + day.trackersActual,
      trackersTarget: acc.trackersTarget + day.trackersTarget,
      modulesActual: acc.modulesActual + day.modulesActual,
      modulesTarget: acc.modulesTarget + day.modulesTarget,
    }),
    {
      pilesActual: 0,
      pilesTarget: 0,
      trackersActual: 0,
      trackersTarget: 0,
      modulesActual: 0,
      modulesTarget: 0,
    }
  );

  // Transform data for selected metric
  const chartData = data.map((d) => ({
    date: d.date,
    actual: d[`${selectedMetric}Actual` as keyof ProductionDataPoint] as number,
    target: d[`${selectedMetric}Target` as keyof ProductionDataPoint] as number,
  }));

  const config = metricConfig[selectedMetric];

  return (
    <div className="dashboard-card h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-pcl-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-pcl-blue-500" />
            <h3 className="font-semibold text-pcl-gray-800">Production Tracking</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-xs text-pcl-gray-500 bg-pcl-gray-100 px-2 py-1 rounded">
              <Camera className="w-3 h-3" />
              <span>Drone</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-pcl-gray-500 bg-pcl-gray-100 px-2 py-1 rounded">
              <Bot className="w-3 h-3" />
              <span>AI Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Selector & Stats */}
      <div className="px-4 py-3 border-b border-pcl-gray-100">
        <div className="flex items-center gap-4">
          {/* Metric Tabs */}
          <div className="flex gap-1 bg-pcl-gray-100 rounded-lg p-1">
            {(Object.keys(metricConfig) as MetricType[]).map((metric) => (
              <button
                key={metric}
                onClick={() => setSelectedMetric(metric)}
                className={clsx(
                  'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
                  selectedMetric === metric
                    ? 'bg-white text-pcl-blue-500 shadow-sm'
                    : 'text-pcl-gray-600 hover:text-pcl-gray-800'
                )}
              >
                {metricConfig[metric].label.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="flex-1 flex items-center gap-6">
            <StatItem
              label="Project Total"
              value={
                selectedMetric === 'piles'
                  ? totals.pilesInstalled
                  : selectedMetric === 'trackers'
                  ? totals.trackersInstalled
                  : totals.modulesInstalled
              }
              target={
                selectedMetric === 'piles'
                  ? totals.pilesPlanned
                  : selectedMetric === 'trackers'
                  ? totals.trackersPlanned
                  : totals.modulesPlanned
              }
              unit={config.unit}
            />
            <StatItem
              label="This Week"
              value={
                selectedMetric === 'piles'
                  ? weeklyTotals.pilesActual
                  : selectedMetric === 'trackers'
                  ? weeklyTotals.trackersActual
                  : weeklyTotals.modulesActual
              }
              target={
                selectedMetric === 'piles'
                  ? weeklyTotals.pilesTarget
                  : selectedMetric === 'trackers'
                  ? weeklyTotals.trackersTarget
                  : weeklyTotals.modulesTarget
              }
              unit={config.unit}
              showTrend
            />
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
              width={50}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              formatter={(value: number, name: string) => [
                value.toLocaleString(),
                name === 'actual' ? 'Actual' : 'Target',
              ]}
            />
            <Legend
              wrapperStyle={{ paddingTop: '10px' }}
              formatter={(value) => (value === 'actual' ? 'Actual' : 'Target')}
            />
            <ReferenceLine y={0} stroke="#e5e7eb" />
            <Bar
              dataKey="actual"
              fill={config.color}
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
            <Bar
              dataKey="target"
              fill="#e5e7eb"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function StatItem({
  label,
  value,
  target,
  unit,
  showTrend = false,
}: {
  label: string;
  value: number;
  target: number;
  unit: string;
  showTrend?: boolean;
}) {
  const percent = ((value / target) * 100).toFixed(0);
  const isAhead = value >= target;

  return (
    <div>
      <div className="text-xs text-pcl-gray-500 mb-0.5">{label}</div>
      <div className="flex items-baseline gap-2">
        <span className="text-xl font-bold text-pcl-blue-500">
          {value.toLocaleString()}
        </span>
        <span className="text-sm text-pcl-gray-500">
          / {target.toLocaleString()} {unit}
        </span>
        {showTrend && (
          <span
            className={clsx(
              'flex items-center gap-0.5 text-xs font-medium',
              isAhead ? 'text-status-green' : 'text-status-amber'
            )}
          >
            <TrendingUp className="w-3 h-3" />
            {percent}%
          </span>
        )}
      </div>
    </div>
  );
}
