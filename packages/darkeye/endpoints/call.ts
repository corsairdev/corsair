import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { DarkEyeContext } from '..';
import type { DarkEyeRequest } from '../client';
import { makeDarkEyeRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Validates the input, sends the request with the product key the binder
 * resolved into `ctx.key`, validates the response, then logs the event.
 *
 * `log` picks its fields rather than logging the operands: a Breach House
 * search term is whatever an analyst is investigating, so only the per-source
 * totals are logged, never the query itself.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: DarkEyeContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => DarkEyeRequest,
	options: {
		log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await makeDarkEyeRequest(ctx.key, toRequest(parsed));
	const result = operation.output.parse(raw);

	await logEventFromContext(
		ctx,
		`darkeye.${operation.event}`,
		options.log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}
