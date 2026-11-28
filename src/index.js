import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import MusicPlayer from './music/mp';
createRoot(document.getElementById('root')).render(<MusicPlayer />);
