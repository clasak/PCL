import { Bell, Settings, User, RefreshCw } from 'lucide-react';
import type { ProjectSummary, Alert } from '../types/dashboard';

interface HeaderProps {
  project: ProjectSummary;
  alerts: Alert[];
}

export function Header({ project, alerts }: HeaderProps) {
  const unacknowledgedAlerts = alerts.filter(a => !a.acknowledged).length;

  return (
    <header className="pcl-header-gradient text-white">
      {/* Yellow Accent Bar */}
      <div className="pcl-accent-bar" />

      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Project Info */}
          <div className="flex items-center gap-6">
            {/* PCL Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 40 40" className="w-9 h-9">
                  <rect width="40" height="40" rx="4" fill="#003366"/>
                  <text x="6" y="28" fontFamily="Arial Black, sans-serif" fontSize="18" fontWeight="900" fill="#FFCC00">
                    PCL
                  </text>
                </svg>
              </div>
              <div>
                <div className="text-xs font-medium text-pcl-yellow-400 uppercase tracking-wider">
                  Solar Operations Dashboard
                </div>
                <div className="text-lg font-bold">PM4+ Command Center</div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-10 w-px bg-white/20" />

            {/* Project Details */}
            <div>
              <h1 className="text-xl font-bold">{project.projectName}</h1>
              <div className="flex items-center gap-4 text-sm text-white/80">
                <span>{project.projectId}</span>
                <span className="text-white/40">|</span>
                <span>{project.location}</span>
                <span className="text-white/40">|</span>
                <span className="text-pcl-yellow-400 font-semibold">{project.capacity}</span>
              </div>
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Last Updated */}
            <div className="flex items-center gap-2 text-sm text-white/70">
              <RefreshCw className="w-4 h-4" />
              <span>Live • Updated just now</span>
            </div>

            {/* Divider */}
            <div className="h-8 w-px bg-white/20" />

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button className="relative p-2 rounded-lg hover:bg-white/10 transition-colors">
                <Bell className="w-5 h-5" />
                {unacknowledgedAlerts > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-status-red text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {unacknowledgedAlerts}
                  </span>
                )}
              </button>
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
