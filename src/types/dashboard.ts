// PCL Solar Dashboard Types

export type StatusLevel = 'green' | 'amber' | 'red';

export interface KPIMetric {
  id: string;
  label: string;
  value: number | string;
  unit?: string;
  target?: number;
  variance?: number;
  variancePercent?: number;
  trend: 'up' | 'down' | 'neutral';
  status: StatusLevel;
  icon?: string;
}

export interface ZoneData {
  id: string;
  name: string;
  status: StatusLevel;
  scheduleVariance: number;
  qualityScore: number;
  completionPercent: number;
  pilesInstalled: number;
  pilesPlanned: number;
  trackersInstalled: number;
  trackersPlanned: number;
  modulesInstalled: number;
  modulesPlanned: number;
  openNCRs: number;
}

export interface ProductionDataPoint {
  date: string;
  pilesActual: number;
  pilesTarget: number;
  trackersActual: number;
  trackersTarget: number;
  modulesActual: number;
  modulesTarget: number;
}

export interface EquipmentAsset {
  id: string;
  name: string;
  type: 'pile_driver' | 'crane' | 'forklift' | 'truck' | 'trailer' | 'other';
  status: 'active' | 'idle' | 'maintenance' | 'offline';
  utilizationPercent: number;
  gpsStatus: 'online' | 'offline' | 'weak';
  lastLocation: string;
  lastUpdate: string;
  hoursToday: number;
  operator?: string;
}

export interface IoTSensor {
  id: string;
  name: string;
  type: 'temperature' | 'humidity' | 'concrete_maturity' | 'wind_speed' | 'dust' | 'noise';
  value: number;
  unit: string;
  status: StatusLevel;
  threshold: {
    warning: number;
    critical: number;
  };
  lastUpdate: string;
  location: string;
}

export interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  category: 'safety' | 'quality' | 'schedule' | 'equipment' | 'environment';
  message: string;
  timestamp: string;
  acknowledged: boolean;
  zone?: string;
}

export interface ProjectSummary {
  projectName: string;
  projectId: string;
  client: string;
  location: string;
  capacity: string;
  startDate: string;
  targetCompletion: string;
  forecastCompletion: string;
  overallProgress: number;
  lastUpdated: string;
}

export interface DashboardData {
  project: ProjectSummary;
  kpis: KPIMetric[];
  zones: ZoneData[];
  productionHistory: ProductionDataPoint[];
  equipment: EquipmentAsset[];
  sensors: IoTSensor[];
  alerts: Alert[];
}
