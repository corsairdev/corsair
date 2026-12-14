import type { GetDpdContext } from '..';
import {
	dpdEmailPrefix,
	dpdForm,
	dpdId,
	dpdPage,
	dpdRequest,
	projectCustomers,
	projectPlain,
	projectPurchases,
	projectStorefronts,
	projectSubscribers,
} from '../client';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

function keyOf(ctx: GetDpdContext): string {
	return ctx.key;
}

const handlers = {
	account: {
		ping: async (ctx: GetDpdContext) =>
			projectPlain(
				await dpdRequest({
					method: 'GET',
					path: '/',
					key: keyOf(ctx),
				}),
			),
	},
	notifications: {
		verify: async (
			ctx: GetDpdContext,
			input: { fields: { key: string; value: string }[] },
		) =>
			projectPlain(
				await dpdRequest({
					method: 'POST',
					path: '/notification/verify',
					key: keyOf(ctx),
					body: dpdForm(input.fields),
				}),
			),
	},
	storefronts: {
		list: async (ctx: GetDpdContext, input: { page?: number }) =>
			projectStorefronts(
				await dpdRequest({
					method: 'GET',
					path: '/storefronts',
					key: keyOf(ctx),
					query: { page: dpdPage(input.page) },
					emptyOnNotFound: true,
				}),
			),
		get: async (ctx: GetDpdContext, input: { storefront_id: string }) =>
			projectStorefronts(
				await dpdRequest({
					method: 'GET',
					path: `/storefronts/${dpdId(input.storefront_id, 'storefront_id')}`,
					key: keyOf(ctx),
				}),
				true,
			),
	},
	customers: {
		list: async (
			ctx: GetDpdContext,
			input: { page?: number; email?: string },
		) =>
			projectCustomers(
				await dpdRequest({
					method: 'GET',
					path: '/customers',
					key: keyOf(ctx),
					query: {
						page: dpdPage(input.page),
						email: dpdEmailPrefix(input.email),
					},
					emptyOnNotFound: true,
				}),
			),
	},
	purchases: {
		list: async (ctx: GetDpdContext, input: { page?: number }) =>
			projectPurchases(
				await dpdRequest({
					method: 'GET',
					path: '/purchases',
					key: keyOf(ctx),
					query: { page: dpdPage(input.page) },
					emptyOnNotFound: true,
				}),
			),
	},
	subscribers: {
		list: async (
			ctx: GetDpdContext,
			input: { storefront_id: string; page?: number },
		) =>
			projectSubscribers(
				await dpdRequest({
					method: 'GET',
					path: `/storefronts/${dpdId(input.storefront_id, 'storefront_id')}/subscribers`,
					key: keyOf(ctx),
					query: { page: dpdPage(input.page) },
					emptyOnNotFound: true,
				}),
			),
		verify: async (
			ctx: GetDpdContext,
			input: {
				storefront_id: string;
				subscriber_id?: string;
				username?: string;
			},
		) => {
			const subscriberId = input.subscriber_id
				? dpdId(input.subscriber_id, 'subscriber_id')
				: undefined;
			const username = dpdEmailPrefix(input.username);
			if (!subscriberId && !username)
				throw new Error('subscriber_id is invalid');
			return projectPlain(
				await dpdRequest({
					method: 'GET',
					path: `/storefronts/${dpdId(input.storefront_id, 'storefront_id')}/subscribers/verify`,
					key: keyOf(ctx),
					query: { id: subscriberId, username },
				}),
			);
		},
	},
} as const;

type Handler = (ctx: GetDpdContext, input: unknown) => Promise<unknown>;

// Handlers receive the caller's raw input and return a projection of the
// provider's JSON, so both sides are parsed here against the declared schemas.
function withSchemas<T extends Record<string, Record<string, unknown>>>(
	nested: T,
): T {
	const checked: Record<string, Record<string, Handler>> = {};
	for (const [group, operations] of Object.entries(nested)) {
		const wrapped: Record<string, Handler> = {};
		for (const [name, handler] of Object.entries(operations)) {
			const id = `${group}.${name}` as keyof typeof EndpointInputSchemas;
			const input = EndpointInputSchemas[id];
			const output = EndpointOutputSchemas[id];
			wrapped[name] = async (ctx, raw) =>
				output.parse(await (handler as Handler)(ctx, input.parse(raw ?? {})));
		}
		checked[group] = wrapped;
	}
	return checked as T;
}

export const getdpdEndpointsNested = withSchemas(handlers);
