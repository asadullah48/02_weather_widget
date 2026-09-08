// Pure, framework-free helpers for turning raw weather data into human-friendly
// copy. Extracted from components/weather-widget.tsx so they can be unit
// tested in isolation and reused elsewhere (e.g. a future forecast view).

/** Returns a contextual message for a temperature reading. */
export function getTemperatureMessage(temperature: number, unit: string): string {
  if (unit === "C") {
    if (temperature < 0) {
      return `It's freezing at ${temperature}°C! Bundle up!`;
    } else if (temperature < 10) {
      return `It's quite cold at ${temperature}°C. Wear warm clothes.`;
    } else if (temperature < 20) {
      return `The temperature is ${temperature}°C. Comfortable for a light jacket.`;
    } else if (temperature < 30) {
      return `It's a pleasant ${temperature}°C. Enjoy the nice weather!`;
    } else {
      return `It's hot at ${temperature}°C. Stay hydrated!`;
    }
  } else {
    // Placeholder for other temperature units (e.g., Fahrenheit)
    return `${temperature}°${unit}`;
  }
}

/** Returns a friendly message for a weather condition description. */
export function getWeatherMessage(description: string): string {
  switch (description.toLowerCase()) {
    case "sunny":
      return "It's a beautiful sunny day!";
    case "partly cloudy":
      return "Expect some clouds and sunshine.";
    case "cloudy":
      return "It's cloudy today.";
    case "overcast":
      return "The sky is overcast.";
    case "rain":
      return "Don't forget your umbrella! It's raining.";
    case "thunderstorm":
      return "Thunderstorms are expected today.";
    case "snow":
      return "Bundle up! It's snowing.";
    case "mist":
      return "It's misty outside.";
    case "fog":
      return "Be careful, there's fog outside.";
    default:
      return description; // Default to returning the description as-is
  }
}

/**
 * Returns a "<location> During the Day" / "<location> at Night" label.
 * `hour` (0-23) is injected rather than read from `Date` internally so the
 * function stays pure and testable; callers pass `new Date().getHours()`.
 */
export function getLocationMessage(location: string, hour: number): string {
  const isNight = hour >= 18 || hour < 6;
  return `${location} ${isNight ? "at Night" : "During the Day"}`;
}
