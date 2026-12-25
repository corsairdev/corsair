import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { ClinicalTrialsContext } from '../index';

/** Ties an operation's input, output, description and address together. */
export function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	input: I,
	output: O,
	route: (args: z.output<I>) => Request,
	/** Says what to check when a reply is empty, because a mistake in the request can look the same. */
	emptyNote?: (reply: z.output<O>, args: z.output<I>) => string | undefined,
) {
	const endpoint: CorsairEndpoint<
		ClinicalTrialsContext,
		z.input<I>,
		z.output<O>
	> = async (_ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				`Invalid ClinicalTrials.gov input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		const result = output.safeParse(await request(route(parsed.data)));
		if (!result.success)
			throw new Error(
				`ClinicalTrials.gov sent an unexpected reply at ${result.error.issues[0]?.path.join('.') || 'response'}.`,
			);
		const note = emptyNote?.(result.data, parsed.data);
		return note ? Object.assign({ note }, result.data) : result.data;
	};
	return { description, input, output, endpoint };
}
