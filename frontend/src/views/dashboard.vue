<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
    <!-- Header -->
    <header class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex-shrink-0">
            <h1 class="text-2xl font-bold text-blue-600 dark:text-blue-400">LinkHub</h1>
          </div>
          
          <!-- Navigation -->
          <div class="flex items-center space-x-4">
            <button
              @click="toggleDarkMode"
              class="p-2 rounded-md text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              <svg v-if="isDarkMode" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
              </svg>
            </button>

            <a 
              :href="`/${user?.username || 'preview'}`" 
              target="_blank"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors"
            >
              View Profile
            </a>
            
            <button
              @click="handleLogout"
              class="text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 text-sm font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Tab Navigation -->
      <div class="mb-8 border-b border-gray-200 dark:border-gray-700">
        <nav class="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600',
              'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors'
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content Area (Left/Center) -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Links Tab -->
          <div v-show="activeTab === 'links'">
            <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-bold text-gray-900 dark:text-white">My Links</h2>
                <button
                  @click="openAddLinkModal"
                  class="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                >
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                  Add Link
                </button>
              </div>

              <!-- Links List (Draggable) -->
              <div v-if="links.length > 0" class="space-y-3">
                <div
                  v-for="(link, index) in links"
                  :key="link.id"
                  draggable="true"
                  @dragstart="handleDragStart(index)"
                  @dragover.prevent
                  @drop="handleDrop(index)"
                  class="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 cursor-move hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
                >
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3 flex-1">
                      <!-- Drag Handle -->
                      <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h16M4 16h16"></path>
                      </svg>
                      
                      <!-- Link Info -->
                      <div class="flex-1">
                        <h3 class="text-sm font-semibold text-gray-900 dark:text-white">{{ link.title }}</h3>
                        <p class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ link.url }}</p>
                      </div>
                    </div>

                    <!-- Actions -->
                    <div class="flex items-center space-x-2">
                      <!-- Toggle Active -->
                      <button
                        @click="toggleLinkActive(link)"
                        :class="[
                          link.is_active
                            ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-gray-200 text-gray-600 dark:bg-gray-600 dark:text-gray-400',
                          'px-3 py-1 rounded-md text-xs font-medium transition-colors'
                        ]"
                      >
                        {{ link.is_active ? 'Active' : 'Inactive' }}
                      </button>

                      <!-- Edit Button -->
                      <button
                        @click="openEditLinkModal(link)"
                        class="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                        </svg>
                      </button>

                      <!-- Delete Button -->
                      <button
                        @click="deleteLink(link.id)"
                        class="p-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                      >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                      </button>
                    </div>
                  </div>

                  <!-- Click Stats -->
                  <div class="mt-3 flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    </svg>
                    {{ link.clicks || 0 }} clicks
                  </div>
                </div>
              </div>

              <!-- Empty State -->
              <div v-else class="text-center py-12">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
                </svg>
                <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-white">No links</h3>
                <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by creating a new link.</p>
                <div class="mt-6">
                  <button
                    @click="openAddLinkModal"
                    class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                  >
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                    Add your first link
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Appearance Tab -->
          <div v-show="activeTab === 'appearance'">
            <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Customize Appearance</h2>

              <!-- Profile Section -->
              <div class="space-y-6">
                <!-- Avatar -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Profile Picture
                  </label>
                  <div class="flex items-center space-x-4">
                    <div class="w-20 h-20 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                      <img v-if="profile.avatar_url" :src="profile.avatar_url" alt="Avatar" class="w-full h-full object-cover" />
                      <span v-else class="text-2xl text-gray-400">{{ getInitials(profile.full_name) }}</span>
                    </div>
                    <button
                      @click="triggerFileUpload"
                      class="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      Upload Image
                    </button>
                    <input
                      ref="fileInput"
                      type="file"
                      accept="image/*"
                      @change="handleAvatarUpload"
                      class="hidden"
                    />
                  </div>
                </div>

                <!-- Display Name -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Display Name
                  </label>
                  <input
                    v-model="profile.full_name"
                    type="text"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <!-- Bio -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Bio
                  </label>
                  <textarea
                    v-model="profile.bio"
                    rows="3"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Tell people about yourself..."
                  ></textarea>
                </div>

                <!-- Theme Colors -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Background Color
                  </label>
                  <div class="flex items-center space-x-3">
                    <input
                      v-model="profile.theme.backgroundColor"
                      type="color"
                      class="h-10 w-20 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                    />
                    <input
                      v-model="profile.theme.backgroundColor"
                      type="text"
                      class="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Text Color
                  </label>
                  <div class="flex items-center space-x-3">
                    <input
                      v-model="profile.theme.textColor"
                      type="color"
                      class="h-10 w-20 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                    />
                    <input
                      v-model="profile.theme.textColor"
                      type="text"
                      class="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Button Color
                  </label>
                  <div class="flex items-center space-x-3">
                    <input
                      v-model="profile.theme.buttonColor"
                      type="color"
                      class="h-10 w-20 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                    />
                    <input
                      v-model="profile.theme.buttonColor"
                      type="text"
                      class="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>

                <!-- Save Button -->
                <div class="pt-4">
                  <button
                    @click="saveProfile"
                    :disabled="isSaving"
                    class="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
                  >
                    {{ isSaving ? 'Saving...' : 'Save Changes' }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Analytics Tab -->
          <div v-show="activeTab === 'analytics'">
            <div class="space-y-6">
              <!-- Overview Stats -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="text-sm text-gray-500 dark:text-gray-400">Total Views</p>
                      <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">{{ analytics.totalViews }}</p>
                    </div>
                    <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                      <svg class="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                    </div>
                  </div>
                </div>

                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="text-sm text-gray-500 dark:text-gray-400">Total Clicks</p>
                      <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">{{ analytics.totalClicks }}</p>
                    </div>
                    <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                      <svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"></path>
                      </svg>
                    </div>
                  </div>
                </div>

                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="text-sm text-gray-500 dark:text-gray-400">Click Rate</p>
                      <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">{{ analytics.clickRate }}%</p>
                    </div>
                    <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                      <svg class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Top Links -->
              <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Performing Links</h3>
                <div class="space-y-3">
                  <div
                    v-for="link in topLinks"
                    :key="link.id"
                    class="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                  >
                    <div class="flex-1">
                      <p class="text-sm font-medium text-gray-900 dark:text-white">{{ link.title }}</p>
                      <p class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ link.url }}</p>
                    </div>
                    <div class="flex items-center space-x-4">
                      <div class="text-right">
                        <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ link.clicks }}</p>
                        <p class="text-xs text-gray-500 dark:text-gray-400">clicks</p>
                      </div>
                      <div class="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          class="bg-blue-600 dark:bg-blue-500 h-2 rounded-full"
                          :style="{ width: `${(link.clicks / analytics.totalClicks) * 100}%` }"
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Traffic Sources -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Traffic Sources</h3>
                  <div class="space-y-3">
                    <div
                      v-for="source in analytics.trafficSources"
                      :key="source.name"
                      class="flex items-center justify-between"
                    >
                      <span class="text-sm text-gray-700 dark:text-gray-300">{{ source.name }}</span>
                      <span class="text-sm font-semibold text-gray-900 dark:text-white">{{ source.value }}%</span>
                    </div>
                  </div>
                </div>

                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Devices</h3>
                  <div class="space-y-3">
                    <div
                      v-for="device in analytics.devices"
                      :key="device.name"
                      class="flex items-center justify-between"
                    >
                      <span class="text-sm text-gray-700 dark:text-gray-300">{{ device.name }}</span>
                      <span class="text-sm font-semibold text-gray-900 dark:text-white">{{ device.value }}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Preview Panel (Right) -->
        <div class="lg:col-span-1">
          <div class="sticky top-8">
            <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Live Preview</h3>
              
              <!-- Phone Mockup -->
              <div class="mx-auto" style="width: 280px;">
                <div class="bg-gray-900 rounded-3xl p-3 shadow-2xl">
                  <div class="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden" style="height: 500px;">
                    <div
                      class="h-full overflow-y-auto p-6"
                      :style="{
                        backgroundColor: profile.theme.backgroundColor,
                        color: profile.theme.textColor
                      }"
                    >
                      <!-- Preview Avatar -->
                      <div class="flex flex-col items-center mb-6">
                        <div class="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden mb-3">
                          <img v-if="profile.avatar_url" :src="profile.avatar_url" alt="Avatar" class="w-full h-full object-cover" />
                          <span v-else class="text-xl text-gray-400">{{ getInitials(profile.full_name) }}</span>
                        </div>
                        <h4 class="font-bold text-lg">{{ profile.full_name || 'Your Name' }}</h4>
                        <p class="text-sm opacity-80 text-center mt-1">{{ profile.bio || 'Your bio goes here...' }}</p>
                      </div>

                      <!-- Preview Links -->
                      <div class="space-y-2">
                        <div
                          v-for="link in activeLinks"
                          :key="link.id"
                          class="rounded-lg p-3 text-center text-sm font-medium shadow-sm"
                          :style="{
                            backgroundColor: profile.theme.buttonColor,
                            color: '#ffffff'
                          }"
                        >
                          {{ link.title }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add/Edit Link Modal -->
    <div
      v-if="showLinkModal"
      class="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div
          class="fixed inset-0 bg-gray-500 bg-opacity-75 dark:bg-gray-900 dark:bg-opacity-75 transition-opacity"
          @click="closeLinkModal"
        ></div>

        <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div class="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
          <div class="absolute top-0 right-0 pt-4 pr-4">
            <button
              type="button"
              @click="closeLinkModal"
              class="bg-white dark:bg-gray-800 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <span class="sr-only">Close</span>
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="sm:flex sm:items-start">
            <div class="mt-3 text-center sm:mt-0 sm:text-left w-full">
              <h3 class="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">
                {{ editingLink ? 'Edit Link' : 'Add New Link' }}
              </h3>

              <form @submit.prevent="saveLinkModal" class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Title
                  </label>
                  <input
                    v-model="linkForm.title"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="e.g., My Portfolio"
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    URL
                  </label>
                  <input
                    v-model="linkForm.url"
                    type="url"
                    required
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    placeholder="https://example.com"
                  />
                </div>

                <div class="flex items-center">
                  <input
                    v-model="linkForm.is_active"
                    type="checkbox"
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label class="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    Active (visible on your page)
                  </label>
                </div>

                <div class="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                  <button
                    type="submit"
                    :disabled="isSaving"
                    class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50"
                  >
                    {{ isSaving ? 'Saving...' : 'Save' }}
                  </button>
                  <button
                    type="button"
                    @click="closeLinkModal"
                    class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-gray-700 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:w-auto sm:text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

// State
const isDarkMode = ref(false)
const activeTab = ref('links')
const isSaving = ref(false)
const showLinkModal = ref(false)
const editingLink = ref(null)
const draggedIndex = ref(null)
const fileInput = ref(null)

// Tabs
const tabs = [
  { id: 'links', name: 'Links' },
  { id: 'appearance', name: 'Appearance' },
  { id: 'analytics', name: 'Analytics' }
]

// User Data
// const user = ref(JSON.parse(localStorage.getItem('user') || '{}'))
const user = ref({
  username: 'demo_user',
  email: 'demo@example.com',
  full_name: 'Demo User'
})
// Profile Data
const profile = ref({
  full_name: 'John Doe',
  bio: 'Digital Creator | Entrepreneur | Coffee Lover ☕',
  username: 'johndoe',
  avatar_url: 'https://ui-avatars.com/api/?name=John+Doe&background=3b82f6&color=fff&size=200',
  theme: {
    backgroundColor: '#f3f4f6',
    textColor: '#111827',
    buttonColor: '#3b82f6'
  }
})

// Links Data
const links = ref([
  { id: 1, title: 'My Portfolio', url: 'https://portfolio.example.com', is_active: true, clicks: 1243 },
  { id: 2, title: 'Instagram', url: 'https://instagram.com/johndoe', is_active: true, clicks: 892 },
  { id: 3, title: 'YouTube Channel', url: 'https://youtube.com/@johndoe', is_active: true, clicks: 567 },
  { id: 4, title: 'Shop My Store', url: 'https://shop.example.com', is_active: true, clicks: 423 },
  { id: 5, title: 'Blog', url: 'https://blog.example.com', is_active: false, clicks: 234 },
  { id: 6, title: 'Twitter/X', url: 'https://twitter.com/johndoe', is_active: true, clicks: 189 }
])

// Link Form
const linkForm = ref({
  title: '',
  url: '',
  is_active: true
})

// Analytics Data
const analytics = ref({
  totalViews: 12547,
  totalClicks: 3548,
  clickRate: 28.3,
  trafficSources: [
    { name: 'Direct', value: 45 },
    { name: 'Instagram', value: 30 },
    { name: 'Twitter', value: 15 },
    { name: 'Other', value: 10 }
  ],
  devices: [
    { name: 'Mobile', value: 65 },
    { name: 'Desktop', value: 30 },
    { name: 'Tablet', value: 5 }
  ]
})

// Computed
const activeLinks = computed(() => links.value.filter(link => link.is_active))

const topLinks = computed(() => {
  return [...links.value]
    .sort((a, b) => (b.clicks || 0) - (a.clicks || 0))
    .slice(0, 5)
})

// Methods
const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  localStorage.setItem('darkMode', isDarkMode.value.toString())
  updateDarkModeClass()
}

