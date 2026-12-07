import type { HydraDbEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	HydraDbEndpointInputSchemas as Inputs,
	HydraDbEndpointOutputSchemas as Outputs,
} from './types';

// Every /connectors route answers a bare success body; their errors still use
// the envelope (handled in the client). discover is a GET but starts a
// provider scan, so it stays a write.
export const list: HydraDbEndpoints['connectorsList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.list',
			input: Inputs.connectorsList,
			output: Outputs.connectorsList,
		},
		input,
		({ provider, include }) => ({
			method: 'GET',
			path: '/connectors',
			query: { provider, include },
			bare: true,
		}),
		{
			log: (_input, result) => ({
				connectors: result.connectors.length,
			}),
		},
	);

export const create: HydraDbEndpoints['connectorsCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.create',
			input: Inputs.connectorsCreate,
			output: Outputs.connectorsCreate,
		},
		input,
		({
			provider,
			name,
			auth_type,
			database,
			collection,
			credential_id,
			credentials,
			enforce_acl,
			custom_instructions,
			provider_account_scope,
			sync_interval_seconds,
		}) => ({
			method: 'POST',
			path: '/connectors',
			body: {
				provider,
				name,
				auth_type,
				database,
				collection,
				credential_id,
				credentials,
				enforce_acl,
				custom_instructions,
				provider_account_scope,
				sync_interval_seconds,
			},
			bare: true,
		}),
		{
			log: ({ provider }, result) => ({
				provider,
				connectorId: result.connector_id,
			}),
		},
	);

export const providers: HydraDbEndpoints['connectorsProviders'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'connectors.providers',
			input: Inputs.connectorsProviders,
			output: Outputs.connectorsProviders,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: '/connectors/providers',
			query: { id },
			bare: true,
		}),
		{
			log: (_input, result) => ({
				providers: result.providers?.length ?? undefined,
			}),
		},
	);

export const get: HydraDbEndpoints['connectorsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.get',
			input: Inputs.connectorsGet,
			output: Outputs.connectorsGet,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/connectors/${segment(id)}`,
			bare: true,
		}),
		{
			log: ({ id }, result) => ({
				id,
				provider: result.provider ?? undefined,
			}),
		},
	);

export const update: HydraDbEndpoints['connectorsUpdate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.update',
			input: Inputs.connectorsUpdate,
			output: Outputs.connectorsUpdate,
		},
		input,
		({
			id,
			credentials,
			custom_instructions,
			enforce_acl,
			sync_interval_seconds,
		}) => ({
			method: 'PATCH',
			path: `/connectors/${segment(id)}`,
			body: {
				credentials,
				custom_instructions,
				enforce_acl,
				sync_interval_seconds,
			},
			bare: true,
		}),
		{
			log: ({ id }) => ({ id }),
		},
	);

export const remove: HydraDbEndpoints['connectorsRemove'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.delete',
			input: Inputs.connectorsRemove,
			output: Outputs.connectorsRemove,
		},
		input,
		({ id }) => ({
			method: 'DELETE',
			path: `/connectors/${segment(id)}`,
			bare: true,
		}),
		{
			log: ({ id }, result) => ({
				id,
				deleted: result.deleted ?? undefined,
			}),
		},
	);

export const configure: HydraDbEndpoints['connectorsConfigure'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'connectors.configure',
			input: Inputs.connectorsConfigure,
			output: Outputs.connectorsConfigure,
		},
		input,
		({
			id,
			resources,
			full_visibility_roles,
			lookback_days,
			table_configs,
		}) => ({
			method: 'POST',
			path: `/connectors/${segment(id)}/configure`,
			body: { resources, full_visibility_roles, lookback_days, table_configs },
			bare: true,
		}),
		{
			log: ({ id }, result) => ({
				id,
				configured: result.configured ?? undefined,
			}),
		},
	);

export const discover: HydraDbEndpoints['connectorsDiscover'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.discover',
			input: Inputs.connectorsDiscover,
			output: Outputs.connectorsDiscover,
		},
		input,
		({ id, cursor, limit }) => ({
			method: 'GET',
			path: `/connectors/${segment(id)}/discover`,
			query: { cursor, limit },
			replaySafe: false,
			bare: true,
		}),
		{
			log: ({ id }, result) => ({
				id,
				resources: result.resources?.length ?? undefined,
				hasMore: result.has_more ?? undefined,
			}),
		},
	);

export const pause: HydraDbEndpoints['connectorsPause'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.pause',
			input: Inputs.connectorsPause,
			output: Outputs.connectorsPause,
		},
		input,
		({ id }) => ({
			method: 'POST',
			path: `/connectors/${segment(id)}/pause`,
			bare: true,
		}),
		{
			log: ({ id }, result) => ({ id, paused: result.paused ?? undefined }),
		},
	);

export const resume: HydraDbEndpoints['connectorsResume'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.resume',
			input: Inputs.connectorsResume,
			output: Outputs.connectorsResume,
		},
		input,
		({ id }) => ({
			method: 'POST',
			path: `/connectors/${segment(id)}/resume`,
			bare: true,
		}),
		{
			log: ({ id }, result) => ({ id, paused: result.paused ?? undefined }),
		},
	);

export const status: HydraDbEndpoints['connectorsStatus'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.status',
			input: Inputs.connectorsStatus,
			output: Outputs.connectorsStatus,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/connectors/${segment(id)}/status`,
			bare: true,
		}),
		{
			log: ({ id }, result) => ({
				id,
				status: result.status ?? undefined,
				resourcesFailing: result.resources_failing ?? undefined,
			}),
		},
	);

