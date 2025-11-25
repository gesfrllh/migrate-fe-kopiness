<template>
  <button 
    class="btn-base cursor-pointer rounded-lg shadow-lg"
    :class="[
      `btn--${size}`,
      `btn--${type}`,
      `btn--${variant}`,
      { 'btn--block': block, 'btn--loading': loading }
    ]"
    :disabled="disabled || loading" 
    @click="handleClick">
    {{ textButton }}
  </button>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import type { ButtonNative, ButtonSize, ButtonType, ButtonVariant } from '~/types'

const props = defineProps({
  textButton: {
    type: String,
    default: 'change me'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String as PropType<ButtonType>,
    default: 'solid'
  },
  variant: {
    type: String as PropType<ButtonVariant>,
    default: 'primary'
  },
  size: {
    type: String as PropType<ButtonSize>,
    default: 'md'
  },
  loading: {
    type: Boolean,
    default: false
  },
  block: {
    type: Boolean,
    default: false
  },
  nativeType: {
    type: String as PropType<ButtonNative>,
    default: 'button'
  }
})

const emit = defineEmits(['onClick'])

function handleClick() {
  if (!props.loading && !props.disabled) emit('onClick')
}
</script>

<style lang="scss" scoped>
$btn-colors: (
  primary: (#3b82f6, #ffffff),
  danger: (#ef4444, #ffffff),
  success: (#22c55e, #ffffff),
  warning: (#f59e0b, #1f2937)
);

@function btn-bg($type) {
  @return map-get(map-get($btn-colors, $type), 0);
}

@function btn-text($type) {
  @return map-get(map-get($btn-colors, $type), 1);
}



.btn-base {
  @apply inline-flex items-center justify-center font-semibold;
  @apply transition-all duration-200;
}

@each $name, $colors in $btn-colors {
  .btn--#{$name} {
    background-color: nth($colors, 1);
    color: nth($colors, 2);

    &:hover:not(:disabled) {
      background-color: darken(nth($colors, 1), 10%);
    }
  }
}

.btn--sm {
  font-size: var(--text-sm);
  line-height: var(--tw-leading, var(--text-sm--line-height));
  padding-inline: calc(var(--spacing) * 3);
  padding-block: calc(var(--spacing) * 1.5);
}

.btn--md {
  font-size: var(--text-base);
  line-height: var(--tw-leading, var(--text-base--line-height));
  padding-inline: calc(var(--spacing) * 4);
  padding-block: calc(var(--spacing) * 2);
}

.btn--lg {
  font-size: var(--text-lg);
  line-height: var(--tw-leading, var(--text-lg--line-height));
  padding-inline: calc(var(--spacing) * 5);
  padding-block: calc(var(--spacing) * 3);
}

.btn--xl {
  font-size: var(--text-lg);
  line-height: var(--tw-leading, var(--text-lg--line-height));
  padding-inline: calc(var(--spacing) * 24);
  padding-block: calc(var(--spacing) * 4);
}


.btn--block {
  @apply w-full;
}

.btn--loading {
  opacity: 0.7;
  pointer-events: none;
}
</style>
