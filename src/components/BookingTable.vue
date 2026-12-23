<script setup>
import { ref } from 'vue'
import { date } from 'quasar'
import BookingActions from './BookingActions.vue'
import BookingCard from './BookingCard.vue'

defineProps({
  bookings: { type: Array, required: true },
  filter: { type: String, required: true },
  loading: { type: Boolean, required: true },
  loaded: { type: Boolean, required: true },
  busy: { type: Boolean, required: true },
})

const emit = defineEmits(['edit', 'remove'])

const columns = [
  {
    name: 'name',
    label: 'Имя гостя',
    field: 'name',
    align: 'left',
    style: 'white-space: normal; overflow-wrap: anywhere',
  },
  { name: 'guests', label: 'Гостей', field: 'guests', align: 'center' },
  { name: 'table', label: 'Столик', field: 'table', align: 'center', format: (value) => `№${value}` },
  {
    name: 'date',
    label: 'Дата',
    field: 'date',
    align: 'left',
    sortable: true,
    format: (value) => date.formatDate(value, 'DD.MM.YYYY'),
  },
  { name: 'time', label: 'Время', field: 'time', align: 'left' },
  { name: 'actions', label: 'Действия', field: 'id', align: 'right' },
]
const pagination = ref({ sortBy: 'date', descending: false, page: 1, rowsPerPage: 5 })

function filterBookings(rows, value, columns, getCellValue) {
  const search = value.trim().toLowerCase()
  return rows.filter((row) => columns.some((column) =>
    column.name !== 'actions' && String(getCellValue(column, row)).toLowerCase().includes(search),
  ))
}
</script>

<template>
  <q-table
    v-model:pagination="pagination"
    :rows="bookings"
    :columns="columns"
    :filter="filter"
    :filter-method="filterBookings"
    :grid="$q.screen.lt.md"
    :loading="loading"
    :no-data-label="loaded ? 'Бронирований пока нет' : 'Данные не загружены'"
    no-results-label="Бронирования не найдены"
    loading-label="Загрузка бронирований"
    :rows-per-page-options="[5]"
    row-key="id"
    flat
    bordered
  >
    <template #item="{ row }">
      <div class="col-12 col-sm-6 q-pa-xs">
        <BookingCard :booking="row">
          <template #actions>
            <BookingActions
              :booking="row"
              :disable="busy"
              @edit="emit('edit', $event)"
              @remove="emit('remove', $event)"
            />
          </template>
        </BookingCard>
      </div>
    </template>

    <template #body-cell-actions="cell">
      <q-td :props="cell">
        <BookingActions
          :booking="cell.row"
          :disable="busy"
          @edit="emit('edit', $event)"
          @remove="emit('remove', $event)"
        />
      </q-td>
    </template>
  </q-table>
</template>
