import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestPushinator } from '../client';
import type { PushinatorContext } from '../index';

type Verb = 'GET' | 'POST' | 'PUT' | 'DELETE';
type Options = {
	body?: string;
};

const empty = z.object({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		PushinatorContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid Pushinator input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? 'Unknown input fields. Accepted fields: ' +
								Object.keys(fields).join(', ') +
								'.'
							: `${issue.path.join('.') || 'input'}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		const path = route.replace('{channelId}', () =>
			encodeURIComponent(String(values.channelId)),
		);
		const body = options.body ? values[options.body] : undefined;
		const answer = await requestPushinator(ctx, {
			method,
			path,
			route,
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
			'Pushinator returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
