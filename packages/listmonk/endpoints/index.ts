import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { ListmonkContext } from '../index';

function operation<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Parameters<typeof send>[1],
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	emptyStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		ListmonkContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid Listmonk ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			emptyStatus,
		);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error('Invalid Listmonk ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputDashboardChart = z
	.object({
		link_clicks: z
			.array(
				z
					.object({
						count: z.number().refine(Number.isInteger).optional(),
						date: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
		campaign_views: z
			.array(
				z
					.object({
						count: z.number().refine(Number.isInteger).optional(),
						date: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputDashboardCount = z
	.object({
		data: z
			.object({
				subscribers: z
					.object({
						total: z.number().refine(Number.isInteger).optional(),
						blocklisted: z.record(z.string(), z.json()).optional(),
						orphans: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				lists: z
					.object({
						total: z.number().refine(Number.isInteger).optional(),
						private: z.number().refine(Number.isInteger).optional(),
						public: z.number().refine(Number.isInteger).optional(),
						optin_single: z.number().refine(Number.isInteger).optional(),
						optin_double: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				campaigns: z
					.object({
						total: z.number().refine(Number.isInteger).optional(),
						by_status: z
							.object({ draft: z.number().refine(Number.isInteger).optional() })
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							)
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					)
					.optional(),
				messages: z.number().refine(Number.isInteger).optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSubscriber = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().nullable().optional(),
		updated_at: z.string().nullable().optional(),
		uuid: z.string().optional(),
		email: z.string().optional(),
		name: z.string().optional(),
		attribs: z.record(z.string(), z.json()).nullable().optional(),
		status: z.string().optional(),
		lists: z
			.array(
				z
					.object({
						subscription_status: z.string().optional(),
						id: z.number().refine(Number.isInteger).optional(),
						uuid: z.string().optional(),
						name: z.string().optional(),
						type: z.string().optional(),
						tags: z.array(z.string()).optional(),
						created_at: z.string().optional(),
						updated_at: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.nullable()
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputNewSubscriber = z.strictObject({
	email: z.string(),
	name: z.string().optional(),
	status: z.string(),
	lists: z.array(z.int()).nullable().optional(),
	list_uuids: z.array(z.string()).optional(),
	preconfirm_subscriptions: z.boolean().optional(),
	attribs: z.record(z.string(), z.json()).nullable().optional(),
});
const inputUpdateSubscriber = z.strictObject({
	email: z.string().optional(),
	name: z.string().optional(),
	status: z.string().optional(),
	lists: z.array(z.int()).nullable().optional(),
	list_uuids: z.array(z.string()).optional(),
	preconfirm_subscriptions: z.boolean().optional(),
	attribs: z.record(z.string(), z.json()).nullable().optional(),
});
const inputSubscriberQueryRequest = z.strictObject({
	query: z.string().optional(),
	ids: z.array(z.int()).optional(),
	action: z.enum(['add', 'remove', 'unsubscribe']).optional(),
	target_list_ids: z.array(z.int().positive()).min(1).optional(),
	status: z.enum(['confirmed', 'unconfirmed', 'unsubscribed']).optional(),
});
const listChange = inputSubscriberQueryRequest.required({
	action: true,
	target_list_ids: true,
});
const queryBody = z.strictObject({ query: z.string().trim().min(1) });
const outputSubscriberProfile = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		uuid: z.string().optional(),
		email: z.string().optional(),
		name: z.string().optional(),
		attribs: z.record(z.string(), z.json()).nullable().optional(),
		status: z.string().optional(),
		created_at: z.string().nullable().optional(),
		updated_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSubscriptions = z
	.object({
		subscription_status: z.string().optional(),
		name: z.string().optional(),
		type: z.string().optional(),
		created_at: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputSubscriberData = z
	.object({
		email: z.string().optional(),
		profile: z.array(outputSubscriberProfile).optional(),
		subscriptions: z.array(outputSubscriptions).optional(),
		campaign_views: z.array(z.record(z.string(), z.json())).optional(),
		link_clicks: z.array(z.record(z.string(), z.json())).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBounce = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		type: z.string().optional(),
		source: z.string().optional(),
		meta: z.record(z.string(), z.json()).optional(),
		created_at: z.string().optional(),
		email: z.string().optional(),
		subscriber_uuid: z.string().optional(),
		subscriber_id: z.number().refine(Number.isInteger).optional(),
		campaign: z
			.object({
				id: z.number().refine(Number.isInteger).optional(),
				name: z.string().optional(),
			})
			.refine((value) => Object.keys(value).length > 0, 'Missing result fields')
			.optional(),
		campaign_uuid: z.string().optional(),
		total: z.int().optional(),
	})
	.refine((v) => Object.keys(v).length > 0, 'Missing bounce fields');
const outputList = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().nullable().optional(),
		updated_at: z.string().nullable().optional(),
		uuid: z.string().optional(),
		name: z.string().optional(),
		type: z.string().optional(),
		optin: z.string().optional(),
		tags: z.array(z.string()).nullable().optional(),
		subscriber_count: z.number().refine(Number.isInteger).optional(),
		description: z.string().nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputNewList = z.strictObject({
	name: z.string(),
	type: z.enum(['public', 'private']),
	optin: z.enum(['single', 'double']),
	tags: z.array(z.string()).nullable().optional(),
	description: z.string().nullable().optional(),
});
const inputList = z.strictObject({
	id: z.int().optional(),
	created_at: z.string().nullable().optional(),
	updated_at: z.string().nullable().optional(),
	uuid: z.string().optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	optin: z.string().optional(),
	tags: z.array(z.string()).nullable().optional(),
	subscriber_count: z.int().optional(),
	description: z.string().nullable().optional(),
});
const outputImportStatus = z
	.object({
		name: z.string().optional(),
		total: z.number().refine(Number.isInteger).optional(),
		imported: z.number().refine(Number.isInteger).optional(),
		status: z.string().optional(),
	})
	.refine((v) => Object.keys(v).length > 0, 'Missing import status');
const outputCampaign = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().nullable().optional(),
		updated_at: z.string().nullable().optional(),
		CampaignID: z.number().refine(Number.isInteger).optional(),
		views: z.number().refine(Number.isInteger).optional(),
		clicks: z.number().refine(Number.isInteger).optional(),
		lists: z
			.array(
				z
					.object({
						id: z.number().refine(Number.isInteger).optional(),
						name: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			)
			.nullable()
			.optional(),
		started_at: z.string().nullable().optional(),
		to_send: z.number().refine(Number.isInteger).optional(),
		sent: z.number().refine(Number.isInteger).optional(),
		uuid: z.string().optional(),
		type: z.enum(['regular', 'optin']).optional(),
		name: z.string().optional(),
		subject: z.string().optional(),
		from_email: z.string().optional(),
		body: z.string().optional(),
		send_at: z.string().nullable().optional(),
		status: z.string().optional(),
		content_type: z
			.enum(['richtext', 'html', 'markdown', 'plain', 'visual'])
			.optional(),
		tags: z.array(z.string()).nullable().optional(),
		template_id: z.number().refine(Number.isInteger).nullable().optional(),
		messenger: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputCampaignRequest = z.strictObject({
	name: z.string(),
	subject: z.string(),
	lists: z.array(z.number()).nullable(),
	from_email: z.string().optional(),
	content_type: z.string().optional(),
	messenger: z.string().optional(),
	type: z.string().optional(),
	tags: z.array(z.string()).nullable().optional(),
	send_later: z.boolean().optional(),
	send_at: z.iso.datetime({ offset: true }).nullish(),
	headers: z.array(z.record(z.string(), z.json())).optional(),
	body: z.string(),
	template_id: z.int().optional(),
	altbody: z.string().optional(),
});
const outputCampaignUpdate = z
	.object({
		name: z.string().optional(),
		subject: z.string().optional(),
		lists: z.array(z.number().refine(Number.isInteger)).nullable().optional(),
		from_email: z.string().optional(),
		messenger: z.string().optional(),
		type: z.string().optional(),
		tags: z.array(z.string()).nullable().optional(),
		send_later: z.boolean().optional(),
		send_at: z.string().nullish(),
		headers: z.array(z.record(z.string(), z.json())).nullable().optional(),
		template_id: z.number().refine(Number.isInteger).nullable().optional(),
		content_type: z.string().optional(),
		body: z.string().optional(),
		altbody: z.string().optional(),
		archive: z.boolean().optional(),
		archive_template_id: z.number().refine(Number.isInteger).optional(),
		archive_meta: z.record(z.string(), z.json()).nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCampaignStats = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		status: z.string().optional(),
		to_send: z.number().refine(Number.isInteger).optional(),
		sent: z.number().refine(Number.isInteger).optional(),
		started_at: z.string().nullable().optional(),
		updated_at: z.string().nullable().optional(),
		rate: z.number().refine(Number.isInteger).optional(),
		net_rate: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCampaignAnalyticsCount = z
	.object({
		url: z.string().optional(),
		campaign_id: z.number().refine(Number.isInteger).nullable().optional(),
		count: z.number().refine(Number.isInteger).optional(),
		timestamp: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputCampaignContentRequest = z.strictObject({
	id: z.int().optional(),
	created_at: z.string().nullable().optional(),
	updated_at: z.string().nullable().optional(),
	CampaignID: z.int().optional(),
	views: z.int().optional(),
	clicks: z.int().optional(),
	lists: z
		.array(
			z.strictObject({ id: z.int().optional(), name: z.string().optional() }),
		)
		.nullable()
		.optional(),
	started_at: z.string().nullable().optional(),
	to_send: z.int().optional(),
	sent: z.int().optional(),
	uuid: z.string().optional(),
	type: z.enum(['regular', 'optin']).optional(),
	name: z.string().optional(),
	subject: z.string().optional(),
	from_email: z.string().optional(),
	body: z.string().optional(),
	send_at: z.string().nullable().optional(),
	status: z.string().optional(),
	content_type: z
		.enum(['richtext', 'html', 'markdown', 'plain', 'visual'])
		.optional(),
	tags: z.array(z.string()).nullable().optional(),
	template_id: z.int().nullable().optional(),
	messenger: z.string().optional(),
	from: z.string().optional(),
	to: z.string().optional(),
});
const outputMediaFileObject = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		uuid: z.string().optional(),
		filename: z.string().optional(),
		content_type: z.string().optional(),
		created_at: z.string().nullable().optional(),
		thumb_url: z.string().optional(),
		thumb_uri: z.string().optional(),
		provider: z.string().optional(),
		meta: z.record(z.string(), z.json()).optional(),
		url: z.string().optional(),
		uri: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputTemplate = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		created_at: z.string().nullable().optional(),
		updated_at: z.string().nullable().optional(),
		name: z.string().optional(),
		body: z.string().optional(),
		body_source: z.string().optional(),
		subject: z.string().optional(),
		type: z.string().optional(),
		is_default: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputNewTemplate = z.strictObject({
	name: z.string(),
	type: z.enum(['campaign', 'campaign_visual', 'tx']),
	subject: z.string().optional(),
	body_source: z.string().optional(),
	body: z.string(),
});
const inputUpdateTemplate = z.strictObject({
	name: z.string().optional(),
	type: z.enum(['campaign', 'campaign_visual', 'tx']).optional(),
	subject: z.string().optional(),
	body_source: z.string().optional(),
	body: z.string().optional(),
});
const inputTransactionalMessage = z.strictObject({
	subscriber_email: z.email().optional(),
	subscriber_id: z.int().nullable().optional(),
	template_id: z.int().nullable(),
	from_email: z.string().optional(),
	data: z.record(z.string(), z.json()).optional(),
	headers: z.array(z.record(z.string(), z.json())).nullable().optional(),
	messenger: z.string().optional(),
	content_type: z.string().optional(),
});
const queryIds = z.union([
	z.string().regex(/^\d+$/),
	z.array(z.int().positive()).min(1),
]);
const operations = {
	'bounces.delete': operation(
		'bounces.delete',
		'DELETE',
		'/api/bounces/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.boolean() }),
		'handles bounce deletion, either a single one (ID in the URI), or a list.',
		'destructive',
	),
	'bounces.deleteMany': operation(
		'bounces.deleteMany',
		'DELETE',
		'/api/bounces',
		z
			.strictObject({ all: z.boolean().optional(), id: queryIds.optional() })
			.refine(
				(v) => v.id || v.all === true,
				'Choose bounce IDs or explicitly select all',
			),
		z.object({ data: z.boolean() }),
		'handles deletion of bounce records.',
		'destructive',
	),
	'bounces.get': operation(
		'bounces.get',
		'GET',
		'/api/bounces/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: outputBounce }),
		'handles retrieval of bounce record by id',
		'read',
	),
	'bounces.list': operation(
		'bounces.list',
		'GET',
		'/api/bounces',
		z.strictObject({
			campaign_id: z.int().optional(),
			page: z.int().optional(),
			per_page: z.union([z.int(), z.enum(['all'])]).optional(),
			source: z.string().optional(),
			order_by: z
				.enum(['email', 'campaign_name', 'source', 'created_at'])
				.optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		z.object({
			data: z
				.object({
					results: z.array(outputBounce).optional(),
					query: z.string().optional(),
					total: z.number().refine(Number.isInteger).optional(),
					per_page: z.number().refine(Number.isInteger).optional(),
					page: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'handles retrieval of bounce records.',
		'read',
	),
	'campaigns.create': operation(
		'campaigns.create',
		'POST',
		'/api/campaigns',
		z.strictObject({ body: inputCampaignRequest }),
		z.object({ data: outputCampaignUpdate }),
		'handles campaign creation',
		'destructive',
	),
	'campaigns.createCampaignContentById': operation(
		'campaigns.createCampaignContentById',
		'POST',
		'/api/campaigns/{id}/content',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCampaignContentRequest,
		}),
		z.object({ data: z.string() }),
		'handles campaign content (body) format conversions.',
		'destructive',
	),
	'campaigns.delete': operation(
		'campaigns.delete',
		'DELETE',
		'/api/campaigns/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.boolean() }),
		'deletes specified campaign',
		'destructive',
	),
	'campaigns.get': operation(
		'campaigns.get',
		'GET',
		'/api/campaigns/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			no_body: z.boolean().optional(),
		}),
		z.object({ data: outputCampaign }),
		'handles retrieval of campaigns.',
		'read',
	),
	'campaigns.getCampaignAnalytics': operation(
		'campaigns.getCampaignAnalytics',
		'GET',
		'/api/campaigns/analytics/{type}',
		z.strictObject({
			type: z
				.enum(['links', 'views', 'clicks', 'bounces'])
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			from: z.string(),
			to: z.string(),
			id: queryIds,
		}),
		z.object({ data: z.array(outputCampaignAnalyticsCount) }),
		'retrieves view counts for a campaign.',
		'read',
	),
	'campaigns.getRunningCampaignStats': operation(
		'campaigns.getRunningCampaignStats',
		'GET',
		'/api/campaigns/running/stats',
		z.strictObject({ campaign_id: z.number() }),
		z.object({ data: z.array(outputCampaignStats) }),
		'returns stats of a given set of campaign IDs.',
		'read',
	),
	'campaigns.list': operation(
		'campaigns.list',
		'GET',
		'/api/campaigns',
		z.strictObject({
			status: z
				.array(z.enum(['scheduled', 'running', 'paused', 'cancelled']))
				.optional(),
			no_body: z.boolean().optional(),
			page: z.int().optional(),
			per_page: z.union([z.int(), z.enum(['all'])]).optional(),
			tags: z.array(z.string()).optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
			order_by: z
				.enum(['name', 'status', 'created_at', 'updated_at'])
				.optional(),
			query: z.string().optional(),
		}),
		z.object({
			data: z
				.object({
					results: z.array(outputCampaign).optional(),
					query: z.string().optional(),
					total: z.number().refine(Number.isInteger).optional(),
					per_page: z.number().refine(Number.isInteger).optional(),
					page: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'handles retrieval of campaigns',
		'read',
	),
	'campaigns.testCampaignById': operation(
		'campaigns.testCampaignById',
		'POST',
		'/api/campaigns/{id}/test',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCampaignRequest.extend({
				subscribers: z.array(z.email()).min(1),
			}),
		}),
		z.object({ data: z.boolean() }),
		'handles sending of campaign message to arbitrary subscribers for testing',
		'destructive',
	),
	'campaigns.update': operation(
		'campaigns.update',
		'PUT',
		'/api/campaigns/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputCampaignRequest,
		}),
		z.object({ data: outputCampaignUpdate }),
		'handle updation of campaign',
		'destructive',
	),
	'campaigns.updateCampaignArchiveById': operation(
		'campaigns.updateCampaignArchiveById',
		'PUT',
		'/api/campaigns/{id}/archive',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				archive: z.boolean().optional(),
				archive_template_id: z.int().optional(),
				archive_meta: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.object({
			data: z.object({
				archive: z.boolean(),
				archive_template_id: z.int().nullish(),
				archive_meta: z.record(z.string(), z.json()).nullish(),
			}),
		}),
		'handles campaign status modification',
		'destructive',
	),
	'campaigns.updateCampaignStatusById': operation(
		'campaigns.updateCampaignStatusById',
		'PUT',
		'/api/campaigns/{id}/status',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				status: z.enum(['scheduled', 'running', 'paused', 'cancelled']),
			}),
		}),
		z.object({ data: outputCampaign }),
		'handles campaign status modification',
		'destructive',
	),
	'dashboard.getDashboardCharts': operation(
		'dashboard.getDashboardCharts',
		'GET',
		'/api/dashboard/charts',
		z.strictObject({}),
		z.object({ data: outputDashboardChart }),
		'returns chart data points to render on the dashboard.',
		'read',
	),
	'dashboard.getDashboardCounts': operation(
		'dashboard.getDashboardCounts',
		'GET',
		'/api/dashboard/counts',
		z.strictObject({}),
		z.object({ data: outputDashboardCount }),
		'returns stats counts to show on the dashboard',
		'read',
	),
	'health.getHealthCheck': operation(
		'health.getHealthCheck',
		'GET',
		'/api/health',
		z.strictObject({}),
		z.object({ data: z.boolean() }),
		'healthcheck endpoint',
		'read',
	),
	'imports.getImportSubscribers': operation(
		'imports.getImportSubscribers',
		'GET',
		'/api/import/subscribers',
		z.strictObject({}),
		z.object({ data: outputImportStatus }),
		'returns import status.',
		'read',
	),
	'imports.stopImportSubscribers': operation(
		'imports.stopImportSubscribers',
		'DELETE',
		'/api/import/subscribers',
		z.strictObject({}),
		z.object({ data: outputImportStatus }),
		'sends a stop signal to the importer.',
		'destructive',
	),
	'lists.create': operation(
		'lists.create',
		'POST',
		'/api/lists',
		z.strictObject({ body: inputNewList }),
		z.object({ data: outputList }),
		'handles list creation',
		'write',
	),
	'lists.delete': operation(
		'lists.delete',
		'DELETE',
		'/api/lists/{list_id}',
		z.strictObject({
			list_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.boolean() }),
		'handles list deletion, either a single one (ID in the URI), or a list.',
		'destructive',
	),
	'lists.get': operation(
		'lists.get',
		'GET',
		'/api/lists/{list_id}',
		z.strictObject({
			list_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: outputList }),
		'retrieves lists with additional metadata like subscriber counts. This may be slow.',
		'read',
	),
	'lists.list': operation(
		'lists.list',
		'GET',
		'/api/lists',
		z.strictObject({
			page: z.int().optional(),
			per_page: z.union([z.int(), z.enum(['all'])]).optional(),
			query: z.string().optional(),
			order_by: z
				.enum(['name', 'status', 'created_at', 'updated_at'])
				.optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
			type: z.enum(['public', 'private']).optional(),
			optin: z.enum(['single', 'double']).optional(),
			minimal: z.boolean().optional(),
			tag: z.array(z.string()).optional(),
		}),
		z.object({
			data: z.union([
				z.tuple([]),
				z
					.object({
						results: z.array(outputList).optional(),
						total: z.number().refine(Number.isInteger).optional(),
						per_page: z.number().refine(Number.isInteger).optional(),
						page: z.number().refine(Number.isInteger).optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			]),
		}),
		'retrieves lists with additional metadata like subscriber counts. This may be slow.',
		'read',
	),
	'lists.update': operation(
		'lists.update',
		'PUT',
		'/api/lists/{list_id}',
		z.strictObject({
			list_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputList,
		}),
		z.object({ data: outputList }),
		'handles list modification',
		'write',
	),
	'media.delete': operation(
		'media.delete',
		'DELETE',
		'/api/media/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.boolean() }),
		'handles deletion of uploaded media.',
		'destructive',
	),
	'media.get': operation(
		'media.get',
		'GET',
		'/api/media/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: outputMediaFileObject }),
		'handles retrieval of uploaded media.',
		'read',
	),
	'media.list': operation(
		'media.list',
		'GET',
		'/api/media',
		z.strictObject({}),
		z.object({ data: z.array(outputMediaFileObject) }),
		'handles retrieval of uploaded media.',
		'read',
	),
	'public.getPublicLists': operation(
		'public.getPublicLists',
		'GET',
		'/api/public/lists',
		z.strictObject({}),
		z.array(
			z
				.object({ uuid: z.string().optional(), name: z.string().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		),
		'returns the list of public lists with minimal fields',
		'read',
	),
	'public.handlePublicSubscription': operation(
		'public.handlePublicSubscription',
		'POST',
		'/api/public/subscription',
		z.strictObject({
			body: z.strictObject({
				name: z.string().optional(),
				email: z.string().optional(),
				list_uuids: z.array(z.string()).optional(),
			}),
		}),
		z
			.object({ has_optin: z.boolean().optional() })
			.refine(
				(value) => Object.keys(value).length > 0,
				'Missing result fields',
			),
		'Requires app.enable_public_subscription_api (disabled by default). Independent of the public subscription page and does not enforce CAPTCHA. Configure rate limits or access restrictions at your reverse proxy as needed.',
		'destructive',
	),
	'subscribers.blocklistSubscribersQuery': operation(
		'subscribers.blocklistSubscribersQuery',
		'PUT',
		'/api/subscribers/query/blocklist',
		z.strictObject({ body: queryBody }),
		z.object({ data: z.boolean() }),
		'bulk blocklists subscribers based on an arbitrary SQL expression.',
		'destructive',
	),
	'subscribers.create': operation(
		'subscribers.create',
		'POST',
		'/api/subscribers',
		z.strictObject({ body: inputNewSubscriber }),
		z.object({ data: outputSubscriber }),
		'handles creation of new subscriber',
		'destructive',
	),
	'subscribers.delete': operation(
		'subscribers.delete',
		'DELETE',
		'/api/subscribers/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.boolean() }),
		'handles subscriber deletion based on id',
		'destructive',
	),
	'subscribers.deleteMany': operation(
		'subscribers.deleteMany',
		'DELETE',
		'/api/subscribers',
		z.strictObject({ id: queryIds }),
		z.object({ data: z.boolean() }),
		'handles subscribers deletion',
		'destructive',
	),
	'subscribers.deleteSubscriberBouncesById': operation(
		'subscribers.deleteSubscriberBouncesById',
		'DELETE',
		'/api/subscribers/{id}/bounces',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.boolean() }),
		"deletes a subscriber's bounce records",
		'destructive',
	),
	'subscribers.deleteSubscriberByQuery': operation(
		'subscribers.deleteSubscriberByQuery',
		'POST',
		'/api/subscribers/query/delete',
		z.strictObject({ body: queryBody }),
		z.object({ data: z.boolean() }),
		'bulk deletes based on an arbitrary SQL expression.',
		'destructive',
	),
	'subscribers.exportSubscriberDataByID': operation(
		'subscribers.exportSubscriberDataByID',
		'GET',
		'/api/subscribers/{id}/export',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputSubscriberData,
		"retrieves a subscriber's profile",
		'read',
	),
	'subscribers.get': operation(
		'subscribers.get',
		'GET',
		'/api/subscribers/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: outputSubscriber }),
		'handles the retrieval of a single subscriber by ID.',
		'read',
	),
	'subscribers.getSubscriberBouncesById': operation(
		'subscribers.getSubscriberBouncesById',
		'GET',
		'/api/subscribers/{id}/bounces',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.array(outputBounce) }),
		"retrieves a subscriber's bounce records",
		'read',
	),
	'subscribers.list': operation(
		'subscribers.list',
		'GET',
		'/api/subscribers',
		z.strictObject({
			page: z.int().optional(),
			per_page: z.union([z.int(), z.enum(['all'])]).optional(),
			query: z.string().optional(),
			order_by: z
				.enum(['name', 'status', 'created_at', 'updated_at'])
				.optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
			subscription_status: z.string().optional(),
			list_id: z.array(z.int()).optional(),
		}),
		z.object({
			data: z
				.object({
					results: z.array(outputSubscriber).optional(),
					query: z.string().optional(),
					total: z.number().refine(Number.isInteger).optional(),
					per_page: z.number().refine(Number.isInteger).optional(),
					page: z.number().refine(Number.isInteger).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				),
		}),
		'returns all subscribers.',
		'read',
	),
	'subscribers.manageBlocklistBySubscriberList': operation(
		'subscribers.manageBlocklistBySubscriberList',
		'PUT',
		'/api/subscribers/blocklist',
		z.strictObject({ body: inputSubscriberQueryRequest }),
		z.object({ data: z.boolean() }),
		'handles blocklisting of subscriber list',
		'destructive',
	),
	'subscribers.manageBlocklistSubscribersById': operation(
		'subscribers.manageBlocklistSubscribersById',
		'PUT',
		'/api/subscribers/{id}/blocklist',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputSubscriberQueryRequest,
		}),
		z.object({ data: z.boolean() }),
		'handles the blocklisting of one or more subscribers.',
		'destructive',
	),
	'subscribers.manageSubscriberListById': operation(
		'subscribers.manageSubscriberListById',
		'PUT',
		'/api/subscribers/lists/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: listChange,
		}),
		z.object({ data: z.boolean() }),
		'handles bulk addition or removal of subscribers for a specified list id',
		'destructive',
	),
	'subscribers.manageSubscriberLists': operation(
		'subscribers.manageSubscriberLists',
		'PUT',
		'/api/subscribers/lists',
		z.strictObject({ body: listChange.required({ ids: true }) }),
		z.object({ data: z.boolean() }),
		'handles bulk addition or removal of subscribers',
		'destructive',
	),
	'subscribers.manageSubscriberListsByQuery': operation(
		'subscribers.manageSubscriberListsByQuery',
		'PUT',
		'/api/subscribers/query/lists',
		z.strictObject({ body: listChange.extend(queryBody.shape) }),
		z.object({ data: z.boolean() }),
		'bulk adds/removes/unsubscribes subscribers from one or more lists based on an arbitrary SQL expression.',
		'destructive',
	),
	'subscribers.subscriberSendOptinById': operation(
		'subscribers.subscriberSendOptinById',
		'POST',
		'/api/subscribers/{id}/optin',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.boolean() }),
		'sends an optin confirmation e-mail to a subscriber.',
		'destructive',
	),
	'subscribers.update': operation(
		'subscribers.update',
		'PUT',
		'/api/subscribers/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputUpdateSubscriber,
		}),
		z.object({ data: outputSubscriber }),
		'modify subscriber data',
		'destructive',
	),
	'templates.create': operation(
		'templates.create',
		'POST',
		'/api/templates',
		z.strictObject({ body: inputNewTemplate }),
		z.object({ data: outputTemplate }),
		'handles template creation',
		'write',
	),
	'templates.delete': operation(
		'templates.delete',
		'DELETE',
		'/api/templates/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.boolean() }),
		'handles deletion of templates',
		'destructive',
	),
	'templates.get': operation(
		'templates.get',
		'GET',
		'/api/templates/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			no_body: z.boolean().optional(),
		}),
		z.object({ data: outputTemplate }),
		'handles retrieval of templates',
		'read',
	),
	'templates.list': operation(
		'templates.list',
		'GET',
		'/api/templates',
		z.strictObject({ no_body: z.boolean() }),
		z.object({ data: z.array(outputTemplate) }),
		'handles retrieval of templates',
		'read',
	),
	'templates.setDefaultTemplateById': operation(
		'templates.setDefaultTemplateById',
		'PUT',
		'/api/templates/{id}/default',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({ data: z.array(outputTemplate) }),
		'handles template modification.',
		'write',
	),
	'templates.update': operation(
		'templates.update',
		'PUT',
		'/api/templates/{id}',
		z.strictObject({
			id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: inputUpdateTemplate,
		}),
		z.object({ data: outputTemplate }),
		'handles template modification',
		'write',
	),
	'transactional.send': operation(
		'transactional.send',
		'POST',
		'/api/tx',
		z
			.strictObject({ body: inputTransactionalMessage })
			.refine(
				(v) => v.body.subscriber_id || v.body.subscriber_email,
				'Choose a subscriber',
			),
		z.object({ data: z.boolean() }),
		'send message to a subscriber',
		'destructive',
	),
};
export const listmonkEndpoints = {
	bounces: {
		delete: operations['bounces.delete'].endpoint,
		deleteMany: operations['bounces.deleteMany'].endpoint,
		get: operations['bounces.get'].endpoint,
		list: operations['bounces.list'].endpoint,
	},
	campaigns: {
		create: operations['campaigns.create'].endpoint,
		createCampaignContentById:
			operations['campaigns.createCampaignContentById'].endpoint,
		delete: operations['campaigns.delete'].endpoint,
		get: operations['campaigns.get'].endpoint,
		getCampaignAnalytics: operations['campaigns.getCampaignAnalytics'].endpoint,
		getRunningCampaignStats:
			operations['campaigns.getRunningCampaignStats'].endpoint,
		list: operations['campaigns.list'].endpoint,
		testCampaignById: operations['campaigns.testCampaignById'].endpoint,
		update: operations['campaigns.update'].endpoint,
		updateCampaignArchiveById:
			operations['campaigns.updateCampaignArchiveById'].endpoint,
		updateCampaignStatusById:
			operations['campaigns.updateCampaignStatusById'].endpoint,
	},
	dashboard: {
		getDashboardCharts: operations['dashboard.getDashboardCharts'].endpoint,
		getDashboardCounts: operations['dashboard.getDashboardCounts'].endpoint,
	},
	health: { getHealthCheck: operations['health.getHealthCheck'].endpoint },
	imports: {
		getImportSubscribers: operations['imports.getImportSubscribers'].endpoint,
		stopImportSubscribers: operations['imports.stopImportSubscribers'].endpoint,
	},
	lists: {
		create: operations['lists.create'].endpoint,
		delete: operations['lists.delete'].endpoint,
		get: operations['lists.get'].endpoint,
		list: operations['lists.list'].endpoint,
		update: operations['lists.update'].endpoint,
	},
	media: {
		delete: operations['media.delete'].endpoint,
		get: operations['media.get'].endpoint,
		list: operations['media.list'].endpoint,
	},
	public: {
		getPublicLists: operations['public.getPublicLists'].endpoint,
		handlePublicSubscription:
			operations['public.handlePublicSubscription'].endpoint,
	},
	subscribers: {
		blocklistSubscribersQuery:
			operations['subscribers.blocklistSubscribersQuery'].endpoint,
		create: operations['subscribers.create'].endpoint,
		delete: operations['subscribers.delete'].endpoint,
		deleteMany: operations['subscribers.deleteMany'].endpoint,
		deleteSubscriberBouncesById:
			operations['subscribers.deleteSubscriberBouncesById'].endpoint,
		deleteSubscriberByQuery:
			operations['subscribers.deleteSubscriberByQuery'].endpoint,
		exportSubscriberDataByID:
			operations['subscribers.exportSubscriberDataByID'].endpoint,
		get: operations['subscribers.get'].endpoint,
		getSubscriberBouncesById:
			operations['subscribers.getSubscriberBouncesById'].endpoint,
		list: operations['subscribers.list'].endpoint,
		manageBlocklistBySubscriberList:
			operations['subscribers.manageBlocklistBySubscriberList'].endpoint,
		manageBlocklistSubscribersById:
			operations['subscribers.manageBlocklistSubscribersById'].endpoint,
		manageSubscriberListById:
			operations['subscribers.manageSubscriberListById'].endpoint,
		manageSubscriberLists:
			operations['subscribers.manageSubscriberLists'].endpoint,
		manageSubscriberListsByQuery:
			operations['subscribers.manageSubscriberListsByQuery'].endpoint,
		subscriberSendOptinById:
			operations['subscribers.subscriberSendOptinById'].endpoint,
		update: operations['subscribers.update'].endpoint,
	},
	templates: {
		create: operations['templates.create'].endpoint,
		delete: operations['templates.delete'].endpoint,
		get: operations['templates.get'].endpoint,
		list: operations['templates.list'].endpoint,
		setDefaultTemplateById:
			operations['templates.setDefaultTemplateById'].endpoint,
		update: operations['templates.update'].endpoint,
	},
	transactional: { send: operations['transactional.send'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const listmonkEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const listmonkEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const listmonkEndpointInputSchemas = project('input');
export const listmonkEndpointOutputSchemas = project('output');
