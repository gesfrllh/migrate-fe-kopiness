<template>
  <div class="relative w-full bg-white mt-4">
    <label
      :class="[
        'absolute left-3 bg-white transition-all px-1',
        (focus || hasValue)
          ? 'text-xs -top-2 text-amber-800'
          : 'text-gray-500 top-2.5'
      ]"
    >
      {{ label }} 
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <div
      :class="[
        'border-2 rounded px-3 pb-2 transition-colors',
        focus ? 'border-amber-800' : 'border-gray-300'
      ]"
    >
      <slot v-bind="forwardAttrs" />

      <span
        v-if="isPassword"
        class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
        @click="toggle(name)"
      >
        <Icon
          :icon="showPasswordClient ? 'mdi:eye-off-outline' : 'mdi:eye-outline'"
          width="24"
          height="24"
        />
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import { usePasswordStore } from '~/store/usePasswordStore'

const props = defineProps<{
  label: string
  required?: boolean
  value?: string
  name?: string
  type?: string
}>()

const focus = ref(false)
const hasValue = ref(false)

const store = usePasswordStore()
const isPassword = computed(() => props.type === 'password')

const showPasswordClient = ref(false)

onMounted(() => {
  hasValue.value = !!props.value

  if (props.name) {
    showPasswordClient.value = store.isVisible(props.name)
  }
})

const toggle = (name?: string) => {
  if (!name) return
  store.toggleVisible(name)
  showPasswordClient.value = store.isVisible(name)
}

const handleFocus = () => (focus.value = true)
const handleBlur = (e: FocusEvent) => {
  focus.value = false
  const target = e.target as HTMLInputElement | HTMLTextAreaElement
  hasValue.value = !!target.value
}

watch(
  () => props.value,
  (v) => (hasValue.value = !!v)
)

const forwardAttrs = computed(() => ({
  class: 'outline-none w-full bg-transparent',
  type: isPassword.value
    ? showPasswordClient.value
      ? 'text'
      : 'password'
    : props.type,
  name: props.name,
  onFocus: handleFocus,
  onBlur: handleBlur
}))
</script>
