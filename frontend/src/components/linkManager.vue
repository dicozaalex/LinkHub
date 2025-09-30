<template>
  <div>
    <h3 class="text-xl font-semibold mb-4">My Links</h3>
    <form @submit.prevent="addLink" class="mb-6 p-4 bg-gray-50 rounded-lg">
      <input v-model="newLink.title" placeholder="Link Title" class="w-full mb-2 p-2 border rounded" required />
      <input v-model="newLink.url" placeholder="https://example.com" class="w-full mb-2 p-2 border rounded" required />
      <button type="submit" class="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600">Add Link</button>
    </form>

    <div v-if="links.length > 0">
      <div v-for="link in links" :key="link.id" class="flex items-center justify-between p-3 mb-2 bg-white rounded shadow">
        <span>{{ link.title }}</span>
        <button @click="deleteLink(link.id)" class="text-red-500 hover:text-red-700">Delete</button>
      </div>
    </div>
    <p v-else>No links yet. Add one above!</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { supabase } from '../supabase';
// In a real app, you would use a library like Axios to call your Go backend
// For simplicity, we'll call Supabase directly here, but the principle is the same.

const links = ref([]);
const newLink = ref({ title: '', url: '' });

// Fetch links when the component is created
onMounted(async () => {
  await fetchLinks();
});

async function fetchLinks() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const { data, error } = await supabase
    .from('links')
    .select('*')
    .eq('user_id', user.id)
    .order('position', { ascending: true });

  if (error) {
    console.error('Error fetching links:', error);
  } else {
    links.value = data;
  }
}

async function addLink() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
        .from('links')
        .insert([{ 
            title: newLink.value.title, 
            url: newLink.value.url,
            user_id: user.id
        }]);

    if (error) {
        console.error('Error adding link:', error);
    } else {
        newLink.value = { title: '', url: '' }; // Clear the form
        await fetchLinks(); // Refresh the list
    }
}

async function deleteLink(linkId) {
    const { error } = await supabase
        .from('links')
        .delete()
        .eq('id', linkId);

    if (error) {
        console.error('Error deleting link:', error);
    } else {
        await fetchLinks(); // Refresh the list
    }
}
</script>