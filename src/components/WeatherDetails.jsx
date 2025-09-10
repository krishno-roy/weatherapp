export default function WeatherDetails({ weather }) {
  return (
    <div className="grid grid-cols-3 gap-4 text-sm text-gray-700 mt-4">
      <div className="bg-gray-100 rounded-xl p-3 shadow">
        <p className="font-semibold">{weather.main.humidity}%</p>
        <p className="text-gray-500">Humidity</p>
      </div>
      <div className="bg-gray-100 rounded-xl p-3 shadow">
        <p className="font-semibold">{weather.wind.speed} m/s</p>
        <p className="text-gray-500">Wind</p>
      </div>
      <div className="bg-gray-100 rounded-xl p-3 shadow">
        <p className="font-semibold">{weather.main.pressure} hPa</p>
        <p className="text-gray-500">Pressure</p>
      </div>
    </div>
  );
}
