import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { EmploymentheroContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	employmentheroInputFields,
	employmentheroOperationFor,
	getEmploymentheroInputSchema,
	getEmploymentheroOutputSchema,
} from './openapi-schema';
import type {
	EmploymentheroOperationId,
	EmploymentheroOperationInputs,
	EmploymentheroOperationOutputs,
} from './operation-types';

export function createEmploymentheroOperation<
	Id extends EmploymentheroOperationId,
>(
	id: Id,
): CorsairEndpoint<
	EmploymentheroContext,
	EmploymentheroOperationInputs[Id],
	EmploymentheroOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = employmentheroOperationFor(id);
		const parsed = getEmploymentheroInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Employment Hero input for ${id}: ${message}`);
		}

		const { base, token, headers, credentials } = apiCredentials(ctx.key);
		const echoes: Echo[] = [token, ...credentials].map((text) => ({
			text,
			exact: false,
		}));
		const fields = employmentheroInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, bodyCopy, join, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
				if (typeof bodyCopy === 'string') body[bodyCopy] = value;
			} else if (location === 'query') {
				if (Array.isArray(value)) {
					if (typeof join === 'string') query.append(wire, value.join(join));
					else for (const entry of value) query.append(wire, String(entry));
				} else if (value && typeof value === 'object') {
					for (const [key, item] of Object.entries(value))
						if (item !== undefined && item !== null)
							query.append(`${wire}[${key}]`, String(item));
				} else if (value !== null) query.append(wire, String(value));
			} else body[wire] = value;
		}

		const url = new URL(path, base);
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/json',
					...headers,
					...(operation.request === 'json' && {
						'Content-Type': 'application/json',
					}),
				},
				body: operation.request === 'json' ? JSON.stringify(body) : undefined,
			},
			operation.method === 'GET',
		);

		const raw = response.ok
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
				: maskOutput(
						raw,
						false,
						id.split('.').at(-1)?.startsWith('list') ?? false,
					);
		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) return done as EmploymentheroOperationOutputs[Id];
		const output = getEmploymentheroOutputSchema(id).safeParse(result);
		if (output.success)
			return output.data as EmploymentheroOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as EmploymentheroOperationOutputs[Id];
		throw new Error(
			`Employment Hero ${id} response did not match its documented schema`,
		);
	};
}
