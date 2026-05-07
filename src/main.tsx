import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { WeatherProvider } from './context/WeatherProvider';
import 'leaflet/dist/leaflet.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WeatherProvider>
      <App />
    </WeatherProvider>
  </StrictMode>,
);