export const sync: HydraDbEndpoints['connectorsSync'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'connectors.sync',
			input: Inputs.connectorsSync,
			output: Outputs.connectorsSync,
		},
		input,
		({ id }) => ({
			method: 'POST',
			path: `/connectors/${segment(id)}/sync`,
			bare: true,
		}),
		{
			log: ({ id }, result) => ({
				id,
				runId: result.run_id ?? undefined,
			}),
		},
	);

export const listResources: HydraDbEndpoints['connectorsListResources'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'connectors.listResources',
			input: Inputs.connectorsListResources,
			output: Outputs.connectorsListResources,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/connectors/${segment(id)}/resources`,
			bare: true,
		}),
		{
			log: (_input, result) => ({
				resources: result.resources.length,
			}),
		},
	);

export const createResource: HydraDbEndpoints['connectorsCreateResource'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'connectors.createResource',
			input: Inputs.connectorsCreateResource,
			output: Outputs.connectorsCreateResource,
		},
		input,
		({
			id,
			resource_id,
			resource_type,
			display_name,
			acl,
			database_override,
			collection_override,
			filters,
			metadata,
			additional_metadata,
			custom_instructions,
			provider_metadata,
		}) => ({
			method: 'POST',
			path: `/connectors/${segment(id)}/resources`,
			body: {
				resource_id,
				resource_type,
				display_name,
				acl,
				database_override,
				collection_override,
				filters,
				metadata,
				additional_metadata,
				custom_instructions,
				provider_metadata,
			},
			bare: true,
		}),
		{
			log: ({ id }, result) => ({
				id,
				resourceId: result.resource_id,
			}),
		},
	);

export const removeResource: HydraDbEndpoints['connectorsRemoveResource'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'connectors.deleteResource',
			input: Inputs.connectorsRemoveResource,
			output: Outputs.connectorsRemoveResource,
		},
		input,
		({ id, resource_id }) => ({
			method: 'DELETE',
			path: `/connectors/${segment(id)}/resources/${segment(resource_id)}`,
			bare: true,
		}),
		{
			log: ({ id, resource_id }, result) => ({
				id,
				resourceId: resource_id,
				deleted: result.deleted ?? undefined,
			}),
		},
	);

export const updateResource: HydraDbEndpoints['connectorsUpdateResource'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'connectors.updateResource',
			input: Inputs.connectorsUpdateResource,
			output: Outputs.connectorsUpdateResource,
		},
		input,
		({ id, resource_id, acl, custom_instructions }) => ({
			method: 'PATCH',
			path: `/connectors/${segment(id)}/resources/${segment(resource_id)}`,
			body: { acl, custom_instructions },
			bare: true,
		}),
		{
			log: ({ id, resource_id }, result) => ({
				id,
				resourceId: resource_id,
				instructionsUpdated: result.custom_instructions_updated ?? undefined,
			}),
		},
	);
