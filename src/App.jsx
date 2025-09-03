import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Component/NavBar";
import Home from "./Component/Home";
import Weather from "./Component/Weather";
import About from "./Component/About";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
