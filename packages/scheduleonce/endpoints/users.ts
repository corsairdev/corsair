import type { ScheduleonceEndpoints } from '..';
import { seg } from '../client';
import { call, listShape, removeShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const list: ScheduleonceEndpoints['usersList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'users.list',
			input: Inputs.usersList,
			output: Outputs.usersList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/users',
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

export const create: ScheduleonceEndpoints['usersCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'users.create',
			input: Inputs.usersCreate,
			output: Outputs.usersCreate,
		},
		input,
		(body) => ({
			method: 'POST',
			path: '/users',
			body,
		}),
		{
			log: (_, result) => ({ id: result.id ?? undefined }),
		},
	);

export const get: ScheduleonceEndpoints['usersGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'users.get',
			input: Inputs.usersGet,
			output: Outputs.usersGet,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/users/${seg(id)}`,
		}),
	);

export const update: ScheduleonceEndpoints['usersUpdate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'users.update',
			input: Inputs.usersUpdate,
			output: Outputs.usersUpdate,
		},
		input,
		({ id, ...body }) => ({
			method: 'PATCH',
			path: `/users/${seg(id)}`,
			body,
		}),
		{
			log: ({ id }) => ({ id }),
		},
	);

// Named `remove` because `delete` is a reserved word; ../index.ts registers
// it under the `delete:` key.
export const remove: ScheduleonceEndpoints['usersRemove'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'users.delete',
			input: Inputs.usersRemove,
			output: Outputs.usersRemove,
		},
		input,
		({ id }) => ({
			method: 'DELETE',
			path: `/users/${seg(id)}`,
		}),
		{
			shape: removeShape,
			log: ({ id }) => ({ id, deleted: true }),
		},
	);

export const getAvailability: ScheduleonceEndpoints['usersGetAvailability'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'users.getAvailability',
			input: Inputs.usersGetAvailability,
			output: Outputs.usersGetAvailability,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/users/${seg(id)}/scheduling-availability`,
		}),
	);

export const updateAvailability: ScheduleonceEndpoints['usersUpdateAvailability'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'users.updateAvailability',
				input: Inputs.usersUpdateAvailability,
				output: Outputs.usersUpdateAvailability,
			},
			input,
			({ id, ...body }) => ({
				method: 'PATCH',
				path: `/users/${seg(id)}/scheduling-availability`,
				body,
			}),
			{
				log: ({ id }) => ({ id }),
			},
		);
