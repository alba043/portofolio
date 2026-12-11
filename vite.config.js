import { readFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import { renderPortfolio } from './render-portfolio.mjs'

const contentFile = new URL('./src/data/portfolio.json', import.meta.url)

export default defineConfig({
  base: '/portofolio/',
  plugins: [{
    name: 'portfolio-content',
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        return renderPortfolio(html, JSON.parse(await readFile(contentFile, 'utf8')))
      },
    },
  }],
})
