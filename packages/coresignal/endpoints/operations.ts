import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import { downloadFile, sendCoresignal } from '../client';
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

		let body: FormData | Record<string, unknown> | undefined;
		if (operation.request === 'json') body = json;
		if (operation.request === 'multipart') {
			const form = new FormData();
			for (const [name, value] of Object.entries(json)) {
				for (const item of Array.isArray(value) ? value : [value]) {
					form.append(name, String(item));
				}
			}
			body = form;
		}

		const response = await sendCoresignal(ctx.key, {
			method: operation.method,
			route: operation.path,
			path,
			query,
			body,
			sentValues: values,
			read: coresignalEndpointMeta[id].riskLevel === 'read',
		});

		let output: unknown;
		if (operation.response === 'file') {
			output = toFileOutput(await downloadFile(response), 'application/gzip', {
				filename: path.file_name?.split('/').at(-1),
				text: false,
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
				output = {
					items: output,
					nextCursor: response.headers.get('x-next-page-after'),
					totalResults: headerCount(response, 'x-total-results'),
					totalPages: headerCount(response, 'x-total-pages'),
				};
			}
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
				typeof output.request_id === 'string' &&
				output.request_id.length > 0
			)
		) {
			throw new Error('Coresignal did not return a bulk request ID');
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
