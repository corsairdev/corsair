import type { CorsairEndpoint } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { TwitterdataContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, maskRankings } from '../privacy';
import {
	getTwitterdataInputSchema,
	getTwitterdataOutputSchema,
	twitterdataInputFields,
	twitterdataOperationFor,
} from './openapi-schema';
import type {
	TwitterdataOperationId,
	TwitterdataOperationInputs,
	TwitterdataOperationOutputs,
} from './operation-types';

export function createTwitterdataOperation<Id extends TwitterdataOperationId>(
	id: Id,
): CorsairEndpoint<
	TwitterdataContext,
	TwitterdataOperationInputs[Id],
	TwitterdataOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = twitterdataOperationFor(id);
		const parsed = getTwitterdataInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid TwitterData input for ${id}: ${message}`);
		}

		if (
			id === 'analytics.getOverview' ||
			id === 'analytics.getMindshare' ||
			id === 'analytics.getSentiment'
		) {
			if (
				(parsed.data.username === undefined) ===
				(parsed.data.user_id === undefined)
			) {
				throw new Error('Provide exactly one of username and user_id');
			}
		}

		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const url = new URL(operation.path, API_ORIGIN);
		for (const { name, location, schema, wire } of twitterdataInputFields(id)) {
			if (location !== 'query')
				throw new Error(
					`Unsupported TwitterData input location for ${id}.${name}`,
				);
			const value = parsed.data[name];
			if (value === undefined) continue;
			if (Array.isArray(value) && new Set(value).size !== value.length) {
				throw new Error(`TwitterData ${name} must contain unique values`);
			}
			collectEcho(value, schema, name, echoes);
			url.searchParams.append(
				wire,
				Array.isArray(value) ? value.join(',') : String(value),
			);
		}
		const headers = new Headers({ Accept: 'application/json' });
		try {
			headers.set('Authorization', `Bearer ${token}`);
		} catch {
			throw new Error('Invalid TwitterData API key format');
		}
		const response = await send(
			url,
			headers,
			id === 'analytics.getOverview' || id === 'analytics.getMindshare'
				? 60_000
				: 30_000,
		);
		const raw = await readBody(response);
		if (!response.ok)
			throw providerError('GET', operation.path, response, raw, echoes);
		if (raw === undefined)
			throw new Error(`TwitterData ${id} returned an empty response body`);

		const { query: _query, ...data } = asRecord(raw);
		const output = getTwitterdataOutputSchema(id).safeParse(
			raw !== null && typeof raw === 'object' && !Array.isArray(raw)
				? id === 'analytics.listRankings'
					? maskRankings(data)
					: maskOutput(data)
				: raw,
		);
		if (output.success) return output.data as TwitterdataOperationOutputs[Id];

		throw new Error(
			`TwitterData ${id} response did not match its documented schema`,
		);
	};
}
