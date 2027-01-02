// Technology marks from simple-icons (CC0). A page holds each mark it uses once, in a sprite.
import { readdirSync, readFileSync } from 'node:fs';
import { escapeHtml, html } from '../html.js';

// name of the file in src/images/logos: [colour on light, colour on dark]
const LOGOS = {
  rust: ['#b7410e', '#e4703a'],
  go: ['#0088a8', '#29c5e6'],
  react: ['#087ea4', '#61dafb'],
  nextdotjs: ['#111', '#fff'],
  typescript: ['#3178c6', '#5aa2ec'],
  postgresql: ['#336791', '#7fb2dc'],
  claude: ['#c4633f', '#d97757'],
  nestjs: ['#d6123b', '#f0506e'],
  laravel: ['#e3342f', '#ff5a4f'],
  php: ['#6169a8', '#a0a7de'],
  python: ['#3776ab', '#ffd343'],
  dotnet: ['#512bd4', '#a68cff'],
  threedotjs: ['#111', '#fff'],
  mariadb: ['#1f4f70', '#7db4d8'],
  tailwindcss: ['#0891b2', '#38bdf8'],
  docker: ['#1d78d8', '#4ba3f7'],
  githubactions: ['#1f6fd6', '#5a9bf0'],
  redux: ['#764abc', '#a98be0'],
  mui: ['#0070d6', '#4aa3ff'],
  socketdotio: ['#111', '#fff'],
  drizzle: ['#5c8a00', '#c5f74f'],
  electron: ['#2b7a8c', '#6cc7d9'],
  sqlite: ['#0f5b85', '#5fb2dd'],
  redis: ['#d82c20', '#ff5a4a'],
  prisma: ['#2d3748', '#c9d3e0'],
  shadcnui: ['#111', '#fff'],
  vitest: ['#4b7a0b', '#9bd13f'],
  git: ['#d8431f', '#f0603f'],
  markdown: ['#111', '#fff'],
  openapiinitiative: ['#4c7a0b', '#97c93d'],
  onnx: ['#5b5b5b', '#c8c8c8'],
  caddy: ['#1a7f37', '#3fc466'],
  zod: ['#2f5fc4', '#7da2f2'],
  jsonwebtokens: ['#111', '#fff'],
  reactquery: ['#d92c43', '#ff5a6e'],
  fastify: ['#111', '#fff'],
  pandas: ['#150458', '#a99cf0'],
  json: ['#555', '#c8c8c8'],
  vite: ['#6a3df0', '#a78bfa'],
  langgraph: ['#1c5b4c', '#63c9b0'],
  ollama: ['#111', '#fff'],
  framer: ['#111', '#fff'],
  blender: ['#d06a00', '#f5922f'],
  ffmpeg: ['#137313', '#45b845'],
  astro: ['#c23a00', '#ff6a2b'],
  natsdotio: ['#1a7f9c', '#4bc4e3'],
  fastapi: ['#00806f', '#2cc7b0'],
  express: ['#111', '#fff'],
  django: ['#0c4b33', '#4cc38a'],
  flask: ['#2b7a8c', '#6cc7d9'],
  mysql: ['#3b6f94', '#7db4d8'],
  inertia: ['#7a3ff2', '#b79bff'],
  numpy: ['#013243', '#6cb6e8'],
  scikitlearn: ['#c96a10', '#f7931e'],
  sqlalchemy: ['#b3200b', '#ff6a55'],
  nginx: ['#008a36', '#33c46a'],
  linux: ['#111', '#fcc624'],
  javascript: ['#a88a00', '#f7df1e'],
  openai: ['#111', '#fff'],
  vuedotjs: ['#2f9a6c', '#4fc08d'],
  angular: ['#c3002f', '#ff5470'],
  wordpress: ['#21759b', '#5fb3d8'],
  langchain: ['#1c5b4c', '#63c9b0'],
};

