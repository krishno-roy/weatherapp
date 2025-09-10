export default function SearchBar({ city, setCity, fetchWeather }) {
  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
        className="flex-1 px-4 py-3 rounded-xl border border-gray-300 
                   focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-700"
      />
      <button
        onClick={fetchWeather}
        className="px-5 py-3 bg-indigo-500 text-white font-semibold 
                   rounded-xl shadow hover:bg-indigo-600 transition"
      >
        Go
      </button>
    </div>
  );
}
