import { montarLayout } from './layout.js';

montarLayout('');

if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
