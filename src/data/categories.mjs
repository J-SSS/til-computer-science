/**
 * 주제 분류 정의 (LNB · 홈 · 전체 문서 페이지가 모두 이 목록을 사용한다).
 * 새 분류를 추가하려면: 1) 여기에 항목 추가  2) src/content/docs/<dir>/index.md 생성
 *
 * @typedef {{ dir: string, label: string, icon: string, description: string, subgroups?: { dir: string, label: string }[] }} Category
 * @type {Category[]}
 */
export const categories = [
	{ dir: 'network', label: '네트워크', icon: 'random', description: 'OSI 7계층, TCP/IP, HTTP, DNS 등 통신의 원리' },
	{ dir: 'os', label: '운영체제', icon: 'laptop', description: '프로세스·스레드, 스케줄링, 메모리, 동기화' },
	{ dir: 'data-structure', label: '자료구조', icon: 'list-format', description: '배열, 리스트, 스택·큐, 트리, 해시, 그래프' },
	{ dir: 'algorithm', label: '알고리즘', icon: 'rocket', description: '정렬, 탐색, DP, 그리디, 그래프 알고리즘' },
	{ dir: 'database', label: '데이터베이스', icon: 'document', description: '인덱스, 트랜잭션, 정규화, 격리 수준' },
	{ dir: 'web', label: '웹', icon: 'external', description: '브라우저 동작, 보안(TLS), 인증, 웹 아키텍처' },
	{
		dir: 'java',
		label: 'Java',
		icon: 'seti:java',
		description: 'JVM, 언어 특성, Spring 프레임워크',
		subgroups: [{ dir: 'java/spring', label: 'Spring' }],
	},
];

/** Starlight sidebar(LNB) 설정으로 변환 */
export function toSidebar() {
	return categories.map((c) =>
		c.subgroups
			? {
					label: c.label,
					items: [
						{ label: '개요', link: `/${c.dir}/` },
						...c.subgroups.map((s) => ({ label: s.label, items: [{ autogenerate: { directory: s.dir } }] })),
					],
				}
			: { label: c.label, items: [{ autogenerate: { directory: c.dir } }] },
	);
}
