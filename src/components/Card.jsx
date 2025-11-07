import React from "react";
import "./Card.css";

function Card({ weather }) {
  return (
    <div className="card">
      <h2>{w.name} <span>({w.sys.country})</span></h2>
      <h3>{weather.main.temp}°C</h3>
      <p>{weather.weather[0].description.toUpperCase()}</p>
      <img
        src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="weather icon"
      />
    </div>
  );
}

export default Card;
