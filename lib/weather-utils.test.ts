import { describe, expect, it } from "vitest";
import {
  getLocationMessage,
  getTemperatureMessage,
  getWeatherMessage,
} from "./weather-utils";

describe("getTemperatureMessage", () => {
  it("warns about freezing temperatures below 0°C", () => {
    expect(getTemperatureMessage(-5, "C")).toBe(
      "It's freezing at -5°C! Bundle up!"
    );
  });

  it("calls out pleasant temperatures between 20 and 30°C", () => {
    expect(getTemperatureMessage(24, "C")).toBe(
      "It's a pleasant 24°C. Enjoy the nice weather!"
    );
  });

  it("falls back to a plain reading for units other than Celsius", () => {
    expect(getTemperatureMessage(75, "F")).toBe("75°F");
  });
});

describe("getWeatherMessage", () => {
  it("maps a known condition to a friendly message, case-insensitively", () => {
    expect(getWeatherMessage("Rain")).toBe(
      "Don't forget your umbrella! It's raining."
    );
  });

  it("returns the raw description for unmapped conditions", () => {
    expect(getWeatherMessage("Hailstorm")).toBe("Hailstorm");
  });
});

describe("getLocationMessage", () => {
  it("labels the location as daytime during working hours", () => {
    expect(getLocationMessage("Karachi", 14)).toBe("Karachi During the Day");
  });

  it("labels the location as nighttime late in the evening", () => {
    expect(getLocationMessage("Karachi", 22)).toBe("Karachi at Night");
  });
});
