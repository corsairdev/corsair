import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import { downloadFile, MAX_DOWNLOAD_BYTES, sendCoresignal } from '../client';
import type { CoresignalContext } from '../index';
import { coresignalEndpointMeta } from './catalog';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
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

type InputIssue = {
	code: string;
	path: readonly PropertyKey[];
	message: string;
	keys?: readonly string[];
	errors?: readonly (readonly InputIssue[])[];
};

function mostSpecificIssues(issues: readonly InputIssue[]): InputIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union' || !issue.errors?.length) return [issue];
		const ranked = issue.errors.map(mostSpecificIssues).sort((a, b) => {
			const mismatches = (branch: readonly InputIssue[]) =>
				branch.filter(
					(child) =>
						child.code === 'invalid_value' &&
						child.path.length === 1 &&
						['type', 'kind', 'mode', 'identifier', 'inputType'].includes(
							String(child.path[0]),
						),
				).length;
			const tagDifference = mismatches(a) - mismatches(b);
			const missing = (branch: readonly InputIssue[]) =>
				branch.filter((child) => child.message.includes('received undefined'))
					.length;
			return tagDifference || a.length - b.length || missing(a) - missing(b);
		});
		return (ranked[0] ?? [issue]).map((child) => ({
			...child,
			path: [...issue.path, ...child.path],
		}));
	});
}

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	const schema = coresignalOperationFor(id).input;
	return mostSpecificIssues(issues)
		.slice(0, 3)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, 'input') || 'input';
			const unknown = issue.keys?.length ?? 0;
			if (issue.code === 'unrecognized_keys') {
				const accepted = inputFieldsAt(schema, issue.path);
				const fields = accepted.length
					? '; ' +
						(issue.path.length ? `${where} takes ` : 'this operation takes ') +
						accepted.join(', ')
					: '';
				return `${where}: ${unknown} unknown field${unknown === 1 ? '' : 's'}${fields}`;
			}
			const message =
				issue.message.length > 400
					? `${issue.message.slice(0, 400)}… (see the input schema for details)`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

function stripSubscriptionDestination(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(stripSubscriptionDestination);
	if (typeof value !== 'object' || value === null) return value;
	const {
		webhook_url: _webhookUrl,
		url: _url,
		...safe
	} = value as Record<string, unknown>;
	return safe;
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
			throw new Error(
				`Invalid Coresignal input for ${id}: ${describeInputIssues(id, validated.error.issues)}`,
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
			// A continuation uses the existing snapshot instead of requesting a new one.
			if (
				field.name === 'snapshot' &&
				values.snapshot_token &&
				!('snapshot' in (input ?? {}))
			)
				continue;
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
			sentValues: errorEchoInput(input, operation.input),
			retryOnServerError: operation.retryOnServerError ?? false,
			singleAttempt: operation.singleAttempt,
		});

		// A write Coresignal answered with a 2xx has landed (a bulk start has
		// already deducted credits, and nothing dedupes a resend): an answer of
		// another shape comes back as `{ status, raw }`, after the same masks a
		// normal answer gets, instead of an error that invites a second, billed
		// send (Y90/Y110). Reads still refuse it.
		// Searches and previews are reads: their malformed answer still throws.
		// Read at call time: catalog.ts imports this module.
		const landed = coresignalEndpointMeta[id].riskLevel !== 'read';
		// Cast through `unknown`: the landed shape is outside the documented outputs.
		const asLanded = (raw: unknown) =>
			({
				status: response.status,
				// Subscription text that isn't JSON can hide the destination behind
				// escaped slashes (`https:\/\/…`), so none of it comes back.
				raw: id.startsWith('subscriptions.')
					? typeof raw === 'string'
						? '[REDACTED]'
						: stripSubscriptionDestination(raw)
					: raw,
			}) as unknown as CoresignalOperationOutputs[Id];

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
			const text = await response.text();
			try {
				output = JSON.parse(text);
			} catch {
				if (landed) return asLanded(text.slice(0, 2000));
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
					if (landed) return asLanded(output);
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
				items: stripSubscriptionDestination(output),
				totalSubscriptions: headerCount(response, 'x-total-subscriptions'),
			};
		} else if (id === 'subscriptions.listAttempts') {
			if (output && typeof output === 'object' && 'data' in output)
				output = { ...output, data: stripSubscriptionDestination(output.data) };
		} else if (id.startsWith('subscriptions.')) {
			output = stripSubscriptionDestination(output);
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
			if (landed) return asLanded(output);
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
			if (landed) return asLanded(output);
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
