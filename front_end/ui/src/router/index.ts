import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/pages/Login.vue'
import HomeView from '@/views/HomeView.vue'

const routes = [
  { 
    path: '/', 
    redirect: '/login'  // Redirect to login by default
  },
  { 
    path: '/login', 
    component: Login,
    name: 'Login'
  },
  { 
    path: '/home', 
    component: HomeView,
    name: 'Home'
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router