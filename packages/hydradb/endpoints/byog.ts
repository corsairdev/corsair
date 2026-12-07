import type { HydraDbEndpoints } from '..';
import { call } from './call';
import {
	HydraDbEndpointInputSchemas as Inputs,
	HydraDbEndpointOutputSchemas as Outputs,
} from './types';

// POST /byog is a read, not a create: it runs read-only Cypher over the
// managed graph, the same job as POST /byog/query on a BYOG database.
// Idempotent POST reads: replayable after a 5xx.
export const queryManaged: HydraDbEndpoints['byogQueryManaged'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'byog.queryManaged',
			input: Inputs.byogQueryManaged,
			output: Outputs.byogQueryManaged,
		},
		input,
		({ database, query, collection, params, type }) => ({
			method: 'POST',
			path: '/byog',
			body: { database, query, collection, params, type },
			replaySafe: true,
		}),
		{
			log: ({ database }, result) => ({
				database,
				rows: result.length,
			}),
		},
	);

export const listCollections: HydraDbEndpoints['byogListCollections'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'byog.listCollections',
			input: Inputs.byogListCollections,
			output: Outputs.byogListCollections,
		},
		input,
		({ database }) => ({
			method: 'GET',
			path: '/byog/collections',
			query: { database },
		}),
		{
			log: ({ database }, result) => ({
				database,
				collections: result.collections.length,
			}),
		},
	);

export const removeCollection: HydraDbEndpoints['byogRemoveCollection'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'byog.deleteCollection',
			input: Inputs.byogRemoveCollection,
			output: Outputs.byogRemoveCollection,
		},
		input,
		({ database, collection }) => ({
			method: 'DELETE',
			path: '/byog/collections',
			body: { database, collection },
		}),
		{
			log: ({ database, collection }) => ({ database, collection }),
		},
	);

export const createDatabase: HydraDbEndpoints['byogCreateDatabase'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'byog.createDatabase',
			input: Inputs.byogCreateDatabase,
			output: Outputs.byogCreateDatabase,
		},
		input,
		({ database }) => ({
			method: 'POST',
			path: '/byog/databases',
			body: { database },
		}),
		{
			log: ({ database }, result) => ({
				database,
				status: result.status ?? undefined,
			}),
		},
	);

export const removeDatabase: HydraDbEndpoints['byogRemoveDatabase'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'byog.deleteDatabase',
			input: Inputs.byogRemoveDatabase,
			output: Outputs.byogRemoveDatabase,
		},
		input,
		({ database }) => ({
			method: 'DELETE',
			path: '/byog/databases',
			body: { database },
		}),
		{
			log: ({ database }, result) => ({
				database,
				deletedCollections: result.deleted_collections?.length ?? undefined,
			}),
		},
	);

export const query: HydraDbEndpoints['byogQuery'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'byog.query',
			input: Inputs.byogQuery,
			output: Outputs.byogQuery,
		},
		input,
		({ database, query, collection, params }) => ({
			method: 'POST',
			path: '/byog/query',
			body: { database, query, collection, params },
			replaySafe: true,
		}),
		{
			log: ({ database }, result) => ({
				database,
				rows: result.length,
			}),
		},
	);
