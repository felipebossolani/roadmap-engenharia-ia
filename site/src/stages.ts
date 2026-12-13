// Builds the roadmap map from the stage markdown: topics come from the headings,
// connections from the "Conecta com" and "Base em" lines.
import { getCollection, render } from 'astro:content';

export interface Topic {
  key: string; // `${stageId}#${slug}`
  text: string;
  slug: string;
  group?: string;
}

export interface Stage {
  id: string;
  number: string;
  name: string;
  summary: string;
  topics: Topic[];
  checklist: number;
}

const NOT_TOPICS = new Set(['Você domina quando', 'No projeto']);
const LINK = /\]\(([^)#\s]+)\.md(?:#([^)\s]+))?\)/g;

export async function loadRoadmap() {
  const entries = (await getCollection('etapas')).sort((a, b) => a.id.localeCompare(b.id));
  const stages: Stage[] = [];
  // key -> keys it points to. A key is a topic (`stage#slug`) or a whole stage (`stage`).
  const edges = new Map<string, Set<string>>();
  const addEdge = (from: string, to: string) => {
    if (!edges.has(from)) edges.set(from, new Set());
    edges.get(from)!.add(to);
  };

  for (const entry of entries) {
    const { headings } = await render(entry);
    const title = headings.find((h) => h.depth === 1)?.text ?? entry.id;
    const [number, ...rest] = title.split('. ');
    const body = entry.body ?? '';
    const lines = body.split('\n');
    const slugByText = new Map(headings.map((h) => [h.text, h.slug]));

    const sections = headings.filter((h) => h.depth >= 2 && !NOT_TOPICS.has(h.text));
    const topics: Topic[] = [];
    let group: string | undefined;
    sections.forEach((h, i) => {
      const isGroup = (sections[i + 1]?.depth ?? 0) > h.depth;
      if (isGroup) group = h.text;
      else topics.push({ key: `${entry.id}#${h.slug}`, text: h.text, slug: h.slug, group: h.depth > 2 ? group : undefined });
    });

    let current = entry.id;
    for (const line of lines) {
      const heading = line.match(/^#{2,}\s+(.+?)\s*$/);
      if (heading) {
        const slug = slugByText.get(heading[1]);
        current = slug ? `${entry.id}#${slug}` : entry.id;
        continue;
      }
      if (!/^\*\*(Conecta com|Base em [^*]+):\*\*/.test(line)) continue;
      for (const [, file, anchor] of line.matchAll(LINK)) {
        addEdge(current, anchor ? `${file}#${decodeURIComponent(anchor)}` : file);
      }
    }

    const checklistStart = lines.findIndex((l) => /^#{2,}\s+Você domina quando/.test(l));
    const checklist = checklistStart < 0 ? 0 : lines.slice(checklistStart).filter((l) => /^- \[[ x]\]/.test(l)).length;
    const summary = lines.slice(1).find((l) => l.trim() && !l.startsWith('#')) ?? '';

    stages.push({ id: entry.id, number, name: rest.join('. '), summary, topics, checklist });
  }

  // Related = everything a key points to plus everything pointing to it.
  const related: Record<string, string[]> = {};
  const relate = (a: string, b: string) => {
    (related[a] ??= []).includes(b) || related[a].push(b);
  };
  for (const [from, targets] of edges) {
    for (const to of targets) {
      relate(from, to);
      relate(to, from);
    }
  }
  return { stages, related };
}
