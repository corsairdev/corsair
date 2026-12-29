import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { call } from '../client';
import type { PatreonContext } from '../index';
import { triggers } from '../webhooks/events';
import { inputError } from './input-error';
import {
	campaign,
	createdWebhook,
	document,
	id,
	live,
	member,
	post,
	user,
	webhook,
} from './resources';

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (key: string, args: z.output<I>) => Promise<unknown>,
	riskLevel: 'read' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		PatreonContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw inputError('Patreon', input, parsed.error);
		const result = output.safeParse(await run(ctx.key, parsed.data));
		if (!result.success)
			throw new Error(
				'Invalid Patreon response. Check the account before resubmitting a change.',
			);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const field = z
	.string()
	.regex(/^[a-z][a-z0-9_]*$/)
	.refine(
		(value) =>
			![
				'secret',
				'client_secret',
				'creator_token',
				'stream_key',
				'rtmp_url',
				'uri',
				'upload_parameters',
				'upload_url',
			].includes(value),
	);
const select = {
	fields: z
		.record(z.string().regex(/^[a-z][a-z0-9_-]*$/), z.array(field).min(1))
		.optional(),
	include: z
		.array(
			z
				.string()
				.regex(/^[a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)*$/)
				.refine((v) => !v.split('.').includes('creator_token')),
		)
		.min(1)
		.optional(),
};
const page = {
	...select,
	count: z.int().positive().max(1000).optional(),
	cursor: z.string().min(1).optional(),
};
const common = z.strictObject(page);
function query(
	args: z.infer<typeof common>,
	defaultFields?: Record<string, string[]>,
) {
	const q = new URLSearchParams();
	for (const [type, fields] of Object.entries(
		args.fields ?? defaultFields ?? {},
	)) {
		q.set('fields[' + type + ']', fields.join(','));
	}
	if (args.include) q.set('include', args.include.join(','));
	if (args.count) q.set('page[count]', String(args.count));
	if (args.cursor) q.set('page[cursor]', args.cursor);
	return q;
}

const userFields = { user: ['full_name', 'is_creator'] };
const campaignFields = {
	campaign: ['name', 'creation_name', 'url', 'patron_count'],
};
const memberFields = {
	member: ['full_name', 'patron_status', 'currently_entitled_amount_cents'],
};
const postFields = { post: ['title', 'url', 'published_at', 'is_public'] };
const webhookFields = {
	webhook: [
		'triggers',
		'paused',
		'num_consecutive_times_failed',
		'last_attempted_at',
	],
};

const stream = z
	.strictObject({
		title: z.string().min(1),
		description: z.string().optional(),
		state: z.enum(['pre_live', 'live']),
		scheduled_for: z.iso.datetime({ offset: true }).optional(),
		live_access_rule_ids: z.array(z.int().positive()).min(1).optional(),
	})
	.refine(
		(v) => (v.state === 'pre_live' ? !!v.scheduled_for : !v.scheduled_for),
		{ message: 'Only scheduled streams require scheduled_for.' },
	);

export const receiverUrl = z.url({ protocol: /^https$/ }).refine((value) => {
	if (!URL.canParse(value)) return false;
	const url = new URL(value);
	return !url.username && !url.password && !url.hash;
});
const events = z
	.array(z.enum(triggers))
	.min(1)
	.refine((v) => new Set(v).size === v.length);
export function createSubscription(
	key: string,
	campaignId: string,
	uri: string,
	events: readonly string[],
) {
	return call(key, 'webhooks', {
		method: 'POST',
		body: {
			data: {
				type: 'webhook',
				attributes: { triggers: events, uri },
				relationships: {
					campaign: { data: { type: 'campaign', id: campaignId } },
				},
			},
		},
	});
}

export function updateSubscription(
	key: string,
	webhookId: string,
	attributes: { triggers?: readonly string[]; uri?: string; paused?: boolean },
) {
	return call(key, 'webhooks/' + webhookId, {
		method: 'PATCH',
		body: {
			data: { type: 'webhook', id: webhookId, attributes },
		},
	});
}

