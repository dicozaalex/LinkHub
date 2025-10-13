<template>
  <!-- Modal Overlay -->
  <div 
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title" 
    role="dialog" 
    aria-modal="true"
  >
    <!-- Background overlay -->
    <div 
      class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0"
    >
      <div 
        class="fixed inset-0 bg-gray-500 bg-opacity-75 dark:bg-gray-900 dark:bg-opacity-75 transition-opacity"
        @click="$emit('close')"
      ></div>

      <!-- This element is to trick the browser into centering the modal contents. -->
      <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

      <!-- Modal panel -->
      <div 
        class="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-sm sm:w-full sm:p-6"
      >
        <!-- Close button -->
        <div class="absolute top-0 right-0 pt-4 pr-4">
          <button
            type="button"
            @click="$emit('close')"
            class="bg-white dark:bg-gray-800 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <span class="sr-only">Close</span>
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Modal content -->
        <div class="sm:flex sm:items-start">
          <div class="mt-3 text-center sm:mt-0 sm:text-left w-full">
            <!-- Header -->
            <div class="mb-6">
              <h3 class="text-2xl font-bold text-gray-900 dark:text-white" id="modal-title">
                Create your account
              </h3>
              <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Join LinkHub and start sharing your links
              </p>
            </div>

            <!-- Registration Form -->
            <form @submit.prevent="handleSubmit" class="space-y-4">
              <!-- Error message -->
              <div v-if="apiError" class="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {{ apiError }}
              </div>

              <!-- Success message -->
              <div v-if="successMessage" class="p-3 bg-green-100 border border-green-400 text-green-700 rounded">
                {{ successMessage }}
              </div>
              <!-- Name Field -->
              <div>
                <label for="fullName" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Full Name
                </label>
                <div class="mt-1">
                  <input
                    id="fullName"
                    v-model="fullName"
                    name="fullName"
                    type="text"
                    autocomplete="name"
                    required
                    class="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white sm:text-sm"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <!-- Email Field -->
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <div class="mt-1">
                  <input
                    id="email"
                    v-model="email"
                    name="email"
                    type="email"
                    autocomplete="email"
                    required
                    class="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white sm:text-sm"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <!-- Password Field -->
              <div>
                <label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <div class="mt-1">
                  <input
                    id="password"
                    v-model="password"
                    name="password"
                    type="password"
                    autocomplete="new-password"
                    required
                    class="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white sm:text-sm"
                    placeholder="Create a password"
                  />
                </div>
                <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Must be at least 8 characters long
                </p>
              </div>

              <!-- Confirm Password Field -->
              <div>
                <label for="confirmPassword" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Confirm Password
                </label>
                <div class="mt-1">
                  <input
                    id="confirmPassword"
                    v-model="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autocomplete="new-password"
                    required
                    class="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white sm:text-sm"
                    placeholder="Confirm your password"
                    :class="{ 'border-red-500 dark:border-red-400': passwordMismatch }"
                  />
                </div>
                <p v-if="passwordMismatch" class="mt-1 text-xs text-red-600 dark:text-red-400">
                  Passwords do not match
                </p>
              </div>

              <!-- Terms and Conditions -->
              <div class="flex items-start">
                <div class="flex items-center h-5">
                  <input
                    id="terms"
                    v-model="acceptTerms"
                    name="terms"
                    type="checkbox"
                    required
                    class="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700"
                  />
                </div>
                <div class="ml-3 text-sm">
                  <label for="terms" class="text-gray-600 dark:text-gray-400">
                    I agree to the
                    <a href="#" class="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
                      Terms of Service
                    </a>
                    and
                    <a href="#" class="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
                      Privacy Policy
                    </a>
                  </label>
                </div>
              </div>

              <!-- Submit Button -->
              <div>
                <button
                  type="submit"
                  :disabled="isLoading || !isFormValid"
                  class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors"
                >
                  <span v-if="isLoading" class="absolute left-0 inset-y-0 flex items-center pl-3">
                    <svg class="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </span>
                  {{ isLoading ? 'Creating account...' : 'Create Account' }}
                </button>
              </div>
            </form>

            <!-- Divider -->
            <div class="mt-6">
              <div class="relative">
                <div class="absolute inset-0 flex items-center">
                  <div class="w-full border-t border-gray-300 dark:border-gray-600" />
                </div>
                <div class="relative flex justify-center text-sm">
                  <span class="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">Or</span>
                </div>
              </div>
            </div>

            <!-- Switch to Login -->
            <div class="mt-6 text-center">
              <p class="text-sm text-gray-600 dark:text-gray-400">
                Already have an account?
                <button
                  type="button"
                  @click="$emit('switchToLogin')"
                  class="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 focus:outline-none focus:underline"
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'

defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
})

const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const acceptTerms = ref(false)
const isLoading = ref(false)
const emit = defineEmits(['close', 'switchToLogin'])
const apiError = ref(null)
const successMessage = ref('')

const resetForm = async () => {
    fullName.value = ''
    email.value = ''
    password.value = ''
    confirmPassword.value = ''
    acceptTerms.value = false
    apiError.value = null
    successMessage.value = ''
}

const passwordMismatch = computed(() => {
  return confirmPassword.value && password.value !== confirmPassword.value
})

const isFormValid = computed(() => {
  return fullName.value && 
         email.value && 
         password.value && 
         password.value.length >= 8 &&
         password.value === confirmPassword.value && 
         acceptTerms.value
})

const handleSubmit = async () => {
  if (!isFormValid.value) return

  isLoading.value = true
  apiError.value = null
  successMessage.value = ''

  try {
    const response = await axios.post('http://localhost:8080/auth/register', {
      email: email.value,
      password: password.value,
      fullName: fullName.value,
    })
    
    console.log('Registration successful:', response.data)
    successMessage.value = response.data.message || 'Registration successful! Please check your email to verify your account.'
    
    // Close modal after 2 seconds
    setTimeout(() => {
      emit('close');
      resetForm();
    }, 2000);
    
  } catch (error) {
    if (error.response) {
      apiError.value = error.response.data?.error || 'Registration failed. Please try again.';
    } else if (error.request) {
      apiError.value = 'Could not connect to the server. Please check your connection or try again later.';
    } else {
      apiError.value = 'An unexpected error occurred. Please try again.';
    }
    console.error('Registration error:', error);

  } finally {
    isLoading.value = false
  }
}
</script>