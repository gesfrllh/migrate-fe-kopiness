<template>
  <nav
      class="flex justify-between items-centers w-full px-8 border-white border-2 py-4 rounded-4xl bg-white p-6
           shadow-[inset_8px_8px_15px_rgba(0,0,0,0.1),inset_-8px_-8px_15px_rgba(255,255,255,0.7)]
           hover:shadow-[8px_8px_20px_rgba(0,0,0,0.15),-8px_-8px_20px_rgba(255,255,255,0.6)]
           transition-shadow duration-300 ease-in-out">
    <ul class=" flex gap-8 items-center justify-between">
    <li v-for="(v, k) in navbarItem" :key="k" class="cursor-pointer">{{ $t(v.title) }} {{ v.title }}</li>
    </ul>
    <div 
      class="cursor-pointer"
      @click="modal.open">
      <icon name="material-symbols:translate" size="24" />
    </div>
  </nav>

  <Modal>
    <template #default>
      <h2 class="text-lg font-bold">Pilih Bahasa</h2>
      <div class="flex gap-4 mt-4">
        {{ locale }}
        <button
          class="px-4 py-2 text-black rounded" 
          @click="changeLanguage('en')">English</button>
        <button
          class="px-4 py-2 text-black rounded" 
          @click="changeLanguage('id')">Bahasa</button>
      </div>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import Modal from './Modal.vue';
import type { NavbarItem } from '~/types';
import { useModalStore } from '~/store/useModalStore';

const { t, locale } = useI18n()
const modal = useModalStore()

const navbarItem = ref<NavbarItem[]>([
  { title: 'navbarItem.home', link: '/home' },
  { title: 'navbarItem.product', link: '/product' },
  { title: 'navbarItem.calculate', link: '/calculate' },
  { title: 'navbarItem.notes', link: '/notes' },
])

function changeLanguage(lang: 'en' | 'id') {
  console.log(t)
  locale.value = lang
} 
</script>