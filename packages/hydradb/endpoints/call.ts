import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { HydraDbContext } from '..';
import type { HydraDbRequest } from '../client';
import { makeHydraDbRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Validates the input, sends the request, and validates the response (the
 * envelope is unwrapped inside makeHydraDbRequest), then logs the event.
 * Inputs are not logged, because contexts carry user content; `log` picks
 * the safe fields.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: HydraDbContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => HydraDbRequest,
	options: {
		log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await makeHydraDbRequest(ctx.key, toRequest(parsed));
	const result = operation.output.parse(raw);

	await logEventFromContext(
		ctx,
		`hydradb.${operation.event}`,
		options.log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}
