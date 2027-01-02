import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import App from './App';
import './styles/variables.css';
import './styles/global.css';
import './styles/components/header.css';
import './styles/pages/home.css';
import './styles/pages/contact.css';
import './styles/pages/history.css';
import './styles/pages/gallery.css';
import './styles/components/controls.css';
import './styles/components/cursor.css';
import './styles/pages/festivals.css';
import './styles/components/footer.css';
import './styles/polish.css';
import './styles/theme.css';
import './styles/premium.css';
import './styles/redesign.css';
import './styles/redesign2.css';
import './styles/redesign3.css';
import './styles/responsive.css';
import './styles/upgrade.css';
createRoot(document.getElementById('root')).render(
  <HelmetProvider><BrowserRouter><LanguageProvider><App /></LanguageProvider></BrowserRouter></HelmetProvider>
);
