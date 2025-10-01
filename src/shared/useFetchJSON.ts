import {ref} from 'vue'

export function useFetchJSON<T>() {
  const loading = ref(false)
  const error = ref<Error | null>(null)

  async function fetchJSON(url: string, signal?: AbortSignal): Promise<T | null> {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(url, {signal})
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
      const data = (await res.json()) as T
      return data
    } catch (err: unknown) {
      if (err instanceof Error) {
        if (err.name !== 'AbortError') {
          console.error(err)
          error.value = err
        }
      } else {
        console.error('Unknown error', err)
        error.value = new Error(String(err))
      }
      return null
    } finally {
      loading.value = false
    }
  }

  return {fetchJSON, loading, error}
}
