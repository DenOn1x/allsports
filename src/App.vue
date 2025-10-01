<template>
  <div>
    <nav class="navbar">
      <router-link to="/" exact-active-class="active">Posts</router-link>
      <router-link to="/parallel" exact-active-class="active">Parallel</router-link>
    </nav>
    <router-view/>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 1rem;
}

.navbar a {
  color: #000;
  text-decoration: none;
}

</style>
