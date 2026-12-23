import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Fonts (ASSETS.md): two variable families; the browser downloads only the latin files this page uses.
import '@fontsource-variable/chivo/wght.css';
import '@fontsource-variable/chivo-mono/wght.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import './styles/booking.css';
import { App } from './App';
import { engine } from './lib/engine';
import type { DemoEngine } from './demo/engine';

if (__BOOKING_DEMO__) void import('./demo/engine/DemoBar').then((m) => m.mountDemoBar(engine as DemoEngine, 'site'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
