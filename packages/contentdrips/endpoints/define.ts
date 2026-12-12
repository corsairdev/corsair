import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestContentdrips } from '../client';
import type { ContentdripsContext } from '../index';

type Verb = 'GET' | 'POST';
type Options = {
	omitActiveJobs?: true;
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
		ContentdripsContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid ContentDrips input. ${parsed.error.issues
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
		const path = route.replace('{jobId}', () =>
			encodeURIComponent(String(values.jobId)),
		);
		const body = options.body ? values[options.body] : undefined;
		const answer = await requestContentdrips(ctx, {
			method,
			path,
			body,
			values,
		});
		if (answer.value === undefined) return { ok: true, status: answer.status };
		const value =
			options.omitActiveJobs && answer.value && typeof answer.value === 'object'
				? { queue_stats: Reflect.get(answer.value, 'queue_stats') }
				: answer.value;
		const checked = output.safeParse(value);
		if (checked.success) return checked.data;
		if (method !== 'GET')
			return { ok: true, status: answer.status, body: answer.value };
		throw new Error(
			'ContentDrips returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
