export function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTripDurationDays(startDate, endDate) {
  if (!startDate || !endDate) return 0;
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const diffMs = end - start;
  return Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
}

export function getTripStatus(startDate, endDate) {
  const today = getTodayString();
  if (today < startDate) return 'Upcoming';
  if (today > endDate) return 'Completed';
  return 'Ongoing';
}

export function validateTripForm(formData) {
  const errors = {};
  const today = getTodayString();

  if (!formData.title || formData.title.trim().length < 3) {
    errors.title = 'Trip title must be at least 3 characters long.';
  }

  if (!formData.destinationId) {
    errors.destinationId = 'Please select a destination.';
  }

  if (!formData.startDate) {
    errors.startDate = 'Start date is required.';
  } else if (formData.startDate < today) {
    errors.startDate = 'Start date cannot be in the past.';
  }

  if (!formData.endDate) {
    errors.endDate = 'End date is required.';
  } else if (formData.startDate && formData.endDate < formData.startDate) {
    errors.endDate = 'End date must be on or after the start date.';
  } else if (formData.startDate && getTripDurationDays(formData.startDate, formData.endDate) > 10) {
    errors.endDate = 'Trip cannot be more than 10 days long.';
  }

  const travellers = Number(formData.travellers);
  if (!Number.isInteger(travellers) || travellers < 1 || travellers > 20) {
    errors.travellers = 'Number of travellers must be between 1 and 20.';
  }

  const budget = Number(formData.budget);
  if (Number.isNaN(budget) || budget <= 0) {
    errors.budget = 'Total budget (PKR) must be greater than 0.';
  }

  return errors;
}

export function getWeatherPackingSuggestions(dailyForecast) {
  if (!dailyForecast || !dailyForecast.time) return [];

  const suggestions = new Set();
  const daysCount = Math.min(dailyForecast.time.length, 7);

  for (let i = 0; i < daysCount; i++) {
    if ((dailyForecast.snowfall_sum?.[i] ?? 0) > 0) {
      suggestions.add('Snow boots');
      suggestions.add('Winter gloves');
    }
    if ((dailyForecast.precipitation_probability_max?.[i] ?? 0) >= 60) {
      suggestions.add('Umbrella');
      suggestions.add('Raincoat');
    }
    if ((dailyForecast.temperature_2m_min?.[i] ?? 10) <= 0) {
      suggestions.add('Thermal wear');
    }
    if ((dailyForecast.wind_speed_10m_max?.[i] ?? 0) >= 40) {
      suggestions.add('Windproof jacket');
    }
  }

  return Array.from(suggestions);
}