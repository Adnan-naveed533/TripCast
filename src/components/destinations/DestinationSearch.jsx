import { useState } from 'react';
import { Search, Plus, MapPin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { searchPlaces } from '../../api/weatherApi';

export default function DestinationSearch({ existingDestinations, onAddDestination }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setFeedback({ type: 'error', text: 'Enter a city or valley name to search.' });
      return;
    }

    setSearching(true);
    setFeedback(null);
    try {
      const places = await searchPlaces(trimmed);
      setResults(places);
      if (places.length === 0) {
        setFeedback({ type: 'error', text: `No locations found matching "${trimmed}".` });
      }
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Search failed. Please try again.' });
    } finally {
      setSearching(false);
    }
  };

  const handleAdd = (place) => {
    const normalizedNew = place.name.trim().toLowerCase();
    const isDuplicate = existingDestinations.some(
      (dest) => dest.name.trim().toLowerCase() === normalizedNew
    );

    if (isDuplicate) {
      setFeedback({
        type: 'error',
        text: `"${place.name}" is already in your destinations list.`,
      });
      return;
    }

    const newDestination = {
      id: `dest-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: place.name,
      region: place.admin1 || place.country || 'Northern Areas',
      elevation: Math.round(place.elevation ?? 1500),
      latitude: Number(place.latitude.toFixed(4)),
      longitude: Number(place.longitude.toFixed(4)),
    };

    onAddDestination(newDestination);
    setFeedback({
      type: 'success',
      text: `Added ${newDestination.name} (${newDestination.region}) to your explorer.`,
    });
    setResults([]);
    setQuery('');
  };

  return (
    <section
      aria-labelledby="destination-search-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900"
    >
      <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            id="destination-search-heading"
            htmlFor="place-search-input"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-100"
          >
            Add a Destination
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="place-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Swat, Kalam, Fairy Meadows, Gilgit..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={searching}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
        >
          {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          <span>Search Place</span>
        </button>
      </form>

      {feedback && (
        <div
          role="status"
          className={`mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium ${
            feedback.type === 'error'
              ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
              : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
          }`}
        >
          {feedback.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {results.length > 0 && (
        <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50 dark:divide-slate-800 dark:border-slate-700 dark:bg-slate-800/60">
          {results.map((place) => {
            const alreadyAdded = existingDestinations.some(
              (d) => d.name.trim().toLowerCase() === place.name.trim().toLowerCase()
            );
            return (
              <div
                key={place.id}
                className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white">{place.name}</p>
                  <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {[place.admin1, place.country].filter(Boolean).join(', ')}
                    </span>
                    <span>
                      ({place.latitude.toFixed(2)}°N, {place.longitude.toFixed(2)}°E)
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd(place)}
                  disabled={alreadyAdded}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    alreadyAdded
                      ? 'cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{alreadyAdded ? 'Added' : 'Add'}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}