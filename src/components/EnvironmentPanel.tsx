import {
  Thermometer,
  Droplets,
  Wind,
  AlertCircle,
  CheckCircle,
  AlertTriangle,
  Bell,
  Clock,
  HardHat,
} from 'lucide-react';
import type { IoTSensor, Alert, StatusLevel } from '../types/dashboard';
import { clsx } from 'clsx';

interface EnvironmentPanelProps {
  sensors: IoTSensor[];
  alerts: Alert[];
}

const sensorIcons: Record<string, React.ReactNode> = {
  temperature: <Thermometer className="w-4 h-4" />,
  humidity: <Droplets className="w-4 h-4" />,
  wind_speed: <Wind className="w-4 h-4" />,
  concrete_maturity: <HardHat className="w-4 h-4" />,
  dust: <Wind className="w-4 h-4" />,
  noise: <Bell className="w-4 h-4" />,
};

const statusColors: Record<StatusLevel, string> = {
  green: 'text-status-green',
  amber: 'text-status-amber',
  red: 'text-status-red',
};

const alertTypeConfig = {
  critical: { icon: AlertCircle, bg: 'bg-status-red/10', border: 'border-status-red', text: 'text-status-red' },
  warning: { icon: AlertTriangle, bg: 'bg-status-amber/10', border: 'border-status-amber', text: 'text-status-amber' },
  info: { icon: CheckCircle, bg: 'bg-pcl-blue-50', border: 'border-pcl-blue-200', text: 'text-pcl-blue-600' },
};

export function EnvironmentPanel({ sensors, alerts }: EnvironmentPanelProps) {
  const unacknowledgedAlerts = alerts.filter((a) => !a.acknowledged);
  const criticalAlerts = unacknowledgedAlerts.filter((a) => a.type === 'critical');

  return (
    <div className="dashboard-card h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-pcl-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-pcl-blue-500" />
            <h3 className="font-semibold text-pcl-gray-800">Job Site Insights</h3>
          </div>
          {criticalAlerts.length > 0 && (
            <div className="flex items-center gap-1 text-xs font-medium text-status-red bg-status-red/10 px-2 py-1 rounded">
              <AlertCircle className="w-3 h-3" />
              {criticalAlerts.length} Critical
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        {/* Sensor Grid */}
        <div className="px-4 py-3 border-b border-pcl-gray-100">
          <div className="text-xs font-medium text-pcl-gray-500 uppercase tracking-wide mb-2">
            Environment Sensors
          </div>
          <div className="grid grid-cols-3 gap-3">
            {sensors.slice(0, 6).map((sensor) => (
              <SensorCard key={sensor.id} sensor={sensor} />
            ))}
          </div>
        </div>

        {/* Alerts Section */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="px-4 py-2 border-b border-pcl-gray-100 bg-pcl-gray-50">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium text-pcl-gray-500 uppercase tracking-wide">
                Active Alerts
              </div>
              <div className="text-xs text-pcl-gray-500">
                {unacknowledgedAlerts.length} unacknowledged
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-auto scrollbar-thin">
            <div className="divide-y divide-pcl-gray-100">
              {alerts.map((alert) => (
                <AlertRow key={alert.id} alert={alert} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SensorCard({ sensor }: { sensor: IoTSensor }) {
  const isWarning = sensor.status !== 'green';

  return (
    <div
      className={clsx(
        'p-3 rounded-lg border transition-colors',
        isWarning
          ? 'bg-status-amber/5 border-status-amber/30'
          : 'bg-pcl-gray-50 border-pcl-gray-100'
      )}
    >
      <div className="flex items-center justify-between mb-1">
        <div className={clsx('flex items-center gap-1', statusColors[sensor.status])}>
          {sensorIcons[sensor.type]}
        </div>
        {isWarning && (
          <AlertTriangle className="w-3 h-3 text-status-amber" />
        )}
      </div>
      <div className="text-lg font-bold text-pcl-gray-800">
        {sensor.value}
        <span className="text-xs font-normal text-pcl-gray-500 ml-1">{sensor.unit}</span>
      </div>
      <div className="text-xs text-pcl-gray-500 truncate" title={sensor.type.replace('_', ' ')}>
        {sensor.type.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
      </div>
    </div>
  );
}

function AlertRow({ alert }: { alert: Alert }) {
  const config = alertTypeConfig[alert.type];
  const Icon = config.icon;

  return (
    <div
      className={clsx(
        'px-4 py-3',
        !alert.acknowledged && config.bg,
        alert.acknowledged && 'opacity-60'
      )}
    >
      <div className="flex items-start gap-3">
        <div className={clsx('mt-0.5', config.text)}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span
              className={clsx(
                'text-xs font-medium px-1.5 py-0.5 rounded capitalize',
                config.bg,
                config.text
              )}
            >
              {alert.category}
            </span>
            {alert.zone && (
              <span className="text-xs text-pcl-gray-500">{alert.zone}</span>
            )}
          </div>
          <p className="text-sm text-pcl-gray-700">{alert.message}</p>
          <div className="flex items-center gap-2 mt-1 text-xs text-pcl-gray-500">
            <Clock className="w-3 h-3" />
            <span>{alert.timestamp}</span>
            {alert.acknowledged && (
              <span className="flex items-center gap-1 text-status-green">
                <CheckCircle className="w-3 h-3" />
                Acknowledged
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
