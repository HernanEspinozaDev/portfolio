<template>
  <section id="about" class="shell section" aria-labelledby="about-title" tabindex="-1">
    <header class="section-heading grid items-start gap-5 lg:grid-cols-12 lg:gap-12">
      <h2 id="about-title" class="section-title lg:col-span-4">Sobre mí</h2>
      <p class="max-w-[65ch] leading-relaxed text-[var(--secondary)] lg:col-span-8">
        Mi trayectoria comenzó en electrónica, automatización y soporte TI. Hoy trabajo en desarrollo full-stack, infraestructura cloud y automatización de datos. Me interesan la robótica y los sistemas que conectan software y hardware.
      </p>
    </header>

    <h3 class="card-title mb-4">Formación académica</h3>
    <div class="grid gap-4 md:grid-cols-3">
      <article v-for="item in education" :key="item.title" class="panel flex flex-col p-5 sm:p-6">
        <GraduationCap :size="20" aria-hidden="true" class="mb-3 text-[var(--accent)]" />
        <p class="eyebrow">{{ item.date }}</p>
        <h4 class="card-title mt-2">{{ item.title }}</h4>
        <p class="body-copy mb-4 mt-1">{{ item.school }}</p>
        <button v-if="item.url" type="button" class="text-link mt-auto self-start text-sm font-semibold"
          :aria-label="'Ver certificado de ' + item.title" @click="openCertificate(item)"
        >Ver certificado</button>
      </article>
    </div>
    <PdfDialog v-if="certificate" ref="certificateDialog" :title="certificate.title" :url="certificate.url"
      :filename="certificate.title + '.pdf'"
    />
  </section>
</template>

<script setup>
import { nextTick, ref } from 'vue';
import { GraduationCap } from '@lucide/vue';
import PdfDialog from './PdfDialog.vue';
import electronicsPdf from '../assets/tnmelectronica.pdf';
import programmingPdf from '../assets/tnsanalistaprogramador.pdf';

const education = [
  { title: 'Ingeniería en Informática', school: 'INACAP Santiago Centro', date: 'Titulación · 2026' },
  { title: 'Técnico de Nivel Superior Analista Programador', school: 'INACAP Santiago Centro', date: 'Titulación · 2024', url: programmingPdf },
  { title: 'Técnico de Nivel Medio en Electrónica', school: 'Escuela Industrial de San Antonio', date: 'Titulación · 2011', url: electronicsPdf },
];
const certificate = ref(null);
const certificateDialog = ref(null);

async function openCertificate(item) {
  certificate.value = item;
  await nextTick();
  certificateDialog.value.open();
}
</script>
