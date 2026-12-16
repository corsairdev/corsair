import { createHash } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { CompanyCamRequest } from '../client';
import { COMPANYCAM_UPLOAD_MAX_BYTES, makeCompanyCamRequest } from '../client';
import type { CompanyCamContext } from '../index';
import { maskCompanyCamOutput } from '../privacy';
import { webhookSecretFor } from '../webhooks';
import {
	companycamInputFields,
	companycamOperationFor,
	getCompanyCamInputSchema,
	getCompanyCamOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CompanyCamOperationId,
	CompanyCamOperationInputs,
	CompanyCamOperationOutputs,
} from './operation-types';

export type CompanyCamOperationEndpoint<Id extends CompanyCamOperationId> =
	CorsairEndpoint<
		CompanyCamContext,
		CompanyCamOperationInputs[Id],
		CompanyCamOperationOutputs[Id]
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
										companycamInputFields(id)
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

const uploadTicket = z.object({
	data: z.object({
		upload_id: z.string().min(1),
		upload_url: z.url(),
		method: z.literal('PUT'),
		headers: z.object({
			'Content-Type': z.string(),
			'Content-MD5': z.string(),
		}),
		expires_in: z.number().optional(),
	}),
});

async function uploadFile(key: string, file: FileInput) {
	const resolved = await resolveFileInput(file, {
		maxBytes: COMPANYCAM_UPLOAD_MAX_BYTES,
		fallbackName: 'site-photo.png',
	});
	const bytes = await resolved.file.arrayBuffer();
	// CompanyCam's signing request uses the Content-MD5 of the uploaded bytes.
	const checksum = createHash('md5')
		.update(Buffer.from(bytes))
		.digest('base64');
	const result = await makeCompanyCamRequest(key, {
		method: 'POST',
		path: '/public_api/v1/uploads',
		body: {
			upload: {
				filename: resolved.filename,
				content_type: resolved.file.type || 'application/octet-stream',
				checksum,
			},
		},
	});
	const ticket = uploadTicket.safeParse(result.body);
	if (!ticket.success)
		throw new Error('CompanyCam did not provide an upload destination');
	const { upload_url, method, headers, upload_id, expires_in } =
		ticket.data.data;
	const destination = new URL(upload_url);
	const bucket =
		/^(?:[a-z0-9][a-z0-9.-]*\.)?s3(?:[.-][a-z0-9-]+)?\.amazonaws\.com$/;
	if (
		destination.protocol !== 'https:' ||
		destination.port ||
		destination.username ||
		destination.password ||
		!bucket.test(destination.hostname)
	) {
		throw new Error(
			'CompanyCam returned a destination outside its documented S3 upload flow',
		);
	}
	const upload = await fetch(destination, {
		method,
		headers,
		body: bytes,
		redirect: 'manual',
		signal: AbortSignal.timeout(60_000),
	});
	await upload.body?.cancel();
	if (!upload.ok)
		throw new Error(`CompanyCam file upload failed (${upload.status})`);
	return { data: { upload_id, expires_in }, errors: [], meta: {} };
}

async function photoForm(body: Record<string, unknown>): Promise<FormData> {
	const resolved = await resolveFileInput(body.photo_data as FileInput, {
		maxBytes: COMPANYCAM_UPLOAD_MAX_BYTES,
		fallbackName: 'site-photo.png',
	});
	if (resolved.file.size === 0)
		throw new Error('CompanyCam requires a non-empty image');
	const form = new FormData();
	form.append('photo[photo_data]', resolved.file, resolved.filename);
	if (typeof body.captured_at === 'string')
		form.append('photo[captured_at]', body.captured_at);
	return form;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createCompanyCamOperation<Id extends CompanyCamOperationId>(
	id: Id,
): CompanyCamOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = companycamOperationFor(id);
		const parsedInput = getCompanyCamInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for companycam ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = companycamInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = value;
					break;
				default:
					throw new Error(
						`Unsupported CompanyCam input location for ${field.name}`,
					);
			}
		}

		const request: CompanyCamRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (id === 'uploads.send')
			return getCompanyCamOutputSchema(id).parse(
				await uploadFile(ctx.key, body.file as FileInput),
			) as CompanyCamOperationOutputs[Id];
		if (id === 'webhooks.create') {
			const token = await webhookSecretFor(ctx);
			if (!token)
				throw new Error(
					'Configure a CompanyCam webhook signing secret before creating a subscription',
				);
			const options = body.webhook as Record<string, unknown>;
			body.webhook = { ...options, token };
		}
		if (id === 'projectPhotos.create') {
			const photo = body.photo as { uri?: string; upload_id?: string };
			if (Boolean(photo?.uri) === Boolean(photo?.upload_id))
				throw new Error('Specify exactly one photo URI or upload ID');
		}
		if (operation.request === 'json') request.body = body;
		if (operation.request === 'multipart') request.body = await photoForm(body);

		const result = await makeCompanyCamRequest(ctx.key, request);
		const safe = maskCompanyCamOutput(result.body, ctx.key);
		const output = getCompanyCamOutputSchema(id);
		const response =
			safe === undefined ||
			operation.response === 'empty' ||
			(operation.method !== 'GET' && !output.safeParse(safe).success)
				? {
						success: true,
						status: result.status,
						...(safe === undefined ? {} : { body: safe }),
					}
				: safe;

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = output.safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`CompanyCam ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold project and customer records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'companycam.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as CompanyCamOperationOutputs[Id];
	};
}
