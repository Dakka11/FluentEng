<template>
  <div class="enhanced-audio-player">
    <div class="waveform-container">
      <div ref="waveformRef" id="waveform" class="waveform"></div>
    </div>

    <input
      type="range"
      ref="progressRef"
      class="progress-bar"
      min="0"
      max="100"
      step="0.1"
      value="0"
      @input="handleProgressChange"
    />
    
    <div class="controls">
      <button @click="wavesurfer?.playPause()">
        <span class="player-icon" v-if="wavesurfer?.isPlaying()">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        </span>
        <span class="player-icon" v-else>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </span>
      </button>
      <div class="time">
        <span ref="timeRef">0:00</span>
        <span> / </span>
        <span ref="durationRef">0:00</span>
      </div>
      <select
        ref="speedRef" 
        class="speed-control"
        @change="handleSpeedChange"
      >
        <option 
          v-for="option in speedOptions" 
          :key="option.value" 
          :value="option.value"
          :selected="option.default"
        >
          {{ option.label }}
        </option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import WaveSurfer from 'wavesurfer.js'

const props = defineProps<{
  src: string
}>()

const waveformRef = ref<HTMLDivElement | null>(null)
const timeRef = ref<HTMLDivElement | null>(null)
const durationRef = ref<HTMLDivElement | null>(null)
const progressRef = ref<HTMLInputElement | null>(null)
const speedRef = ref<HTMLSelectElement | null>(null)
let wavesurfer: WaveSurfer | null = null

// 更新播放速度选项
const speedOptions = [
  { value: 0.7, label: '0.7x' },
  { value: 0.8, label: '0.8x' },
  { value: 0.9, label: '0.9x' },
  { value: 1.0, label: '1.0x', default: true },  // 默认选项
  { value: 1.1, label: '1.1x' },
  { value: 1.2, label: '1.2x' },
  { value: 1.3, label: '1.3x' }
]

// 处理进度条变化
const handleProgressChange = (event: Event) => {
  const time = Number((event.target as HTMLInputElement).value)
  const duration = wavesurfer?.getDuration() || 1
  const progress = time / duration
  updateProgressStyle(progress)
  wavesurfer?.seekTo(progress)
  
  if (timeRef.value) {
    timeRef.value.textContent = formatTime(time)
  }
}

// 更新进度条填充效果
const updateProgressStyle = (progress: number) => {
  if (progressRef.value) {
    progressRef.value.style.setProperty('--progress-percent', `${progress * 100}%`)
  }
}

onMounted(() => {
  if (!waveformRef.value) return

  wavesurfer = WaveSurfer.create({
    container: waveformRef.value,
    waveColor: '#ccc',
    progressColor: 'var(--vp-c-brand)',
    cursorColor: '#333',
    barWidth: 4,
    barRadius: 2,
    cursorWidth: 1,
    height: 80,
    barGap: 2,
    minPxPerSec: 100,
    plugins: []
  })

  wavesurfer.load(props.src)

  // 更新时间和进度条
  wavesurfer.on('audioprocess', () => {
    const currentTime = wavesurfer?.getCurrentTime() || 0
    const duration = wavesurfer?.getDuration() || 1
    // 更新进度条填充
    updateProgressStyle(currentTime / duration)
    
    if (timeRef.value) {
      timeRef.value.textContent = formatTime(currentTime)
    }
    if (progressRef.value) {
      progressRef.value.value = String(currentTime)
    }
  })

  // 处理拖动时的更新
  wavesurfer.on('interaction', (progress: number) => {
    updateProgressStyle(progress)
    const currentTime = (wavesurfer?.getDuration() || 0) * progress
    if (timeRef.value) {
      timeRef.value.textContent = formatTime(currentTime)
    }
    if (progressRef.value) {
      progressRef.value.value = String(currentTime)
    }
  })

  // 加载完成后设置总时长
  wavesurfer.on('ready', () => {
    const duration = wavesurfer?.getDuration() || 0
    if (durationRef.value) {
      durationRef.value.textContent = formatTime(duration)
    }
    if (progressRef.value) {
      progressRef.value.max = String(duration)
    }
  })

  // 设置默认播放速度
  if (speedRef.value) {
    speedRef.value.value = '1'
  }
})

// 处理播放速度变化
const handleSpeedChange = (event: Event) => {
  const speed = Number((event.target as HTMLSelectElement).value)
  wavesurfer?.setPlaybackRate(speed)
}

// 销毁 wavesurfer 实例
onBeforeUnmount(() => {
  wavesurfer?.destroy()
})

