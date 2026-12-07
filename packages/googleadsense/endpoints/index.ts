// Generated from Google Discovery documents.

import { metaFor } from './discovery';
import { createEndpoint } from './execute';

export const endpoints = {
	accounts: {
		get: createEndpoint('accounts.get'),
		getAdBlockingRecoveryTag: createEndpoint(
			'accounts.getAdBlockingRecoveryTag',
		),
		list: createEndpoint('accounts.list'),
		listChildAccounts: createEndpoint('accounts.listChildAccounts'),
	},
	adClients: {
		get: createEndpoint('adClients.get'),
		getAdCode: createEndpoint('adClients.getAdCode'),
		list: createEndpoint('adClients.list'),
	},
	adUnits: {
		create: createEndpoint('adUnits.create'),
		get: createEndpoint('adUnits.get'),
		getAdCode: createEndpoint('adUnits.getAdCode'),
		list: createEndpoint('adUnits.list'),
		listLinkedCustomChannels: createEndpoint(
			'adUnits.listLinkedCustomChannels',
		),
		patch: createEndpoint('adUnits.patch'),
	},
	alerts: {
		list: createEndpoint('alerts.list'),
	},
	customChannels: {
		create: createEndpoint('customChannels.create'),
		delete: createEndpoint('customChannels.delete'),
		get: createEndpoint('customChannels.get'),
		list: createEndpoint('customChannels.list'),
		listLinkedAdUnits: createEndpoint('customChannels.listLinkedAdUnits'),
		patch: createEndpoint('customChannels.patch'),
	},
	payments: {
		list: createEndpoint('payments.list'),
	},
	policyIssues: {
		get: createEndpoint('policyIssues.get'),
		list: createEndpoint('policyIssues.list'),
	},
	reports: {
		generate: createEndpoint('reports.generate'),
		generateCsv: createEndpoint('reports.generateCsv'),
		getSaved: createEndpoint('reports.getSaved'),
	},
	savedReports: {
		generate: createEndpoint('savedReports.generate'),
		generateCsv: createEndpoint('savedReports.generateCsv'),
		list: createEndpoint('savedReports.list'),
	},
	sites: {
		get: createEndpoint('sites.get'),
		list: createEndpoint('sites.list'),
	},
	urlChannels: {
		get: createEndpoint('urlChannels.get'),
		list: createEndpoint('urlChannels.list'),
	},
} as const;

export const endpointMeta = {
	'accounts.get': metaFor('accounts.get'),
	'accounts.getAdBlockingRecoveryTag': metaFor(
		'accounts.getAdBlockingRecoveryTag',
	),
	'accounts.list': metaFor('accounts.list'),
	'accounts.listChildAccounts': metaFor('accounts.listChildAccounts'),
	'adClients.get': metaFor('adClients.get'),
	'adClients.getAdCode': metaFor('adClients.getAdCode'),
	'adClients.list': metaFor('adClients.list'),
	'adUnits.create': metaFor('adUnits.create'),
	'adUnits.get': metaFor('adUnits.get'),
	'adUnits.getAdCode': metaFor('adUnits.getAdCode'),
	'adUnits.list': metaFor('adUnits.list'),
	'adUnits.listLinkedCustomChannels': metaFor(
		'adUnits.listLinkedCustomChannels',
	),
	'adUnits.patch': metaFor('adUnits.patch'),
	'alerts.list': metaFor('alerts.list'),
	'customChannels.create': metaFor('customChannels.create'),
	'customChannels.delete': metaFor('customChannels.delete'),
	'customChannels.get': metaFor('customChannels.get'),
	'customChannels.list': metaFor('customChannels.list'),
	'customChannels.listLinkedAdUnits': metaFor(
		'customChannels.listLinkedAdUnits',
	),
	'customChannels.patch': metaFor('customChannels.patch'),
	'payments.list': metaFor('payments.list'),
	'policyIssues.get': metaFor('policyIssues.get'),
	'policyIssues.list': metaFor('policyIssues.list'),
	'reports.generate': metaFor('reports.generate'),
	'reports.generateCsv': metaFor('reports.generateCsv'),
	'reports.getSaved': metaFor('reports.getSaved'),
	'savedReports.generate': metaFor('savedReports.generate'),
	'savedReports.generateCsv': metaFor('savedReports.generateCsv'),
	'savedReports.list': metaFor('savedReports.list'),
	'sites.get': metaFor('sites.get'),
	'sites.list': metaFor('sites.list'),
	'urlChannels.get': metaFor('urlChannels.get'),
	'urlChannels.list': metaFor('urlChannels.list'),
} as const;
