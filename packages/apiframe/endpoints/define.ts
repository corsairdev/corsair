import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { requestApiframe } from '../client';
import type { ApiframeContext } from '../index';

type Verb = 'GET' | 'POST' | 'DELETE';
type Options = {
	query?: readonly string[];
	headers?: readonly string[];
	multipart?: 'upload' | 'training';
	body?: string;
	download?: true;
};

async function multipart(
	values: Record<string, unknown>,
	kind: 'upload' | 'training',
) {
	const form = new FormData();
	if (kind === 'upload') {
		const file = await resolveFileInput(FileInputSchema.parse(values.file), {
			maxBytes: 50 * 1024 * 1024,
		});
		form.append('file', file.file);
		return form;
	}
	const images = z.array(FileInputSchema).min(15).max(30).parse(values.images);
	for (const [field, value] of Object.entries(values)) {
		if (field === 'images' || value === undefined) continue;
		form.append(field, Array.isArray(value) ? value.join(',') : String(value));
	}
	// The official SDK appends each training file under the repeated images key.
	let totalBytes = 0;
	for (const image of images) {
		const file = await resolveFileInput(image, { maxBytes: 10_000_000 });
		totalBytes += file.file.size;
		if (totalBytes > 100_000_000)
			throw new Error('Apiframe training images exceed 100 MB combined.');
		form.append('images', file.file);
	}
	return form;
}

const empty = z.object({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		ApiframeContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid Apiframe input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? 'Unknown input fields. Accepted fields: ' +
								Object.keys(fields).join(', ') +
								'.'
							: `${issue.path.slice(0, 2).join('.') || 'input'}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{(\w+)\}/g, (_, name: string) => {
			const value = String(values[name]);
			if (value === '.' || value === '..')
				throw new Error('Invalid Apiframe identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = values[name];
			if (value !== undefined)
				query.set(name, Array.isArray(value) ? value.join(',') : String(value));
		}
		const headers = new Headers();
		for (const name of options.headers ?? []) {
			const value = values[name];
			if (value !== undefined) headers.set(name, String(value));
		}
		const body = options.multipart
			? await multipart(values, options.multipart)
			: options.body
				? values[options.body]
				: undefined;
		const answer = await requestApiframe(ctx, {
			headers,
			method,
			route,
			path: query.size ? `${path}?${query}` : path,
			body,
			values,
			resultPath: options.download
				? (values.resultPath as (string | number)[])
				: undefined,
		});
		if (answer.bodyUnavailable)
			return {
				ok: true,
				status: answer.status,
				body: {
					warning:
						'The provider accepted the request, but its response body could not be read. Check the provider before retrying.',
				},
			};
		if (answer.value === undefined) {
			if (method === 'GET' && answer.status !== 204)
				throw new Error('Apiframe returned an empty response for a read.');
			return { ok: true, status: answer.status };
		}
		const checked = output.safeParse(answer.value);
		if (checked.success) return checked.data;
		if (method !== 'GET')
			return { ok: true, status: answer.status, body: answer.value };
		throw new Error(
			'Apiframe returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
