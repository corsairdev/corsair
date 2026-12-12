import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { apiCredentials, CHMS_MEDIA_TYPE } from '../auth';
import { providerError, readBody, send } from '../client';
import type { PushpayChmsContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	getPushpayChmsInputSchema,
	getPushpayChmsOutputSchema,
	pushpaychmsInputFields,
	pushpaychmsOperationFor,
} from './openapi-schema';
import type {
	PushpayChmsOperationId,
	PushpayChmsOperationInputs,
	PushpayChmsOperationOutputs,
} from './operation-types';

function appendQuery(query: URLSearchParams, name: string, value: unknown) {
	if (value === null || value === undefined) return;
	if (Array.isArray(value)) {
		for (const item of value)
			appendQuery(query, name.endsWith('[]') ? name : `${name}[]`, item);
	} else if (typeof value === 'object') {
		for (const [key, child] of Object.entries(asRecord(value)))
			appendQuery(query, `${name}[${key}]`, child);
	} else query.append(name, String(value));
}

function pageHeaders(headers: Headers) {
	const headerMap = {
		page: 'X-Page',
		perPage: 'X-Per-Page',
		totalPages: 'X-Total-Pages',
		total: 'X-Total',
		offset: 'X-Offset',
	};
	return Object.fromEntries(
		Object.entries(headerMap).flatMap(([key, name]) => {
			const text = headers.get(name);
			if (!text || !/^\d+$/.test(text)) return [];
			const number = Number(text);
			return Number.isSafeInteger(number) ? [[key, number]] : [];
		}),
	);
}

async function multipart(
	parts: ReadonlyArray<{ wire: string; value: unknown; binary: boolean }>,
	echoes: Echo[],
) {
	const form = new FormData();
	for (const { wire, value, binary } of parts) {
		const values = Array.isArray(value) ? value : [value];
		for (const entry of values) {
			if (entry === null) continue;
			const name = Array.isArray(value) ? `${wire}[]` : wire;
			if (binary) {
				const upload = await resolveFileInput(entry as FileInput, {
					maxBytes: 16 * 1024 * 1024,
				});
				collectEcho(upload.filename, {}, 'filename', echoes);
				form.append(name, upload.file);
			} else
				form.append(
					name,
					typeof entry === 'object' ? JSON.stringify(entry) : String(entry),
				);
		}
	}
	return form;
}

export function createPushpayChmsOperation<Id extends PushpayChmsOperationId>(
	id: Id,
): CorsairEndpoint<
	PushpayChmsContext,
	PushpayChmsOperationInputs[Id],
	PushpayChmsOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = pushpaychmsOperationFor(id);
		const parsed = getPushpayChmsInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const accepted = Object.keys(asRecord(operation.input.properties)).join(
				', ',
			);
			const issues = parsed.error.issues.slice(0, 5).map((issue) => {
				const path = issue.path.length ? String(issue.path[0]) : 'input';
				return `${path}: ${issue.code === 'unrecognized_keys' ? `Unrecognized input fields. Accepted top-level fields: ${accepted || 'none'}` : issue.message}`;
			});
			throw new Error(
				`Invalid Pushpay ChMS input for ${id}: ${issues.join('; ')}`,
			);
		}

		const { origin, token } = apiCredentials(ctx.key);
		const echoes: Echo[] = [{ text: token, exact: false }];
		const headers = new Headers({
			Accept: CHMS_MEDIA_TYPE,
			Authorization: `Bearer ${token}`,
		});
		const query = new URLSearchParams();
		const body: Record<string, unknown> = Object.create(null);
		let path = operation.path;
		let rawBody: unknown;
		const formParts: { wire: string; value: unknown; binary: boolean }[] = [];
		for (const { name, location, schema, wire } of pushpaychmsInputFields(id)) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				const segment = String(value);
				if (segment === '.' || segment === '..')
					throw new Error(`Invalid Pushpay ChMS path input: ${name}`);
				path = path.replace(`{${wire}}`, encodeURIComponent(segment));
				const copy = schema['x-corsair-body-copy'];
				if (typeof copy === 'string') body[copy] = value;
			} else if (location === 'query') appendQuery(query, wire, value);
			else if (location === 'header' && value !== null)
				headers.set(wire, String(value));
			else if (location === 'rawBody') rawBody = value;
			else if (location === 'body') {
				body[wire] = value;
				if (operation.request === 'multipart') {
					formParts.push({
						wire,
						value,
						binary:
							schema.format === 'binary' ||
							asRecord(schema.items).format === 'binary',
					});
				}
			}
		}
		let payload: RequestInit['body'];
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(operation.bodyField ? rawBody : body);
		} else if (operation.request === 'multipart')
			payload = await multipart(formParts, echoes);

		const url = new URL(path, origin);
		url.search = query.toString();
		const retrySafe =
			operation.method === 'GET' ||
			(operation.method === 'POST' && /\/search\/[^/]+\/results$/.test(path));
		const init = { method: operation.method, headers, body: payload };
		let response = await send(url, init, retrySafe);
		const refresh = (
			ctx as PushpayChmsContext & { _refreshAuth?: () => Promise<string> }
		)._refreshAuth;
		if (response.status === 401 && refresh && operation.method !== 'GET') {
			await response.body?.cancel().catch(() => undefined);
			const refreshed = apiCredentials(await refresh());
			headers.set('Authorization', `Bearer ${refreshed.token}`);
			echoes.push({ text: refreshed.token, exact: false });
			response = await send(url, init, retrySafe);
		}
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
		const secrets = [
			...new Set(echoes.filter((echo) => !echo.exact).map((echo) => echo.text)),
		];
		const masked = secrets.reduce<unknown>(
			(data, secret) => maskOutput(data, secret),
			raw,
		);
		if (operation.response === 'empty')
			return {
				success: true,
				status: response.status,
				body: masked,
			} as unknown as PushpayChmsOperationOutputs[Id];
		const done = { ok: true, status: response.status };
		const result =
			operation.paginated && masked !== undefined
				? { data: masked, pagination: pageHeaders(response.headers) }
				: (masked ?? done);
		const output = getPushpayChmsOutputSchema(id).safeParse(result);
		if (output.success) return output.data as PushpayChmsOperationOutputs[Id];
		if (operation.method !== 'GET')
			return {
				...done,
				body: masked,
			} as unknown as PushpayChmsOperationOutputs[Id];
		throw new Error(
			`Pushpay ChMS ${id} response did not match its documented schema`,
		);
	};
}
