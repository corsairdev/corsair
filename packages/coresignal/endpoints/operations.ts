import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import { downloadFile, MAX_DOWNLOAD_BYTES, sendCoresignal } from '../client';
import type { CoresignalContext } from '../index';
import { coresignalEndpointMeta } from './catalog';
import {
	coresignalInputFields,
	coresignalOperationFor,
	getCoresignalInputSchema,
	getCoresignalOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CoresignalOperationId,
	CoresignalOperationInputs,
	CoresignalOperationOutputs,
} from './operation-types';

function headerCount(response: Response, name: string): number | null {
	const value = response.headers.get(name);
	return value !== null && /^\d+$/.test(value) ? Number(value) : null;
}

export function createCoresignalOperation<Id extends CoresignalOperationId>(
	id: Id,
): CorsairEndpoint<
	CoresignalContext,
	CoresignalOperationInputs[Id],
	CoresignalOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = coresignalOperationFor(id);
		const validated = getCoresignalInputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			const fields = validated.error.issues.map(
				(issue) => maskedIssuePath(id, issue.path, 'input') || 'request input',
			);
			throw new Error(
				`Invalid input for Coresignal ${id}: ${fields.join(', ')}`,
			);
		}
		const values = validated.data;
		if (id === 'companies.enrich' && !!values.website === !!values.social_url) {
			throw new Error(
				'Provide either website or social_url for Coresignal company enrichment',
			);
		}
		if (
			id === 'subscriptions.update' &&
			![values.add, values.remove].some(
				(list) => Array.isArray(list) && list.length,
			)
		) {
			throw new Error('Provide at least one ID to add or remove');
		}

		const path: Record<string, string> = {};
		const query = new URLSearchParams();
		const json: Record<string, unknown> = {};
		for (const field of coresignalInputFields(id)) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'path') path[field.wire] = String(value);
			if (field.in === 'body') json[field.wire] = value;
			if (field.in === 'query' && value !== null) {
				for (const item of Array.isArray(value) ? value : [value]) {
					query.append(field.wire, String(item));
				}
			}
		}

		const response = await sendCoresignal(ctx.key, {
			method: operation.method,
			route: operation.path,
			path,
			query,
			body: operation.request === 'json' ? json : undefined,
			sentValues: values,
			read: coresignalEndpointMeta[id].riskLevel === 'read',
			singleAttempt: operation.singleAttempt,
		});

		let output: unknown;
		if (operation.response === 'file') {
			output = toFileOutput(await downloadFile(response), 'application/gzip', {
				filename: path.file_name?.split('/').at(-1),
				text: false,
				maxBytes: MAX_DOWNLOAD_BYTES,
			});
		} else if (operation.response === 'empty') {
			output = { success: true };
		} else if (id === 'bulkRequests.listFiles' && response.status === 202) {
			// 202 represents a still-running job and there are no files to download.
			output = { data_request_files: [] };
		} else {
			try {
				output = await response.json();
			} catch {
				throw new Error(`Coresignal ${id} returned invalid JSON`);
			}
			if (operation.path.endsWith('/preview')) {
				output = {
					items: output,
					snapshotToken: response.headers.get('x-snapshot-token'),
					totalResults: headerCount(response, 'x-total-results'),
					creditsRemaining: headerCount(response, 'x-credits-remaining'),
				};
			} else if (
				operation.path.includes('/search/') ||
				operation.path.includes('/semantic_search/')
			) {
				const semantic = operation.path.includes('/semantic_search/');
				const envelope =
					semantic &&
					output &&
					typeof output === 'object' &&
					'results' in output
						? output
						: undefined;
				if (semantic && !Array.isArray(envelope?.results)) {
					throw new Error(
						'Invalid Coresignal semantic search response: expected results array',
					);
				}
				output = {
					items: semantic ? envelope?.results : output,
					...(envelope && 'metadata' in envelope
						? { metadata: envelope.metadata }
						: {}),
					nextCursor: response.headers.get('x-next-page-after'),
					totalResults: headerCount(response, 'x-total-results'),
					totalPages: headerCount(response, 'x-total-pages'),
				};
			}
		}
		if (id === 'subscriptions.list') {
			output = {
				items: output,
				totalSubscriptions: headerCount(response, 'x-total-subscriptions'),
			};
		}
		if (
			id === 'subscriptions.listAttempts' &&
			output &&
			typeof output === 'object' &&
			'data' in output &&
			Array.isArray(output.data)
		) {
			output = {
				...output,
				data: output.data.map((row: unknown) => {
					if (typeof row !== 'object' || row === null || !('url' in row))
						return row;
					const { url: _url, ...safe } = row;
					return safe;
				}),
			};
		}
		if (id.startsWith('headcounts.')) output = { items: output };
		if (
			output &&
			typeof output === 'object' &&
			!Array.isArray(output) &&
			operation.output?.properties &&
			Object.hasOwn(operation.output.properties, 'creditsRemaining')
		) {
			const creditsRemaining = headerCount(response, 'x-credits-remaining');
			const creditsCharged = headerCount(response, 'x-credits-charged');
			output = {
				...output,
				...(creditsRemaining !== null ? { creditsRemaining } : {}),
				...(creditsCharged !== null ? { creditsCharged } : {}),
			};
		}

		const result = getCoresignalOutputSchema(id).safeParse(output);
		if (!result.success) {
			const fields = result.error.issues.map(
				(issue) => maskedIssuePath(id, issue.path, 'output') || 'response body',
			);
			throw new Error(
				`Invalid response for Coresignal ${id}: ${fields.join(', ')}`,
			);
		}
		if (
			id.includes('.startBy') &&
			!(
				typeof output === 'object' &&
				output !== null &&
				'request_id' in output &&
				getCoresignalInputSchema('bulkRequests.listFiles').safeParse({
					data_request_id: output.request_id,
				}).success
			)
		) {
			throw new Error('Coresignal did not return a valid bulk request ID');
		}
		await logEventFromContext(
			ctx,
			'coresignal.operation',
			{ operationId: id },
			'completed',
		);
		return result.data as CoresignalOperationOutputs[Id];
	};
}
