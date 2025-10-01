<template>
  <div class="container">
    <h1>Auto Interval Posts</h1>
    <LoadingSpinner v-if="loading"/>
    <div class="posts-grid" v-else>
      <div v-for="post in posts" :key="post.id" class="post-card">
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref, onMounted, onUnmounted} from 'vue'
import type {Post} from '@/shared/types'
import {useFetchJSON} from '@/shared/useFetchJSON'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const posts = ref<Post[]>([])
const loading = ref(true)
let intervalId: number
let controller: AbortController | null = null

const {fetchJSON} = useFetchJSON<Post[]>()

async function loadPost() {
  controller = new AbortController()
  try {
    const data = await fetchJSON('https://jsonplaceholder.typicode.com/posts', controller.signal)
    if (data) posts.value.push(...data)
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadPost()
  intervalId = window.setInterval(loadPost, 5000)
})

onUnmounted(() => {
  clearInterval(intervalId)
  controller?.abort()
})
</script>

<style scoped>
.container {
  max-width: 1000px;
  margin: 1rem auto;
  padding: 0 1rem;
}

h1 {
  margin-bottom: 2rem;
}

.posts-grid {
  display: grid;
  gap: 1rem;
}

.post-card {
  padding: 1rem;
  border: 1px solid #ddd;
}
</style>
