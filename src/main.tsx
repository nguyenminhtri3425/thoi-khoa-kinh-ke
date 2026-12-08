import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import '@fontsource/noto-serif/600.css';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/400-italic.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import App from './App';
import { loadHidden } from './lib/hidden';
import { loadFromSheet } from './lib/remote';
import { touchVisit } from './lib/progress';
import './styles.css';

(import.meta.env.VITE_TARGET === 'gas' ? loadFromSheet() : loadHidden()).finally(() => {
  touchVisit();
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      {import.meta.env.VITE_ROUTER === 'hash' || import.meta.env.VITE_TARGET === 'gas' ? (
        <HashRouter>
          <App />
        </HashRouter>
      ) : (
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
          <App />
        </BrowserRouter>
      )}
    </StrictMode>,
  );
});
