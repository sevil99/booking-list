import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { errorMessage } from '../services/api.js'
import { createBooking, deleteBooking, getBookings, patchBooking } from '../services/bookingsApi.js'

export const useBookingsStore = defineStore('bookings', () => {
  const bookings = ref([])
  const loading = ref(false)
  const saving = ref(false)
  const loaded = ref(false)
  const loadError = ref('')
  const actionError = ref('')

  const total = computed(() => bookings.value.length)
  const totalGuests = computed(() => bookings.value.reduce((sum, booking) => sum + booking.guests, 0))

  async function loadBookings() {
    if (loading.value || saving.value) return
    loading.value = true
    loadError.value = ''

    try {
      bookings.value = await getBookings()
      loaded.value = true
    } catch (error) {
      loadError.value = errorMessage(error)
    } finally {
      loading.value = false
    }
  }

  // Меняем список только после ответа API, чтобы при ошибке данные остались прежними.
  async function mutate(task) {
    if (loading.value || saving.value || !loaded.value) return false
    saving.value = true
    actionError.value = ''

    try {
      await task()
      return true
    } catch (error) {
      actionError.value = errorMessage(error)
      return false
    } finally {
      saving.value = false
    }
  }

  function addBooking(booking) {
    return mutate(async () => {
      const created = await createBooking(booking)
      bookings.value.push(created)
    })
  }

  function updateBooking(id, booking) {
    return mutate(async () => {
      const updated = await patchBooking(id, booking)
      bookings.value = bookings.value.map((row) => row.id === id ? updated : row)
    })
  }

  function removeBooking(id) {
    return mutate(async () => {
      await deleteBooking(id)
      bookings.value = bookings.value.filter((row) => row.id !== id)
    })
  }

  return {
    bookings, loading, saving, loaded, loadError, actionError, total, totalGuests,
    loadBookings, addBooking, updateBooking, removeBooking,
  }
})
