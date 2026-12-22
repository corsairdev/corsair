import type { CorsairEndpoint } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { ArtificialanalysisContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	artificialanalysisInputFields,
	artificialanalysisOperationFor,
	getArtificialanalysisInputSchema,
	getArtificialanalysisOutputSchema,
} from './openapi-schema';
import type {
	ArtificialanalysisOperationId,
	ArtificialanalysisOperationInputs,
	ArtificialanalysisOperationOutputs,
} from './operation-types';

export function createArtificialanalysisOperation<
	Id extends ArtificialanalysisOperationId,
>(
	id: Id,
): CorsairEndpoint<
	ArtificialanalysisContext,
	ArtificialanalysisOperationInputs[Id],
	ArtificialanalysisOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = artificialanalysisOperationFor(id);
		const parsed = getArtificialanalysisInputSchema(id).safeParse(input);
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
			throw new Error(
				`Invalid Artificial Analysis input for ${id}: ${message}`,
			);
		}

		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = artificialanalysisInputFields(id);
		let path = operation.path;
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
					Array.isArray(value) ? value.join(',') : String(value),
				);
			} else throw new Error(`Unsupported input location for ${id}.${name}`);
		}
		const url = new URL(path, API_ORIGIN);
		url.search = query.toString();
		const headers = new Headers({ Accept: 'application/json' });
		try {
			headers.set('x-api-key', token);
		} catch {
			throw new Error('Invalid Artificial Analysis API key format');
		}
		const response = await send(url, headers);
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

		if (raw === undefined)
			throw new Error(
				`Artificial Analysis ${id} returned an empty response body`,
			);
		const result = getArtificialanalysisOutputSchema(id).safeParse(
			maskOutput(raw),
		);
		if (!result.success)
			throw new Error(
				`Artificial Analysis ${id} response did not match its documented schema`,
			);
		return result.data as ArtificialanalysisOperationOutputs[Id];
	};
}
