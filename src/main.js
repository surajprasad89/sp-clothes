import './styles/global.css';
import './styles/components.css';
import './styles/animations.css';

import './components/Header.js';
import './components/Footer.js';

import { initAnimations } from './utils/animations.js';
import { trackPageView } from './utils/analytics.js';

document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  trackPageView();
});
