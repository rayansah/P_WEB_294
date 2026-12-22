import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:3333',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Connexion et sauvegarde du token
export const findUser = async (pseudo, password) => {
  const response = await apiClient.post('/api/login', {
    pseudo,
    password,
  })

  sessionStorage.setItem('token', response.data.token)

  return response
}

// Déconnexion
export const logout = async () => {
  const token = sessionStorage.getItem('token')

  await apiClient.post(
    '/api/logout',
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  )

  sessionStorage.removeItem('token')
  sessionStorage.removeItem('user')
}
export const register = (user) => {
  return apiClient.post('/api/register', user)
}
