import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import EnhancedAudioPlayer from '../components/EnhancedAudioPlayer.vue'
import VideoPlayer from '../components/VideoPlayer.vue'
import './styles/theme.css'
import './styles/custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('EnhancedAudioPlayer', EnhancedAudioPlayer)
    app.component('VideoPlayer', VideoPlayer)
  }
} satisfies Theme