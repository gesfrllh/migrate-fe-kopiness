<template>
  <div>
    <input 
      v-model="model"
      v-bind="$attrs"
      class="outline-none w-full"
      @input="onDebounce(model)"
    />
  </div>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  onChange: {
    type: Function,
    default: () => {}
  }
})

// const emit = defineEmits(['update:modelValue'])
const model = useModel(props, 'modelValue')

let debounceTimer: ReturnType<typeof setTimeout> 

function onDebounce(val: string) {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    props.onChange?.(val)
  }, 500)
}

// function clear() {
//   model.value = ''
//   props.onChange?.('')
// }
</script>
