import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestContext } from '../client';
import { googleErrorDescription, sendRequest } from '../client';
import { validateRequest, validateResponse } from './contract';
import { discovery } from './discovery';
import { schemasFor } from './schemas';
import type {
	GoogleAppsScriptEndpointInputs,
	GoogleAppsScriptEndpointOutputs,
	OperationId,
} from './types';

const fileSchema = z.object({
	base64: z.string(),
	contentType: z.string().optional(),
});
const binarySchema = z.object({
	bytes: z.instanceof(Uint8Array),
	contentType: z.string().nullable(),
});

function invalidFields(error: z.ZodError) {
	return error.issues
		.map(({ path, code }) => `${path.join('.') || '<root>'} (${code})`)
		.join(', ');
}

function expand(template: string, input: Record<string, unknown>) {
	return template.replace(
		/\{(\+?)(\w+)\}/g,
		(_placeholder, reserved: string, key: string) => {
			const value = String(input[key]);
			const segments = reserved ? value.split('/') : [value];
			if (segments.some((segment) => segment === '.' || segment === '..')) {
				throw new Error('Google resource paths cannot contain dot segments');
			}
			return segments
				.map((segment) => {
					const encoded = encodeURIComponent(segment);
					return reserved
						? encoded.replace(/%3A/g, ':').replace(/%40/g, '@')
						: encoded;
				})
				.join('/');
		},
	);
}

function decodeOptionalJson(id: OperationId, response: unknown): unknown {
	const { bytes } = binarySchema.parse(response);
	if (bytes.length === 0) return {};
	try {
		return JSON.parse(new TextDecoder().decode(bytes));
	} catch {
		throw new Error(
			`Invalid response for Google operation ${id}: malformed JSON`,
		);
	}
}

export async function execute<Id extends OperationId>(
	id: Id,
	ctx: RequestContext,
	input: GoogleAppsScriptEndpointInputs[Id],
): Promise<GoogleAppsScriptEndpointOutputs[Id]> {
	const op = discovery.operations[id];
	const schemas = schemasFor(id);
	const parsed = schemas.input.safeParse(input === undefined ? {} : input);
	if (!parsed.success)
		throw new Error(
			`Invalid input for Google operation ${id}: ${invalidFields(parsed.error)}`,
		);
	// Every generated operation input is an object.
	const args = parsed.data as Record<string, unknown>;
	validateRequest(id, args);
	const query = Object.fromEntries(
		Object.entries(op.params)
			.filter(([, location]) => location === 'query')
			.map(([name]) => [name, args[name]]),
	);
	const headers = Object.fromEntries(
		Object.entries(op.params)
			.filter(
				([name, location]) => location === 'header' && args[name] !== undefined,
			)
			.map(([name]) => [name, args[name]]),
	);
	if (op.accept) headers.Accept = op.accept;
	let base = op.base;
	let path = op.path;
	let body = op.input.properties?.body ? (args.body ?? {}) : undefined;
	let mediaType = body === undefined ? undefined : 'application/json';
	if (op.upload) {
		const file = fileSchema.parse(args.file);
		const bytes = Buffer.from(file.base64, 'base64');
		const mime = file.contentType ?? 'application/octet-stream';
		base = op.upload.base;
		path = op.upload.path;
		query.uploadType = args.body === undefined ? 'media' : 'multipart';
		if (args.body === undefined) {
			body = new Blob([bytes], { type: mime });
			// The transport uses mediaType to select JSON serialization. Blob requests set their own header.
			headers['Content-Type'] = mime;
			mediaType = undefined;
		} else {
			const boundary = `corsair-${crypto.randomUUID()}`;
			mediaType = `multipart/related; boundary=${boundary}`;
			body = new Blob(
				[
					`--${boundary}\r\nContent-Type: application/json\r\n\r\n${JSON.stringify(args.body)}\r\n`,
					`--${boundary}\r\nContent-Type: ${mime}\r\n\r\n`,
					bytes,
					`\r\n--${boundary}--\r\n`,
				],
				{ type: mediaType },
			);
		}
	}
	if (op.downloadAlt) query.alt = 'media';
	const acceptsEmpty =
		op.empty || (op.emptyWhen !== undefined && args[op.emptyWhen] === true);
	const response = await sendRequest(
		base,
		ctx,
		{
			method: op.method,
			url: expand(path, args),
			query,
			headers,
			body,
			mediaType,
			responseType: op.download || acceptsEmpty ? 'binary' : undefined,
		},
		op.timeout ?? (op.upload ? 120_000 : undefined),
		args,
	);
	const payload = op.download
		? (() => {
				const file = binarySchema.parse(response);
				return {
					base64: Buffer.from(file.bytes).toString('base64'),
					contentType: file.contentType,
				};
			})()
		: acceptsEmpty
			? decodeOptionalJson(id, response)
			: response;
	if (op.errorField && typeof payload === 'object' && payload !== null) {
		const failure = (payload as Record<string, unknown>)[op.errorField];
		if (failure != null) {
			const reason = googleErrorDescription(failure, [ctx.key, args]);
			throw new Error(
				`Google operation ${id} reported a failure${reason ? `: ${reason}` : ''}`,
			);
		}
	}
	validateResponse(id, payload);
	const result = schemas.output.safeParse(payload);
	if (!result.success)
		throw new Error(
			`Invalid response for Google operation ${id}: ${invalidFields(result.error)}`,
		);
	// The same Discovery shapes generate the runtime schema and the indexed TypeScript type.
	return result.data as GoogleAppsScriptEndpointOutputs[Id];
}

export function createEndpoint<Id extends OperationId>(
	id: Id,
): CorsairEndpoint<
	import('../index').GoogleAppsScriptContext,
	GoogleAppsScriptEndpointInputs[Id],
	GoogleAppsScriptEndpointOutputs[Id]
> {
	return (ctx, input) => execute(id, ctx, input);
}
