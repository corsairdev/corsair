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
	body?: unknown;
	/** What to log. Ids only: no addresses, names or message content. */
	log?: Record<string, unknown>;
};

/** Sends one call, parses the reply with `output` and logs the event. */
export async function callBrevo<T>(
	ctx: BrevoContext,
	output: { parse: (value: unknown) => T },
	{ name, path, method = 'GET', query, body, log = {} }: Call,
): Promise<T> {
	const raw = await makeBrevoRequest<unknown>(path, ctx.key, {
		method,
		query,
		body,
	});
	const response = output.parse(raw);
	await logEventFromContext(ctx, `brevo.${name}`, log, 'completed');
	return response;
}

/** For the calls Brevo answers with an empty 201 or 204. */
export async function runBrevo(
	ctx: BrevoContext,
	call: Call,
): Promise<{ success: boolean }> {
	return callBrevo(ctx, { parse: () => ({ success: true }) }, call);
}
