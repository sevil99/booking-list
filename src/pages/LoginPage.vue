<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const username = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

async function onSubmit() {
  if (loading.value) return
  loading.value = true
  errorMessage.value = ''

  try {
    await auth.login(username.value.trim(), password.value)
    const redirect = route.query.redirect
    // Возвращаем пользователя только на защищённые страницы приложения.
    const target = typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')
      ? router.resolve(redirect)
      : null
    await router.replace(target?.meta.requiresAuth ? target.fullPath : { name: 'home' })
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <q-page class="flex flex-center q-pa-md">
    <q-card flat bordered style="width: 360px; max-width: 100%">
      <q-card-section>
        <h1 class="text-h6 q-my-none">Вход в систему</h1>
      </q-card-section>
      <q-card-section class="q-pt-none">
        <q-form novalidate class="q-gutter-y-md" @submit="onSubmit">
          <q-input
            v-model="username"
            label="Логин"
            outlined
            hide-bottom-space
            autocomplete="username"
            :disable="loading"
            :rules="[(value) => !!value?.trim() || 'Введите логин']"
          />
          <q-input
            v-model="password"
            label="Пароль"
            type="password"
            outlined
            hide-bottom-space
            autocomplete="current-password"
            :disable="loading"
            :rules="[(value) => !!value || 'Введите пароль']"
          />
          <q-banner
            v-if="errorMessage"
            dense rounded
            :class="$q.dark.isActive ? 'bg-red-10 text-white' : 'bg-red-1 text-negative'"
          >
            {{ errorMessage }}
          </q-banner>
          <q-btn
            unelevated no-caps
            type="submit"
            color="primary"
            label="Войти"
            class="full-width"
            :loading="loading"
          />
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>
