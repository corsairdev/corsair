import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { requestUnsplash } from '../client';
import { addCredits } from '../credit';
import type { UnsplashContext } from '../index';

const page = z.object({
	nextPage: z.number().optional(),
	lastPage: z.number().optional(),
	perPage: z.number().optional(),
	total: z.number().optional(),
});
const rate = z.object({
	limit: z.number().optional(),
	remaining: z.number().optional(),
});
const empty = z.strictObject({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Method,
	route: string,
	fields: S,
	output: O,
	options: {
		query?: readonly string[];
		body?: readonly string[];
		oauth?: boolean;
		pagination?: boolean;
		tracked?: boolean;
	},
) {
	const input = z.strictObject(fields);
	const dataSchema = z.object({
		data: output,
		rateLimit: rate,
		pagination: page.optional(),
	});
	const outputSchema = z.union([dataSchema, fallback, empty]);
	const endpoint: CorsairEndpoint<
		UnsplashContext,
		z.input<typeof input>,
		| {
				data: z.output<O>;
				rateLimit: z.output<typeof rate>;
				pagination?: z.output<typeof page>;
		  }
		| z.output<typeof fallback>
		| z.output<typeof empty>
	> = async (ctx, args) => {
		if (options.oauth && !ctx.key.startsWith('Bearer '))
			throw new AuthMissingError('unsplash', 'oauth_2');
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid Unsplash input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? `Unknown input fields. Accepted fields are ${Object.keys(fields).join(', ')}.`
							: `${String(issue.path[0] ?? 'input')}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		let routePath = route.replace(/\{(\w+)\}/g, (_, field: string) =>
			encodeURIComponent(String(values[field])),
		);
		let query = new URLSearchParams();
		if (options.tracked && typeof values.downloadLocation === 'string') {
			// Keep the query supplied with links.download_location.
			// https://help.unsplash.com/en/articles/2511258-guideline-triggering-a-download
			const location = new URL(values.downloadLocation);
			routePath = location.pathname;
			query = new URLSearchParams(location.search);
			for (const field of ['client_id', 'access_token', 'api_key'])
				query.delete(field);
		}
		for (const field of options.query ?? []) {
			const value = values[field];
			if (value !== undefined)
				query.set(
					field,
					Array.isArray(value) ? value.join(',') : String(value),
				);
		}
		const body =
			options.body &&
			Object.fromEntries(
				options.body
					.filter((field) => values[field] !== undefined)
					.map((field) => [field, values[field]]),
			);
		if (body && !Object.keys(body).length)
			throw new Error('Provide at least one field to update.');
		const response = await requestUnsplash(
			method,
			routePath,
			query,
			ctx.key,
			body,
			values,
			method === 'GET' && !options.tracked,
		);
		if (response.data === undefined)
			return { ok: true, status: response.status };
		// Managed sign-in runs on Corsair's Unsplash app, whatever appName says.
		const data = addCredits(
			response.data,
			ctx.options.authType === 'managed' ? 'corsair' : ctx.options.appName,
		);
		const out = output.safeParse(data);
		if (out.success)
			return {
				data: out.data,
				rateLimit: response.rateLimit,
				...(options.pagination ? { pagination: response.pagination } : {}),
			};
		if (method !== 'GET' || options.tracked)
			return { ok: true, status: response.status, body: data };
		throw new Error(
			'Unsplash returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: outputSchema };
}
