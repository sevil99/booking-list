import { defineStore } from 'pinia'
import { useLocalStorage } from '../composables/useLocalStorage.js'
import { errorMessage } from '../services/api.js'
import { findUser } from '../services/authApi.js'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = useLocalStorage('booking-list-auth', false)

  async function login(username, password) {
    let user
    try {
      user = await findUser(username, password)
    } catch (error) {
      throw new Error(errorMessage(error))
    }

    if (!user) throw new Error('Неверный логин или пароль')
    isAuthenticated.value = true
  }

  function logout() {
    isAuthenticated.value = false
  }

  return { isAuthenticated, login, logout }
})
