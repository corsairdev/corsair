import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { FraudLabsProContext } from '..';
import type { FraudLabsProRequest } from '../client';
import { makeFraudLabsProRequest } from '../client';

type LogFields = Record<string, string | number | boolean | null | undefined>;

/**
 * Validates the input, sends the request, validates the response, then logs
 * the event. Inputs are never logged because they hold emails, IPs, names,
 * phones, addresses, card BINs, and OTPs. `log` supplies the safe fields.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: FraudLabsProContext,
	operation: { event: string; input: Input; output: Output },
	rawInput: unknown, // unknown: raw caller input, parsed by the operation input schema.
	toRequest: (parsed: z.output<Input>) => FraudLabsProRequest,
	options: {
		log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await makeFraudLabsProRequest(ctx.key, toRequest(parsed));
	const result = operation.output.parse(raw);

	await logEventFromContext(
		ctx,
		`fraudlabspro.${operation.event}`,
		options.log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}
