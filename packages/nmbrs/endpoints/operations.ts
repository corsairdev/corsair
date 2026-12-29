import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import {
	apiCredentials,
	NMBRS_API_BASE,
	providerError,
	readBody,
	send,
} from '../client.js';
import type { NmbrsContext } from '../index.js';
import type { Echo } from '../privacy.js';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy.js';
import {
	getNmbrsInputSchema,
	getNmbrsOutputSchema,
	nmbrsInputFields,
	nmbrsOperationFor,
} from './openapi-schema.js';
import type {
	NmbrsOperationId,
	NmbrsOperationInputs,
	NmbrsOperationOutputs,
} from './operation-types.js';

export function createNmbrsOperation<Id extends NmbrsOperationId>(
	id: Id,
): CorsairEndpoint<
	NmbrsContext,
	NmbrsOperationInputs[Id],
	NmbrsOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = nmbrsOperationFor(id);
		const parsed = getNmbrsInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Nmbrs input for ${id}: ${message}`);
		}

		const { token, subscription } = apiCredentials(ctx.key);
		const echoes: Echo[] = [token, subscription].map((text) => ({
			text,
			exact: false,
		}));
		const fields = nmbrsInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, wire, bodyCopy } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				if (value === '.' || value === '..' || value === '')
					throw new Error(`Invalid Nmbrs path value for ${name}`);
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
				if (typeof bodyCopy === 'string') body[bodyCopy] = value;
			} else if (location === 'query') {
				if (value !== null) query.append(wire, String(value));
			} else body[wire] = value;
		}
		const url = new URL(path, NMBRS_API_BASE);
		url.search = query.toString();
		let requestBody: string | FormData | undefined;
		if (operation.request === 'json') {
			if (Object.keys(body).length === 0)
				throw new Error(
					`Invalid Nmbrs input for ${id}: provide at least one body field`,
				);
			requestBody = JSON.stringify(body);
		} else if (operation.request === 'multipart') {
			const { file, ...metadata } = body;
			const resolved = await resolveFileInput(file as FileInput, {
				maxBytes: 25 * 1024 * 1024,
			});
			const form = new FormData();
			form.set('file', resolved.file);
			collectEcho(resolved.filename, {}, 'filename', echoes);
			for (const [field, value] of Object.entries(metadata))
				if (value !== null) form.set(field, String(value));
			requestBody = form;
		}
		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${token}`,
					'X-Subscription-Key': subscription,
					...(operation.request === 'json' && {
						'Content-Type': 'application/json',
					}),
				},
				body: requestBody,
			},
			operation.method === 'GET',
		);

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

		const masked =
			typeof raw === 'string'
				? scrubText(raw, echoes)
				: maskOutput(raw, [token, subscription]);
		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) return done as NmbrsOperationOutputs[Id];
		const output = getNmbrsOutputSchema(id).safeParse(result);
		if (output.success) return output.data as NmbrsOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as NmbrsOperationOutputs[Id];
		throw new Error(`Nmbrs ${id} response did not match its documented schema`);
	};
}
