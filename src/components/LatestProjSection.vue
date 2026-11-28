<template>
  <section id="projects" class="shell section" aria-labelledby="projects-title" tabindex="-1">
    <div class="section-heading flex flex-wrap items-end justify-between gap-5">
      <div>
        <h2 id="projects-title" class="section-title">Proyectos destacados</h2>
        <div class="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar proyectos">
          <button v-for="category in categories" :key="category.id" type="button" class="filter"
            :aria-pressed="selectedCategory === category.id" aria-controls="project-track" @click="selectCategory(category.id)"
          >{{ category.label }}<template v-if="category.id === 'all'"> ({{ projects.length }})</template></button>
        </div>
      </div>
      <div class="flex items-center gap-2.5">
        <p class="mono mr-1 tabular-nums text-[var(--muted)]" aria-live="polite">
          <span class="sr-only">Primer proyecto visible</span>
          {{ String(firstVisible + 1).padStart(2, '0') }} / {{ String(filteredProjects.length).padStart(2, '0') }}
        </p>
        <button class="button icon-button" type="button" aria-label="Proyecto anterior" aria-controls="project-track"
          :disabled="atStart" @click="move(-1)"
        ><ChevronLeft :size="18" aria-hidden="true" /></button>
        <button class="button icon-button" type="button" aria-label="Proyecto siguiente" aria-controls="project-track"
          :disabled="atEnd" @click="move(1)"
        ><ChevronRight :size="18" aria-hidden="true" /></button>
      </div>
    </div>

    <div id="project-track" ref="track" class="project-track" tabindex="0" role="region" aria-label="Carrusel de proyectos"
      @scroll.passive="updatePosition"
    >
      <article v-for="project in filteredProjects" :key="project.id" class="panel project-card">
        <header class="flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4 sm:px-6">
          <div>
            <p class="eyebrow">{{ project.organization || categoryNames[project.category] }}</p>
            <h3 class="card-title mt-0.5">{{ project.title }}</h3>
          </div>
          <div v-if="project.architecture" class="flex rounded-md border border-[var(--border)] bg-[var(--canvas)] p-0.5 text-xs"
            role="group" :aria-label="'Vista de ' + project.title"
          >
            <button type="button" class="view-toggle" :aria-pressed="!showArchitecture[project.id]"
              @click="showArchitecture[project.id] = false"
            >Vista general</button>
            <button type="button" class="view-toggle" :aria-pressed="!!showArchitecture[project.id]"
              @click="showArchitecture[project.id] = true"
            >Arquitectura</button>
          </div>
        </header>

        <div class="project-body flex flex-1 flex-col gap-4">
          <div v-if="showArchitecture[project.id]" class="preview p-4">
            <p class="eyebrow mb-2">Arquitectura</p>
            <p class="body-copy">{{ project.architecture }}</p>
          </div>
          <div v-else-if="project.preview" class="preview p-3.5">
            <p class="eyebrow border-b border-[var(--border)] pb-2.5 !text-[var(--accent)]">{{ project.preview.label }}</p>
            <ol class="grid gap-1.5 pt-2.5 sm:grid-cols-3">
              <li v-for="(step, index) in project.preview.steps" :key="step"
                class="flex items-center gap-2 rounded border border-[var(--border)] bg-white px-2.5 py-2 font-mono text-xs leading-snug"
              >
                <span class="text-[var(--accent)]" aria-hidden="true">{{ index + 1 }}.</span>{{ step }}
              </li>
            </ol>
          </div>
          <div v-else-if="project.image" class="overflow-hidden"
            :class="project.imageFit === 'compact' ? 'preview' : 'project-image-wide'"
          >
            <img :src="project.image" :alt="project.imageAlt" class="block w-full"
              :class="{
                'h-32 object-contain p-3': project.imageFit === 'compact',
                'aspect-[2/1] object-contain': project.imageFit === 'logo',
                'aspect-[2/1] object-cover object-top': !project.imageFit,
              }"
              loading="lazy"
            />
          </div>

          <p class="body-copy">{{ project.summary }}</p>
          <ul v-if="project.stack" class="tags mt-auto" :aria-label="'Tecnologías de ' + project.title">
            <li v-for="technology in project.stack" :key="technology" class="tag">{{ technology }}</li>
          </ul>
        </div>
        <footer class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-4 sm:px-6">
          <button class="button" type="button" @click="openCase(project)">
            Ver caso <ArrowUpRight :size="15" aria-hidden="true" />
          </button>
          <div class="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span v-if="project.privateCode" class="inline-flex items-center gap-1 text-[var(--muted)]">
              <LockKeyhole :size="14" aria-hidden="true" /> Código privado
            </span>
            <a v-else-if="project.repo" class="text-link inline-flex items-center gap-1" :href="project.repo" target="_blank" rel="noopener noreferrer">
              Código <CodeXml :size="15" aria-hidden="true" />
            </a>
            <a v-if="project.site" class="text-link inline-flex items-center gap-1" :href="project.site" target="_blank" rel="noopener noreferrer">
              {{ project.siteLabel || 'Ver sitio' }} <ExternalLink :size="15" aria-hidden="true" />
            </a>
          </div>
        </footer>
      </article>
    </div>

    <Teleport to="#dialogs">
      <dialog ref="caseDialog" class="dialog panel" aria-labelledby="case-title" @click.self="caseDialog.close()">
        <template v-if="activeProject">
          <header class="flex items-start justify-between gap-4 border-b border-[var(--border)] p-5 sm:p-6">
            <div>
              <p class="eyebrow">{{ activeProject.organization || categoryNames[activeProject.category] }}</p>
              <h2 id="case-title" class="mt-1 text-[22px] font-semibold">{{ activeProject.title }}</h2>
            </div>
            <button class="button icon-button shrink-0" type="button" aria-label="Cerrar caso" autofocus @click="caseDialog.close()">
              <X :size="18" aria-hidden="true" />
            </button>
          </header>
          <div class="space-y-4 p-5 sm:p-6">
            <p class="body-copy">{{ activeProject.summary }}</p>
            <p v-if="activeProject.details" class="body-copy">{{ activeProject.details }}</p>
            <div>
              <h3 class="mb-1 text-sm font-semibold">Arquitectura</h3>
              <p class="body-copy">{{ activeProject.architecture }}</p>
            </div>
            <ul class="tags" aria-label="Tecnologías">
              <li v-for="technology in activeProject.stack" :key="technology" class="tag">{{ technology }}</li>
            </ul>
          </div>
          <footer v-if="activeProject.repo || activeProject.site || activeProject.privateCode"
            class="flex flex-wrap items-center gap-3 border-t border-[var(--border)] bg-[var(--canvas)] p-5 sm:px-6"
          >
            <span v-if="activeProject.privateCode" class="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted)]">
              <LockKeyhole :size="14" aria-hidden="true" /> Código privado
            </span>
            <a v-else-if="activeProject.repo" class="button" :href="activeProject.repo" target="_blank" rel="noopener noreferrer">Ver código</a>
            <a v-if="activeProject.site" class="button button-primary" :href="activeProject.site" target="_blank" rel="noopener noreferrer">
              {{ activeProject.siteLabel || 'Ver sitio' }} <ExternalLink :size="15" aria-hidden="true" />
            </a>
          </footer>
        </template>
      </dialog>
    </Teleport>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, CodeXml, LockKeyhole, X } from '@lucide/vue';
