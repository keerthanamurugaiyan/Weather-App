import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchWeather, clearWeather } from "../Redux/Slice";
import { FaCloud } from "react-icons/fa";

function Weather() {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();
  const { selected } = useSelector((state) => state.weather);

  const handleSearch = () => {
    if (city.trim() !== "") {
      dispatch(searchWeather(city));
    }
  };

  const handleClear = () => {
    setCity("");
    dispatch(clearWeather());
  };

  return (
    <div className="relative min-h-screen flex justify-center items-center bg-gradient-to-t from-blue-200 to-blue-200 px-4">

      <div className="bg-white/90 rounded-2xl mb-30 shadow-2xl p-8 max-w-lg w-full text-center border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
          ✨ Weather App
        </h2>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={city}
            placeholder="Enter city name"
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-blue-400 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold shadow hover:opacity-90"
          >
            Search
          </button>
          <button
            onClick={handleClear}
            className="bg-gradient-to-r from-red-400 to-red-600 text-white px-4 py-2 rounded-lg font-semibold shadow hover:opacity-90"
          >
            Clear
          </button>
        </div>

        {selected ? (
          <div className="bg-gradient-to-br from-blue-200 to-blue-400 p-6 rounded-xl shadow-md text-gray-900">
            <h3 className="text-xl font-semibold mb-3">{selected.city}</h3>
            <p>🌡 Temp: {selected.temp} °C</p>
            <p>☁ Condition: {selected.condition}</p>
            <p>💨 Wind: {selected.wind} m/s</p>
          </div>
        ) : (
          <p className="text-gray-600">No data found.</p>
        )}
      </div>

      <div className="absolute top-10 left-10 text-blue-300 text-5xl opacity-70">
        <FaCloud />
      </div>
      <div className="absolute top-20 right-12 text-gray-400 text-6xl opacity-40">
        <FaCloud />
      </div>
      <div className="absolute bottom-40 left-26 text-blue-300 text-7xl opacity-50">
        <FaCloud />
      </div>
    </div>
  );
}

export default Weather;
