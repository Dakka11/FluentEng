<template>
  <div class="audio-wrapper">
    <audio
      :src="src"
      controls
      preload="metadata"
      class="simple-audio-player"
    >
      <p>您的浏览器不支持音频播放。</p>
    </audio>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  src: string
}>()
</script>

<style scoped>
.audio-wrapper {
  margin: 1rem 0;
}
.simple-audio-player {
  width: 100%;
  height: 40px;
}
</style> 