import { createRouter, createWebHistory } from 'vue-router';
import LandingPage from '../views/LandingPage.vue';
import Dashboard from '../views/dashboard.vue';
import PublicProfile from '../views/publicProfile.vue';
import LoginModal from '../components/LoginModal.vue';
import RegisterModal from '../components/RegisterModal.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: LandingPage,
  },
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