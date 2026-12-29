/**
 * Baseten splits its API across hosts, all signed with the same workspace
 * API key (`Authorization: Bearer <key>`):
 *
 * - `api.baseten.co`: the management API (models, deployments, chains,
 *   environments, secrets, API keys, training, sandboxes...).
 * - `inference.baseten.co`: Model APIs (OpenAI-compatible chat completions,
 *   Responses and Anthropic-compatible Messages).
 * - `model-<id>.api.baseten.co` and `chain-<id>.api.baseten.co` (with a
 *   `-<environment>` suffix for regional environments): a deployed model's or
 *   chain's own endpoint (predict, async predict, wake, queue status).
 */
export const basetenAccountFields = [] as const;

export type BasetenAuthOptions = Record<never, never>;

export type BasetenStoredKeys = Record<never, never>;

export type BasetenTarget = {
	base: string;
	headers: Record<string, string>;
	query: Record<string, string>;
	/** Credential values to scrub from error bodies. */
	secrets: string[];
};

export const BASETEN_MANAGEMENT_BASE = 'https://api.baseten.co';
export const BASETEN_INFERENCE_HOST = 'inference.baseten.co';

/**
 * A deployed model or chain host: `model-<id>` or `chain-<id>`, optionally with
 * a regional environment suffix (`model-<id>-prod-us`). Ids are lowercase
 * alphanumeric; environment names are lowercase letters, digits and dashes.
 */
const DEPLOYED_HOST =
	/^(?:model|chain)-[a-z0-9]+(?:-[a-z0-9][a-z0-9-]{0,62})?\.api\.baseten\.co$/;

/**
 * The base URL for one call: the management API unless the route names
 * another Baseten host. Only Baseten's own hosts are accepted, so the key is
 * never sent anywhere else.
 */
export async function resolveBasetenTarget(
	ctx: { key: string; options?: BasetenAuthOptions; keys?: BasetenStoredKeys },
	host?: string,
): Promise<BasetenTarget> {
	let base = BASETEN_MANAGEMENT_BASE;
	if (host) {
		if (host !== BASETEN_INFERENCE_HOST && !DEPLOYED_HOST.test(host)) {
			throw new Error(
				'[baseten] refusing to send the API key to a non-Baseten host',
			);
		}
		base = `https://${host}`;
	}
	return {
		base,
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [],
	};
}

/** Baseten keys aren't tied to a stored host, so there is nothing to pair. */
export async function checkBasetenStoredPairing(
	_options: BasetenAuthOptions,
	_keys?: BasetenStoredKeys,
): Promise<void> {}
