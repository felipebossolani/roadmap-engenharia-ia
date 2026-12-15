// On the home page the interactive map replaces the README's title, image, site link
// and stage table/tree; the layout's signup box replaces the README's newsletter section. Only README.md is touched; stage pages render as written.
// "Newsletter" is skipped because the layout renders the signup box on every page.
const SKIPPED = ['Etapas', 'Newsletter'];

export default function rehypeHome() {
  return (tree, file) => {
    if (!file.path?.replaceAll('\\', '/').endsWith('/README.md')) return;
    const kept = [];
    let skipping = false;
    for (const node of tree.children) {
      if (node.type === 'element') {
        if (/^h2$|^hr$/.test(node.tagName)) skipping = node.tagName === 'h2' && SKIPPED.includes(text(node).trim());
        if (node.tagName === 'h1') continue;
        if (node.tagName === 'p' && hasImageOrSiteLink(node)) continue;
      }
      if (node.type === 'raw' && /<img\b/i.test(node.value)) continue;
      if (!skipping) kept.push(node);
    }
    tree.children = kept;
  };
}

function hasImageOrSiteLink(node) {
  if (node.tagName === 'img') return true;
  if (node.tagName === 'a' && String(node.properties?.href ?? '').includes('.github.io/')) return true;
  return (node.children ?? []).some((child) => child.type === 'element' && hasImageOrSiteLink(child));
}

function text(node) {
  if (node.type === 'text') return node.value;
  return (node.children ?? []).map(text).join('');
}
