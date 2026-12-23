import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { EveryinfraContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	everyinfraInputFields,
	everyinfraOperationFor,
	getEveryinfraAcceptedJobSchema,
	getEveryinfraInputSchema,
	getEveryinfraOutputSchema,
} from './openapi-schema';
import type {
	EveryinfraOperationId,
	EveryinfraOperationInputs,
	EveryinfraOperationOutputs,
} from './operation-types';

export const PUBLIC_OPERATIONS = new Set<string>([
	'catalog.getAvailability',
	'catalog.getHealth',
	'catalog.list',
	'data.getAvailability',
	'data.listCapabilities',
	'data.listFields',
	'market.estimate',
	'market.getOffering',
	'market.getProduct',
	'market.list',
	'models.list',
	'search.listTools',
]);

export function createEveryinfraOperation<Id extends EveryinfraOperationId>(
	id: Id,
): CorsairEndpoint<
	EveryinfraContext,
	EveryinfraOperationInputs[Id],
	EveryinfraOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = everyinfraOperationFor(id);
		const parsed = getEveryinfraInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const message = parsed.error.issues
				.slice(0, 5)
				.map((issue) => {
					const paramsIndex = issue.path.indexOf('params');
					if (paramsIndex !== -1 && issue.path.length > paramsIndex + 1)
						return `${issue.path.slice(0, paramsIndex + 1).join('.')}: invalid parameter value`;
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
			throw new Error(`Invalid EveryInfra input for ${id}: ${message}`);
		}

		const base = API_ORIGIN;
		const token = ctx.key;
		const isPublic = PUBLIC_OPERATIONS.has(id);
		if (!isPublic && !token)
			throw new AuthMissingError('everyinfra', 'api_key');
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = everyinfraInputFields(id);
		let rawBody: unknown;
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();
		const headers = new Headers({ Accept: 'application/json' });
		try {
			if (!isPublic) headers.set('Authorization', `Bearer ${token}`);
		} catch {
			throw new Error('Invalid EveryInfra API key format');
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
			} else if (location === 'header') {
				headers.set(wire, String(value));
			} else if (location === 'rawBody') rawBody = value;
			else body[wire] = value;
		}
		const url = new URL(path, base);
		url.search = query.toString();
		let payload: string | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(operation.bodyField ? rawBody : body);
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

		const { request: _request, ...data } = asRecord(raw);
		const masked =
			raw !== null && typeof raw === 'object' && !Array.isArray(raw)
				? maskOutput(data)
				: maskOutput(raw);

		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) {
			if (operation.method === 'GET')
				throw new Error(`EveryInfra ${id} returned an empty response body`);
			return (
				unreadable ? { ...done, body: { responseReadFailed: true } } : done
			) as EveryinfraOperationOutputs[Id];
		}
		if (id === 'data.collect' && response.status === 202) {
			const view = asRecord(result);
			const job = getEveryinfraAcceptedJobSchema().safeParse(result);
			if (!job.success || typeof view.job_id !== 'string' || !view.job_id)
				return { ...done, body: masked } as EveryinfraOperationOutputs[Id];
			return job.data as EveryinfraOperationOutputs[Id];
		}
		const output = getEveryinfraOutputSchema(id).safeParse(result);
		if (output.success) return output.data as EveryinfraOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as EveryinfraOperationOutputs[Id];
		throw new Error(
			`EveryInfra ${id} response did not match its documented schema`,
		);
	};
}
