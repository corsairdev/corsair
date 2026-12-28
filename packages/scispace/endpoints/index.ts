import type { CorsairEndpoint } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import type { z } from 'zod';
import type { OperationId as Id, Raw } from '../client';
import { json, readBytes, refusal, send, unclear } from '../client';
import { listen } from '../events';
import { nameOf, remove, replace, upload } from '../files';
import type { SciSpaceContext } from '../index';
import { meta } from './meta';
import {
	scispaceEndpointInputSchemas as inputs,
	scispaceEndpointOutputSchemas as outputs,
} from './types';

type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** How each operation reaches SciSpace. The arguments have passed the input schema, the answer has yet to pass its own. */
const handlers: {
	[K in Id]: (key: string, args: z.output<(typeof inputs)[K]>) => Promise<Raw>;
} = {
	'papers.search': (key, args) =>
		json({
			id: 'papers.search',
			key,
			method: 'POST',
			path: '/search',
			body: args,
		}),
	'tasks.create': (key, args) =>
		json({
			id: 'tasks.create',
			key,
			method: 'POST',
			path: '/tasks',
			body: args,
		}),
	'tasks.followUp': (key, args) =>
		json({
			id: 'tasks.followUp',
			key,
			method: 'POST',
			path: '/tasks',
			body: args,
		}),
	'tasks.get': (key, { task_id }) =>
		json({ id: 'tasks.get', key, method: 'GET', path: `/tasks/${task_id}` }),
	'tasks.listEvents': listen,
	'tasks.stop': (key, { task_id }) =>
		json({
			id: 'tasks.stop',
			key,
			method: 'POST',
			path: `/tasks/${task_id}/stop`,
		}),
	'files.list': (key, args) =>
		json({
			id: 'files.list',
			key,
			method: 'GET',
			path: '/files',
			query: args,
		}),
	'files.get': (key, { file_id }) =>
		json({ id: 'files.get', key, method: 'GET', path: `/files/${file_id}` }),
	'files.download': async (key, { file_id }) => {
		const id = 'files.download';
		const response = await send({
			id,
			key,
			method: 'GET',
			path: `/files/${file_id}/content`,
			headers: { Accept: '*/*' },
			timeout: 170_000,
		});
		return toFileOutput(
			await readBytes(id, response),
			response.headers.get('Content-Type'),
			{ filename: nameOf(response), maxBytes: 25 * 1024 * 1024 },
		);
	},
	'files.upload': upload,
	'files.replace': replace,
	'files.move': (key, { file_id, new_path }) =>
		json({
			id: 'files.move',
			key,
			method: 'PATCH',
			path: `/files/${file_id}`,
			body: { new_path },
		}),
	'files.delete': remove,
};

/** Names a field. A label that somebody made up can be personal, so only a plain name is repeated. */
const named = (path: readonly PropertyKey[]) =>
	path
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.') || 'the top';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SciSpaceContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			// Zod's own sentence for this one repeats the names as they came.
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw refusal(
				id,
				400,
				`nothing was sent. At ${named(issue?.path ?? [])}: ${why}.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		const checked = input.data as z.output<(typeof inputs)[K]>;
		const output = outputs[id].safeParse(await handlers[id](ctx.key, checked));
		if (!output.success)
			throw unclear(
				id,
				502,
				`the answer has a shape this operation does not know, at ${named(output.error.issues[0]?.path ?? [])}.`,
			);
		// The same as above.
		return output.data as Output<K>;
	};
}

export const endpoints = {
	papers: { search: operation('papers.search') },
	tasks: {
		create: operation('tasks.create'),
		followUp: operation('tasks.followUp'),
		get: operation('tasks.get'),
		listEvents: operation('tasks.listEvents'),
		stop: operation('tasks.stop'),
	},
	files: {
		list: operation('files.list'),
		get: operation('files.get'),
		download: operation('files.download'),
		upload: operation('files.upload'),
		replace: operation('files.replace'),
		move: operation('files.move'),
		delete: operation('files.delete'),
	},
};

export const endpointMeta = meta;
export const endpointSchemas = Object.fromEntries(
	(Object.keys(meta) as Id[]).map((id) => [
		id,
		{ input: inputs[id], output: outputs[id] },
	]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };
