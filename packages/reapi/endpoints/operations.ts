import type { CorsairEndpoint } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { ReapiContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getReapiInputSchema,
	getReapiOutputSchema,
	reapiInputFields,
	reapiOperationFor,
} from './openapi-schema';
import type {
	ReapiOperationId,
	ReapiOperationInputs,
	ReapiOperationOutputs,
} from './operation-types';

export function createReapiOperation<Id extends ReapiOperationId>(
	id: Id,
): CorsairEndpoint<
	ReapiContext,
	ReapiOperationInputs[Id],
	ReapiOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = reapiOperationFor(id);
		const parsed = getReapiInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid reAPI input for ${id}: ${message}`);
		}

		const base = API_ORIGIN;
		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = reapiInputFields(id);
		let rawBody: unknown;
		let path = operation.path;

		const query = new URLSearchParams();
		const headers = new Headers({ Accept: 'application/json' });
		try {
			if (id === 'gemini.generateContent') headers.set('x-goog-api-key', token);
			else if (id === 'messages.create') headers.set('x-api-key', token);
			else headers.set('Authorization', `Bearer ${token}`);
		} catch {
			throw new Error('Invalid reAPI API key format');
		}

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
					Array.isArray(value) ? value.join(',') : String(value),
				);
			} else if (location === 'rawBody') rawBody = value;
			else if (location === 'header') headers.set(wire, String(value));
			else
				throw new Error(`Unsupported reAPI input location for ${id}.${name}`);
		}
		const url = new URL(path, base);
		url.search = query.toString();
		let payload: string | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			const document = asRecord(rawBody);
			for (const excluded of [
				'webhook_url',
				'fallback_credit_token',
				'mcp_servers',
				'stream_options',
			]) {
				if (Object.hasOwn(document, excluded))
					throw new Error(`Unsupported reAPI request field: ${excluded}`);
			}
			if (id === 'chat.complete' || id === 'messages.create') {
				if (document.stream !== undefined && document.stream !== false)
					throw new Error('Use a non-streaming reAPI request');
				document.stream = false;
			}
			payload = JSON.stringify(document);
		}
		const response = await send(
			url,
			{ method: operation.method, headers, body: payload },
			operation.timeoutMs,
		);

		let unreadable = false;
		const raw =
			response.ok && operation.method === 'GET'
				? await readBody(response)
				: await readBody(response).catch(() => {
						unreadable = true;
						return undefined;
					});
		if (!response.ok)
			throw providerError(
				operation.method,
				operation.path,
				response,
				raw,
				echoes,
			);

		const masked =
			typeof raw === 'string' ? scrubText(raw, echoes) : maskOutput(raw, id);

		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) {
			if (operation.method === 'GET')
				throw new Error(`reAPI ${id} returned an empty response body`);
			return (
				unreadable ? { ...done, body: { responseReadFailed: true } } : done
			) as ReapiOperationOutputs[Id];
		}
		const asyncSubmission =
			id === 'images.generate' ||
			id === 'videos.generate' ||
			id === 'audio.generate';
		if (
			asyncSubmission &&
			(typeof asRecord(result).id !== 'string' || !asRecord(result).id)
		) {
			return { ...done, body: masked } as ReapiOperationOutputs[Id];
		}
		const output = getReapiOutputSchema(id).safeParse(result);
		if (output.success) return output.data as ReapiOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as ReapiOperationOutputs[Id];
		throw new Error(`reAPI ${id} response did not match its documented schema`);
	};
}
