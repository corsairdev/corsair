import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { ModMedContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getModMedInputSchema,
	getModMedOutputSchema,
	modmedInputFields,
	modmedOperationFor,
} from './openapi-schema';
import type {
	ModMedOperationId,
	ModMedOperationInputs,
	ModMedOperationOutputs,
} from './operation-types';

export function createModMedOperation<Id extends ModMedOperationId>(
	id: Id,
): CorsairEndpoint<
	ModMedContext,
	ModMedOperationInputs[Id],
	ModMedOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = modmedOperationFor(id);
		const parsed = getModMedInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const details = parsed.error.issues
				.slice(0, 5)
				.map((issue) => `${issue.path.join('.') || 'input'}: ${issue.message}`);
			throw new Error(`Invalid ModMed input for ${id}: ${details.join('. ')}`);
		}

		const { base, apiKey, token } = apiCredentials(ctx.key);
		const headers: Record<string, string> = {
			Accept: 'application/fhir+json',
			Authorization: `Bearer ${token}`,
			'x-api-key': apiKey,
		};
		const echoes: Echo[] = [
			{ text: token, exact: false },
			{ text: apiKey, exact: false },
		];
		const query = new URLSearchParams();
		let path = operation.path;
		let resource: unknown;
		for (const { name, location, schema, wire } of modmedInputFields(id)) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'rawBody') resource = value;
			else if (location === 'path')
				path = path.replace(`{${wire}}`, encodeURIComponent(String(value)));
			else if (location === 'query') query.append(wire, String(value));
			else if (location === 'header') headers[wire] = String(value);
		}
		if (operation.method === 'PUT') {
			const body = asRecord(resource);
			if (body.id !== undefined && body.id !== parsed.data.id)
				throw new Error('FHIR resource.id must match the path id');
			resource = { ...body, id: parsed.data.id };
		}
		const url = new URL(`${base}${path}`);
		url.search = query.toString();
		if (operation.request === 'json')
			headers['Content-Type'] = 'application/fhir+json';
		const response = await send(
			url,
			{
				method: operation.method,
				headers,
				body:
					operation.request === 'json' ? JSON.stringify(resource) : undefined,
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
			typeof raw === 'string'
				? scrubText(raw, echoes)
				: maskOutput(maskOutput(raw, token), apiKey);
		const done = { ok: true, status: response.status };
		if (masked === undefined) return done as ModMedOperationOutputs[Id];
		const parsedOutput = getModMedOutputSchema(id).safeParse(masked);
		if (parsedOutput.success)
			return parsedOutput.data as ModMedOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as ModMedOperationOutputs[Id];
		throw new Error(
			`ModMed ${id} response did not match its documented schema`,
		);
	};
}
