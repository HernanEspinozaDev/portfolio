<template>
  <section id="contact" class="border-b border-[var(--border)] bg-white" aria-labelledby="contact-title" tabindex="-1">
    <div class="shell grid gap-9 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
      <div class="min-w-0 lg:col-span-6">
        <h2 id="contact-title" class="section-title">Conversemos</h2>
        <p class="mt-4 max-w-md leading-relaxed text-[var(--secondary)]">
          Si tienes un proyecto o quieres conversar sobre una colaboración, puedes escribirme por correo o usar el formulario.
        </p>
        <div class="panel mt-6 inline-flex max-w-full flex-wrap items-center gap-2.5 p-2 pl-3">
          <a class="text-link inline-flex min-w-0 items-center gap-2 break-all text-sm font-medium"
            :href="'mailto:' + contactEmail"
          ><Mail :size="16" class="shrink-0" aria-hidden="true" /> {{ contactEmail }}</a>
          <button class="button" type="button" @click="copyEmail">
            <Copy :size="15" aria-hidden="true" /> Copiar correo
          </button>
        </div>
        <p v-if="copyStatus" role="status" class="body-copy mt-2">{{ copyStatus }}</p>
        <ul class="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
          <li>
            <a class="text-link inline-flex items-center gap-2" href="https://github.com/HernanEspinozaDev" target="_blank" rel="noopener noreferrer">
              <CodeXml :size="17" aria-hidden="true" /> GitHub
            </a>
          </li>
          <li>
            <a class="text-link inline-flex items-center gap-2" href="https://www.linkedin.com/in/hernanespinozadev/" target="_blank" rel="noopener noreferrer">
              <BriefcaseBusiness :size="17" aria-hidden="true" /> LinkedIn
            </a>
          </li>
        </ul>
      </div>

      <form class="panel grid gap-4 p-5 sm:p-6 lg:col-span-6" @submit.prevent="sendEmail">
        <div>
          <label for="email">Correo electrónico</label>
          <input id="email" v-model="formData.email" name="email" type="email" autocomplete="email" required />
        </div>
        <div>
          <label for="subject">Asunto</label>
          <input id="subject" v-model="formData.subject" name="subject" required />
        </div>
        <div>
          <label for="message">Mensaje</label>
          <textarea id="message" v-model="formData.message" name="message" rows="4" required></textarea>
        </div>
        <p v-if="sendError" class="text-sm text-[#ba1a1a]" role="alert">{{ sendError }}</p>
        <button class="button button-primary justify-self-start" type="submit" :disabled="isSending">
          <Send :size="16" aria-hidden="true" /> {{ isSending ? 'Enviando…' : 'Enviar mensaje' }}
        </button>
      </form>
    </div>

    <Teleport to="#dialogs">
      <dialog ref="confirmationDialog" class="dialog panel max-w-sm" aria-labelledby="contact-confirmation" @click.self="confirmationDialog.close()">
        <div class="p-6">
          <CheckCircle2 :size="24" aria-hidden="true" class="mb-3 text-[var(--success)]" />
          <h2 id="contact-confirmation" class="card-title">Mensaje enviado</h2>
          <p class="body-copy mt-2">Gracias por escribirme. Te responderé al correo que indicaste.</p>
          <button class="button button-primary mt-5" type="button" autofocus @click="confirmationDialog.close()">Aceptar</button>
        </div>
      </dialog>
    </Teleport>
  </section>
</template>

<script setup>
import { nextTick, reactive, ref } from 'vue';
import emailjs from '@emailjs/browser';
import { CheckCircle2, Copy, CodeXml, BriefcaseBusiness, Mail, Send } from '@lucide/vue';

const contactEmail = 'hernan.espinoza.dev@gmail.com';
const formData = reactive({ email: '', subject: '', message: '' });
const confirmationDialog = ref(null);
const isSending = ref(false);
const sendError = ref('');
const copyStatus = ref('');

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(contactEmail);
    copyStatus.value = 'Correo copiado.';
  } catch {
    copyStatus.value = 'No se pudo copiar el correo. Puedes seleccionarlo o abrirlo directamente.';
  }
}

async function sendEmail() {
  if (isSending.value) return;

  isSending.value = true;
  sendError.value = '';
  try {
    await emailjs.send(
      'service_jz7s5ho',
      'template_ihwi1dp',
      { from_email: formData.email, subject: formData.subject, message: formData.message },
      'Of57a4GRk-uRxt6OM',
    );
  } catch {
    sendError.value = 'Ocurrió un error al enviar tu mensaje. Inténtalo más tarde.';
    return;
  } finally {
    isSending.value = false;
  }

  Object.assign(formData, { email: '', subject: '', message: '' });
  await nextTick();
  confirmationDialog.value.showModal();
}
</script>

<style scoped>
label { display: block; margin-bottom: .375rem; color: var(--ink); font-size: .875rem; font-weight: 600; }
input, textarea {
  display: block;
  width: 100%;
  border: 1px solid var(--border-strong);
  border-radius: .375rem;
  padding: .625rem .75rem;
  color: var(--ink);
  background: var(--canvas);
  font-size: .875rem;
}
textarea { resize: vertical; }
</style>
