import type { CorsairEndpoint } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import type { KeepRequest } from '../client';
import { requestGoogleKeep, resourcePath } from '../client';
import type { GoogleKeepContext } from '../index';
import type {
	GoogleKeepEndpointId,
	GoogleKeepEndpointInputs,
	GoogleKeepEndpointOutputs,
} from './types';
import { googlekeepEndpointSchemas as schemas } from './types';

function jsonOp<
	K extends Exclude<GoogleKeepEndpointId, 'attachments.download'>,
>(
	id: K,
	request: (input: GoogleKeepEndpointInputs[K]) => KeepRequest,
): CorsairEndpoint<
	GoogleKeepContext,
	GoogleKeepEndpointInputs[K],
	GoogleKeepEndpointOutputs[K]
> {
	return async (ctx, input) => {
		const args = request(
			schemas[id].input.parse(input) as GoogleKeepEndpointInputs[K],
		);
		const answer = await requestGoogleKeep(ctx.key, args);
		const output = schemas[id].output;
		const parsed = output.safeParse(answer.body);
		if (
			parsed.success &&
			id !== 'notes.delete' &&
			id !== 'permissions.deleteMany'
		) {
			return parsed.data as GoogleKeepEndpointOutputs[K];
		}
		if (args.method !== 'GET' || answer.body === undefined) {
			return output.parse({
				success: true,
				status: answer.status,
				...(answer.body === undefined ? {} : { body: answer.body }),
			}) as GoogleKeepEndpointOutputs[K];
		}
		return output.parse(answer.body) as GoogleKeepEndpointOutputs[K];
	};
}

export const download: CorsairEndpoint<
	GoogleKeepContext,
	GoogleKeepEndpointInputs['attachments.download'],
	GoogleKeepEndpointOutputs['attachments.download']
> = async (ctx, input) => {
	const { name, mimeType } = schemas['attachments.download'].input.parse(input);
	const answer = await requestGoogleKeep(ctx.key, {
		method: 'GET',
		route: '/v1/{name}',
		path: `/v1/${resourcePath(name)}`,
		query: { alt: 'media', mimeType },
		sent: [name],
		download: true,
	});
	if (!answer.bytes)
		throw new Error('Google Keep did not return attachment data');
	return schemas['attachments.download'].output.parse(
		await toFileOutput(answer.bytes, answer.contentType),
	);
};

export const googlekeepEndpoints = {
	notes: {
		list: jsonOp('notes.list', (input) => ({
			method: 'GET',
			route: '/v1/notes',
			query: input,
			sent: Object.values(input),
		})),
		get: jsonOp('notes.get', ({ name }) => ({
			method: 'GET',
			route: '/v1/{name}',
			path: `/v1/${resourcePath(name)}`,
			sent: [name],
		})),
		create: jsonOp('notes.create', (body) => ({
			method: 'POST',
			route: '/v1/notes',
			body,
			sent: [body],
		})),
		delete: jsonOp('notes.delete', ({ name }) => ({
			method: 'DELETE',
			route: '/v1/{name}',
			path: `/v1/${resourcePath(name)}`,
			sent: [name],
		})),
	},
	permissions: {
		createMany: jsonOp('permissions.createMany', ({ parent, requests }) => ({
			method: 'POST',
			route: '/v1/{parent}/permissions:batchCreate',
			path: `/v1/${resourcePath(parent)}/permissions:batchCreate`,
			body: { requests },
			sent: [parent, requests],
		})),
		deleteMany: jsonOp('permissions.deleteMany', ({ parent, names }) => ({
			method: 'POST',
			route: '/v1/{parent}/permissions:batchDelete',
			path: `/v1/${resourcePath(parent)}/permissions:batchDelete`,
			body: { names },
			sent: [parent, names],
		})),
	},
	attachments: {
		get: jsonOp('attachments.get', ({ name }) => ({
			method: 'GET',
			route: '/v1/{name}',
			path: `/v1/${resourcePath(name)}`,
			sent: [name],
		})),
		download,
	},
} as const;
