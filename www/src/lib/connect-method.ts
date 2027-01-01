import type { IntegrationAuthType } from '@/lib/integrations-catalog.types';
import { signInTools } from '@/lib/sign-in-tools';

/**
 * How someone who signs up today connects an app. The page, its Step 1, its
 * "Do I need API keys?" answer and its meta description all come from this, so
 * they can't disagree: before, the FAQ promised one-click sign-in from a static
 * list while Corsair's sign-in app for the same app was off in production, and
 * most people who left at a connect page had met a key form they didn't expect.
 */
export type ConnectMethod =
	/** Corsair's own sign-in app is on: sign in to the app and approve. */
	| 'one_click'
	/** That sign-in is on and a key works too, but each runs different tools (Garmin). */
	| 'one_click_or_key'
	/** Runs on Corsair's own account, paid with credits: nothing from the vendor. */
	| 'corsair_account'
	/** Runs on Corsair's own account and costs no credits, with a limit on calls (Pexels). */
	| 'corsair_account_free'
	/** Its public data needs no key and no sign-in (Wikipedia). */
	| 'no_key'
	/** Runs without a key, though people mostly want their own things in it (Zotero). */
	| 'key_optional'
	/** No key and no account, but the service wants to know who calls (SEC EDGAR). */
	| 'contact'
	| 'api_key'
	| 'bot_token'
	/** The person registers their own OAuth app and pastes its client ID and secret. */
	| 'own_oauth_app'
	| 'nothing';

/** Hub's GET /v1/public/connect-methods, as sets. Null when Hub couldn't be asked. */
export type ConnectMethodsIndex = {
	oneClick: ReadonlySet<string>;
	corsairAccount: ReadonlySet<string>;
	/** Those of corsairAccount that cost no credits. Empty from a Hub that doesn't say. */
	free: ReadonlySet<string>;
	/** Run with no key at all, and run without one but take it. Empty from a Hub that doesn't say. */
	noKey: ReadonlySet<string>;
	keyOptional: ReadonlySet<string>;
} | null;

/** Hub's body, checked field by field: anything else reads as unknown. */
export function readConnectMethods(body: unknown): ConnectMethodsIndex {
	if (!body || typeof body !== 'object') return null;
	const { oneClick, corsairAccount, free, noKey, keyOptional } = body as Record<
		string,
		unknown
	>;
	const ids = (v: unknown) =>
		Array.isArray(v) && v.every((x) => typeof x === 'string')
			? new Set(v as string[])
			: null;
	const a = ids(oneClick);
	const b = ids(corsairAccount);
	return a && b
		? {
				oneClick: a,
				corsairAccount: b,
				free: ids(free) ?? new Set(),
				noKey: ids(noKey) ?? new Set(),
				keyOptional: ids(keyOptional) ?? new Set(),
			}
		: null;
}

/**
 * Apps whose only connect field is a contact address. The catalog files it under
 * api_key, and Hub doesn't tell the two apart.
 */
const CONTACT_ONLY: ReadonlySet<string> = new Set([
	'artic',
	'openfoodfacts',
	'secedgar',
]);

/**
 * Null when Hub couldn't be asked: the page then says nothing it can't stand
 * behind, rather than guessing one-click.
 */
export function connectMethodFor(
	id: string,
	authTypes: readonly IntegrationAuthType[],
	index: ConnectMethodsIndex,
): ConnectMethod | null {
	if (!index) return null;
	if (index.corsairAccount.has(id))
		return index.free.has(id) ? 'corsair_account_free' : 'corsair_account';
	if (index.oneClick.has(id))
		return signInTools(id) ? 'one_click_or_key' : 'one_click';
	if (index.noKey.has(id)) return 'no_key';
	if (index.keyOptional.has(id)) return 'key_optional';
	if (CONTACT_ONLY.has(id)) return 'contact';
	if (authTypes.includes('api_key')) return 'api_key';
	if (authTypes.includes('bot_token')) return 'bot_token';
	if (authTypes.includes('oauth_2')) return 'own_oauth_app';
	return authTypes.length === 0 ? 'nothing' : null;
}

/** Sign-in is handled for the person: nothing to fetch from the vendor first. */
export function needsNothingFromVendor(method: ConnectMethod | null): boolean {
	return (
		method === 'one_click' ||
		method === 'corsair_account' ||
		method === 'corsair_account_free' ||
		method === 'no_key' ||
		method === 'nothing'
	);
}

/** The line under the page title. Plain words: most visitors aren't developers. */
export function connectBadge(
	method: ConnectMethod | null,
	name: string,
): string | null {
	switch (method) {
		case 'one_click':
			return `One-click sign-in: sign in to ${name} and approve. No API key.`;
		case 'one_click_or_key':
			return `Two ways to connect: sign in to ${name} in one click, or add your own ${name} API key. Each runs different tools.`;
		case 'corsair_account':
			return `No ${name} account needed: it runs on Corsair's account and uses Corsair credits.`;
		case 'corsair_account_free':
			return `No ${name} account or key needed: it runs on Corsair's account, free, with a limit on calls.`;
		case 'no_key':
			return `Free, no key: ${name}'s public data needs no account and no sign-in.`;
		case 'key_optional':
			return `Works without a key for public data. Add your own ${name} key for your account's own data.`;
		case 'contact':
			return `No key and no account: ${name} only asks for a contact address with each call.`;
		case 'api_key':
			return `Needs your own ${name} API key. Get it from your ${name} account before you connect.`;
		case 'bot_token':
			return `Needs a bot token from ${name}. Create the bot in ${name} before you connect.`;
		case 'own_oauth_app':
			return `Not one-click yet: you register your own ${name} developer app and paste its client ID and secret. Allow about 20 minutes.`;
		case 'nothing':
			return `Nothing to sign in to: connect ${name} and use it.`;
		default:
			return null;
	}
}

