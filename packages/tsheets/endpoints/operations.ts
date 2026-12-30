import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { TsheetsContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getTsheetsInputSchema,
	getTsheetsOutputSchema,
	tsheetsInputFields,
	tsheetsOperationFor,
} from './openapi-schema';
import type {
	TsheetsOperationId,
	TsheetsOperationInputs,
	TsheetsOperationOutputs,
} from './operation-types';
import { describeIssues, fitReply, hasResults } from './reply';

function scrubItemErrors(value: unknown, echoes: readonly Echo[]): unknown {
	if (Array.isArray(value))
		return value.map((item) => scrubItemErrors(item, echoes));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([key, child]) => [
			key,
			/^_status_(?:message|extra)$/.test(key) && typeof child === 'string'
				? scrubText(child, echoes)
				: scrubItemErrors(child, echoes),
		]),
	);
}

export function createTsheetsOperation<Id extends TsheetsOperationId>(
	id: Id,
): CorsairEndpoint<
	TsheetsContext,
	TsheetsOperationInputs[Id],
	TsheetsOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = tsheetsOperationFor(id);
		const parsed = getTsheetsInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid QuickBooks Time input for ${id}: ${message}`);
		}

		const { base, token, headers, credentials } = apiCredentials(ctx.key);
		const echoes: Echo[] = [token, ...credentials].map((text) => ({
			text,
			exact: false,
			secret: true,
		}));
		const fields = tsheetsInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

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
				} else if (value !== null) {
					query.append(
						wire,
						id === 'deletedTimesheets.list' &&
							wire === 'order_results_reverse' &&
							typeof value === 'boolean'
							? value
								? '1'
								: '0'
							: String(value),
					);
				}
			} else body[wire] = value;
		}
		if (operation.request === 'json' && Object.keys(body).length === 0) {
			throw new Error(
				`Invalid QuickBooks Time input for ${id}: provide at least one request body field`,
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
					...(operation.request === 'json' && {
						'Content-Type': 'application/json',
					}),
				},
				body: operation.request === 'json' ? JSON.stringify(body) : undefined,
			},
			operation.method === 'GET' && !operation.singleAttempt,
		);

		const invalidWrite = () =>
			new Error(
				`QuickBooks Time ${id} returned HTTP ${response.status} with a missing or invalid response. Check the outcome before retrying.`,
			);
		const raw = await readBody(response).catch((error: unknown) => {
			if (!response.ok) return undefined;
			if (operation.method === 'GET') throw error;
			throw invalidWrite();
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
			typeof raw === 'string'
				? scrubText(raw, echoes)
				: maskOutput(
						raw,
						false,
						id.split('.').at(-1)?.startsWith('list') ?? false,
					);
		const done = { ok: true as const, status: response.status };
		const result = scrubItemErrors(masked, echoes);
		if (result === undefined) {
			if (response.status === 204 || operation.emptyOk)
				return done as TsheetsOperationOutputs[Id];
			if (operation.method !== 'GET') throw invalidWrite();
			throw new Error(`QuickBooks Time ${id} returned an empty response`);
		}
		const fitted = fitReply(result, operation.output ?? {});
		const output = getTsheetsOutputSchema(id).safeParse(fitted);
		if (output.success) return output.data as TsheetsOperationOutputs[Id];
		// QuickBooks Time answered in a shape its documentation doesn't have. Refusing the answer would block a read,
		// and would report a change that went through as one that may not have.
		if (hasResults(fitted)) return fitted as TsheetsOperationOutputs[Id];
		if (operation.method !== 'GET') throw invalidWrite();
		throw new Error(
			`QuickBooks Time ${id} answered HTTP ${response.status} with something other than results (${describeIssues(output.error)})`,
		);
	};
}
