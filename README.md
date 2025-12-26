# Vadodara City Bus - MVP Design

A production-ready, Figma-quality MVP design for the Vadodara City Bus application, optimized for daily commuters.

## 🎨 Design System

### Color Palette
- **Government Blue**: `#003DA5` - Trustworthy, official
- **Safety Green**: `#2ECC71` - Active buses, positive action
- **Warning Orange**: `#FF9500` - Delays, alerts
- **Neutral Grey**: `#F5F5F5` - Backgrounds
- **Dark Text**: `#1A1A1A` - Readability

### Typography
- Font Stack: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto
- H1 (24px, Bold): Page titles
- H2 (20px, Semi-Bold): Section headers
- Body (16px, Regular): Main content
- Caption (14px, Regular): Secondary info

### Spacing
- xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, 2xl: 48px

## 📱 Features

### 1. Live Tracking (Default Tab)
- Interactive map view with bus markers
- Real-time bus positions (simulated)
- Search by route or stop
- Filter by status (All, Active, Delayed)
- Bus details bottom sheet

### 2. Routes & Schedule
- Search routes by number or name
- Route cards with stops, timings, frequency
- Route details view with stop list
- Filter options (All, Frequent, Nearby)

### 3. Fare Information
- Distance-based fare chart
- Special pass options (Daily, Weekly, Monthly)
- Popular routes fare reference
- Payment methods

### 4. Grievance
- Multi-step complaint form
- Category selection
- Attachments (photo/video)
- Track complaints
- FAQ section

### 5. Settings
- Push notifications toggle
- Dark mode toggle
- Language selection (English, Gujarati, Hindi)
- About app section

## 🏗️ Architecture

```
src/
├── app/
│   ├── page.tsx (Live Tracking)
│   ├── routes/page.tsx
│   ├── fare/page.tsx
│   ├── grievance/page.tsx
│   └── settings/page.tsx
├── components/
│   ├── Layout/ (Header, BottomNavigation, Container)
│   ├── Cards/ (BusCard, RouteCard, BusDetailsCard)
│   ├── Forms/ (SearchBar, GrievanceForm)
│   ├── Map/ (MapView)
│   ├── Modals/ (Modal, BottomSheet)
│   └── Common/ (Button, Badge, Loading)
├── context/
│   └── AppContext.tsx
├── types/
│   └── index.ts
├── utils/
│   ├── constants.ts
│   ├── helpers.ts
│   ├── mockData.ts
│   └── cn.ts
└── public/
    └── data/
        ├── buses.json
        └── routes.json
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🛠️ Technology Stack

- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Language**: TypeScript
- **State Management**: React Context API

## 📱 Responsive Design

- **Mobile** (375px - 768px): Bottom navigation, bottom sheets
- **Desktop/Tablet** (769px+): Sidebar navigation, sticky panels

## 📄 License

MIT
