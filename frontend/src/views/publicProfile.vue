<template>
  <div v-if="profile" class="flex flex-col items-center justify-center min-h-screen p-4" :style="themeStyles">
    <img :src="profile.avatar_url" alt="Profile Picture" class="w-24 h-24 rounded-full mb-4 border-4 border-white shadow-lg">
    <h1 class="text-2xl font-bold">{{ profile.full_name }}</h1>
    <p class="text-md mb-8">{{ profile.bio }}</p>

    <div class="w-full max-w-md">
      <a v-for="link in links" :key="link.id" :href="link.url" target="_blank"
         class="block w-full text-center bg-white text-gray-800 p-4 mb-4 rounded-lg shadow hover:scale-105 transform transition-transform duration-200">
        {{ link.title }}
      </a>
    </div>
  </div>
  <div v-else class="text-center p-10">
    <p>Loading profile or user not found...</p>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { supabase } from '../supabase';

const route = useRoute();
const profile = ref(null);
const links = ref([]);

// Fetch data when the component loads
onMounted(async () => {
  const username = route.params.username;

  // 1. Get the profile based on the username
  const { data: profileData, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('username', username)
    .single(); // .single() gets one record instead of an array

  if (profileError) {
    console.error('Error fetching profile:', profileError);
    return;
  }
  profile.value = profileData;

  // 2. If profile exists, get their links
  if (profile.value) {
    const { data: linkData, error: linkError } = await supabase
      .from('links')
      .select('*')
      .eq('user_id', profile.value.id)
      .order('position');
    
    if (linkError) {
        console.error('Error fetching links:', linkError);
    } else {
        links.value = linkData;
    }
  }
});

// Computed property to apply theme colors from the database
const themeStyles = computed(() => {
  if (profile.value && profile.value.theme) {
    return {
      backgroundColor: profile.value.theme.backgroundColor || '#f3f4f6',
      color: profile.value.theme.textColor || '#111827',
    };
  }
  return {};
});
</script>