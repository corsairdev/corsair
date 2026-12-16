import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { requestGettyImages } from '../client';
import type { GettyImagesContext } from '../index';

const empty = z.strictObject({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

export const id = z.string().regex(/^[\w-]+$/);
type Options = {
	query?: readonly string[];
	headers?: readonly string[];
	bodyField?: string;
	oauth?: boolean;
	download?: boolean;
};

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Method,
	route: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields);
	const outputSchema = z.union([output, fallback, empty]);
	const endpoint: CorsairEndpoint<
		GettyImagesContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof fallback> | z.output<typeof empty>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid Getty Images input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? `Unknown input fields. Accepted fields are ${Object.keys(fields).join(', ')}.`
							: `${String(issue.path[0] ?? 'input')}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{([\w-]+)\}/g, (_, field: string) =>
			encodeURIComponent(String(values[field])),
		);
		const query = new URLSearchParams();
		for (const field of options.query ?? []) {
			const value = values[field];
			if (value !== undefined)
				query.set(
					field,
					Array.isArray(value) ? value.join(',') : String(value),
				);
		}
		const headers: Record<string, string> = {};
		for (const field of options.headers ?? [])
			if (typeof values[field] === 'string') headers[field] = values[field];
		const body = options.bodyField ? values[options.bodyField] : undefined;
		const result = await requestGettyImages(
			method,
			path,
			query,
			ctx.key,
			headers,
			body,
			values,
			options.download === true,
			options.oauth === true,
		);
		if (result.data === undefined) return { ok: true, status: result.status };
		const parsedOutput = output.safeParse(result.data);
		if (parsedOutput.success) return parsedOutput.data;
		if (method !== 'GET')
			return { ok: true, status: result.status, body: result.data };
		throw new Error(
			'Getty Images returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: outputSchema };
}
