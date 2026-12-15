import { ArrowLeft, CalendarPlus, Droplets, Snowflake, Wind, Mountain, MapPin } from 'lucide-react';
import WeatherIcon from '../common/WeatherIcon';
import AdvisoryBadge from './AdvisoryBadge';
import TemperatureChart from './TemperatureChart';
import DestinationMap from './DestinationMap';
import Loader from '../common/Loader';
import ErrorBanner from '../common/ErrorBanner';
import { getWeatherInfo, getDailyAdvisories } from '../../utils/weatherHelpers';

function formatForecastDate(isoDate) {
  const date = new Date(`${isoDate}T00:00:00`);
  return {
    full: date.toLocaleDateString('en-PK', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }),
    short: date.toLocaleDateString('en-PK', {
      month: 'short',
      day: 'numeric',
    }),
  };
}

export default function ForecastDetail({
  destination,
  weather,
  loading,
  error,
  onRetry,
  onBack,
  onPlanTrip,
}) {
  const daily = weather?.daily;

  const sevenDays = daily?.time
    ? daily.time.slice(0, 7).map((dateStr, idx) => {
        const formatted = formatForecastDate(dateStr);
        const weatherCode = daily.weather_code?.[idx] ?? 0;
        const maxTemp = Math.round(daily.temperature_2m_max?.[idx] ?? 0);
        const minTemp = Math.round(daily.temperature_2m_min?.[idx] ?? 0);
        const rainChance = Math.round(daily.precipitation_probability_max?.[idx] ?? 0);
        const snowfall = Number((daily.snowfall_sum?.[idx] ?? 0).toFixed(1));
        const maxWind = Math.round(daily.wind_speed_10m_max?.[idx] ?? 0);

        const badges = getDailyAdvisories({
          snowfall_sum: snowfall,
          precipitation_probability_max: rainChance,
          temperature_2m_min: daily.temperature_2m_min?.[idx] ?? 10,
          wind_speed_10m_max: maxWind,
        });

        return {
          dateStr,
          fullDate: formatted.full,
          shortDate: formatted.short,
          weatherCode,
          weatherLabel: getWeatherInfo(weatherCode).label,
          maxTemp,
          minTemp,
          rainChance,
          snowfall,
          maxWind,
          badges,
        };
      })
    : [];

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to destinations"
            className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              {destination.name} — 7-Day Forecast
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                {destination.region}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mountain className="h-3.5 w-3.5 text-emerald-600" />
                {destination.elevation.toLocaleString()} m elevation
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onPlanTrip(destination.id)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <CalendarPlus className="h-4 w-4" />
          <span>Plan a Trip Here</span>
        </button>
      </div>

      {error && <ErrorBanner message={error} onRetry={onRetry} />}

      {loading && sevenDays.length === 0 ? (
        <Loader message={`Loading 7-day forecast for ${destination.name}...`} />
      ) : (
        <>
          {/* Chart + Map Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {sevenDays.length > 0 && <TemperatureChart days={sevenDays} />}
            <DestinationMap destination={destination} />
          </div>

          {/* 7-Day Breakdown Cards (Responsive from 360px to 1366px without horizontal scroll) */}
          <section aria-labelledby="daily-advisories-heading" className="space-y-3">
            <h2
              id="daily-advisories-heading"
              className="text-lg font-bold text-slate-900 dark:text-white"
            >
              Daily Conditions & Travel Advisories
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sevenDays.map((day) => (
                <article
                  key={day.dateStr}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    {/* Date & Weather */}
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {day.fullDate}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {day.weatherLabel}
                        </p>
                      </div>
                      <WeatherIcon code={day.weatherCode} className="h-7 w-7" />
                    </div>

                    {/* Max / Min Temperatures */}
                    <div className="mt-3 flex items-baseline justify-between">
                      <div>
                        <span className="text-xs text-slate-500 dark:text-slate-400">Max / Min</span>
                        <p className="text-lg font-extrabold text-slate-900 dark:text-white">
                          <span className="text-orange-600 dark:text-orange-400">{day.maxTemp}°</span>
                          {' / '}
                          <span className="text-sky-600 dark:text-sky-400">{day.minTemp}°C</span>
                        </p>
                      </div>
                    </div>

                    {/* Metrics */}
                    <dl className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-xs dark:bg-slate-800/70">
                      <div>
                        <dt className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <Droplets className="h-3 w-3 text-blue-500" />
                          Rain
                        </dt>
                        <dd className="mt-0.5 font-semibold text-slate-800 dark:text-slate-100">
                          {day.rainChance}%
                        </dd>
                      </div>

                      <div>
                        <dt className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <Snowflake className="h-3 w-3 text-cyan-500" />
                          Snow
                        </dt>
                        <dd className="mt-0.5 font-semibold text-slate-800 dark:text-slate-100">
                          {day.snowfall} cm
                        </dd>
                      </div>

                      <div>
                        <dt className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <Wind className="h-3 w-3 text-amber-500" />
                          Wind
                        </dt>
                        <dd className="mt-0.5 font-semibold text-slate-800 dark:text-slate-100">
                          {day.maxWind} km/h
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Rule-Based Advisory Badges */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {day.badges.map((badge) => (
                      <AdvisoryBadge key={badge.type} type={badge.type} variant={badge.variant} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}