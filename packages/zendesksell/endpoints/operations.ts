import type { CorsairEndpoint } from 'corsair/core';
import type { ZendeskSellRequest } from '../client';
import { downloadZendeskSellDocument, makeZendeskSellRequest } from '../client';
import type { ZendeskSellContext } from '../index';
import {
	getZendeskSellInputSchema,
	getZendeskSellOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	zendesksellInputFields,
	zendesksellOperationFor,
} from './openapi-schema';
import type {
	ZendeskSellOperationId,
	ZendeskSellOperationInputs,
	ZendeskSellOperationOutputs,
} from './operation-types';

export type ZendeskSellEmptySuccess = {
	ok: true;
	status: number;
	raw?: unknown;
};

export type ZendeskSellOperationEndpoint<Id extends ZendeskSellOperationId> =
	CorsairEndpoint<
		ZendeskSellContext,
		ZendeskSellOperationInputs[Id],
		ZendeskSellOperationOutputs[Id] | ZendeskSellEmptySuccess
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										zendesksellInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

const SECRET_FIELD =
	/(?:^|_)(?:password|secret|token|api_key|access_key|credential|signature|download_url|recording_url)(?:_|$)/i;
const SIGNED_URL =
	/[?&](?:token|secret|sig|signature|access_key|awsaccesskeyid|x-amz-[^=]+)=/i;

function maskOutput(value: unknown): unknown {
	if (typeof value === 'string')
		return SIGNED_URL.test(value) ? '[REDACTED]' : value;
	if (Array.isArray(value)) return value.map(maskOutput);
	if (value !== null && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([key]) =>
						!SECRET_FIELD.test(
							key.replace(/[A-Z]/g, (letter) => '_' + letter.toLowerCase()),
						),
				)
				.map(([key, child]) => [key, maskOutput(child)]),
		);
	}
	return value;
}

export function createZendeskSellOperation<Id extends ZendeskSellOperationId>(
	id: Id,
): ZendeskSellOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = zendesksellOperationFor(id);
		const parsedInput = getZendeskSellInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for zendesksell ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const valid = parsedInput.data;
		const pathParameters: Record<string, string> = {};
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		for (const field of zendesksellInputFields(id)) {
			const value = valid[field.name];
			if (value === undefined) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = value;
					break;
				case 'body':
					body[field.wire] = value;
					break;
				default:
					throw new Error('Unsupported Zendesk Sell request field location');
			}
		}
		if (
			id === 'visits.list' &&
			query.resource_id !== undefined &&
			query.resource_type === undefined
		) {
			throw new Error('Zendesk Sell visit resource_id requires resource_type');
		}
		if (id.endsWith('.upsert')) {
			const hasFilter = Object.entries(query).some(
				([name, value]) =>
					name !== 'inclusive' &&
					(typeof value === 'object' && value !== null
						? Object.values(value).some(
								(item) => String(item).trim().length > 0,
							)
						: String(value).trim().length > 0),
			);
			if (!hasFilter)
				throw new Error(
					'Zendesk Sell upsert requires at least one matching filter',
				);
		}
		const request: ZendeskSellRequest = {
			method: operation.method as ZendeskSellRequest['method'],
			path: operation.path,
			pathParameters,
			query,
			body: operation.request === 'json' ? body : undefined,
			file: id === 'calls.downloadRecording',
		};
		const response = await makeZendeskSellRequest(ctx, request);
		const result =
			id === 'documents.download'
				? await downloadZendeskSellDocument(response.body)
				: maskOutput(response.body);
		if (result === undefined) {
			if (operation.method === 'GET')
				throw new Error('Zendesk Sell returned no readable response');
			return { ok: true, status: response.status } as const;
		}
		const parsedOutput = getZendeskSellOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			if (operation.method !== 'GET') {
				return {
					ok: true,
					status: response.status,
					raw: result,
				} as const;
			}
			throw new Error(
				'Zendesk Sell ' +
					id +
					' response did not match its documented schema: ' +
					describeIssues(id, parsedOutput.error.issues, 'output', 3),
			);
		}

		return parsedOutput.data as ZendeskSellOperationOutputs[Id];
	};
}
