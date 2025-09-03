import React from "react";
import { FaCloud } from "react-icons/fa";

function About() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-sky-100 via-white to-sky-50 p-8 overflow-hidden">

      <div className="absolute inset-0 bg-[url('https://i.ibb.co/2s8r8Jj/clouds.png')] bg-cover bg-no-repeat opacity-20 pointer-events-none"></div>

      <div className="absolute top-10 left-12 text-sky-300 text-6xl opacity-70 animate-[float_6s_ease-in-out_infinite]">
        <FaCloud />
      </div>
      <div className="absolute top-40 right-20 text-gray-400 text-7xl opacity-40 animate-[float_8s_ease-in-out_infinite]">
        <FaCloud />
      </div>
      <div className="absolute bottom-24 left-24 text-sky-300 text-8xl opacity-40 animate-[float_10s_ease-in-out_infinite]">
        <FaCloud />
      </div>

      <div className="relative max-w-4xl mx-auto space-y-10">

        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-sky-700 mb-4">
            About This Weather App 🌤
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed">
            This Weather App is built using{" "}
            <span className="font-semibold text-sky-600">React</span> and{" "}
            <span className="font-semibold text-sky-600">Redux Toolkit</span> to
            demonstrate how modern web applications manage state and UI
            efficiently. Instead of relying on external APIs, the app uses{" "}
            <em className="text-sky-500">mock data</em> to keep things simple and
            focused on frontend logic.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-sky-400">
          <h2 className="text-2xl font-bold text-sky-700 mb-3">✨ Features</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Search weather by city name (mock data).</li>
            <li>
              Clean routing with <strong>React Router</strong>.
            </li>
            <li>
              Global state management with <strong>Redux Toolkit</strong>.
            </li>
            <li>Reusable and modular component structure.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-yellow-400">
          <h2 className="text-2xl font-bold text-yellow-600 mb-3">
            💡 Why This App?
          </h2>
          <p className="text-gray-700 leading-relaxed">
            The main goal of this project is to practice building a structured
            React app with Redux, routing, and component reusability. It’s a{" "}
            <span className="font-medium text-yellow-600">
              beginner-friendly project
            </span>{" "}
            that can later be upgraded to use real weather APIs, animations, and
            advanced UI styling.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-400">
          <h2 className="text-2xl font-bold text-green-600 mb-3">
            🚀 Future Improvements
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Integrate real-time weather APIs (like OpenWeather).</li>
            <li>Add a 5-day forecast with charts.</li>
            <li>Show current location weather using GPS.</li>
            <li>Improve UI with TailwindCSS or Material UI.</li>
          </ul>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 italic">
          Built with ❤️ using React + Redux Toolkit.
        </p>
      </div>
    </div>
  );
}

export default About;
