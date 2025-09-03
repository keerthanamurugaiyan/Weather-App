import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-md px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">

        <h1 className="text-xl font-bold tracking-wide">
          🌤️ WeatherApp
        </h1>

        <div className="space-x-6">
          <Link to="/" className="hover:text-yellow-400 transition duration-300" > Home </Link>
          <Link to="/weather" className="hover:text-yellow-400 transition duration-300" > Weather </Link>
          <Link to="/about" className="hover:text-yellow-400 transition duration-300"> About </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
