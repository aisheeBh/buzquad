import { defineConfig, presetUno, presetIcons, presetTypography } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetIcons(),
    presetTypography(),
  ],
  theme: {
    colors: {
      primary: '#0f172a',
      secondary: '#334155',
      accent: '#0ea5e9'
    }
  }
})
