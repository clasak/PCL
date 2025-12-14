import {
  Header,
  KPIStrip,
  SiteMap,
  ProductionCharts,
  EquipmentPanel,
  EnvironmentPanel,
} from './components';
import { mockDashboardData } from './data/mockData';

function App() {
  const data = mockDashboardData;

  return (
    <div className="min-h-screen bg-pcl-gray-50 flex flex-col">
      {/* Header with PCL Branding */}
      <Header project={data.project} alerts={data.alerts} />

      {/* KPI Strip */}
      <KPIStrip kpis={data.kpis} overallProgress={data.project.overallProgress} />

      {/* Main Dashboard Grid */}
      <div className="flex-1 p-6">
        <div className="h-full grid grid-cols-12 grid-rows-2 gap-4">
          {/* Row 1: Site Map (left) + Production Charts (right) */}
          <div className="col-span-7 row-span-1">
            <SiteMap zones={data.zones} />
          </div>
          <div className="col-span-5 row-span-1">
            <ProductionCharts data={data.productionHistory} zones={data.zones} />
          </div>

          {/* Row 2: Equipment Panel (left) + Environment/IoT Panel (right) */}
          <div className="col-span-7 row-span-1">
            <EquipmentPanel equipment={data.equipment} />
          </div>
          <div className="col-span-5 row-span-1">
            <EnvironmentPanel sensors={data.sensors} alerts={data.alerts} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-pcl-gray-200 px-6 py-3">
        <div className="flex items-center justify-between text-xs text-pcl-gray-500">
          <div className="flex items-center gap-4">
            <span>© 2024 PCL Construction. All rights reserved.</span>
            <span className="text-pcl-gray-300">|</span>
            <span>PM4+ Solar Operations Dashboard v1.0</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Data Source: Drone AI + IoT Sensors</span>
            <span className="text-pcl-gray-300">|</span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-status-green animate-pulse" />
              System Healthy
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
