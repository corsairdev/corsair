import type { CorsairEndpoint } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { HarvestapiContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	getHarvestapiInputSchema,
	getHarvestapiOutputSchema,
	harvestapiInputFields,
	harvestapiOperationFor,
} from './openapi-schema';
import type {
	HarvestapiOperationId,
	HarvestapiOperationInputs,
	HarvestapiOperationOutputs,
} from './operation-types';

export function createHarvestapiOperation<Id extends HarvestapiOperationId>(
	id: Id,
): CorsairEndpoint<
	HarvestapiContext,
	HarvestapiOperationInputs[Id],
	HarvestapiOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = harvestapiOperationFor(id);
		const parsed = getHarvestapiInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid HarvestAPI input for ${id}: ${message}`);
		}

		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const url = new URL(operation.path, API_ORIGIN);
		for (const { name, location, schema, wire } of harvestapiInputFields(id)) {
			if (location !== 'query')
				throw new Error(
					`Unsupported HarvestAPI input location for ${id}.${name}`,
				);
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			url.searchParams.append(
				wire,
				Array.isArray(value) ? value.join(',') : String(value),
			);
		}
		const headers = new Headers({ Accept: 'application/json' });
		try {
			headers.set('X-API-Key', token);
		} catch {
			throw new Error('Invalid HarvestAPI API key format');
		}
		const timeout =
			id === 'accounts.getInsights' ||
			id === 'accounts.search' ||
			id === 'leads.search'
				? 90_000
				: 30_000;
		const response = await send(url, headers, timeout);
		const raw = response.ok
			? await readBody(response)
			: await readBody(response).catch(() => undefined);
		if (!response.ok)
			throw providerError('GET', operation.path, response, raw, echoes);
		if (raw === undefined)
			throw new Error(`HarvestAPI ${id} returned an empty response body`);

		const { query: _query, ...data } = asRecord(raw);
		const output = getHarvestapiOutputSchema(id).safeParse(
			raw !== null && typeof raw === 'object' && !Array.isArray(raw)
				? maskOutput(data)
				: raw,
		);
		if (output.success) return output.data as HarvestapiOperationOutputs[Id];

		throw new Error(
			`HarvestAPI ${id} response did not match its documented schema`,
		);
	};
}
