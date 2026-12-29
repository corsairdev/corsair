import type { TaskadeEndpoints } from '..';
import { call } from './call';
import {
	TaskadeEndpointInputSchemas,
	TaskadeEndpointOutputSchemas,
} from './types';

export const create: TaskadeEndpoints['webhooksCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.create',
			input: TaskadeEndpointInputSchemas.webhooksCreate,
			output: TaskadeEndpointOutputSchemas.webhooksCreate,
		},
		input,
		(parsed) => ({ path: '/webhooks', body: parsed, readOnly: false }),
		// The reply holds the signing secret: only the event count is logged.
		(parsed) => ({ events: parsed.events.length }),
	);

export const list: TaskadeEndpoints['webhooksList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.list',
			input: TaskadeEndpointInputSchemas.webhooksList,
			output: TaskadeEndpointOutputSchemas.webhooksList,
		},
		input,
		() => ({ method: 'GET', path: '/webhooks', readOnly: true }),
		(_parsed, result) => ({ count: result.items.length }),
	);

export const deleteWebhook: TaskadeEndpoints['webhooksDelete'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.delete',
			input: TaskadeEndpointInputSchemas.webhooksDelete,
			output: TaskadeEndpointOutputSchemas.webhooksDelete,
		},
		input,
		// The id is the target URL, sent URL-encoded as one path segment.
		(parsed) => ({
			method: 'DELETE',
			path: `/webhooks/${encodeURIComponent(parsed.id)}`,
			readOnly: false,
		}),
		(_parsed, result) => ({ deleted: result.deleted }),
	);
