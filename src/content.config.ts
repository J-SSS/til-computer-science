import { defineCollection } from 'astro:content';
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
			}),
		}),
	}),
};
