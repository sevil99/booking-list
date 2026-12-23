<script setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'
import { useBookingsStore } from '../stores/bookings.js'

defineProps({
  darkMode: { type: Boolean, required: true },
})
const emit = defineEmits(['toggle-theme'])

const auth = useAuthStore()
const { isAuthenticated } = storeToRefs(auth)
const store = useBookingsStore()
const { loading, saving, loadError } = storeToRefs(store)
const router = useRouter()
const drawerOpen = ref(false)

const links = [
  { label: 'Обзор', icon: 'home', name: 'home' },
  { label: 'Бронирования', icon: 'event_note', name: 'bookings' },
]

watch(isAuthenticated, (value) => {
  if (value) store.loadBookings()
}, { immediate: true })

function onLogout() {
  drawerOpen.value = false
  auth.logout()
  router.replace({ name: 'login' })
}
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-secondary text-white">
      <q-toolbar>
        <q-btn
          v-if="isAuthenticated"
          flat round
          icon="menu"
          aria-label="Меню"
          @click="drawerOpen = !drawerOpen"
        />
        <q-toolbar-title>
          {{ $q.screen.xs ? 'Бронирования' : 'Бронирования ресторана' }}
        </q-toolbar-title>
        <q-btn
          flat round
          :icon="darkMode ? 'light_mode' : 'dark_mode'"
          :aria-label="darkMode ? 'Светлая тема' : 'Тёмная тема'"
          @click="emit('toggle-theme')"
        />
        <q-btn
          v-if="isAuthenticated"
          flat no-caps
          icon="logout"
          :label="$q.screen.xs ? undefined : 'Выйти'"
          aria-label="Выйти"
          @click="onLogout"
        />
      </q-toolbar>
    </q-header>

    <q-drawer
      v-if="isAuthenticated"
      v-model="drawerOpen"
      class="booking-drawer"
      show-if-above
      bordered
      :width="220"
    >
      <q-list class="q-py-sm">
        <q-item
          v-for="link in links"
          :key="link.name"
          clickable
          v-ripple
          :to="{ name: link.name }"
          :exact="link.name === 'home'"
          active-class="drawer-link-active"
        >
          <q-item-section avatar>
            <q-icon :name="link.icon" />
          </q-item-section>
          <q-item-section>{{ link.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <q-banner
        v-if="isAuthenticated && loadError"
        :class="$q.dark.isActive ? 'bg-red-10 text-white' : 'bg-red-1 text-negative'"
      >
        {{ loadError }}
        <template #action>
          <q-btn flat no-caps label="Повторить" :disable="loading || saving" @click="store.loadBookings()" />
        </template>
      </q-banner>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
