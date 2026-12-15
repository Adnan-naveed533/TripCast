import { Mountain, MapPin, Wind, ArrowRight } from 'lucide-react';
import WeatherIcon from '../common/WeatherIcon';
import { getWeatherInfo } from '../../utils/weatherHelpers';

export default function DestinationCard({ destination, weather, onSelect }) {
  const current = weather?.current;
  const weatherInfo = current ? getWeatherInfo(current.weather_code) : null;

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-600">
      <div>
        {/* Top Row: Name & Weather Icon */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {destination.name}
            </h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{destination.region}</span>
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
            {current ? (
              <WeatherIcon code={current.weather_code} className="h-6 w-6" />
            ) : (
              <Mountain className="h-5 w-5 text-slate-400" />
            )}
          </div>
        </div>

        {/* Live Temperature & Condition */}
        <div className="mt-5 flex items-baseline justify-between border-y border-slate-100 py-3.5 dark:border-slate-800">
          {current ? (
            <>
              <div>
                <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {Math.round(current.temperature_2m)}°C
                </span>
                <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {weatherInfo.label}
                </p>
              </div>
              <div className="text-right text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-medium">
                  <Wind className="h-3.5 w-3.5" />
                  {Math.round(current.wind_speed_10m)} km/h
                </span>
                <p className="mt-0.5">Elevation: {destination.elevation.toLocaleString()} m</p>
              </div>
            </>
          ) : (
            <div className="w-full py-1 text-xs text-slate-400">
              Weather unavailable — Elevation: {destination.elevation.toLocaleString()} m
            </div>
          )}
        </div>
      </div>

      {/* Action Button */}
      <button
        type="button"
        onClick={() => onSelect(destination)}
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-800 transition group-hover:bg-emerald-600 group-hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-emerald-600 dark:group-hover:text-white"
      >
        <span>7-Day Forecast & Advisories</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </article>
  );
}