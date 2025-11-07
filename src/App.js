import { useState } from "react";
import "./App.css";
import logo from "./images/logo.png";

function App() {

  const [weatherList, setWeatherList] = useState([]);

  const [city, setCity] = useState("");

  const [error, setError] = useState(""); 

  
  const getWeather = async (cityName) => {
    const API_KEY = "8e23892a076a28c379dd3069633386a8";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&lang=tr&appid=${API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      
      const alreadyExists = weatherList.some(
        (w) => w.name.toLowerCase() === data.name.toLowerCase()
      );
      if (!alreadyExists) {
        setWeatherList((prev) => [...prev, data]);
        setError("")
      } else {
        setError("Bu şehir zaten listede var!");
      }
    } else {
      setError("Şehir bulunamadı!!!!!");
    }
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() !== "") {
      getWeather(city);
      setCity("");
    }
  };

  
  const removeCity = (name) => {
    setWeatherList((prev) => prev.filter((w) => w.name !== name));
  };

  return (
    <div className="app-container">
      <h1 className="title">Weather App</h1>

      
      <form onSubmit={handleSubmit} className="search-box">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search for a city"
        />
        <button type="submit">SEARCH</button>
      </form>
      {error && <p className="error-message">{error}</p>}

      
      <div className="card-container">
        {weatherList.length > 0 ? (
          weatherList.map((w, index) => (
            <div className="weather-card" key={index}>
              <div className="card-header">
                <h2>{w.name}, {w.sys.country}</h2> 
                <button className="delete-btn" onClick={() => removeCity(w.name)}>
                  X
                </button>
              </div>
              <h3>{w.main.temp.toFixed(1)}°C</h3>
              <p>{w.weather[0].description}</p>
              <img
                src={`http://openweathermap.org/img/wn/${w.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
            </div>
          ))
        ) : (
          <p className="no-city">Henüz şehir yok</p>
        )}
      </div>

      
      <footer>
        <span>Created by</span>
        <img src={logo} alt="logo" className="footer-logo" />
      </footer>
    </div>
  );
}

export default App;
