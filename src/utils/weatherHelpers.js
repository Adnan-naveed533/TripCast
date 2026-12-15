export function getWeatherInfo(code) {
  if (code === 0) {
    return { label: 'Clear', iconName: 'Sun', color: 'text-amber-500' };
  }
  if (code >= 1 && code <= 3) {
    return { label: 'Partly Cloudy', iconName: 'CloudSun', color: 'text-sky-500' };
  }
  if (code === 45 || code === 48) {
    return { label: 'Fog', iconName: 'CloudFog', color: 'text-slate-400' };
  }
  if (code >= 51 && code <= 67) {
    return { label: 'Drizzle / Rain', iconName: 'CloudRain', color: 'text-blue-500' };
  }
  if (code >= 71 && code <= 77) {
    return { label: 'Snow', iconName: 'Snowflake', color: 'text-cyan-400' };
  }
  if (code >= 80 && code <= 82) {
    return { label: 'Rain Showers', iconName: 'CloudDrizzle', color: 'text-indigo-500' };
  }
  if (code === 85 || code === 86) {
    return { label: 'Snow Showers', iconName: 'CloudSnow', color: 'text-cyan-300' };
  }
  if (code >= 95 && code <= 99) {
    return { label: 'Thunderstorm', iconName: 'CloudLightning', color: 'text-purple-500' };
  }
  return { label: 'Cloudy', iconName: 'Cloud', color: 'text-slate-500' };
}

export function getDailyAdvisories({
  snowfall_sum = 0,
  precipitation_probability_max = 0,
  temperature_2m_min = 10,
  wind_speed_10m_max = 0,
}) {
  const badges = [];

  if (snowfall_sum > 0) {
    badges.push({
      type: 'Snow',
      variant: 'bg-cyan-100 text-cyan-800 border-cyan-300 dark:bg-cyan-950 dark:text-cyan-200 dark:border-cyan-800',
    });
  }
  if (precipitation_probability_max >= 60) {
    badges.push({
      type: 'Rain',
      variant: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-800',
    });
  }
  if (temperature_2m_min <= 0) {
    badges.push({
      type: 'Freezing',
      variant: 'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-950 dark:text-indigo-200 dark:border-indigo-800',
    });
  }
  if (wind_speed_10m_max >= 40) {
    badges.push({
      type: 'Strong wind',
      variant: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800',
    });
  }

  if (badges.length === 0) {
    badges.push({
      type: 'Good to travel',
      variant: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800',
    });
  }

  return badges;
}