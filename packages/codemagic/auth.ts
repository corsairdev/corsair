/** A Codemagic account stores its API token alone. */
export const codemagicAccountFields = [] as const;

/** Codemagic has fixed API hosts and no per-account options. */
export type CodemagicAuthOptions = Record<never, never>;

export type CodemagicStoredKeys = {
	[K in (typeof codemagicAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

const BASE_URL = 'https://codemagic.io';
/**
 * The legacy REST host. Adding apps, build caches and artifacts are only
 * served there; the v3 API (on codemagic.io) has no routes for them yet.
 */
const LEGACY_HOST = 'api.codemagic.io';

/**
 * The base URL and token header for one Codemagic call. `host` is set on the
 * legacy routes only; every other route goes to the v3 API.
 */
export async function resolveCodemagicTarget(
	ctx: {
		key: string;
		options: CodemagicAuthOptions;
		keys?: CodemagicStoredKeys;
	},
	host?: string,
) {
	if (host !== undefined && host !== LEGACY_HOST) {
		throw new Error(`Codemagic: unknown API host ${host}`);
	}
	return {
		base: host ? `https://${LEGACY_HOST}` : BASE_URL,
		headers: { 'x-auth-token': ctx.key },
		query: {},
		secrets: [ctx.key],
	};
}
