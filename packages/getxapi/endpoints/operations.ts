import type { CorsairEndpoint } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { GetxapiContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	getGetxapiInputSchema,
	getGetxapiOutputSchema,
	getxapiInputFields,
	getxapiOperationFor,
} from './openapi-schema';
import type {
	GetxapiOperationId,
	GetxapiOperationInputs,
	GetxapiOperationOutputs,
} from './operation-types';

export function createGetxapiOperation<Id extends GetxapiOperationId>(
	id: Id,
): CorsairEndpoint<
	GetxapiContext,
	GetxapiOperationInputs[Id],
	GetxapiOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = getxapiOperationFor(id);
		const parsed = getGetxapiInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const message = parsed.error.issues
				.slice(0, 5)
				.map((issue) => {
					const path = issue.path.join('.') || 'input';
					if (issue.code === 'unrecognized_keys') {
						const root = asRecord(operation.input.properties);
						let shape = { properties: root } as Record<string, unknown>;
						for (const segment of issue.path) {
							shape =
								typeof segment === 'number'
									? asRecord(shape.items)
									: asRecord(asRecord(shape.properties)[String(segment)]);
						}
						const allowed = Object.keys(asRecord(shape.properties)).join(', ');
						return `${path}: unrecognized input fields. Accepted fields: ${allowed || 'see the operation schema'}`;
					}
					return `${path}: ${issue.message}`;
				})
				.join('; ');
			throw new Error(`Invalid GetXAPI input for ${id}: ${message}`);
		}

		const base = API_ORIGIN;
		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = getxapiInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				const segment = String(value);
				if (segment === '.' || segment === '..')
					throw new Error('Invalid path parameter');
				path = path.replace(`{${wire}}`, encodeURIComponent(segment));
			} else if (location === 'query') {
				query.append(
					wire,
					Array.isArray(value)
						? value
								.map((item) =>
									id === 'posts.getMany' && wire === 'tweet_ids'
										? postId(String(item))
										: String(item),
								)
								.join(',')
						: String(value),
				);
			} else if (location === 'body') {
				body[wire] = value;
			} else {
				throw new Error(`Unsupported GetXAPI input location for ${id}.${name}`);
			}
		}
		const url = new URL(path, base);
		url.search = query.toString();
		const headers = new Headers({ Accept: 'application/json' });
		try {
			headers.set('Authorization', `Bearer ${token}`);
		} catch {
			throw new Error('Invalid GetXAPI API key format');
		}
		let payload: string | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(body);
		}
		const response = await send(url, {
			method: operation.method,
			headers,
			body: payload,
		});

		const raw =
			response.ok && operation.method === 'GET'
				? await readBody(response)
				: await readBody(response).catch(() => undefined);
		if (!response.ok)
			throw providerError(
				operation.method,
				operation.path,
				response,
				raw,
				echoes,
			);

		const { query: _query, ...data } = asRecord(raw);
		const masked =
			raw !== null && typeof raw === 'object' && !Array.isArray(raw)
				? maskOutput(data)
				: maskOutput(raw);

		const done = { ok: true as const, status: response.status };
		const delivery = asRecord(masked);
		if (
			id === 'webhooks.sendTest' &&
			(typeof delivery.delivered !== 'boolean' ||
				typeof delivery.http_status !== 'number')
		) {
			return { ...done, body: masked } as GetxapiOperationOutputs[Id];
		}
		const result = masked;
		if (result === undefined) {
			if (operation.method === 'GET')
				throw new Error(`GetXAPI ${id} returned an empty response body`);
			return done as GetxapiOperationOutputs[Id];
		}
		const output = getGetxapiOutputSchema(id).safeParse(result);
		if (output.success) return output.data as GetxapiOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as GetxapiOperationOutputs[Id];
		throw new Error(
			`GetXAPI ${id} response did not match its documented schema`,
		);
	};
}

function postId(value: string) {
	// The input schema accepts only numeric ids and supported post URLs.
	return /^\d+$/.test(value)
		? value
		: (/\/status\/(\d+)/.exec(value)?.[1] ?? value);
}
