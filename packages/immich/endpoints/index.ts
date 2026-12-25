import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ImmichContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	immichEndpointInputSchemas as inputs,
	immichEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ImmichContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Immich ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so a record without an error means
		// that it is done. A list or a bare value is no answer of this operation.
		if (
			!output.success &&
			empty &&
			riskLevel !== 'read' &&
			typeof raw === 'object' &&
			!Array.isArray(raw)
		)
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Immich ${id} answered in a shape this operation does not know, at ${place}.`
					: `Immich accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	activities: {
		list: operation('activities.list'),
		create: operation('activities.create'),
		getStatistics: operation('activities.getStatistics'),
		delete: operation('activities.delete'),
	},
	adminConfig: {
		get: operation('adminConfig.get'),
		getDefaults: operation('adminConfig.getDefaults'),
		listFields: operation('adminConfig.listFields'),
		getStorageTemplateOptions: operation(
			'adminConfig.getStorageTemplateOptions',
		),
		previewStorageTemplate: operation('adminConfig.previewStorageTemplate'),
	},
	backups: {
		list: operation('backups.list'),
		delete: operation('backups.delete'),
	},
	integrity: {
		list: operation('integrity.list'),
		delete: operation('integrity.delete'),
		downloadFile: operation('integrity.downloadFile'),
		exportCsv: operation('integrity.exportCsv'),
		getSummary: operation('integrity.getSummary'),
	},
	adminNotifications: { create: operation('adminNotifications.create') },
	adminUsers: {
		list: operation('adminUsers.list'),
		create: operation('adminUsers.create'),
		get: operation('adminUsers.get'),
		update: operation('adminUsers.update'),
		delete: operation('adminUsers.delete'),
		getCalendarHeatmap: operation('adminUsers.getCalendarHeatmap'),
		getPreferences: operation('adminUsers.getPreferences'),
		updatePreferences: operation('adminUsers.updatePreferences'),
		restore: operation('adminUsers.restore'),
		listSessions: operation('adminUsers.listSessions'),
		getStatistics: operation('adminUsers.getStatistics'),
	},
	albums: {
		list: operation('albums.list'),
		create: operation('albums.create'),
		addAssetsToMany: operation('albums.addAssetsToMany'),
		getStatistics: operation('albums.getStatistics'),
		get: operation('albums.get'),
		update: operation('albums.update'),
		delete: operation('albums.delete'),
		addAssets: operation('albums.addAssets'),
		removeAssets: operation('albums.removeAssets'),
		listContributions: operation('albums.listContributions'),
		listMapMarkers: operation('albums.listMapMarkers'),
		updateUser: operation('albums.updateUser'),
		removeUser: operation('albums.removeUser'),
		addUsers: operation('albums.addUsers'),
	},
	apiKeys: {
		list: operation('apiKeys.list'),
		create: operation('apiKeys.create'),
		getCurrent: operation('apiKeys.getCurrent'),
		get: operation('apiKeys.get'),
		update: operation('apiKeys.update'),
		delete: operation('apiKeys.delete'),
		rotate: operation('apiKeys.rotate'),
	},
	assetFiles: {
		list: operation('assetFiles.list'),
		get: operation('assetFiles.get'),
		delete: operation('assetFiles.delete'),
		download: operation('assetFiles.download'),
	},
	assets: {
		upload: operation('assets.upload'),
		updateMany: operation('assets.updateMany'),
		trash: operation('assets.trash'),
		deletePermanently: operation('assets.deletePermanently'),
		checkUploads: operation('assets.checkUploads'),
		copyDetails: operation('assets.copyDetails'),
		runJob: operation('assets.runJob'),
		setMetadataMany: operation('assets.setMetadataMany'),
		deleteMetadataMany: operation('assets.deleteMetadataMany'),
		getStatistics: operation('assets.getStatistics'),
		get: operation('assets.get'),
		update: operation('assets.update'),
		getEdits: operation('assets.getEdits'),
		edit: operation('assets.edit'),
		removeEdits: operation('assets.removeEdits'),
		listMetadata: operation('assets.listMetadata'),
		setMetadata: operation('assets.setMetadata'),
		getMetadata: operation('assets.getMetadata'),
		deleteMetadata: operation('assets.deleteMetadata'),
		getText: operation('assets.getText'),
		download: operation('assets.download'),
		getThumbnail: operation('assets.getThumbnail'),
		getVideo: operation('assets.getVideo'),
	},
	clusterGroups: {
		listMyRequests: operation('clusterGroups.listMyRequests'),
		deleteRequest: operation('clusterGroups.deleteRequest'),
		accept: operation('clusterGroups.accept'),
		leave: operation('clusterGroups.leave'),
		regeneratePeople: operation('clusterGroups.regeneratePeople'),
		listRequests: operation('clusterGroups.listRequests'),
		invite: operation('clusterGroups.invite'),
		listUsers: operation('clusterGroups.listUsers'),
	},
	server: {
		getSettings: operation('server.getSettings'),
		getAbout: operation('server.getAbout'),
		listMediaTypes: operation('server.listMediaTypes'),
		getStatistics: operation('server.getStatistics'),
		getStorage: operation('server.getStorage'),
		getVersion: operation('server.getVersion'),
		checkVersion: operation('server.checkVersion'),
		listVersions: operation('server.listVersions'),
		getGeocodingState: operation('server.getGeocodingState'),
	},
	downloads: {
		createArchive: operation('downloads.createArchive'),
		plan: operation('downloads.plan'),
	},
	duplicates: {
		list: operation('duplicates.list'),
		dismissMany: operation('duplicates.dismissMany'),
		resolve: operation('duplicates.resolve'),
		dismiss: operation('duplicates.dismiss'),
	},
	faces: {
		list: operation('faces.list'),
		create: operation('faces.create'),
		delete: operation('faces.delete'),
		reassign: operation('faces.reassign'),
	},
	jobs: { run: operation('jobs.run') },
	libraries: {
		list: operation('libraries.list'),
		create: operation('libraries.create'),
		get: operation('libraries.get'),
		update: operation('libraries.update'),
		delete: operation('libraries.delete'),
		scan: operation('libraries.scan'),
		getStatistics: operation('libraries.getStatistics'),
		validate: operation('libraries.validate'),
	},
	map: {
		listMarkers: operation('map.listMarkers'),
		reverseGeocode: operation('map.reverseGeocode'),
	},
	memories: {
		list: operation('memories.list'),
		create: operation('memories.create'),
		getStatistics: operation('memories.getStatistics'),
		get: operation('memories.get'),
		update: operation('memories.update'),
		delete: operation('memories.delete'),
		addAssets: operation('memories.addAssets'),
		removeAssets: operation('memories.removeAssets'),
	},
	notifications: {
		list: operation('notifications.list'),
		updateMany: operation('notifications.updateMany'),
		deleteMany: operation('notifications.deleteMany'),
		listAppriseTags: operation('notifications.listAppriseTags'),
		get: operation('notifications.get'),
		update: operation('notifications.update'),
		delete: operation('notifications.delete'),
	},
	partners: {
		list: operation('partners.list'),
		create: operation('partners.create'),
		update: operation('partners.update'),
		remove: operation('partners.remove'),
	},
	people: {
		list: operation('people.list'),
		create: operation('people.create'),
		updateMany: operation('people.updateMany'),
		deleteMany: operation('people.deleteMany'),
		merge: operation('people.merge'),
		listUsers: operation('people.listUsers'),
		shareWithUsers: operation('people.shareWithUsers'),
		removeUsers: operation('people.removeUsers'),
		get: operation('people.get'),
		update: operation('people.update'),
		delete: operation('people.delete'),
		reassignFaces: operation('people.reassignFaces'),
		getStatistics: operation('people.getStatistics'),
		getThumbnail: operation('people.getThumbnail'),
	},
	plugins: {
		list: operation('plugins.list'),
		listMethods: operation('plugins.listMethods'),
		listTemplates: operation('plugins.listTemplates'),
		get: operation('plugins.get'),
	},
	queues: {
		list: operation('queues.list'),
		get: operation('queues.get'),
		update: operation('queues.update'),
		listJobs: operation('queues.listJobs'),
		empty: operation('queues.empty'),
	},
	search: {
		listCities: operation('search.listCities'),
		explore: operation('search.explore'),
		metadata: operation('search.metadata'),
		people: operation('search.people'),
		places: operation('search.places'),
		random: operation('search.random'),
		smart: operation('search.smart'),
		count: operation('search.count'),
		suggestions: operation('search.suggestions'),
	},
	sessions: {
		list: operation('sessions.list'),
		deleteAll: operation('sessions.deleteAll'),
		delete: operation('sessions.delete'),
	},
	sharedLinks: {
		list: operation('sharedLinks.list'),
		create: operation('sharedLinks.create'),
		get: operation('sharedLinks.get'),
		update: operation('sharedLinks.update'),
		delete: operation('sharedLinks.delete'),
		addAssets: operation('sharedLinks.addAssets'),
		removeAssets: operation('sharedLinks.removeAssets'),
	},
	stacks: {
		list: operation('stacks.list'),
		create: operation('stacks.create'),
		deleteMany: operation('stacks.deleteMany'),
		get: operation('stacks.get'),
		update: operation('stacks.update'),
		delete: operation('stacks.delete'),
		removeAsset: operation('stacks.removeAsset'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		upsert: operation('tags.upsert'),
		addAssetsToMany: operation('tags.addAssetsToMany'),
		removeAssetsFromMany: operation('tags.removeAssetsFromMany'),
		listForAssets: operation('tags.listForAssets'),
		get: operation('tags.get'),
		update: operation('tags.update'),
		delete: operation('tags.delete'),
		addAssets: operation('tags.addAssets'),
		removeAssets: operation('tags.removeAssets'),
	},
	trash: {
		empty: operation('trash.empty'),
		restoreAll: operation('trash.restoreAll'),
		restoreAssets: operation('trash.restoreAssets'),
	},
	users: {
		list: operation('users.list'),
		getMe: operation('users.getMe'),
		updateMe: operation('users.updateMe'),
		getCalendarHeatmap: operation('users.getCalendarHeatmap'),
		getPreferences: operation('users.getPreferences'),
		updatePreferences: operation('users.updatePreferences'),
		setProfileImage: operation('users.setProfileImage'),
		deleteProfileImage: operation('users.deleteProfileImage'),
		get: operation('users.get'),
		getProfileImage: operation('users.getProfileImage'),
	},
	folders: {
		listAssets: operation('folders.listAssets'),
		list: operation('folders.list'),
	},
	workflows: {
		list: operation('workflows.list'),
		create: operation('workflows.create'),
		listTriggers: operation('workflows.listTriggers'),
		get: operation('workflows.get'),
		update: operation('workflows.update'),
		delete: operation('workflows.delete'),
		listLogs: operation('workflows.listLogs'),
		getTemplate: operation('workflows.getTemplate'),
	},
};
