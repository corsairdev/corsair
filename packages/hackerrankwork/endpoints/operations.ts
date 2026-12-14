import type { CorsairEndpoint } from 'corsair/core';
import { providerError, readBody, send } from '../client';
import type { HackerRankWorkContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getHackerRankWorkInputSchema,
	getHackerRankWorkOutputSchema,
	hackerrankworkInputFields,
	hackerrankworkOperationFor,
} from './openapi-schema';
import type {
	HackerRankWorkOperationId,
	HackerRankWorkOperationInputs,
	HackerRankWorkOperationOutputs,
} from './operation-types';

export function createHackerRankWorkOperation<
	Id extends HackerRankWorkOperationId,
>(
	id: Id,
): CorsairEndpoint<
	HackerRankWorkContext,
	HackerRankWorkOperationInputs[Id],
	HackerRankWorkOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = hackerrankworkOperationFor(id);
		const parsed = getHackerRankWorkInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid HackerRank Work input for ${id}: ${message}`);
		}

		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = hackerrankworkInputFields(id);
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
				query.append(wire, String(value));
			} else body[wire] = value;
		}
		if (
			id === 'interviews.list' &&
			query.has('order_by') &&
			!query.has('order_dir')
		) {
			throw new Error('orderDir is required when orderBy is set');
		}
		if (query.has('source_id') && !query.has('source_type')) {
			throw new Error('sourceType is required when sourceId is set');
		}
		if (
			typeof body.qid === 'number' &&
			String(body.qid) !== String(parsed.data.questionId)
		) {
			throw new Error('qid must match questionId');
		}
		if (Object.keys(body).length === 0 && operation.request === 'json') {
			throw new Error(`Provide at least one documented field for ${id}`);
		}
		if (body.test_result_url && !body.webhook_authentication) {
			throw new Error(
				'webhook_authentication is required when test_result_url is set',
			);
		}
		const url = new URL(`/x/api/v3${path}`, 'https://www.hackerrank.com');
		url.search = query.toString();
		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/vnd.api+json',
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
		if (masked === undefined) return done as HackerRankWorkOperationOutputs[Id];
		const output = getHackerRankWorkOutputSchema(id).safeParse(masked);
		if (output.success)
			return output.data as HackerRankWorkOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as HackerRankWorkOperationOutputs[Id];
		throw new Error(
			`HackerRank Work ${id} response did not match its documented schema`,
		);
	};
}
