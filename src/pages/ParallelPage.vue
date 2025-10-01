<template>
  <div class="container">
    <h1>Posts & Comments</h1>
    <LoadingSpinner v-if="loading"/>
    <div v-else class="sections">
      <section>
        <h2>Posts</h2>
        <div class="posts-grid">
          <div v-for="post in posts" :key="post.id" class="post-card">
            <h3>{{ post.title }}</h3>
            <p>{{ post.body }}</p>
          </div>
        </div>
      </section>

      <section>
        <h2>Comments</h2>
        <div class="comments-grid">
          <div v-for="comment in comments" :key="comment.id" class="comment-card">
            <strong>{{ comment.name }}</strong> <em>({{ comment.email }})</em>
            <p>{{ comment.body }}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref, onMounted, onUnmounted} from 'vue'
import type {Post, Comment} from '@/shared/types'
import {useFetchJSON} from '@/shared/useFetchJSON'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const posts = ref<Post[]>([])
const comments = ref<Comment[]>([])
const loading = ref(true)
let controller: AbortController | null = null

const {fetchJSON: fetchPosts} = useFetchJSON<Post[]>()
const {fetchJSON: fetchComments} = useFetchJSON<Comment[]>()

async function loadAll() {
  controller = new AbortController()
  const urls = [
    'https://jsonplaceholder.typicode.com/posts',
    'https://jsonplaceholder.typicode.com/comments'
  ] as const

  try {
    const [postsData, commentsData] = await Promise.all([
      fetchPosts(urls[0]!, controller.signal),
      fetchComments(urls[1]!, controller.signal)
    ])
    if (postsData) posts.value = postsData
    if (commentsData) comments.value = commentsData
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(loadAll)
onUnmounted(() => controller?.abort())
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


.sections {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  @media screen and (min-width: 992px) {
    flex-direction: row;
  }
}

.posts-grid,
.comments-grid {
  display: grid;
  gap: 1rem;
}

.post-card,
.comment-card {
  padding: 1rem;
  border: 1px solid #ddd;
}

</style>
