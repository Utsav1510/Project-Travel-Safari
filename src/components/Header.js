import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
export default function Header() {

  const routePath = useLocation();
  const onTop = () => {
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    onTop()
  }, [routePath]);
  

  
 
  return (
    <>
    <form>
      <div id='headers'data-aos="fade-right" data-aos-duration="1200" className='header'>
        <div className='form'>
          <div className="mb-3" data-aos="fade-up"  data-aos-delay="300" data-aos-duration="1200">
            <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
            <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
          </div>
          <div className="mb-3"data-aos="fade-up"  data-aos-delay="300" data-aos-duration="1200">
            <label htmlFor="travellerName" className="form-label">Name</label>
            <input type="text" className="form-control" id="travellerName" />
          </div>
          <div className="mb-3"data-aos="fade-up"  data-aos-delay="300" data-aos-duration="1200">
            <label htmlFor="travellerPhone" className="form-label">Mobile Number</label>
            <input type="tel" className="form-control" id="travellerPhone" />
          </div>
          <div className="mb-3"data-aos="fade-up"  data-aos-delay="300" data-aos-duration="1200">
            <label htmlFor="travellerLocation" className="form-label">Location</label>
            <input type="text" className="form-control" id="travellerLocation" />
          </div>
          
          <Link to="/second" >
                     <button type="button" className="btn btn-warning btn-rounded">Submit</button>
          </Link>
            
       

          
        </div>
        
      </div>
    </form>
</>
  )
  }


function Home() {
  return <h2>Home</h2>;
}
