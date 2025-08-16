import { useState } from "react";

const API_KEY = 'e16a56a79a01dc70007ebdf58b421450'; 

export default function useWeather(unit) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (city, lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      let weatherRes;
      if (city) {
        weatherRes = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${API_KEY}`
        );
      } else {
        weatherRes = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
        );
      }
      const weatherData = await weatherRes.json();
      if (weatherData.cod !== 200) throw new Error(weatherData.message);
      setWeather(weatherData);

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${weatherData.name}&units=${unit}&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();
      const daily = forecastData.list
        .filter((_, i) => i % 8 === 0)
        .map((f) => ({
          date: new Date(f.dt * 1000).toLocaleDateString(),
          temp: f.main.temp,
          icon: f.weather[0].icon,
        }));
      setForecast(daily);
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  return { weather, forecast, loading, error, fetchWeather };
}
