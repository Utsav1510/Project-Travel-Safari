import './App.css';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Hero from "./components/hero.js";

import Weather from "./components/weather/App.js"

import  Facilities from "./components/secondpg.js";
import { BrowserRouter,Route,Routes,useLocation } from 'react-router-dom';
// import Aos from "aos"
import "./fonts/TheBeast.otf"
import Feedbackform from './components/feedback';
import Middle from './components/middle';
import './Wform.js'
import Music from "./components/Second page/music player/mp.js"

function RouteAnimations() {
  const { pathname } = useLocation();
  useEffect(() => {
    AOS.init({ once: true, disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches });
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => AOS.refreshHard());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  return null;
}

function App() {
  return (
    



    <BrowserRouter>
    <RouteAnimations />
    <Routes>
      <Route path="/" element={<><Navbar /> <Hero /> <Middle /><Footer /></>}></Route>
      <Route path="/second" element ={<><Navbar /><div className='bet'></div> <div className='weather-page'><Weather /></div><Facilities/> <Footer /></>}></Route>
      <Route path="/music" element={<Music />}></Route>
      <Route path="/maps" element={<></>}></Route>
      <Route path="/feedback" element={<div className='feedback-page'><Feedbackform/></div>}></Route>
    </Routes>


    
    </BrowserRouter>
  );
}

export default App;
