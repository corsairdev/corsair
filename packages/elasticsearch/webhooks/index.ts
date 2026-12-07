import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { ElasticsearchContext } from '..';

const schema = z.looseObject({
	watch_id: z.string().min(1),
	payload: z.looseObject({}),
});

function parse(body: unknown) {
	try {
		return schema.safeParse(typeof body === 'string' ? JSON.parse(body) : body);
	} catch {
		return schema.safeParse(undefined);
	}
}

function digest(value: string) {
	return createHash('sha256').update(value).digest();
}

export function matchElasticsearchWebhook(request: RawWebhookRequest) {
	return Boolean(
		getHeader(request.headers, 'Authorization')?.startsWith('Basic ') &&
			parse(request.body).success,
	);
}

const triggered: CorsairWebhook<
	ElasticsearchContext,
	unknown,
	z.output<typeof schema>
> = {
	match: ({ body }) => parse(body).success,
	handler: async (ctx, request) => {
		const authorization = getHeader(request.headers, 'Authorization');
		if (
			!request.hubVerified &&
			(!authorization ||
				!ctx.key.includes(':') ||
				!timingSafeEqual(
					digest(authorization),
					digest(`Basic ${Buffer.from(ctx.key).toString('base64')}`),
				))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Elasticsearch Watcher authorization',
			};
		}
		const parsed = parse(request.payload);
		return parsed.success
			? { success: true, data: parsed.data }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Elasticsearch Watcher payload',
				};
	},
};

export const elasticsearchWebhooks = { watches: { triggered } } as const;
export const elasticsearchWebhookSchemas = {
	'watches.triggered': {
		payload: schema,
		response: schema,
		description: 'Elasticsearch Watcher webhook action delivery.',
	},
};
