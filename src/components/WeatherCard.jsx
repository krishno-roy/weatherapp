export default function WeatherCard({ weather }) {
  return (
    <div className="text-center mt-6 space-y-4">
      <h2 className="text-2xl font-semibold text-white">
        {weather.name}, {weather.sys.country}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="Weather icon"
        className="mx-auto w-28 h-28 text-black"
      />

      <p className="text-5xl font-bold text-gray-900">
        {Math.round(weather.main.temp)}°C
      </p>

      <p className="text-lg capitalize text-white">
        {weather.weather[0].description}
      </p>
    </div>
  );
}
