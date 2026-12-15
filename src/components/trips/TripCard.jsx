import { Calendar, Users, Wallet, MapPin, Bus, Pencil, Trash2, CheckSquare } from 'lucide-react';
import { getTripStatus, getTripDurationDays } from '../../utils/tripHelpers';

const STATUS_STYLES = {
  Upcoming: 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950 dark:text-sky-200 dark:border-sky-800',
  Ongoing: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800',
  Completed: 'bg-slate-200 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
};

export default function TripCard({ trip, destinationName, onEdit, onDelete, onOpenPacking }) {
  const status = getTripStatus(trip.startDate, trip.endDate);
  const duration = getTripDurationDays(trip.startDate, trip.endDate);
  const budgetPerPerson = Math.round(trip.budget / trip.travellers);

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <span
              className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_STYLES[status]}`}
            >
              {status}
            </span>
            <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{trip.title}</h3>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(trip)}
              aria-label={`Edit ${trip.title}`}
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(trip)}
              aria-label={`Delete ${trip.title}`}
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <dl className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="font-semibold text-slate-800 dark:text-slate-100">{destinationName}</span>
            <span className="text-slate-400">•</span>
            <span className="inline-flex items-center gap-1">
              <Bus className="h-3.5 w-3.5" />
              {trip.transport}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              {trip.startDate} to {trip.endDate} ({duration} {duration === 1 ? 'day' : 'days'})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              {trip.travellers} {trip.travellers === 1 ? 'Traveller' : 'Travellers'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              Total: <strong>PKR {trip.budget.toLocaleString()}</strong> •{' '}
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                PKR {budgetPerPerson.toLocaleString()} / person
              </span>
            </span>
          </div>
        </dl>

        {trip.notes && (
          <p className="mt-3 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
            {trip.notes}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onOpenPacking(trip.id)}
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-600 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-300"
      >
        <CheckSquare className="h-3.5 w-3.5" />
        <span>Open Packing Checklist</span>
      </button>
    </article>
  );
}