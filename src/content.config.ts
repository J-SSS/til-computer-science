import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				/** 검색 보완·분류용 키워드 */
				tags: z.array(z.string()).default([]),
				/** 처음 작성한 날짜 */
				created: z.coerce.date().optional(),
				/** 연관 문서 id 목록 (예: web/tls-handshake). 없는 문서를 적으면 빌드가 실패한다. 역방향은 자동 계산 */
				related: z.array(reference('docs')).default([]),
			}),
		}),
	}),
};
