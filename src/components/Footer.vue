<template>
  <footer class="bg-white">
    <div class="shell flex flex-wrap items-center justify-between gap-4 py-6">
      <a href="https://hotusoft.com" target="_blank" rel="noopener noreferrer" aria-label="Visitar HotuSoft">
        <img src="../assets/HotuSoft-Logo-Large.webp" alt="HotuSoft" class="h-8 w-auto object-contain" width="130" height="32" />
      </a>
      <p class="body-copy">© {{ year }} HotuSoft · Hernán Espinoza</p>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>
