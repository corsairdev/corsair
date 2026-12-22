import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DromoContext } from '../index';
import { routes } from './routes';
import {
	dromoEndpointInputSchemas as inputs,
	dromoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DromoContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Dromo ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		// Vendor-defined values are validated at the endpoint boundary. Open maps keep customer-defined fields.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Dromo ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	schemas: {
		list: operation('schemas.list'),
		get: operation('schemas.get'),
		create: operation('schemas.create'),
		update: operation('schemas.update'),
		delete: operation('schemas.delete'),
	},
	uploads: {
		list: operation('uploads.list'),
		get: operation('uploads.get'),
		delete: operation('uploads.delete'),
		getDownloadUrl: operation('uploads.getDownloadUrl'),
	},
	imports: {
		getDownloadUrl: operation('imports.getDownloadUrl'),
		list: operation('imports.list'),
		get: operation('imports.get'),
		create: operation('imports.create'),
		createBatch: operation('imports.createBatch'),
		delete: operation('imports.delete'),
		upload: operation('imports.upload'),
	},
	sftpCredentials: {
		list: operation('sftpCredentials.list'),
		get: operation('sftpCredentials.get'),
		create: operation('sftpCredentials.create'),
		update: operation('sftpCredentials.update'),
		delete: operation('sftpCredentials.delete'),
		test: operation('sftpCredentials.test'),
	},
	sftpConnectors: {
		list: operation('sftpConnectors.list'),
		get: operation('sftpConnectors.get'),
		create: operation('sftpConnectors.create'),
		update: operation('sftpConnectors.update'),
		delete: operation('sftpConnectors.delete'),
	},
	sessions: {
		create: operation('sessions.create'),
		delete: operation('sessions.delete'),
	},
};
export { endpoints as dromoEndpointsNested };
