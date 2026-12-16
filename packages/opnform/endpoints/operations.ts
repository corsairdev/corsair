import type { CorsairEndpoint } from 'corsair/core';
import { downloadPublicFile, toFileOutput } from 'corsair/http';
import type { OpnFormRequest } from '../client';
import { csvFile, isCsv, makeOpnFormRequest } from '../client';
import { apiOrigin, webhookSettings } from '../connection';
import type { OpnFormContext } from '../index';
import { maskOpnFormOutput, scrubOpnFormError } from '../privacy';
import {
	getOpnFormInputSchema,
	getOpnFormOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	opnformInputFields,
	opnformOperationFor,
} from './openapi-schema';
import type {
	OpnFormOperationId,
	OpnFormOperationInputs,
	OpnFormOperationOutputs,
} from './operation-types';

export type OpnFormOperationEndpoint<Id extends OpnFormOperationId> =
	CorsairEndpoint<
		OpnFormContext,
		OpnFormOperationInputs[Id],
		OpnFormOperationOutputs[Id]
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
										opnformInputFields(id)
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

const ANSWER_METADATA = new Set([
	'completion_time',
	'submission_id',
	'is_partial',
	'tracking_parameters',
]);

function asObject(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

async function exportResult(
	base: string,
	raw: unknown,
	download: boolean,
	key: string,
): Promise<unknown> {
	const reply = asObject(raw);
	const source = reply.file_url;
	if (!download || reply.status !== 'completed' || typeof source !== 'string')
		return raw;
	try {
		const url = new URL(source, base);
		const file = await downloadPublicFile(url.href, {
			maxBytes: 25 * 1024 * 1024,
		});
		if (
			!isCsv(file.contentType) &&
			!file.filename?.toLowerCase().endsWith('.csv') &&
			!url.pathname.toLowerCase().endsWith('.csv')
		) {
			throw new Error('The export is not a CSV file.');
		}
		return { ...reply, file: csvFile(file.bytes) };
	} catch (error) {
		const message = scrubOpnFormError(
			error instanceof Error
				? error.message
				: 'The export file could not be downloaded.',
			[key, source],
			[],
		);
		return { ...reply, downloadError: message };
	}
}

async function submissionAttachment(
	base: string,
	raw: unknown,
	field: string,
	index: number,
	key: string,
): Promise<unknown> {
	const reply = asObject(raw);
	const cell = asObject(reply.data)[field];
	const file = asObject(
		Array.isArray(cell) ? cell[index] : asObject(cell)[index],
	);
	const link = file.file_url;
	if (typeof link !== 'string')
		return {
			...reply,
			downloadError: 'No attachment exists at that field and index.',
		};
	try {
		const url = new URL(link, base);
		if (
			url.origin !== base ||
			!url.pathname.includes('/submissions/') ||
			!url.searchParams.has('signature')
		) {
			throw new Error(
				'The attachment URL is not an OpnForm signed submission link.',
			);
		}
		const downloaded = await downloadPublicFile(url.href, {
			maxBytes: 25 * 1024 * 1024,
		});
		const filename =
			downloaded.filename ??
			(typeof file.file_name === 'string' ? file.file_name : undefined);
		return {
			...reply,
			file: isCsv(downloaded.contentType)
				? csvFile(downloaded.bytes, filename)
				: toFileOutput(downloaded.bytes, downloaded.contentType, { filename }),
		};
	} catch (error) {
		const message = scrubOpnFormError(
			error instanceof Error
				? error.message
				: 'The attachment could not be downloaded.',
			[key, link],
			[],
		);
		return { ...reply, downloadError: message };
	}
}

export function createOpnFormOperation<Id extends OpnFormOperationId>(
	id: Id,
): OpnFormOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = opnformOperationFor(id);
		const parsed = getOpnFormInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid input for OpnForm ${id}: ${describeIssues(id, parsed.error.issues, 'input', 5)}`,
			);
		}
		const valid = parsed.data;
		if (id === 'forms.create' || id === 'forms.update') {
			const hasValue = valid.submission_retention_value !== undefined;
			const hasUnit = valid.submission_retention_unit !== undefined;
			if (
				hasValue !== hasUnit ||
				(valid.submission_retention_value === null) !==
					(valid.submission_retention_unit === null)
			) {
				throw new Error(
					'Set both submission_retention_value and submission_retention_unit.',
				);
			}
		}

		const request: OpnFormRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters: {},
			query: new URLSearchParams(),
			echoes: [],
			base: await apiOrigin(ctx),
			public: id === 'submissions.create',
			export: id === 'submissions.export',
		};
		const body: Record<string, unknown> = {};
		for (const field of opnformInputFields(id)) {
			const value = valid[field.name];
			if (
				value === undefined ||
				['download', 'attachment_field', 'attachment_index'].includes(
					field.name,
				)
			)
				continue;
			switch (field.in) {
				case 'path':
					request.pathParameters[field.wire] = String(value);
					break;
				case 'query':
					request.query.append(field.wire, String(value));
					break;
				case 'body':
					body[field.wire] = value;
					break;
			}
			if (
				![
					'role',
					'integration_id',
					'visibility',
					'status',
					'format',
					'columns',
				].includes(field.name)
			) {
				request.echoes.push({ [field.wire]: value });
			}
		}
		if (id === 'submissions.create' || id === 'submissions.update') {
			const answers = asObject(body.answers);
			if (Object.keys(answers).some((key) => ANSWER_METADATA.has(key))) {
				throw new Error('Set submission metadata outside the answers object.');
			}
			body.answers = undefined;
			Object.assign(body, answers);
		}
		if (
			id === 'integrations.createWebhook' ||
			id === 'integrations.updateWebhook'
		) {
			const settings = await webhookSettings(ctx);
			const configuration = settings[String(valid.form)];
			if (!configuration)
				throw new Error(
					'Store the OpnForm signing configuration for this form first.',
				);
			body.data = {
				...asObject(body.data),
				webhook_secret: configuration.secret,
				...(configuration.headers
					? { webhook_headers: configuration.headers }
					: {}),
			};
			request.echoes.push({
				webhook_secret: configuration.secret,
				...Object.fromEntries(
					Object.entries(configuration.headers ?? {}).map(([name, value]) => [
						name,
						{ api_key: value },
					]),
				),
			});
		}
		if (operation.request === 'json') request.body = body;

		const answer = await makeOpnFormRequest(ctx, request);
		let output = answer.body;
		if (id === 'submissions.getExport') {
			output = await exportResult(
				request.base,
				output,
				valid.download === true,
				ctx.key,
			);
		}
		if (
			id === 'submissions.get' &&
			typeof valid.attachment_field === 'string'
		) {
			output = await submissionAttachment(
				request.base,
				output,
				valid.attachment_field,
				typeof valid.attachment_index === 'number' ? valid.attachment_index : 0,
				ctx.key,
			);
		}
		if (id === 'integrationEvents.list' && Array.isArray(output)) {
			output = output.map((event) => {
				const { data: _data, ...metadata } = asObject(event);
				return metadata;
			});
		} else if (id === 'integrationEvents.retry') {
			const response = asObject(output);
			const { data: _data, ...metadata } = asObject(response.event);
			output = { ...response, event: metadata };
		}
		output = maskOpnFormOutput(output, ctx.key);

		const schema = getOpnFormOutputSchema(id);
		let result = schema.safeParse(
			output ?? { ok: true, status: answer.status },
		);
		if (!result.success && operation.method !== 'GET') {
			result = schema.safeParse({
				ok: true,
				status: answer.status,
				response: output,
			});
		}
		if (!result.success) {
			throw new Error(
				`OpnForm ${id} response did not match its documented schema: ${describeIssues(id, result.error.issues, 'output', 3)}`,
			);
		}
		return result.data as OpnFormOperationOutputs[Id];
	};
}
