import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send, storedValue } from '../client';
import type { SproutSocialContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		SproutSocialContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid SproutSocial input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(
			await send(
				ctx.key.startsWith('{')
					? ctx.key
					: JSON.stringify({
							key: ctx.key,
							customerId:
								(await storedValue(() => ctx.keys.get_customer_id())) ??
								(ctx.tenantId === 'default' &&
								'hasExplicitAccount' in ctx &&
								ctx.hasExplicitAccount === false
									? ctx.options.customerId
									: undefined),
							oauth: true,
						}),
				wire(parsed.data),
			),
		);
		if (!result.success)
			throw new Error(
				'Unexpected SproutSocial response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const id = z.union([z.int(), z.string().min(1)]);
const text = z.string().min(1);
const segment = z.string().regex(/^[A-Za-z0-9_-]+$/);
const strings = z.array(text);
const report = z.strictObject({
	filters: strings.min(1),
	metrics: strings.optional(),
	fields: strings.optional(),
	dimensions: strings.optional(),
	sort: strings.optional(),
	timezone: text.optional(),
	page: z.int().positive().optional(),
	page_cursor: text.optional(),
	limit: z.int().positive().optional(),
});
const published = z.looseObject({
	customer_profile_id: id,
	internal: z.looseObject({
		publishing: z.looseObject({
			publishing_post_id: id,
			deliveries: z.array(z.json()).optional(),
		}),
	}),
});
const media = z.looseObject({ media_id: text, expiration_time: text });
const upload = z.union([
	z.strictObject({ media_url: z.url({ protocol: /^https$/ }) }),
	z.strictObject({ media: z.base64().min(1) }),
]);

const operations = {
	'metadata.customers': operation(
		'List customers',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(z.looseObject({ customer_id: id, name: text.nullish() })),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `metadata/client` }),
	),
	'metadata.profiles': operation(
		'List profiles',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(
				z.looseObject({ customer_profile_id: id, name: text.nullish() }),
			),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `metadata/customer` }),
	),
	'metadata.tags': operation(
		'List tags',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(z.looseObject({ tag_id: id, name: text.nullish() })),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `metadata/customer/tags` }),
	),
	'metadata.groups': operation(
		'List groups',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(z.looseObject({ group_id: id, name: text.nullish() })),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `metadata/customer/groups` }),
	),
	'metadata.users': operation(
		'List users',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(z.looseObject({ id: id, name: text.nullish() })),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `metadata/customer/users` }),
	),
	'metadata.topics': operation(
		'List topics',
		'read',
		z.strictObject({}),
		z.union([
			z.array(z.looseObject({ id, name: z.string().nullish() })),
			z.looseObject({
				data: z.array(z.looseObject({ id: id, name: text.nullish() })),
				paging: z
					.looseObject({
						current_page: z.int().optional(),
						next_cursor: z.string().optional(),
					})
					.nullish(),
			}),
		]),
		(a) => ({ method: 'GET', path: `metadata/customer/topics` }),
	),
	'metadata.teams': operation(
		'List teams',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(z.looseObject({ id: id, name: text.nullish() })),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `metadata/customer/teams` }),
	),
	'metadata.queues': operation(
		'List queues',
		'read',
		z.strictObject({}),
		z.looseObject({
			data: z.array(z.looseObject({ id: id, name: text.nullish() })),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `metadata/customer/queues` }),
	),
	'analytics.profiles': operation(
		'Query analytics profiles',
		'read',
		z.strictObject({ body: report }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					metrics: z.record(z.string(), z.json()).optional(),
					dimensions: z.record(z.string(), z.json()).optional(),
					guid: z.string().optional(),
				}),
			),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `analytics/profiles`, body: a.body }),
	),
	'analytics.posts': operation(
		'Query analytics posts',
		'read',
		z.strictObject({ body: report }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					metrics: z.record(z.string(), z.json()).optional(),
					dimensions: z.record(z.string(), z.json()).optional(),
					guid: z.string().optional(),
				}),
			),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `analytics/posts`, body: a.body }),
	),
	'messages.search': operation(
		'Query messages search',
		'read',
		z.strictObject({ body: report }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					metrics: z.record(z.string(), z.json()).optional(),
					dimensions: z.record(z.string(), z.json()).optional(),
					guid: z.string().optional(),
				}),
			),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `messages`, body: a.body }),
	),
	'listening.messages': operation(
		'Query listening messages',
		'read',
		z.strictObject({
			topicId: segment,
			body: report.extend({ fields: strings.min(1) }),
		}),
		z.looseObject({
			data: z.array(
				z.looseObject({
					metrics: z.record(z.string(), z.json()).optional(),
					dimensions: z.record(z.string(), z.json()).optional(),
					guid: z.string().optional(),
				}),
			),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `listening/topics/${a.topicId}/messages`,
			body: a.body,
		}),
	),
	'listening.metrics': operation(
		'Query listening metrics',
		'read',
		z.strictObject({ topicId: segment, body: report }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					metrics: z.record(z.string(), z.json()).optional(),
					dimensions: z.record(z.string(), z.json()).optional(),
					guid: z.string().optional(),
				}),
			),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `listening/topics/${a.topicId}/metrics`,
			body: a.body,
		}),
	),
	'cases.filter': operation(
		'Query cases filter',
		'read',
		z.strictObject({ body: report }),
		z.looseObject({
			data: z.array(
				z.looseObject({
					metrics: z.record(z.string(), z.json()).optional(),
					dimensions: z.record(z.string(), z.json()).optional(),
					guid: z.string().optional(),
				}),
			),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `cases/filter`, body: a.body }),
	),
	'publishing.get': operation(
		'Read a publishing post',
		'read',
		z.strictObject({ postId: segment }),
		z.looseObject({
			data: z.array(published),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `publishing/posts/${a.postId}` }),
	),
	'publishing.create': operation(
		'Create a draft or schedule a post',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				group_id: z.int(),
				customer_profile_ids: z.array(z.int()).min(1),
				is_draft: z.boolean(),
				text: text.optional(),
				delivery: z
					.looseObject({ type: text, scheduled_times: strings.optional() })
					.optional(),
				media: z
					.array(z.looseObject({ media_id: text, media_type: text }))
					.optional(),
			}),
		}),
		z.looseObject({
			data: z.array(published),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'POST', path: `publishing/posts`, body: a.body }),
	),
	'media.start': operation(
		'Start a multipart submission',
		'write',
		z.strictObject({ body: upload }),
		z.looseObject({
			data: z.array(z.looseObject({ submission_id: text })),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `media/submission`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'media.upload': operation(
		'Upload media',
		'write',
		z.strictObject({ body: upload }),
		z.looseObject({
			data: z.array(media),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({
			method: 'POST',
			path: `media/`,
			body: a.body,
			encoding: 'multipart',
		}),
	),
	'media.status': operation(
		'Check media processing',
		'read',
		z.strictObject({ submissionId: segment }),
		z.looseObject({
			data: z.array(
				z.union([
					media,
					z.looseObject({ submission_id: text, wait_until: text }),
				]),
			),
			paging: z
				.looseObject({
					current_page: z.int().optional(),
					next_cursor: z.string().optional(),
				})
				.nullish(),
		}),
		(a) => ({ method: 'GET', path: `media/submission/${a.submissionId}` }),
	),
	'media.uploadPart': operation(
		'Append a media part',
		'write',
		z.strictObject({
			submissionId: segment,
			partNumber: z.int().min(2),
			body: z.strictObject({ media: z.base64().min(1).max(6990508) }),
		}),
		z.looseObject({ status: z.literal(200) }),
		(a) => ({
			method: 'POST',
			path: `media/submission/${a.submissionId}/part/${a.partNumber}`,
			body: a.body,
			encoding: 'multipart',
			empty: [200],
		}),
	),
};
export const sproutsocialEndpoints = {
	metadata: {
		customers: operations['metadata.customers'].endpoint,
		profiles: operations['metadata.profiles'].endpoint,
		tags: operations['metadata.tags'].endpoint,
		groups: operations['metadata.groups'].endpoint,
		users: operations['metadata.users'].endpoint,
		topics: operations['metadata.topics'].endpoint,
		teams: operations['metadata.teams'].endpoint,
		queues: operations['metadata.queues'].endpoint,
	},
	analytics: {
		profiles: operations['analytics.profiles'].endpoint,
		posts: operations['analytics.posts'].endpoint,
	},
	messages: { search: operations['messages.search'].endpoint },
	listening: {
		messages: operations['listening.messages'].endpoint,
		metrics: operations['listening.metrics'].endpoint,
	},
	cases: { filter: operations['cases.filter'].endpoint },
	publishing: {
		get: operations['publishing.get'].endpoint,
		create: operations['publishing.create'].endpoint,
	},
	media: {
		start: operations['media.start'].endpoint,
		upload: operations['media.upload'].endpoint,
		status: operations['media.status'].endpoint,
		uploadPart: operations['media.uploadPart'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const sproutsocialEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const sproutsocialEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const sproutsocialEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const sproutsocialEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
