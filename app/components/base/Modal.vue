<template>
  <div 
    v-if="modal.isOpen"
    class="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
    <div 
      class="bg-white rounded-lg p-6 w-96 relative">
        <div 
          class="absolute top-2 cursor-pointer right-2 text-gray-400 hover:text-gray-800"
          @click="modal.close">
          <Icon name="material-symbols:close-small-outline-rounded" size="32" />
        </div>

        <slot>{{ modal.content }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useModalStore } from '~/store/useModalStore';

const modal = useModalStore()
</script>