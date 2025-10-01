<template>
  <div class="loading-spinner">
    <span></span>
    <span></span>
    <span></span>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.loading-spinner {
  display: flex;
  align-items: center;
  gap: .5rem;
}

.loading-spinner span {
  width: 10px;
  height: 10px;
  background-color: #000;
  border-radius: 50%;
  display: inline-block;
  animation: bounce 0.5s infinite alternate;
}

.loading-spinner span:nth-child(2) {
  animation-delay: 0.2s;
}

.loading-spinner span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes bounce {
  0% {
    transform: translateY(0);
    opacity: 0.5;
  }
  100% {
    transform: translateY(-10px);
    opacity: 1;
  }
}
</style>
