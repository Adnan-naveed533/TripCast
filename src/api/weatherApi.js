const FORECAST_BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export async function fetchDestinationWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code,wind_speed_10m',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,snowfall_sum,wind_speed_10m_max',
    timezone: 'Asia/Karachi',
    forecast_days: '16',
  });

  const response = await fetch(`${FORECAST_BASE_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Weather API error (${response.status}): Unable to fetch forecast.`);
  }
  return response.json();
}

export async function searchPlaces(placeName) {
  const trimmed = placeName.trim();
  if (!trimmed) return [];

  const params = new URLSearchParams({
    name: trimmed,
    count: '5',
  });

  const response = await fetch(`${GEOCODING_BASE_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Geocoding API error (${response.status}): Unable to search places.`);
  }

  const data = await response.json();
  return data.results || [];
}