import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { makeKrogerRequest } from '../client';
import type { KrogerContext } from '../index';
import type {
	KrogerEndpointInputs,
	KrogerEndpointOutputs,
	KrogerOperation,
} from './types';
import { krogerEndpointSchemas } from './types';

type Route = {
	method: 'GET' | 'HEAD' | 'PUT';
	path: string;
	query?: Record<string, string>;
	shopper?: true;
};

const routes: Record<KrogerOperation, Route> = {
	'products.list': {
		method: 'GET',
		path: '/products',
		query: {
			term: 'filter.term',
			locationId: 'filter.locationId',
			productIds: 'filter.productId',
			brands: 'filter.brand',
			fulfillment: 'filter.fulfillment',
			start: 'filter.start',
			limit: 'filter.limit',
		},
	},
	'products.get': {
		method: 'GET',
		path: '/products/{productId}',
		query: { locationId: 'filter.locationId' },
	},
	'locations.list': {
		method: 'GET',
		path: '/locations',
		query: {
			zipCode: 'filter.zipCode.near',
			coordinates: 'filter.latLong.near',
			latitude: 'filter.lat.near',
			longitude: 'filter.lon.near',
			radiusInMiles: 'filter.radiusInMiles',
			limit: 'filter.limit',
			chain: 'filter.chain',
			departments: 'filter.department',
		},
	},
	'locations.get': { method: 'GET', path: '/locations/{locationId}' },
	'locations.exists': { method: 'HEAD', path: '/locations/{locationId}' },
	'chains.list': { method: 'GET', path: '/chains' },
	'chains.get': { method: 'GET', path: '/chains/{name}' },
	'chains.exists': { method: 'HEAD', path: '/chains/{name}' },
	'departments.list': { method: 'GET', path: '/departments' },
	'departments.get': { method: 'GET', path: '/departments/{departmentId}' },
	'departments.exists': { method: 'HEAD', path: '/departments/{departmentId}' },
	'identity.getProfile': {
		method: 'GET',
		path: '/identity/profile',
		shopper: true,
	},
	'cart.add': { method: 'PUT', path: '/cart/add', shopper: true },
};

function issuePaths(issues: readonly z.core.$ZodIssue[]): string {
	return issues
		.slice(0, 5)
		.map((issue) => `${issue.path.join('.') || 'input'} (${issue.code})`)
		.join(', ');
}

export function endpoint<Id extends KrogerOperation>(
	name: Id,
): CorsairEndpoint<
	KrogerContext,
	KrogerEndpointInputs[Id],
	KrogerEndpointOutputs[Id]
> {
	return async (ctx, input) => {
		const route = routes[name];
		if (route.shopper && ctx.options.authType === 'api_key') {
			throw new AuthMissingError(
				'kroger',
				'oauth_2',
				'This operation requires a connected Kroger shopper account',
			);
		}
		const schemas = krogerEndpointSchemas[name];
		const parsed = schemas.input.safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid Kroger ${name} input: ${issuePaths(parsed.error.issues)}`,
			);
		const fields = parsed.data as Record<string, unknown>;
		const path: Record<string, string> = {};
		for (const [, parameter] of route.path.matchAll(/\{(\w+)\}/g)) {
			if (parameter) path[parameter] = String(fields[parameter]);
		}
		const query: Record<string, unknown> = {};
		for (const [field, wire] of Object.entries(route.query ?? {})) {
			const value = fields[field];
			if (value !== undefined)
				query[wire] = Array.isArray(value)
					? value.join(field === 'brands' ? '|' : ',')
					: value;
		}
		let result: unknown;
		try {
			result = await makeKrogerRequest(ctx.key, {
				method: route.method,
				url: route.path,
				path,
				query,
				...(route.method === 'PUT'
					? { body: fields, mediaType: 'application/json' }
					: {}),
			});
		} catch (error) {
			if (
				route.method === 'HEAD' &&
				error instanceof ApiError &&
				error.status === 404
			) {
				return schemas.output.parse({
					exists: false,
				}) as KrogerEndpointOutputs[Id];
			}
			throw error;
		}
		const response =
			route.method === 'HEAD'
				? { exists: true }
				: route.method === 'PUT'
					? { success: true }
					: result;
		const output = schemas.output.safeParse(response);
		if (!output.success)
			throw new Error(
				`Invalid Kroger ${name} response: ${issuePaths(output.error.issues)}`,
			);
		await logEventFromContext(
			ctx,
			'kroger.operation',
			{ operationId: name },
			'completed',
		);
		return output.data as KrogerEndpointOutputs[Id];
	};
}

export const krogerEndpointsNested = {
	products: { list: endpoint('products.list'), get: endpoint('products.get') },
	locations: {
		list: endpoint('locations.list'),
		get: endpoint('locations.get'),
		exists: endpoint('locations.exists'),
	},
	chains: {
		list: endpoint('chains.list'),
		get: endpoint('chains.get'),
		exists: endpoint('chains.exists'),
	},
	departments: {
		list: endpoint('departments.list'),
		get: endpoint('departments.get'),
		exists: endpoint('departments.exists'),
	},
	identity: { getProfile: endpoint('identity.getProfile') },
	cart: { add: endpoint('cart.add') },
} as const;
