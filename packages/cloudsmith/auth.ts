/**
 * Values a connected account stores beside its API key. workspace (the
 * workspace slug, as in its URLs) routes webhook deliveries to the account:
 * each delivery names its workspace. webhook_signature holds the signature key
 * the account's Cloudsmith webhooks were created with.
 */
export const cloudsmithAccountFields = [
	'webhook_signature',
	'workspace',
] as const;

/** Cloudsmith has one API host and no per-account options. */
export type CloudsmithAuthOptions = Record<never, never>;

export type CloudsmithStoredKeys = {
	[K in (typeof cloudsmithAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

const BASE_URL = 'https://api.cloudsmith.io';

/** The base URL and API key header for one Cloudsmith call (v1 and v2 share the host). */
export async function resolveCloudsmithTarget(
	ctx: {
		key: string;
		options: CloudsmithAuthOptions;
		keys?: CloudsmithStoredKeys;
	},
	_host?: string,
) {
	return {
		base: BASE_URL,
		headers: { 'X-Api-Key': ctx.key },
		query: {},
		secrets: [ctx.key],
	};
}
