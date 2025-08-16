import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<div className="p-8">Men's Collection - Coming Soon</div>} />
          <Route path="/women" element={<div className="p-8">Women's Collection - Coming Soon</div>} />
          <Route path="/kids" element={<div className="p-8">Kids Collection - Coming Soon</div>} />
          <Route path="/new" element={<div className="p-8">New Arrivals - Coming Soon</div>} />
          <Route path="/sale" element={<div className="p-8">Sale Items - Coming Soon</div>} />
          <Route path="/about" element={<div className="p-8">About Us - Coming Soon</div>} />
          <Route path="/contact" element={<div className="p-8">Contact Us - Coming Soon</div>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;