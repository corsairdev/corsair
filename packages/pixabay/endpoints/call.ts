import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { PixabayContext } from '..';
import type { PixabayRequest } from '../client';
import { makePixabayRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Validates the input, sends the request, reads the answer with the vendor's
 * schema, shapes it, validates that, then logs the event. Only ids and counts
 * are logged, never the search or a link.
 */
export async function call<
	Input extends z.ZodType,
	Wire extends z.ZodType,
	Output extends z.ZodType,
>(
	ctx: PixabayContext,
	operation: { event: string; input: Input; wire: Wire; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	steps: {
		request: (parsed: z.output<Input>) => PixabayRequest;
		// unknown: the output schema validates whatever this returns.
		shape: (
			wire: z.output<Wire>,
			parsed: z.output<Input>,
		) => unknown | Promise<unknown>;
		log: (parsed: z.output<Input>, result: z.output<Output>) => LogFields;
	},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await makePixabayRequest(ctx.key, steps.request(parsed));
	const result = operation.output.parse(
		await steps.shape(operation.wire.parse(raw), parsed),
	);
	await logEventFromContext(
		ctx,
		`pixabay.${operation.event}`,
		steps.log(parsed, result),
		'completed',
	);
	return result;
}
