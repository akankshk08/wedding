import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/great-vibes/400.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cinzel/400.css';
import '@fontsource/cinzel/600.css';
import './styles/base.css';
import './styles/scenes.css';
import './styles/effects.css';
import './styles/controls.css';
import { ErrorBoundary } from './components/ErrorBoundary';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
