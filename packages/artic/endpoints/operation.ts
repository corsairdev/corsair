import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { ArticContext } from '../index';

/** Names the input and the reason. Keys that the caller made up are never repeated. */
function problem({ issues: [issue] }: z.ZodError) {
	if (!issue || issue.code === 'unrecognized_keys')
		return 'request: an input with this name does not exist';
	const reason = issue.code === 'invalid_key' ? issue.issues[0] : issue;
	return `${String(issue.path[0] ?? 'request')}: ${reason?.message ?? 'not accepted'}`;
}

/** Ties an operation's input, output, description and address together. */
export function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	input: I,
	output: O,
	route: (args: z.output<I>) => Request,
	/** Adds what the reply itself doesn't say, such as missing entries or why it is empty. */
	finish: (reply: z.output<O>, args: z.output<I>) => z.output<O> = (reply) =>
		reply,
) {
	const endpoint: CorsairEndpoint<
		ArticContext,
		z.input<I>,
		z.output<O>
	> = async ({ key }, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			throw new Error(
				`Invalid Art Institute of Chicago input at ${problem(parsed.error)}`,
			);
		}
		const result = output.safeParse(await request(route(parsed.data), key));
		if (!result.success)
			throw new Error(
				`Art Institute of Chicago sent an unexpected reply at ${result.error.issues[0]?.path.join('.') || 'response'}.`,
			);
		return finish(result.data, parsed.data);
	};
	return { description, input, output, endpoint };
}
