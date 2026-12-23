<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import BookingCard from '../components/BookingCard.vue'
import { useBookingsStore } from '../stores/bookings.js'

const props = defineProps({
  id: { type: String, required: true },
})

const { bookings, loading, loaded } = storeToRefs(useBookingsStore())

const booking = computed(() => bookings.value.find((row) => String(row.id) === props.id))
</script>

<template>
  <q-page padding class="page-content">
    <q-btn
      flat no-caps
      icon="arrow_back"
      label="К списку"
      :to="{ name: 'bookings' }"
      class="q-mb-sm"
    />
    <h1 class="text-h5 q-mt-none q-mb-md">Детали бронирования</h1>

    <q-spinner v-if="loading" color="primary" size="32px" aria-label="Загрузка" />
    <div v-else-if="booking" class="row">
      <div class="col-12 col-sm-8 col-md-6">
        <BookingCard :booking="booking" />
      </div>
    </div>
    <q-banner v-else-if="loaded">Бронирование не найдено</q-banner>
  </q-page>
</template>
