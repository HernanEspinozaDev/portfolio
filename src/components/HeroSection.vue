<template>
  <section class="shell border-b border-[var(--border)] pb-16 pt-12 lg:pb-24 lg:pt-20" aria-labelledby="hero-title">
    <div class="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
      <div class="flex flex-col gap-6 lg:col-span-7">
        <ul class="flex flex-wrap gap-2.5 text-xs font-medium">
          <li v-for="{ label, icon } in highlights" :key="label" class="panel inline-flex items-center gap-1.5 !rounded-full px-3 py-1">
            <component :is="icon" :size="14" class="text-[var(--accent)]" aria-hidden="true" />
            {{ label }}
          </li>
        </ul>

        <h1 id="hero-title" class="max-w-[17em] text-balance text-[30px] font-bold leading-[1.14] tracking-[-.025em] lg:text-[44px]">
          Desarrollo full-stack, infraestructura cloud y flujos de ingeniería con IA.
        </h1>
        <p class="max-w-[61ch] text-pretty leading-[1.65] text-[var(--secondary)]">
          Soy Hernán Espinoza, ingeniero en informática. Construyo APIs y aplicaciones con Go, Next.js y PostgreSQL, y las llevo a producción con AWS, Linux y Docker. Integro agentes y herramientas MCP en flujos de desarrollo y validación.
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-2">
          <a class="button button-primary" href="#projects">Ver proyectos <ArrowDown :size="16" aria-hidden="true" /></a>
          <a class="button" href="#contact">Contáctame</a>
          <button class="button" type="button" @click="$emit('open-cv')">Ver CV</button>
          <div class="flex items-center gap-1 border-l border-[var(--border)] pl-2">
            <a class="inline-flex min-h-9 items-center gap-1.5 rounded px-2 text-xs font-medium text-[var(--secondary)] hover:bg-[var(--subtle)] hover:text-[var(--accent)]"
              href="https://github.com/HernanEspinozaDev" target="_blank" rel="noopener noreferrer">
              <CodeXml :size="16" aria-hidden="true" /> GitHub
            </a>
            <a class="inline-flex min-h-9 items-center gap-1.5 rounded px-2 text-xs font-medium text-[var(--secondary)] hover:bg-[var(--subtle)] hover:text-[var(--accent)]"
              href="https://www.linkedin.com/in/hernanespinozadev/" target="_blank" rel="noopener noreferrer">
              <BriefcaseBusiness :size="16" aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>
      </div>

      <article class="panel overflow-hidden lg:col-span-5">
        <div class="h-1 bg-[var(--accent)]" aria-hidden="true"></div>
        <header class="border-b border-[var(--border)] bg-[var(--canvas)] px-6 py-4">
          <h2 class="eyebrow !text-[var(--ink)]">Perfil técnico <span aria-hidden="true">/</span> Hernán Espinoza</h2>
        </header>
        <dl class="divide-y divide-[var(--border)] px-6">
          <div v-for="{ label, value } in profile" :key="label" class="flex flex-col gap-1 py-4">
            <dt class="text-xs font-medium text-[var(--muted)]">{{ label }}</dt>
            <dd class="mono">{{ value }}</dd>
          </div>
        </dl>
      </article>
    </div>
  </section>
</template>

<script setup>
import { ArrowDown, Cloud, Cpu, CodeXml, GraduationCap, BriefcaseBusiness } from '@lucide/vue';

defineEmits(['open-cv']);

const highlights = [
  { label: 'Ingeniero en Informática', icon: GraduationCap },
  { label: 'Cloud y DevOps', icon: Cloud },
  { label: 'Orquestación de agentes', icon: Cpu },
];
const profile = [
  { label: 'Stack principal', value: 'Go · Next.js · TypeScript · PostgreSQL' },
  { label: 'Cloud y sistemas', value: 'AWS · Linux · Docker · CI/CD' },
  { label: 'IA aplicada', value: 'MCP · Subagentes · Skills personalizados' },
  { label: 'Ubicación', value: 'Cartagena / Santiago, Chile' },
];
</script>
