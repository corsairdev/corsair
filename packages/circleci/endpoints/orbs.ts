import { logEventFromContext } from 'corsair/core';
import type { CircleCIContext, CircleCIEndpoints } from '../index';
import { auditPayload } from './logging';
import {
	circleCIV3Call,
	circleCIV3ListCall,
	compact,
	isNotFound,
} from './shared';
import type { CircleCIEndpointOutputs } from './types';
import {
	OrbCategoryEntity,
	OrbPackageEntity,
	OrbValidationEntity,
	OrbVersionEntity,
	parseV3,
	toPageInfo,
} from './v3-entities';

/**
 * The orb registry: orbs, orb versions, categories and namespace listings, all
 * on API v3.
 *
 * Deliberately not mirrored anywhere in this plugin - it is a shared public
 * catalogue, not this account's data, the same reasoning that kept Habitica's
 * content catalogue out of its mirror. Every read here goes to the API.
 */

/** How many versions `getDetails` returns. v3 embeds up to 100. */
const MAX_VERSIONS = 20;

/**
 * Looks an orb up by its exact `namespace/orb-name`. An unknown name answers
 * 200 with an empty list, not a 404.
 *
 * A blank name is answered here: v3 treats a blank filter as no filter and
 * would return the first orb of the whole registry.
 */
async function findOrb(
	ctx: CircleCIContext,
	name: string,
): Promise<OrbPackageEntity | undefined> {
	if (!name) return undefined;
	const { items } = await circleCIV3ListCall<unknown>(ctx, 'orb/packages', {
		query: { 'filter[name]': name },
	});
	return items.length > 0
		? parseV3(OrbPackageEntity, items[0], 'an orb')
		: undefined;
}

/** An orb's published versions, newest first. */
function versionsOf(orb: OrbPackageEntity): { id: string; version: string }[] {
	return (orb.references?.orb_versions ?? []).map(({ id, attributes }) => ({
		id,
		version: attributes.version,
	}));
}

/**
 * Resolves an orb version reference and reads its source.
 *
 * `filter[ref]` takes what an orb import takes: an exact version, a partial
 * one (`@7`), `@volatile` or a `@dev:` label. An unknown reference answers 404.
 * The published spec marks `filter[orb_id]` as required on this route, but a
 * request with `filter[ref]` alone is accepted, and is what `circleci-cli`
 * sends.
 *
 * The lookup leaves the source out, so it takes a second request.
 */
async function findOrbVersion(
	ctx: CircleCIContext,
	ref: string,
): Promise<CircleCIEndpointOutputs['orbGetVersion'] | undefined> {
	if (!ref) return undefined;

	// unknown: the provider's reply is untrusted until parseV3 checks it below.
	let matches: unknown[];
	try {
		const found = await circleCIV3ListCall<unknown>(ctx, 'orb/versions', {
			query: { 'filter[ref]': ref },
		});
		matches = found.items;
	} catch (error) {
		if (isNotFound(error)) return undefined;
		throw error;
	}
	if (matches.length === 0) return undefined;

	const { id } = parseV3(OrbVersionEntity, matches[0], 'an orb version');
	const { attributes } = parseV3(
		OrbVersionEntity,
		await circleCIV3Call<unknown>(
			ctx,
			`orb/versions/${encodeURIComponent(id)}`,
			{ query: { include: 'source' } },
		),
		'an orb version',
	);
	return { id, version: attributes.version, source: attributes.source };
}

/** Fetches an orb's metadata, its latest versions and visibility by its full reference. */
export const getDetails: CircleCIEndpoints['orbGetDetails'] = async (
	ctx,
	input,
) => {
	const orb = await findOrb(ctx, input.name);

	await logEventFromContext(
		ctx,
		'circleci.orbs.getDetails',
		{ ...auditPayload(input, ['name']), found: orb !== undefined },
		'completed',
	);
	if (!orb) throw new Error(`Orb not found: ${input.name}`);
	return {
		id: orb.id,
		name: orb.attributes.name,
		isPrivate: orb.attributes.is_private,
		versions: versionsOf(orb).slice(0, MAX_VERSIONS),
	};
};

/**
 * Fetches one orb version's metadata and source YAML.
 *
 * **Same requests as `querySource` below, deliberately.**
 * `CIRCLECI_GET_ORB_VERSION` and `CIRCLECI_QUERY_ORB_SOURCE` are two catalog
 * ids whose output shapes both declare id, version and source. Same treatment
 * as the `LIST_INSIGHTS_SUMMARY`/`QUERY_PLAN_METRICS` alias in `insights.ts`:
 * kept as two operations because the catalog lists them as two, each with its
 * own audit event, rather than collapsed into one.
 */
