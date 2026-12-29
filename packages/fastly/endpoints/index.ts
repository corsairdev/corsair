import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { FastlyContext } from '../index';
import { routes } from './routes';
import {
	fastlyEndpointInputSchemas as inputs,
	fastlyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FastlyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Fastly ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Fastly ' +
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
	service: {
		create: operation('service.create'),
		delete: operation('service.delete'),
		get: operation('service.get'),
		listDomains: operation('service.listDomains'),
		list: operation('service.list'),
		search: operation('service.search'),
		update: operation('service.update'),
		updateOwnership: operation('service.updateOwnership'),
	},
	version: {
		activate: operation('version.activate'),
		activateEnvironment: operation('version.activateEnvironment'),
		clone: operation('version.clone'),
		create: operation('version.create'),
		deactivate: operation('version.deactivate'),
		deactivateEnvironment: operation('version.deactivateEnvironment'),
		get: operation('version.get'),
		list: operation('version.list'),
		lock: operation('version.lock'),
		update: operation('version.update'),
		validate: operation('version.validate'),
		changeState: operation('version.changeState'),
	},
	domain: {
		create: operation('domain.create'),
		delete: operation('domain.delete'),
		get: operation('domain.get'),
		list: operation('domain.list'),
		update: operation('domain.update'),
	},
	backend: {
		create: operation('backend.create'),
		delete: operation('backend.delete'),
		get: operation('backend.get'),
		list: operation('backend.list'),
		update: operation('backend.update'),
	},
	healthcheck: {
		create: operation('healthcheck.create'),
		delete: operation('healthcheck.delete'),
		get: operation('healthcheck.get'),
		list: operation('healthcheck.list'),
		update: operation('healthcheck.update'),
	},
	cacheSettings: {
		create: operation('cacheSettings.create'),
		delete: operation('cacheSettings.delete'),
		get: operation('cacheSettings.get'),
		list: operation('cacheSettings.list'),
		update: operation('cacheSettings.update'),
	},
	gzip: {
		create: operation('gzip.create'),
		delete: operation('gzip.delete'),
		get: operation('gzip.get'),
		list: operation('gzip.list'),
		update: operation('gzip.update'),
	},
	requestSettings: {
		create: operation('requestSettings.create'),
		delete: operation('requestSettings.delete'),
		get: operation('requestSettings.get'),
		list: operation('requestSettings.list'),
		update: operation('requestSettings.update'),
	},
	settings: {
		get: operation('settings.get'),
		update: operation('settings.update'),
	},
	pool: {
		create: operation('pool.create'),
		delete: operation('pool.delete'),
		get: operation('pool.get'),
		list: operation('pool.list'),
		update: operation('pool.update'),
	},
	director: {
		create: operation('director.create'),
		delete: operation('director.delete'),
		get: operation('director.get'),
		list: operation('director.list'),
		update: operation('director.update'),
	},
	condition: {
		create: operation('condition.create'),
		delete: operation('condition.delete'),
		get: operation('condition.get'),
		list: operation('condition.list'),
		update: operation('condition.update'),
	},
	dictionary: {
		create: operation('dictionary.create'),
		delete: operation('dictionary.delete'),
		get: operation('dictionary.get'),
		list: operation('dictionary.list'),
		update: operation('dictionary.update'),
	},
	acl: {
		create: operation('acl.create'),
		delete: operation('acl.delete'),
		get: operation('acl.get'),
		list: operation('acl.list'),
		update: operation('acl.update'),
	},
	aclEntry: {
		update: operation('aclEntry.update'),
		create: operation('aclEntry.create'),
		delete: operation('aclEntry.delete'),
		get: operation('aclEntry.get'),
		list: operation('aclEntry.list'),
	},
	purge: {
		clearTags: operation('purge.clearTags'),
		clearUrl: operation('purge.clearUrl'),
		clearAll: operation('purge.clearAll'),
		clearTag: operation('purge.clearTag'),
	},
	contact: {
		create: operation('contact.create'),
		delete: operation('contact.delete'),
		list: operation('contact.list'),
	},
	content: {
		check: operation('content.check'),
	},
	configStore: {
		create: operation('configStore.create'),
		delete: operation('configStore.delete'),
		get: operation('configStore.get'),
		getInfo: operation('configStore.getInfo'),
		list: operation('configStore.list'),
		update: operation('configStore.update'),
	},
	configStoreItem: {
		create: operation('configStoreItem.create'),
		delete: operation('configStoreItem.delete'),
		get: operation('configStoreItem.get'),
		list: operation('configStoreItem.list'),
		update: operation('configStoreItem.update'),
		upsert: operation('configStoreItem.upsert'),
	},
	dictionaryItem: {
		create: operation('dictionaryItem.create'),
		delete: operation('dictionaryItem.delete'),
		get: operation('dictionaryItem.get'),
		list: operation('dictionaryItem.list'),
		update: operation('dictionaryItem.update'),
		upsert: operation('dictionaryItem.upsert'),
	},
	dictionaryInfo: {
		get: operation('dictionaryInfo.get'),
	},
	directorBackend: {
		create: operation('directorBackend.create'),
		delete: operation('directorBackend.delete'),
		get: operation('directorBackend.get'),
	},
	header: {
		create: operation('header.create'),
		delete: operation('header.delete'),
		get: operation('header.get'),
		list: operation('header.list'),
		update: operation('header.update'),
	},
	http3: {
		create: operation('http3.create'),
		delete: operation('http3.delete'),
		get: operation('http3.get'),
	},
	imageOptimizerDefaultSettings: {
		get: operation('imageOptimizerDefaultSettings.get'),
	},
	pop: {
		list: operation('pop.list'),
	},
	rateLimiter: {
		create: operation('rateLimiter.create'),
		delete: operation('rateLimiter.delete'),
		get: operation('rateLimiter.get'),
		list: operation('rateLimiter.list'),
		update: operation('rateLimiter.update'),
	},
	resource: {
		create: operation('resource.create'),
		delete: operation('resource.delete'),
		get: operation('resource.get'),
		list: operation('resource.list'),
		update: operation('resource.update'),
	},
	responseObject: {
		update: operation('responseObject.update'),
		create: operation('responseObject.create'),
		delete: operation('responseObject.delete'),
		get: operation('responseObject.get'),
		list: operation('responseObject.list'),
	},
	server: {
		create: operation('server.create'),
		delete: operation('server.delete'),
		get: operation('server.get'),
		list: operation('server.list'),
		update: operation('server.update'),
	},
	snippet: {
		create: operation('snippet.create'),
		delete: operation('snippet.delete'),
		get: operation('snippet.get'),
		getDynamic: operation('snippet.getDynamic'),
		list: operation('snippet.list'),
		update: operation('snippet.update'),
		updateDynamic: operation('snippet.updateDynamic'),
	},
	tlsCertificates: {
		getBlob: operation('tlsCertificates.getBlob'),
	},
	user: {
		create: operation('user.create'),
		delete: operation('user.delete'),
		getCurrent: operation('user.getCurrent'),
		get: operation('user.get'),
		update: operation('user.update'),
	},
	vcl: {
		create: operation('vcl.create'),
		delete: operation('vcl.delete'),
		download: operation('vcl.download'),
		getBoilerplate: operation('vcl.getBoilerplate'),
		get: operation('vcl.get'),
		getGenerated: operation('vcl.getGenerated'),
		list: operation('vcl.list'),
		setMain: operation('vcl.setMain'),
		update: operation('vcl.update'),
	},
	vclDiff: {
		compareVersions: operation('vclDiff.compareVersions'),
	},
	customer: {
		delete: operation('customer.delete'),
		get: operation('customer.get'),
		getCurrent: operation('customer.getCurrent'),
		listUsers: operation('customer.listUsers'),
		update: operation('customer.update'),
	},
	billingInvoices: {
		get: operation('billingInvoices.get'),
		getMonthToDate: operation('billingInvoices.getMonthToDate'),
	},
	apexRedirect: {
		create: operation('apexRedirect.create'),
		delete: operation('apexRedirect.delete'),
		get: operation('apexRedirect.get'),
		list: operation('apexRedirect.list'),
		update: operation('apexRedirect.update'),
	},
	managedDomains: {
		get: operation('managedDomains.get'),
		list: operation('managedDomains.list'),
	},
	routingConfigs: {
		activateDraft: operation('routingConfigs.activateDraft'),
		deactivate: operation('routingConfigs.deactivate'),
		get: operation('routingConfigs.get'),
		getPath: operation('routingConfigs.getPath'),
		getRule: operation('routingConfigs.getRule'),
		reactivateVersion: operation('routingConfigs.reactivateVersion'),
	},
	iamRoles: {
		get: operation('iamRoles.get'),
		list: operation('iamRoles.list'),
	},
};
