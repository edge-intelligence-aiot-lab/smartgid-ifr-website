import { createRoot } from 'react-dom/client';
import 'lenis/dist/lenis.css';

import './styles/fonts.css';
import './styles/base.css';
import './styles/chrome.css';
import './styles/hero.css';
import './styles/manifesto.css';
import './styles/sessions.css';
import './styles/regulars.css';
import './styles/club.css';
import './styles/contact.css';
import './styles/platform.css';
import './styles/responsive.css';

import App from './App';

// No StrictMode: the scroll motion attaches to the rendered page once.
createRoot(document.getElementById('root')!).render(<App />);