/** Step 1 of "Connect <app>". */
export function connectStep(
	method: ConnectMethod | null,
	name: string,
): string {
	const stored = `Corsair stores it encrypted and makes the ${name} calls for your agent, so it never goes into a prompt or a config file.`;
	switch (method) {
		case 'one_click':
			return `Sign in to ${name} and approve access. That's all: Corsair has its own ${name} sign-in app. ${stored}`;
		case 'one_click_or_key':
			return `Sign in to ${name} and approve access, or paste your own ${name} API key. Each runs different tools, and the list below says which one a tool needs. ${stored}`;
		case 'corsair_account':
			return `Nothing to bring: ${name} runs on Corsair's own account, and each call uses Corsair credits. You can add your own ${name} API key instead.`;
		case 'corsair_account_free':
			return `Nothing to bring: ${name} runs on Corsair's own account and costs no credits, with a limit on calls. If you have a ${name} API key, you can add it instead.`;
		case 'no_key':
			return `Add ${name} in Corsair. There is no sign-in and no key to paste.`;
		case 'key_optional':
			return `Add ${name} in Corsair and choose "Use without a key" for its public data, or paste your ${name} key for your account's own data. ${stored}`;
		case 'contact':
			return `Add ${name} in Corsair and give your email address, or your name and email address where the form asks for both. There is no sign-in and no key: ${name} asks every caller for a contact, and Corsair sends it along with your calls.`;
		case 'api_key':
			return `Paste your ${name} API key once. You get it from your ${name} account or developer settings. ${stored}`;
		case 'bot_token':
			return `Paste your ${name} bot token once. ${stored}`;
		case 'own_oauth_app':
			return `Register an OAuth app in ${name}'s developer settings, then paste its client ID and secret in Corsair and sign in. The connect page shows the redirect URI to allow. ${stored}`;
		case 'nothing':
			return `Add ${name} in Corsair. There is no sign-in.`;
		default:
			return `Connect ${name} once in Corsair; the connect page says what it needs. ${stored}`;
	}
}

/** The other way in to a one-click app. Not every one takes the person's own OAuth app: PostHog takes a key. */
function insteadOfOneClick(authTypes: readonly IntegrationAuthType[]): string {
	const own = authTypes.includes('oauth_2')
		? 'OAuth app'
		: authTypes.includes('api_key')
			? 'API key'
			: authTypes.includes('bot_token')
				? 'bot token'
				: null;
	return own ? ` You can use your own ${own} instead if you prefer.` : '';
}

/** "Do I need special permissions or API keys?", in place of the catalog's answer. */
export function permissionsAnswer(
	method: ConnectMethod | null,
	name: string,
	authTypes: readonly IntegrationAuthType[],
): string | null {
	switch (method) {
		case 'one_click':
			return `No. Corsair has its own ${name} sign-in app, so connecting is one click: sign in to ${name} and approve access.${insteadOfOneClick(authTypes)}`;
		case 'one_click_or_key':
			return `For some tools. Signing in to ${name} takes one click and no key, and your own ${name} API key runs different tools. The list on this page says which one each tool needs. Corsair stores a key encrypted and your agent never sees it.`;
		case 'corsair_account':
			return `No. ${name} runs on Corsair's own account, so you don't need a ${name} account or key: each call uses Corsair credits (the Free plan includes 1,000 a month). If you already pay for ${name}, you can add your own API key instead.`;
		case 'corsair_account_free':
			return `No. ${name} runs on Corsair's own account, so you don't need a ${name} account or key, and calls cost no credits. Each workspace has a limit on calls; with your own ${name} API key, yours apply instead.`;
		case 'no_key':
			return `No. ${name}'s public data needs no account and no key, and calls cost no credits.`;
		case 'key_optional':
			return `Not for public data: ${name} works without a key, and calls cost no credits. To use your own ${name} account, paste your key when you connect. Corsair stores it encrypted and your agent never sees it.`;
		case 'contact':
			return `No. ${name} needs no account and no key, and calls cost no credits. It asks every caller for a contact address, so you give your email address when you connect, and your name where the form asks for it.`;
		case 'api_key':
			return `Yes: an API key from your ${name} account. Corsair has no sign-in app for ${name}, so you paste the key when you connect. Corsair stores it encrypted and your agent never sees it. Give the key only the access you want your agent to have.`;
		case 'bot_token':
			return `Yes: a bot token from ${name}. You paste it when you connect; Corsair stores it encrypted and your agent never sees it.`;
		case 'own_oauth_app':
			return `Yes. Corsair's own ${name} sign-in app isn't available yet, so you register an OAuth app in ${name}'s developer settings and paste its client ID and secret when you connect. It takes about 20 minutes and some comfort with developer settings.`;
		case 'nothing':
			return `No. ${name} needs no sign-in.`;
		default:
			return null;
	}
}
