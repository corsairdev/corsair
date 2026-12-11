import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestWhop } from '../client';
import type { WhopContext } from '../index';

type Verb = 'GET' | 'HEAD' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Options = {
	query?: readonly string[];
	commaQuery?: readonly string[];
	headers?: readonly string[];
	body?: string;
};

const empty = z.object({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

function validationPath(path: PropertyKey[]) {
	const record = path.findIndex(
		(field) =>
			field === 'metadata' ||
			field === 'attributes' ||
			field === 'checkout_styling',
	);
	return (record < 0 ? path : path.slice(0, record + 1)).join('.') || 'input';
}

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		WhopContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid Whop input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? 'Unknown input fields.'
							: `${validationPath(issue.path)}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{([\w-]+)\}/g, (_, field: string) => {
			const value = String(values[field]);
			if (value === '.' || value === '..')
				throw new Error('Invalid Whop path identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const v = values[name];
			if (v === undefined || v === null) continue;
			if (Array.isArray(v) && !options.commaQuery?.includes(name)) {
				for (const item of v) query.append(name, String(item));
			} else
				query.set(
					name,
					typeof v === 'object' && !Array.isArray(v)
						? JSON.stringify(v)
						: String(v),
				);
		}
		const headers = new Headers();
		for (const name of options.headers ?? []) {
			const value = values[name];
			if (value == null) continue;
			const headerValue = String(value);
			if (!/^[\x21-\x7e](?:[\x20-\x7e]*[\x21-\x7e])?$/.test(headerValue))
				throw new Error(
					`Invalid Whop input. ${name} must be nonempty printable ASCII without surrounding spaces.`,
				);
			headers.set(name, headerValue);
		}
		const body = options.body ? values[options.body] : undefined;
		const answer = await requestWhop(ctx, {
			method,
			path,
			query,
			headers,
			body,
			values,
		});
		if (answer.value === undefined) return { ok: true, status: answer.status };
		const checked = output.safeParse(answer.value);
		if (checked.success) return checked.data;
		if (method !== 'GET' && method !== 'HEAD')
			return { ok: true, status: answer.status, body: answer.value };
		throw new Error(
			'Whop returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
