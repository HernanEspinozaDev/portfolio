<template>
  <Teleport to="#dialogs">
    <dialog ref="dialog" class="dialog panel pdf-dialog" aria-label="Visor de documentos" @click.self="close" @close="isOpen = false">
      <div class="pdf-layout">
        <header class="flex items-center justify-between gap-3 border-b border-[var(--border)] p-4 sm:px-6">
          <h2 class="card-title">{{ title }}</h2>
          <button class="button icon-button shrink-0" type="button" aria-label="Cerrar visor" autofocus @click="close">
            <X :size="18" aria-hidden="true" />
          </button>
        </header>
        <iframe v-if="isOpen" class="h-full w-full bg-[var(--subtle)]" :src="url" :title="title"></iframe>
        <footer class="flex flex-wrap justify-end gap-2 border-t border-[var(--border)] bg-[var(--canvas)] p-4 sm:px-6">
          <a class="button" :href="url" target="_blank" rel="noopener noreferrer">
            Abrir PDF <ExternalLink :size="15" aria-hidden="true" />
          </a>
          <a class="button button-primary" :href="url" :download="filename">
            Descargar PDF <Download :size="15" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue';
import { Download, ExternalLink, X } from '@lucide/vue';

defineProps({
  title: { type: String, required: true },
  url: { type: String, required: true },
  filename: { type: String, required: true },
});

const dialog = ref(null);
const isOpen = ref(false);

function open() {
  dialog.value.showModal();
  isOpen.value = true;
}

function close() {
  dialog.value.close();
}

defineExpose({ open });
</script>

<style scoped>
.pdf-dialog { width: min(58rem, calc(100% - 2rem)); }
.pdf-layout {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: min(54rem, calc(100dvh - 2rem - 2px));
}
</style>
