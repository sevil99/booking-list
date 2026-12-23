<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'
import BookingDialog from '../components/BookingDialog.vue'
import BookingTable from '../components/BookingTable.vue'
import { useBookingsStore } from '../stores/bookings.js'

const $q = useQuasar()
const store = useBookingsStore()
const { bookings, loading, saving, loaded } = storeToRefs(store)
const busy = computed(() => loading.value || saving.value || !loaded.value)

const filter = ref('')
const dialogOpen = ref(false)
const editing = ref(null)
const formError = ref('')

function openDialog(booking = null) {
  editing.value = booking
  formError.value = ''
  dialogOpen.value = true
}

async function onSave(booking) {
  formError.value = ''
  const ok = editing.value
    ? await store.updateBooking(editing.value.id, booking)
    : await store.addBooking(booking)

  if (!ok) {
    formError.value = store.actionError || 'Не удалось сохранить бронирование. Повторите попытку.'
    $q.notify({ type: 'negative', message: formError.value })
    return
  }

  dialogOpen.value = false
  $q.notify({
    type: 'positive',
    message: editing.value ? 'Изменения сохранены' : 'Бронирование добавлено',
  })
}

function confirmDelete(booking) {
  $q.dialog({
    title: 'Удаление бронирования',
    message: `Удалить бронирование на имя «${booking.name}»?`,
    cancel: { label: 'Отмена', flat: true },
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true,
  }).onOk(async () => {
    const ok = await store.removeBooking(booking.id)
    $q.notify({
      type: ok ? 'positive' : 'negative',
      message: ok ? 'Бронирование удалено' : store.actionError || 'Не удалось удалить бронирование.',
    })
  })
}
</script>

<template>
  <q-page padding class="page-content">
    <h1 class="text-h5 q-mt-none q-mb-md">Список бронирований</h1>

    <div class="row items-center q-col-gutter-sm q-mb-md">
      <div class="col-12 col-sm-6 col-md-4">
        <q-input
          v-model="filter"
          label="Поиск"
          aria-label="Поиск бронирований"
          outlined dense clearable
          debounce="300"
        >
          <template #prepend>
            <q-icon name="search" />
          </template>
        </q-input>
      </div>
      <div class="col-12 col-sm-auto">
        <q-btn
          unelevated no-caps
          icon="add"
          color="primary"
          label="Добавить"
          :disable="busy"
          @click="openDialog()"
        />
        <q-btn
          flat round
          class="q-ml-xs"
          icon="refresh"
          aria-label="Обновить список"
          :disable="loading || saving"
          @click="store.loadBookings()"
        />
      </div>
    </div>

    <BookingTable
      :bookings="bookings"
      :filter="filter || ''"
      :loading="loading"
      :loaded="loaded"
      :busy="busy"
      @edit="openDialog"
      @remove="confirmDelete"
    />

    <BookingDialog
      v-model="dialogOpen"
      :booking="editing"
      :saving="saving"
      :error="formError"
      @save="onSave"
    />
  </q-page>
</template>
