import { Truck, MapPin, Wifi, WifiOff, AlertTriangle, Clock, User } from 'lucide-react';
import type { EquipmentAsset } from '../types/dashboard';
import { clsx } from 'clsx';

interface EquipmentPanelProps {
  equipment: EquipmentAsset[];
}

const equipmentIcons: Record<string, string> = {
  pile_driver: '🔩',
  crane: '🏗️',
  forklift: '🚜',
  truck: '🚛',
  trailer: '🚚',
  other: '⚙️',
};

const statusConfig = {
  active: { label: 'Active', color: 'bg-status-green', textColor: 'text-status-green' },
  idle: { label: 'Idle', color: 'bg-status-amber', textColor: 'text-status-amber' },
  maintenance: { label: 'Maintenance', color: 'bg-pcl-gray-400', textColor: 'text-pcl-gray-500' },
  offline: { label: 'Offline', color: 'bg-status-red', textColor: 'text-status-red' },
};

const gpsStatusConfig = {
  online: { icon: Wifi, color: 'text-status-green' },
  weak: { icon: Wifi, color: 'text-status-amber' },
  offline: { icon: WifiOff, color: 'text-status-red' },
};

export function EquipmentPanel({ equipment }: EquipmentPanelProps) {
  // Group equipment by status
  const activeCount = equipment.filter((e) => e.status === 'active').length;
  const idleCount = equipment.filter((e) => e.status === 'idle').length;
  const offlineCount = equipment.filter((e) => e.status === 'maintenance' || e.status === 'offline').length;

  // Calculate average utilization
  const avgUtilization = Math.round(
    equipment.filter((e) => e.status === 'active').reduce((sum, e) => sum + e.utilizationPercent, 0) /
      Math.max(activeCount, 1)
  );

  return (
    <div className="dashboard-card h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-pcl-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-pcl-blue-500" />
            <h3 className="font-semibold text-pcl-gray-800">Equipment & GPS</h3>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-status-green" />
              <span className="text-pcl-gray-600">{activeCount} Active</span>
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-status-amber" />
              <span className="text-pcl-gray-600">{idleCount} Idle</span>
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-status-red" />
              <span className="text-pcl-gray-600">{offlineCount} Offline</span>
            </span>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="px-4 py-3 border-b border-pcl-gray-100 bg-pcl-gray-50">
        <div className="flex items-center gap-6">
          <div>
            <div className="text-xs text-pcl-gray-500">Fleet Utilization</div>
            <div className="text-xl font-bold text-pcl-blue-500">{avgUtilization}%</div>
          </div>
          <div className="h-8 w-px bg-pcl-gray-200" />
          <div>
            <div className="text-xs text-pcl-gray-500">GPS Coverage</div>
            <div className="text-xl font-bold text-pcl-blue-500">
              {Math.round((equipment.filter((e) => e.gpsStatus !== 'offline').length / equipment.length) * 100)}%
            </div>
          </div>
          <div className="h-8 w-px bg-pcl-gray-200" />
          <div>
            <div className="text-xs text-pcl-gray-500">Assets Tracked</div>
            <div className="text-xl font-bold text-pcl-blue-500">{equipment.length}</div>
          </div>
        </div>
      </div>

      {/* Equipment List */}
      <div className="flex-1 overflow-auto scrollbar-thin">
        <div className="divide-y divide-pcl-gray-100">
          {equipment.map((asset) => (
            <EquipmentRow key={asset.id} asset={asset} />
          ))}
        </div>
      </div>
    </div>
  );
}

function EquipmentRow({ asset }: { asset: EquipmentAsset }) {
  const status = statusConfig[asset.status];
  const gps = gpsStatusConfig[asset.gpsStatus];
  const GpsIcon = gps.icon;

  return (
    <div
      className={clsx(
        'px-4 py-3 hover:bg-pcl-gray-50 transition-colors',
        (asset.status === 'offline' || asset.gpsStatus === 'offline') && 'bg-status-red/5'
      )}
    >
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="text-2xl w-10 h-10 flex items-center justify-center bg-pcl-gray-100 rounded-lg">
          {equipmentIcons[asset.type] || '⚙️'}
        </div>

        {/* Main Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-pcl-gray-800 truncate">{asset.name}</span>
            <span
              className={clsx(
                'px-2 py-0.5 rounded text-xs font-medium',
                status.color,
                'text-white'
              )}
            >
              {status.label}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-pcl-gray-500 mt-0.5">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {asset.lastLocation}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {asset.lastUpdate}
            </span>
          </div>
        </div>

        {/* Right Side Stats */}
        <div className="flex items-center gap-4">
          {/* Operator */}
          {asset.operator && (
            <div className="text-right">
              <div className="text-xs text-pcl-gray-500">Operator</div>
              <div className="text-sm font-medium text-pcl-gray-700 flex items-center gap-1">
                <User className="w-3 h-3" />
                {asset.operator}
              </div>
            </div>
          )}

          {/* Hours Today */}
          <div className="text-right w-16">
            <div className="text-xs text-pcl-gray-500">Today</div>
            <div className="text-sm font-bold text-pcl-gray-800">{asset.hoursToday}h</div>
          </div>

          {/* Utilization */}
          {asset.status === 'active' && (
            <div className="w-20">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-pcl-gray-500">Util.</span>
                <span className="font-medium text-pcl-gray-700">{asset.utilizationPercent}%</span>
              </div>
              <div className="progress-bar h-1.5">
                <div
                  className={clsx(
                    'progress-bar-fill',
                    asset.utilizationPercent >= 80
                      ? 'bg-status-green'
                      : asset.utilizationPercent >= 50
                      ? 'bg-status-amber'
                      : 'bg-status-red'
                  )}
                  style={{ width: `${asset.utilizationPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* GPS Status */}
          <div className={clsx('flex items-center gap-1', gps.color)}>
            <GpsIcon className="w-4 h-4" />
            {asset.gpsStatus === 'offline' && (
              <AlertTriangle className="w-3 h-3 text-status-red" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
