import DestinationSearch from './DestinationSearch';
import DestinationCard from './DestinationCard';
import Loader from '../common/Loader';
import ErrorBanner from '../common/ErrorBanner';

export default function DestinationExplorer({
  destinations,
  weatherMap,
  loading,
  error,
  onRetry,
  onAddDestination,
  onSelectDestination,
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Destination Explorer
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Check live alpine conditions before planning your student trip.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Showing {destinations.length} {destinations.length === 1 ? 'destination' : 'destinations'}
        </span>
      </div>

      <DestinationSearch
        existingDestinations={destinations}
        onAddDestination={onAddDestination}
      />

      {error && <ErrorBanner message={error} onRetry={onRetry} />}

      {loading && Object.keys(weatherMap).length === 0 ? (
        <Loader message="Fetching live weather across Northern Areas..." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              weather={weatherMap[dest.id]}
              onSelect={onSelectDestination}
            />
          ))}
        </div>
      )}
    </div>
  );
}