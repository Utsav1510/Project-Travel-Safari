import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);
  return (
    <nav className="safari-nav" aria-label="Main navigation">
      <Link className="safari-brand" to="/" onClick={close} aria-label="Travel Safari home">
        <img className="safari-logo" src={require('../assets/logo4.png')} alt="" />
        <img className="safari-wordmark" src={require('../assets/logo_head 2.png')} alt="Travel Safari" />
      </Link>
      <button type="button" className="safari-menu-toggle" aria-label="Toggle navigation" aria-expanded={open} aria-controls="safari-links" onClick={() => setOpen(!open)}>
        <i className={open ? 'fas fa-times' : 'fas fa-bars'} aria-hidden="true" />
      </button>
      <div id="safari-links" className={'safari-links' + (open ? ' is-open' : '')}>
        <Link to="/" onClick={close} aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
        <Link to="/second" onClick={close} aria-current={pathname === '/second' ? 'page' : undefined}>Destination Digging</Link>
        <Link to="/music" onClick={close}>Music Player</Link>
        <a href="https://www.booking.com/" onClick={close}>Bookings</a>
        <a href="#Footer" onClick={close}>Contact Us</a>
        <Link to="/feedback" onClick={close}>Feedback</Link>
        <div className="safari-nav-actions">
          <span className="safari-notification" aria-label="1 notification"><i className="fas fa-bell" aria-hidden="true" /><span>1</span></span>
          <img src="https://mdbcdn.b-cdn.net/img/new/avatars/2.webp" alt="Profile avatar" />
        </div>
      </div>
    </nav>
  );
}
