<template>
  <button v-if="isVisible" type="button" class="button icon-button fixed bottom-4 right-4 z-30"
    aria-label="Volver arriba" @click="scrollToTop"
  ><ArrowUp :size="19" aria-hidden="true" /></button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { ArrowUp } from '@lucide/vue';

const isVisible = ref(false);

function handleScroll() {
  isVisible.value = window.scrollY > 300;
}

function scrollToTop() {
  document.getElementById('top').focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}

onMounted(() => {
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>
