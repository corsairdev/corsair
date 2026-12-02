import type { ScheduleonceEndpoints } from '..';
import { seg } from '../client';
import { call, listShape, removeShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const list: ScheduleonceEndpoints['contactsList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'contacts.list',
			input: Inputs.contactsList,
			output: Outputs.contactsList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/contacts',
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

export const create: ScheduleonceEndpoints['contactsCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'contacts.create',
			input: Inputs.contactsCreate,
			output: Outputs.contactsCreate,
		},
		input,
		(body) => ({
			method: 'POST',
			path: '/contacts',
			body,
		}),
		{
			log: (_, result) => ({ id: result.id ?? undefined }),
		},
	);

export const get: ScheduleonceEndpoints['contactsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'contacts.get',
			input: Inputs.contactsGet,
			output: Outputs.contactsGet,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/contacts/${seg(id)}`,
		}),
	);

export const update: ScheduleonceEndpoints['contactsUpdate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'contacts.update',
			input: Inputs.contactsUpdate,
			output: Outputs.contactsUpdate,
		},
		input,
		({ id, ...body }) => ({
			method: 'PATCH',
			path: `/contacts/${seg(id)}`,
			body,
		}),
		{
			log: ({ id }) => ({ id }),
		},
	);

// Named `remove` because `delete` is a reserved word; ../index.ts registers
// it under the `delete:` key.
export const remove: ScheduleonceEndpoints['contactsRemove'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'contacts.delete',
			input: Inputs.contactsRemove,
			output: Outputs.contactsRemove,
		},
		input,
		({ id }) => ({
			method: 'DELETE',
			path: `/contacts/${seg(id)}`,
		}),
		{
			shape: removeShape,
			log: ({ id }) => ({ id, deleted: true }),
		},
	);
