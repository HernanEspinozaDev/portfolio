<template>
  <section id="skills" class="shell section" aria-labelledby="skills-title" tabindex="-1">
    <header class="section-heading">
      <h2 id="skills-title" class="section-title">Habilidades técnicas</h2>
    </header>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <article v-for="group in skillGroups" :key="group.title" class="panel p-5">
        <div class="mb-4 flex items-start gap-2.5">
          <component :is="group.icon" :size="19" aria-hidden="true" class="mt-0.5 shrink-0 text-[var(--accent)]" />
          <h3 class="card-title">{{ group.title }}</h3>
        </div>
        <ul class="tags">
          <li v-for="skill in group.skills" :key="skill" class="tag">{{ skill }}</li>
        </ul>
      </article>
    </div>

    <div class="mb-5 mt-12 flex flex-wrap items-center justify-between gap-4">
      <h3 class="text-[22px] font-semibold tracking-tight">Certificaciones y cursos</h3>
      <a class="button" href="https://www.credly.com/users/hernan-maximiliano-espinoza-castillo" target="_blank" rel="noopener noreferrer">
        Más credenciales en Credly <ExternalLink :size="15" aria-hidden="true" />
      </a>
    </div>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <article v-for="credential in credentials" :key="credential.title" class="panel flex flex-col p-5">
        <div class="mb-4 flex h-24 items-center justify-center">
          <img v-if="credential.image" :src="credential.image" alt="" class="size-24 object-contain" width="96" height="96" loading="lazy" />
          <BadgeCheck v-else :size="40" class="text-[var(--accent)]" aria-hidden="true" />
        </div>
        <p class="eyebrow">{{ credential.date }}</p>
        <h4 class="card-title mt-1">{{ credential.title }}</h4>
        <p class="body-copy mb-3 mt-1">
          <template v-for="(issuer, index) in credential.issuers" :key="issuer.name">
            <span v-if="index"> · </span>
            <a v-if="issuer.url" class="text-link" :href="issuer.url" target="_blank" rel="noopener noreferrer">{{ issuer.name }}</a>
            <template v-else>{{ issuer.name }}</template>
          </template>
        </p>
        <a v-if="credential.url" class="text-link mt-auto inline-flex items-center gap-1 self-start text-sm font-semibold"
          :href="credential.url" :aria-label="'Ver credencial de ' + credential.title" target="_blank" rel="noopener noreferrer"
        >Ver credencial <ExternalLink :size="13" aria-hidden="true" /></a>
      </article>
    </div>
  </section>
</template>

<script setup>
import { BadgeCheck, Cloud, CodeXml, Database, ExternalLink, Workflow } from '@lucide/vue';
import awsDeveloperImage from '../assets/aws-certified-developer-associate.png';
import awsImage from '../assets/aws-academy-graduate-aws-academy-cloud-architecting.webp';
import googleImage from '../assets/certificado-de-soporte-de-ti-de-google.webp';
import devopsImage from '../assets/devops.webp';
import frontendImage from '../assets/desarrollo-front-end-trainee.png';

const skillGroups = [
  { title: 'Backend y datos', icon: Database, skills: ['Go', 'Rust', 'Python', 'SQL', 'PostgreSQL', 'MongoDB', 'DynamoDB', 'BigQuery', 'Looker Studio', 'REST', 'OpenAPI'] },
  { title: 'Frontend y móvil', icon: CodeXml, skills: ['TypeScript', 'JavaScript', 'Next.js', 'React', 'Vue.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'MapLibre GL', 'React Native', 'Flutter', 'Dart'] },
  { title: 'Cloud y DevOps', icon: Cloud, skills: ['AWS', 'ECS Fargate', 'AWS Amplify', 'AWS Lambda', 'CloudFormation', 'Terraform', 'Docker', 'Linux', 'Bash', 'GitHub Actions'] },
  { title: 'IA y automatización', icon: Workflow, skills: ['MCP', 'Subagentes', 'Skills personalizados', 'Playwright', 'Pruebas en Go'] },
];

const talentoDigital = { name: 'Talento Digital', url: 'https://talentodigitalparachile.cl/' };
const credentials = [
  {
    title: 'AWS Certified Developer – Associate',
    date: '2024–2025',
    issuers: [{ name: 'Amazon Web Services' }],
    url: 'https://www.credly.com/badges/9bcb7155-af49-404d-b807-90545eb03dbd/public_url',
    image: awsDeveloperImage,
  },
  {
    title: 'Especialización DevOps',
    date: 'Mayo – agosto de 2025',
    issuers: [talentoDigital, { name: 'Adalid', url: 'https://www.adalid.cl/' }],
    url: 'https://www.acreditta.com/credential/64a3bd72-6b07-4a6a-a3ed-3453130602b1',
    image: devopsImage,
  },
  {
    title: 'AWS Academy Cloud Architecting',
    date: '2024',
    issuers: [{ name: 'AWS Academy Graduate' }],
    url: 'https://www.credly.com/badges/8bd106ec-6a18-43f1-ab16-2a622da500be/public_url',
    image: awsImage,
  },
  {
    title: 'Desarrollo Front-End Trainee',
    date: 'Julio de 2024 – enero de 2025',
    issuers: [talentoDigital, { name: 'Edutecno', url: 'https://edutecno.cl/' }],
    url: 'https://www.acreditta.com/credential/7d2add32-79ea-46a6-b73f-129ed3b6416f',
    image: frontendImage,
  },
  {
    title: 'Google IT Support Professional Certificate',
    date: '2023',
    issuers: [{ name: 'Google · Coursera' }],
    url: 'https://www.credly.com/badges/c0358dbd-21e4-4263-8ac6-24a96f5a498b/public_url',
    image: googleImage,
  },
];
</script>
