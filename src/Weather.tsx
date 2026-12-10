import React, { useState } from "react";
import axios from "axios";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    let apiKey = "b7e8abaf42bf72f0e1ea902od4ebtd03";
    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${encodeURIComponent(
      city.trim()
    )}&key=${apiKey}&units=metric`;

    setLoading(true);
    setError("");
    setWeather(null);

    axios
      .get(apiUrl)
      .then((response) => {
        setWeather(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(
          error.response?.data?.message ||
            "Unable to load weather. Check your API key."
        );
        setLoading(false);
      });
  }

  return (
    <div className="Weather">
      <h1>Weather App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Enter a city..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {weather && (
        <div className="WeatherResult">
          <h2>{weather.city}</h2>

          <img
            src={weather.condition.icon_url}
            alt={weather.condition.description}
          />

          <div className="temperature">
            {Math.round(weather.temperature.current)}°C
          </div>

          <ul>
            <li>{weather.condition.description}</li>
            <li>Humidity: {weather.temperature.humidity}%</li>
            <li>Wind: {Math.round(weather.wind.speed)} km/h</li>
          </ul>
        </div>
      )}
    </div>
  );
}
