import { logEventFromContext } from 'corsair/core';
import type { ImportlyEndpoints } from '..';
import { makeImportlyRequest } from '../client';
import {
	ImportlyEndpointInputSchemas,
	ImportlyEndpointOutputSchemas,
} from './types';

/**
 * Importly operations.
 *
 * Every operation validates its input, issues exactly one request, validates
 * the `data` of the `{ success, data }` envelope against the documented
 * component schema, and logs only bounded, non-sensitive metadata: never a
 * target URL, a download link or transcript text.
 *
 * Jobs are asynchronous. A `start*` operation returns a `jobId`; the matching
 * `get*` operation reads its status. A job that fails still answers 200 with
 * `status: 'failed'`, so callers should check `status`.
 */

/** Unwraps the `{ success: true, data }` envelope every Importly response uses. */
// unknown: response body is untyped JSON until the caller parses it
function unwrapData(response: unknown): unknown {
	if (response && typeof response === 'object' && 'data' in response) {
		return response.data;
	}
	return response;
}

/** The `Idempotency-Key` header, when the caller supplied a key. */
function idempotencyHeaders(
	idempotencyKey: string | undefined,
): Record<string, string> | undefined {
	return idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : undefined;
}

export const getBalance: ImportlyEndpoints['accountBalance'] = async (
	ctx,
	input,
) => {
	ImportlyEndpointInputSchemas.accountBalance.parse(input ?? {});

	const response = await makeImportlyRequest('balance', ctx.key, {
		method: 'GET',
	});

	const result = ImportlyEndpointOutputSchemas.accountBalance.parse(
		unwrapData(response),
	);

	await logEventFromContext(
		ctx,
		'importly.account.balance',
		{ currency: result.currency },
		'completed',
	);

	return result;
};

export const startImport: ImportlyEndpoints['mediaStartImport'] = async (
	ctx,
	input,
) => {
	const { idempotencyKey, ...body } =
		ImportlyEndpointInputSchemas.mediaStartImport.parse(input);

	const response = await makeImportlyRequest('import', ctx.key, {
		method: 'POST',
		body,
		headers: idempotencyHeaders(idempotencyKey),
	});

	const result = ImportlyEndpointOutputSchemas.mediaStartImport.parse(
		unwrapData(response),
	);

	await logEventFromContext(
		ctx,
		'importly.media.startImport',
		{
			status: result.status,
			includeVideo: body.includeVideo,
			includeTranscript: body.includeTranscript,
		},
		'completed',
	);

	return result;
};

export const getImport: ImportlyEndpoints['mediaGetImport'] = async (
	ctx,
	input,
) => {
	const parsed = ImportlyEndpointInputSchemas.mediaGetImport.parse(input);

	const response = await makeImportlyRequest('import/status', ctx.key, {
		method: 'GET',
		query: { id: parsed.jobId },
	});

	const result = ImportlyEndpointOutputSchemas.mediaGetImport.parse(
		unwrapData(response),
	);

	// Log the job status only: the id and signed download link are sensitive.
	await logEventFromContext(
		ctx,
		'importly.media.getImport',
		{ status: result.status, code: result.code },
		'completed',
	);

	return result;
};

/** How long a `wait`ing transcript may legitimately hold the request open. */
function transcriptTimeoutMs(wait: boolean | number | undefined): number {
	const waitSeconds = wait === true ? 30 : typeof wait === 'number' ? wait : 0;
	return 20_000 + waitSeconds * 1000;
}

export const startTranscript: ImportlyEndpoints['transcriptStart'] = async (
	ctx,
	input,
) => {
	const { idempotencyKey, ...body } =
		ImportlyEndpointInputSchemas.transcriptStart.parse(input);

	const response = await makeImportlyRequest('transcribe', ctx.key, {
		method: 'POST',
		body,
		headers: idempotencyHeaders(idempotencyKey),
		timeoutMs: transcriptTimeoutMs(body.wait),
	});

	const result = ImportlyEndpointOutputSchemas.transcriptStart.parse(
		unwrapData(response),
	);

	await logEventFromContext(
		ctx,
		'importly.transcript.start',
		{ status: result.status, mode: body.mode, wait: body.wait },
		'completed',
	);

	return result;
};

