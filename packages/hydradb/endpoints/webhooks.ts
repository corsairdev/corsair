import type { HydraDbEndpoints } from '..';
import { segment } from '../client';
import { call } from './call';
import {
	HydraDbEndpointInputSchemas as Inputs,
	HydraDbEndpointOutputSchemas as Outputs,
} from './types';

// One webhook per organization: the registration routes carry no ID. Signing
// secrets pass through request bodies only; the log callbacks below never
// include them, and makeHydraDbRequest drops bodies from errors.

export const register: HydraDbEndpoints['webhooksRegister'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.register',
			input: Inputs.webhooksRegister,
			output: Outputs.webhooksRegister,
		},
		input,
		({ url, event_types, signing_secret, generate_signing_secret }) => ({
			method: 'POST',
			path: '/webhooks/indexing',
			body: { url, event_types, signing_secret, generate_signing_secret },
		}),
		{
			log: (_input, result) => ({
				registered: result.registered,
				url: result.url ?? undefined,
				secretConfigured: result.signing_secret_configured ?? undefined,
			}),
		},
	);

export const get: HydraDbEndpoints['webhooksGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.get',
			input: Inputs.webhooksGet,
			output: Outputs.webhooksGet,
		},
		input,
		() => ({ method: 'GET', path: '/webhooks/indexing' }),
		{
			log: (_input, result) => ({
				registered: result.registered,
				secretConfigured: result.signing_secret_configured ?? undefined,
			}),
		},
	);

export const remove: HydraDbEndpoints['webhooksRemove'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.delete',
			input: Inputs.webhooksRemove,
			output: Outputs.webhooksRemove,
		},
		input,
		() => ({ method: 'DELETE', path: '/webhooks/indexing' }),
		{
			log: (_input, result) => ({ deleted: result.deleted }),
		},
	);

export const listDeliveries: HydraDbEndpoints['webhooksListDeliveries'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'webhooks.listDeliveries',
			input: Inputs.webhooksListDeliveries,
			output: Outputs.webhooksListDeliveries,
		},
		input,
		({ limit, cursor, status }) => ({
			method: 'GET',
			path: '/webhooks/indexing/deliveries',
			query: { limit, cursor, status },
		}),
		{
			log: (_input, result) => ({
				deliveries: result.deliveries.length,
			}),
		},
	);

export const getDelivery: HydraDbEndpoints['webhooksGetDelivery'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'webhooks.getDelivery',
			input: Inputs.webhooksGetDelivery,
			output: Outputs.webhooksGetDelivery,
		},
		input,
		({ delivery_id }) => ({
			method: 'GET',
			path: `/webhooks/indexing/deliveries/${segment(delivery_id)}`,
		}),
		{
			log: (_input, result) => ({
				deliveryId: result.delivery_id,
				status: result.status ?? undefined,
			}),
		},
	);

export const retryDelivery: HydraDbEndpoints['webhooksRetryDelivery'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'webhooks.retryDelivery',
			input: Inputs.webhooksRetryDelivery,
			output: Outputs.webhooksRetryDelivery,
		},
		input,
		({ delivery_id }) => ({
			method: 'POST',
			path: `/webhooks/indexing/deliveries/${segment(delivery_id)}/retry`,
		}),
		{
			log: ({ delivery_id }, result) => ({
				deliveryId: delivery_id,
				queued: result.queued ?? undefined,
			}),
		},
	);

export const setSigningSecret: HydraDbEndpoints['webhooksSetSigningSecret'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'webhooks.setSigningSecret',
			input: Inputs.webhooksSetSigningSecret,
			output: Outputs.webhooksSetSigningSecret,
		},
		input,
		({ signing_secret }) => ({
			method: 'POST',
			path: '/webhooks/indexing/signing-secret',
			// Omitting the body asks HydraDB to generate a secret.
			body: { signing_secret },
		}),
		{
			// Only the generated flag is logged, never the secret itself.
			log: (_input, result) => ({ generated: result.generated ?? undefined }),
		},
	);

export const disableSigningSecret: HydraDbEndpoints['webhooksDisableSigningSecret'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'webhooks.disableSigningSecret',
				input: Inputs.webhooksDisableSigningSecret,
				output: Outputs.webhooksDisableSigningSecret,
			},
			input,
			() => ({ method: 'DELETE', path: '/webhooks/indexing/signing-secret' }),
			{
				log: (_input, result) => ({
					secretConfigured: result.signing_secret_configured ?? undefined,
				}),
			},
		);

export const test: HydraDbEndpoints['webhooksTest'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'webhooks.test',
			input: Inputs.webhooksTest,
			output: Outputs.webhooksTest,
		},
		input,
		() => ({ method: 'POST', path: '/webhooks/indexing/test' }),
		{
			log: (_input, result) => ({
				delivered: result.delivered,
				statusCode: result.status_code ?? undefined,
			}),
		},
	);
