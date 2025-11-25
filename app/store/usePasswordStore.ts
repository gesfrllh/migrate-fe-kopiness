import { defineStore } from "pinia";

export const usePasswordStore = defineStore("password", () => {
    const visible = ref<Record<string, boolean>>({})


    const isVisible = (name: string) => {
      return visible.value[name] ?? false
    }

    const toggleVisible = (name: string) => {
       visible.value[name] = !visible.value[name]
       console.log(visible.value)
    }

    return{
      visible,
      isVisible,
      toggleVisible
    }
})