export const getTranscript: ImportlyEndpoints['transcriptGet'] = async (
	ctx,
	input,
) => {
	const parsed = ImportlyEndpointInputSchemas.transcriptGet.parse(input);

	const response = await makeImportlyRequest('transcribe/status', ctx.key, {
		method: 'GET',
		query: { id: parsed.jobId },
	});

	const result = ImportlyEndpointOutputSchemas.transcriptGet.parse(
		unwrapData(response),
	);

	await logEventFromContext(
		ctx,
		'importly.transcript.get',
		{ status: result.status, code: result.code },
		'completed',
	);

	return result;
};

export const startMetadata: ImportlyEndpoints['metadataStart'] = async (
	ctx,
	input,
) => {
	const { idempotencyKey, ...body } =
		ImportlyEndpointInputSchemas.metadataStart.parse(input);

	const response = await makeImportlyRequest('metadata', ctx.key, {
		method: 'POST',
		body,
		headers: idempotencyHeaders(idempotencyKey),
	});

	const result = ImportlyEndpointOutputSchemas.metadataStart.parse(
		unwrapData(response),
	);

	await logEventFromContext(
		ctx,
		'importly.metadata.start',
		{ status: result.status },
		'completed',
	);

	return result;
};

export const getMetadata: ImportlyEndpoints['metadataGet'] = async (
	ctx,
	input,
) => {
	const parsed = ImportlyEndpointInputSchemas.metadataGet.parse(input);

	const response = await makeImportlyRequest('metadata/status', ctx.key, {
		method: 'GET',
		query: { id: parsed.jobId },
	});

	const result = ImportlyEndpointOutputSchemas.metadataGet.parse(
		unwrapData(response),
	);

	await logEventFromContext(
		ctx,
		'importly.metadata.get',
		{ status: result.status, code: result.code },
		'completed',
	);

	return result;
};

export const startBasicMetadata: ImportlyEndpoints['metadataStartBasic'] =
	async (ctx, input) => {
		const { idempotencyKey, ...body } =
			ImportlyEndpointInputSchemas.metadataStartBasic.parse(input);

		const response = await makeImportlyRequest('metadata/basic', ctx.key, {
			method: 'POST',
			body,
			headers: idempotencyHeaders(idempotencyKey),
		});

		const result = ImportlyEndpointOutputSchemas.metadataStartBasic.parse(
			unwrapData(response),
		);

		await logEventFromContext(
			ctx,
			'importly.metadata.startBasic',
			{ status: result.status },
			'completed',
		);

		return result;
	};

export const getBasicMetadata: ImportlyEndpoints['metadataGetBasic'] = async (
	ctx,
	input,
) => {
	const parsed = ImportlyEndpointInputSchemas.metadataGetBasic.parse(input);

	const response = await makeImportlyRequest('metadata/basic/status', ctx.key, {
		method: 'GET',
		query: { id: parsed.jobId },
	});

	const result = ImportlyEndpointOutputSchemas.metadataGetBasic.parse(
		unwrapData(response),
	);

	await logEventFromContext(
		ctx,
		'importly.metadata.getBasic',
		{ status: result.status, code: result.code },
		'completed',
	);

	return result;
};

export const startCollection: ImportlyEndpoints['collectionStart'] = async (
	ctx,
	input,
) => {
	const { idempotencyKey, ...body } =
		ImportlyEndpointInputSchemas.collectionStart.parse(input);

	const response = await makeImportlyRequest('collection', ctx.key, {
		method: 'POST',
		body,
		headers: idempotencyHeaders(idempotencyKey),
	});

	const result = ImportlyEndpointOutputSchemas.collectionStart.parse(
		unwrapData(response),
	);

	await logEventFromContext(
		ctx,
		'importly.collection.start',
		{ status: result.status, limit: body.limit },
		'completed',
	);

	return result;
};

export const getCollection: ImportlyEndpoints['collectionGet'] = async (
	ctx,
	input,
) => {
	const parsed = ImportlyEndpointInputSchemas.collectionGet.parse(input);

	const response = await makeImportlyRequest('collection/status', ctx.key, {
		method: 'GET',
		query: { id: parsed.jobId },
	});

	const result = ImportlyEndpointOutputSchemas.collectionGet.parse(
		unwrapData(response),
	);

	await logEventFromContext(
		ctx,
		'importly.collection.get',
		{
			status: result.status,
			code: result.code,
			itemCount: result.result?.items.length,
		},
		'completed',
	);

	return result;
};
