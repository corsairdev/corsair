import { z } from 'zod';

const text = z.string().min(1);
const build = z.object({
	id: text,
	status: text,
	platform: text,
	createdAt: text.nullish(),
	completedAt: text.nullish(),
});
const failure = z.object({
	status: z.literal('error'),
	details: z.object({ error: z.string().nullish() }).nullish(),
});
const push = z.strictObject({
	to: text.regex(/^(Expo|Exponent)PushToken\[[^\]\s]+\]$/),
	title: z.string().optional(),
	body: z.string().optional(),
	sound: z.literal('default').nullish(),
	badge: z.number().int().nonnegative().optional(),
	channelId: text.optional(),
	ttl: z.number().int().nonnegative().optional(),
	priority: z.enum(['default', 'normal', 'high']).optional(),
	data: z.record(text, z.json()).optional(),
});

export const expoEndpointInputSchemas = {
	'account.current': z.strictObject({}),
	'projects.get': z.strictObject({ appId: text }),
	'builds.get': z.strictObject({ buildId: text }),
	'builds.list': z.strictObject({
		appId: text,
		offset: z.number().int().nonnegative(),
		limit: z.number().int().min(1).max(50),
	}),
	'push.send': z.strictObject({ body: z.array(push).min(1).max(100) }),
	'push.receipts': z.strictObject({
		body: z.strictObject({ ids: z.array(text).min(1).max(1000) }),
	}),
};
export const expoEndpointOutputSchemas = {
	'account.current': z.object({
		data: z.object({ meActor: z.object({ id: text, __typename: text }) }),
	}),
	'projects.get': z.object({
		data: z.object({
			app: z.object({ byId: z.object({ id: text, slug: text }) }),
		}),
	}),
	'builds.get': z.object({
		data: z.object({ builds: z.object({ byId: build }) }),
	}),
	'builds.list': z.object({
		data: z.object({
			app: z.object({ byId: z.object({ id: text, builds: z.array(build) }) }),
		}),
	}),
	'push.send': z.object({
		data: z
			.array(
				z.union([failure, z.object({ status: z.literal('ok'), id: text })]),
			)
			.min(1),
	}),
	'push.receipts': z.object({
		data: z.record(
			text,
			z.union([failure, z.object({ status: z.literal('ok') })]),
		),
	}),
};