const updateDarkModeClass = () => {
  const html = document.documentElement
  if (isDarkMode.value) {
    html.classList.add('dark')
  } else {
    html.classList.remove('dark')
  }
}

const getInitials = (name) => {
  if (!name) return 'U'
  const parts = name.split(' ')
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return name[0].toUpperCase()
}

// Link Management
const openAddLinkModal = () => {
  editingLink.value = null
  linkForm.value = {
    title: '',
    url: '',
    is_active: true
  }
  showLinkModal.value = true
}

const openEditLinkModal = (link) => {
  editingLink.value = link
  linkForm.value = {
    title: link.title,
    url: link.url,
    is_active: link.is_active
  }
  showLinkModal.value = true
}

const closeLinkModal = () => {
  showLinkModal.value = false
  editingLink.value = null
  linkForm.value = {
    title: '',
    url: '',
    is_active: true
  }
}

const saveLinkModal = async () => {
  isSaving.value = true
  try {
    // const token = localStorage.getItem('auth_token')
    
    if (editingLink.value) {
      // Update existing link
      // await axios.put(
      //   `http://localhost:8080/api/links/${editingLink.value.id}`,
      //   linkForm.value,
      //   { headers: { Authorization: `Bearer ${token}` } }
      // )
      const index = links.value.findIndex(l => l.id === editingLink.value.id)
      if (index !== -1) {
        links.value[index] = { ...links.value[index], ...linkForm.value }
      }
    } else {
      // Create new link
      // await axios.post(
      //   'http://localhost:8080/api/links',
      //   linkForm.value,
      //   { headers: { Authorization: `Bearer ${token}` } }
      // )
      const newLink = {
        id: Date.now(),
        ...linkForm.value,
        clicks: 0
      }
      links.value.push(newLink)
    }
    
    // await fetchLinks()
    closeLinkModal()
  } catch (error) {
    console.error('Error saving link:', error)
    alert('Failed to save link. Please try again.')
  } finally {
    isSaving.value = false
  }
}

