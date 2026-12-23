import { api } from './api.js'

export async function getBookings() {
  const { data } = await api.get('/bookings')
  return data
}

export async function createBooking(booking) {
  const { data } = await api.post('/bookings', booking)
  return data
}

export async function patchBooking(id, booking) {
  const { data } = await api.patch(`/bookings/${id}`, booking)
  return data
}

export async function deleteBooking(id) {
  await api.delete(`/bookings/${id}`)
}
