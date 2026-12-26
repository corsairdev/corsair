import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { MnemoverseContext } from '..';
import type { MnemoverseRequest } from '../client';
import { makeMnemoverseRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Validates the input, sends the request, validates the response, then logs
 * the event. Inputs and outputs are not logged as they are: memories, queries,
 * domains and metadata hold user text. `log` picks counts and flags only.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: MnemoverseContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => MnemoverseRequest,
	log: (parsed: z.output<Input>, result: z.output<Output>) => LogFields,
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await makeMnemoverseRequest(ctx.key, toRequest(parsed));
	const result = operation.output.parse(raw);

	await logEventFromContext(
		ctx,
		`mnemoverse.${operation.event}`,
		log(parsed, result),
		'completed',
	);
	return result;
}
