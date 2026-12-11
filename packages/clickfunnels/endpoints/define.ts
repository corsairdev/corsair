import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { requestClickFunnels } from '../client';
import type { ClickFunnelsContext } from '../index';

type Options = {
	parameters?: Readonly<
		Record<string, { wire: string; in: 'query' | 'header' }>
	>;
	body?: boolean;
	account?: boolean;
	paginated?: boolean;
};
function append(query: URLSearchParams, name: string, value: unknown) {
	if (value === undefined || value === null) return;
	if (Array.isArray(value)) {
		for (const item of value)
			append(query, name.endsWith('[]') ? name : name + '[]', item);
	} else if (typeof value === 'object') {
		for (const [key, item] of Object.entries(value))
			append(query, `${name}[${key}]`, item);
	} else {
		query.append(name, String(value));
	}
}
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
		ClickFunnelsContext,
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
				`Invalid ClickFunnels input. ${issues.map(({ path, message }) => `${path.join('.') || 'input'}: ${message}`).join(' ')}`,
			);
		}

		const values = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{([\w-]+)\}/g, (_, field: string) => {
			const value = String(values[field]);
			if (value === '.' || value === '..')
				throw new Error('Invalid ClickFunnels path identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		const headers = new Headers();
		for (const [param, spec] of Object.entries(options.parameters ?? {})) {
			const value = values[param];
			if (spec.in === 'query') append(query, spec.wire, value);
			else if (value !== undefined) headers.set(spec.wire, String(value));
		}
		const answer = await requestClickFunnels(
			ctx,
			method,
			path,
			query,
			headers,
			options.body ? values.body : undefined,
			values,
			options.account === true,
		);
		if (answer.value === undefined) return { ok: true, status: answer.status };
		const checked = output.safeParse(
			options.paginated
				? { data: answer.value, nextCursor: answer.nextCursor }
				: answer.value,
		);
		if (checked.success) return checked.data;
		if (method !== 'GET')
			return { ok: true, status: answer.status, body: answer.value };
		throw new Error(
			'ClickFunnels returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
