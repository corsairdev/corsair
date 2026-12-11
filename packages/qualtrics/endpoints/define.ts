import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { requestQualtrics } from '../client';
import type { QualtricsContext } from '../index';

const empty = z.strictObject({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

type Options = {
	query?: readonly string[];
	body?: readonly string[];
	bodyField?: string;
	download?: boolean;
};

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Method,
	route: string,
	shape: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(shape);
	const outputSchema = z.union([output, empty, fallback]);
	const endpoint: CorsairEndpoint<
		QualtricsContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof fallback> | z.output<typeof empty>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success) {
			const reasons = parsed.error.issues
				.slice(0, 3)
				.map((issue) =>
					issue.code === 'unrecognized_keys'
						? `Unknown input fields. Accepted fields are ${Object.keys(shape).join(', ')}.`
						: `${String(issue.path[0] ?? 'input')}: ${issue.message}`,
				);
			throw new Error(`Invalid Qualtrics input. ${reasons.join(' ')}`);
		}
		const values = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{(\w+)\}/g, (_, field: string) =>
			encodeURIComponent(String(values[field])),
		);
		const query = new URLSearchParams();
		for (const field of options.query ?? []) {
			const value = values[field];
			if (value !== undefined) query.set(field, String(value));
		}
		let body: unknown;
		if (options.bodyField) body = values[options.bodyField];
		else if (options.body)
			body = Object.fromEntries(
				options.body
					.filter((field) => values[field] !== undefined)
					.map((field) => [field, values[field]]),
			);
		const sent = { ...values };
		sent.format = undefined;
		sent.Language = undefined;
		sent.ProjectCategory = undefined;
		sent.SurveyStatus = undefined;
		const res = await requestQualtrics(
			ctx.key,
			method,
			path,
			query,
			body,
			sent,
			options.download === true,
		);
		if (res.body === undefined) return { ok: true, status: res.status };
		const out = output.safeParse(res.body);
		if (out.success) return out.data;
		if (method !== 'GET')
			return { ok: true, status: res.status, body: res.body };
		throw new Error(
			'Qualtrics returned a response that does not match its documented format.',
		);
	};
	return { endpoint, input, output: outputSchema };
}
