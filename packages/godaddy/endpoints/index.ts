import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { GoDaddyContext } from '../index';
import { routes } from './routes';
import {
	godaddyEndpointInputSchemas as inputs,
	godaddyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<GoDaddyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid GoDaddy ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty GoDaddy ' +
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
	suggestions: { suggestDomains: operation('suggestions.suggestDomains') },
	checkAvailability: {
		getDomainAvailability: operation('checkAvailability.getDomainAvailability'),
		checkAvailability: operation('checkAvailability.checkAvailability'),
	},
	registrations: {
		getRegistration: operation('registrations.getRegistration'),
	},
	profileSchemas: {
		getProfileSchema: operation('profileSchemas.getProfileSchema'),
	},
	renewals: { getRenewal: operation('renewals.getRenewal') },
	domains: { list: operation('domains.list') },
	domainNames: {
		getDomain: operation('domainNames.getDomain'),
		updateNameservers: operation('domainNames.updateNameservers'),
		setAutoRenew: operation('domainNames.setAutoRenew'),
		setTransferLock: operation('domainNames.setTransferLock'),
	},
	zones: {
		listDNSRecords: operation('zones.listDNSRecords'),
		createDNSRecord: operation('zones.createDNSRecord'),
		replaceDNSRecord: operation('zones.replaceDNSRecord'),
		deleteDNSRecord: operation('zones.deleteDNSRecord'),
	},
	operations: { getOperation: operation('operations.getOperation') },
};
