/**
 * 문서 관계 그래프 데이터 (빌드 시 계산).
 * - 트리: CS(root) → 분류 → 하위 분류 → 문서
 * - 예정: 분류 Overview의 `## 주제`에서 아직 체크하지 않은 항목
 * - 연관: frontmatter `related` (양방향으로 취급)
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { categories, isMetaDoc } from './categories.mjs';

export type NodeKind = 'root' | 'category' | 'doc' | 'planned';
export interface GraphNode {
	id: string;
	kind: NodeKind;
	label: string;
	depth: number;
	href?: string;
	glyph?: string;
}
export interface GraphLink {
	source: string;
	target: string;
	kind: 'tree' | 'related';
}

type Doc = CollectionEntry<'docs'>;

/** 분류 + 하위 분류를 평탄화. 하위 분류는 부모 dir과 depth를 가진다 */
const allCategories = categories.flatMap((c) => [
	{ dir: c.dir, label: c.label, glyph: c.glyph, parent: null as string | null, depth: 1 },
	...(c.subgroups ?? []).map((s) => ({ dir: s.dir, label: s.label, glyph: s.glyph, parent: c.dir, depth: 2 })),
]);

/** 문서 id가 속한 가장 깊은 분류 */
const categoryOf = (id: string) =>
	allCategories.filter((c) => id.startsWith(`${c.dir}/`)).sort((a, b) => b.dir.length - a.dir.length)[0];

const isArticle = (d: Doc) => d.id.includes('/') && !isMetaDoc(d.id);

/** Overview 본문에서 미완료 주제(- [ ])를 하위 분류(### 제목)별로 추출 */
function plannedTopics(overview: Doc | undefined, dir: string) {
	if (!overview?.body) return [];
	const subs = allCategories.filter((c) => c.parent === dir);
	const topics: { dir: string; label: string }[] = [];
	let current = dir;
	for (const line of overview.body.split(/\r?\n/)) {
		const heading = line.match(/^###\s+(.+?)\s*$/);
		if (heading) current = subs.find((s) => s.label === heading[1])?.dir ?? dir;
		const todo = line.match(/^\s*-\s\[\s\]\s+(.+?)\s*$/);
		if (todo) topics.push({ dir: current, label: todo[1].replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') });
	}
	return topics;
}

export async function buildGraph() {
	const docs = await getCollection('docs');
	const articles = docs.filter(isArticle);
	const nodes: GraphNode[] = [{ id: 'root', kind: 'root', label: 'CS', depth: 0, href: '/wiki/' }];
	const links: GraphLink[] = [];

	for (const c of allCategories) {
		nodes.push({ id: `cat:${c.dir}`, kind: 'category', label: c.label, depth: c.depth, href: `/${c.dir}/`, glyph: c.glyph });
		links.push({ source: c.parent ? `cat:${c.parent}` : 'root', target: `cat:${c.dir}`, kind: 'tree' });
	}

	for (const d of articles) {
		const cat = categoryOf(d.id);
		if (!cat) continue;
		nodes.push({ id: `doc:${d.id}`, kind: 'doc', label: d.data.title, depth: cat.depth + 1, href: `/${d.id}/` });
		links.push({ source: `cat:${cat.dir}`, target: `doc:${d.id}`, kind: 'tree' });
	}

	for (const c of categories) {
		plannedTopics(
			docs.find((d) => d.id === c.dir),
			c.dir,
		).forEach((t, i) => {
			const cat = allCategories.find((a) => a.dir === t.dir)!;
			const id = `plan:${t.dir}:${i}`;
			nodes.push({ id, kind: 'planned', label: t.label, depth: cat.depth + 1, href: `/${c.dir}/` });
			links.push({ source: `cat:${t.dir}`, target: id, kind: 'tree' });
		});
	}

	const seen = new Set<string>();
	for (const d of articles) {
		for (const ref of d.data.related) {
			const key = [d.id, ref.id].sort().join('|');
			if (ref.id === d.id || seen.has(key)) continue;
			seen.add(key);
			links.push({ source: `doc:${d.id}`, target: `doc:${ref.id}`, kind: 'related' });
		}
	}

	return { nodes, links };
}

/** 문서의 연관 문서 (직접 지정한 것 + 이 문서를 지정한 문서) */
export async function relatedDocsOf(id: string) {
	const docs = await getCollection('docs');
	const self = docs.find((d) => d.id === id);
	const ids = new Set<string>([
		...(self?.data.related ?? []).map((r) => r.id),
		...docs.filter((d) => d.data.related.some((r) => r.id === id)).map((d) => d.id),
	]);
	ids.delete(id);
	return docs
		.filter((d) => ids.has(d.id))
		.map((d) => ({ id: d.id, title: d.data.title, href: `/${d.id}/` }))
		.sort((a, b) => a.title.localeCompare(b.title, 'ko'));
}
