import { defineStore } from "pinia";

export const useModalStore = defineStore('modal', () => {
  const isOpen = ref(false)
  const content = ref<null | string>(null)

  function open(payload?: string){
    content.value = payload ?? null
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
    content.value = null
  }

  return {
    isOpen,
    content,
    open,
    close,
  }
})