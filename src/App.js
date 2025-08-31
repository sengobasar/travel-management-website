import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom"; // 
import Navbar from "./Components/Navbar/Navbar.jsx";
import Home from "./Components/Home/Home.jsx";
import Results from "./Components/Home/Results.jsx";
import Main from "./Components/Main/Main";
import About from "./Components/About";
import Shop from "./Components/Shop";
import Footer from "./Components/Footer/Footer.jsx";
import { FilterProvider } from "./Components/context/FilterContext";

import "./App.css";

const App = () => {
  return (
    <FilterProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<><Home /><Main /></>} /> {/* Home and Main together */}
        <Route path="/results" element={<Results />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
      <Footer />
    </FilterProvider>
  );
};

export default App;