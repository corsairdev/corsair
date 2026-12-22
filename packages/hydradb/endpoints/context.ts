import type { HydraDbEndpoints } from '..';
import type { HydraDbRequest } from '../client';
import { segment } from '../client';
import { call } from './call';
import type {
	ContextIngestInput,
	ContextListInput,
	ContextRemoveInput,
	ContextStatusInput,
	ContextSubgraphInput,
	ContextUpdateMetadataInput,
} from './types';
import {
	HydraDbEndpointInputSchemas as Inputs,
	HydraDbEndpointOutputSchemas as Outputs,
} from './types';

// ── context.ingest ────────────────────────────────────────────────────────

function asFormValue(value: boolean): string {
	return value ? 'true' : 'false';
}

/** Builds the multipart form: string fields, the JSON `context`, and the files. */
function toFormData(input: ContextIngestInput): HydraDbRequest {
	const form: Record<string, string | Blob | Array<string | Blob>> = {
		database: input.database,
	};
	if (input.collection !== undefined) form.collection = input.collection;
	if (input.type !== undefined) form.type = input.type;
	if (input.enrich !== undefined) form.enrich = asFormValue(input.enrich);
	if (input.upsert !== undefined) form.upsert = asFormValue(input.upsert);
	if (input.instructions !== undefined) form.instructions = input.instructions;
	if (input.context?.length) form.context = JSON.stringify(input.context);
	// Same field as the JSON body path: a graph keyed by source ID.
	if (input.graph_payload !== undefined) {
		form.graph_payload = JSON.stringify(input.graph_payload);
	}
	// File (not Blob) so the uploaded part carries its filename; FormData
	// preserves File.name.
	form.documents = (input.documents ?? []).map(
		(document) =>
			new File(
				[Uint8Array.from(Buffer.from(document.contentBase64, 'base64'))],
				document.filename,
				{
					type: document.contentType ?? 'application/octet-stream',
				},
			),
	);
	return { method: 'POST', path: '/context/ingest', formData: form };
}

function toJsonBody(input: ContextIngestInput): HydraDbRequest {
	return {
		method: 'POST',
		path: '/context/ingest',
		body: {
			database: input.database,
			collection: input.collection,
			context: input.context,
			enrich: input.enrich,
			upsert: input.upsert,
			instructions: input.instructions,
			graph_payload: input.graph_payload,
		},
	};
}

export const ingest: HydraDbEndpoints['contextIngest'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'context.ingest',
			input: Inputs.contextIngest,
			output: Outputs.contextIngest,
		},
		input,
		(parsed) =>
			parsed.documents?.length ? toFormData(parsed) : toJsonBody(parsed),
		{
			log: ({ database }, result) => ({
				database,
				accepted: result.success_count ?? undefined,
				failed: result.failed_count ?? undefined,
			}),
		},
	);

// ── context.list ──────────────────────────────────────────────────────────

export const list: HydraDbEndpoints['contextList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'context.list',
			input: Inputs.contextList,
			output: Outputs.contextList,
		},
		input,
		({
			database,
			collection,
			type,
			ids,
			page,
			page_size,
			filters,
			include_fields,
			group_threads,
			acl,
		}: ContextListInput) => ({
			method: 'POST',
			path: '/context/list',
			body: {
				database,
				collection,
				type,
				ids,
				page,
				page_size,
				filters,
				include_fields,
				group_threads,
				acl,
			},
			// Idempotent POST read: replayable after a 5xx.
			replaySafe: true,
		}),
		{
			log: ({ database }, result) => ({
				database,
				rows: result.sources.length,
				total: result.total ?? undefined,
			}),
		},
	);

// ── context.get (GET /context/inspect) ────────────────────────────────────

export const get: HydraDbEndpoints['contextGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'context.get',
			input: Inputs.contextGet,
			output: Outputs.contextGet,
		},
		input,
		({ id, database, collection, expiry_seconds, mode, acl }) => ({
			method: 'GET',
			path: '/context/inspect',
			query: {
				id,
				database,
				collection,
				expiry_seconds,
				mode,
				acl: acl?.join(','),
			},
		}),
		{
			// Context ids can be email addresses, so events carry the
			// database and derived fields only, never the id.
			log: ({ database }) => ({ database }),
		},
	);

