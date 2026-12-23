import { defineConfig } from '#q-app'

export default defineConfig(() => ({
  css: ['app.css'],
  extras: ['roboto-font', 'material-icons'],

  build: {
    publicPath: './',
    vueRouterMode: 'hash',
    defineEnv: {
      API_URL: process.env.API_URL || 'http://127.0.0.1:3000',
    },
  },

  devServer: {
    open: false,
  },

  framework: {
    config: {
      brand: {
        primary: '#873c33',
        secondary: '#664538',
        dark: '#2c211e',
        'dark-page': '#201816',
      },
    },
    lang: 'ru',
    plugins: ['Notify', 'Dialog'],
  },
}))
