import { createApp, createSSRApp } from 'vue';
import './style.css';
import App from './App.vue';

const root = document.getElementById('app');
const createPortfolioApp = root.firstElementChild ? createSSRApp : createApp;
createPortfolioApp(App).mount(root);
