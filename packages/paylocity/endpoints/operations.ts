import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { PaylocityContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getPaylocityInputSchema,
	getPaylocityOutputSchema,
	paylocityInputFields,
	paylocityOperationFor,
} from './openapi-schema';
import type {
	PaylocityOperationId,
	PaylocityOperationInputs,
	PaylocityOperationOutputs,
} from './operation-types';

export function createPaylocityOperation<Id extends PaylocityOperationId>(
	id: Id,
): CorsairEndpoint<
	PaylocityContext,
	PaylocityOperationInputs[Id],
	PaylocityOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = paylocityOperationFor(id);
		const parsed = getPaylocityInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Paylocity input for ${id}: ${message}`);
		}

		const { base, token } = apiCredentials(ctx.key);
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = paylocityInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, bodyCopy } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				path = path.replace(`{${name}}`, encodeURIComponent(String(value)));
				if (typeof bodyCopy === 'string') body[bodyCopy] = value;
			} else if (location === 'query') {
				query.append(name, String(value));
			} else body[name] = value;
		}
		if (
			operation.request === 'json' &&
			id !== 'employees.searchStatuses' &&
			id !== 'payRates.search' &&
			Object.keys(body).length === 0
		) {
			throw new Error(
				`Invalid Paylocity input for ${id}: provide at least one request body field`,
			);
		}
		const url = new URL(`/api${path}`, base);
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${token}`,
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
		let result: unknown = masked;
		if (
			Array.isArray(result) &&
			fields.some(({ name }) => name === 'includetotalcount')
		) {
			const header = response.headers.get('X-Pcty-Total-Count');
			const total =
				header === null || !/^\d+$/.test(header) ? NaN : Number(header);
			result = {
				items: result,
				totalCount: Number.isSafeInteger(total) ? total : null,
			};
		}
		if (result === undefined) return done as PaylocityOperationOutputs[Id];
		const output = getPaylocityOutputSchema(id).safeParse(result);
		if (output.success) return output.data as PaylocityOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as PaylocityOperationOutputs[Id];
		throw new Error(
			`Paylocity ${id} response did not match its documented schema`,
		);
	};
}
