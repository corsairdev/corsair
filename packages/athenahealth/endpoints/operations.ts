import type { CorsairEndpoint } from 'corsair/core';
import {
	apiCredentials,
	providerError,
	readBody,
	send,
	storedKey,
} from '../client';
import type { AthenahealthContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	athenahealthInputFields,
	athenahealthOperationFor,
	getAthenahealthInputSchema,
	getAthenahealthOutputSchema,
} from './openapi-schema';
import type {
	AthenahealthOperationId,
	AthenahealthOperationInputs,
	AthenahealthOperationOutputs,
} from './operation-types';

function formValue(value: unknown): string {
	if (Array.isArray(value)) return value.map(formValue).join(',');
	if (value !== null && typeof value === 'object') return JSON.stringify(value);
	return value === null ? '' : String(value);
}

export function createAthenahealthOperation<Id extends AthenahealthOperationId>(
	id: Id,
): CorsairEndpoint<
	AthenahealthContext,
	AthenahealthOperationInputs[Id],
	AthenahealthOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = athenahealthOperationFor(id);
		const parsed = getAthenahealthInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Athenahealth input for ${id}: ${message}`);
		}

		const { base, practice, token } = apiCredentials(ctx.key);
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = athenahealthInputFields(id);
		let path = operation.path.replace('{practiceid}', String(practice));
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
				if (id === 'subscriptions.update' && wire === 'id') body.id = value;
			} else if (location === 'query') {
				query.append(wire, formValue(value));
			} else body[wire] = value;
		}

		const fhir = path.startsWith('/fhir/');
		const subscriptionWrite =
			id === 'subscriptions.create' || id === 'subscriptions.update';
		const headers: Record<string, string> = {
			Accept: fhir ? 'application/fhir+json' : 'application/json',
			Authorization: `Bearer ${token}`,
		};
		let payload: string | undefined;
		if (operation.request === 'form') {
			headers['Content-Type'] = 'application/x-www-form-urlencoded';
			payload = new URLSearchParams(
				Object.entries(body).map(([key, value]): [string, string] => [
					key,
					formValue(value),
				]),
			).toString();
		} else if (operation.request === 'json') {
			headers['Content-Type'] = fhir
				? 'application/fhir+json'
				: 'application/json';
			payload = JSON.stringify(body);
		}
		if (subscriptionWrite) {
			const secret = (
				(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
				((ctx.tenantId ?? 'default') === 'default'
					? ctx.options.webhookSecret
					: undefined)
			)?.trim();
			if (!secret)
				throw new Error(
					'Set a webhook signing secret on this athenahealth connection',
				);
			const channel = asRecord(body.channel);
			const endpoint = new URL(String(channel.endpoint));
			if (endpoint.protocol !== 'https:')
				throw new Error('The subscription callback must use HTTPS');
			headers['X-Hub-Secret'] = secret;
			echoes.push({ text: secret, exact: false });
			for (const header of Array.isArray(channel.header)
				? channel.header
				: []) {
				if (typeof header !== 'string') continue;
				const value = header.slice(header.indexOf(':') + 1).trim();
				if (value) echoes.push({ text: value, exact: false });
			}
		}
		const url = new URL(path, base);
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers,
				body: payload,
			},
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

		const masked =
			typeof raw === 'string' ? scrubText(raw, echoes) : maskOutput(raw, token);
		const protectedOutput = subscriptionWrite
			? maskOutput(masked, headers['X-Hub-Secret'] ?? '')
			: masked;
		const done = { ok: true as const, status: response.status };
		if (protectedOutput === undefined)
			return done as AthenahealthOperationOutputs[Id];
		const output = getAthenahealthOutputSchema(id).safeParse(protectedOutput);
		if (output.success) return output.data as AthenahealthOperationOutputs[Id];
		if (operation.method !== 'GET')
			return {
				...done,
				body: protectedOutput,
			} as AthenahealthOperationOutputs[Id];
		throw new Error(
			`Athenahealth ${id} response did not match its documented schema`,
		);
	};
}