// ── context.remove (delete) ───────────────────────────────────────────────

export const remove: HydraDbEndpoints['contextRemove'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'context.delete',
			input: Inputs.contextRemove,
			output: Outputs.contextRemove,
		},
		input,
		({
			database,
			collection,
			ids,
			type,
			delete_status,
		}: ContextRemoveInput) => ({
			method: 'DELETE',
			path: '/context',
			body: { database, collection, ids, type },
			headers:
				delete_status === undefined
					? undefined
					: { 'X-HydraDB-Delete-Status': delete_status },
		}),
		{
			log: ({ database, ids }, result) => ({
				database,
				requested: ids.length,
				deleted: result.deleted_count ?? undefined,
			}),
		},
	);

// ── context.relations ─────────────────────────────────────────────────────

export const relations: HydraDbEndpoints['contextRelations'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'context.relations',
			input: Inputs.contextRelations,
			output: Outputs.contextRelations,
		},
		input,
		({ database, collection, id, type, limit, cursor, acl }) => ({
			method: 'GET',
			path: '/context/relations',
			query: {
				database,
				collection,
				id,
				type,
				limit,
				cursor,
				acl: acl?.join(','),
			},
		}),
		{
			// The id can be an email address; events keep derived fields only.
			log: ({ database }, result) => ({
				database,
				groups: result.relations.length,
				readStatus: result.read_status ?? undefined,
			}),
		},
	);

// ── context.status ────────────────────────────────────────────────────────

export const status: HydraDbEndpoints['contextStatus'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'context.status',
			input: Inputs.contextStatus,
			output: Outputs.contextStatus,
		},
		input,
		({ id, ids, database, collection }: ContextStatusInput) => ({
			method: 'GET',
			path: '/context/status',
			query: {
				id,
				ids: ids?.join(','),
				database,
				collection,
			},
		}),
		{
			log: ({ database }, result) => ({
				database,
				checked: result.statuses.length,
			}),
		},
	);

// ── context.subgraph / context.getSubgraph ────────────────────────────────

const toSubgraphQuery = ({
	database,
	collection,
	type,
	depth,
	max_sources,
	acl,
}: Omit<ContextSubgraphInput, 'id'>) => ({
	database,
	collection,
	type,
	depth,
	max_sources,
	acl: acl?.join(','),
});

export const subgraph: HydraDbEndpoints['contextSubgraph'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'context.subgraph',
			input: Inputs.contextSubgraph,
			output: Outputs.contextSubgraph,
		},
		input,
		({ id, ...query }) => ({
			method: 'GET',
			path: '/context/subgraph',
			// id is a required query parameter on this route.
			query: { id, ...toSubgraphQuery(query) },
		}),
		{
			// The id can be an email address; events keep derived fields only.
			log: ({ database }, result) => ({
				database,
				members: result.sources.length,
			}),
		},
	);

export const getSubgraph: HydraDbEndpoints['contextGetSubgraph'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'context.getSubgraph',
			input: Inputs.contextGetSubgraph,
			output: Outputs.contextGetSubgraph,
		},
		input,
		({ id, ...query }) => ({
			method: 'GET',
			path: `/context/${segment(id)}/subgraph`,
			query: toSubgraphQuery(query),
		}),
		{
			// The id can be an email address; events keep derived fields only.
			log: ({ database }, result) => ({
				database,
				members: result.sources.length,
			}),
		},
	);

// ── context.updateMetadata ────────────────────────────────────────────────

export const updateMetadata: HydraDbEndpoints['contextUpdateMetadata'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'context.updateMetadata',
			input: Inputs.contextUpdateMetadata,
			output: Outputs.contextUpdateMetadata,
		},
		input,
		({
			id,
			database,
			collection,
			database_metadata,
			additional_metadata,
			acl,
			acl_inherit,
		}: ContextUpdateMetadataInput) => ({
			method: 'PATCH',
			path: `/context/${segment(id)}/metadata`,
			body: {
				database,
				collection,
				database_metadata,
				additional_metadata,
				acl,
				acl_inherit,
			},
		}),
		{
			// The id can be an email address; events keep derived fields only.
			log: ({ database }, result) => ({
				database,
				updated: result.updated ?? undefined,
			}),
		},
	);
