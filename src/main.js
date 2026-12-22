import { createApp } from 'vue'
import App from './App.vue'
import { vVoronoi } from './lib/voronoi/directive.js'
import './style.css'

createApp(App).directive('voronoi', vVoronoi).mount('#app')
