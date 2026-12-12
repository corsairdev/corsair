import type { CorsairEndpoint } from 'corsair/core';
import { downloadPublicFile, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import { requestDemodesk } from '../client';
import type { DemodeskContext } from '../index';
import { cleanVendorOutput, errorRedactor } from '../privacy';

type Verb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Options = {
	query?: readonly string[];
	body?: true;
	allow204?: true;
	share?: true;
	shareStatus?: true;
	plaintext?: true;
	read?: true;
	download?: 'temporaryDirectUrl' | 'downloadUrl';
};
const ack = z.object({
	ok: z.literal(true),
	status: z.number(),
	body: z.json().optional(),
	warning: z.string().optional(),
});
const mediaMaxBytes = 25 * 1024 * 1024;

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: 'GET',
	route: string,
	fields: S,
	output: O,
	options: Options & { allow204?: never },
): {
	endpoint: CorsairEndpoint<
		DemodeskContext,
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
	options: Options,
): {
	endpoint: CorsairEndpoint<
		DemodeskContext,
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
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		DemodeskContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof ack>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success) {
			const details = parsed.error.issues
				.slice(0, 3)
				.map((issue) =>
					issue.code === 'unrecognized_keys'
						? `Unknown fields at ${issue.path.join('.') || 'input'}.`
						: `${issue.path.join('.') || 'input'}: ${issue.message}`,
				);
			throw new Error(`Invalid Demodesk input. ${details.join(' ')}`);
		}
		const sent = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{(\w+)\}/g, (_, field: string) => {
			const value = String(sent[field]);
			if (!value || value === '.' || value === '..')
				throw new Error('Invalid Demodesk path identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = sent[name];
			if (name === 'filter' && value && typeof value === 'object') {
				for (const [field, child] of Object.entries(value)) {
					if (Array.isArray(child)) {
						for (const item of child)
							query.append(`filter[${field}][]`, String(item));
					} else if (child !== undefined)
						query.set(`filter[${field}]`, String(child));
				}
			} else if (value !== undefined) query.set(name, String(value));
		}
		const answer = await requestDemodesk(ctx, {
			method,
			path,
			query,
			body: options.body ? sent.body : undefined,
			sent,
			read: method === 'GET' || !!options.read,
			preserveText: options.plaintext && sent.format === 'plaintext',
		});
		if (answer.status === 204 && options.allow204)
			return { ok: true, status: 204 };
		let result: unknown;
		if (options.download) {
			const media = z
				.object({ data: z.record(z.string(), z.json()) })
				.safeParse(answer.value);
			const url = media.success ? media.data.data[options.download] : undefined;
			if (
				typeof url !== 'string' ||
				!z.url({ protocol: /^https$/ }).safeParse(url).success
			)
				throw new Error('Demodesk has not made this media file available.');
			const file = await downloadPublicFile(url, {
				maxBytes: mediaMaxBytes,
			}).catch((error: unknown) => {
				const scrub = errorRedactor([ctx.key, url], {});
				throw new Error(
					error instanceof Error
						? scrub(error.message)
						: 'Could not download the Demodesk media.',
				);
			});
			const mediaType = file.contentType.split(';')[0]?.trim();
			if (
				file.bytes.length === 0 ||
				(mediaType &&
					/^(?:text\/html|application\/(?:xhtml\+xml|(?:problem\+)?json))$/i.test(
						mediaType,
					))
			)
				throw new Error('Demodesk did not return a media file.');
			result = toFileOutput(file.bytes, file.contentType, {
				filename: file.filename,
				maxBytes: mediaMaxBytes,
			});
		} else {
			result = cleanVendorOutput(answer.value, options.share);
			if (options.shareStatus) {
				const clip = z
					.object({
						data: z.object({
							renderStatus: z.string().nullish(),
							externalAccess: z.boolean().nullish(),
							shareUrl: z.url({ protocol: /^https$/ }).nullish(),
						}),
					})
					.safeParse(result);
				if (!clip.success)
					throw new Error('Demodesk returned an invalid clip status.');
				const { renderStatus, externalAccess, shareUrl } = clip.data.data;
				result = {
					renderStatus,
					shareUrl:
						renderStatus === 'ready' && externalAccess ? shareUrl : null,
				};
			}
		}
		const checked = output.safeParse(result);
		if (result !== undefined && checked.success) return checked.data;
		if (method === 'GET' || options.read)
			throw new Error(
				result === undefined
					? 'Demodesk returned an empty response for a read that requires a body.'
					: 'Demodesk returned an invalid response for this read.',
			);
		const body = z.json().safeParse(result);
		return {
			ok: true,
			status: answer.status,
			body: body.success ? body.data : undefined,
			warning: answer.unreadable
				? 'Demodesk accepted the request, but its response body could not be read. Check the result before retrying.'
				: undefined,
		};
	};
	return {
		endpoint,
		input,
		output:
			method === 'GET' && !options.allow204 ? output : z.union([output, ack]),
	};
}
