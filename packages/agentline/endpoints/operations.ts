import type { CorsairEndpoint } from 'corsair/core';
import {
	API_ORIGIN,
	providerError,
	readBody,
	send,
	storedKey,
} from '../client';
import type { AgentlineContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import { agentlineWebhookAccountId } from '../webhooks';
import { getAgentWebhookConfig } from '../webhooks/config';
import {
	agentlineInputFields,
	agentlineOperationFor,
	getAgentlineInputSchema,
	getAgentlineOutputSchema,
} from './openapi-schema';
import type {
	AgentlineOperationId,
	AgentlineOperationInputs,
	AgentlineOperationOutputs,
} from './operation-types';

export function createAgentlineOperation<Id extends AgentlineOperationId>(
	id: Id,
): CorsairEndpoint<
	AgentlineContext,
	AgentlineOperationInputs[Id],
	AgentlineOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = agentlineOperationFor(id);
		const parsed = getAgentlineInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid AgentLine input for ${id}: ${message}`);
		}

		const base = API_ORIGIN;
		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = agentlineInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined || (location === 'query' && value === null))
				continue;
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
		if (id === 'webhooks.set') {
			const agentId = String(body.agent_id);
			const signing = await getAgentWebhookConfig(ctx, agentId);
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
			const account =
				(await storedKey(() => ctx.keys?.get_webhook_account_id())) ??
				local?.webhookAccountId;
			const target = new URL(String(body.url));
			if (
				!account ||
				!agentlineWebhookAccountId.safeParse(account).success ||
				target.protocol !== 'https:' ||
				target.searchParams.get('account') !== account ||
				target.searchParams.getAll('account').length !== 1
			)
				throw new Error(
					'Use an HTTPS callback with this connection’s account routing id',
				);

			if (!signing)
				throw new Error(
					'Save an AgentLine signing secret for this agent before setting its webhook',
				);
			body.secret = signing.secret;
			body.signature_header = signing.signatureHeader ?? 'X-Webhook-Signature';
			echoes.push({ text: signing.secret, exact: false });
		}
		const headers = new Headers({ Accept: 'application/json' });
		try {
			headers.set('Authorization', `Bearer ${token}`);
		} catch {
			throw new Error('Invalid AgentLine API key format');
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
			response.ok && operation.method === 'GET' && id !== 'events.poll'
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

		const masked =
			typeof raw === 'string' ? scrubText(raw, echoes) : maskOutput(raw);
		const read = operation.method === 'GET' && id !== 'events.poll';

		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) {
			if (read)
				throw new Error(`AgentLine ${id} returned an empty response body`);
			return (
				unreadable ? { ...done, body: { responseReadFailed: true } } : done
			) as AgentlineOperationOutputs[Id];
		}
		const output = getAgentlineOutputSchema(id).safeParse(result);
		if (output.success) return output.data as AgentlineOperationOutputs[Id];
		if (!read)
			return { ...done, body: masked } as AgentlineOperationOutputs[Id];
		throw new Error(
			`AgentLine ${id} response did not match its documented schema`,
		);
	};
}
