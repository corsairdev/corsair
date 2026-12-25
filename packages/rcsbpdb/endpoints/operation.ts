import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { RcsbPdbContext } from '../index';

/** Ties an operation's input, output, description and address together. */
export function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	input: I,
	output: O,
	route: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		RcsbPdbContext,
		z.input<I>,
		z.output<O>
	> = async (_ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				`Invalid RCSB Protein Data Bank input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		const result = output.safeParse(await request(route(parsed.data)));
		if (!result.success)
			throw new Error(
				`RCSB Protein Data Bank sent an unexpected reply at ${result.error.issues[0]?.path.join('.') || 'response'}.`,
			);
		return result.data;
	};
	return { description, input, output, endpoint };
}
