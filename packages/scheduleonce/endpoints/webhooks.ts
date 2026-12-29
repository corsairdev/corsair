import type { ScheduleonceEndpoints } from '..';
import { seg } from '../client';
import { call, listShape, removeShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const create: ScheduleonceEndpoints['webhooksCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.create',
			input: Inputs.webhooksCreate,
			output: Outputs.webhooksCreate,
		},
		input,
		(body) => ({
			method: 'POST',
			path: '/webhooks',
			body,
		}),
		// The signing secret is a credential, so only the ID is logged.
		{
			log: (_, result) => ({ id: result.id ?? undefined }),
		},
	);

export const list: ScheduleonceEndpoints['webhooksList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.list',
			input: Inputs.webhooksList,
			output: Outputs.webhooksList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/webhooks',
			query: { ...parsed },
		}),
		{
			shape: listShape,
			log: (_, result) => ({
				count: result.data.length,
				hasNextPageAfter: result.nextPageAfter !== null,
			}),
		},
	);

export const get: ScheduleonceEndpoints['webhooksGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.get',
			input: Inputs.webhooksGet,
			output: Outputs.webhooksGet,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/webhooks/${seg(id)}`,
		}),
	);

// Named `remove` because `delete` is a reserved word; ../index.ts registers
// it under the `delete:` key.
export const remove: ScheduleonceEndpoints['webhooksRemove'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.delete',
			input: Inputs.webhooksRemove,
			output: Outputs.webhooksRemove,
		},
		input,
		({ id }) => ({
			method: 'DELETE',
			path: `/webhooks/${seg(id)}`,
		}),
		{
			shape: removeShape,
			log: ({ id }) => ({ id, deleted: true }),
		},
	);
