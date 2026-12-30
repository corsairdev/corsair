import type { CorsairEndpoint } from 'corsair/core';
import { downloadPublicFile, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import { requestMeetGeek } from '../client';
import type { MeetgeekContext } from '../index';
import { cleanVendorOutput, errorRedactor } from '../privacy';

type Verb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Options = {
	query?: readonly string[];
	body?: true;
	allow204?: true;
	allowEmpty?: true;
	long?: true;
	download?: true;
};
const ack = z.object({
	ok: z.literal(true),
	status: z.number(),
	body: z.json().optional(),
	warning: z.string().optional(),
});
const mediaMaxBytes = 25 * 1024 * 1024;
type CheckedReadOptions = Options & { allow204?: never; allowEmpty?: never };
type CheckedRead<S extends z.ZodRawShape, O extends z.ZodType> = {
	endpoint: CorsairEndpoint<
		MeetgeekContext,
		z.input<z.ZodObject<S>>,
		z.output<O>
	>;
	input: z.ZodObject<S>;
	output: O;
};

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: 'GET',
	route: string,
	fields: S,
	output: O,
	options: CheckedReadOptions,
): CheckedRead<S, O>;
export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: CheckedReadOptions & { download: true },
): CheckedRead<S, O>;
export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options,
): {
	endpoint: CorsairEndpoint<
		MeetgeekContext,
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
		MeetgeekContext,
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
			throw new Error(`Invalid MeetGeek input. ${details.join(' ')}`);
		}
		const sent = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{(\w+)\}/g, (_, field: string) => {
			const value = String(sent[field]);
			if (!value || value === '.' || value === '..')
				throw new Error('Invalid MeetGeek path identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = sent[name];
			if (value !== undefined) query.set(name, String(value));
		}
		const body = options.body ? sent.body : undefined;
		const answer = await requestMeetGeek(ctx, {
			method,
			path,
			query,
			body,
			sent,
			read: method === 'GET',
			long: options.long,
		});
		if (
			(answer.status === 204 && options.allow204) ||
			(options.allowEmpty && answer.value === undefined && !answer.unreadable)
		)
			return { ok: true, status: answer.status };
		let result: unknown;
		if (options.download) {
			const media = z
				.object({ download_link: z.string() })
				.safeParse(answer.value);
			const url = media.success ? media.data.download_link : undefined;
			if (
				typeof url !== 'string' ||
				!z.url({ protocol: /^https$/ }).safeParse(url).success
			)
				throw new Error('MeetGeek has not made this media file available.');
			const file = await downloadPublicFile(url, {
				maxBytes: mediaMaxBytes,
			}).catch((error: unknown) => {
				const scrub = errorRedactor([ctx.key, url], {});
				throw new Error(
					error instanceof Error
						? scrub(error.message)
						: 'Could not download the MeetGeek media.',
				);
			});
			result = toFileOutput(file.bytes, file.contentType, {
				filename: file.filename,
				maxBytes: mediaMaxBytes,
			});
		} else {
			result = cleanVendorOutput(answer.value);
		}
		const checked = output.safeParse(result);
		if (result !== undefined && checked.success) return checked.data;
		if (method === 'GET' || options.download)
			throw new Error(
				result === undefined
					? 'MeetGeek returned an empty response for a read that requires a body.'
					: 'MeetGeek returned an invalid response for this read.',
			);
		const checkedBody = z.json().safeParse(result);
		return {
			ok: true,
			status: answer.status,
			body: checkedBody.success ? checkedBody.data : undefined,
			warning: answer.unreadable
				? 'MeetGeek accepted the request, but its response body could not be read. Check the result before retrying.'
				: undefined,
		};
	};
	return {
		endpoint,
		input,
		output:
			(method === 'GET' || options.download) &&
			!options.allow204 &&
			!options.allowEmpty
				? output
				: z.union([output, ack]),
	};
}
