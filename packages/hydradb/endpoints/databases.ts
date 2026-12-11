import type { HydraDbEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	HydraDbEndpointInputSchemas as Inputs,
	HydraDbEndpointOutputSchemas as Outputs,
} from './types';

export const list: HydraDbEndpoints['databasesList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'databases.list',
			input: Inputs.databasesList,
			output: Outputs.databasesList,
		},
		input,
		() => ({ method: 'GET', path: '/databases' }),
		{
			log: (_input, result) => ({
				databases: result.databases.length,
			}),
		},
	);

export const create: HydraDbEndpoints['databasesCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'databases.create',
			input: Inputs.databasesCreate,
			output: Outputs.databasesCreate,
		},
		input,
		({
			database,
			type,
			embeddings_dimension,
			database_metadata_schema,
			is_embeddings_tenant,
		}) => ({
			method: 'POST',
			path: '/databases',
			body: {
				database,
				type,
				embeddings_dimension,
				database_metadata_schema,
				is_embeddings_tenant,
			},
		}),
		{
			log: ({ database }, result) => ({
				database,
				status: result.status,
			}),
		},
	);

export const remove: HydraDbEndpoints['databasesRemove'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'databases.delete',
			input: Inputs.databasesRemove,
			output: Outputs.databasesRemove,
		},
		input,
		({ database }) => ({
			method: 'DELETE',
			path: '/databases',
			query: { database },
		}),
		{
			log: ({ database }, result) => ({
				database,
				status: result.status,
			}),
		},
	);

export const listCollections: HydraDbEndpoints['databasesListCollections'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'databases.listCollections',
			input: Inputs.databasesListCollections,
			output: Outputs.databasesListCollections,
		},
		input,
		({ database }) => ({
			method: 'GET',
			path: '/databases/collections',
			query: { database },
		}),
		{
			log: ({ database }, result) => ({
				database,
				collections: result.collections.length,
			}),
		},
	);

export const removeCollection: HydraDbEndpoints['databasesRemoveCollection'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'databases.deleteCollection',
			input: Inputs.databasesRemoveCollection,
			output: Outputs.databasesRemoveCollection,
		},
		input,
		({ database, collection }) => ({
			method: 'DELETE',
			path: '/databases/collections',
			query: { database, collection },
		}),
		{
			log: ({ database, collection }) => ({ database, collection }),
		},
	);

export const stats: HydraDbEndpoints['databasesStats'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'databases.stats',
			input: Inputs.databasesStats,
			output: Outputs.databasesStats,
		},
		input,
		({ database }) => ({
			method: 'GET',
			path: '/databases/stats',
			query: { database },
		}),
		{
			log: ({ database }) => ({ database }),
		},
	);

export const status: HydraDbEndpoints['databasesStatus'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'databases.status',
			input: Inputs.databasesStatus,
			output: Outputs.databasesStatus,
		},
		input,
		({ database }) => ({
			method: 'GET',
			path: '/databases/status',
			query: { database },
		}),
		{
			log: ({ database }, result) => ({
				database,
				readyForIngestion: result.infra?.ready_for_ingestion ?? undefined,
			}),
		},
	);

export const getMetadataSchema: HydraDbEndpoints['databasesGetMetadataSchema'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'databases.getMetadataSchema',
				input: Inputs.databasesGetMetadataSchema,
				output: Outputs.databasesGetMetadataSchema,
			},
			input,
			({ database }) => ({
				method: 'GET',
				path: `/databases/${segment(database)}/metadata-schema`,
			}),
			{
				log: ({ database }, result) => ({
					database,
					fields: result.fields.length,
				}),
			},
		);

// Answers a bare body (no envelope).
export const updateMetadataSchema: HydraDbEndpoints['databasesUpdateMetadataSchema'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'databases.updateMetadataSchema',
				input: Inputs.databasesUpdateMetadataSchema,
				output: Outputs.databasesUpdateMetadataSchema,
			},
			input,
			({ database, add_fields }) => ({
				method: 'PATCH',
				path: `/databases/${segment(database)}/metadata-schema`,
				body: { add_fields },
				bare: true,
			}),
			{
				log: ({ database }, result) => ({
					database,
					added: result.added_fields.length,
				}),
			},
		);
