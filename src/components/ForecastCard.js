import React from "react";

export default function ForecastCard({ forecast, unit }) {
  return (
    <div className="forecast">
      {forecast.map((day, idx) => (
        <div key={idx} className="forecast-day">
          <p>{day.date}</p>
          <img
            src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
            alt="icon"
          />
          <p>{Math.round(day.temp)}° {unit === "metric" ? "C" : "F"}</p>
        </div>
      ))}
    </div>
  );
}
