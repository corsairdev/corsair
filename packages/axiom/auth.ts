import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';

/** Values a connected account stores beside its token. */
export const axiomAccountFields = ['edge_region', 'org_id'] as const;

/** Axiom's documented edge deployments (https://axiom.co/docs/reference/edge-deployments). */
export const AXIOM_EDGE_DOMAINS = {
	'us-east-1': 'https://us-east-1.aws.edge.axiom.co',
	'eu-central-1': 'https://eu-central-1.aws.edge.axiom.co',
} as const;

export type AxiomEdgeRegion = keyof typeof AXIOM_EDGE_DOMAINS;

export type AxiomAuthOptions = {
	/**
	 * The organization's edge deployment, where ingest and query run.
	 * Defaults to us-east-1 (US East 1, AWS).
	 */
	edgeRegion?: AxiomEdgeRegion;
	/**
	 * The organization ID, sent as X-Axiom-Org-Id. Required with a personal
	 * access token; optional with an API token (it must then be the token's own organization).
	 */
	orgId?: string;
};

export type AxiomStoredKeys = {
	[K in (typeof axiomAccountFields)[number] as `get_${K}`]?: () => Promise<
		string | null | undefined
	>;
};

const PAT_PREFIX = 'xapt-';

function isEdgeRegion(value: string): value is AxiomEdgeRegion {
	return Object.hasOwn(AXIOM_EDGE_DOMAINS, value);
}

async function stored(read?: () => Promise<string | null | undefined>) {
	const value = read ? await tryGetStoredKey(read) : undefined;
	return value?.trim() || undefined;
}

/**
 * The base URL and headers for one Axiom call. Core routes (`/v1/datasets`,
 * `/v2/...`) go to api.axiom.co; edge routes (ingest, APL/MPL queries, metrics
 * metadata, marked with the default edge host) go to the organization's edge
 * deployment.
 */
export async function resolveAxiomTarget(
	ctx: {
		key: string;
		tenantId?: string;
		options: AxiomAuthOptions;
		keys?: AxiomStoredKeys;
	},
	host?: string,
) {
	const options: typeof ctx.options =
		ctx.tenantId === undefined || ctx.tenantId === 'default' ? ctx.options : {};
	const region =
		options.edgeRegion ??
		(await stored(ctx.keys?.get_edge_region)) ??
		'us-east-1';
	if (!isEdgeRegion(region)) {
		throw new AuthMissingError(
			'axiom',
			'api_key',
			'Set edgeRegion to us-east-1 or eu-central-1.',
		);
	}
	const orgId = options.orgId ?? (await stored(ctx.keys?.get_org_id));
	if (ctx.key.startsWith(PAT_PREFIX) && !orgId) {
		throw new AuthMissingError(
			'axiom',
			'api_key',
			'A personal access token needs orgId (Axiom Settings > General).',
		);
	}
	const headers: Record<string, string> = {
		Authorization: `Bearer ${ctx.key}`,
	};
	if (orgId) headers['X-Axiom-Org-Id'] = orgId;
	return {
		base: host ? AXIOM_EDGE_DOMAINS[region] : 'https://api.axiom.co',
		headers,
		query: {},
		secrets: [ctx.key],
	};
}

/** Both hosts belong to Axiom, so a stored token may follow any configured region. */
export function checkAxiomStoredPairing(
	_options: AxiomAuthOptions,
	_keys?: AxiomStoredKeys,
) {}
