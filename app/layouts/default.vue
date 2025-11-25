<template>
  <div class="px-8 py-4 bg-gray-300 h-screen">
    <Navbar/>
    <slot/>
  </div>
</template>

<script setup lang="ts">
import Navbar from '~/components/base/Navbar.vue';
</script>