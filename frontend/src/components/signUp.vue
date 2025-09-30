<template>
  <div class="max-w-md mx-auto p-6 bg-gray-100 rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-4">Create an Account</h2>
    <form @submit.prevent="handleSignUp">
      <div class="mb-4">
        <label for="email" class="block text-gray-700">Email</label>
        <input type="email" v-model="email" id="email" class="w-full px-3 py-2 border rounded-lg" required />
      </div>
      <div class="mb-4">
        <label for="password" class="block text-gray-700">Password</label>
        <input type="password" v-model="password" id="password" class="w-full px-3 py-2 border rounded-lg" required />
      </div>
      <button type="submit" class="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
        Sign Up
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
async function handleSignUp() {
  try {
    const { data, error } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
    });
    if (error) throw error;
    // You can redirect the user or show a success message here
    alert('Sign up successful! Please check your email to verify your account.');
  } catch (error) {
    errorMsg.value = error.message;
  }
}
</script>