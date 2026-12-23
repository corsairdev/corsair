import { logEventFromContext } from 'corsair/core';
import type { BrevoQuery } from '../client';
import { makeBrevoRequest } from '../client';
import type { BrevoContext } from '../index';

type Call = {
	/** Operation path, as it is logged: brevo.<name>. */
	name: string;
	path: string;
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	query?: BrevoQuery;
	/** Already checked by the operation's input schema; its shape differs per call. */
	body?: unknown;
	/** What to log. Ids only: no addresses, names or message content. */
	log?: Record<string, string | number | number[] | undefined>;
};

// The reply is unknown until the operation's schema has parsed it.
type Output<T> = { parse: (reply: unknown) => T };

/** Sends one call, parses the reply with `output` and logs the event. */
export async function callBrevo<T>(
	ctx: BrevoContext,
	output: Output<T>,
	{
		name,
		path,
		method = 'GET',
		query,
		body,
		log = {},
		done = () => true,
	}: Call & {
		/** false when a 2xx reply says nothing was done. Logged as failed. */
		done?: (response: T) => boolean;
	},
): Promise<T> {
	const raw = await makeBrevoRequest<unknown>(path, ctx.key, {
		method,
		query,
		body,
		requireJson: true,
	});
	const response = output.parse(raw);
	await logEventFromContext(
		ctx,
		`brevo.${name}`,
		log,
		done(response) ? 'completed' : 'failed',
	);
	return response;
}

/**
 * For the calls Brevo answers with an empty 201 or 204. The status is the whole
 * answer: a failure throws in the client. A body Brevo starts to send later is
 * ignored, because the change has already been made.
 */
export async function runBrevo<T>(
	ctx: BrevoContext,
	output: Output<T>,
	{ name, path, method = 'GET', query, body, log = {} }: Call,
): Promise<T> {
	await makeBrevoRequest<unknown>(path, ctx.key, { method, query, body });
	const response = output.parse({ success: true });
	await logEventFromContext(ctx, `brevo.${name}`, log, 'completed');
	return response;
}
