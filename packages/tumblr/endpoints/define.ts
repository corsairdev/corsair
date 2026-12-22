import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { requestTumblr } from '../client';
import type { TumblrContext } from '../index';
import { postForm } from './uploads';

const empty = z.strictObject({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

type Options = {
	query?: readonly string[];
	body?: readonly string[];
	check?: (data: Record<string, unknown>) => string | undefined;
	oauth?: boolean;
	/** An optional field that ends the path: a post type, an avatar size. */
	suffix?: string;
	/** The answer is a redirect whose body names the target. */
	redirects?: boolean;
	/** The body's content can carry files. */
	uploads?: boolean;
};

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Method,
	route: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields);
	const outputSchema = z.union([output, empty, fallback]);
	const endpoint: CorsairEndpoint<
		TumblrContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		if (options.oauth && !ctx.key.startsWith('Bearer '))
			throw new AuthMissingError('tumblr', 'oauth_2');
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid Tumblr input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? `Unknown input fields. Accepted fields are ${Object.keys(fields).join(', ')}.`
							: `${String(issue.path[0] ?? 'input')}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		const failure = options.check?.(values);
		if (failure) throw new Error(failure);
		const routePath = route.replace(/\{([\w-]+)\}/g, (_, field: string) =>
			encodeURIComponent(String(values[field])),
		);
		const suffix = options.suffix && values[options.suffix];
		const path = suffix ? `${routePath}/${suffix}` : routePath;
		const query = new URLSearchParams();
		for (const field of options.query ?? []) {
			const value = values[field];
			if (value === undefined) continue;
			if (Array.isArray(value)) {
				for (const [index, item] of value.entries())
					query.append(
						field === 'tag' ? `tag[${index}]` : `${field}[]`,
						String(item),
					);
			} else if (typeof value === 'object') {
				for (const [key, item] of Object.entries(
					value as Record<string, readonly string[]>,
				))
					query.append(`${field}[${key}]`, item.join(','));
			} else query.set(field, String(value));
		}
		const body =
			options.body &&
			Object.fromEntries(
				options.body
					.filter((field) => values[field] !== undefined)
					.map((field) => [field, values[field]]),
			);
		const upload = options.uploads && body ? await postForm(body) : undefined;
		const res = await requestTumblr(method, path, query, ctx.key, {
			body: upload?.form ?? body,
			// Error messages are searched for what was sent, never for file bytes.
			sent: upload ? { ...values, content: upload.json.content } : values,
			redirects: options.redirects,
		});
		if (res.data === undefined) return { ok: true, status: res.status };
		const out = output.safeParse(res.data);
		if (out.success) return out.data;
		if (method !== 'GET')
			return { ok: true, status: res.status, body: res.data };
		throw new Error(
			'Tumblr returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: outputSchema };
}
