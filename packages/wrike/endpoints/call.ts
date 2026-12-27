import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { WrikeContext } from '..';
import type { WrikeRequest } from '../client';
import {
	baseForHost,
	isWrikeFailure,
	makeWrikeRequest,
	WRIKE_API_BASE,
	WRIKE_HOSTS,
} from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/** What a sign-in adds to the context: the account's host, and a way to renew. */
type SignIn = {
	keys?: {
		get_host?: () => Promise<string | null>;
		set_host?: (host: string) => Promise<void>;
		get_access_token?: () => Promise<string | null>;
	};
	_refreshAuth?: () => Promise<string>;
};

function signInOf(ctx: WrikeContext): SignIn | undefined {
	const authType = ctx.options?.authType;
	return authType === 'oauth_2' || authType === 'managed'
		? // The key manager's type follows the auth type the caller chose.
			(ctx as SignIn)
		: undefined;
}

/**
 * An account lives on exactly one of Wrike's hosts, and nothing in a token says
 * which. A sign-in stores the host its token reply named. Without one, and for
 * a permanent token, the host is the plugin option.
 */
export async function resolveBase(ctx: WrikeContext): Promise<string> {
	const stored = await signInOf(ctx)?.keys?.get_host?.();
	if (stored) return baseForHost(stored);
	const host = ctx.options?.host ?? 'www';
	return `${WRIKE_HOSTS[host] ?? WRIKE_HOSTS.www}/api/v4`;
}

function isRefused(error: unknown): boolean {
	return isWrikeFailure(error) && error.status === 401;
}

/** The other Wrike host that knows this token, if there is one. */
async function findBase(
	key: string,
	tried: string,
): Promise<string | undefined> {
	const answers = await Promise.all(
		Object.values(WRIKE_HOSTS)
			.map((host) => `${host}/api/v4`)
			.filter((base) => base !== tried)
			.map((base) =>
				makeWrikeRequest(key, { method: 'GET', path: '/account' }, base).then(
					() => base,
					() => undefined,
				),
			),
	);
	return answers.find((base) => base !== undefined);
}

/**
 * Wrike answers the wrong host with the same 401 as a dead token. A sign-in
 * whose host was never stored, or belongs to an earlier account, is looked up
 * on the others, and the one that answers is kept.
 */
// unknown: the body is Wrike's until the operation's output schema parses it.
async function sendToAccount(
	ctx: WrikeContext,
	request: WrikeRequest,
): Promise<unknown> {
	const base = await resolveBase(ctx);
	try {
		return await makeWrikeRequest(ctx.key, request, base);
	} catch (error) {
		const signIn = signInOf(ctx);
		if (!signIn || !isRefused(error)) throw error;
		const found = await findBase(ctx.key, base);
		if (!found) throw error;
		// Someone may have signed in again meanwhile, on another host. Theirs stays.
		if ((await signIn.keys?.get_access_token?.()) === ctx.key)
			await signIn.keys?.set_host?.(new URL(found).hostname);
		return makeWrikeRequest(ctx.key, request, found);
	}
}

/**
 * Core renews a sign-in and repeats a read after a 401. A write is repeated
 * here, once: Wrike checks the token first, so a 401 means nothing ran.
 */
// unknown: see sendToAccount.
async function send(
	ctx: WrikeContext,
	request: WrikeRequest,
): Promise<unknown> {
	try {
		return await sendToAccount(ctx, request);
	} catch (error) {
		const renew = signInOf(ctx)?._refreshAuth;
		if (request.method === 'GET' || !renew || !isRefused(error)) throw error;
		return sendToAccount({ ...ctx, key: await renew() }, request);
	}
}

/**
 * Validates the input, sends the request, shapes and validates the response,
 * then logs the event. Wrike is a work-management system, so a task title and
 * description can name a client or a project, which is why `log` picks fields
 * rather than logging the object.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: WrikeContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => WrikeRequest,
	options: {
		// unknown: raw is the response body. The output schema validates
		// whatever this returns.
		shape?: (raw: unknown, parsed: z.output<Input>) => unknown;
		log?: (parsed: z.output<Input>, result: z.output<Output>) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const raw = await send(ctx, toRequest(parsed));
	const result = operation.output.parse(
		options.shape ? options.shape(raw, parsed) : raw,
	);

	await logEventFromContext(
		ctx,
		`wrike.${operation.event}`,
		options.log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}

/** Exported so the tests can assert the default base without a context. */
export const WRIKE_DEFAULT_BASE = WRIKE_API_BASE;