// Finds the mark for a technology as it is written in a project's `stack`. The first match wins.
const NAMES = [
  [/^rust|^tokio|^axum/i, 'rust'],
  [/^go$|^chi$/i, 'go'],
  [/^next/i, 'nextdotjs'],
  [/react query|tanstack query/i, 'reactquery'],
  [/^react( \d+)?$/i, 'react'],
  [/typescript/i, 'typescript'],
  [/postgres/i, 'postgresql'],
  [/claude/i, 'claude'],
  [/nest/i, 'nestjs'],
  [/laravel/i, 'laravel'],
  [/^php/i, 'php'],
  [/^python/i, 'python'],
  [/\.net|c#|wpf/i, 'dotnet'],
  [/three/i, 'threedotjs'],
  [/maria/i, 'mariadb'],
  [/tailwind/i, 'tailwindcss'],
  [/docker/i, 'docker'],
  [/actions/i, 'githubactions'],
  [/redux/i, 'redux'],
  [/^mui/i, 'mui'],
  [/socket\.io/i, 'socketdotio'],
  [/drizzle/i, 'drizzle'],
  [/electron/i, 'electron'],
  [/sqlite/i, 'sqlite'],
  [/^redis/i, 'redis'],
  [/prisma/i, 'prisma'],
  [/shadcn/i, 'shadcnui'],
  [/vitest/i, 'vitest'],
  [/^git$/i, 'git'],
  [/markdown/i, 'markdown'],
  [/openapi/i, 'openapiinitiative'],
  [/onnx/i, 'onnx'],
  [/caddy/i, 'caddy'],
  [/^zod/i, 'zod'],
  [/jwt/i, 'jsonwebtokens'],
  [/fastify/i, 'fastify'],
  [/pandas/i, 'pandas'],
  [/json schema/i, 'json'],
  [/^vite$/i, 'vite'],
  [/langgraph/i, 'langgraph'],
  [/ollama/i, 'ollama'],
  [/^motion/i, 'framer'],
  [/blender/i, 'blender'],
  [/ffmpeg/i, 'ffmpeg'],
  [/astro/i, 'astro'],
  [/nats/i, 'natsdotio'],
  [/fastapi/i, 'fastapi'],
  [/^express/i, 'express'],
  [/^django/i, 'django'],
  [/^flask/i, 'flask'],
  [/^mysql/i, 'mysql'],
  [/inertia/i, 'inertia'],
  [/^numpy/i, 'numpy'],
  [/^scikit/i, 'scikitlearn'],
  [/sqlalchemy/i, 'sqlalchemy'],
  [/^nginx/i, 'nginx'],
  [/^linux/i, 'linux'],
  [/^javascript/i, 'javascript'],
  [/^openai/i, 'openai'],
  [/^langchain/i, 'langchain'],
  [/^wordpress/i, 'wordpress'],
  [/^vue/i, 'vuedotjs'],
  [/^angular/i, 'angular'],
];

export const logoKey = (technology) => NAMES.find(([pattern]) => pattern.test(technology))?.[1];

export function logo(key) {
  if (!LOGOS[key]) throw new Error(`There is no logo called "${key}"`);
  const [onLight, onDark] = LOGOS[key];
  return html`
    <svg class="logo" viewBox="0 0 24 24" style="--logo-light: ${onLight}; --logo-dark: ${onDark}"
        aria-hidden="true">
      <use href="/assets/logos.svg#logo-${key}"></use>
    </svg>
  `;
}

/** A technology with its mark in front, when it has one. */
export const technology = (name) => {
  const key = logoKey(name);
  return `${key ? logo(key) : ''}${escapeHtml(name)}`;
};

/** One cacheable external sprite containing every logo mark in src/images/logos/. */
export function buildLogoSprite() {
  const folder = new URL('../../images/logos/', import.meta.url);
  const files = readdirSync(folder)
    .filter((file) => file.endsWith('.svg'))
    .sort();
  const symbols = files.map((file) => {
    const key = file.slice(0, -4);
    const svg = readFileSync(new URL(file, folder), 'utf8');
    const path = svg.match(/ d="([^"]+)"/)[1];
    return `<symbol id="logo-${key}" viewBox="0 0 24 24"><path d="${path}"/></symbol>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>`;
}
