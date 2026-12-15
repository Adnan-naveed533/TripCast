import { useState, useMemo } from 'react';
import { Plus, Search, ArrowUpDown, Briefcase } from 'lucide-react';
import TripForm from './TripForm';
import TripCard from './TripCard';
import ConfirmModal from '../common/ConfirmModal';
import { getTripStatus } from '../../utils/tripHelpers';

export default function TripPlanner({
  trips,
  destinations,
  preselectedDestinationId,
  onClearPreselectedDestination,
  onAddTrip,
  onUpdateTrip,
  onDeleteTrip,
  onOpenPacking,
}) {
  const [showForm, setShowForm] = useState(Boolean(preselectedDestinationId));
  const [editingTrip, setEditingTrip] = useState(null);
  const [tripToDelete, setTripToDelete] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [destinationFilter, setDestinationFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');

  const destinationMap = useMemo(() => {
    const map = {};
    destinations.forEach((d) => {
      map[d.id] = d.name;
    });
    return map;
  }, [destinations]);

  const filteredTrips = useMemo(() => {
    return trips
      .filter((trip) => {
        const matchesSearch = trip.title.toLowerCase().includes(searchQuery.trim().toLowerCase());
        const matchesDest = destinationFilter === 'all' || trip.destinationId === destinationFilter;
        const status = getTripStatus(trip.startDate, trip.endDate);
        const matchesStatus = statusFilter === 'all' || status === statusFilter;
        return matchesSearch && matchesDest && matchesStatus;
      })
      .sort((a, b) => {
        if (sortOrder === 'asc') {
          return a.startDate.localeCompare(b.startDate);
        }
        return b.startDate.localeCompare(a.startDate);
      });
  }, [trips, searchQuery, destinationFilter, statusFilter, sortOrder]);

  const handleSaveTrip = (tripData) => {
    if (tripData.id) {
      onUpdateTrip(tripData);
    } else {
      onAddTrip(tripData);
    }
    setEditingTrip(null);
    setShowForm(false);
    if (onClearPreselectedDestination) onClearPreselectedDestination();
  };

  const handleStartEdit = (trip) => {
    setEditingTrip(trip);
    setShowForm(true);
  };

  const handleConfirmDelete = () => {
    if (tripToDelete) {
      onDeleteTrip(tripToDelete.id);
      setTripToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            My Trips
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Organize group budgets, dates, and travel logistics for your upcoming tours.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={() => {
              setEditingTrip(null);
              setShowForm(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" />
            <span>New Trip</span>
          </button>
        )}
      </div>

      {/* Create / Edit Form */}
      {showForm && (
        <TripForm
          destinations={destinations}
          initialTrip={editingTrip}
          preselectedDestinationId={preselectedDestinationId}
          onSave={handleSaveTrip}
          onCancel={() => {
            setShowForm(false);
            setEditingTrip(null);
            if (onClearPreselectedDestination) onClearPreselectedDestination();
          }}
        />
      )}

      {/* Search, Filter & Sort Controls */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <label htmlFor="trip-search" className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Search by Title
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="trip-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search trips..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="filter-destination" className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Filter by Destination
          </label>
          <select
            id="filter-destination"
            value={destinationFilter}
            onChange={(e) => setDestinationFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All Destinations</option>
            {destinations.map((dest) => (
              <option key={dest.id} value={dest.id}>
                {dest.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-status" className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Filter by Status
          </label>
          <select
            id="filter-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All Statuses</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label htmlFor="sort-date" className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Sort by Start Date
          </label>
          <button
            id="sort-date"
            type="button"
            onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
            className="flex w-full items-center justify-between rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <span>{sortOrder === 'asc' ? 'Earliest First' : 'Latest First'}</span>
            <ArrowUpDown className="h-3.5 w-3.5 text-slate-500" />
          </button>
        </div>
      </div>

      {/* Trip Cards Grid */}
      {filteredTrips.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <Briefcase className="h-9 w-9 text-slate-400" />
          <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">No trips found</h3>
          <p className="mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400">
            {trips.length === 0
              ? 'Create your first student trip to start tracking budgets and weather-based packing lists.'
              : 'No trips match your current search or filter settings.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              destinationName={destinationMap[trip.destinationId] || 'Unknown Destination'}
              onEdit={handleStartEdit}
              onDelete={setTripToDelete}
              onOpenPacking={onOpenPacking}
            />
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(tripToDelete)}
        title="Delete Trip?"
        message={`Are you sure you want to remove "${tripToDelete?.title}"? Its packing checklist will also be removed.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setTripToDelete(null)}
      />
    </div>
  );
}