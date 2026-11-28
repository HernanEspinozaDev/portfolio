import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import App from './App.vue';

export async function render() {
  const context = {};
  const appHtml = await renderToString(createSSRApp(App), context);
  return { appHtml, dialogHtml: context.teleports?.['#dialogs'] ?? '' };
}
