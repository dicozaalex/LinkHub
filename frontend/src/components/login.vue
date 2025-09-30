<template>
  <div class="max-w-md mx-auto p-6 bg-gray-100 rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-4">Login</h2>
    <form @submit.prevent="handleLogin">
      <div class="mb-4">
        <label for="email" class="block text-gray-700">Email</label>
        <input type="email" v-model="email" id="email" class="w-full px-3 py-2 border rounded-lg" required />
      </div>
      <div class="mb-4">
        <label for="password" class="block text-gray-700">Password</label>
        <input type="password" v-model="password" id="password" class="w-full px-3 py-2 border rounded-lg" required />
      </div>
      <button type="submit" class="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600">
        Login
      </button>
      <p v-if="errorMsg" class="text-red-500 mt-2">{{ errorMsg }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { supabase } from '../supabase';

const email = ref('');
const password = ref('');
const errorMsg = ref(null);

// This function is called when the form is submitted
async function handleLogin() {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    });
    if (error) throw error;
    // After successful login, you would typically redirect the user to their dashboard
    // router.push('/dashboard');
    alert('Login successful!');
  } catch (error) {
    errorMsg.value = error.message;
  }
}
</script>