import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "a8736fb5d7928765a0668aef29c132b4";

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );
      const data = await res.json();

      if (data.cod === "404") {
        setError("Không tìm thấy thành phố");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("Có lỗi xảy ra");
    }
  };

  return (
    <div className="app">
      <h1>🌦 Weather App</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Nhập tên thành phố..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather">
          <h2>{weather.name}</h2>
          <p>🌡 {weather.main.temp}°C</p>
          <p>☁ {weather.weather[0].description}</p>
          <p>💧 Độ ẩm: {weather.main.humidity}%</p>
          <p>🌬 Gió: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;
