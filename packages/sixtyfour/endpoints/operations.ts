import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { sendSixtyfour } from '../client';
import type { SixtyfourContext } from '../index';
import { sixtyfourEndpointMeta } from './catalog';
import { errorEchoInput } from './error-echo-input';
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
	keys?: readonly string[];
};

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	return issues
		.slice(0, 3)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, 'input') || 'input';
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0
								? `; this operation takes ${
										sixtyfourInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message.length > 400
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
		let path = operation.path;
		const query = new URLSearchParams();
		const header = new Headers();
		const json: Record<string, unknown> = {};
		for (const field of sixtyfourInputFields(id)) {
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
		const output = await sendSixtyfour(ctx.key, {
			method: operation.method,
			route: operation.path,
			path,
			query,
			header,
			body,
			input: errorEchoInput(values, operation.input),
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
			read: sixtyfourEndpointMeta[id].riskLevel === 'read',
		});
		const result = getSixtyfourOutputSchema(id).safeParse(output);
		if (!result.success) {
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
