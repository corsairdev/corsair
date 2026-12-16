import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

/**
 * Values a connected account stores beside its project API key: a personal
 * token, which the Projects API, contributors, member reports and comments need.
 */
export const simplelocalizeAccountFields = ['personal_access_token'] as const;

export type SimpleLocalizeAuthOptions = {
	/**
	 * A personal token (Account settings > Security > Personal tokens), sent as
	 * the `Authorization` header on the routes that need one: projects.list and
	 * create, contributors.*, project.getAccess, reports.getMembersActivity and
	 * comments.*. Optional; the other routes use the project API key alone.
	 * Serves the default tenant; a named tenant uses its stored
	 * personal_access_token.
	 */
	personalAccessToken?: string;
};

export type SimpleLocalizeStoredKeys = {
	[K in (typeof simplelocalizeAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

const BASE_URL = 'https://api.simplelocalize.io';

/**
 * Routes SimpleLocalize authorizes with a personal token only
 * (https://simplelocalize.io/docs/api/get-started/#personal-tokens).
 */
const PERSONAL_ONLY = new Set([
	'/api/v2/projects',
	'/api/v1/projects/{projectToken}/contributors',
	'/api/v2/project/access',
	'/api/v1/reports/members',
]);
/** Routes that need both: the project API key picks the project, the personal token the user. */
const PERSONAL_AND_PROJECT = new Set(['/api/v1/comments']);
/**
 * Routes where the personal token is optional: with it, a suggestion is
 * attributed to the user; without it, it is anonymous (when the project allows that).
 */
const PERSONAL_OPTIONAL = new Set(['/api/v1/community/suggestions']);

async function personalToken(ctx: {
	tenantId?: string;
	options: SimpleLocalizeAuthOptions;
	keys?: SimpleLocalizeStoredKeys;
}) {
	// The factory option serves the default tenant only (rule 13): a named
	// tenant uses the token it stored, never another user's.
	const defaultTenant =
		ctx.tenantId === undefined || ctx.tenantId === 'default';
	const fromOptions = defaultTenant
		? ctx.options.personalAccessToken?.trim()
		: undefined;
	if (fromOptions) return fromOptions;
	const read = ctx.keys?.get_personal_access_token;
	const value = read ? await tryGetStoredKey(read) : undefined;
	return value?.trim() || undefined;
}

function missingPersonalToken(): never {
	throw new AuthMissingError(
		'simplelocalize',
		'api_key',
		'This route needs a SimpleLocalize personal token: store personal_access_token (Account settings > Security > Personal tokens) or set personalAccessToken.',
	);
}

/**
 * The base URL and headers for one SimpleLocalize call. Most routes take the
 * project API key as `X-SimpleLocalize-Token`; the routes above take the
 * personal token as `Authorization` (the raw token, no scheme), alone or with
 * the project key. `route` is the operation's path template.
 */
export async function resolveSimpleLocalizeTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: SimpleLocalizeAuthOptions;
		keys?: SimpleLocalizeStoredKeys;
	},
	route?: string,
) {
	const headers: Record<string, string> = {};
	const secrets = [ctx.key];
	const personal = route ? PERSONAL_ONLY.has(route) : false;
	const both = route ? PERSONAL_AND_PROJECT.has(route) : false;
	const optional = route ? PERSONAL_OPTIONAL.has(route) : false;
	if (!personal) headers['X-SimpleLocalize-Token'] = ctx.key;
	if (personal || both || optional) {
		const token = await personalToken(ctx);
		if (token) {
			headers.Authorization = token;
			secrets.push(token);
		} else if (!optional) {
			missingPersonalToken();
		}
	}
	return { base: BASE_URL, headers, query: {}, secrets };
}
