<script setup>
import { date } from 'quasar'

defineProps({
  booking: { type: Object, required: true },
})
</script>

<template>
  <q-card flat bordered class="full-height column">
    <q-card-section class="col">
      <div class="text-subtitle1 text-weight-medium booking-name">{{ booking.name }}</div>
      <div class="q-mt-xs">{{ date.formatDate(booking.date, 'DD.MM.YYYY') }} в {{ booking.time }}</div>
      <div>Столик №{{ booking.table }}, гостей {{ booking.guests }}</div>
    </q-card-section>
    <template v-if="$slots.actions">
      <q-separator />
      <q-card-actions align="right">
        <slot name="actions" />
      </q-card-actions>
    </template>
  </q-card>
</template>

<style scoped>
.booking-name {
  overflow-wrap: anywhere;
}
</style>
