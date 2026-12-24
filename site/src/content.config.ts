import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// The site has no content of its own: it renders the README, the stage files and the reading tracks.
const etapas = defineCollection({ loader: glob({ pattern: '*.md', base: '../etapas' }) });
const trilhas = defineCollection({ loader: glob({ pattern: '*.md', base: '../trilhas' }) });
const home = defineCollection({ loader: glob({ pattern: 'README.md', base: '..' }) });

export const collections = { etapas, trilhas, home };
