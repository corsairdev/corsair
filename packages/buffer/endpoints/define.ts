import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Operation } from '../client';
import { requestBuffer } from '../client';
import type { BufferContext } from '../index';

const empty = z.object({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });
const unavailable = empty.extend({ bodyUnavailable: z.literal(true) });

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	_method: 'POST',
	field: string,
	fields: S,
	output: O,
	operation: Operation,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		BufferContext,
		z.input<typeof input>,
		| z.output<O>
		| z.output<typeof empty>
		| z.output<typeof fallback>
		| z.output<typeof unavailable>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success) {
			const issues = parsed.error.issues
				.slice(0, 3)
				.map((issue) =>
					issue.code === 'unrecognized_keys'
						? 'Unknown variable fields.'
						: `${issue.path.join('.') || 'variables'}: ${issue.message}`,
				);
			throw new Error(`Invalid Buffer input. ${issues.join(' ')}`);
		}
		const { value, status, body, bodyUnavailable } = await requestBuffer(
			ctx.key,
			field,
			operation,
			parsed.data as Record<string, unknown>,
		);
		if (bodyUnavailable) return { ok: true, status, bodyUnavailable: true };
		const matched = output.safeParse(value);
		if (matched.success) return matched.data;
		if (body === undefined) return { ok: true, status };
		if (!operation.read) return { ok: true, status, body };
		throw new Error(
			'Buffer returned a response that does not match the selected fields.',
		);
	};
	return {
		endpoint,
		input,
		output: z.union([output, unavailable, fallback, empty]),
	};
}
