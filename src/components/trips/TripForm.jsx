import { useState, useEffect } from 'react';
import { X, Save, PlusCircle } from 'lucide-react';
import { getTodayString, getTripDurationDays, validateTripForm } from '../../utils/tripHelpers';

const TRANSPORT_OPTIONS = ['Bus', 'Car', 'Van', 'Flight'];

export default function TripForm({
  destinations,
  initialTrip,
  preselectedDestinationId,
  onSave,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    title: '',
    destinationId: preselectedDestinationId || destinations[0]?.id || '',
    startDate: getTodayString(),
    endDate: getTodayString(),
    travellers: 4,
    budget: '',
    transport: 'Van',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialTrip) {
      setFormData({
        title: initialTrip.title,
        destinationId: initialTrip.destinationId,
        startDate: initialTrip.startDate,
        endDate: initialTrip.endDate,
        travellers: initialTrip.travellers,
        budget: initialTrip.budget,
        transport: initialTrip.transport,
        notes: initialTrip.notes || '',
      });
    } else if (preselectedDestinationId) {
      setFormData((prev) => ({ ...prev, destinationId: preselectedDestinationId }));
    }
  }, [initialTrip, preselectedDestinationId]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateTripForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      ...(initialTrip ? { id: initialTrip.id } : {}),
      title: formData.title.trim(),
      destinationId: formData.destinationId,
      startDate: formData.startDate,
      endDate: formData.endDate,
      travellers: Number(formData.travellers),
      budget: Number(formData.budget),
      transport: formData.transport,
      notes: formData.notes.trim(),
    });
  };

  const durationDays = getTripDurationDays(formData.startDate, formData.endDate);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {initialTrip ? 'Edit Trip Details' : 'Plan a New Trip'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            All fields with * are required. Trips can be up to 10 days long.
          </p>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close trip form"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Title */}
        <div>
          <label htmlFor="trip-title" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Trip Title *
          </label>
          <input
            id="trip-title"
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Semester Break Hunza Tour"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          {errors.title && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.title}</p>}
        </div>

        {/* Destination */}
        <div>
          <label htmlFor="trip-destination" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Destination *
          </label>
          <select
            id="trip-destination"
            value={formData.destinationId}
            onChange={(e) => handleChange('destinationId', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            {destinations.map((dest) => (
              <option key={dest.id} value={dest.id}>
                {dest.name} ({dest.region})
              </option>
            ))}
          </select>
          {errors.destinationId && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.destinationId}</p>
          )}
        </div>

        {/* Start Date */}
        <div>
          <label htmlFor="trip-start" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Start Date *
          </label>
          <input
            id="trip-start"
            type="date"
            min={getTodayString()}
            value={formData.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          {errors.startDate && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.startDate}</p>
          )}
        </div>

        {/* End Date */}
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor="trip-end" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              End Date *
            </label>
            {durationDays > 0 && (
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {durationDays} {durationDays === 1 ? 'day' : 'days'}
              </span>
            )}
          </div>
          <input
            id="trip-end"
            type="date"
            min={formData.startDate || getTodayString()}
            value={formData.endDate}
            onChange={(e) => handleChange('endDate', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          {errors.endDate && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.endDate}</p>}
        </div>

        {/* Travellers */}
        <div>
          <label htmlFor="trip-travellers" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Number of Travellers (1–20) *
          </label>
          <input
            id="trip-travellers"
            type="number"
            min="1"
            max="20"
            value={formData.travellers}
            onChange={(e) => handleChange('travellers', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          {errors.travellers && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.travellers}</p>
          )}
        </div>

        {/* Total Budget */}
        <div>
          <label htmlFor="trip-budget" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Total Budget (PKR) *
          </label>
          <input
            id="trip-budget"
            type="number"
            min="1"
            step="100"
            value={formData.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
            placeholder="e.g., 60000"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          {errors.budget && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.budget}</p>}
        </div>

        {/* Transport */}
        <div className="sm:col-span-2">
          <label htmlFor="trip-transport" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Transport Mode
          </label>
          <select
            id="trip-transport"
            value={formData.transport}
            onChange={(e) => handleChange('transport', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            {TRANSPORT_OPTIONS.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div className="sm:col-span-2">
          <label htmlFor="trip-notes" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Trip Notes (Optional)
          </label>
          <textarea
            id="trip-notes"
            rows="2"
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Pickup point, hotel booking details, emergency contacts..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
        >
          {initialTrip ? <Save className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
          <span>{initialTrip ? 'Save Changes' : 'Create Trip'}</span>
        </button>
      </div>
    </form>
  );
}