export const getVersion: CircleCIEndpoints['orbGetVersion'] = async (
	ctx,
	input,
) => {
	const version = await findOrbVersion(ctx, input.orbVersionRef);

	await logEventFromContext(
		ctx,
		'circleci.orbs.getVersion',
		{
			...auditPayload(input, ['orbVersionRef']),
			found: version !== undefined,
		},
		'completed',
	);
	if (!version) {
		throw new Error(`Orb version not found: ${input.orbVersionRef}`);
	}
	return version;
};

/** Fetches an orb's id by name. */
export const queryId: CircleCIEndpoints['orbQueryId'] = async (ctx, input) => {
	const orb = await findOrb(ctx, input.name);

	await logEventFromContext(
		ctx,
		'circleci.orbs.queryId',
		{ ...auditPayload(input, ['name']), found: orb !== undefined },
		'completed',
	);
	if (!orb) throw new Error(`Orb not found: ${input.name}`);
	return { id: orb.id, name: orb.attributes.name };
};

/** Checks whether an orb exists and, if so, its visibility. */
export const queryExists: CircleCIEndpoints['orbQueryExists'] = async (
	ctx,
	input,
) => {
	const orb = await findOrb(ctx, input.name);

	await logEventFromContext(
		ctx,
		'circleci.orbs.queryExists',
		{ ...auditPayload(input, ['name']), exists: orb !== undefined },
		'completed',
	);
	return { exists: orb !== undefined, isPrivate: orb?.attributes.is_private };
};

/** Fetches an orb's latest published version. */
export const queryLatestVersion: CircleCIEndpoints['orbQueryLatestVersion'] =
	async (ctx, input) => {
		const orb = await findOrb(ctx, input.name);
		const latest = orb && versionsOf(orb)[0];

		await logEventFromContext(
			ctx,
			'circleci.orbs.queryLatestVersion',
			{ ...auditPayload(input, ['name']), found: latest !== undefined },
			'completed',
		);
		if (!latest)
			throw new Error(`Orb not found or has no versions: ${input.name}`);
		return latest;
	};

/**
 * Fetches an orb version's source YAML.
 *
 * Same requests as `getVersion` above - see that function's doc comment for
 * why.
 */
export const querySource: CircleCIEndpoints['orbQuerySource'] = async (
	ctx,
	input,
) => {
	const version = await findOrbVersion(ctx, input.orbVersionRef);

	await logEventFromContext(
		ctx,
		'circleci.orbs.querySource',
		{
			...auditPayload(input, ['orbVersionRef']),
			found: version !== undefined,
		},
		'completed',
	);
	if (!version) {
		throw new Error(`Orb version not found: ${input.orbVersionRef}`);
	}
	return version;
};

/**
 * Lists orbs across the whole registry, paginated: 100 a page unless `first`
 * says otherwise, 1000 at most. Pass the returned `endCursor` back as this
 * operation's `after` input to continue.
 */
export const listOrbs: CircleCIEndpoints['orbListOrbs'] = async (
	ctx,
	input,
) => {
	const result = await circleCIV3ListCall<unknown>(ctx, 'orb/packages', {
		query: compact({ 'page[limit]': input.first, 'page[cursor]': input.after }),
	});
	const items = result.items.map((item) => {
		const { id, attributes } = parseV3(OrbPackageEntity, item, 'an orb');
		return { id, name: attributes.name, isPrivate: attributes.is_private };
	});

	await logEventFromContext(
		ctx,
		'circleci.orbs.listOrbs',
		{ ...auditPayload(input, []), returned: items.length },
		'completed',
	);
	return { items, pageInfo: toPageInfo(result.page) };
};

/** Reads one page of categories. */
async function categoryPage(
	ctx: CircleCIContext,
	input: { first?: number; after?: string },
) {
	const result = await circleCIV3ListCall<unknown>(ctx, 'orb/categories', {
		query: compact({ 'page[limit]': input.first, 'page[cursor]': input.after }),
	});
	return {
		items: result.items.map((item) => {
			const { id, attributes } = parseV3(
				OrbCategoryEntity,
				item,
				'an orb category',
			);
			return { id, name: attributes.name };
		}),
		pageInfo: toPageInfo(result.page),
	};
}

