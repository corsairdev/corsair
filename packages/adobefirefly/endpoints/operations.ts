import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import {
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import type { AdobeFireflyRequest } from '../client';
import {
	ADOBEFIREFLY_UPLOAD_MAX_BYTES,
	makeAdobeFireflyRequest,
	maskOutput,
} from '../client';
import { parseAdobeCredential } from '../connection';
import type { AdobeFireflyContext } from '../index';
import type { AdobeFireflyOperationDefinition } from './manifest';
import {
	adobefireflyInputFields,
	adobefireflyOperationFor,
	getAdobeFireflyInputSchema,
	getAdobeFireflyOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AdobeFireflyOperationId,
	AdobeFireflyOperationInputs,
	AdobeFireflyOperationOutputs,
} from './operation-types';

export type AdobeFireflyOperationEndpoint<Id extends AdobeFireflyOperationId> =
	CorsairEndpoint<
		AdobeFireflyContext,
		AdobeFireflyOperationInputs[Id],
		AdobeFireflyOperationOutputs[Id]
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
										adobefireflyInputFields(id)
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

// `unknown` because a form value is a validated scalar, file, list or object.
function isFileValue(value: unknown): value is FileInput | Blob {
	if (typeof Blob !== 'undefined' && value instanceof Blob) return true;
	if (typeof value === 'string') return false;
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value) &&
		('base64' in value || 'url' in value)
	);
}

/** Top-level input fields that hold a file. */
export function fileFields(
	operation: AdobeFireflyOperationDefinition,
): Set<string> {
	const names = new Set<string>();
	const properties = operation.input.properties;
	if (typeof properties !== 'object' || properties === null) return names;
	for (const [name, schema] of Object.entries(properties)) {
		if (typeof schema !== 'object' || schema === null) continue;
		// `unknown` because a property schema is raw provider JSON Schema.
		const record = schema as Record<string, unknown>;
		const items = record.items as Record<string, unknown> | undefined;
		if (record.format === 'binary' || items?.format === 'binary') {
			names.add(name);
		}
	}
	return names;
}

// `unknown` because the value is a validated file input of any accepted form.
async function bytesOf(
	value: unknown,
	maxBytes = ADOBEFIREFLY_UPLOAD_MAX_BYTES,
) {
	return resolveFileInput(value as FileInput, {
		maxBytes,
		fallbackName: 'file',
	});
}

