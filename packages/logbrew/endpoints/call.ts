import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { LogBrewContext } from '..';
import type { LogBrewQuery } from '../client';
import { makeLogBrewRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * Parses the input, sends one GET, parses the response with the operation's
 * output schema, then logs the event. Log messages, issue titles and span
 * attributes carry application data, so `log` records IDs and counts only.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: LogBrewContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => {
		path: string;
		query?: LogBrewQuery;
	},
	log: (parsed: z.output<Input>, result: z.output<Output>) => LogFields,
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const { path, query } = toRequest(parsed);
	const raw = await makeLogBrewRequest(path, ctx.key, query);
	const result = operation.output.parse(raw);

	await logEventFromContext(
		ctx,
		`logbrew.${operation.event}`,
		log(parsed, result),
		'completed',
	);
	return result;
}

/** The project and signal filters every list route shares. */
export function scopeQuery(input: {
	project_id?: string;
	project_ids?: string[];
	service_name?: string;
	release?: string;
	environment?: string;
	since?: string;
	until?: string;
	limit?: number;
}): LogBrewQuery {
	return {
		project_id: input.project_id,
		project_ids: input.project_ids?.join(','),
		service_name: input.service_name,
		release: input.release,
		environment: input.environment,
		since: input.since,
		until: input.until,
		limit: input.limit,
	};
}

/**
 * Lists always ask for cursor pages, so every list returns `next_cursor`.
 * LogBrew takes each cursor field back with a `cursor_` prefix.
 */
export function cursorQuery(
	cursor: Record<string, string> | null | undefined,
): LogBrewQuery {
	const fields = Object.entries(cursor ?? {}).map(([name, value]) => [
		`cursor_${name}`,
		value,
	]);
	return { pagination: 'cursor', ...Object.fromEntries(fields) };
}
