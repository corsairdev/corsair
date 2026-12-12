import type { CorsairEndpoint } from 'corsair/core';
import {
	API_ORIGIN,
	providerError,
	readBody,
	send,
	storedKey,
} from '../client';
import type { PiapiContext } from '../index';
import type { Echo } from '../privacy';
import {
	asRecord,
	collectEcho,
	maskOutput,
	maskTaskResult,
	scrubText,
} from '../privacy';
import { piapiWebhookAccountId } from '../webhooks';
import {
	getPiapiInputSchema,
	getPiapiOutputSchema,
	piapiInputFields,
	piapiOperationFor,
} from './openapi-schema';
import type {
	PiapiOperationId,
	PiapiOperationInputs,
	PiapiOperationOutputs,
} from './operation-types';

export function createPiapiOperation<Id extends PiapiOperationId>(
	id: Id,
): CorsairEndpoint<
	PiapiContext,
	PiapiOperationInputs[Id],
	PiapiOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = piapiOperationFor(id);
		const parsed = getPiapiInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid PiAPI input for ${id}: ${message}`);
		}

		const base = API_ORIGIN;
		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = piapiInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);

		for (const { name, location, schema, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined || name === 'notify') continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				const segment = String(value);
				if (segment === '.' || segment === '..')
					throw new Error('Invalid path parameter');
				path = path.replace(`{${wire}}`, encodeURIComponent(segment));
			} else if (location === 'body') body[wire] = value;
			else
				throw new Error(`Unsupported PiAPI input location for ${id}.${name}`);
		}
		const url = new URL(path, base);

		if (id === 'tasks.create' && parsed.data.notify === true) {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
			const origin =
				(await storedKey(() => ctx.keys?.get_webhook_endpoint())) ??
				local?.webhookEndpoint;
			const account =
				(await storedKey(() => ctx.keys?.get_webhook_account_id())) ??
				local?.webhookAccountId;
			const secret =
				(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
				local?.webhookSecret;
			const endpoint =
				origin && URL.canParse(origin) ? new URL(origin) : undefined;
			if (
				!endpoint ||
				endpoint.protocol !== 'https:' ||
				!account ||
				!piapiWebhookAccountId.safeParse(account).success ||
				!secret
			)
				throw new Error(
					'Configure a PiAPI HTTPS webhook endpoint, a routing id of letters, numbers, hyphens or underscores, and a secret before requesting notifications',
				);
			endpoint.searchParams.set('account', account);
			body.config = {
				...asRecord(body.config),
				webhook_config: { endpoint: endpoint.toString(), secret },
			};
			echoes.push({ text: secret, exact: false });
		}
		const headers = new Headers({ Accept: 'application/json' });
		try {
			headers.set('X-API-Key', `${token}`);
		} catch {
			throw new Error('Invalid PiAPI API key format');
		}
		let payload: string | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(body);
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

		const code = asRecord(raw).code;
		if (typeof code === 'number' && code >= 400 && code <= 599) {
			const rejected = new Response(null, {
				status: code,
				headers: response.headers,
			});
			throw providerError(
				operation.method,
				operation.path,
				rejected,
				raw,
				echoes,
			);
		}
		const masked =
			typeof raw === 'string'
				? scrubText(raw, echoes)
				: id === 'tasks.get'
					? maskTaskResult(raw)
					: maskOutput(raw);

		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) {
			if (operation.method === 'GET')
				throw new Error(`PiAPI ${id} returned an empty response body`);
			return (
				unreadable ? { ...done, body: { responseReadFailed: true } } : done
			) as PiapiOperationOutputs[Id];
		}
		const output = getPiapiOutputSchema(id).safeParse(result);
		if (output.success) return output.data as PiapiOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as PiapiOperationOutputs[Id];
		throw new Error(`PiAPI ${id} response did not match its documented schema`);
	};
}
