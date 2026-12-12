import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { corosCredentials } from '../auth';
import { providerError, readBody, send, storedKey } from '../client';
import type { CorosContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	corosInputFields,
	corosOperationFor,
	getCorosInputSchema,
	getCorosOutputSchema,
} from './openapi-schema';
import type {
	CorosOperationId,
	CorosOperationInputs,
	CorosOperationOutputs,
} from './operation-types';

export function createCorosOperation<Id extends CorosOperationId>(
	id: Id,
): CorsairEndpoint<
	CorosContext,
	CorosOperationInputs[Id],
	CorosOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = corosOperationFor(id);
		const parsed = getCorosInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid COROS input for ${id}: ${message}`);
		}

		const { origin, openId, token } = corosCredentials(ctx.key);
		const echoes: Echo[] = [
			{ text: token, exact: false },
			{ text: openId, exact: true },
		];
		const headers = new Headers({ Accept: 'application/json' });
		const url = new URL(operation.path, origin);
		let body: URLSearchParams | FormData | undefined;

		if (operation.request === 'multipart' || id === 'workouts.getUpload') {
			headers.set('token', token);
		} else if (operation.request === 'none') {
			url.searchParams.set('token', token);
		}
		if (operation.request === 'form') {
			body = new URLSearchParams({ token, openId });
			headers.set('Content-Type', 'application/x-www-form-urlencoded');
		} else if (operation.request === 'multipart') {
			body = new FormData();
			body.set('openId', openId);
		} else {
			url.searchParams.set('openId', openId);
		}

		for (const { name, location, schema, wire } of corosInputFields(id)) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			if (body instanceof FormData && schema.format === 'binary') {
				const { file, filename } = await resolveFileInput(value as FileInput, {
					maxBytes: 50 * 1024 * 1024,
				});
				collectEcho(filename, {}, name, echoes);
				body.set(wire, file, filename);
			} else {
				collectEcho(value, schema, name, echoes);
				const encoded =
					typeof value === 'object' ? JSON.stringify(value) : String(value);
				if (location === 'query') url.searchParams.set(wire, encoded);
				else body?.set(wire, encoded);
			}
		}
		const response = await send(
			url,
			{ method: operation.method, headers, body },
			operation.method === 'GET',
			operation.request === 'multipart' ? 120_000 : undefined,
		);
		const raw = await readBody(response).catch(() => undefined);
		const code = asRecord(raw).result;
		if (response.status === 401 || code === '5006') {
			const keys = ctx.keys;
			if (keys && (await storedKey(() => keys.get_access_token())) === token) {
				await keys.set_access_token('');
				await keys.set_expires_at('0');
			}
		}
		if (!response.ok || (typeof code === 'string' && code !== '0000')) {
			const status = !response.ok
				? response.status
				: code === '5006'
					? 401
					: 422;
			throw providerError(
				operation.method,
				operation.path,
				new Response(null, { status, headers: response.headers }),
				raw,
				echoes,
			);
		}
		const value = maskOutput(raw, token);
		const output = getCorosOutputSchema(id).safeParse(value);
		if (code === '0000' && output.success)
			return output.data as CorosOperationOutputs[Id];
		throw new Error(`COROS ${id} response did not match its documented schema`);
	};
}
