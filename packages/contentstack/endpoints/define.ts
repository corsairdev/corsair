import type { CorsairEndpoint } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { requestContentstack } from '../client';
import type { ContentstackContext } from '../index';
import { upload } from './shapes';

const empty = z.strictObject({ ok: z.literal(true), status: z.number() });
const unrecognized = z.strictObject({
	ok: z.literal(true),
	status: z.number(),
	body: z.unknown(),
});

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: 'GET' | 'POST' | 'PUT' | 'DELETE',
	route: string,
	shape: S,
	output: O,
	options: {
		query: readonly string[];
		body?: readonly string[];
		multipart?: boolean;
		headers?: Record<string, string>;
		check?: (values: Record<string, unknown>) => string | undefined;
	},
) {
	const input = z.strictObject(shape);
	const outputSchema = z.union([output, empty, unrecognized]);
	const endpoint: CorsairEndpoint<
		ContentstackContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof unrecognized>
	> = async (ctx, inputValue) => {
		const parsed = input.safeParse(inputValue ?? {});
		if (!parsed.success) {
			const reasons = parsed.error.issues.slice(0, 3).map((issue) => {
				if (issue.code === 'unrecognized_keys')
					return `Unknown input fields. Accepted fields are ${Object.keys(shape).join(', ')}.`;
				const path = issue.path.length ? String(issue.path[0]) : 'input';
				return `${path}: ${issue.message}`;
			});
			throw new Error(`Invalid Contentstack input. ${reasons.join(' ')}`);
		}
		const values = parsed.data as Record<string, unknown>;
		const failure = options.check?.(values);
		if (failure) throw new Error(failure);
		const path = route.replace(/\{(\w+)\}/g, (_, key: string) =>
			encodeURIComponent(String(values[key])),
		);
		const query = new URLSearchParams();
		for (const name of options.query) {
			const value = values[name];
			if (value === undefined) continue;
			if (Array.isArray(value))
				for (const item of value) query.append(name, String(item));
			else
				query.set(
					name,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
		}
		let body: FormData | Record<string, unknown> | undefined;
		if (options.multipart) {
			const { file, ...properties } = upload.parse(values.asset);
			const resolved = await resolveFileInput(file);
			const form = new FormData();
			form.append('asset[upload]', resolved.file);
			for (const [name, value] of Object.entries(properties))
				if (value !== undefined) form.append(`asset[${name}]`, value);
			body = form;
		} else if (options.body) {
			const payload = Object.fromEntries(
				options.body
					.filter((name) => values[name] !== undefined)
					.map((name) => [name, values[name]]),
			);
			if (Object.keys(payload).length) body = payload;
		}
		const branch =
			typeof values.branch === 'string' ? values.branch : undefined;
		const ret = await requestContentstack(
			ctx.key,
			method,
			path,
			query,
			branch,
			options.headers ?? {},
			body,
			values,
		);
		if (ret.body === undefined) return { ok: true, status: ret.status };
		const result = output.safeParse(ret.body);
		if (result.success) return result.data;
		if (method !== 'GET')
			return { ok: true, status: ret.status, body: ret.body };
		throw new Error(
			'Contentstack returned a response that does not match the documented shape.',
		);
	};
	return { endpoint, input, output: outputSchema };
}

export function checkDeletion(values: Record<string, unknown>) {
	if (
		Number(Boolean(values.locale)) +
			Number(Boolean(values.delete_all_localized)) +
			Number(Boolean(values.entry)) >
		1
	)
		return 'Use one of locale, delete_all_localized, or entry.locales.';
}
