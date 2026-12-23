import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:3333',
  headers: {
    Accept: 'application/json',
  },
})

// Ajouter automatiquement le token aux requêtes
apiClient.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Récupérer tous les livres
export const getBooks = () => {
  return apiClient.get('/books')
}

// Récupérer un livre
export const getBook = (id) => {
  return apiClient.get(`/books/${id}`)
}

// Modifier un livre
export const updateBook = (id, book) => {
  return apiClient.put(`/books/${id}`, book)
}

// Ajouter un livre
export const addBook = (book) => {
  return apiClient.post('/books', book)
}

// Supprimer un livre
export const deletBook = (id) => {
  return apiClient.delete(`/books/${id}`)
}

// Utiliser le service d'authentification
export { findUser } from './Authservice.js'

// Récupérer les commentaires
export const getComments = (bookId) => {
  return apiClient.get('/comments', { params: { bookId } })
}

// Ajouter un commentaire
export const addComment = (comment) => {
  return apiClient.post('/comments', comment)
}
export const getCategories = () => {
  return apiClient.get('/categories')
}

export const findOrCreateAuthor = (author) => {
  return apiClient.post('/authors', author)
}
export const getRatings = (bookId) => {
  return apiClient.get('/ratings', { params: { bookId } })
}

export const addRating = (rating) => {
  return apiClient.post('/ratings', rating)
}
export const getFavorites = () => {
  return apiClient.get('/favorites')
}

export const addFavorite = (bookId) => {
  return apiClient.post('/favorites', { bookId })
}

export const removeFavorite = (bookId) => {
  return apiClient.delete(`/favorites/${bookId}`)
}
export const getUserProfile = (id) => {
  return apiClient.get(`/users/${id}`)
}
