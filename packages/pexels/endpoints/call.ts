import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { PexelsContext } from '..';
import type { PexelsRequest } from '../client';
import { makePexelsRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Validates the input, sends the request, validates the response, then logs
 * the event. Search queries are safe to log.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: PexelsContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => PexelsRequest,
	options: {
		// unknown: raw is the response body. The output schema validates
		// whatever this returns.
		shape?: (
			raw: unknown,
			parsed: z.output<Input>,
		) => unknown | Promise<unknown>;
		log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await makePexelsRequest(ctx.key, toRequest(parsed));
	const result = operation.output.parse(
		options.shape ? await options.shape(raw, parsed) : raw,
	);

	await logEventFromContext(
		ctx,
		`pexels.${operation.event}`,
		options.log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}

/**
 * Every Pexels record calls its own id `id`, so a caller holding a search
 * result passes that. It stands in for the named id here, and a number may
 * come as text.
 */
export function withId<Name extends 'photoId' | 'videoId' | 'collectionId'>(
	name: Name,
	// unknown: raw caller input, validated afterwards by the input schema.
	input: unknown,
): unknown {
	if (!input || typeof input !== 'object') return input;
	const given: Record<string, unknown> = { ...input };
	const id = given[name] ?? given.id;
	const isNumber = name !== 'collectionId';
	return {
		...given,
		[name]:
			isNumber && typeof id === 'string' && /^\d+$/.test(id) ? Number(id) : id,
	};
}

/**
 * Encodes one path segment. `encodeURIComponent` leaves `.` and `..` as
 * they are, and URL parsing would resolve them into another route, so those
 * are refused.
 */
export function segment(value: string): string {
	if (value === '.' || value === '..') {
		throw new Error(`Pexels: "${value}" is not a valid id`);
	}
	return encodeURIComponent(value);
}
