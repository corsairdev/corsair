import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { XataContext } from '../index';
import { routes } from './routes';
import {
	xataEndpointInputSchemas as inputs,
	xataEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<XataContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Xata ' +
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
				'Invalid or empty Xata ' +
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
	organizations: {
		list: operation('organizations.list'),
		create: operation('organizations.create'),
		get: operation('organizations.get'),
		update: operation('organizations.update'),
		delete: operation('organizations.delete'),
		keys: operation('organizations.keys'),
		createKey: operation('organizations.createKey'),
		deleteKeys: operation('organizations.deleteKeys'),
		requestDeletion: operation('organizations.requestDeletion'),
		membershipLimits: operation('organizations.membershipLimits'),
		getLimits: operation('organizations.getLimits'),
		limits: operation('organizations.limits'),
	},
	members: {
		list: operation('members.list'),
		remove: operation('members.remove'),
		listRoles: operation('members.listRoles'),
		setRole: operation('members.setRole'),
	},
	invitations: {
		list: operation('invitations.list'),
		create: operation('invitations.create'),
		get: operation('invitations.get'),
		delete: operation('invitations.delete'),
		resend: operation('invitations.resend'),
	},
	sso: {
		get: operation('sso.get'),
		claimDomain: operation('sso.claimDomain'),
		removeDomain: operation('sso.removeDomain'),
		verifyDomain: operation('sso.verifyDomain'),
		createProvider: operation('sso.createProvider'),
		updateProvider: operation('sso.updateProvider'),
		removeProvider: operation('sso.removeProvider'),
		setEnforcement: operation('sso.setEnforcement'),
	},
	billing: {
		createCheckoutSession: operation('billing.createCheckoutSession'),
		createPaymentMethodSession: operation('billing.createPaymentMethodSession'),
		getCustomer: operation('billing.getCustomer'),
		updateCustomer: operation('billing.updateCustomer'),
		listInvoices: operation('billing.listInvoices'),
		upcomingInvoice: operation('billing.upcomingInvoice'),
	},
	keys: {
		list: operation('keys.list'),
		create: operation('keys.create'),
		delete: operation('keys.delete'),
	},
	catalog: {
		regions: operation('catalog.regions'),
		instanceTypes: operation('catalog.instanceTypes'),
		images: operation('catalog.images'),
		extensions: operation('catalog.extensions'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		delete: operation('projects.delete'),
	},
	backups: {
		list: operation('backups.list'),
		get: operation('backups.get'),
		restore: operation('backups.restore'),
	},
	branches: {
		list: operation('branches.list'),
		create: operation('branches.create'),
		get: operation('branches.get'),
		update: operation('branches.update'),
		delete: operation('branches.delete'),
		rotateCredentials: operation('branches.rotateCredentials'),
		metrics: operation('branches.metrics'),
		logs: operation('branches.logs'),
		postgresConfig: operation('branches.postgresConfig'),
	},
	github: {
		listInstallations: operation('github.listInstallations'),
		addInstallation: operation('github.addInstallation'),
		updateInstallation: operation('github.updateInstallation'),
		getRepository: operation('github.getRepository'),
		linkRepository: operation('github.linkRepository'),
		updateRepository: operation('github.updateRepository'),
		unlinkRepository: operation('github.unlinkRepository'),
	},
};
export { endpoints as xataEndpointsNested };
