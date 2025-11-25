<template>
  <div
    :class="[
      'flex flex-col rounded-lg transition-shadow',
      props.bordered ? 'border border-gray-200' : '',
      props.shadow ? 'shadow-md' : '',
      props.padding
    ]"
  >
    <div v-if="props.title || $slots.header" class="px-4 py-2 border-b border-gray-200">
      <slot name="header">
        <h3 class="text-lg font-semibold">{{ props.title }}</h3>
      </slot>
    </div>

    <div class="px-4 py-2 flex-1">
      <slot name="content"/>
    </div>

    <div v-if="$slots.actions" >
      <slot name="actions"/>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: { type: String, default: '' },
  bordered: { type: Boolean, default: true },
  shadow: { type: Boolean, default: true },
  padding: { type: String, default: 'p-4' }
})

</script>
