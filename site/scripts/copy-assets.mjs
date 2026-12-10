// The roadmap PNG lives at the repo root; the site serves it at a stable URL for social previews.
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync(new URL('../public/', import.meta.url), { recursive: true });
copyFileSync(new URL('../../roadmap-engenharia-ia.png', import.meta.url), new URL('../public/roadmap-engenharia-ia.png', import.meta.url));