const operations = {
	'identity.get': operation(
		z.strictObject(select),
		document(user),
		'Read the signed-in user, optionally including memberships, entitled tiers and their campaign.',
		(key, args) => call(key, 'identity', { query: query(args, userFields) }),
	),
	'campaigns.list': operation(
		common,
		document(z.array(campaign)),
		'List campaigns owned by this account, with optional tiers, benefits and goals.',
		(key, args) =>
			call(key, 'campaigns', { query: query(args, campaignFields) }),
	),
	'campaigns.get': operation(
		z.strictObject({ campaignId: id, ...select }),
		document(campaign),
		'Read a campaign by ID and request its related resources.',
		(key, args) =>
			call(key, 'campaigns/' + args.campaignId, {
				query: query(args, campaignFields),
			}),
	),
	'members.list': operation(
		z.strictObject({ campaignId: id, ...page }),
		document(z.array(member)),
		'Page through campaign members and optionally include their tiers, pledge history or addresses.',
		(key, args) =>
			call(key, 'campaigns/' + args.campaignId + '/members', {
				query: query(args, memberFields),
			}),
	),
	'members.get': operation(
		z.strictObject({ memberId: id, ...select }),
		document(member),
		'Read one membership by member ID, which differs from a user ID.',
		(key, args) =>
			call(key, 'members/' + args.memberId, {
				query: query(args, memberFields),
			}),
	),
	'posts.list': operation(
		z.strictObject({ campaignId: id, ...page }),
		document(z.array(post)),
		'List campaign posts, optionally requesting content and embeds.',
		(key, args) =>
			call(key, 'campaigns/' + args.campaignId + '/posts', {
				query: query(args, postFields),
			}),
	),
	'posts.get': operation(
		z.strictObject({ postId: id, ...select }),
		document(post),
		'Read one Patreon post by ID.',
		(key, args) =>
			call(key, 'posts/' + args.postId, { query: query(args, postFields) }),
	),
	'lives.create': operation(
		stream,
		document(live),
		'Set scheduled_for for pre_live and omit it for live. Requires early access and w:campaigns.lives.',
		(key, attributes) =>
			call(key, 'lives', {
				method: 'POST',
				body: { data: { type: 'live', attributes } },
			}),
		'destructive',
	),
	'lives.get': operation(
		z.strictObject({ liveId: id, ...select }),
		document(live),
		'Read a livestream without streaming credentials. Requires early access and campaigns.lives.',
		(key, args) =>
			call(key, 'lives/' + args.liveId, {
				query: query(args, {
					live: ['state', 'title', 'description', 'scheduled_for'],
				}),
			}),
	),
	'lives.update': operation(
		z.strictObject({ liveId: id, state: z.enum(['live', 'live_ended']) }),
		document(live),
		'Start a scheduled livestream or end an active one. Requires early access and w:campaigns.lives.',
		(key, { liveId, state }) =>
			call(key, 'lives/' + liveId, {
				method: 'PATCH',
				body: {
					data: { type: 'live', id: liveId, attributes: { state } },
				},
			}),
		'destructive',
	),
	'webhooks.list': operation(
		common,
		document(z.array(webhook)),
		'List this client’s webhook IDs, triggers, pause status and delivery failures. Secrets and receiver URLs are omitted.',
		(key, args) => call(key, 'webhooks', { query: query(args, webhookFields) }),
	),
	'webhooks.create': operation(
		z.strictObject({ campaignId: id, uri: receiverUrl, triggers: events }),
		document(createdWebhook),
		'Send selected campaign events to an HTTPS receiver. Store the signing secret from the creation response.',
		(key, args) =>
			createSubscription(key, args.campaignId, args.uri, args.triggers),
		'destructive',
	),
	'webhooks.update': operation(
		z
			.strictObject({
				webhookId: id,
				uri: receiverUrl.optional(),
				triggers: events.optional(),
				paused: z.boolean().optional(),
			})
			.refine(
				(v) =>
					v.uri !== undefined ||
					v.triggers !== undefined ||
					v.paused !== undefined,
			),
		document(webhook),
		'Change the receiver or triggers, pause delivery or resume and replay missed events.',
		(key, { webhookId, ...attributes }) =>
			updateSubscription(key, webhookId, attributes),
		'destructive',
	),
	'webhooks.delete': operation(
		z.strictObject({ webhookId: id }),
		z.object({ status: z.literal(204) }),
		'Permanently delete a webhook registered by this client.',
		(key, { webhookId }) =>
			call(key, 'webhooks/' + webhookId, { method: 'DELETE' }),
		'destructive',
	),
};

export const patreonEndpoints = {
	identity: { get: operations['identity.get'].endpoint },
	campaigns: {
		list: operations['campaigns.list'].endpoint,
		get: operations['campaigns.get'].endpoint,
	},
	members: {
		list: operations['members.list'].endpoint,
		get: operations['members.get'].endpoint,
	},
	posts: {
		list: operations['posts.list'].endpoint,
		get: operations['posts.get'].endpoint,
	},
	lives: {
		get: operations['lives.get'].endpoint,
		create: operations['lives.create'].endpoint,
		update: operations['lives.update'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		create: operations['webhooks.create'].endpoint,
		update: operations['webhooks.update'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
	},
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
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const patreonEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const patreonEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const patreonEndpointInputSchemas = project('input');
export const patreonEndpointOutputSchemas = project('output');
