import React from "react";
import { Link } from "react-router-dom";
import { FaCloud, FaCloudRain, FaSun } from "react-icons/fa";

function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 via-blue-200 to-blue-300 px-6 py-10 text-center overflow-hidden">

      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 flex items-center gap-3">
        Welcome to the Weather App <FaCloud className="text-blue-500" />
      </h1>

      <p className="text-lg md:text-xl text-gray-700 max-w-2xl leading-relaxed mb-10">
        Stay updated with the latest weather conditions in your city. <br />
        Built with <span className="font-semibold text-blue-700">React</span> +{" "}
        <span className="font-semibold text-blue-700">Redux Toolkit</span> for a
        smooth, simple experience.
      </p>

      <div className="mt-0 bg-white shadow-xl rounded-2xl p-8 w-full max-w-xl border border-gray-200">

        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
          ✨ What You Can Do
        </h2>
        <ul className="flex justify-center items-center gap-6 text-gray-600 text-lg flex-wrap">
          <li className="flex items-center gap-2">
            <FaCloud className="text-blue-400" /> 🔍 Search weather by city
          </li>
          <li className="flex items-center gap-2">
            <FaSun className="text-yellow-400" /> ⚡ Fast, responsive UI
          </li>
          <li className="flex items-center gap-2">
            <FaCloudRain className="text-blue-500" /> 🌎 Mock data with Redux
          </li>
          <li className="flex items-center gap-2">
            <FaCloud className="text-gray-500" /> 🚀 Beginner-friendly project
          </li>
        </ul>

      </div>

      <Link
        to="/weather"
        className="mt-8 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-lg rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
      >
        Check Weather
      </Link>

      <div className="absolute top-10 left-10 text-blue-300 text-5xl opacity-70">
        <FaCloud />
      </div>
      <div className="absolute top-20 right-12 text-gray-300 text-6xl opacity-60">
        <FaCloud />
      </div>
      <div className="absolute bottom-20 left-16 text-blue-200 text-7xl opacity-50">
        <FaCloud />
      </div>
    </div>
  );
}

export default Home;
