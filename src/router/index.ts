import {createRouter, createWebHistory} from 'vue-router'
import PostsPage from '@/pages/PostsPage.vue'

const ParallelPage = () => import('@/pages/ParallelPage.vue') // lazy load

const routes = [
  {path: '/', name: 'Posts', component: PostsPage},
  {path: '/parallel', name: 'Parallel', component: ParallelPage}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
