import React from "react";

export default function WeatherCard({ weather, unit, onFavorite }) {
  return (
    <div className="weather-card">
      <h2>{weather.name}, {weather.sys.country}</h2>
      <p>{Math.round(weather.main.temp)}° {unit === "metric" ? "C" : "F"}</p>
      <p>{weather.weather[0].description}</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind: {Math.round(weather.wind.speed)} {unit === "metric" ? "m/s" : "mph"}</p>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="icon"
      />
      <button onClick={onFavorite}>Add to Favorites</button>
    </div>
  );
}
