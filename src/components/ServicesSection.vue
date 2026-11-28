<template>
  <section id="services" class="shell section" aria-labelledby="services-title" tabindex="-1">
    <header class="section-heading">
      <h2 id="services-title" class="section-title">Servicios</h2>
    </header>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="{ title, description, icon } in services" :key="title" class="panel p-5 sm:p-6">
        <component :is="icon" :size="20" class="mb-4 text-[var(--accent)]" aria-hidden="true" />
        <h3 class="card-title mb-2">{{ title }}</h3>
        <p class="body-copy">{{ description }}</p>
      </article>
    </div>
  </section>
</template>

<script setup>
import { Building2, CodeXml, LifeBuoy, PanelsTopLeft, Smartphone, Store } from '@lucide/vue';

const services = [
  { title: 'Desarrollo web', description: 'Sitios responsivos y aplicaciones web con APIs y bases de datos.', icon: CodeXml },
  { title: 'Soporte de software', description: 'Mantenimiento de aplicaciones existentes, corrección de errores y mejoras funcionales.', icon: LifeBuoy },
  { title: 'Aplicaciones móviles', description: 'Desarrollo de aplicaciones y módulos móviles a medida.', icon: Smartphone },
  { title: 'Soluciones empresariales', description: 'Herramientas web para la gestión interna y la comunicación corporativa.', icon: Building2 },
  { title: 'Diseño web', description: 'Rediseño de interfaces para mejorar la navegación y la experiencia de uso.', icon: PanelsTopLeft },
  { title: 'Sitios para pymes', description: 'Sitios para mostrar productos y servicios, con canales de contacto e integraciones a medida.', icon: Store },
];
</script>
