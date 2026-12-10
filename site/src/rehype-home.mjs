// On the home page the interactive map replaces the README's title, image, site link
// and stage table/tree. Only README.md is touched; stage pages render as written.
export default function rehypeHome() {
  return (tree, file) => {
    if (!file.path?.endsWith('/README.md')) return;
    const kept = [];
    let skipping = false;
    for (const node of tree.children) {
      if (node.type === 'element') {
        if (/^h2$|^hr$/.test(node.tagName)) skipping = node.tagName === 'h2' && text(node).trim() === 'Etapas';
        if (node.tagName === 'h1') continue;
        if (node.tagName === 'p' && hasImageOrSiteLink(node)) continue;
      }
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
