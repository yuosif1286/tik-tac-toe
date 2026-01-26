import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { preview } from '@vitest/browser-preview'

export default defineConfig({
  plugins: [react()],
  test: {
    browser: {
      enabled: true,
      instances:[
        {
          browser:'chromium'
        }
      ],
      provider: preview(),
    },
  },
})
