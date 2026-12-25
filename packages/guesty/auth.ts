import { createHash, randomUUID } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

/** What the key builder hands over: the app of the account, and the last token. */
export type Credential = {
	clientId: string;
	clientSecret: string;
	saved?: string;
};
type Grant = { app: string; token: string; since: number; until: number };
export type TokenStore = {
	key: string;
	keys?: {
		get_refresh_token?: () => Promise<string | null | undefined>;
		// What it resolves with depends on the database, and is not used.
		set_refresh_token?: (value: string) => Promise<unknown>;
	};
};

// Guesty gives an app five tokens in 24 hours, and each one lasts 24 hours. One
// is made at a time and kept with the account, so other processes use it too.
// This map only saves a read, and joins calls that need a token at once.
const grants = new Map<string, Promise<Grant>>();
const MINUTE = 60_000;

// The saved text is our own JSON. A value someone typed there is ignored.
function readSaved(text: string | null | undefined, app: string) {
	try {
		const grant = JSON.parse(text ?? '') as Partial<Grant> | null;
		return grant?.app === app &&
			typeof grant.token === 'string' &&
			typeof grant.since === 'number' &&
			typeof grant.until === 'number'
			? (grant as Grant)
			: undefined;
	} catch {
		return;
	}
}

async function issue(app: string, credential: Credential): Promise<Grant> {
	const response = await fetch('https://open-api.guesty.com/oauth2/token', {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			scope: 'open-api',
			client_id: credential.clientId,
			client_secret: credential.clientSecret,
		}),
		redirect: 'manual',
		signal: AbortSignal.timeout(20_000),
	}).catch(() => {
		throw new Error('Guesty sign-in connection failed.');
	});
	// OAuth names these fields. Each one is checked before it is used.
	const data = (await response.json().catch(() => null)) as {
		access_token?: string;
		expires_in?: number;
		error?: string;
	} | null;
	if (!response.ok) {
		// A wrong client ID or secret is a sign-in failure, whatever status it has.
		const refused =
			[400, 401, 403].includes(response.status) &&
			data?.error !== 'invalid_scope';
		const status = refused ? 401 : response.status;
		const wait = Number(
			response.headers.get('retry-after') ??
				response.headers.get('ratelimit-reset'),
		);
		throw new ApiError(
			{ method: 'POST', url: 'sign-in' },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: 'sign-in',
				body: {},
			},
			'Guesty sign-in failed with ' +
				status +
				'. ' +
				(refused
					? 'Check the client ID and the client secret.'
					: status === 429
						? 'Guesty gives an app five tokens in 24 hours, and they are used up.'
						: 'Try again later.'),
			{ retryAfter: wait > 0 ? wait * 1000 : undefined },
		);
	}
	const token = data?.access_token;
	if (typeof token !== 'string' || !token || /[^!-~]/.test(token))
		throw new Error('Guesty sign-in returned no token.');
	const since = Date.now();
	return {
		app,
		token,
		since,
		until: since + (Number(data?.expires_in) || 86_400) * 1000,
	};
}

// A call can go on when the save fails. The next one tries to save it again.
const keep = (ctx: TokenStore, grant: Grant) =>
	ctx.keys?.set_refresh_token?.(JSON.stringify(grant)).catch(() => undefined);

// Processes that start together would each use up one of the five tokens. The
// account field they all read is the only thing they share, so whoever wants to make
// one first writes its name there, waits a moment and goes on if the name is still
// its own. The others wait for the token.
type Claim = { app: string; claim: string; at: number };
const CLAIM_LASTS = 30_000;
const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));
function readClaim(text: string | null | undefined, app: string) {
	try {
		const claim = JSON.parse(text ?? '') as Partial<Claim> | null;
		return claim?.app === app &&
			typeof claim.claim === 'string' &&
			typeof claim.at === 'number' &&
			Math.abs(Date.now() - claim.at) < CLAIM_LASTS
			? claim.claim
			: undefined;
	} catch {
		return;
	}
}
async function tokenOfAnother(
	{ keys }: TokenStore,
	app: string,
	mine: string,
	usable: (grant?: Grant) => boolean | undefined,
): Promise<Grant | undefined> {
	const { get_refresh_token: read, set_refresh_token: write } = keys ?? {};
	if (!read || !write) return;
	for (let turn = 0; turn < 100; turn++) {
		const text = await read().catch(() => undefined);
		const grant = readSaved(text, app);
		if (usable(grant)) return grant;
		const claim = readClaim(text, app);
		if (claim === mine) return;
		if (!claim) {
			const saved = await write(
				JSON.stringify({ app, claim: mine, at: Date.now() } satisfies Claim),
			).then(
				() => true,
				() => false,
			);
			// Without a place to write there is nobody to agree with.
			if (!saved) return;
		}
		await pause(300);
	}
	throw new Error('Guesty sign-in is taking too long. Try again in a minute.');
}

/** The token to use now. `refused` is one that Guesty has just turned down. */
export async function accessToken(
	ctx: TokenStore,
	refused?: string,
): Promise<string | undefined> {
	// Made by the key builder in index.ts.
	const credential = JSON.parse(ctx.key) as Credential;
	const { clientId, clientSecret, saved } = credential;
	if (![clientId, clientSecret].every((v) => v && !/[^!-~]/.test(v)))
		throw new AuthMissingError('guesty', 'api_key');
	const app = createHash('sha256')
		.update(JSON.stringify([clientId, clientSecret]))
		.digest('hex');
	const usable = (grant?: Grant) =>
		grant && grant.until > Date.now() + 5 * MINUTE && grant.token !== refused;
	const running = grants.get(app);
	const known = await running?.catch(() => undefined);
	if (known && usable(known)) {
		// An earlier save failed if the account has none that works.
		if (!refused && !usable(readSaved(saved, app))) await keep(ctx, known);
		return known.token;
	}
	// Another process may have stored a newer one since this call began.
	const stored = readSaved(
		refused
			? await ctx.keys?.get_refresh_token?.().catch(() => undefined)
			: saved,
		app,
	);
	if (stored && usable(stored)) {
		grants.set(app, Promise.resolve(stored));
		return stored.token;
	}
	// A young token that is refused won't get better with a new one, and would
	// use up the five.
	const age = Date.now() - ((known ?? stored)?.since ?? 0);
	if (refused && age < 60 * MINUTE) return;
	const current = grants.get(app);
	if (current && current !== running) return (await current).token;
	const mine = randomUUID();
	const next = tokenOfAnother(ctx, app, mine, usable).then(
		(grant) => grant ?? issue(app, credential),
	);
	if (grants.size >= 256) grants.delete(grants.keys().next().value!);
	grants.set(app, next);
	try {
		const grant = await next;
		await keep(ctx, grant);
		return grant.token;
	} catch (error) {
		if (grants.get(app) === next) grants.delete(app);
		// Nobody has to wait for a sign-in that failed.
		const left = await ctx.keys?.get_refresh_token?.().catch(() => undefined);
		if (readClaim(left, app) === mine)
			await ctx.keys?.set_refresh_token?.('{}').catch(() => undefined);
		throw error;
	}
}
