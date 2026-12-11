import type { CorsairEndpoint } from 'corsair/core';
import { providerError, readBody, send, ZENEFITS_API_BASE } from '../client';
import type { ZenefitsContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getZenefitsInputSchema,
	getZenefitsOutputSchema,
	zenefitsInputFields,
	zenefitsOperationFor,
} from './openapi-schema';
import type {
	ZenefitsOperationId,
	ZenefitsOperationInputs,
	ZenefitsOperationOutputs,
} from './operation-types';

export function createZenefitsOperation<Id extends ZenefitsOperationId>(
	id: Id,
): CorsairEndpoint<
	ZenefitsContext,
	ZenefitsOperationInputs[Id],
	ZenefitsOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = zenefitsOperationFor(id);
		const parsed = getZenefitsInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Zenefits input for ${id}: ${message}`);
		}

		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = zenefitsInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();
		let customFields: unknown;

		for (const { name, location, schema, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
			} else if (location === 'query') {
				if (
					wire === 'includes' &&
					/bank|token|password|social.security|custom.field.value|reserved.field/i.test(
						String(value),
					)
				) {
					throw new Error(
						'TriNet inline expansion cannot request restricted fields',
					);
				}
				query.append(wire, String(value));
			} else if (location === 'rawBody') customFields = value;
			else body[wire] = value;
		}
		const url = new URL(path, ZENEFITS_API_BASE);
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
				body:
					operation.request === 'json'
						? JSON.stringify(customFields ?? body)
						: undefined,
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
		if (result === undefined) return done as ZenefitsOperationOutputs[Id];
		const output = getZenefitsOutputSchema(id).safeParse(result);
		if (output.success) return output.data as ZenefitsOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as ZenefitsOperationOutputs[Id];
		throw new Error(
			`Zenefits ${id} response did not match its documented schema`,
		);
	};
}