/**
 * Query values: lists repeat the key (or go out as one joined value where
 * the spec says `explode: false`), maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown, join?: string): unknown {
	if (Array.isArray(value) && join !== undefined) {
		return value.map(String).join(join);
	}
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object'
		? (value as Record<string, unknown>)
		: {};
}

function validateCompositeSources(value: unknown): void {
	if (Array.isArray(value)) {
		for (const element of value) validateCompositeSources(element);
		return;
	}
	for (const [field, child] of Object.entries(record(value))) {
		if (field === 'source') {
			const source = record(child);
			if (Boolean(source.url) === Boolean(source.uploadId))
				throw new Error(
					'Adobe Firefly composite sources require exactly one URL or upload ID.',
				);
		} else if (child && typeof child === 'object')
			validateCompositeSources(child);
	}
}

function maskResultAssetUrls(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskResultAssetUrls);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			/^(?:url|presigned[_-]?url)$/i.test(name) && typeof item === 'string'
				? '[REDACTED]'
				: maskResultAssetUrls(item),
		]),
	);
}

const FIREFLY_ASSET_MAX_BYTES = 100_000_000;

// The job result is untrusted and its asset shape depends on the operation.
async function downloadJobOutput(raw: unknown, index: number) {
	const result = record(record(raw).result);
	const outputs = Array.isArray(result.outputs)
		? result.outputs
		: Array.isArray(record(raw).result)
			? (record(raw).result as unknown[])
			: [result];
	const output = record(outputs[index]);
	const image = record(output.image);
	const video = record(output.video);
	const candidate =
		output.presignedUrl ??
		image.presignedUrl ??
		image.url ??
		video.presignedUrl ??
		video.url ??
		output.url;
	if (typeof candidate !== 'string')
		throw new Error(
			'This Firefly job has no downloadable asset at that index.',
		);
	let asset: Awaited<ReturnType<typeof downloadPublicFile>>;
	try {
		const url = new URL(candidate);
		if (url.protocol !== 'https:' || url.username || url.password || url.port)
			throw new Error('Invalid asset URL');
		asset = await downloadPublicFile(url.href, {
			maxBytes: FIREFLY_ASSET_MAX_BYTES,
			timeoutMs: 120_000,
		});
	} catch {
		throw new Error('Could not download the completed Firefly asset.');
	}
	const file = toFileOutput(asset.bytes, asset.contentType, {
		filename: asset.filename,
		maxBytes: FIREFLY_ASSET_MAX_BYTES,
	});
	if (file.contentOmitted === 'over_limit' && !file.fileId)
		throw new Error(
			'The Firefly asset exceeds the inline file limit and no file store is configured.',
		);
	return file;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createAdobeFireflyOperation<Id extends AdobeFireflyOperationId>(
	id: Id,
): AdobeFireflyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = adobefireflyOperationFor(id);
		const parsedInput = getAdobeFireflyInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for adobefirefly ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		if (
			id === 'images.generateImage5' &&
			Array.isArray(valid.referenceBlobs) &&
			valid.referenceBlobs.length &&
			valid.aspectRatio !== undefined &&
			valid.aspectRatio !== 'auto'
		)
			throw new Error('Image5 references require an automatic aspect ratio.');
		if (id === 'images.preciseComposite' || id === 'images.adaptiveComposite')
			validateCompositeSources(valid);
		if (
			id === 'models.list' &&
			valid.limit !== undefined &&
			valid.start === undefined
		)
			valid.start = '0';
		const fields = adobefireflyInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (field.in === 'rawBody') {
				rawBody = value;
				continue;
			}
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		if (id === 'images.generateImage5') headers['x-model-version'] ??= 'image5';
		if (id === 'videos.generate')
			headers['x-model-version'] ??= 'video1_standard';
		const download = query.download === true;
		const outputIndex =
			typeof query.output_index === 'number' ? query.output_index : 0;
		query.download = undefined;
		query.output_index = undefined;
		const request: AdobeFireflyRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		} else if (operation.request === 'binary') {
			const resolved = await bytesOf(rawBody, operation.maxUploadBytes);
			request.body = resolved.file;
			const mime = headers.content_type || resolved.contentType;
			if (
				![
					'image/jpeg',
					'image/png',
					'image/webp',
					'image/tiff',
					'image/jxl',
				].includes(mime)
			)
				throw new Error(
					'Firefly image uploads require JPEG, PNG, WebP, TIFF or JXL.',
				);
			headers.content_type = mime;
		}

		const answer = await makeAdobeFireflyRequest(ctx, request);
		const receipt = { ok: true as const, status: answer.status };
		const credentials = parseAdobeCredential(ctx.key);
		let raw = download
			? await downloadJobOutput(answer.body, outputIndex)
			: answer.body;
		if (!download && id === 'jobs.get') {
			const job = record(raw);
			if (Object.hasOwn(job, 'result'))
				raw = { ...job, result: maskResultAssetUrls(job.result) };
		}
		const masked = download
			? raw
			: [
					credentials.token,
					credentials.clientId,
					credentials.userToken,
				].reduce<unknown>((value, key) => maskOutput(value, key), raw);
		const schema = getAdobeFireflyOutputSchema(id);
		let parsedOutput = schema.safeParse(masked ?? receipt);
		if (!parsedOutput.success && operation.method !== 'GET') {
			parsedOutput = schema.safeParse({ ...receipt, response: masked });
		}
		if (!parsedOutput.success) {
			throw new Error(
				`Adobe Firefly ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as AdobeFireflyOperationOutputs[Id];
	};
}
