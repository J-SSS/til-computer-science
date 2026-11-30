// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { toSidebar } from './src/data/categories.mjs';
import remarkTopicProgress from './src/plugins/remark-topic-progress.mjs';

export default defineConfig({
	site: 'https://til-computer-science.vercel.app',
	markdown: {
		remarkPlugins: [remarkMath, remarkTopicProgress],
		rehypePlugins: [rehypeKatex],
	},
	integrations: [
		// Mermaid는 Starlight보다 먼저 등록해야 코드 블록을 가로챌 수 있다.
		mermaid({ autoTheme: true }),
		starlight({
			title: 'CS Wiki',
			description: '공부한 컴퓨터과학 지식을 모아 정리하는 위키',
			logo: { src: './src/assets/logo.svg', alt: '' },
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: { label: '한국어', lang: 'ko' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/J-SSS/til-computer-science' },
			],
			editLink: {
				baseUrl: 'https://github.com/J-SSS/til-computer-science/edit/main/',
			},
			lastUpdated: true,
			customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
			components: {
				Header: './src/components/Header.astro',
				Sidebar: './src/components/Sidebar.astro',
				PageTitle: './src/components/PageTitle.astro',
				LastUpdated: './src/components/Empty.astro',
			},
			// LNB: 주제별 분류. 폴더에 문서를 추가하면 자동으로 목록에 나타난다.
			sidebar: toSidebar(),
		}),
	],
});
