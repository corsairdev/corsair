// Generated from Google Discovery documents.

import { metaFor } from './discovery';
import { createEndpoint } from './execute';

export const endpoints = {
	deployments: {
		create: createEndpoint('deployments.create'),
		delete: createEndpoint('deployments.delete'),
		get: createEndpoint('deployments.get'),
		list: createEndpoint('deployments.list'),
		update: createEndpoint('deployments.update'),
	},
	processes: {
		list: createEndpoint('processes.list'),
		listScriptProcesses: createEndpoint('processes.listScriptProcesses'),
	},
	projects: {
		create: createEndpoint('projects.create'),
		get: createEndpoint('projects.get'),
		getContent: createEndpoint('projects.getContent'),
		getMetrics: createEndpoint('projects.getMetrics'),
		updateContent: createEndpoint('projects.updateContent'),
	},
	scripts: {
		run: createEndpoint('scripts.run'),
	},
	versions: {
		create: createEndpoint('versions.create'),
		get: createEndpoint('versions.get'),
		list: createEndpoint('versions.list'),
	},
} as const;

export const endpointMeta = {
	'deployments.create': metaFor('deployments.create'),
	'deployments.delete': metaFor('deployments.delete'),
	'deployments.get': metaFor('deployments.get'),
	'deployments.list': metaFor('deployments.list'),
	'deployments.update': metaFor('deployments.update'),
	'processes.list': metaFor('processes.list'),
	'processes.listScriptProcesses': metaFor('processes.listScriptProcesses'),
	'projects.create': metaFor('projects.create'),
	'projects.get': metaFor('projects.get'),
	'projects.getContent': metaFor('projects.getContent'),
	'projects.getMetrics': metaFor('projects.getMetrics'),
	'projects.updateContent': metaFor('projects.updateContent'),
	'scripts.run': metaFor('scripts.run'),
	'versions.create': metaFor('versions.create'),
	'versions.get': metaFor('versions.get'),
	'versions.list': metaFor('versions.list'),
} as const;