import { projects } from '../data/projects.js';

const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'web', label: 'Desarrollo web' },
  { id: 'mobile', label: 'App móvil' },
  { id: 'data', label: 'Datos y automatización' },
];
const categoryNames = Object.fromEntries(categories.map(({ id, label }) => [id, label]));
const selectedCategory = ref('all');
const filteredProjects = computed(() => selectedCategory.value === 'all'
  ? projects
  : projects.filter(project => project.category === selectedCategory.value));

const showArchitecture = reactive({});
const track = ref(null);
const firstVisible = ref(0);
const atStart = ref(true);
const atEnd = ref(false);
const caseDialog = ref(null);
const activeProject = ref(null);
let resizeObserver;

function updatePosition() {
  const { children, scrollLeft, scrollWidth, clientWidth } = track.value;
  const step = children.length > 1 ? children[1].offsetLeft - children[0].offsetLeft : clientWidth;
  firstVisible.value = Math.max(0, Math.min(children.length - 1, Math.round(scrollLeft / (step || 1))));
  atStart.value = scrollLeft <= 1;
  atEnd.value = scrollLeft + clientWidth >= scrollWidth - 1;
}

async function selectCategory(category) {
  if (selectedCategory.value === category) return;
  selectedCategory.value = category;
  await nextTick();
  track.value.scrollLeft = 0;
  updatePosition();
}

function move(direction) {
  const cards = track.value.children;
  const target = cards[firstVisible.value + direction];
  if (!target) return;
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  track.value.scrollTo({ left: target.offsetLeft - cards[0].offsetLeft, behavior });
}

async function openCase(project) {
  activeProject.value = project;
  await nextTick();
  caseDialog.value.showModal();
}

onMounted(() => {
  resizeObserver = new ResizeObserver(updatePosition);
  resizeObserver.observe(track.value);
  updatePosition();
});

onBeforeUnmount(() => resizeObserver?.disconnect());
</script>

<style scoped>
.filter {
  border: 1px solid var(--border-strong);
  border-radius: 9999px;
  background: var(--surface);
  padding: .375rem .8rem;
  color: var(--secondary);
  font-size: .75rem;
  font-weight: 600;
}
.filter:hover { border-color: var(--accent); }
.filter[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: #fff; }
.project-track {
  position: relative;
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: .25rem .25rem .75rem;
  margin-inline: -.25rem;
  scrollbar-width: thin;
  scrollbar-color: var(--border-strong) transparent;
  scroll-padding-inline: .25rem;
}
.project-card { display: flex; flex: 0 0 100%; flex-direction: column; min-width: 0; scroll-snap-align: start; }
.project-body {
  --project-gutter: 1.25rem;
  padding: 1.25rem var(--project-gutter);
}
.project-image-wide {
  margin: -1.25rem calc(-1 * var(--project-gutter)) 0;
  background: var(--canvas);
  border-bottom: 1px solid var(--border);
}
.preview { min-height: 8rem; border: 1px solid var(--border); border-radius: .375rem; background: var(--canvas); }
.view-toggle { border-radius: .25rem; padding: .35rem .5rem; color: var(--secondary); white-space: nowrap; }
.view-toggle[aria-pressed="true"] { background: var(--accent-tint); color: var(--accent); font-weight: 600; }
@media (min-width: 640px) {
  .project-body { --project-gutter: 1.5rem; }
}
@media (min-width: 768px) {
  .project-card { flex-basis: calc((100% - 1.5rem) / 2); }
}
</style>
