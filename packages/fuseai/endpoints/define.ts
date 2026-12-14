import type { CorsairEndpoint } from 'corsair/core';
import {
	downloadPublicFile,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { requestFuse } from '../client';
import type { FuseaiContext } from '../index';
import type { PreservedOutputField } from '../privacy';
import { cleanVendorOutput, errorRedactor } from '../privacy';

type Verb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Options<S extends z.ZodRawShape> = {
	query?: readonly string[];
	body?: true;
	prepareBody?: (args: z.output<z.ZodObject<S>>) => unknown;
	idempotency?: true;
	multipart?: true;
	upload?: true;
	download?: 'exportJob' | 'attachment';
	read?: true;
	long?: true;
	emptyStatus?: number;
	preserveOutputField?: PreservedOutputField;
};

export const ack = z.object({
	ok: z.literal(true),
	status: z.number(),
	body: z.json().optional(),
	warning: z.string().optional(),
});
const mediaMaxBytes = 25 * 1024 * 1024;

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options<S> & { read: true; emptyStatus?: never },
): {
	endpoint: CorsairEndpoint<
		FuseaiContext,
		z.input<z.ZodObject<S>>,
		z.output<O>
	>;
	input: z.ZodObject<S>;
	output: O;
};
export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options<S>,
): {
	endpoint: CorsairEndpoint<
		FuseaiContext,
		z.input<z.ZodObject<S>>,
		z.output<O> | z.output<typeof ack>
	>;
	input: z.ZodObject<S>;
	output: O | z.ZodUnion<readonly [O, typeof ack]>;
};
export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options<S>,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		FuseaiContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof ack>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error('Invalid Fuse AI input. Check the operation schema.');
		const sent = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{(\w+)\}/g, (_, field: string) => {
			const value = String(sent[field]);
			if (!value || value === '.' || value === '..')
				throw new Error('Invalid Fuse AI path identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = sent[name];
			if (Array.isArray(value)) {
				for (const item of value) query.append(name, String(item));
			} else if (value !== undefined) query.set(name, String(value));
		}
		let body = options.body ? sent.body : undefined;
		if (options.prepareBody) body = options.prepareBody(parsed.data);
		let uploadFile: Blob | undefined;
		if (options.multipart || options.upload) {
			const fields = z
				.object({
					file: FileInputSchema,
					filename: z.string().optional(),
					contentType: z.string().optional(),
				})
				.parse(body);
			const file = await resolveFileInput(fields.file, {
				maxBytes: (options.upload ? 50 : 10) * 1024 * 1024,
				timeoutMs: 120_000,
				fallbackName: 'import.csv',
			}).catch(() => {
				throw new Error('Could not read the Fuse AI import file.');
			});
			if (options.multipart) {
				const form = new FormData();
				form.set('file', file.file);
				body = form;
			} else {
				uploadFile = file.file.slice(0, file.file.size, fields.contentType);
				body = { filename: fields.filename, contentType: fields.contentType };
			}
		}
		const result = await requestFuse(ctx.key, {
			method,
			path,
			body,
			query,
			sent,
			read: options.read,
			long: options.long,
			idempotencyKey:
				options.idempotency && typeof sent.idempotencyKey === 'string'
					? sent.idempotencyKey
					: undefined,
		});
		if (
			!options.read &&
			result.status === options.emptyStatus &&
			result.value === undefined
		)
			return { ok: true, status: result.status };
		let value = cleanVendorOutput(result.value, options.preserveOutputField);
		if (options.download) {
			const media = z.record(z.string(), z.unknown()).safeParse(result.value);
			const resource = media.success ? media.data[options.download] : undefined;
			const parsed = z
				.object({ downloadUrl: z.url({ protocol: /^https$/ }) })
				.safeParse(resource);
			if (!parsed.success)
				throw new Error('Fuse AI has not made this file available.');
			const { downloadUrl } = parsed.data;
			const file = await downloadPublicFile(downloadUrl, {
				maxBytes: mediaMaxBytes,
			}).catch((error: unknown) => {
				const scrub = errorRedactor([ctx.key, downloadUrl], {});
				throw new Error(
					error instanceof Error
						? scrub(error.message)
						: 'Could not download the Fuse AI file.',
				);
			});
			value = toFileOutput(file.bytes, file.contentType, {
				filename: file.filename,
				maxBytes: mediaMaxBytes,
			});
		}
		if (uploadFile) {
			const upload = z
				.object({
					upload: z.object({
						importId: z.string(),
						uploadUrl: z
							.url({ protocol: /^https$/ })
							.transform((url) => new URL(url)),
					}),
				})
				.safeParse(result.value);
			if (!upload.success)
				throw new Error('Fuse AI did not return a usable import upload URL.');
			const { importId, uploadUrl } = upload.data.upload;
			if (
				uploadUrl.username ||
				uploadUrl.password ||
				uploadUrl.port ||
				!/^(?:[a-z0-9.-]+\.)?s3(?:[.-][a-z0-9-]+)?\.amazonaws\.com$/i.test(
					uploadUrl.hostname,
				)
			)
				throw new Error('Fuse AI returned an unexpected import storage URL.');
			const stored = await fetch(uploadUrl, {
				method: 'PUT',
				redirect: 'manual',
				headers: { 'Content-Type': uploadFile.type },
				body: uploadFile,
				signal: AbortSignal.timeout(120_000),
			}).catch(() => {
				throw new Error(
					'Could not confirm the Fuse AI file upload. Check the import before retrying.',
				);
			});
			if (!stored.ok)
				throw new Error(
					`Fuse AI file storage rejected the upload (HTTP ${stored.status}).`,
				);
			value = { importId, uploaded: true };
		}
		const checked = output.safeParse(value);
		if (value !== undefined && checked.success) return checked.data;
		if (options.read)
			throw new Error(
				value === undefined
					? 'Fuse AI returned an empty response for a read that requires a body.'
					: 'Fuse AI returned an invalid response for this read.',
			);
		const raw = z.json().safeParse(value);
		return {
			ok: true,
			status: result.status,
			body: raw.success ? raw.data : undefined,
			warning:
				'Fuse AI accepted the request but the result could not be verified. Check its outcome before retrying.',
		};
	};
	return {
		endpoint,
		input,
		output: options.read ? output : z.union([output, ack]),
	};
}
