import { useState, useEffect } from 'react';
import { Plus, Trash2, CheckSquare, Square, Sparkles, Briefcase } from 'lucide-react';
import { getWeatherPackingSuggestions } from '../../utils/tripHelpers';

function normalizeItem(item, fallbackId) {
  if (typeof item === 'string') {
    return { id: fallbackId, text: item, packed: false, auto: false };
  }
  return {
    id: item?.id || fallbackId,
    text: String(item?.text ?? item?.name ?? item?.label ?? 'Packing Item'),
    packed: Boolean(item?.packed),
    auto: Boolean(item?.auto),
  };
}

export default function PackingChecklist({
  trips,
  destinations,
  weatherMap,
  selectedTripId,
  onSelectTrip,
  checklistsByTrip,
  defaultItems = [],
  onUpdateChecklist,
  onNavigateToTrips,
}) {
  const [newItemText, setNewItemText] = useState('');

  const activeTrip = trips.find((t) => t.id === selectedTripId) || trips[0] || null;
  const activeDestination = activeTrip
    ? destinations.find((d) => d.id === activeTrip.destinationId)
    : null;
  const activeWeather = activeDestination ? weatherMap[activeDestination.id] : null;

  useEffect(() => {
    if (!activeTrip) return;

    const existingList = checklistsByTrip[activeTrip.id];
    const weatherSuggestions = getWeatherPackingSuggestions(activeWeather?.daily);

    if (!existingList) {
      const seededItems = defaultItems.map((item, idx) =>
        normalizeItem(item, `${activeTrip.id}-seed-${idx}`)
      );

      const autoItems = weatherSuggestions
        .filter(
          (label) =>
            !seededItems.some((item) => item.text.toLowerCase() === label.toLowerCase())
        )
        .map((label, index) => ({
          id: `${activeTrip.id}-auto-${index}-${label.toLowerCase().replace(/\s+/g, '-')}`,
          text: label,
          packed: false,
          auto: true,
        }));

      onUpdateChecklist(activeTrip.id, [...seededItems, ...autoItems]);
      return;
    }

    const normalizedExisting = existingList.map((item, idx) =>
      normalizeItem(item, `${activeTrip.id}-item-${idx}`)
    );

    const missingAutoItems = weatherSuggestions
      .filter(
        (label) =>
          !normalizedExisting.some((item) => item.text.toLowerCase() === label.toLowerCase())
      )
      .map((label, index) => ({
        id: `${activeTrip.id}-auto-${Date.now()}-${index}`,
        text: label,
        packed: false,
        auto: true,
      }));

    if (missingAutoItems.length > 0) {
      onUpdateChecklist(activeTrip.id, [...normalizedExisting, ...missingAutoItems]);
    }
  }, [activeTrip, activeWeather, checklistsByTrip, defaultItems, onUpdateChecklist]);

  if (trips.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
        <Briefcase className="h-10 w-10 text-slate-400" />
        <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
          No Trips Planned Yet
        </h2>
        <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
          Create a trip first so TripCast can generate a custom packing checklist tailored to your
          destination’s weather forecast.
        </p>
        <button
          type="button"
          onClick={onNavigateToTrips}
          className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Go to My Trips
        </button>
      </div>
    );
  }

  const rawItems = activeTrip ? checklistsByTrip[activeTrip.id] || [] : [];
  const items = rawItems.map((item, idx) => normalizeItem(item, `${activeTrip?.id}-row-${idx}`));

  const packedCount = items.filter((item) => item.packed).length;
  const totalCount = items.length;
  const percentage = totalCount === 0 ? 0 : Math.round((packedCount / totalCount) * 100);

  const handleToggleItem = (itemId) => {
    const updated = items.map((item) =>
      item.id === itemId ? { ...item, packed: !item.packed } : item
    );
    onUpdateChecklist(activeTrip.id, updated);
  };

  const handleRemoveItem = (itemId) => {
    const updated = items.filter((item) => item.id !== itemId);
    onUpdateChecklist(activeTrip.id, updated);
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    const trimmed = newItemText.trim();
    if (!trimmed || !activeTrip) return;

    const newItem = {
      id: `${activeTrip.id}-custom-${Date.now()}`,
      text: trimmed,
      packed: false,
      auto: false,
    };

    onUpdateChecklist(activeTrip.id, [...items, newItem]);
    setNewItemText('');
  };

  return (
    <div className="space-y-6">
      {/* Header + Trip Selector */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Packing Checklist
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Weather-recommended gear is added automatically based on your destination forecast.
          </p>
        </div>

        <div className="w-full sm:w-72">
          <label
            htmlFor="packing-trip-select"
            className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            Select Trip
          </label>
          <select
            id="packing-trip-select"
            value={activeTrip?.id || ''}
            onChange={(e) => onSelectTrip(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 shadow-xs focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {trips.map((trip) => {
              const dest = destinations.find((d) => d.id === trip.destinationId);
              return (
                <option key={trip.id} value={trip.id}>
                  {trip.title} ({dest?.name || 'Destination'})
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* Progress Bar Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold text-slate-900 dark:text-white">
            Packing Progress ({packedCount} of {totalCount} items)
          </span>
          <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
            {percentage}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Packing progress percentage"
          className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
        >
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Add Custom Item Form */}
      <form
        onSubmit={handleAddItem}
        className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex-1">
          <label
            htmlFor="new-packing-item"
            className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            Add Custom Packing Item
          </label>
          <input
            id="new-packing-item"
            type="text"
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            placeholder="e.g., Trekking poles, Extra socks, Flashlight..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          <span>Add Item</span>
        </button>
      </form>

      {/* Checklist Items */}
      <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
          >
            <button
              type="button"
              onClick={() => handleToggleItem(item.id)}
              className="flex min-w-0 flex-1 items-center gap-3 text-left"
            >
              {item.packed ? (
                <CheckSquare className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Square className="h-5 w-5 shrink-0 text-slate-400" />
              )}
              <span
                className={`truncate text-sm font-medium ${
                  item.packed
                    ? 'text-slate-400 line-through dark:text-slate-500'
                    : 'text-slate-800 dark:text-slate-100'
                }`}
              >
                {item.text}
              </span>
              {item.auto && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  <Sparkles className="h-3 w-3" />
                  Weather Tip
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleRemoveItem(item.id)}
              aria-label={`Remove ${item.text}`}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}