/**
 * Lists orb categories, paginated: 500 a page at most. Pass the returned
 * `endCursor` back as this operation's `after` input to continue.
 */
export const listCategories: CircleCIEndpoints['orbListCategories'] = async (
	ctx,
	input,
) => {
	const result = await categoryPage(ctx, input);

	await logEventFromContext(
		ctx,
		'circleci.orbs.listCategories',
		{ returned: result.items.length },
		'completed',
	);
	return result;
};

/**
 * Fetches a category's id by name.
 *
 * There is no server-side name filter: `orb/categories` ignores
 * `filter[name]` and answers with every category, confirmed live 2026-12-23.
 * So this pages through the full list and matches the name itself - capped at
 * 500 to bound the cost of a name that does not exist.
 */
export const queryCategoryId: CircleCIEndpoints['orbQueryCategoryId'] = async (
	ctx,
	input,
) => {
	const PAGE_SIZE = 50;
	const MAX_SCANNED = 500;
	let after: string | undefined;
	let scanned = 0;
	let found: CircleCIEndpointOutputs['orbQueryCategoryId'] | undefined;

	while (scanned < MAX_SCANNED) {
		const { items, pageInfo } = await categoryPage(ctx, {
			first: PAGE_SIZE,
			after,
		});

		scanned += items.length;
		found = items.find((category) => category.name === input.name);
		if (found) break;

		// An empty page never advances `scanned`, and a repeated cursor would
		// fetch the same page again, so both end the loop even if the server
		// says there is more.
		const next = pageInfo.endCursor;
		if (items.length === 0 || next === null || next === after) break;
		after = next;
	}

	await logEventFromContext(
		ctx,
		'circleci.orbs.queryCategoryId',
		{ ...auditPayload(input, ['name']), found: found !== undefined, scanned },
		'completed',
	);
	if (!found) throw new Error(`Orb category not found: ${input.name}`);
	return found;
};

/**
 * Lists orb packages from the REST v3 registry, optionally scoped to a
 * namespace. `filter[namespace_id]=`, `filter[certified]=`,
 * `filter[visibility]=`, and `page[cursor]=` all confirmed live via
 * `circleci-cli`'s own `ListOrbPackages` and a direct fetch of the global
 * (unfiltered) form, which returned real orb data.
 *
 * Uses `circleCIV3ListCall`, not `circleCIV3Call`: the real response is
 * `{"data": [...], "page": {"next", "prev"}}`, and `circleCIV3Call`'s
 * `{"data": T}` unwrap would discard `page` entirely - an earlier version of
 * this function did exactly that, leaving a caller with no way to tell an
 * incomplete page from the whole registry. Pass the returned `page.next`
 * back as this operation's `pageCursor` input to continue.
 */
export const listNamespaceOrbs: CircleCIEndpoints['orbListNamespaceOrbs'] =
	async (ctx, input) => {
		const result = await circleCIV3ListCall<
			CircleCIEndpointOutputs['orbListNamespaceOrbs']['items'][number]
		>(ctx, 'orb/packages', {
			query: compact({
				'filter[namespace_id]': input.namespaceId,
				'filter[certified]': input.certified,
				'filter[visibility]': input.private ? 'private' : undefined,
				'page[cursor]': input.pageCursor,
			}),
		});

		await logEventFromContext(
			ctx,
			'circleci.orbs.listNamespaceOrbs',
			{
				...auditPayload(input, ['namespaceId', 'certified']),
				returned: result.items.length,
			},
			'completed',
		);
		return result;
	};

/**
 * Validates orb YAML. Nothing is published or stored.
 *
 * `sourceYaml` is the YAML that was sent: v3 returns only the processed form,
 * and what this operation has always returned there is the input unchanged.
 */
export const validateConfig: CircleCIEndpoints['orbValidateConfig'] = async (
	ctx,
	input,
) => {
	const { attributes } = parseV3(
		OrbValidationEntity,
		await circleCIV3Call<unknown>(ctx, 'orb/packages/validate', {
			method: 'POST',
			body: { yaml: input.orbYaml },
		}),
		'an orb validation',
	);

	await logEventFromContext(
		ctx,
		'circleci.orbs.validateConfig',
		{ valid: attributes.is_valid },
		'completed',
	);
	return {
		valid: attributes.is_valid,
		errors: (attributes.errors ?? []).map((message) => ({ message })),
		sourceYaml: input.orbYaml,
	};
};
