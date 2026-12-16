import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { LandedAnswer, sendSixtyfour } from '../client';
import { asErrorRecord } from '../error-detail';
import type { SixtyfourContext } from '../index';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
import {
	getSixtyfourInputSchema,
	getSixtyfourOutputSchema,
	maskedIssuePath,
	sixtyfourInputFields,
	sixtyfourOperationFor,
} from './openapi-schema';
import type {
	SixtyfourOperationId,
	SixtyfourOperationInputs,
	SixtyfourOperationOutputs,
} from './operation-types';

type InputIssue = {
	code: string;
	path: readonly PropertyKey[];
	message: string;
	expected?: string;
	keys?: readonly string[];
	errors?: readonly (readonly InputIssue[])[];
};

function mostSpecificIssues(issues: readonly InputIssue[]): InputIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union' || !issue.errors?.length) return [issue];
		const compare = (a: readonly InputIssue[], b: readonly InputIssue[]) => {
			const mismatches = (branch: readonly InputIssue[]) =>
				branch.filter(
					(child) =>
						child.code === 'invalid_value' &&
						child.path.length === 1 &&
						['type', 'kind', 'mode', 'identifier', 'inputType'].includes(
							String(child.path[0]),
						),
				).length;
			const missing = (branch: readonly InputIssue[]) =>
				branch.filter((child) => child.message.includes('received undefined'))
					.length;
			return (
				mismatches(a) - mismatches(b) ||
				a.length - b.length ||
				missing(a) - missing(b)
			);
		};
		const ranked = issue.errors.map(mostSpecificIssues).sort(compare);
		const preferred = ranked[0] ?? [issue];
		const first = preferred[0];
		if (
			preferred.length === 1 &&
			first?.code === 'invalid_type' &&
			first.expected
		) {
			const alternatives = new Set([first.expected]);
			for (const branch of ranked.slice(1)) {
				const alternative = branch[0];
				if (compare(preferred, branch) !== 0) break;
				if (
					branch.length === 1 &&
					alternative?.code === 'invalid_type' &&
					alternative.expected &&
					alternative.path.length === first.path.length &&
					alternative.path.every((part, index) => part === first.path[index])
				)
					alternatives.add(alternative.expected);
			}
			if (alternatives.size > 1)
				return [
					{
						...first,
						path: [...issue.path, ...first.path],
						message: `Invalid input: expected ${[...alternatives].join(' or ')}`,
					},
				];
		}
		return preferred.map((child) => ({
			...child,
			path: [...issue.path, ...child.path],
		}));
	});
}

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	const schema = sixtyfourOperationFor(id).input;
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

export function createSixtyfourOperation<Id extends SixtyfourOperationId>(
	id: Id,
): CorsairEndpoint<
	SixtyfourContext,
	SixtyfourOperationInputs[Id],
	SixtyfourOperationOutputs[Id]
> {
	return async (ctx, args) => {
		const operation = sixtyfourOperationFor(id);
		const parsed = getSixtyfourInputSchema(id).safeParse(args ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid Sixtyfour input for ${id}: ${describeInputIssues(id, parsed.error.issues)}`,
			);
		}
		const values = parsed.data;
		const sent = asErrorRecord(args);
		const search = id === 'search.people' || id === 'search.companies';
		const continuation = search && values.cursor != null;
		if (
			continuation &&
			Object.entries(sent).some(
				([key, value]) => key !== 'cursor' && value !== undefined,
			)
		)
			throw new Error('Continue a Sixtyfour search using cursor by itself.');
		const atlasMonitor =
			id === 'monitors.createMonitor' &&
			(values.atlas != null || typeof values.atlas_preparation_id === 'string');
		const existingInvestigation =
			atlasMonitor &&
			(typeof asErrorRecord(values.atlas).investigation_id === 'string' ||
				typeof values.atlas_preparation_id === 'string');
		if (existingInvestigation && sent.first_check === undefined)
			values.first_check = 'next_tick';
		let path = operation.path;
		const query = new URLSearchParams();
		const header = new Headers();
		const json: Record<string, unknown> = {};
		for (const field of sixtyfourInputFields(id)) {
			if (continuation && field.name !== 'cursor') continue;
			if (
				atlasMonitor &&
				['type', 'subject_type', 'tier'].includes(field.name) &&
				sent[field.name] === undefined
			)
				continue;
			if (
				search &&
				values.page_size != null &&
				field.name === 'max_results' &&
				sent.max_results === undefined
			)
				continue;
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'header') {
				if (value === null) continue;
				if (
					typeof value !== 'string' ||
					!value.trim() ||
					value !== value.trim() ||
					!/^[\x20-\x7e]+$/.test(value)
				)
					throw new Error('Invalid Sixtyfour idempotency key');
				header.set(field.wire, value);
			}
			if (field.in === 'path') {
				if (value === '.' || value === '..')
					throw new Error('Invalid Sixtyfour path identifier');
				path = path.replace(
					`{${field.wire}}`,
					encodeURIComponent(String(value)),
				);
			}
			if (field.in === 'query' && value !== null) {
				for (const item of Array.isArray(value) ? value : [value])
					query.append(field.wire, String(item));
			}
			if (field.in === 'body') json[field.wire] = value;
		}
		if (
			(id === 'search.people' || id === 'search.companies') &&
			json.max_results === null &&
			json.page_size == null
		) {
			json.max_results = 10;
		}
		let body: Record<string, unknown> | FormData | undefined;
		if (operation.request === 'multipart') {
			const file = await resolveFileInput(values.file as FileInput, {
				maxBytes: 16 * 1024 * 1024,
				fallbackName: 'upload.csv',
			});
			const multipart = new FormData();
			multipart.append('file', file.file, file.filename);
			body = multipart;
		} else if (operation.request === 'json') body = json;
		let status = 200;
		const output = await sendSixtyfour(ctx.key, {
			method: operation.method,
			route: operation.path,
			path,
			query,
			header,
			body,
			input: errorEchoInput(args, operation.input),
			file:
				operation.response === 'file' &&
				id !== 'files.download' &&
				id !== 'jobs.downloadResult',
			jobResultIndex:
				id === 'jobs.downloadResult'
					? Number(values.resultIndex ?? 0)
					: undefined,
			fileFromMetadata: id === 'files.download',
			currentReport: id === 'atlas.getCurrentReportPdf',
			retryOnServerError: operation.retryOnServerError ?? false,
			onStatus: (answered) => {
				status = answered;
			},
		});
		// A write Sixtyfour answered with a 2xx has landed (paid starts have
		// begun): an answer of another shape comes back as `{ status, raw }`,
		// already masked, instead of an error that invites a second, billed
		// start (Y90/Y110).
		// Cast through `unknown`: the landed shape is outside the documented outputs.
		if (output instanceof LandedAnswer)
			return {
				status: output.status,
				raw: output.raw,
			} as unknown as SixtyfourOperationOutputs[Id];
		const result = getSixtyfourOutputSchema(id).safeParse(output);
		if (!result.success) {
			if (operation.method !== 'GET')
				return {
					status,
					raw: output,
				} as unknown as SixtyfourOperationOutputs[Id];
			const field = maskedIssuePath(
				id,
				result.error.issues[0]?.path ?? [],
				'output',
			);
			throw new Error(
				`Invalid Sixtyfour response for ${id}${field ? ` at ${field}` : ''}`,
			);
		}
		await logEventFromContext(
			ctx,
			'sixtyfour.operation',
			{ operationId: id },
			'completed',
		);
		return result.data as SixtyfourOperationOutputs[Id];
	};
}
