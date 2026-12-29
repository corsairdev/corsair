import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestAlttextlab } from '../client';
import type { AlttextlabContext } from '../index';

type Verb = 'GET' | 'POST';
type Options = {
	body?: string;
};

const empty = z.object({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

function issuePath(path: PropertyKey[]) {
	const maps = new Set(['customFields']);
	const owner = path.findIndex(
		(part) => typeof part === 'string' && maps.has(part),
	);
	const visible =
		owner < 0
			? path
			: [...path.slice(0, owner + 1), '*', ...path.slice(owner + 2)];
	return visible.join('.') || 'input';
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
		AlttextlabContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid AltTextLab input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? 'Unknown input fields. Accepted fields: ' +
								Object.keys(fields).join(', ') +
								'.'
							: `${issuePath(issue.path)}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		const body = options.body ? values[options.body] : undefined;
		const answer = await requestAlttextlab(ctx, {
			method,
			route,
			path: route,
			body,
			values,
		});
		if (answer.bodyUnavailable)
			return {
				ok: true,
				status: answer.status,
				body: {
					warning:
						'The provider accepted the request, but its response body could not be read. Check the provider before retrying.',
				},
			};
		if (answer.value === undefined) return { ok: true, status: answer.status };
		const checked = output.safeParse(answer.value);
		if (checked.success) return checked.data;
		if (method !== 'GET')
			return { ok: true, status: answer.status, body: answer.value };
		throw new Error(
			'AltTextLab returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
