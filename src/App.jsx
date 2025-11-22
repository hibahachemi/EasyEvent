import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EventCard from './Component/EventCard';
import Navbar from './Component/Navbar';
import Event from './Pages/Event';
import Formulaire from './Pages/Formulaire';
import Home from './Pages/Home';
import './App.css';

function App() {
  return (
    <>
      <h2><strong>Welcome🤗</strong></h2>
     
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Event />} />
          <Route path="/formulaire" element={<Formulaire />} />
        </Routes>
     
      <EventCard />
      <Event />
      <Formulaire />
      <Home />
     </Router>



    </>
  )
}

export default App
