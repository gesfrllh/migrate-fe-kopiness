<template>
  <div ref="wrapper" class="lyrics-wrapper" @scroll="onScroll">
    <div class="lyrics-content">
      <p v-for="(line, lineIndex) in letters" :key="lineIndex">
        <span
          v-for="(char, charIndex) in line"
          :key="charIndex"
          :class="{
            past: lineIndex < activeLine || (lineIndex === activeLine && charIndex < activeChar),
            active: lineIndex === activeLine && charIndex === activeChar
          }"
        >
          {{ char }}
        </span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const props = defineProps<{
  text: string
}>()

const wrapper = ref<HTMLElement | null>(null)
const letters = computed(() => {
  return props.text.split('\n').map((line) => line.split(''))
})

const activeLine = ref(0)
const activeChar = ref(0)

const onScroll = () => {
  if (!wrapper.value) return
  const scrollTop = wrapper.value.scrollTop

  const linesEls = Array.from(wrapper.value.querySelectorAll('p'))
  let currentLine = 0
  let currentChar = 0

  for (let i = 0; i < linesEls.length; i++) {
    const lineEl = linesEls[i] as HTMLElement
    const offsetTop = lineEl.offsetTop
    if (scrollTop + wrapper.value.clientHeight / 2 >= offsetTop) {
      currentLine = i
    } else {
      break
    }
  }

  const lineEl = linesEls[currentLine] as HTMLElement
  if (lineEl) {
    const chars = Array.from(lineEl.querySelectorAll('span'))
    for (let i = 0; i < chars.length; i++) {
      const charEl = chars[i] as HTMLElement
      const rect = charEl.getBoundingClientRect()
      if (rect.top + rect.height / 2 < wrapper.value.getBoundingClientRect().top + wrapper.value.clientHeight / 2) {
        currentChar = i
      } else {
        break
      }
    }
  }

  activeLine.value = currentLine
  activeChar.value = currentChar
}

onMounted(() => {
  onScroll()
})
</script>

<style scoped>
.lyrics-wrapper {
  height: 800px;
  overflow-y: auto;
  padding: 1rem;
  background: #000;
  color: #ccc;
  font-family: monospace;
  border: 1px solid #333;
  border-radius: 8px;
}

.lyrics-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

span {
  transition: color 0.2s;
  font-size: 5rem;
}

span.past {
  color: #ffd700;
}

span.active {
  color: #ffcc00;
  font-weight: bold;
}
</style>
