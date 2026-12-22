import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { IpinfoContext } from '..';
import type { IpinfoRequest } from '../client';
import { makeIpinfoRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Validates input, sends the HTTP request, shapes and validates the response,
 * and records a safe telemetry event without logging secrets or sensitive data.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: IpinfoContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: caller input, parsed by the operation input schema before use.
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => IpinfoRequest,
	options: {
		// unknown: the raw response, reshaped here and validated by the output schema next.
		shape?: (raw: unknown, parsed: z.output<Input>) => unknown;
		log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await makeIpinfoRequest(ctx.key, toRequest(parsed));
	const result = operation.output.parse(
		options.shape ? options.shape(raw, parsed) : raw,
	);

	await logEventFromContext(
		ctx,
		`ipinfo.${operation.event}`,
		options.log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}
