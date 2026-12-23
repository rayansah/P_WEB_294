import { createRouter, createWebHistory } from 'vue-router'
import BooksView from '@/views/BooksView.vue'
import HomeView from '@/views/HomeView.vue'
import EditBookView from '@/views/EditBookView.vue'
import AddBookView from '@/views/AddBookView.vue'
import DeleteBookView from '@/views/DeleteBookView.vue'
import LoginView from '@/views/LoginView.vue'
import MyBooksView from '@/services/MyBooksView.vue'
import ProfileView from '@/views/ProfileView.vue'
import RegisterView from '@/views/RegisterView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/books',
      name: 'books',
      component: BooksView,
    },
    {
      path: '/books/:id',
      name: 'book-detail',
      component: () => import('../views/BookDetailView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/books/:id/edit',
      name: 'edit-book',
      component: EditBookView,
      meta: { requiresAuth: true },
    },
    {
      path: '/book/add',
      name: 'add-book',
      component: AddBookView,
      meta: { requiresAuth: true },
    },
    {
      path: '/book/:id/delete',
      name: 'delete-book',
      component: DeleteBookView,
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/my-books',
      name: 'my-books',
      component: MyBooksView,
      meta: { requiresAuth: true },
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView,
    },
    {
      path: '/users/:id',
      name: 'user-profile',
      component: ProfileView,
      meta: { requiresAuth: true },
    },
  ],
})

// Rediriger les visiteurs vers la connexion si nécessaire
router.beforeEach((to) => {
  const token = sessionStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    return { name: 'login' }
  }
})

export default router
