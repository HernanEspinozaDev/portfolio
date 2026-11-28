# Portafolio

Portafolio desarrollado con Vue, Vite y Tailwind CSS.

## Desarrollo local

Usa Node.js 24 y la versión de pnpm indicada en `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` genera el sitio estático en `dist/`. Puedes revisarlo con `pnpm preview`.

## GitHub Pages

El workflow compila el sitio con pnpm y publica `dist/` cuando hay cambios en `main`. El origen de publicación del repositorio se configura como **GitHub Actions** en **Settings > Pages**.
