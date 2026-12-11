import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { CertnContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	certnInputFields,
	certnOperationFor,
	getCertnInputSchema,
	getCertnOutputSchema,
} from './openapi-schema';
import type {
	CertnOperationId,
	CertnOperationInputs,
	CertnOperationOutputs,
} from './operation-types';

const commaSeparated = new Set([
	'billing_profile__id__in',
	'issue_date__range',
	'status',
]);

export function createCertnOperation<Id extends CertnOperationId>(
	id: Id,
): CorsairEndpoint<
	CertnContext,
	CertnOperationInputs[Id],
	CertnOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = certnOperationFor(id);
		const parsed = getCertnInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid Certn input for ${id}: ${message}`);
		}

		const { base, token } = apiCredentials(ctx.key);
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = certnInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
			} else if (location === 'query') {
				if (
					Array.isArray(value) &&
					(id !== 'invoices.list' || !commaSeparated.has(wire))
				) {
					for (const item of value) query.append(wire, String(item));
				} else {
					query.append(wire, String(value));
				}
			} else body[wire] = value;
		}
		if (id === 'users.update' && Object.keys(body).length === 0) {
			throw new Error('Provide at least one documented user field to update');
		}
		if (id === 'cases.order' && body.send_invite_email === false) {
			if (body.return_invite_link === true) {
				throw new Error(
					'Certn invitation orders require send_invite_email because the connector omits invitation URLs',
				);
			}
			const claims = asRecord(body.input_claims);
			if (
				claims.is_general_authorization_accepted !== true ||
				claims.are_consents_and_disclosures_accepted !== true
			) {
				throw new Error(
					'Quickscreen requires the applicant’s general authorization and accepted consents and disclosures',
				);
			}
		}
		const url = new URL(path, base);
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/json',
					Authorization: `Api-Key ${token}`,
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
		if (masked === undefined) return done as CertnOperationOutputs[Id];
		const output = getCertnOutputSchema(id).safeParse(masked);
		if (output.success) return output.data as CertnOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as CertnOperationOutputs[Id];
		throw new Error(`Certn ${id} response did not match its documented schema`);
	};
}
