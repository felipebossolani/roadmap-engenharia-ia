import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeRepoLinks from './src/rehype-repo-links.mjs';
import rehypeHome from './src/rehype-home.mjs';

// GitHub Pages serves the site under /<repo>/. With a custom domain, set base to '/'.
const base = '/roadmap-engenharia-ia';
const repoUrl = 'https://github.com/felipebossolani/roadmap-engenharia-ia';

export default defineConfig({
  site: 'https://felipebossolani.github.io',
  base,
  trailingSlash: 'always',
  markdown: {
    // remark/rehype instead of the default processor: GitHub-style heading anchors and task lists.
    processor: unified({ rehypePlugins: [rehypeHome, [rehypeRepoLinks, { base, repoUrl }]] }),
  },
});
