import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Method } from '../client';
import { requestDribbble } from '../client';
import type { DribbbleContext } from '../index';

const page = z.object({
	nextPage: z.number().optional(),
	previousPage: z.number().optional(),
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
		file?: 'image' | 'file';
	},
) {
	const input = z.strictObject(fields);
	const dataSchema = z.object({ data: output, pagination: page.optional() });
	const outputSchema = z.union([dataSchema, fallback, empty]);
	const endpoint: CorsairEndpoint<
		DribbbleContext,
		z.input<typeof input>,
		| {
				data: z.output<O>;
				pagination?: z.output<typeof page>;
		  }
		| z.output<typeof empty>
		| z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid Dribbble input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? `Unknown input fields. Accepted fields are ${Object.keys(fields).join(', ')}.`
							: `${String(issue.path[0] ?? 'input')}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{(\w+)\}/g, (_, name: string) =>
			encodeURIComponent(String(values[name])),
		);
		const query = new URLSearchParams();
		for (const key of options.query ?? [])
			if (values[key] !== undefined) query.set(key, String(values[key]));
		const payload =
			options.body &&
			Object.fromEntries(
				options.body
					.filter((key) => values[key] !== undefined)
					.map((key) => [key, values[key]]),
			);
		let body: FormData | Record<string, unknown> | undefined = payload;
		if (options.file) {
			const isShot = options.file === 'image';
			const file = await resolveFileInput(values[options.file] as FileInput, {
				maxBytes: (isShot ? 8 : 10) * 1024 * 1024,
			});
			if (isShot && !/^image\/(?:gif|jpeg|png)$/i.test(file.contentType)) {
				if (!/\.(?:gif|jpe?g|png)$/i.test(file.filename))
					throw new Error('Dribbble shots require a GIF, JPG, or PNG image.');
			}
			const form = new FormData();
			form.append(options.file, file.file);
			for (const [key, value] of Object.entries(payload ?? {})) {
				if (Array.isArray(value))
					for (const item of value) form.append(`${key}[]`, String(item));
				else form.append(key, String(value));
			}
			body = form;
		} else if (payload && Object.keys(payload).length === 0)
			throw new Error('Provide at least one field to update.');
		const response = await requestDribbble(
			method,
			path,
			query,
			ctx.key,
			body,
			values,
		);
		if (response.data === undefined)
			return { ok: true, status: response.status };
		const out = output.safeParse(response.data);
		if (out.success)
			return {
				data: out.data,
				...(options.query ? { pagination: response.pagination } : {}),
			};
		if (method !== 'GET')
			return { ok: true, status: response.status, body: response.data };
		throw new Error(
			'Dribbble returned a response that does not match the documented shape.',
		);
	};
	return { endpoint, input, output: outputSchema };
}
