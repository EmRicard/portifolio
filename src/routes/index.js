
import { createRouter, createWebHistory } from 'vue-router';
const routes = [
     {
            path: '/',
            component: () => import('../views/HomeView.vue')
        },
        {
            path: '/contato',
            component: () => import('../views/ContatoView.vue')
        }

];


const router = createRouter({
        history: createWebHistory(),
        routes,
    });

    

export default router;

