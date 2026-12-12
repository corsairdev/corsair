import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import {
	ADOBEPDFSERVICES_UPLOAD_MAX_BYTES,
	downloadAdobeAsset,
	jobIdFromLocation,
	makeAdobePdfServicesRequest,
	uploadAdobeAsset,
} from '../client';
import type { AdobePdfServicesContext } from '../index';
import {
	adobepdfservicesInputFields,
	adobepdfservicesOperationFor,
	getAdobePdfServicesInputSchema,
	getAdobePdfServicesOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AdobePdfServicesOperationId,
	AdobePdfServicesOperationInputs,
	AdobePdfServicesOperationOutputs,
} from './operation-types';

export type AdobePdfServicesOperationEndpoint<
	Id extends AdobePdfServicesOperationId,
> = CorsairEndpoint<
	AdobePdfServicesContext,
	AdobePdfServicesOperationInputs[Id],
	AdobePdfServicesOperationOutputs[Id]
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
										adobepdfservicesInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: (issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

const extensions: Record<string, string> = {
	'application/pdf': 'pdf',
	'application/zip': 'zip',
	'application/json': 'json',
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'text/plain': 'txt',
	'text/markdown': 'md',
};

const secretField =
	/^(?:downloaduri|uploaduri|authorization|headers|access[_-]?token|client[_-]?secret|password|ownerPassword|userPassword|pin)$/i;

export function sanitizeAdobeResult(value: unknown, depth = 0): unknown {
	if (depth > 35) return undefined;
	if (typeof value === 'string' && /^https:\/\//i.test(value)) {
		try {
			const url = new URL(value);
			if (
				url.username ||
				url.password ||
				Array.from(url.searchParams.keys()).some((name) =>
					/(?:^x-amz-|^x-goog-|^sig$|signature|token|credential|api.?key)/i.test(
						name,
					),
				)
			) {
				return '[REDACTED]';
			}
		} catch {
			return '[REDACTED]';
		}
		return value;
	}
	if (Array.isArray(value))
		return value.map((item) => sanitizeAdobeResult(item, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !secretField.test(name))
			.map(([name, member]) => [name, sanitizeAdobeResult(member, depth + 1)]),
	);
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createAdobePdfServicesOperation<
	Id extends AdobePdfServicesOperationId,
>(id: Id): AdobePdfServicesOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = adobepdfservicesOperationFor(id);
		const parsedInput = getAdobePdfServicesInputSchema(id).safeParse(
			input ?? {},
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for adobepdfservices ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const data = parsedInput.data;
		const path = operation.path.replace(/\{(\w+)\}/g, (_, name: string) => {
			const value = data[name];
			if (typeof value !== 'string' || value === '.' || value === '..') {
				throw new Error('Invalid Adobe PDF Services path value');
			}
			return encodeURIComponent(value);
		});
		let output: unknown;
		if (id === 'assets.upload') {
			const file = await resolveFileInput(data.file as FileInput, {
				maxBytes: ADOBEPDFSERVICES_UPLOAD_MAX_BYTES,
				fallbackName: 'document',
			}).catch(() => {
				throw new Error(
					'Could not prepare the Adobe asset within the 25 MiB transfer limit',
				);
			});
			output = await uploadAdobeAsset(ctx, String(data.mediaType), file.file);
		} else if (id === 'assets.download') {
			const file = await downloadAdobeAsset(
				ctx,
				path.slice(0, -'/download'.length),
			);
			const contentType = file.contentType?.split(';')[0]?.trim() ?? '';
			const extension = extensions[contentType];
			output = toFileOutput(file.bytes, file.contentType, {
				filename: extension ? `adobe-asset.${extension}` : 'adobe-asset',
				maxBytes: ADOBEPDFSERVICES_UPLOAD_MAX_BYTES,
			});
		} else {
			if (id === 'htmlToPdf.submit') {
				const job = data.job as Record<string, unknown>;
				if (
					job.input === undefined &&
					Number(job.assetID !== undefined) +
						Number(job.inputUrl !== undefined) !==
						1
				) {
					throw new Error('Pass exactly one HTML asset ID or URL');
				}
			}
			const answer = await makeAdobePdfServicesRequest(ctx, {
				method: operation.method,
				path,
				body: data.job,
			});
			if (id.endsWith('.submit')) {
				const jobID = jobIdFromLocation(
					answer.headers.get('location'),
					answer.origin,
					path,
				);
				output = jobID
					? { status: answer.status, jobID }
					: { status: answer.status, responseUnrecognized: true };
			} else if (operation.response === 'empty') {
				output = { success: true };
			} else {
				output = sanitizeAdobeResult(answer.body);
			}
		}

		const parsedOutput = getAdobePdfServicesOutputSchema(id).safeParse(output);
		if (!parsedOutput.success) {
			throw new Error(
				`Adobe PDF Services ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}
		// Inputs and results hold job records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'adobepdfservices.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as AdobePdfServicesOperationOutputs[Id];
	};
}
