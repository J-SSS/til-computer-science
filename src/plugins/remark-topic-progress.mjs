/**
 * 분류 Overview의 `## 주제` 제목 옆에 체크리스트 진행 상황(완료 / 전체)을 붙인다.
 * 문서 안의 모든 체크리스트 항목(- [ ], - [x])을 센다.
 */
const HEADING_TEXT = '주제';

const walk = (node, fn) => {
	fn(node);
	for (const child of node.children ?? []) walk(child, fn);
};

export default function remarkTopicProgress() {
	return (tree) => {
		let heading;
		walk(tree, (n) => {
			if (!heading && n.type === 'heading' && n.depth === 2 && n.children?.[0]?.value === HEADING_TEXT) heading = n;
		});
		if (!heading) return;

		let done = 0;
		let total = 0;
		walk(tree, (n) => {
			if (n.type === 'listItem' && typeof n.checked === 'boolean') {
				total++;
				if (n.checked) done++;
			}
		});
		if (total === 0) return;

		heading.children.push({
			type: 'html',
			value: ` <span class="topic-progress" aria-label="전체 ${total}개 중 ${done}개 완료">${done} / ${total}</span>`,
		});
	};
}
