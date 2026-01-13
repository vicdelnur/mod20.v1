import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RecoilRoot } from 'recoil';
import App from './App.jsx';
import './index.css';

/**
 * Ponto de entrada da aplicação.
 * RecoilRoot envolve a aplicação para fornecer o contexto de estado global.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RecoilRoot>
      <App />
    </RecoilRoot>
  </StrictMode>
);
