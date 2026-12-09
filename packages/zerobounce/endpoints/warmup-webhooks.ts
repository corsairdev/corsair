import { asRecord } from 'corsair/core';
import type { ZeroBounceEndpoints } from '..';
import { ZeroBounceAPIError } from '../client';
import { call } from './call';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';
import { changed, warmup } from './warmup-request';

// Warmup webhook endpoints, signed with Standard Webhooks (see
// webhooks/index.ts). A team can register 5; a 6th or a repeated URL answers
// 409. About a minute after registering, ZeroBounce sends `webhook.test`, and
// any 2xx activates the endpoint. The secret comes back once, from create.
// Reference: https://www.zerobounce.net/docs/warmup-api/webhooks

const hook = (id: string, rest = '') =>
	`/webhooks/${encodeURIComponent(id)}${rest}`;

export const listEventTypes: ZeroBounceEndpoints['warmupWebhooksListEventTypes'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'warmupWebhooks.listEventTypes',
				input: Inputs.listWarmupWebhookEventTypes,
				output: Outputs.listWarmupWebhookEventTypes,
			},
			input,
			() => warmup(ctx, { method: 'GET', path: '/webhooks/event-types' }),
		);

export const list: ZeroBounceEndpoints['warmupWebhooksList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'warmupWebhooks.list',
			input: Inputs.listWarmupWebhooks,
			output: Outputs.listWarmupWebhooks,
		},
		input,
		() => warmup(ctx, { method: 'GET', path: '/webhooks' }),
	);

export const get: ZeroBounceEndpoints['warmupWebhooksGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'warmupWebhooks.get',
			input: Inputs.getWarmupWebhook,
			output: Outputs.getWarmupWebhook,
		},
		input,
		({ id }) => warmup(ctx, { method: 'GET', path: hook(id) }),
		({ id }, result) => ({ id, status: result.status ?? undefined }),
	);

// The URL and secret stay out of the log.
export const create: ZeroBounceEndpoints['warmupWebhooksCreate'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupWebhooks.create',
			input: Inputs.createWarmupWebhook,
			output: Outputs.createWarmupWebhook,
		},
		input,
		(parsed) =>
			warmup(ctx, { method: 'POST', path: '/webhooks', body: parsed }),
		(parsed, result) => ({
			id: String(result.id),
			events: parsed.event_types.join(','),
		}),
	);

export const update: ZeroBounceEndpoints['warmupWebhooksUpdate'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupWebhooks.update',
			input: Inputs.updateWarmupWebhook,
			output: Outputs.updateWarmupWebhook,
		},
		input,
		({ id, ...body }) => warmup(ctx, { method: 'PATCH', path: hook(id), body }),
		({ id }, result) => ({ id, status: result.status ?? undefined }),
	);

export const remove: ZeroBounceEndpoints['warmupWebhooksDelete'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupWebhooks.delete',
			input: Inputs.deleteWarmupWebhook,
			output: Outputs.deleteWarmupWebhook,
		},
		input,
		async ({ id }) =>
			changed(
				await warmup(ctx, { method: 'DELETE', path: hook(id), emptyOk: true }),
				'DELETE',
			),
		({ id }) => ({ id }),
	);

export const sendTest: ZeroBounceEndpoints['warmupWebhooksSendTest'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupWebhooks.sendTest',
			input: Inputs.testWarmupWebhook,
			output: Outputs.testWarmupWebhook,
		},
		input,
		({ id }) => warmup(ctx, { method: 'POST', path: hook(id, '/test') }),
		({ id }, result) => ({ id, event_id: result.event_id }),
	);

// ZeroBounce shows the new secret once. An answer without it means the
// rotation may have happened with the secret lost, so it fails with that
// message instead of reading as a success; it is never replayed. The secret
// is never logged.
export const rotateSecret: ZeroBounceEndpoints['warmupWebhooksRotateSecret'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'warmupWebhooks.rotateSecret',
			input: Inputs.rotateWarmupWebhookSecret,
			output: Outputs.rotateWarmupWebhookSecret,
		},
		input,
		async ({ id, expire_previous_in_hours }) => {
			const body = await warmup(ctx, {
				method: 'POST',
				path: hook(id, '/rotate-secret'),
				body:
					expire_previous_in_hours === undefined
						? {}
						: { expire_previous_in_hours },
				// Read as bytes, so an empty answer reaches the secret check
				// below and a cut-off one fails as an unknown outcome.
				emptyOk: true,
			});
			const secret = asRecord(body)?.secret;
			if (typeof secret !== 'string' || !secret) {
				throw new ZeroBounceAPIError(
					'ZeroBounce: the rotation answer had no new secret. The secret may have been rotated anyway: check warmupWebhooks.get and rotate again if deliveries stop verifying.',
					{ status: 200, code: 'REQUEST_FAILED', method: 'POST' },
				);
			}
			return body;
		},
		({ id, expire_previous_in_hours }) => ({ id, expire_previous_in_hours }),
	);

export const endPreviousSecret: ZeroBounceEndpoints['warmupWebhooksEndPreviousSecret'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'warmupWebhooks.endPreviousSecret',
				input: Inputs.endWarmupWebhookPreviousSecret,
				output: Outputs.endWarmupWebhookPreviousSecret,
			},
			input,
			async ({ id }) =>
				changed(
					await warmup(ctx, {
						method: 'DELETE',
						path: hook(id, '/previous-secret'),
						emptyOk: true,
					}),
					'DELETE',
				),
			({ id }) => ({ id }),
		);

export const listDeliveries: ZeroBounceEndpoints['warmupWebhooksListDeliveries'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'warmupWebhooks.listDeliveries',
				input: Inputs.listWarmupWebhookDeliveries,
				output: Outputs.listWarmupWebhookDeliveries,
			},
			input,
			({ id }) => warmup(ctx, { method: 'GET', path: hook(id, '/deliveries') }),
			({ id }) => ({ id }),
		);