const toggleLinkActive = async (link) => {
  try {
    // const token = localStorage.getItem('auth_token')
    // await axios.put(
    //   `http://localhost:8080/api/links/${link.id}`,
    //   { ...link, is_active: !link.is_active },
    //   { headers: { Authorization: `Bearer ${token}` } }
    // )
    // await fetchLinks()
    
    // Static mode - just update locally
    const index = links.value.findIndex(l => l.id === link.id)
    if (index !== -1) {
      links.value[index].is_active = !links.value[index].is_active
    }
  } catch (error) {
    console.error('Error toggling link:', error)
  }
}

const deleteLink = async (linkId) => {
  if (!confirm('Are you sure you want to delete this link?')) return
  
  try {
    // const token = localStorage.getItem('auth_token')
    // await axios.delete(
    //   `http://localhost:8080/api/links/${linkId}`,
    //   { headers: { Authorization: `Bearer ${token}` } }
    // )
    // await fetchLinks()
    // Static mode - just update locally
    links.value = links.value.filter(l => l.id !== linkId)
  } catch (error) {
    console.error('Error deleting link:', error)
    alert('Failed to delete link. Please try again.')
  }
}

// Drag and Drop
const handleDragStart = (index) => {
  draggedIndex.value = index
}

const handleDrop = async (dropIndex) => {
  if (draggedIndex.value === null || draggedIndex.value === dropIndex) return
  
  const reorderedLinks = [...links.value]
  const [draggedLink] = reorderedLinks.splice(draggedIndex.value, 1)
  reorderedLinks.splice(dropIndex, 0, draggedLink)
  
  links.value = reorderedLinks
  draggedIndex.value = null
  
  // Update positions in backend
  // try {
  //   const token = localStorage.getItem('auth_token')
  //   await axios.put(
  //     'http://localhost:8080/api/links/reorder',
  //     { links: reorderedLinks.map((link, index) => ({ id: link.id, position: index })) },
  //     { headers: { Authorization: `Bearer ${token}` } }
  //   )
  // } catch (error) {
  //   console.error('Error reordering links:', error)
  // }
  // Static mode - no backend update needed
  console.log('Links reordered')
}

