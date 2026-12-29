import type { CorsairEndpoint } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { DatascopeContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	datascopeInputFields,
	datascopeOperationFor,
	getDatascopeInputSchema,
	getDatascopeOutputSchema,
} from './openapi-schema';
import type {
	DatascopeOperationId,
	DatascopeOperationInputs,
	DatascopeOperationOutputs,
} from './operation-types';

export function createDatascopeOperation<Id extends DatascopeOperationId>(
	id: Id,
): CorsairEndpoint<
	DatascopeContext,
	DatascopeOperationInputs[Id],
	DatascopeOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = datascopeOperationFor(id);
		const parsed = getDatascopeInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Datascope input for ${id}: ${message}`);
		}

		const base = API_ORIGIN;
		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = datascopeInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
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
			} else body[wire] = value;
		}
		const url = new URL(path, base);
		url.search = query.toString();
		const credential = operation.path.startsWith('/api/external/assets')
			? `Bearer ${token}`
			: token;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: credential,
		});
		let payload: string | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(body);
		}
		if (operation.request === 'form') {
			headers.set('Content-Type', 'application/x-www-form-urlencoded');
			payload = new URLSearchParams(
				Object.entries(body).map(([name, value]): [string, string] => [
					name,
					String(value),
				]),
			).toString();
		}
		const response = await send(
			url,
			{ method: operation.method, headers, body: payload },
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

		const masked = maskOutput(raw, token);

		const invalid = `DataScope ${id} response did not match its documented schema`;
		const outcome = asRecord(raw);
		if (
			id === 'tasks.assign' &&
			(Array.isArray(raw) ? raw.length === 0 : outcome.result !== 'ok')
		)
			throw new Error(invalid);
		if (id === 'answers.changeStatus' && outcome.status !== 'ok')
			throw new Error(invalid);
		if (id === 'answers.updateQuestion') {
			const answers = Array.isArray(raw) ? raw : [raw];
			if (
				!answers.length ||
				answers.some((answer) => asRecord(answer).status !== 'ok')
			)
				throw new Error(invalid);
		}
		const output = getDatascopeOutputSchema(id).safeParse(masked);
		if (output.success) return output.data as DatascopeOperationOutputs[Id];
		throw new Error(invalid);
	};
}
