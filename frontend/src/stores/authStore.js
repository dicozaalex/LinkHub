import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'
import router from '../router'

export const useAuthStore = defineStore('auth', () => {
    const user = ref(JSON.parse(localStorage.getItem('user')))
    const token = ref(localStorage.getItem('authToken'))

    const isAuthenticated = computed(() => !!token.value)

    /**
     * Sets the user and token in the store and localStorage
     * @param {string} newToken - The JWT from the API
     * @param {object} userData - The user object from the API
     */
    function setAuth(newToken, userData) {
        user.value = userData
        token.value = newToken
        localStorage.setItem('user', JSON.stringify(userData))
        localStorage.setItem('authToken', newToken)

        // Set the auth header for all future axios requests
        axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
    }

    /**
     * Clears auth state from the store and localStorage
     */
    function clearAuth() {
        user.value = null
        token.value = null
        localStorage.removeItem('user')
        localStorage.removeItem('authToken')
        delete axios.defaults.headers.common['Authorization']
    }

    /**
     * Handles the user login API call and state update
     * @param {string} email 
     * @param {string} password 
     */
    async function login(email, password) {
        try {
            const response = await axios.post('http://localhost:8080/auth/login', { email, password })
            const { access_token, user } = response.data
        
            setAuth(access_token, user)
            alert('Login successful!')
            router.push('/dashboard')

        } catch (error) {
            apiError.value = error.response?.data?.error || 'Login failed. Please check your credentials.'
            console.error('Login error:', apiError.value)
        } finally {
            loading.value = false
        }
    }

    function logout() {
        clearAuth()
        router.push('/')
    }
  
    return {
        user,
        token,
        isAuthenticated,
        login,
        logout,
    }
})