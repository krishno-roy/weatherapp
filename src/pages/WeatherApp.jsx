import { useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import WeatherDetails from "../components/WeatherDetails";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "432df8ab2803c0c3f86e31dd09680fcf"; // Replace with OpenWeatherMap API key

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-black"
    >
      <div
        className="bg-gray-200/40 backdrop-blur-md shadow-2xl rounded-2xl p-6 
                      w-full max-w-md transition-all"
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-white">
          Weather App
        </h1>

        <SearchBar city={city} setCity={setCity} fetchWeather={fetchWeather} />

        {loading && (
          <p className="text-center text-gray-600 animate-pulse">
            Fetching weather...
          </p>
        )}
        {error && (
          <p className="text-center text-red-500 font-medium">{error}</p>
        )}

        {weather && (
          <>
            <WeatherCard weather={weather} />
            <WeatherDetails weather={weather} />
          </>
        )}
      </div>
    </div>
  );
}
