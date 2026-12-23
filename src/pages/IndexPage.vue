<script setup>
import { storeToRefs } from 'pinia'
import { useBookingsStore } from '../stores/bookings.js'

const { total, totalGuests, loading, loaded } = storeToRefs(useBookingsStore())
</script>

<template>
  <q-page padding class="page-content">
    <h1 class="text-h5 q-mt-none q-mb-md">Обзор бронирований</h1>

    <q-spinner v-if="loading" color="primary" size="32px" aria-label="Загрузка" />
    <div v-else-if="loaded" class="row q-col-gutter-md q-mb-md">
      <div class="col-12 col-sm-6 col-md-4">
        <q-card flat bordered>
          <q-card-section>
            <div class="text-subtitle1">Всего бронирований</div>
            <div class="text-h4 q-mt-xs">{{ total }}</div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-12 col-sm-6 col-md-4">
        <q-card flat bordered>
          <q-card-section>
            <div class="text-subtitle1">Гостей по всем броням</div>
            <div class="text-h4 q-mt-xs">{{ totalGuests }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <q-btn
      class="q-mt-sm"
      unelevated no-caps
      color="primary"
      label="К списку бронирований"
      :to="{ name: 'bookings' }"
    />
  </q-page>
</template>
