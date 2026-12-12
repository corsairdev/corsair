import type { CorsairEndpoint } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { JinkoContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	getJinkoInputSchema,
	getJinkoOutputSchema,
	jinkoInputFields,
	jinkoOperationFor,
} from './openapi-schema';
import type {
	JinkoOperationId,
	JinkoOperationInputs,
	JinkoOperationOutputs,
} from './operation-types';

export function createJinkoOperation<Id extends JinkoOperationId>(
	id: Id,
): CorsairEndpoint<
	JinkoContext,
	JinkoOperationInputs[Id],
	JinkoOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = jinkoOperationFor(id);
		const parsed = getJinkoInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Jinko input for ${id}: ${message}`);
		}

		const [environment, token] = JSON.parse(ctx.key) as [
			'production' | 'sandbox',
			string,
		];
		const base =
			environment === 'sandbox'
				? 'https://api.sandbox.gojinko.com'
				: API_ORIGIN;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = jinkoInputFields(id);
		let path = operation.path;
		// The endpoint schema supplies different JSON properties per route.
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();
		const headers = new Headers({
			Accept: 'application/json',
			'X-API-Key': token,
		});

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
				const join = schema['x-corsair-join'];
				if (Array.isArray(value) && typeof join !== 'string')
					for (const item of value) query.append(wire, String(item));
				else
					query.append(
						wire,
						Array.isArray(value) ? value.join(String(join)) : String(value),
					);
			} else if (location === 'header') headers.set(wire, String(value));
			else body[wire] = value;
		}
		const url = new URL(path, base);
		url.search = query.toString();
		let payload: string | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(body);
		}
		const longSearch =
			id.endsWith('AiSearch') ||
			id === 'trips.searchFlights' ||
			id === 'hotels.search' ||
			id === 'cars.search';
		const response = await send(
			url,
			{ method: operation.method, headers, body: payload },
			operation.method === 'GET',
			longSearch
				? 120_000
				: id === 'hotels.requestPriceGuarantee' ||
						id === 'hotels.getPriceGuarantee'
					? 45_000
					: undefined,
		);
		const raw = await readBody(response).catch(() => undefined);
		if (!response.ok)
			throw providerError(
				operation.method,
				operation.path,
				response,
				id === 'trips.checkout' ? undefined : raw,
				echoes,
			);
		const masked = maskOutput(raw, token);
		const output = getJinkoOutputSchema(id).safeParse(masked);
		if (masked !== undefined && output.success)
			return output.data as JinkoOperationOutputs[Id];
		throw new Error(`Jinko ${id} response did not match its documented schema`);
	};
}
