import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { LovableContext } from '..';
import type { LovableRequest } from '../client';
import { makeLovableRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Validates input, calls Lovable, validates the response, then logs ids and
 * counts. `rawInput` is `unknown` because it is what the caller passed and is
 * parsed here first; `shape` sees the unparsed response, which the output
 * schema checks right after. Request bodies and response payloads are not
 * logged: project names, emails, PII quotes, and embed URLs stay out of the
 * event.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: LovableContext,
	operation: { event: string; input: Input; output: Output },
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => LovableRequest,
	options: {
		shape?: (raw: unknown, parsed: z.output<Input>) => unknown;
		log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await makeLovableRequest(ctx.key, toRequest(parsed));
	const result = operation.output.parse(
		options.shape ? options.shape(raw, parsed) : raw,
	);

	await logEventFromContext(
		ctx,
		`lovable.${operation.event}`,
		options.log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}
