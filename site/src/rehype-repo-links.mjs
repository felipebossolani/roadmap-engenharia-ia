// The markdown lives in the repo and links between files the way GitHub expects
// (README.md, etapas/04-rag.md#chunking). This maps those links to site routes,
// and anything else in the repo to its page on GitHub.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));

export default function rehypeRepoLinks({ base, repoUrl }) {
  return (tree, file) => {
    const source = file.path ? path.relative(repoRoot, file.path).split(path.sep).join('/') : 'README.md';
    const dir = path.posix.dirname(source);
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'a') return;
      const href = node.properties?.href;
      if (typeof href !== 'string') return;
      if (/^https?:\/\//.test(href)) {
        node.properties.target = '_blank';
        node.properties.rel = ['noopener', 'noreferrer'];
        return;
      }
      node.properties.href = rewrite(href, dir, base, repoUrl);
    });
  };
}

function rewrite(href, dir, base, repoUrl) {
  if (/^([a-z]+:|#|\/)/i.test(href)) return href;
  const [target, hash] = href.split('#');
  const file = path.posix.normalize(path.posix.join(dir, target));
  const fragment = hash ? `#${hash}` : '';
  if (file === 'README.md') return `${base}/${fragment}`;
  const page = file.match(/^(etapas|trilhas)\/([^/]+)\.md$/);
  if (page) return `${base}/${page[1]}/${page[2]}/${fragment}`;
  return `${repoUrl}/blob/main/${file}${fragment}`;
}

function walk(node, visit) {
  visit(node);
  for (const child of node.children ?? []) walk(child, visit);
}
