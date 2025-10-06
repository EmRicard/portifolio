import { createApp } from 'vue';
import App from './App.vue';
import './assets/main.css';
import router from './routes';

import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap';


const app = createApp(App);

app.use(router);

app.mount('#app');


