import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { OpenFoodFactsContext } from '../index';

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
	/** `ask` is for a question that has to come first. */
	route: (
		args: z.output<I>,
		ask: (call: Request) => Promise<unknown>,
	) => Request | Promise<Request>,
	/** Says what to check when a reply is empty, because a mistake in the request can look the same. */
	emptyNote?: (reply: z.output<O>) => string | undefined,
) {
	const endpoint: CorsairEndpoint<
		OpenFoodFactsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			throw new Error(
				`Invalid Open Food Facts input at ${problem(parsed.error)}`,
			);
		}
		const ask = (call: Request) => request(call, ctx.key);
		const result = output.safeParse(await ask(await route(parsed.data, ask)));
		if (!result.success)
			throw new Error(
				`Open Food Facts sent an unexpected reply at ${result.error.issues[0]?.path.join('.') || 'response'}.`,
			);
		const note = emptyNote?.(result.data);
		return note ? Object.assign({ note }, result.data) : result.data;
	};
	return { description, input, output, endpoint };
}