// Profile Management
const saveProfile = async () => {
  isSaving.value = true
  try {
    // const token = localStorage.getItem('auth_token')
    // await axios.put(
    //   'http://localhost:8080/api/profile',
    //   profile.value,
    //   { headers: { Authorization: `Bearer ${token}` } }
    // )
    // alert('Profile updated successfully!')
    // Static mode - just show success message
    setTimeout(() => {
      alert('Profile updated successfully!')
      isSaving.value = false
    }, 500)
  } catch (error) {
    console.error('Error saving profile:', error)
    alert('Failed to save profile. Please try again.')
  // } finally {
    isSaving.value = false
  }
}

const triggerFileUpload = () => {
  fileInput.value?.click()
}

const handleAvatarUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return
  
  // In a real app, you would upload to a file storage service
  // For now, we'll just create a local preview
  const reader = new FileReader()
  reader.onload = (e) => {
    profile.value.avatar_url = e.target.result
  }
  reader.readAsDataURL(file)
}

// Data Fetching
const fetchProfile = async () => {
  // try {
  //   const token = localStorage.getItem('auth_token')
  //   const response = await axios.get(
  //     'http://localhost:8080/api/profile',
  //     { headers: { Authorization: `Bearer ${token}` } }
  //   )
  //   profile.value = {
  //     ...response.data,
  //     theme: response.data.theme || profile.value.theme
  //   }
  // } catch (error) {
  //   console.error('Error fetching profile:', error)
  // }
  // Static mode - data already initialized
  console.log('Profile loaded (static mode)')
}

