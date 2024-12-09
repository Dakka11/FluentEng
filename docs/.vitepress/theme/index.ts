import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import EnhancedAudioPlayer from '../components/EnhancedAudioPlayer.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('EnhancedAudioPlayer', EnhancedAudioPlayer)
  }
} satisfies Theme