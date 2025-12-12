# Customer Segment Analytics Dashboard

A modern React application built with Next.js for customer segmentation analysis and AI-driven insights.

## Features

### Navigation
- **Collapsible Sidebar** with smooth animations
- **Top-level screens**: Customer Hub, Promotion Repository, Recommendation, Creative Generation
- **Sub-screen**: Customer Segment Hub (under Customer Hub)

### Customer Segment Hub
The main dashboard contains four major sections:

#### 1. KPI Cards - Customer Health Overview
Six modern KPI cards displaying:
- Active Customers
- New vs Repeat Ratio
- Churn Risk %
- Avg Spend
- Promo Reliance %
- Channel Mix

Each card shows value, WoW movement indicator, sparkline chart, and AI tooltip with insights.

#### 2. Insight Plots - Behavior & Category Understanding
A 2×2 grid with interactive charts:
- Value–Frequency Map (Scatter)
- Lifecycle Curve (Bar)
- Category Engagement TreeMap
- Promo Sensitivity Breakdown (Pie)

#### 3. Segment Data Table - Deep-Dive Segmentation
Comprehensive table with columns:
- Segment ID, Persona, Avg Annual Spend, Purchase Frequency
- % of Total Customers, Value Tier, Promo Sensitivity
- Channel Behavior, Dominant Category, Conversion Rate
- Loyalty Tier, Trend Sparkline, Opportunity/Risk badges

Features: Compare checkbox, "Explain Segment" drawer

#### 4. Agentic Experience Layer
- **Ask-Me-Anything Bar**: Natural language query input
- **AI Insights**: Behavior, trends, opportunities, risks
- **Week-over-Week Movement**: Spend, frequency, promo sensitivity, churn risk, channel mix
- **Segment Comparison**: Auto-generated when 2+ segments selected

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd "Promo Recommendation and Customer Segmentation"

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles & CSS variables
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page with routing
├── components/
│   ├── dashboard/
│   │   ├── AgenticPanel.tsx      # AI insights panel
│   │   ├── CustomerSegmentHub.tsx # Main dashboard
│   │   ├── InsightCharts.tsx     # 2x2 chart grid
│   │   ├── KPICard.tsx           # Individual KPI card
│   │   └── SegmentTable.tsx      # Data table with drawer
│   ├── layout/
│   │   └── Sidebar.tsx           # Collapsible navigation
│   └── ui/
│       ├── card.tsx              # Card component
│       ├── checkbox.tsx          # Checkbox component
│       └── tooltip.tsx           # Tooltip component
├── data/
│   └── mockData.ts          # Sample data for demo
└── lib/
    └── utils.ts             # Utility functions
```

## Extending the Application

### Adding New Screens

1. Create a new component in `src/components/`
2. Add the route to the `navItems` array in `Sidebar.tsx`
3. Add the case to `renderContent()` in `page.tsx`

### Adding Sub-screens

1. Add a `children` array to the parent nav item in `Sidebar.tsx`
2. Create the component
3. Add routing logic in `page.tsx`

## Design Principles

- **Clean & Modern**: Light theme, rounded cards, soft shadows
- **Enterprise-Quality**: Professional aesthetic suitable for business dashboards
- **Agent-Friendly**: AI-driven insights integrated throughout
- **Responsive**: Adapts to different screen sizes
- **Accessible**: Proper contrast, keyboard navigation support

## License

MIT
