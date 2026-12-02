// Generated from the Formcarry v1 OpenAPI document.

import { legacyOperations } from './legacy';
import { v1Operations } from './types';

const operations = { ...v1Operations, ...legacyOperations };

export const formcarryEndpointsNested = {
	forms: {
		list: operations['forms.list'].endpoint,
		create: operations['forms.create'].endpoint,
		get: operations['forms.get'].endpoint,
		update: operations['forms.update'].endpoint,
		delete: operations['forms.delete'].endpoint,
		uploadImage: operations['forms.uploadImage'].endpoint,
		listFields: operations['forms.listFields'].endpoint,
	},
	recipients: {
		add: operations['recipients.add'].endpoint,
		remove: operations['recipients.remove'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		create: operations['webhooks.create'].endpoint,
		get: operations['webhooks.get'].endpoint,
		update: operations['webhooks.update'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
	},
	webhookDeliveries: {
		list: operations['webhookDeliveries.list'].endpoint,
		get: operations['webhookDeliveries.get'].endpoint,
		redeliver: operations['webhookDeliveries.redeliver'].endpoint,
	},
	emailServers: {
		list: operations['emailServers.list'].endpoint,
	},
	submissions: {
		list: operations['submissions.list'].endpoint,
		summary: operations['submissions.summary'].endpoint,
		listDeliveries: operations['submissions.listDeliveries'].endpoint,
		get: operations['submissions.get'].endpoint,
		delete: operations['submissions.delete'].endpoint,
		spam: operations['submissions.spam'].endpoint,
		restore: operations['submissions.restore'].endpoint,
		search: operations['submissions.search'].endpoint,
	},
	auth: {
		verify: operations['auth.verify'].endpoint,
	},
	health: {
		check: operations['health.check'].endpoint,
	},
	legacy: {
		verify: operations['legacy.verify'].endpoint,
		createForm: operations['legacy.createForm'].endpoint,
		deleteForm: operations['legacy.deleteForm'].endpoint,
		listSubmissions: operations['legacy.listSubmissions'].endpoint,
	},
} as const;

export const formcarryEndpointSchemas = {
	'forms.list': operations['forms.list'].schemas,
	'forms.create': operations['forms.create'].schemas,
	'forms.get': operations['forms.get'].schemas,
	'forms.update': operations['forms.update'].schemas,
	'forms.delete': operations['forms.delete'].schemas,
	'forms.uploadImage': operations['forms.uploadImage'].schemas,
	'forms.listFields': operations['forms.listFields'].schemas,
	'recipients.add': operations['recipients.add'].schemas,
	'recipients.remove': operations['recipients.remove'].schemas,
	'webhooks.list': operations['webhooks.list'].schemas,
	'webhooks.create': operations['webhooks.create'].schemas,
	'webhooks.get': operations['webhooks.get'].schemas,
	'webhooks.update': operations['webhooks.update'].schemas,
	'webhooks.delete': operations['webhooks.delete'].schemas,
	'webhookDeliveries.list': operations['webhookDeliveries.list'].schemas,
	'webhookDeliveries.get': operations['webhookDeliveries.get'].schemas,
	'webhookDeliveries.redeliver':
		operations['webhookDeliveries.redeliver'].schemas,
	'emailServers.list': operations['emailServers.list'].schemas,
	'submissions.list': operations['submissions.list'].schemas,
	'submissions.summary': operations['submissions.summary'].schemas,
	'submissions.listDeliveries':
		operations['submissions.listDeliveries'].schemas,
	'submissions.get': operations['submissions.get'].schemas,
	'submissions.delete': operations['submissions.delete'].schemas,
	'submissions.spam': operations['submissions.spam'].schemas,
	'submissions.restore': operations['submissions.restore'].schemas,
	'submissions.search': operations['submissions.search'].schemas,
	'auth.verify': operations['auth.verify'].schemas,
	'health.check': operations['health.check'].schemas,
	'legacy.verify': operations['legacy.verify'].schemas,
	'legacy.createForm': operations['legacy.createForm'].schemas,
	'legacy.deleteForm': operations['legacy.deleteForm'].schemas,
	'legacy.listSubmissions': operations['legacy.listSubmissions'].schemas,
} as const;

export const formcarryEndpointMeta = {
	'forms.list': operations['forms.list'].meta,
	'forms.create': operations['forms.create'].meta,
	'forms.get': operations['forms.get'].meta,
	'forms.update': operations['forms.update'].meta,
	'forms.delete': operations['forms.delete'].meta,
	'forms.uploadImage': operations['forms.uploadImage'].meta,
	'forms.listFields': operations['forms.listFields'].meta,
	'recipients.add': operations['recipients.add'].meta,
	'recipients.remove': operations['recipients.remove'].meta,
	'webhooks.list': operations['webhooks.list'].meta,
	'webhooks.create': operations['webhooks.create'].meta,
	'webhooks.get': operations['webhooks.get'].meta,
	'webhooks.update': operations['webhooks.update'].meta,
	'webhooks.delete': operations['webhooks.delete'].meta,
	'webhookDeliveries.list': operations['webhookDeliveries.list'].meta,
	'webhookDeliveries.get': operations['webhookDeliveries.get'].meta,
	'webhookDeliveries.redeliver': operations['webhookDeliveries.redeliver'].meta,
	'emailServers.list': operations['emailServers.list'].meta,
	'submissions.list': operations['submissions.list'].meta,
	'submissions.summary': operations['submissions.summary'].meta,
	'submissions.listDeliveries': operations['submissions.listDeliveries'].meta,
	'submissions.get': operations['submissions.get'].meta,
	'submissions.delete': operations['submissions.delete'].meta,
	'submissions.spam': operations['submissions.spam'].meta,
	'submissions.restore': operations['submissions.restore'].meta,
	'submissions.search': operations['submissions.search'].meta,
	'auth.verify': operations['auth.verify'].meta,
	'health.check': operations['health.check'].meta,
	'legacy.verify': operations['legacy.verify'].meta,
	'legacy.createForm': operations['legacy.createForm'].meta,
	'legacy.deleteForm': operations['legacy.deleteForm'].meta,
	'legacy.listSubmissions': operations['legacy.listSubmissions'].meta,
} as const;
