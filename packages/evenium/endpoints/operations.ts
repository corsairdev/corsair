import type { CorsairEndpoint } from 'corsair/core';
import { providerError, readBody, send } from '../client';
import type { EveniumContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	eveniumInputFields,
	eveniumOperationFor,
	getEveniumInputSchema,
	getEveniumOutputSchema,
} from './openapi-schema';
import type {
	EveniumOperationId,
	EveniumOperationInputs,
	EveniumOperationOutputs,
} from './operation-types';

export function createEveniumOperation<Id extends EveniumOperationId>(
	id: Id,
): CorsairEndpoint<
	EveniumContext,
	EveniumOperationInputs[Id],
	EveniumOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = eveniumOperationFor(id);
		const parsed = getEveniumInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Evenium input for ${id}: ${message}`);
		}

		const [base, token] = JSON.parse(ctx.key) as [string, string];
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = eveniumInputFields(id);
		let rawBody: unknown;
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
			} else if (location === 'rawBody') rawBody = value;
			else body[wire] = value;
		}
		const url = new URL(path, base);
		url.search = query.toString();
		const headers = new Headers({
			Accept: 'application/json',
			'X-Evenium-Token': `${token}`,
		});
		let payload: string | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(operation.bodyField ? rawBody : body);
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
		if (operation.request === 'text') {
			headers.set('Content-Type', 'text/plain');
			payload = String(rawBody);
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
		if (operation.response === 'empty') {
			return {
				success: true,
				status: response.status,
				body: masked,
			} as unknown as EveniumOperationOutputs[Id];
		}

		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) return done as EveniumOperationOutputs[Id];
		const output = getEveniumOutputSchema(id).safeParse(result);
		if (output.success) return output.data as EveniumOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as EveniumOperationOutputs[Id];
		throw new Error(
			`Evenium ${id} response did not match its documented schema`,
		);
	};
}
