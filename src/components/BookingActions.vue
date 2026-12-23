<script setup>
defineProps({
  booking: { type: Object, required: true },
  disable: { type: Boolean, required: true },
})

const emit = defineEmits(['edit', 'remove'])
</script>

<template>
  <div class="row no-wrap justify-end">
    <q-btn
      flat round dense
      icon="visibility"
      aria-label="Подробнее"
      :to="{ name: 'booking', params: { id: booking.id } }"
    />
    <q-btn
      flat round dense
      icon="edit"
      aria-label="Редактировать"
      :color="$q.dark.isActive ? 'deep-orange-3' : 'primary'"
      :disable="disable"
      @click="emit('edit', booking)"
    />
    <q-btn
      flat round dense
      icon="delete"
      aria-label="Удалить"
      :color="$q.dark.isActive ? 'red-3' : 'negative'"
      :disable="disable"
      @click="emit('remove', booking)"
    />
  </div>
</template>
