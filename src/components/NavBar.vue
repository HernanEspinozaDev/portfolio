<template>
  <header class="sticky top-0 z-40 border-b border-[var(--border)] bg-[#f8fafc]/95 backdrop-blur-md" @keydown.esc="closeMenu(true)">
    <div class="shell flex min-h-16 items-center justify-between gap-3">
      <a class="flex min-w-0 items-center gap-3 rounded" href="#top" @click="closeMenu()">
        <img src="../assets/hernan-espinoza-dev.png" alt="" width="198" height="192" class="size-10 shrink-0 rounded-lg object-contain sm:size-11" />
        <span class="min-w-0">
          <span class="block font-semibold leading-tight sm:text-[17px]">Hernán Espinoza</span>
          <span class="mono hidden text-[11px] text-[var(--muted)] xl:block">@HernanEspinozaDev</span>
        </span>
      </a>

      <nav id="portfolio-nav" aria-label="Navegación principal"
        class="absolute inset-x-0 top-full border-b border-[var(--border)] bg-[var(--canvas)] px-6 py-3 md:static md:block md:border-0 md:bg-transparent md:p-0"
        :class="{ hidden: !menuOpen }"
      >
        <ul class="flex flex-col gap-1 md:flex-row md:items-center md:gap-5 lg:gap-7">
          <li v-for="item in menu" :key="item.href">
            <a :href="item.href" class="block rounded py-2 text-sm font-medium text-[var(--secondary)] hover:text-[var(--accent)]"
              @click="goToSection(item.href)"
            >{{ item.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <button class="button button-primary whitespace-nowrap" type="button" aria-label="Ver currículum" @click="$emit('open-cv')">
          <FileText :size="16" aria-hidden="true" /> <span class="hidden lg:inline">Ver</span> CV
        </button>
        <button ref="menuButton" class="button icon-button md:hidden" type="button"
          :aria-label="menuOpen ? 'Cerrar menú' : 'Abrir menú'" :aria-expanded="menuOpen" aria-controls="portfolio-nav"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="19" aria-hidden="true" />
          <Menu v-else :size="19" aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { FileText, Menu, X } from '@lucide/vue';

defineEmits(['open-cv']);

const menuOpen = ref(false);
const menuButton = ref(null);
const menu = [
  { label: 'Proyectos', href: '#projects' },
  { label: 'Servicios', href: '#services' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Habilidades', href: '#skills' },
  { label: 'Contacto', href: '#contact' },
];

function closeMenu(restoreFocus = false) {
  if (!menuOpen.value) return;
  menuOpen.value = false;
  if (restoreFocus) menuButton.value.focus();
}

function goToSection(href) {
  closeMenu();
  document.querySelector(href)?.focus({ preventScroll: true });
}
</script>
