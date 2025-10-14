import { useState } from "react";
import Navbar from "./assets/components/Navbar/Navbar";
import "./App.css";
import Background from "./assets/image/Background.svg";
import Home from "./pages/Home/Home";
import Types from "./pages/Types/Types";
import Vehicle from "./pages/Vehicle/Vehicle";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About/About";
import Choose from "./pages/Choose/Choose";
import Users from "./pages/Users/Users";
import Footer from "./assets/components/Footer/Footer";
import NotFound from "./pages/NotFound/NotFound";
function App() {


  return (
    <div className="app">
      <Navbar />
      <Home />
      <Types />
      <Vehicle />
      <About />
      <Choose />
      <Users />
      <Footer />
      <NotFound/>
      <Router>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/navbar" element={<Navbar />} />
          <Route path="/types" element={<Types />} />
          <Route path="/vehicle" element={<Vehicle />} />
          <Route path="/choose" element={<Choose />} />
          <Route path="/users" element={<Users />} />
          <Route path="/footer" element={<Footer />} />
             <Route path="/*" element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
