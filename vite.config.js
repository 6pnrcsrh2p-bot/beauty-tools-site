import { defineConfig } from 'vite'

export default defineConfig({
  root: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: 'index.html',
        contact: 'contact.html',
        products: 'products.html',
        product: 'product-detail.html',
        about: 'about.html'
      }
    }
  },
  server: {
    host: 'localhost',
    port: 5173,
    open: true
  }
})
