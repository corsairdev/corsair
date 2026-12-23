import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { DNSimpleContext } from '../index';
import { routes } from './routes';
import {
	dnsimpleEndpointInputSchemas as inputs,
	dnsimpleEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DNSimpleContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid DNSimple ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await sendAuthorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty DNSimple ' +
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
	accounts: { list: operation('accounts.list') },
	identity: { current: operation('identity.current') },
	billing: { listCharges: operation('billing.listCharges') },
	domains: {
		list: operation('domains.list'),
		create: operation('domains.create'),
		get: operation('domains.get'),
		delete: operation('domains.delete'),
		researchStatus: operation('domains.researchStatus'),
	},
	dnssec: {
		get: operation('dnssec.get'),
		enable: operation('dnssec.enable'),
		disable: operation('dnssec.disable'),
	},
	delegationSigners: {
		list: operation('delegationSigners.list'),
		create: operation('delegationSigners.create'),
		get: operation('delegationSigners.get'),
		delete: operation('delegationSigners.delete'),
	},
	emailForwards: {
		list: operation('emailForwards.list'),
		create: operation('emailForwards.create'),
		get: operation('emailForwards.get'),
		delete: operation('emailForwards.delete'),
	},
	pushes: {
		initiate: operation('pushes.initiate'),
		list: operation('pushes.list'),
		accept: operation('pushes.accept'),
		reject: operation('pushes.reject'),
	},
	certificates: {
		list: operation('certificates.list'),
		get: operation('certificates.get'),
		download: operation('certificates.download'),
		purchase: operation('certificates.purchase'),
		issue: operation('certificates.issue'),
		purchaseRenewal: operation('certificates.purchaseRenewal'),
		issueRenewal: operation('certificates.issueRenewal'),
	},
	tlds: {
		list: operation('tlds.list'),
		get: operation('tlds.get'),
		getExtendedAttributes: operation('tlds.getExtendedAttributes'),
	},
	registrar: {
		checkAvailability: operation('registrar.checkAvailability'),
		prices: operation('registrar.prices'),
		register: operation('registrar.register'),
		getRegistration: operation('registrar.getRegistration'),
		transfer: operation('registrar.transfer'),
		getTransfer: operation('registrar.getTransfer'),
		cancelTransfer: operation('registrar.cancelTransfer'),
		renew: operation('registrar.renew'),
		getRenewal: operation('registrar.getRenewal'),
		restore: operation('registrar.restore'),
		getRestore: operation('registrar.getRestore'),
		authorizeTransferOut: operation('registrar.authorizeTransferOut'),
	},
	delegation: {
		get: operation('delegation.get'),
		change: operation('delegation.change'),
		changeToVanity: operation('delegation.changeToVanity'),
		changeFromVanity: operation('delegation.changeFromVanity'),
	},
	transferLock: {
		get: operation('transferLock.get'),
		enable: operation('transferLock.enable'),
		disable: operation('transferLock.disable'),
	},
	autoRenewal: {
		enable: operation('autoRenewal.enable'),
		disable: operation('autoRenewal.disable'),
	},
	whoisPrivacy: {
		enable: operation('whoisPrivacy.enable'),
		disable: operation('whoisPrivacy.disable'),
	},
	primaryServers: {
		list: operation('primaryServers.list'),
		create: operation('primaryServers.create'),
		get: operation('primaryServers.get'),
		remove: operation('primaryServers.remove'),
		link: operation('primaryServers.link'),
		unlink: operation('primaryServers.unlink'),
	},
	zones: {
		createSecondary: operation('zones.createSecondary'),
		list: operation('zones.list'),
		get: operation('zones.get'),
		getFile: operation('zones.getFile'),
		checkDistribution: operation('zones.checkDistribution'),
		updateNameServers: operation('zones.updateNameServers'),
		activate: operation('zones.activate'),
		deactivate: operation('zones.deactivate'),
	},
	records: {
		list: operation('records.list'),
		create: operation('records.create'),
		get: operation('records.get'),
		update: operation('records.update'),
		delete: operation('records.delete'),
		batchChange: operation('records.batchChange'),
		checkDistribution: operation('records.checkDistribution'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		delete: operation('contacts.delete'),
	},
	registrantChanges: {
		list: operation('registrantChanges.list'),
		create: operation('registrantChanges.create'),
		check: operation('registrantChanges.check'),
		get: operation('registrantChanges.get'),
		delete: operation('registrantChanges.delete'),
	},
	services: {
		list: operation('services.list'),
		get: operation('services.get'),
		listApplied: operation('services.listApplied'),
		apply: operation('services.apply'),
		unapply: operation('services.unapply'),
	},
	templates: {
		list: operation('templates.list'),
		create: operation('templates.create'),
		get: operation('templates.get'),
		update: operation('templates.update'),
		delete: operation('templates.delete'),
		apply: operation('templates.apply'),
	},
	templateRecords: {
		list: operation('templateRecords.list'),
		create: operation('templateRecords.create'),
		get: operation('templateRecords.get'),
		delete: operation('templateRecords.delete'),
	},
	vanity: {
		enable: operation('vanity.enable'),
		disable: operation('vanity.disable'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		delete: operation('webhooks.delete'),
	},
	analytics: { query: operation('analytics.query') },
};
