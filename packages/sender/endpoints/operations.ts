import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { checkResult, segment, senderRequest } from '../client';
import type { SenderContext } from '../context';
import type { SenderTable } from '../schema/database';
import { SenderEntities } from '../schema/database';
import type {
	SenderEndpointInputs,
	SenderEndpointOutputs,
	SenderOperationId,
} from './types';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

/**
 * Where an input goes: a `{name}` in the path, the query string, the query
 * string as JSON (`["a","b"]`), the query string as `[a,b]`, the JSON body,
 * or a request header (`header:<Name>`).
 */
type Location =
	| 'path'
	| 'query'
	| 'json-query'
	| 'list-query'
	| 'body'
	| `header:${string}`;

type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	params: Readonly<Record<string, Location>>;
	/** Local table the returned records go to, if any. */
	table?: SenderTable;
};

/** Every Sender API route, from https://api.sender.net/ (reference read 12-05). Generated. */
export const SENDER_ROUTES = {
	'subscribers.list': {
		method: 'GET',
		path: '/v2/subscribers',
		params: {
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'subscribers.get': {
		method: 'GET',
		path: '/v2/subscribers/{subscriber}',
		params: { subscriber: 'path' },
	},
	'subscribers.create': { method: 'POST', path: '/v2/subscribers', params: {} },
	'subscribers.update': {
		method: 'PATCH',
		path: '/v2/subscribers/{subscriber}',
		params: { subscriber: 'path' },
	},
	'subscribers.delete': {
		method: 'DELETE',
		path: '/v2/subscribers',
		params: {},
	},
	'subscribers.events': {
		method: 'GET',
		path: '/v2/subscribers/{subscriber}/events',
		params: { subscriber: 'path', actions: 'json-query' },
	},
	'subscribers.addToGroup': {
		method: 'POST',
		path: '/v2/subscribers/groups/{groupId}',
		params: { groupId: 'path' },
	},
	'subscribers.removeFromGroup': {
		method: 'DELETE',
		path: '/v2/subscribers/groups/{groupId}',
		params: { groupId: 'path' },
	},
	'subscribers.removePhone': {
		method: 'DELETE',
		path: '/v2/subscribers/{id}/remove_phone',
		params: { id: 'path' },
	},
	'groups.list': {
		method: 'GET',
		path: '/v2/groups',
		params: {
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
		table: 'groups',
	},
	'groups.get': {
		method: 'GET',
		path: '/v2/groups/{id}',
		params: { id: 'path' },
		table: 'groups',
	},
	'groups.create': {
		method: 'POST',
		path: '/v2/groups',
		params: {},
		table: 'groups',
	},
	'groups.update': {
		method: 'PATCH',
		path: '/v2/groups/{id}',
		params: { id: 'path' },
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/v2/groups/{id}',
		params: { id: 'path' },
	},
	'groups.subscribers': {
		method: 'GET',
		path: '/v2/groups/{id}/subscribers',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'segments.list': {
		method: 'GET',
		path: '/v2/segments',
		params: {
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
		table: 'segments',
	},
	'segments.get': {
		method: 'GET',
		path: '/v2/segments/{id}',
		params: { id: 'path' },
		table: 'segments',
	},
	'segments.delete': {
		method: 'DELETE',
		path: '/v2/segments/{id}',
		params: { id: 'path' },
	},
	'segments.subscribers': {
		method: 'GET',
		path: '/v2/segments/{id}/subscribers',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'fields.list': {
		method: 'GET',
		path: '/v2/fields',
		params: {
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
		table: 'fields',
	},
	'fields.create': {
		method: 'POST',
		path: '/v2/fields',
		params: {},
		table: 'fields',
	},
	'fields.update': {
		method: 'PATCH',
		path: '/v2/fields/{id}',
		params: { id: 'path' },
	},
	'fields.delete': {
		method: 'DELETE',
		path: '/v2/fields/{id}',
		params: { id: 'path' },
	},
	'campaigns.list': {
		method: 'GET',
		path: '/v2/campaigns',
		params: {
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
			status: 'query',
		},
		table: 'campaigns',
	},
	'campaigns.get': {
		method: 'GET',
		path: '/v2/campaigns/{id}',
		params: { id: 'path' },
		table: 'campaigns',
	},
	'campaigns.create': {
		method: 'POST',
		path: '/v2/campaigns',
		params: {},
		table: 'campaigns',
	},
	'campaigns.copy': {
		method: 'POST',
		path: '/v2/campaigns/{id}/copy',
		params: { id: 'path' },
		table: 'campaigns',
	},
	'campaigns.send': {
		method: 'POST',
		path: '/v2/campaigns/{id}/send',
		params: { id: 'path' },
	},
	'campaigns.schedule': {
		method: 'POST',
		path: '/v2/campaigns/{id}/schedule',
		params: { id: 'path' },
	},
	'campaigns.cancelSchedule': {
		method: 'DELETE',
		path: '/v2/campaigns/{id}/schedule',
		params: { id: 'path' },
	},
	'campaigns.cancelFollowup': {
		method: 'POST',
		path: '/v2/campaigns/{id}/cancel_followup',
		params: { id: 'path' },
	},
	'campaigns.delete': {
		method: 'DELETE',
		path: '/v2/campaigns',
		params: { ids: 'list-query' },
	},
	'campaigns.errors': {
		method: 'GET',
		path: '/v2/campaigns/{id}/errors',
		params: { id: 'path' },
	},
	'campaigns.opens': {
		method: 'GET',
		path: '/v2/campaigns/{id}/opens',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'campaigns.clicks': {
		method: 'GET',
		path: '/v2/campaigns/{id}/clicks',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'campaigns.sent': {
		method: 'GET',
		path: '/v2/campaigns/{id}/emails-sent',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'campaigns.unsubscribes': {
		method: 'GET',
		path: '/v2/campaigns/{id}/unsubscribes',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'campaigns.hardBounces': {
		method: 'GET',
		path: '/v2/campaigns/{id}/hard_bounces',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'campaigns.softBounces': {
		method: 'GET',
		path: '/v2/campaigns/{id}/soft_bounces',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'campaigns.complaints': {
		method: 'GET',
		path: '/v2/campaigns/{id}/complaints',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'campaigns.groupStats': {
		method: 'GET',
		path: '/v2/campaigns/{id}/groups',
		params: { id: 'path' },
	},
	'transactional.list': {
		method: 'GET',
		path: '/v2/transactional',
		params: {
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
		table: 'transactionalCampaigns',
	},
	'transactional.get': {
		method: 'GET',
		path: '/v2/transactional/{id}',
		params: { id: 'path' },
		table: 'transactionalCampaigns',
	},
	'transactional.create': {
		method: 'POST',
		path: '/v2/transactional',
		params: {},
		table: 'transactionalCampaigns',
	},
	'transactional.update': {
		method: 'PATCH',
		path: '/v2/transactional/{id}',
		params: { id: 'path' },
		table: 'transactionalCampaigns',
	},
	'transactional.delete': {
		method: 'DELETE',
		path: '/v2/transactional',
		params: { ids: 'list-query' },
	},
	'transactional.send': {
		method: 'POST',
		path: '/v2/message/{id}/send',
		params: { id: 'path' },
	},
	'transactional.sent': {
		method: 'GET',
		path: '/v2/transactional/{id}/sent',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			email_address: 'query',
			direction: 'query',
		},
	},
	'transactional.opens': {
		method: 'GET',
		path: '/v2/transactional/{id}/opens',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			email_address: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'transactional.clicks': {
		method: 'GET',
		path: '/v2/transactional/{id}/clicks',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			email_address: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'transactional.bounces': {
		method: 'GET',
		path: '/v2/transactional/{id}/bounces',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			email_address: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'transactional.complaints': {
		method: 'GET',
		path: '/v2/transactional/{id}/complaints',
		params: {
			id: 'path',
			page: 'query',
			limit: 'query',
			email_address: 'query',
			order: 'query',
			direction: 'query',
		},
	},
	'transactional.report': {
		method: 'GET',
		path: '/v2/transactional/{id}/report',
		params: { id: 'path', from: 'query', to: 'query', period: 'query' },
	},
	'messages.send': { method: 'POST', path: '/v2/message/send', params: {} },
	'workflows.list': {
		method: 'GET',
		path: '/v2/workflows',
		params: { page: 'query', limit: 'query', status: 'query', title: 'query' },
		table: 'workflows',
	},
	'workflows.get': {
		method: 'GET',
		path: '/v2/workflows/{id}',
		params: { id: 'path' },
		table: 'workflows',
	},
	'workflows.steps': {
		method: 'GET',
		path: '/v2/workflows/{id}/steps',
		params: { id: 'path', batch_no: 'query' },
	},
	'workflows.statistics': {
		method: 'GET',
		path: '/v2/workflows/{id}/average_report',
		params: { id: 'path' },
	},
	'workflows.performance': {
		method: 'GET',
		path: '/v2/workflows/{id}/ecommerce-report',
		params: { id: 'path' },
	},
	'workflows.start': {
		method: 'POST',
		path: '/v2/workflows/{id}/start',
		params: { id: 'path' },
	},
	'events.create': { method: 'POST', path: '/v2/events', params: {} },
	'webhooks.list': {
		method: 'GET',
		path: '/v2/account/webhooks',
		params: {
			page: 'query',
			limit: 'query',
			order: 'query',
			direction: 'query',
		},
		table: 'webhooks',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/v2/account/webhooks/{id}',
		params: { id: 'path' },
		table: 'webhooks',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/v2/account/webhooks',
		params: {},
		table: 'webhooks',
	},
	'webhooks.update': {
		method: 'POST',
		path: '/v2/account/webhooks/{id}',
		params: { id: 'path' },
		table: 'webhooks',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/v2/account/webhooks/{id}',
		params: { id: 'path' },
	},
} as const satisfies Record<SenderOperationId, Route>;

function isRecord(value: unknown): value is Record<string, unknown> {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}

/** Keys a page or result keeps its records under; else the body is the record. */
const RECORD_KEYS = ['data'];

/** The records in a page, a wrapped result, a bare array or a bare record. */
export function recordsOf(body: unknown): Record<string, unknown>[] {
	if (Array.isArray(body)) return body.filter(isRecord);
	if (!isRecord(body)) return [];
	for (const key of RECORD_KEYS) {
		if (!(key in body)) continue;
		const data = body[key];
		return (Array.isArray(data) ? data : [data]).filter(isRecord);
	}
	return [body];
}

async function saveRecords(
	ctx: SenderContext,
	table: SenderTable,
	body: unknown,
): Promise<void> {
	if (!ctx.database) return;
	const store = ctx.db[table];
	if (!store) return;
	for (const record of recordsOf(body)) {
		const id = record.id;
		if (typeof id !== 'string' && typeof id !== 'number') continue;
		if (id === '') continue;
		const parsed = SenderEntities[table].safeParse({
			...record,
			id: String(id),
		});
		if (!parsed.success) continue;
		try {
			await store.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			// The API result is still returned; only the local copy is missed.
			console.warn(`[sender] could not save a ${table} record`);
		}
	}
}

function senderOperation<Id extends SenderOperationId>(
	id: Id,
): CorsairEndpoint<
	SenderContext,
	SenderEndpointInputs[Id],
	SenderEndpointOutputs[Id]
> {
	const route: Route = SENDER_ROUTES[id];
	return async (ctx, input) => {
		// `unknown` values: each operation's fields differ; they were just validated.
		const fields = EndpointInputSchemas[id].parse(input ?? {}) as Record<
			string,
			unknown
		>;
		let path = route.path;
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		let hasBody = false;
		for (const [name, value] of Object.entries(fields)) {
			if (value === undefined) continue;
			const location = route.params[name] ?? 'body';
			if (location.startsWith('header:')) {
				headers[location.slice('header:'.length)] = String(value);
				continue;
			}
			switch (location) {
				case 'path':
					path = path.replace(`{${name}}`, segment(value as string | number));
					break;
				case 'query':
					query[name] = value;
					break;
				case 'json-query':
					query[name] = JSON.stringify(value);
					break;
				case 'list-query':
					query[name] = Array.isArray(value)
						? `[${value.join(',')}]`
						: String(value);
					break;
				default:
					body[name] = value;
					hasBody = true;
			}
		}
		const raw = await senderRequest(ctx.key, {
			method: route.method,
			path,
			query,
			body: hasBody ? body : undefined,
			...(Object.keys(headers).length ? { headers } : {}),
		});
		const result = EndpointOutputSchemas[id].parse(
			raw,
		) as SenderEndpointOutputs[Id];
		checkResult(result);
		if (route.table) await saveRecords(ctx, route.table, result);
		await logEventFromContext(
			ctx,
			`sender.${id}`,
			{ count: recordsOf(result).length },
			'completed',
		);
		return result;
	};
}

export const subscribersList = senderOperation('subscribers.list');
export const subscribersGet = senderOperation('subscribers.get');
export const subscribersCreate = senderOperation('subscribers.create');
export const subscribersUpdate = senderOperation('subscribers.update');
export const subscribersDelete = senderOperation('subscribers.delete');
export const subscribersEvents = senderOperation('subscribers.events');
export const subscribersAddToGroup = senderOperation('subscribers.addToGroup');
export const subscribersRemoveFromGroup = senderOperation(
	'subscribers.removeFromGroup',
);
export const subscribersRemovePhone = senderOperation(
	'subscribers.removePhone',
);
export const groupsList = senderOperation('groups.list');
export const groupsGet = senderOperation('groups.get');
export const groupsCreate = senderOperation('groups.create');
export const groupsUpdate = senderOperation('groups.update');
export const groupsDelete = senderOperation('groups.delete');
export const groupsSubscribers = senderOperation('groups.subscribers');
export const segmentsList = senderOperation('segments.list');
export const segmentsGet = senderOperation('segments.get');
export const segmentsDelete = senderOperation('segments.delete');
export const segmentsSubscribers = senderOperation('segments.subscribers');
export const fieldsList = senderOperation('fields.list');
export const fieldsCreate = senderOperation('fields.create');
export const fieldsUpdate = senderOperation('fields.update');
export const fieldsDelete = senderOperation('fields.delete');
export const campaignsList = senderOperation('campaigns.list');
export const campaignsGet = senderOperation('campaigns.get');
export const campaignsCreate = senderOperation('campaigns.create');
export const campaignsCopy = senderOperation('campaigns.copy');
export const campaignsSend = senderOperation('campaigns.send');
export const campaignsSchedule = senderOperation('campaigns.schedule');
export const campaignsCancelSchedule = senderOperation(
	'campaigns.cancelSchedule',
);
export const campaignsCancelFollowup = senderOperation(
	'campaigns.cancelFollowup',
);
export const campaignsDelete = senderOperation('campaigns.delete');
export const campaignsErrors = senderOperation('campaigns.errors');
export const campaignsOpens = senderOperation('campaigns.opens');
export const campaignsClicks = senderOperation('campaigns.clicks');
export const campaignsSent = senderOperation('campaigns.sent');
export const campaignsUnsubscribes = senderOperation('campaigns.unsubscribes');
export const campaignsHardBounces = senderOperation('campaigns.hardBounces');
export const campaignsSoftBounces = senderOperation('campaigns.softBounces');
export const campaignsComplaints = senderOperation('campaigns.complaints');
export const campaignsGroupStats = senderOperation('campaigns.groupStats');
export const transactionalList = senderOperation('transactional.list');
export const transactionalGet = senderOperation('transactional.get');
export const transactionalCreate = senderOperation('transactional.create');
export const transactionalUpdate = senderOperation('transactional.update');
export const transactionalDelete = senderOperation('transactional.delete');
export const transactionalSend = senderOperation('transactional.send');
export const transactionalSent = senderOperation('transactional.sent');
export const transactionalOpens = senderOperation('transactional.opens');
export const transactionalClicks = senderOperation('transactional.clicks');
export const transactionalBounces = senderOperation('transactional.bounces');
export const transactionalComplaints = senderOperation(
	'transactional.complaints',
);
export const transactionalReport = senderOperation('transactional.report');
export const messagesSend = senderOperation('messages.send');
export const workflowsList = senderOperation('workflows.list');
export const workflowsGet = senderOperation('workflows.get');
export const workflowsSteps = senderOperation('workflows.steps');
export const workflowsStatistics = senderOperation('workflows.statistics');
export const workflowsPerformance = senderOperation('workflows.performance');
export const workflowsStart = senderOperation('workflows.start');
export const eventsCreate = senderOperation('events.create');
export const webhooksList = senderOperation('webhooks.list');
export const webhooksGet = senderOperation('webhooks.get');
export const webhooksCreate = senderOperation('webhooks.create');
export const webhooksUpdate = senderOperation('webhooks.update');
export const webhooksDelete = senderOperation('webhooks.delete');