const fetchLinks = async () => {
  // try {
  //   const token = localStorage.getItem('auth_token')
  //   const response = await axios.get(
  //     'http://localhost:8080/api/links',
  //     { headers: { Authorization: `Bearer ${token}` } }
  //   )
  //   links.value = response.data || []
  // } catch (error) {
  //   console.error('Error fetching links:', error)
  // }
  // Static mode - data already initialized
  console.log('Links loaded (static mode)')
}

const fetchAnalytics = async () => {
  // try {
  //   const token = localStorage.getItem('auth_token')
  //   const response = await axios.get(
  //     'http://localhost:8080/api/analytics',
  //     { headers: { Authorization: `Bearer ${token}` } }
  //   )
  //   analytics.value = {
  //     ...analytics.value,
  //     ...response.data
  //   }
  // } catch (error) {
  //   console.error('Error fetching analytics:', error)
  // }
  // Static mode - data already initialized
  console.log('Analytics loaded (static mode)')
}

const handleLogout = () => {
  localStorage.removeItem('auth_token')
  localStorage.removeItem('user')
  router.push('/')
}

// Lifecycle
onMounted(() => {
  // Check authentication
  // const token = localStorage.getItem('auth_token')
  // if (!token) {
  //   router.push('/')
  //   return
  // }
  // Static mode - skip authentication check
  console.log('Dashboard loaded in static mode')

  // Initialize dark mode
  const savedDarkMode = localStorage.getItem('darkMode')
  if (savedDarkMode !== null) {
    isDarkMode.value = savedDarkMode === 'true'
  } else {
    isDarkMode.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  updateDarkModeClass()

  // Fetch data
  fetchProfile()
  fetchLinks()
  fetchAnalytics()
})
</script>