// 格式化时间
const formatTime = (timeInSeconds: number): string => {
  const minutes = Math.floor(timeInSeconds / 60)
  const seconds = Math.floor(timeInSeconds % 60)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}
</script>

<style>
/* 增强的音频播放器样式 */
.enhanced-audio-player {
  margin: 1rem 0;
  padding: 1.5rem;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 
    12px 12px 24px rgba(0, 0, 0, 0.1),
    -12px -12px 24px rgba(255, 255, 255, 0.6),
    inset 4px 4px 8px rgba(255, 255, 255, 0.8),
    inset -4px -4px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(5px);
  position: relative;
  transition: all 0.3s ease;
}

/* 悬停效果 */
.enhanced-audio-player:hover {
  transform: translateY(-2px);
  box-shadow: 
    15px 15px 30px rgba(0, 0, 0, 0.12),
    -15px -15px 30px rgba(255, 255, 255, 0.7),
    inset 4px 4px 8px rgba(255, 255, 255, 0.8),
    inset -4px -4px 8px rgba(0, 0, 0, 0.05);
}

/* 波形容器样式 */
.waveform-container {
  padding: 1rem;
  background: linear-gradient(145deg, #f5f5f5, #ffffff);
  border-radius: 12px;
  box-shadow: 
    inset 2px 2px 5px rgba(0, 0, 0, 0.05),
    inset -2px -2px 5px rgba(255, 255, 255, 0.8);
  margin-bottom: 0.5rem;
}

/* 控制按钮样式 */
.controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  background: linear-gradient(145deg, #ffffff, #f5f5f5);
  border-radius: 12px;
  box-shadow: 
    inset 2px 2px 5px rgba(0, 0, 0, 0.05),
    inset -2px -2px 5px rgba(255, 255, 255, 0.8);
}

/* 播放按钮样式 */
.controls button {
  background: linear-gradient(145deg, var(--vp-c-brand), var(--vp-c-brand-dark));
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  box-shadow:
    4px 4px 8px rgba(0, 0, 0, 0.1),
    -4px -4px 8px rgba(255, 255, 255, 0.9);
}

.controls button:hover {
  transform: scale(1.05);
  box-shadow:
    6px 6px 12px rgba(0, 0, 0, 0.12),
    -6px -6px 12px rgba(255, 255, 255, 0.95);
}

.controls button:active {
  transform: scale(0.95);
  box-shadow: 
    inset 2px 2px 5px rgba(0, 0, 0, 0.1),
    inset -2px -2px 5px rgba(255, 255, 255, 0.5);
}

/* 速度选择样式 */
.speed-control {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.8);
  background: linear-gradient(145deg, #ffffff, #f5f5f5);
  color: var(--vp-c-text-1);
  font-size: 0.9em;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 
    2px 2px 4px rgba(0, 0, 0, 0.05),
    -2px -2px 4px rgba(255, 255, 255, 0.8);
}

.speed-control:hover {
  transform: translateY(-1px);
  box-shadow: 
    3px 3px 6px rgba(0, 0, 0, 0.08),
    -3px -3px 6px rgba(255, 255, 255, 0.9);
}

.time {
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
  padding: 0.5rem 1rem;
  background: linear-gradient(145deg, #f5f5f5, #ffffff);
  border-radius: 8px;
  box-shadow: 
    inset 2px 2px 4px rgba(0, 0, 0, 0.05),
    inset -2px -2px 4px rgba(255, 255, 255, 0.8);
}

/* 进度条基础样式 */
.progress-bar {
  width: calc(100% - 2rem);
  height: 8px;
  margin: 0.75rem 1rem;
  -webkit-appearance: none; /* 移除默认的浏览器样式 */
  appearance: none; /* 移除默认的浏览器样式 */
  background: linear-gradient(145deg, #e6e6e6, #f5f5f5);
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  overflow: visible;
  box-shadow: 
    inset 2px 2px 4px rgba(0, 0, 0, 0.1),
    inset -2px -2px 4px rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.6);
}

/* 进度条填充效果 */
.progress-bar::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  margin: auto;
  height: 100%;
  width: var(--progress-percent, 0%);
  background: linear-gradient(145deg, 
    var(--vp-c-brand-light), 
    var(--vp-c-brand)
  );
  border-radius: 8px;
  transition: width 0.1s linear;
  z-index: 1;
  box-shadow: 
    2px 0 4px rgba(0, 0, 0, 0.1);
}

/* Webkit 滑块样式 */
.progress-bar::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(145deg, #ffffff, #f0f0f0);
  border: 2px solid var(--vp-c-brand);
  box-shadow: 
    0 2px 6px rgba(0, 0, 0, 0.15),
    inset 2px 2px 3px rgba(255, 255, 255, 0.9),
    inset -2px -2px 3px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  margin-top: -7px;
  position: relative;
  z-index: 3;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 滑块纹理效果 */
.progress-bar::-webkit-slider-thumb::before,
.progress-bar::-webkit-slider-thumb::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: linear-gradient(
    to right,
    transparent 45%,
    rgba(0, 0, 0, 0.05) 45%,
    rgba(0, 0, 0, 0.05) 55%,
    transparent 55%
  );
  width: 12px;
  height: 2px;
  border-radius: 1px;
}

.progress-bar::-webkit-slider-thumb::after {
  transform: translate(-50%, -50%) rotate(90deg);
}

/* 滑块悬停效果 */
.progress-bar::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  background: linear-gradient(145deg, #ffffff, #f5f5f5);
  box-shadow: 
    0 4px 8px rgba(0, 0, 0, 0.2),
    inset 2px 2px 3px rgba(255, 255, 255, 0.9),
    inset -2px -2px 3px rgba(0, 0, 0, 0.05);
}

/* Firefox 滑块样式 */
.progress-bar::-moz-range-thumb {
  width: 16px;
  height: 16px;
  transform: translateY(1px);
  border-radius: 50%;
  background: linear-gradient(145deg, #ffffff, #f0f0f0);
  border: 2px solid var(--vp-c-brand);
  box-shadow: 
    0 2px 6px rgba(0, 0, 0, 0.15),
    inset 2px 2px 3px rgba(255, 255, 255, 0.9),
    inset -2px -2px 3px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  position: relative;
  z-index: 3;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  /* Firefox 需要使用背景图像来实现纹理 */
  background-image: 
    linear-gradient(90deg, transparent 45%, rgba(0, 0, 0, 0.05) 45%, rgba(0, 0, 0, 0.05) 55%, transparent 55%),
    linear-gradient(0deg, transparent 45%, rgba(0, 0, 0, 0.05) 45%, rgba(0, 0, 0, 0.05) 55%, transparent 55%),
    linear-gradient(145deg, #ffffff, #f0f0f0);
  background-size: 12px 2px, 2px 12px, 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
}

/* 滑块激活状态 */
.progress-bar::-webkit-slider-thumb:active,
.progress-bar::-moz-range-thumb:active {
  transform: scale(1.1);
  box-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.15),
    inset 3px 3px 4px rgba(0, 0, 0, 0.1),
    inset -2px -2px 4px rgba(255, 255, 255, 0.9);
}

/* 添加凹凸纹理的阴影效果 */
.progress-bar::-webkit-slider-thumb::before {
  content: '';
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: transparent;
  box-shadow: 
    inset 2px 2px 2px rgba(255, 255, 255, 0.5),
    inset -2px -2px 2px rgba(0, 0, 0, 0.05);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* 焦点状态保持纹理可见 */
.progress-bar:focus::-webkit-slider-thumb,
.progress-bar:focus::-moz-range-thumb {
  box-shadow: 
    0 0 0 4px rgba(var(--vp-c-brand-rgb), 0.2),
    0 2px 6px rgba(0, 0, 0, 0.15),
    inset 2px 2px 3px rgba(255, 255, 255, 0.9),
    inset -2px -2px 3px rgba(0, 0, 0, 0.05);
}

/* 增加可点击区域 */
.progress-bar {
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
}

.controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0 1rem;
  margin-top: 0.5rem;
}

.controls button {
  background: var(--vp-c-brand);
  color: white;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  padding: 0;
}

.player-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  transition: transform 0.2s ease;
}

.player-icon svg {
  width: 16px;
  height: 16px;
}

/* 添加悬停效果 */
.controls button:hover .player-icon {
  transform: scale(1.1);
}

.time {
  flex: 1;
  font-family: monospace;
  color: #666;
}

/* 深色模式适配 */
.dark .enhanced-audio-player {
  background: var(--vp-c-bg);
}

/* 深色模式下的滑块 */
.dark .progress-bar::-webkit-slider-thumb {
  background: linear-gradient(145deg, var(--vp-c-bg-soft), var(--vp-c-bg));
  border-color: var(--vp-c-brand);
  box-shadow: 
    0 2px 6px rgba(0, 0, 0, 0.3),
    inset 2px 2px 3px rgba(255, 255, 255, 0.1),
    inset -2px -2px 3px rgba(0, 0, 0, 0.2);
}

</style>
