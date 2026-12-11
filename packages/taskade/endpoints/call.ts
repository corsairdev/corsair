import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { TaskadeContext } from '..';
import type { TaskadeRequest } from '../client';
import { makeTaskadeRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Validates the input, sends the request, validates the reply and logs an
 * event. The event holds ids and counts only, never task text, prompts or
 * secrets.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: TaskadeContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: caller input, parsed by the operation input schema before use.
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => TaskadeRequest,
	log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields,
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await makeTaskadeRequest(ctx.key, toRequest(parsed));
	const result = operation.output.parse(raw);

	await logEventFromContext(
		ctx,
		`taskade.${operation.event}`,
		log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}
