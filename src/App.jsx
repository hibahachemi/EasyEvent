import React ,{useState} from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './Component/Navbar';
import HeroSection from './Component/HeroSection';
import  Speakers from './Component/Speakers';
import Form from './Component/Form';
import CountdownTimer from './Component/CountdownTimer';
import Schedule from './Component/Schedule';
import Footer from './Component/Footer';
import './index.css';


function App() {
  const [theme,setTheme] = useState('light');
  return (
    <div class={`container ${theme}`}>


      <Router>
      <Navbar theme={theme} setTheme={setTheme}/>
       <Routes>
        <Route path="/Form" element={<Form />} />
       </Routes>
      </Router> 
      <HeroSection />
      <Schedule />
      <Speakers/>
      <Form />
      <CountdownTimer />
      <Footer />
      







    </div>
  )
}

export default App
