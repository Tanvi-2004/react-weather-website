import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import Favorites from "./components/Favorites";
import useWeather from "./hooks/useWeather";
import { weatherBackgrounds } from "./components/background";

import "./App.css";

export default function App() {
  const [unit, setUnit] = useState(localStorage.getItem("unit") || "metric");
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );
  const [city, setCity] = useState("");
  const { weather, forecast, loading, error, fetchWeather } = useWeather(unit);

  useEffect(() => {
    
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeather(null, pos.coords.latitude, pos.coords.longitude);
      },
      () => {}
    );
  }, [unit]);
  
  useEffect(() => {
  if (weather && weather.weather && weather.weather[0]) {
    const condition = weather.weather[0].main; 
    document.body.style.backgroundImage =
      weatherBackgrounds[condition] || weatherBackgrounds.Clear;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.transition = "background-image 0.5s ease-in-out";
  }
}, [weather]);

  const toggleUnit = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);
    localStorage.setItem("unit", newUnit);
  };

  const addFavorite = (cityName) => {
    if (!favorites.includes(cityName)) {
      const updated = [...favorites, cityName];
      setFavorites(updated);
      localStorage.setItem("favorites", JSON.stringify(updated));
    }
  };

  const removeFavorite = (cityName) => {
    const updated = favorites.filter((fav) => fav !== cityName);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="app">
      <h1>Weather App</h1>
      <SearchBar onSearch={(c) => { setCity(c); fetchWeather(c); }} />
      <button onClick={toggleUnit}>
        Switch to {unit === "metric" ? "°F" : "°C"}
      </button>
      <Favorites
        favorites={favorites}
        onSelect={(c) => { setCity(c); fetchWeather(c); }}
        onRemove={removeFavorite}
      />
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {weather && (
        <WeatherCard
          weather={weather}
          unit={unit}
          onFavorite={() => addFavorite(weather.name)}
        />
      )}
      {forecast && <ForecastCard forecast={forecast} unit={unit} />}
    </div>
  );
}
