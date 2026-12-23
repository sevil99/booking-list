<script setup>
import { computed, reactive, watch } from 'vue'
import { date } from 'quasar'
import { TABLE_OPTIONS } from '../constants.js'

const open = defineModel({ type: Boolean, required: true })
const props = defineProps({
  booking: { type: Object, default: null },
  saving: { type: Boolean, required: true },
  error: { type: String, default: '' },
})
const emit = defineEmits(['save'])

const form = reactive({
  name: '',
  guests: '',
  table: null,
  date: '',
  time: '',
})

watch(open, (isOpen) => {
  if (!isOpen) return

  // Заполняем черновик, не меняя запись в таблице до сохранения.
  const booking = props.booking
  Object.assign(form, {
    name: booking?.name ?? '',
    guests: booking?.guests ?? '',
    table: booking?.table ?? null,
    date: booking?.date ?? '',
    time: booking?.time ?? '',
  })
})

const tableRules = [(value) =>
  TABLE_OPTIONS.some((table) => table.value === value) || 'Выберите столик',
]
const dateRules = [
  (value) => !!value || 'Укажите дату',
  (value) => (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    date.formatDate(new Date(`${value}T00:00:00`), 'YYYY-MM-DD') === value
  ) || 'Введите дату в формате ГГГГ-ММ-ДД',
]

const guestRules = computed(() => {
  const capacity = TABLE_OPTIONS.find((table) => table.value === form.table)?.capacity
  return [
    (value) => (
      Number.isInteger(Number(value)) && Number(value) > 0
    ) || 'Укажите целое число гостей от 1',
    (value) => !capacity || Number(value) <= capacity || `За этим столиком мест: ${capacity}`,
  ]
})

function onSubmit() {
  if (props.saving) return
  emit('save', { ...form, name: form.name.trim(), guests: Number(form.guests) })
}
</script>

<template>
  <q-dialog v-model="open" persistent>
    <q-card style="width: 540px; max-width: 100%">
      <q-card-section>
        <h2 class="text-h6 q-my-none">
          {{ booking ? 'Редактирование бронирования' : 'Новое бронирование' }}
        </h2>
      </q-card-section>
      <q-separator />

      <q-form novalidate @submit="onSubmit">
        <q-card-section class="row q-col-gutter-md">
          <div class="col-12">
            <q-input
              v-model="form.name"
              label="Имя гостя"
              outlined
              autofocus
              maxlength="60"
              hide-bottom-space
              :rules="[(value) => !!value?.trim() || 'Введите имя гостя']"
              :disable="saving"
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-select
              v-model="form.table"
              :options="TABLE_OPTIONS"
              label="Столик"
              outlined
              emit-value
              map-options
              hide-bottom-space
              :rules="tableRules"
              :disable="saving"
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-input
              v-model="form.guests"
              label="Число гостей"
              type="number"
              min="1"
              outlined
              hide-bottom-space
              reactive-rules
              :rules="guestRules"
              :disable="saving"
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-input
              v-model="form.date"
              label="Дата"
              placeholder="ГГГГ-ММ-ДД"
              outlined
              hide-bottom-space
              :rules="dateRules"
              :disable="saving"
            >
              <template #append>
                <q-btn flat round dense icon="event" aria-label="Открыть календарь" :disable="saving">
                  <q-popup-proxy transition-show="scale" transition-hide="scale">
                    <q-date v-model="form.date" mask="YYYY-MM-DD">
                      <div class="row justify-end">
                        <q-btn flat color="primary" label="Готово" v-close-popup />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-btn>
              </template>
            </q-input>
          </div>
          <div class="col-12 col-sm-6">
            <q-input
              v-model="form.time"
              label="Время"
              type="time"
              outlined
              stack-label
              hide-bottom-space
              :rules="[(value) => !!value || 'Укажите время']"
              :disable="saving"
            />
          </div>
          <div v-if="error" class="col-12">
            <q-banner dense rounded :class="$q.dark.isActive ? 'bg-red-10 text-white' : 'bg-red-1 text-negative'">
              {{ error }}
            </q-banner>
          </div>
        </q-card-section>

        <q-card-actions align="right" class="q-px-md q-pb-md">
          <q-btn flat no-caps label="Отмена" v-close-popup :disable="saving" />
          <q-btn unelevated no-caps color="primary" label="Сохранить" type="submit" :loading="saving" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>
