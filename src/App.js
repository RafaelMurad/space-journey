import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Explore from "./components/Explore";
import NasaPhoto from "./components/NasaPhoto";
import MarsRover from "./components/MarsRover";
import SolarSystem from "./components/SolarSystem";

import "./App.css";

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/nasaphoto" element={<NasaPhoto />} />
          <Route path="/mars" element={<MarsRover />} />
          <Route path="/solarsystem" element={<SolarSystem />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
