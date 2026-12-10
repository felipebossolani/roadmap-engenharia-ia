import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// The site has no content of its own: it renders the README and the stage files.
const etapas = defineCollection({ loader: glob({ pattern: '*.md', base: '../etapas' }) });
const home = defineCollection({ loader: glob({ pattern: 'README.md', base: '..' }) });

export const collections = { etapas, home };
