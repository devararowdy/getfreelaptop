// This file contains the main JavaScript logic for the application. 
// It initializes the application and handles interactions.

import { renderPosts } from './components/post.js';
import { setupModal } from './components/modal.js';
import sampleData from './data/sample.json';

document.addEventListener('DOMContentLoaded', () => {
    renderPosts(sampleData);
    setupModal();
});