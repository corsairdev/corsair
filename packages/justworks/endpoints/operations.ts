import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { JustworksContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getJustworksInputSchema,
	getJustworksOutputSchema,
	justworksInputFields,
	justworksOperationFor,
} from './openapi-schema';
import type {
	JustworksOperationId,
	JustworksOperationInputs,
	JustworksOperationOutputs,
} from './operation-types';

const OPTIONAL_BODY = new Set<JustworksOperationId>([
	'timeOffRequests.approve',
	'timeOffRequests.decline',
	'webhooks.simulate',
]);

export function createJustworksOperation<Id extends JustworksOperationId>(
	id: Id,
): CorsairEndpoint<
	JustworksContext,
	JustworksOperationInputs[Id],
	JustworksOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = justworksOperationFor(id);
		const parsed = getJustworksInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Justworks input for ${id}: ${message}`);
		}

		const { base, token, headers, credentials } = apiCredentials(
			ctx.key,
			id,
			ctx.options?.environment,
			ctx.options?.authType,
		);
		const echoes: Echo[] = [token, ...credentials].map((text) => ({
			text,
			exact: false,
		}));
		const fields = justworksInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();
		let rawBody: unknown;

		for (const { name, location, schema, bodyCopy, join, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
				if (typeof bodyCopy === 'string') body[bodyCopy] = value;
			} else if (location === 'query') {
				if (Array.isArray(value)) {
					if (typeof join === 'string') query.append(wire, value.join(join));
					else for (const entry of value) query.append(wire, String(entry));
				} else if (value !== null) query.append(wire, String(value));
			} else if (location === 'rawBody') rawBody = value;
			else body[wire] = value;
		}
		const hasBody =
			id === 'timeOffBalances.createReport' ||
			rawBody !== undefined ||
			Object.keys(body).length > 0;
		if (operation.request === 'json' && !hasBody && !OPTIONAL_BODY.has(id)) {
			throw new Error(
				`Invalid Justworks input for ${id}: provide at least one request body field`,
			);
		}
		const url = new URL(path, base);
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/json',
					...headers,
					...(operation.request === 'json' &&
						hasBody && {
							'Content-Type': 'application/json',
						}),
				},
				body:
					operation.request === 'json' && hasBody
						? JSON.stringify(operation.bodyField ? rawBody : body)
						: undefined,
			},
			operation.method === 'GET' && !operation.singleAttempt,
		);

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

		const masked =
			typeof raw === 'string'
				? scrubText(raw, echoes)
				: maskOutput(
						raw,
						false,
						id.split('.').at(-1)?.startsWith('list') ?? false,
					);
		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) return done as JustworksOperationOutputs[Id];
		const output = getJustworksOutputSchema(id).safeParse(result);
		if (output.success) return output.data as JustworksOperationOutputs[Id];
		if (operation.method !== 'GET' && !id.startsWith('deductions.'))
			return { ...done, body: masked } as JustworksOperationOutputs[Id];
		if (operation.method !== 'GET')
			throw new Error(
				`Justworks ${id} returned HTTP ${response.status} with an invalid response. Reconcile the deduction before retrying.`,
			);
		throw new Error(
			`Justworks ${id} response did not match its documented schema`,
		);
	};
}
