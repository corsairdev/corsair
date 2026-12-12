import type { CorsairEndpoint } from 'corsair/core';
import { endpointUrl, providerError, readBody, send } from '../client';
import type { JibbleContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getJibbleInputSchema,
	getJibbleOutputSchema,
	jibbleInputFields,
	jibbleOperationFor,
} from './openapi-schema';
import type {
	JibbleOperationId,
	JibbleOperationInputs,
	JibbleOperationOutputs,
} from './operation-types';

export function createJibbleOperation<Id extends JibbleOperationId>(
	id: Id,
): CorsairEndpoint<
	JibbleContext,
	JibbleOperationInputs[Id],
	JibbleOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = jibbleOperationFor(id);
		const parsed = getJibbleInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Jibble input for ${id}: ${message}`);
		}

		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = jibbleInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, wire, bodyCopy } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
				if (typeof bodyCopy === 'string') body[bodyCopy] = value;
			} else if (location === 'query') {
				if (
					typeof value === 'string' &&
					wire.startsWith('$') &&
					/coordinates|locationPhoto|masterPinCode|authToken|accessToken|refreshToken|secret|password|screenshot|biometric|faceprint|\bembeddings?\b/i.test(
						value,
					)
				) {
					throw new Error('Jibble query references a restricted field');
				}
				if (Array.isArray(value)) {
					for (const item of value) query.append(wire, String(item));
				} else query.append(wire, String(value));
			} else body[wire] = value;
		}
		if (id === 'timeEntries.clockIn') body.type = 'In';
		if (id === 'timeEntries.clockOut') body.type = 'Out';
		if (operation.request === 'json' && Object.keys(body).length === 0)
			throw new Error(
				`Invalid Jibble input for ${id}: provide a request field`,
			);
		const url = endpointUrl(path);
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${token}`,
					...(operation.request === 'json' && {
						'Content-Type': 'application/json',
					}),
				},
				body: operation.request === 'json' ? JSON.stringify(body) : undefined,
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
		const done = { ok: true as const, status: response.status };
		const result = masked;
		if (result === undefined) return done as JibbleOperationOutputs[Id];
		const output = getJibbleOutputSchema(id).safeParse(result);
		if (output.success) return output.data as JibbleOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as JibbleOperationOutputs[Id];
		throw new Error(
			`Jibble ${id} response did not match its documented schema`,
		);
	};
}
