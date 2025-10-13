<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
    <header class="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex-shrink-0">
            <h1 class="text-2xl font-bold text-blue-600 dark:text-blue-400">LinkHub</h1>
          </div>
          
          <!-- Navigation Links -->
          <div class="hidden md:block">
            <div class="ml-10 flex items-center space-x-8">
              <a href="#features" class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors">Features</a>
              <a href="#pricing" class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors">Pricing</a>
            </div>
          </div>
          
          <!-- Action Buttons & Theme Toggle -->
          <div class="flex items-center space-x-4">
            <button
              @click="toggleDarkMode"
              class="p-2 rounded-md text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              <svg v-if="isDarkMode" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
              </svg>
            </button>
            
            <!-- Login Button -->
            <button
              @click="openLoginModal"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors"
            >
              Login
            </button>
            
            <!-- Sign Up Button -->
            <button
              @click="openRegisterModal"
              class="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Sign Up Free
            </button>
          </div>
        </div>
      </nav>
    </header>

    <!-- Hero Section -->
    <section class="pt-20 pb-16 sm:pt-24 sm:pb-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white">
            <span class="block">One Bio Link.</span>
            <span class="block text-blue-600 dark:text-blue-400">Infinite Possibilities.</span>
          </h1>
          <p class="mt-6 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Create a beautiful landing page for all your links. Share everything you create, curate, and sell from one simple link in bio.
          </p>
          <div class="mt-10">
            <button
              @click="openRegisterModal"
              class="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors transform hover:scale-105"
            >
              Claim Your LinkHub URL
            </button>
          </div>
        </div>
        
        <!-- Hero Image/Mockup -->
        <div class="mt-16 flex justify-center">
          <div class="relative max-w-lg mx-auto">
            <div class="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 shadow-2xl transform rotate-3">
              <div class="bg-white dark:bg-gray-800 rounded-xl p-6 transform -rotate-3">
                <div class="flex items-center space-x-3 mb-4">
                  <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <span class="text-blue-600 dark:text-blue-400 font-bold">JD</span>
                  </div>
                  <div>
                    <h3 class="font-semibold text-gray-900 dark:text-white">John Doe</h3>
                    <p class="text-gray-500 dark:text-gray-400 text-sm">@johndoe</p>
                  </div>
                </div>
                <div class="space-y-3">
                  <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 text-center">
                    <span class="text-gray-700 dark:text-gray-300">🌐 Portfolio</span>
                  </div>
                  <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 text-center">
                    <span class="text-gray-700 dark:text-gray-300">📱 Instagram</span>
                  </div>
                  <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 text-center">
                    <span class="text-gray-700 dark:text-gray-300">🎵 Spotify</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-16 bg-gray-50 dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
            Everything you need to grow your audience
          </h2>
          <p class="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">
            Powerful features to help you share your content and connect with your audience.
          </p>
        </div>

        <div class="mt-16 grid md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="text-center">
            <div class="flex justify-center">
              <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center">
                <svg class="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
                </svg>
              </div>
            </div>
            <h3 class="mt-6 text-xl font-semibold text-gray-900 dark:text-white">Unlimited Links</h3>
            <p class="mt-2 text-gray-500 dark:text-gray-400">
              Add as many links as you want. No limits, no restrictions. Share everything that matters to you.
            </p>
          </div>

          <!-- Feature 2 -->
          <div class="text-center">
            <div class="flex justify-center">
              <div class="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center">
                <svg class="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17v4a2 2 0 002 2h4a2 2 0 002-2v-4M7 17l-4-4"></path>
                </svg>
              </div>
            </div>
            <h3 class="mt-6 text-xl font-semibold text-gray-900 dark:text-white">Full Customization</h3>
            <p class="mt-2 text-gray-500 dark:text-gray-400">
              Customize colors, fonts, and layouts to match your brand. Make it uniquely yours.
            </p>
          </div>

          <!-- Feature 3 -->
          <div class="text-center">
            <div class="flex justify-center">
              <div class="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center">
                <svg class="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </div>
            </div>
            <h3 class="mt-6 text-xl font-semibold text-gray-900 dark:text-white">Powerful Analytics</h3>
            <p class="mt-2 text-gray-500 dark:text-gray-400">
              Track clicks, views, and engagement. Understand your audience and optimize your content.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section id="pricing" class="py-16 bg-white dark:bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
            Simple, transparent pricing
          </h2>
          <p class="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">
            Choose the plan that's right for you. Start free, upgrade when you're ready.
          </p>
        </div>

        <div class="mt-16 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <!-- Free Plan -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8">
            <div class="text-center">
              <h3 class="text-2xl font-bold text-gray-900 dark:text-white">Free</h3>
              <div class="mt-4">
                <span class="text-4xl font-extrabold text-gray-900 dark:text-white">$0</span>
                <span class="text-gray-500 dark:text-gray-400">/month</span>
              </div>
            </div>
            <ul class="mt-8 space-y-4">
              <li class="flex items-center">
                <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-gray-700 dark:text-gray-300">Up to 5 links</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-gray-700 dark:text-gray-300">Basic customization</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-gray-700 dark:text-gray-300">LinkHub branding</span>
              </li>
            </ul>
            <div class="mt-8">
              <button
                @click="openRegisterModal"
                class="w-full bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white py-3 px-4 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Get Started Free
              </button>
            </div>
          </div>

          <!-- Pro Plan -->
          <div class="bg-blue-50 dark:bg-blue-900/20 rounded-2xl shadow-lg border-2 border-blue-200 dark:border-blue-500 p-8 relative">
            <div class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <span class="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">Most Popular</span>
            </div>
            <div class="text-center">
              <h3 class="text-2xl font-bold text-gray-900 dark:text-white">Pro</h3>
              <div class="mt-4">
                <span class="text-4xl font-extrabold text-gray-900 dark:text-white">$9</span>
                <span class="text-gray-500 dark:text-gray-400">/month</span>
              </div>
            </div>
            <ul class="mt-8 space-y-4">
              <li class="flex items-center">
                <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-gray-700 dark:text-gray-300">Unlimited links</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-gray-700 dark:text-gray-300">Full customization</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-gray-700 dark:text-gray-300">Advanced analytics</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-gray-700 dark:text-gray-300">Custom domain</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span class="text-gray-700 dark:text-gray-300">No LinkHub branding</span>
              </li>
            </ul>
            <div class="mt-8">
              <button
                @click="openRegisterModal"
                class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
              >
                Start Pro Trial
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid md:grid-cols-4 gap-8">
          <div class="col-span-2">
            <h3 class="text-2xl font-bold text-blue-600 dark:text-blue-400">LinkHub</h3>
            <p class="mt-2 text-gray-500 dark:text-gray-400">
              The simplest way to share all your links in one place.
            </p>
          </div>
          
          <div>
            <h4 class="font-semibold text-gray-900 dark:text-white mb-4">Product</h4>
            <ul class="space-y-2">
              <li><a href="#" class="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">Features</a></li>
              <li><a href="#" class="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">Pricing</a></li>
              <li><a href="#" class="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">Templates</a></li>
            </ul>
          </div>
          
          <div>
            <h4 class="font-semibold text-gray-900 dark:text-white mb-4">Company</h4>
            <ul class="space-y-2">
              <li><a href="#" class="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">About</a></li>
              <li><a href="#" class="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">Blog</a></li>
              <li><a href="#" class="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div class="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center">
          <p class="text-gray-500 dark:text-gray-400 text-sm">
            © 2025 LinkHub. All rights reserved.
          </p>
          <div class="mt-4 sm:mt-0 flex space-x-6">
            <a href="#" class="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
              <span class="sr-only">Twitter</span>
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
              </svg>
            </a>
            <a href="#" class="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
              <span class="sr-only">Instagram</span>
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.987-5.367 11.987-11.988C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.348-1.051-2.348-2.348s1.051-2.348 2.348-2.348 2.348 1.051 2.348 2.348-1.051 2.348-2.348 2.348zm7.718 0c-1.297 0-2.348-1.051-2.348-2.348s1.051-2.348 2.348-2.348 2.348 1.051 2.348 2.348-1.051 2.348-2.348 2.348z" clip-rule="evenodd"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Modals -->
    <LoginModal 
      :isOpen="isLoginModalOpen" 
      @close="closeLoginModal"
      @switchToRegister="switchToRegister"
    />
    
    <RegisterModal 
      :isOpen="isRegisterModalOpen" 
      @close="closeRegisterModal"
      @switchToLogin="switchToLogin"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import LoginModal from '../components/LoginModal.vue'
