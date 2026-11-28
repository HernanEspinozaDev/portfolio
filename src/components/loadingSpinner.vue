<template>
  <div class="flex items-center gap-2.5 text-sm text-[var(--secondary)]">
    <LoaderCircle :size="22" class="text-[var(--accent)] motion-safe:animate-spin" aria-hidden="true" />
    Cargando portafolio…
  </div>
</template>

<script setup>
import { LoaderCircle } from '@lucide/vue';
</script>
