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
		if (!input.success) throw new Error('Invalid Fastly ' + id + ' input');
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
		createService: operation('service.createService'),
		deleteService: operation('service.deleteService'),
		getService: operation('service.getService'),
		listServiceDomains: operation('service.listServiceDomains'),
		listServices: operation('service.listServices'),
		searchService: operation('service.searchService'),
		updateService: operation('service.updateService'),
	},
	version: {
		activateServiceVersion: operation('version.activateServiceVersion'),
		activateServiceVersionEnvironment: operation(
			'version.activateServiceVersionEnvironment',
		),
		cloneServiceVersion: operation('version.cloneServiceVersion'),
		createServiceVersion: operation('version.createServiceVersion'),
		deactivateServiceVersion: operation('version.deactivateServiceVersion'),
		deactivateServiceVersionEnvironment: operation(
			'version.deactivateServiceVersionEnvironment',
		),
		getServiceVersion: operation('version.getServiceVersion'),
		listServiceVersions: operation('version.listServiceVersions'),
		lockServiceVersion: operation('version.lockServiceVersion'),
		updateServiceVersion: operation('version.updateServiceVersion'),
		validateServiceVersion: operation('version.validateServiceVersion'),
	},
	domain: {
		createDomain: operation('domain.createDomain'),
		deleteDomain: operation('domain.deleteDomain'),
		getDomain: operation('domain.getDomain'),
		listDomains: operation('domain.listDomains'),
		updateDomain: operation('domain.updateDomain'),
	},
	backend: {
		createBackend: operation('backend.createBackend'),
		deleteBackend: operation('backend.deleteBackend'),
		getBackend: operation('backend.getBackend'),
		listBackends: operation('backend.listBackends'),
		updateBackend: operation('backend.updateBackend'),
	},
	healthcheck: {
		createHealthcheck: operation('healthcheck.createHealthcheck'),
		deleteHealthcheck: operation('healthcheck.deleteHealthcheck'),
		getHealthcheck: operation('healthcheck.getHealthcheck'),
		listHealthchecks: operation('healthcheck.listHealthchecks'),
		updateHealthcheck: operation('healthcheck.updateHealthcheck'),
	},
	cacheSettings: {
		createCacheSettings: operation('cacheSettings.createCacheSettings'),
		deleteCacheSettings: operation('cacheSettings.deleteCacheSettings'),
		getCacheSettings: operation('cacheSettings.getCacheSettings'),
		listCacheSettings: operation('cacheSettings.listCacheSettings'),
		updateCacheSettings: operation('cacheSettings.updateCacheSettings'),
	},
	gzip: {
		createGzipConfig: operation('gzip.createGzipConfig'),
		deleteGzipConfig: operation('gzip.deleteGzipConfig'),
		getGzipConfigs: operation('gzip.getGzipConfigs'),
		listGzipConfigs: operation('gzip.listGzipConfigs'),
		updateGzipConfig: operation('gzip.updateGzipConfig'),
	},
	requestSettings: {
		createRequestSettings: operation('requestSettings.createRequestSettings'),
		deleteRequestSettings: operation('requestSettings.deleteRequestSettings'),
		getRequestSettings: operation('requestSettings.getRequestSettings'),
		listRequestSettings: operation('requestSettings.listRequestSettings'),
		updateRequestSettings: operation('requestSettings.updateRequestSettings'),
	},
	settings: {
		getServiceSettings: operation('settings.getServiceSettings'),
		updateServiceSettings: operation('settings.updateServiceSettings'),
	},
	pool: {
		createServerPool: operation('pool.createServerPool'),
		deleteServerPool: operation('pool.deleteServerPool'),
		getServerPool: operation('pool.getServerPool'),
		listServerPools: operation('pool.listServerPools'),
		updateServerPool: operation('pool.updateServerPool'),
	},
	director: {
		createDirector: operation('director.createDirector'),
		deleteDirector: operation('director.deleteDirector'),
		getDirector: operation('director.getDirector'),
		listDirectors: operation('director.listDirectors'),
		updateDirector: operation('director.updateDirector'),
	},
	condition: {
		createCondition: operation('condition.createCondition'),
		deleteCondition: operation('condition.deleteCondition'),
		getCondition: operation('condition.getCondition'),
		listConditions: operation('condition.listConditions'),
		updateCondition: operation('condition.updateCondition'),
	},
	dictionary: {
		createDictionary: operation('dictionary.createDictionary'),
		deleteDictionary: operation('dictionary.deleteDictionary'),
		getDictionary: operation('dictionary.getDictionary'),
		listDictionaries: operation('dictionary.listDictionaries'),
		updateDictionary: operation('dictionary.updateDictionary'),
	},
	acl: {
		createAcl: operation('acl.createAcl'),
		deleteAcl: operation('acl.deleteAcl'),
		getAcl: operation('acl.getAcl'),
		listAcls: operation('acl.listAcls'),
		updateAcl: operation('acl.updateAcl'),
	},
	aclEntry: {
		deleteAclEntry: operation('aclEntry.deleteAclEntry'),
		getAclEntry: operation('aclEntry.getAclEntry'),
		listAclEntries: operation('aclEntry.listAclEntries'),
	},
	purge: {
		purgeAll: operation('purge.purgeAll'),
		purgeTag: operation('purge.purgeTag'),
	},
};
