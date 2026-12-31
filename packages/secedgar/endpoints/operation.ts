import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { SecEdgarContext } from '../index';

/** Ties an operation's input, output, description and address together. */
export function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	input: I,
	output: O,
	route: (args: z.output<I>) => Request,
	/** Says what to check when a reply is empty, because a mistake in the request can look the same. */
	emptyNote?: (reply: z.output<O>) => string | undefined,
) {
	const endpoint: CorsairEndpoint<
		SecEdgarContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				`Invalid SEC EDGAR input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		const result = output.safeParse(await request(route(parsed.data), ctx.key));
		if (!result.success)
			throw new Error(
				`SEC EDGAR sent an unexpected reply at ${result.error.issues[0]?.path.join('.') || 'response'}.`,
			);
		const note = emptyNote?.(result.data);
		return note ? Object.assign({ note }, result.data) : result.data;
	};
	return { description, input, output, endpoint };
}
