<script setup>
const home = { name: 'home' }
</script>

<template>
  <q-page class="flex flex-center q-pa-md">
    <div class="text-center">
      <h1 class="text-h5 q-mt-none">Страница не найдена</h1>
      <q-btn unelevated no-caps color="primary" label="На главную" :to="home" />
    </div>
  </q-page>
</template>
