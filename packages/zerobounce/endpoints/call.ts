import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { ZeroBounceContext } from '..';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Validates the input, runs the request, validates the response, then logs
 * the event.
 *
 * Addresses, names and uploaded rows are personal data, so a log line carries
 * counts, domains, ids and results, never an address.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: ZeroBounceContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	// unknown: the response body; the output schema validates it.
	run: (parsed: z.output<Input>) => Promise<unknown>,
	log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields,
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const result = operation.output.parse(await run(parsed));
	await logEventFromContext(
		ctx,
		`zerobounce.${operation.event}`,
		log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}

// One or more DNS labels and a letter-only TLD, such as `zerobounce.net`.
const HOSTNAME =
	/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

/**
 * The domain half of an address, for a log line that leaves out the local
 * part. Anything that is not a hostname gives undefined, so text passed by
 * mistake never reaches the event log.
 */
export function domainOf(
	address: string | null | undefined,
): string | undefined {
	if (!address) return undefined;
	const at = address.lastIndexOf('@');
	const domain = (at === -1 ? address : address.slice(at + 1)).toLowerCase();
	return HOSTNAME.test(domain) ? domain : undefined;
}
