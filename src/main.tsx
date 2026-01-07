import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

// Remove loading state from root element
const rootElement = document.getElementById('root')!;

// Add loaded class after a short delay to prevent FOUC
setTimeout(() => {
  rootElement.classList.add('loaded');
}, 100);

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
