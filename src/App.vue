<template>
  <Suspense>
    <div>
      <a class="skip-link" href="#top">Saltar al contenido</a>
      <NavBar @open-cv="cvDialog.open()" />
      <main id="top" tabindex="-1">
        <HeroSection @open-cv="cvDialog.open()" />
        <LatestProjSection />
        <ServicesSection />
        <AboutSection />
        <ExperienceAndSkills />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
      <PdfDialog ref="cvDialog" title="Currículum de Hernán Espinoza" :url="cvUrl" :filename="cvFilename" />
    </div>
    <template #fallback>
      <div class="grid min-h-screen place-items-center" role="status">
        <LoadingSpinner />
      </div>
    </template>
  </Suspense>
</template>

<script setup>
import { defineAsyncComponent, ref } from 'vue';
import NavBar from './components/NavBar.vue';
import HeroSection from './components/HeroSection.vue';
import PdfDialog from './components/PdfDialog.vue';
import Footer from './components/Footer.vue';
import BackToTop from './components/BackToTop.vue';
import LoadingSpinner from './components/loadingSpinner.vue';
import cvUrl from './assets/CV_Hernan_Espinoza_Software_Cloud_Engineer.pdf';

const LatestProjSection = defineAsyncComponent(() => import('./components/LatestProjSection.vue'));
const ServicesSection = defineAsyncComponent(() => import('./components/ServicesSection.vue'));
const AboutSection = defineAsyncComponent(() => import('./components/AboutSection.vue'));
const ExperienceAndSkills = defineAsyncComponent(() => import('./components/ExperienceAndSkills.vue'));
const ContactSection = defineAsyncComponent(() => import('./components/ContactSection.vue'));

const cvDialog = ref(null);
const cvFilename = 'CV_Hernan_Espinoza_Software_Cloud_Engineer.pdf';
</script>
