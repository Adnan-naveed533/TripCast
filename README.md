# TripCast — Northern Areas Trip Planner

**TripCast** is a responsive web application built with **React**, **Vite**, and **Tailwind CSS** that helps students plan safe trips to Pakistan's Northern Areas (Murree, Naran, Hunza, Skardu, and custom destinations). It integrates live weather and 7-day forecasts from the free **Open-Meteo API**, generates automated alpine travel advisories, manages group trip budgets and schedules, and builds smart weather-aware packing checklists.

---

## Live Demo

- **Netlify Deployment:** `https://your-tripcast-site.netlify.app` *(replace with your live Netlify URL)*

---

## Key Features

### Module A — Destination Explorer
- Displays initial Northern Areas destinations (**Murree, Naran, Hunza, Skardu**) loaded from `src/data/tripcast_seed.json`.
- Shows destination name, region, elevation (`m`), live temperature (`°C`), weather condition label, wind speed, and matching weather icon via Open-Meteo.
- Includes a **Geocoding Search** bar to search and add new mountain destinations while preventing duplicate entries.
- Handles loading states and network errors gracefully without breaking the UI.

### Module B — 7-Day Forecast & Travel Advisories
- Displays a 7-day forecast breakdown including daily max/min temperatures (`°C`), rain probability (`%`), snowfall (`cm`), and maximum wind speed (`km/h`).
- Renders an interactive **7-Day Temperature Trend Line Chart** (`Recharts`) comparing daily highs and lows.
- Assigns rule-based **Travel Advisory Badges**:
  - **Snow:** `snowfall_sum > 0 cm`
  - **Rain:** `precipitation_probability_max >= 60%`
  - **Freezing:** `temperature_2m_min <= 0°C`
  - **Strong wind:** `wind_speed_10m_max >= 40 km/h`
  - **Good to travel:** None of the above conditions triggered
- **Bonus Map View:** Interactive **Leaflet + OpenStreetMap** map showing exact coordinates and elevation.

### Module C — Trip Planner (Full CRUD)
- Create, edit, and delete student trips with title, destination, start/end dates, traveller count (`1–20`), total budget (`PKR`), transport mode (`Bus`, `Car`, `Van`, `Flight`), and notes.
- Inline form validation enforcing:
  - Title at least 3 characters
  - Start date not in the past
  - End date on or after start date (maximum 10 days duration)
  - Budget greater than `0 PKR`
- Automatically calculates **Budget per Person** ($\text{Total Budget} / \text{Travellers}$) and **Trip Status** (`Upcoming`, `Ongoing`, `Completed`).
- Supports searching by title, filtering by destination/status, sorting by start date, and confirmation prompts before deleting trips.

### Module E — Smart Packing Checklist
- Initializes each trip checklist with baseline items from `tripcast_seed.json`.
- Automatically recommends weather-specific gear based on the destination's forecast:
  - **Snow** $\rightarrow$ Snow boots & Winter gloves
  - **Rain** $\rightarrow$ Umbrella & Raincoat
  - **Freezing** $\rightarrow$ Thermal wear
  - **Strong wind** $\rightarrow$ Windproof jacket
- Supports adding custom items, checking/unchecking packed items, removing items, and tracking progress via a live percentage progress bar.

### General & Bonus Capabilities
- **LocalStorage Persistence:** Added destinations, planned trips, packing checklists, and theme preference persist across page reloads.
- **Dark / Light Theme Toggle:** Persistent class-based theme switcher.
- **Responsive & Accessible:** Tested across `360px` mobile and `1366px` laptop widths with zero horizontal scrolling, labeled form controls, and keyboard navigation.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Icons:** Lucide React
- **Data Visualization:** Recharts
- **Maps:** Leaflet & React-Leaflet (OpenStreetMap)
- **Weather & Geocoding API:** [Open-Meteo API](https://open-meteo.com/) (no API key required)

---

## Project Structure

```text
TripCast/
├── public/
├── src/
│   ├── api/
│   │   └── weatherApi.js                # Open-Meteo Forecast & Geocoding API calls
│   ├── components/
│   │   ├── common/
│   │   │   ├── ConfirmModal.jsx         # Accessible delete confirmation dialog
│   │   │   ├── ErrorBanner.jsx          # Graceful API error banner with retry
│   │   │   ├── Header.jsx               # Navigation bar & dark/light mode toggle
│   │   │   ├── Loader.jsx               # Loading indicator
│   │   │   └── WeatherIcon.jsx          # WMO code to Lucide icon mapper
│   │   ├── destinations/
│   │   │   ├── DestinationCard.jsx      # Live weather destination card
│   │   │   ├── DestinationExplorer.jsx  # Home view with search & destination grid
│   │   │   └── DestinationSearch.jsx    # Geocoding search & duplicate check
│   │   ├── forecast/
│   │   │   ├── AdvisoryBadge.jsx        # Weather warning badge component
│   │   │   ├── DestinationMap.jsx       # Leaflet + OpenStreetMap location map
│   │   │   ├── ForecastDetail.jsx       # 7-day forecast detail view
│   │   │   └── TemperatureChart.jsx     # Dual-line max/min temperature chart
│   │   ├── packing/
│   │   │   └── PackingChecklist.jsx     # Per-trip checklist & weather gear tips
│   │   └── trips/
│   │       ├── TripCard.jsx             # Trip summary card with per-person budget
│   │       ├── TripForm.jsx             # Create/edit trip form with validation
│   │       └── TripPlanner.jsx          # Search, filter, sort & CRUD manager
│   ├── data/
│   │   └── tripcast_seed.json           # Seed destinations & default packing items
│   ├── hooks/
│   │   └── useLocalStorage.js           # Persistent state hook
│   ├── utils/
│   │   ├── tripHelpers.js               # Validation, status & packing rules
│   │   └── weatherHelpers.js            # WMO code labels & advisory badge logic
│   ├── App.jsx                          # Root application & tab state
│   ├── index.css                        # Tailwind CSS configuration
│   └── main.jsx                         # React entry point
├── package.json
├── README.md
└── vite.config.js
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally
```bash
npm run dev
```
Open the local URL shown in your terminal (typically `http://localhost:5173`).

### 3. Build for Production
```bash
npm run build
```
This generates the production bundle inside `dist/`, ready to deploy on Netlify or Vercel.
