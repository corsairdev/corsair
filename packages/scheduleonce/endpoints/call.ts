import { asRecord, logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { ScheduleonceContext } from '..';
import { makeScheduleonceRequest } from '../client';
import { nextPageAfter } from './types';

type LogFields = Record<string, string | number | boolean | undefined>;

// An envelope plus the derived next-page cursor.
type ShapedList = Record<string, unknown>; // unknown: raw envelope fields.

export type ScheduleonceRequest = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	path: string;
	// Request bodies vary per operation, so they stay untyped here.
	body?: Record<string, unknown>; // unknown: per-operation payload.
	query?: Record<string, string | number | boolean | undefined>;
};

/**
 * Validates the input, sends the request, shapes and validates the response,
 * then logs the event. Inputs are not logged, because bookings and contacts
 * hold names, emails and phone numbers; `log` picks the safe fields.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: ScheduleonceContext,
	operation: { event: string; input: Input; output: Output },
	rawInput: unknown, // unknown: raw caller input, parsed below.
	toRequest: (parsed: z.output<Input>) => ScheduleonceRequest,
	options: {
		// Raw is the response body, undefined when there is none.
		shape?: (raw: unknown, parsed: z.output<Input>) => unknown; // unknown: validated by the output schema after.
		log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const request = toRequest(parsed);
	const raw = await makeScheduleonceRequest(request.path, ctx.key, {
		method: request.method,
		body: request.body,
		query: request.query,
	});
	const result = operation.output.parse(
		options.shape ? options.shape(raw, parsed) : raw,
	);

	await logEventFromContext(
		ctx,
		`scheduleonce.${operation.event}`,
		options.log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}

/**
 * Adds the derived next-page cursor to a list envelope. OnceHub's `Link`
 * response header is not reachable through corsair/http, so the cursor comes
 * from the last item's ID instead.
 */
export function listShape(
	// The raw response envelope, spread through with a cursor added.
	raw: unknown, // unknown: shaped into the operation's output below.
): ShapedList {
	const envelope = asRecord(raw) ?? {};
	return { ...envelope, nextPageAfter: nextPageAfter(envelope.data) };
}

/**
 * 204 answers no body; success is the 2xx itself, so an empty body becomes
 * `{deleted: true}`. The docs' redacted body, when it does appear, passes
 * through unchanged.
 */
export function removeShape(
	raw: unknown, // undefined when the response has no body.
): unknown {
	return raw ?? { deleted: true };
}

/**
 * The booking actions (cancel, no-show, request-reschedule, reassign) answer
 * `{ data: <booking> }` rather than the bare booking the reference shows
 * (live-checked 12-02). The booking is taken out of `data`; a bare booking
 * passes through unchanged.
 */
export function unwrapData(
	raw: unknown, // unknown: the response body, validated by the output schema after
): unknown {
	const envelope = asRecord(raw);
	if (envelope && envelope.id === undefined) {
		const inner = asRecord(envelope.data);
		if (inner) return inner;
	}
	return raw;
}
