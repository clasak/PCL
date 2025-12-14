# PCL Solar Operations & Construction Technology Dashboard

A modern, executive-level dashboard for monitoring utility-scale solar construction projects, fully aligned with PCL Construction's brand identity and visual standards.

## Overview

This dashboard provides real-time visibility into solar project health, production tracking, equipment utilization, and environmental conditions. Designed for field leaders and executives, it prioritizes readability and quick scanning while maintaining PCL's professional, data-driven aesthetic.

## Design Specifications

### Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| PCL Deep Blue | `#003366` | Primary brand color, headers, key metrics |
| PCL Yellow | `#FFCC00` | Accent highlights, emphasis elements |
| White | `#FFFFFF` | Backgrounds, cards |
| Gray 50 | `#F9FAFB` | Page background |
| Gray 100-200 | `#F3F4F6` - `#E5E7EB` | Borders, dividers |
| Status Green | `#10B981` | On track, positive metrics |
| Status Amber | `#F59E0B` | At risk, warnings |
| Status Red | `#EF4444` | Behind, critical alerts |

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights Used**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold), 800 (Extrabold)
- **Hierarchy**:
  - Dashboard titles: 18-20px, Bold
  - KPI values: 24-28px, Bold
  - Section headers: 14-16px, Semibold
  - Body text: 12-14px, Regular
  - Labels: 10-12px, Medium, Uppercase tracking

### Layout Structure

```
┌──────────────────────────────────────────────────────────────────┐
│  HEADER (PCL Logo | Project Info | Notifications | Settings)    │
├──────────────────────────────────────────────────────────────────┤
│  KPI STRIP (Progress | Schedule | Cost | MW | Safety | Quality) │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────────────┐  ┌────────────────────────────┐    │
│  │                         │  │                            │    │
│  │     SITE MAP            │  │    PRODUCTION CHARTS       │    │
│  │   (Zone Status View)    │  │   (Piles/Trackers/Modules) │    │
│  │                         │  │                            │    │
│  └─────────────────────────┘  └────────────────────────────┘    │
│                                                                  │
│  ┌─────────────────────────┐  ┌────────────────────────────┐    │
│  │                         │  │                            │    │
│  │   EQUIPMENT & GPS       │  │    ENVIRONMENT / IoT       │    │
│  │   (Asset Tracking)      │  │    (Sensors & Alerts)      │    │
│  │                         │  │                            │    │
│  └─────────────────────────┘  └────────────────────────────┘    │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│  FOOTER (Copyright | Version | System Status)                   │
└──────────────────────────────────────────────────────────────────┘
```

## Dashboard Components

### 1. Header
- PCL logo with yellow accent bar
- Project name and identification
- Location and capacity display
- Real-time update indicator
- Notification bell with unacknowledged alert count
- Settings and user profile access

### 2. KPI Strip
Five critical metrics with visual status indicators:
- **Overall Progress**: Circular progress ring with percentage
- **Schedule Variance**: Days ahead/behind with trend arrow
- **Cost Forecast**: Budget tracking with variance percentage
- **MW Installed**: Capacity progress vs. plan
- **Safety (TRIR)**: Total Recordable Incident Rate
- **Quality (NCRs)**: Open non-conformance reports

Each KPI card features:
- Status color bar (green/amber/red)
- Icon with status-colored background
- Large value display with unit
- Target comparison
- Trend indicator with percentage

### 3. Site Map
Interactive visualization of solar farm zones:
- Stylized grid layout showing all project zones
- Color-coded status (green/amber/red) per zone
- Completion percentage overlay on each zone
- Solar panel pattern visualization
- Click-to-select zone details panel
- Zone details include:
  - Completion status and schedule variance
  - Progress bars for piles, trackers, modules
  - Quality score and open NCRs

### 4. Production Charts
Daily/weekly installation tracking:
- Tab selector for Piles/Trackers/Modules views
- Bar chart comparing actual vs. target
- Project total and weekly summary stats
- Drone/AI verification badges
- Trend indicators with percentage

### 5. Equipment & GPS Panel
Fleet and asset tracking:
- Summary stats: Utilization %, GPS coverage, asset count
- Equipment list with status badges (Active/Idle/Maintenance/Offline)
- GPS signal strength indicators
- Current location and operator info
- Hours worked today
- Utilization progress bars

### 6. Environment/IoT Panel
Job site conditions and alerts:
- Sensor grid showing:
  - Temperature
  - Humidity
  - Wind speed
  - Concrete maturity
  - Dust levels
- Alert feed with priority levels:
  - Critical (red)
  - Warning (amber)
  - Info (blue)
- Acknowledgment status tracking

## Design Principles

### Visual Hierarchy
1. Status indicators command immediate attention
2. KPI values are the largest text elements
3. Supporting context uses subtle, smaller typography
4. White space creates breathing room between sections

### Status Color System
- **Green**: On track, healthy, positive variance
- **Amber**: At risk, needs attention, approaching threshold
- **Red**: Behind schedule, critical, requires action

### Interaction Patterns
- Hover states on all interactive elements
- Click-to-drill-down on zones and charts
- Smooth transitions and animations
- Consistent border radius (8px cards, 4px buttons)

### Responsive Considerations
- Primary design for 1920x1080 displays
- Scalable components for different screen sizes
- Mobile considerations for field access

## Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom PCL theme
- **Charts**: Recharts
- **Icons**: Lucide React
- **Utilities**: clsx for conditional classes

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## File Structure

```
src/
├── components/
│   ├── Header.tsx          # Main navigation header
│   ├── KPIStrip.tsx        # Key performance indicators
│   ├── SiteMap.tsx         # Interactive zone map
│   ├── ProductionCharts.tsx # Installation tracking charts
│   ├── EquipmentPanel.tsx  # Equipment & GPS tracking
│   ├── EnvironmentPanel.tsx # IoT sensors & alerts
│   └── index.ts            # Component exports
├── data/
│   └── mockData.ts         # Sample dashboard data
├── types/
│   └── dashboard.ts        # TypeScript interfaces
├── App.tsx                 # Main application layout
├── main.tsx                # React entry point
└── index.css               # Global styles & utilities
```

## Integration Notes

### Power BI Implementation
This design can be recreated in Power BI using:
- Card visuals for KPIs with conditional formatting
- Shape map or custom SVG for zone visualization
- Clustered column charts for production tracking
- Table/Matrix visuals for equipment lists
- PCL theme JSON for consistent branding

### Data Sources
The dashboard is designed to consume data from:
- **PM4+ Project Management System**: Schedule and cost data
- **Drone Analytics Platform**: AI-verified progress counts
- **GPS Tracking System**: Equipment location and utilization
- **IoT Sensor Network**: Environmental conditions
- **Quality Management System**: NCR tracking

## Brand Compliance

This dashboard follows PCL's visual identity guidelines:
- Deep blue primary color representing trust and stability
- Yellow accents for energy and optimism (solar connection)
- Clean, minimal design with ample white space
- Professional typography hierarchy
- Geometric patterns inspired by solar panel grids

---

© 2024 PCL Construction. PM4+ Solar Operations Dashboard.
