import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import Home from "./components/Home";
import ProductDetail from "./components/ProductDetail";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/men" element={<div className="p-8">Men's Collection - Coming Soon</div>} />
            <Route path="/women" element={<div className="p-8">Women's Collection - Coming Soon</div>} />
            <Route path="/kids" element={<div className="p-8">Kids Collection - Coming Soon</div>} />
            <Route path="/new" element={<div className="p-8">New Arrivals - Coming Soon</div>} />
            <Route path="/sale" element={<div className="p-8">Sale Items - Coming Soon</div>} />
          </Routes>
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

export default App;