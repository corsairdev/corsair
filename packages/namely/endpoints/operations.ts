import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { NamelyContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getNamelyInputSchema,
	getNamelyOutputSchema,
	namelyInputFields,
	namelyOperationFor,
} from './openapi-schema';
import type {
	NamelyOperationId,
	NamelyOperationInputs,
	NamelyOperationOutputs,
} from './operation-types';

export function createNamelyOperation<Id extends NamelyOperationId>(
	id: Id,
): CorsairEndpoint<
	NamelyContext,
	NamelyOperationInputs[Id],
	NamelyOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = namelyOperationFor(id);
		const parsed = getNamelyInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Namely input for ${id}: ${message}`);
		}

		const { base, token } = apiCredentials(ctx.key);
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = namelyInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
			} else if (location === 'query') {
				query.append(wire, String(value));
			} else body[wire] = value;
		}
		const url = new URL(`/api/v1${path}.json`, base);
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/json',
					...(id !== 'company.get' && { Authorization: `Bearer ${token}` }),
					...(operation.request === 'json' && {
						'Content-Type': 'application/json',
					}),
				},
				body: operation.request === 'json' ? JSON.stringify(body) : undefined,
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
			typeof raw === 'string' ? scrubText(raw, echoes) : maskOutput(raw, token);
		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) return done as NamelyOperationOutputs[Id];
		const output = getNamelyOutputSchema(id).safeParse(result);
		if (output.success) return output.data as NamelyOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as NamelyOperationOutputs[Id];
		throw new Error(
			`Namely ${id} response did not match its documented schema`,
		);
	};
}
