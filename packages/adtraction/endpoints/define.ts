import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { requestAdtraction } from '../client';
import type { AdtractionContext } from '../index';

type Options = {
	query?: readonly string[];
	optionalPath?: readonly string[];
	metadata?: readonly string[];
	replayable?: boolean;
	file?: { filename: string; contentType: string };
	body?: 'body';
};
const empty = z.object({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Method,
	route: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		AdtractionContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success) {
			const issues = parsed.error.issues.slice(0, 4).flatMap((issue) => {
				if (issue.code === 'invalid_union') {
					return issue.errors
						.flat()
						.slice(0, 4)
						.map((detail) => ({
							path: [...issue.path, ...detail.path],
							message:
								detail.code === 'unrecognized_keys'
									? 'Unknown fields.'
									: detail.message,
						}));
				}
				const accepted = issue.path.length
					? ''
					: ` Accepted fields: ${Object.keys(fields).join(', ')}.`;
				return [
					{
						path: issue.path,
						message:
							issue.code === 'unrecognized_keys'
								? `Unknown fields.${accepted}`
								: issue.message,
					},
				];
			});
			throw new Error(
				`Invalid Adtraction input. ${issues.map(({ path, message }) => `${path.join('.') || 'input'}: ${message}`).join(' ')}`,
			);
		}

		const values = parsed.data as Record<string, unknown>;
		const path = route
			.replace(/\{([\w-]+)\}/g, (_, field: string) => {
				if (
					values[field] === undefined &&
					options.optionalPath?.includes(field)
				)
					return '';
				const value = String(values[field]);
				if (value === '.' || value === '..')
					throw new Error('Invalid Adtraction path identifier.');
				return encodeURIComponent(value);
			})
			.replace(/\/{2,}/g, '/')
			.replace(/\/$/, '');
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = values[name];
			if (value !== undefined && value !== null) query.set(name, String(value));
		}
		const answer = await requestAdtraction(
			ctx.key,
			method,
			path,
			query,
			options.body ? values.body : undefined,
			values,
			method === 'GET' || options.replayable === true,
			options.metadata,
			options.file,
		);
		if (answer.value === undefined) return { ok: true, status: answer.status };
		const checked = output.safeParse(answer.value);
		if (checked.success) return checked.data;
		if (method !== 'GET' && !options.replayable)
			return { ok: true, status: answer.status, body: answer.value };
		throw new Error(
			'Adtraction returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
