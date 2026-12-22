// Generated from Google Discovery documents.

import { metaFor } from './discovery';
import { createEndpoint } from './execute';

export const endpoints = {
	accounts: {
		admins: {
			create: createEndpoint('accounts.admins.create'),
			delete: createEndpoint('accounts.admins.delete'),
			list: createEndpoint('accounts.admins.list'),
			patch: createEndpoint('accounts.admins.patch'),
		},
		create: createEndpoint('accounts.create'),
		get: createEndpoint('accounts.get'),
		list: createEndpoint('accounts.list'),
		patch: createEndpoint('accounts.patch'),
	},
	attributes: {
		getGoogleUpdated: createEndpoint('attributes.getGoogleUpdated'),
		list: createEndpoint('attributes.list'),
	},
	categories: {
		batchGet: createEndpoint('categories.batchGet'),
		list: createEndpoint('categories.list'),
	},
	chains: {
		get: createEndpoint('chains.get'),
		search: createEndpoint('chains.search'),
	},
	googleLocations: {
		search: createEndpoint('googleLocations.search'),
	},
	invitations: {
		accept: createEndpoint('invitations.accept'),
		decline: createEndpoint('invitations.decline'),
		list: createEndpoint('invitations.list'),
	},
	locations: {
		admins: {
			create: createEndpoint('locations.admins.create'),
			delete: createEndpoint('locations.admins.delete'),
			list: createEndpoint('locations.admins.list'),
			patch: createEndpoint('locations.admins.patch'),
		},
		create: createEndpoint('locations.create'),
		delete: createEndpoint('locations.delete'),
		get: createEndpoint('locations.get'),
		getAttributes: createEndpoint('locations.getAttributes'),
		getGoogleUpdated: createEndpoint('locations.getGoogleUpdated'),
		list: createEndpoint('locations.list'),
		patch: createEndpoint('locations.patch'),
		transfer: createEndpoint('locations.transfer'),
		updateAttributes: createEndpoint('locations.updateAttributes'),
	},
	notificationSettings: {
		get: createEndpoint('notificationSettings.get'),
		update: createEndpoint('notificationSettings.update'),
	},
} as const;

export const endpointMeta = {
	'accounts.admins.create': metaFor('accounts.admins.create'),
	'accounts.admins.delete': metaFor('accounts.admins.delete'),
	'accounts.admins.list': metaFor('accounts.admins.list'),
	'accounts.admins.patch': metaFor('accounts.admins.patch'),
	'accounts.create': metaFor('accounts.create'),
	'accounts.get': metaFor('accounts.get'),
	'accounts.list': metaFor('accounts.list'),
	'accounts.patch': metaFor('accounts.patch'),
	'attributes.getGoogleUpdated': metaFor('attributes.getGoogleUpdated'),
	'attributes.list': metaFor('attributes.list'),
	'categories.batchGet': metaFor('categories.batchGet'),
	'categories.list': metaFor('categories.list'),
	'chains.get': metaFor('chains.get'),
	'chains.search': metaFor('chains.search'),
	'googleLocations.search': metaFor('googleLocations.search'),
	'invitations.accept': metaFor('invitations.accept'),
	'invitations.decline': metaFor('invitations.decline'),
	'invitations.list': metaFor('invitations.list'),
	'locations.admins.create': metaFor('locations.admins.create'),
	'locations.admins.delete': metaFor('locations.admins.delete'),
	'locations.admins.list': metaFor('locations.admins.list'),
	'locations.admins.patch': metaFor('locations.admins.patch'),
	'locations.create': metaFor('locations.create'),
	'locations.delete': metaFor('locations.delete'),
	'locations.get': metaFor('locations.get'),
	'locations.getAttributes': metaFor('locations.getAttributes'),
	'locations.getGoogleUpdated': metaFor('locations.getGoogleUpdated'),
	'locations.list': metaFor('locations.list'),
	'locations.patch': metaFor('locations.patch'),
	'locations.transfer': metaFor('locations.transfer'),
	'locations.updateAttributes': metaFor('locations.updateAttributes'),
	'notificationSettings.get': metaFor('notificationSettings.get'),
	'notificationSettings.update': metaFor('notificationSettings.update'),
} as const;