import RegisterModal from '../components/RegisterModal.vue'

const isLoginModalOpen = ref(false)
const isRegisterModalOpen = ref(false)

const isDarkMode = ref(false)

const openLoginModal = () => {
  isLoginModalOpen.value = true
  isRegisterModalOpen.value = false
}

const closeLoginModal = () => {
  isLoginModalOpen.value = false
}

const openRegisterModal = () => {
  isRegisterModalOpen.value = true
  isLoginModalOpen.value = false
}

const closeRegisterModal = () => {
  isRegisterModalOpen.value = false
}

const switchToRegister = () => {
  isLoginModalOpen.value = false
  isRegisterModalOpen.value = true
}

const switchToLogin = () => {
  isRegisterModalOpen.value = false
  isLoginModalOpen.value = true
}

// Dark mode functions
const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  localStorage.setItem('darkMode', isDarkMode.value.toString())
  updateDarkModeClass()
  console.log('Dark mode toggled:', isDarkMode.value) // Debug log
}

const updateDarkModeClass = () => {
  const html = document.documentElement
  if (isDarkMode.value) {
    html.classList.add('dark')
  } else {
    html.classList.remove('dark')
  }
}

// Initialize dark mode on component mount
onMounted(() => {
  const savedDarkMode = localStorage.getItem('darkMode')
  if (savedDarkMode !== null) {
    isDarkMode.value = savedDarkMode === 'true'
  } else {
    isDarkMode.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  
  updateDarkModeClass()
})
</script>