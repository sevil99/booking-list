import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
  const data = ref(defaultValue)

  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (typeof saved === typeof defaultValue) data.value = saved
  } catch (error) {
    console.warn('Не удалось прочитать настройку', key, error)
  }

  watch(data, (value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn('Не удалось сохранить настройку', key, error)
    }
  }, { flush: 'sync' })

  return data
}
