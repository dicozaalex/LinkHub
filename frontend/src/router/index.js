import { createRouter, createWebHistory } from 'vue-router';
import PublicProfile from '../views/publicProfile.vue';
import Dashboard from '../views/dashboard.vue';

const routes = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
  },
  {
    path: '/:username', // This is a dynamic route
    name: 'PublicProfile',
    component: PublicProfile,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;