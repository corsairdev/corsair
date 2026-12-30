import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { FactorialContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import { FACTORIAL_API_KEY_ONLY } from './auth-routes';
import {
	factorialInputFields,
	factorialOperationFor,
	getFactorialInputSchema,
	getFactorialOutputSchema,
} from './openapi-schema';
import type {
	FactorialOperationId,
	FactorialOperationInputs,
	FactorialOperationOutputs,
} from './operation-types';

function appendFilter(
	query: URLSearchParams,
	name: string,
	value: unknown,
	join?: unknown,
) {
	if (Array.isArray(value)) {
		if (!value.length)
			throw new Error(
				`Factorial query filter ${name} requires at least one value`,
			);
		if (typeof join === 'string') query.append(name, value.join(join));
		else for (const item of value) appendFilter(query, name, item);
	} else if (value !== null && typeof value === 'object') {
		for (const [key, field] of Object.entries(value))
			appendFilter(query, `${name}[${key}]`, field);
	} else if (value !== null && value !== undefined)
		query.append(name, String(value));
}

export function createFactorialOperation<Id extends FactorialOperationId>(
	id: Id,
): CorsairEndpoint<
	FactorialContext,
	FactorialOperationInputs[Id],
	FactorialOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = factorialOperationFor(id);
		const parsed = getFactorialInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Factorial input for ${id}: ${message}`);
		}

		const { base, mode, token, headers, credentials, challenge } =
			apiCredentials(ctx.key);
		if (mode !== 'api_key' && FACTORIAL_API_KEY_ONLY.has(id)) {
			throw new Error(
				'Factorial requires a company API key for this operation',
			);
		}
		const echoes: Echo[] = [token, ...credentials].map((text) => ({
			text,
			exact: false,
		}));
		const fields = factorialInputFields(id);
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
				appendFilter(query, wire, value, join);
			} else body[wire] = value;
		}
		if (
			id === 'webhookSubscriptions.create' ||
			id === 'webhookSubscriptions.update'
		) {
			if (id === 'webhookSubscriptions.create' && !challenge) {
				throw new Error(
					'Set the tenant webhook_signature before creating a Factorial subscription',
				);
			}
			if (challenge) body.challenge = challenge;
		}
		if (operation.request === 'json' && Object.keys(body).length === 0) {
			throw new Error(
				`Invalid Factorial input for ${id}: provide at least one request body field`,
			);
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
		if (result === undefined) return done as FactorialOperationOutputs[Id];
		const output = getFactorialOutputSchema(id).safeParse(result);
		if (output.success) return output.data as FactorialOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as FactorialOperationOutputs[Id];
		throw new Error(
			`Factorial ${id} response did not match its documented schema`,
		);
	};
}
