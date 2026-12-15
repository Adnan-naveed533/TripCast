import { useState, useEffect, useCallback } from 'react';
import seedData from './data/tripcast_seed.json';
import { useLocalStorage } from './hooks/useLocalStorage';
import { fetchDestinationWeather } from './api/weatherApi';
import Header from './components/common/Header';
import DestinationExplorer from './components/destinations/DestinationExplorer';
import ForecastDetail from './components/forecast/ForecastDetail';
import TripPlanner from './components/trips/TripPlanner';
import PackingChecklist from './components/packing/PackingChecklist';

export default function App() {
  const [destinations, setDestinations] = useLocalStorage(
    'tripcast_destinations',
    seedData.destinations
  );
  const [trips, setTrips] = useLocalStorage('tripcast_trips', []);
  const [checklistsByTrip, setChecklistsByTrip] = useLocalStorage('tripcast_checklists', {});
  const [darkMode, setDarkMode] = useLocalStorage('tripcast_dark_mode', false);

  const [activeTab, setActiveTab] = useState('destinations');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [preselectedTripDestId, setPreselectedTripDestId] = useState(null);
  const [selectedPackingTripId, setSelectedPackingTripId] = useState(null);

  const [weatherMap, setWeatherMap] = useState({});
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [weatherError, setWeatherError] = useState(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const loadAllWeather = useCallback(async () => {
    setLoadingWeather(true);
    setWeatherError(null);

    try {
      const entries = await Promise.all(
        destinations.map(async (dest) => {
          const data = await fetchDestinationWeather(dest.latitude, dest.longitude);
          return [dest.id, data];
        })
      );
      setWeatherMap(Object.fromEntries(entries));
    } catch (err) {
      setWeatherError(
        err.message || 'Could not load live weather from Open-Meteo. Please check your connection.'
      );
    } finally {
      setLoadingWeather(false);
    }
  }, [destinations]);

  useEffect(() => {
    loadAllWeather();
  }, [loadAllWeather]);

  const handleAddDestination = (newDest) => {
    setDestinations((prev) => [...prev, newDest]);
  };

  const handleSelectDestination = (dest) => {
    setSelectedDestination(dest);
  };

  const handlePlanTripFromForecast = (destinationId) => {
    setPreselectedTripDestId(destinationId);
    setSelectedDestination(null);
    setActiveTab('trips');
  };

  const handleAddTrip = (tripData) => {
    const newTrip = {
      ...tripData,
      id: `trip-${Date.now()}`,
    };
    setTrips((prev) => [newTrip, ...prev]);
    setSelectedPackingTripId(newTrip.id);
  };

  const handleUpdateTrip = (updatedTrip) => {
    setTrips((prev) => prev.map((t) => (t.id === updatedTrip.id ? updatedTrip : t)));
  };

  const handleDeleteTrip = (tripId) => {
    setTrips((prev) => prev.filter((t) => t.id !== tripId));
    setChecklistsByTrip((prev) => {
      const next = { ...prev };
      delete next[tripId];
      return next;
    });
    if (selectedPackingTripId === tripId) {
      setSelectedPackingTripId(null);
    }
  };

  const handleOpenPackingForTrip = (tripId) => {
    setSelectedPackingTripId(tripId);
    setActiveTab('packing');
  };

  const handleUpdateChecklist = useCallback(
    (tripId, updatedItems) => {
      setChecklistsByTrip((prev) => ({
        ...prev,
        [tripId]: updatedItems,
      }));
    },
    [setChecklistsByTrip]
  );

  const handleTabChange = (tabId) => {
    setSelectedDestination(null);
    setActiveTab(tabId);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header
        activeTab={activeTab}
        onSelectTab={handleTabChange}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        tripCount={trips.length}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === 'destinations' && !selectedDestination && (
          <DestinationExplorer
            destinations={destinations}
            weatherMap={weatherMap}
            loading={loadingWeather}
            error={weatherError}
            onRetry={loadAllWeather}
            onAddDestination={handleAddDestination}
            onSelectDestination={handleSelectDestination}
          />
        )}

        {activeTab === 'destinations' && selectedDestination && (
          <ForecastDetail
            destination={selectedDestination}
            weather={weatherMap[selectedDestination.id]}
            loading={loadingWeather}
            error={weatherError}
            onRetry={loadAllWeather}
            onBack={() => setSelectedDestination(null)}
            onPlanTrip={handlePlanTripFromForecast}
          />
        )}

        {activeTab === 'trips' && (
          <TripPlanner
            trips={trips}
            destinations={destinations}
            preselectedDestinationId={preselectedTripDestId}
            onClearPreselectedDestination={() => setPreselectedTripDestId(null)}
            onAddTrip={handleAddTrip}
            onUpdateTrip={handleUpdateTrip}
            onDeleteTrip={handleDeleteTrip}
            onOpenPacking={handleOpenPackingForTrip}
          />
        )}

        {activeTab === 'packing' && (
          <PackingChecklist
            trips={trips}
            destinations={destinations}
            weatherMap={weatherMap}
            selectedTripId={selectedPackingTripId || trips[0]?.id}
            onSelectTrip={setSelectedPackingTripId}
            checklistsByTrip={checklistsByTrip}
            defaultItems={seedData.defaultPackingItems}
            onUpdateChecklist={handleUpdateChecklist}
            onNavigateToTrips={() => setActiveTab('trips')}
          />
        )}
      </main>
    </div>
  );
}