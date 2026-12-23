import { logEventFromContext } from 'corsair/core';
import type { CircleCIEndpoints } from '../index';
import { CircleCIContextEntity } from '../schema/database';
import { auditPayload } from './logging';
import { cacheEntity, evictEntity } from './persist';
import { circleCIV3Call } from './shared';
import type { CircleCIEndpointOutputs } from './types';
import { ContextEntity, parseV3 } from './v3-entities';

/**
 * The second set of context operations, on API v3. `contexts.ts` holds the v2
 * ones.
 *
 * The `contextsGraphQL` ids date from when these ran on CircleCI's GraphQL
 * API, which shuts down on 2027-01-01. The ids, inputs and output shapes stay
 * so existing callers keep working.
 */

const LABEL = 'context';

const contextPath = (contextId: string) =>
	`contexts/${encodeURIComponent(contextId)}`;

function toContext(
	payload: unknown,
): CircleCIEndpointOutputs['contextsCreateGraphQL'] {
	const { id, attributes } = parseV3(ContextEntity, payload, 'a context');
	return { id, name: attributes?.name, createdAt: attributes?.created_at };
}

/**
 * Maps the returned shape (`createdAt`) onto `CircleCIContextEntity`'s field
 * names (`created_at`, what the v2 route returns and what the mirror is keyed
 * against). Caching it as-is would still succeed - every field but `id` is
 * optional on a `.loose()` entity - but would leave `created_at` unset.
 */
function toMirroredContext(
	context: CircleCIEndpointOutputs['contextsCreateGraphQL'],
): Record<string, unknown> {
	return {
		id: context.id,
		name: context.name,
		created_at: context.createdAt,
	};
}

/**
 * Creates a context.
 *
 * v3 creates contexts for organizations only. An `account` owner exists on
 * CircleCI Server, which this plugin (circleci.com) cannot reach, so it is
 * refused here rather than sent as if the id were an organization's.
 *
 * Cached on the same mirror `Contexts.create`/`Contexts.get` use, because
 * `remove` below evicts from it.
 */
export const create: CircleCIEndpoints['contextsCreateGraphQL'] = async (
	ctx,
	input,
) => {
	if (input.ownerType === 'account') {
		throw new Error(
			"CircleCI cloud contexts belong to an organization. Pass ownerType 'organization' and the organization's id as ownerId.",
		);
	}

	const context = toContext(
		await circleCIV3Call<unknown>(ctx, 'contexts', {
			method: 'POST',
			body: {
				data: {
					attributes: { name: input.contextName },
					references: { org: { id: input.ownerId } },
				},
			},
		}),
	);

	await cacheEntity(
		ctx.db.contexts,
		CircleCIContextEntity,
		toMirroredContext(context),
		{ label: LABEL },
	);

	await logEventFromContext(
		ctx,
		'circleci.contexts.createGraphQL',
		auditPayload(input, ['ownerId', 'ownerType']),
		'completed',
	);
	return context;
};

/**
 * Deletes a context. Required eviction: CircleCI hard-deletes contexts.
 *
 * **Logged before the eviction, not after.** The event asserts "the remote
 * context is gone", which is already true once the call above returns -
 * placing the log after a *required* eviction that can throw would lose the
 * audit record of a real, confirmed destructive action whenever the local
 * mirror write fails, leaving no trace that a customer's context (and its
 * secrets) were actually deleted. The eviction still runs, and still raises
 * on failure so the caller and the logs both learn the mirror needs manual
 * cleanup - it just no longer gets to suppress the fact that the deletion
 * itself succeeded.
 */
export const remove: CircleCIEndpoints['contextsDeleteGraphQL'] = async (
	ctx,
	input,
) => {
	await circleCIV3Call<unknown>(ctx, contextPath(input.contextId), {
		method: 'DELETE',
	});

	await logEventFromContext(
		ctx,
		'circleci.contexts.deleteGraphQL',
		auditPayload(input, ['contextId']),
		'completed',
	);

	await evictEntity(ctx.db.contexts, input.contextId, LABEL, {
		required: true,
	});
	return {};
};

/**
 * Reads a context by id. A 404 covers both an id that does not exist and a
 * context the caller may not see - v3 does not tell the two apart.
 *
 * Cached on the same mirror as `create` above - see its doc comment.
 */
export const query: CircleCIEndpoints['contextsQuery'] = async (ctx, input) => {
	const context = toContext(
		await circleCIV3Call<unknown>(ctx, contextPath(input.contextId)),
	);

	await cacheEntity(
		ctx.db.contexts,
		CircleCIContextEntity,
		toMirroredContext(context),
		{ label: LABEL },
	);

	await logEventFromContext(
		ctx,
		'circleci.contexts.query',
		auditPayload(input, ['contextId']),
		'completed',
	);
	return context;
};

/** Stores (creates or updates) a context env var. The value is never logged. */
export const storeEnvVar: CircleCIEndpoints['contextsStoreEnvVar'] = async (
	ctx,
	input,
) => {
	await circleCIV3Call<unknown>(
		ctx,
		`${contextPath(input.contextId)}/env-vars/set`,
		{ method: 'POST', body: { name: input.variable, value: input.value } },
	);

	await logEventFromContext(
		ctx,
		'circleci.contexts.storeEnvVar',
		auditPayload(input, ['contextId', 'variable']),
		'completed',
	);
	return {};
};

/**
 * Removes a context env var.
 *
 * The variable is a filter on the context's whole `env-vars` collection, not a
 * path segment. Some v3 routes treat a blank filter as no filter at all
 * (`orb/packages` does), so a blank name never reaches this DELETE.
 */
export const removeEnvVar: CircleCIEndpoints['contextsRemoveEnvVar'] = async (
	ctx,
	input,
) => {
	if (!input.variable.trim()) {
		throw new Error('Pass the name of the environment variable to remove.');
	}

	await circleCIV3Call<unknown>(
		ctx,
		`${contextPath(input.contextId)}/env-vars`,
		{ method: 'DELETE', query: { 'filter[name]': input.variable } },
	);

	await logEventFromContext(
		ctx,
		'circleci.contexts.removeEnvVar',
		auditPayload(input, ['contextId', 'variable']),
		'completed',
	);
	return {};
};
