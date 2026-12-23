<script setup>
import { watch } from 'vue'
import { useQuasar } from 'quasar'
import { useLocalStorage } from './composables/useLocalStorage.js'

const $q = useQuasar()
const darkMode = useLocalStorage('booking-list-dark-mode', false)

watch(darkMode, (value) => $q.dark.set(value), { immediate: true })
</script>

<template>
  <router-view v-slot="{ Component }">
    <component :is="Component" :dark-mode="darkMode" @toggle-theme="darkMode = !darkMode" />
  </router-view>
</template>
