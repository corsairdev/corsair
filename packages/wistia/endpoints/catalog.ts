// Generated with endpoints/operation-types.ts from Wistia's OpenAPI spec:
// one entry per operation in wistia-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { wistiaSchemaEntry } from './openapi-schema';
import { createWistiaOperation as op } from './operations';

export const wistiaEndpointsNested = {
	account: {
		get: op('account.get'),
		getCreditBalance: op('account.getCreditBalance'),
		getTokenDetails: op('account.getTokenDetails'),
		getUsage: op('account.getUsage'),
		listTranscriptSettings: op('account.listTranscriptSettings'),
		updateTranscriptSettings: op('account.updateTranscriptSettings'),
	},
	allowedDomains: {
		create: op('allowedDomains.create'),
		delete: op('allowedDomains.delete'),
		get: op('allowedDomains.get'),
		list: op('allowedDomains.list'),
	},
	backgroundJobStatus: {
		get: op('backgroundJobStatus.get'),
	},
	brands: {
		apply: op('brands.apply'),
		create: op('brands.create'),
		delete: op('brands.delete'),
		get: op('brands.get'),
		list: op('brands.list'),
		update: op('brands.update'),
	},
	bulkActions: {
		submit: op('bulkActions.submit'),
	},
	bulkPurchases: {
		submit: op('bulkPurchases.submit'),
	},
	captions: {
		create: op('captions.create'),
		deleteMany: op('captions.deleteMany'),
		editText: op('captions.editText'),
		findMatches: op('captions.findMatches'),
		get: op('captions.get'),
		list: op('captions.list'),
		listByMedia: op('captions.listByMedia'),
		purchase: op('captions.purchase'),
		update: op('captions.update'),
	},
	channelCollaborators: {
		create: op('channelCollaborators.create'),
		delete: op('channelCollaborators.delete'),
		list: op('channelCollaborators.list'),
	},
	channelEpisodes: {
		create: op('channelEpisodes.create'),
		delete: op('channelEpisodes.delete'),
		get: op('channelEpisodes.get'),
		list: op('channelEpisodes.list'),
		listByChannel: op('channelEpisodes.listByChannel'),
		publish: op('channelEpisodes.publish'),
		unpublish: op('channelEpisodes.unpublish'),
		update: op('channelEpisodes.update'),
	},
	channels: {
		create: op('channels.create'),
		delete: op('channels.delete'),
		get: op('channels.get'),
		list: op('channels.list'),
		listCustomizations: op('channels.listCustomizations'),
		update: op('channels.update'),
	},
	contacts: {
		invite: op('contacts.invite'),
	},
	customMetadataFieldDefinitions: {
		archive: op('customMetadataFieldDefinitions.archive'),
		create: op('customMetadataFieldDefinitions.create'),
		get: op('customMetadataFieldDefinitions.get'),
		list: op('customMetadataFieldDefinitions.list'),
		restore: op('customMetadataFieldDefinitions.restore'),
		update: op('customMetadataFieldDefinitions.update'),
	},
	customMetadataFieldValues: {
		clear: op('customMetadataFieldValues.clear'),
		get: op('customMetadataFieldValues.get'),
		list: op('customMetadataFieldValues.list'),
		set: op('customMetadataFieldValues.set'),
	},
	customizations: {
		create: op('customizations.create'),
		deleteAll: op('customizations.deleteAll'),
		getAccess: op('customizations.getAccess'),
		getAccessibility: op('customizations.getAccessibility'),
		getAppearance: op('customizations.getAppearance'),
		getEngagement: op('customizations.getEngagement'),
		getLeadCapture: op('customizations.getLeadCapture'),
		getPlayback: op('customizations.getPlayback'),
		getRelatedMedia: op('customizations.getRelatedMedia'),
		getSharing: op('customizations.getSharing'),
		getThumbnail: op('customizations.getThumbnail'),
		list: op('customizations.list'),
		listChapters: op('customizations.listChapters'),
		update: op('customizations.update'),
		updateAccess: op('customizations.updateAccess'),
		updateAccessibility: op('customizations.updateAccessibility'),
		updateAppearance: op('customizations.updateAppearance'),
		updateChapters: op('customizations.updateChapters'),
		updateEngagement: op('customizations.updateEngagement'),
		updateLeadCapture: op('customizations.updateLeadCapture'),
		updatePlayback: op('customizations.updatePlayback'),
		updateRelatedMedia: op('customizations.updateRelatedMedia'),
		updateSharing: op('customizations.updateSharing'),
		updateThumbnail: op('customizations.updateThumbnail'),
	},
	deletedMedia: {
		list: op('deletedMedia.list'),
		restore: op('deletedMedia.restore'),
	},
	expiringAccessTokens: {
		create: op('expiringAccessTokens.create'),
	},
	extendedAudioDescriptions: {
		deleteMedia: op('extendedAudioDescriptions.deleteMedia'),
		getMedia: op('extendedAudioDescriptions.getMedia'),
		getOrderStatus: op('extendedAudioDescriptions.getOrderStatus'),
		listMedia: op('extendedAudioDescriptions.listMedia'),
		order: op('extendedAudioDescriptions.order'),
	},
	folderSharings: {
		create: op('folderSharings.create'),
		delete: op('folderSharings.delete'),
		get: op('folderSharings.get'),
		list: op('folderSharings.list'),
		update: op('folderSharings.update'),
	},
	folders: {
		copy: op('folders.copy'),
		create: op('folders.create'),
		delete: op('folders.delete'),
		get: op('folders.get'),
		list: op('folders.list'),
		update: op('folders.update'),
	},
	localizations: {
		create: op('localizations.create'),
		delete: op('localizations.delete'),
		get: op('localizations.get'),
		list: op('localizations.list'),
	},
	media: {
		archiveMany: op('media.archiveMany'),
		copy: op('media.copy'),
		copyMany: op('media.copyMany'),
		delete: op('media.delete'),
		get: op('media.get'),
		getStats: op('media.getStats'),
		importFromUrl: op('media.importFromUrl'),
		list: op('media.list'),
		moveMany: op('media.moveMany'),
		restoreMany: op('media.restoreMany'),
		swap: op('media.swap'),
		translate: op('media.translate'),
		update: op('media.update'),
	},
	recordingRooms: {
		create: op('recordingRooms.create'),
		delete: op('recordingRooms.delete'),
		list: op('recordingRooms.list'),
		update: op('recordingRooms.update'),
	},
	resourceUrLs: {
		resolve: op('resourceUrLs.resolve'),
	},
	reviewBundles: {
		create: op('reviewBundles.create'),
		delete: op('reviewBundles.delete'),
		list: op('reviewBundles.list'),
	},
	search: {
		find: op('search.find'),
	},
	series: {
		copy: op('series.copy'),
		create: op('series.create'),
		createWebinar: op('series.createWebinar'),
		deleteMany: op('series.deleteMany'),
		get: op('series.get'),
		list: op('series.list'),
		update: op('series.update'),
	},
	shareLinks: {
		deleteForMedia: op('shareLinks.deleteForMedia'),
		getForMedia: op('shareLinks.getForMedia'),
		resolve: op('shareLinks.resolve'),
		updateForMedia: op('shareLinks.updateForMedia'),
	},
	speakers: {
		assignToMedia: op('speakers.assignToMedia'),
		create: op('speakers.create'),
		delete: op('speakers.delete'),
		list: op('speakers.list'),
		removeFromMedia: op('speakers.removeFromMedia'),
		update: op('speakers.update'),
	},
	subfolders: {
		create: op('subfolders.create'),
		delete: op('subfolders.delete'),
		deleteMany: op('subfolders.deleteMany'),
		get: op('subfolders.get'),
		list: op('subfolders.list'),
		update: op('subfolders.update'),
	},
	taggings: {
		createMany: op('taggings.createMany'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		list: op('tags.list'),
	},
	trims: {
		createMedia: op('trims.createMedia'),
	},
	webinarCollaborators: {
		create: op('webinarCollaborators.create'),
		delete: op('webinarCollaborators.delete'),
		list: op('webinarCollaborators.list'),
	},
	webinarRegistrations: {
		create: op('webinarRegistrations.create'),
		list: op('webinarRegistrations.list'),
	},
	webinars: {
		create: op('webinars.create'),
		delete: op('webinars.delete'),
		get: op('webinars.get'),
		list: op('webinars.list'),
		update: op('webinars.update'),
	},
} as const;

export const wistiaEndpointSchemas = {
	'account.get': wistiaSchemaEntry('account.get'),
	'account.getCreditBalance': wistiaSchemaEntry('account.getCreditBalance'),
	'account.getTokenDetails': wistiaSchemaEntry('account.getTokenDetails'),
	'account.getUsage': wistiaSchemaEntry('account.getUsage'),
	'account.listTranscriptSettings': wistiaSchemaEntry(
		'account.listTranscriptSettings',
	),
	'account.updateTranscriptSettings': wistiaSchemaEntry(
		'account.updateTranscriptSettings',
	),
	'allowedDomains.create': wistiaSchemaEntry('allowedDomains.create'),
	'allowedDomains.delete': wistiaSchemaEntry('allowedDomains.delete'),
	'allowedDomains.get': wistiaSchemaEntry('allowedDomains.get'),
	'allowedDomains.list': wistiaSchemaEntry('allowedDomains.list'),
	'backgroundJobStatus.get': wistiaSchemaEntry('backgroundJobStatus.get'),
	'brands.apply': wistiaSchemaEntry('brands.apply'),
	'brands.create': wistiaSchemaEntry('brands.create'),
	'brands.delete': wistiaSchemaEntry('brands.delete'),
	'brands.get': wistiaSchemaEntry('brands.get'),
	'brands.list': wistiaSchemaEntry('brands.list'),
	'brands.update': wistiaSchemaEntry('brands.update'),
	'bulkActions.submit': wistiaSchemaEntry('bulkActions.submit'),
	'bulkPurchases.submit': wistiaSchemaEntry('bulkPurchases.submit'),
	'captions.create': wistiaSchemaEntry('captions.create'),
	'captions.deleteMany': wistiaSchemaEntry('captions.deleteMany'),
	'captions.editText': wistiaSchemaEntry('captions.editText'),
	'captions.findMatches': wistiaSchemaEntry('captions.findMatches'),
	'captions.get': wistiaSchemaEntry('captions.get'),
	'captions.list': wistiaSchemaEntry('captions.list'),
	'captions.listByMedia': wistiaSchemaEntry('captions.listByMedia'),
	'captions.purchase': wistiaSchemaEntry('captions.purchase'),
	'captions.update': wistiaSchemaEntry('captions.update'),
	'channelCollaborators.create': wistiaSchemaEntry(
		'channelCollaborators.create',
	),
	'channelCollaborators.delete': wistiaSchemaEntry(
		'channelCollaborators.delete',
	),
	'channelCollaborators.list': wistiaSchemaEntry('channelCollaborators.list'),
	'channelEpisodes.create': wistiaSchemaEntry('channelEpisodes.create'),
	'channelEpisodes.delete': wistiaSchemaEntry('channelEpisodes.delete'),
	'channelEpisodes.get': wistiaSchemaEntry('channelEpisodes.get'),
	'channelEpisodes.list': wistiaSchemaEntry('channelEpisodes.list'),
	'channelEpisodes.listByChannel': wistiaSchemaEntry(
		'channelEpisodes.listByChannel',
	),
	'channelEpisodes.publish': wistiaSchemaEntry('channelEpisodes.publish'),
	'channelEpisodes.unpublish': wistiaSchemaEntry('channelEpisodes.unpublish'),
	'channelEpisodes.update': wistiaSchemaEntry('channelEpisodes.update'),
	'channels.create': wistiaSchemaEntry('channels.create'),
	'channels.delete': wistiaSchemaEntry('channels.delete'),
	'channels.get': wistiaSchemaEntry('channels.get'),
	'channels.list': wistiaSchemaEntry('channels.list'),
	'channels.listCustomizations': wistiaSchemaEntry(
		'channels.listCustomizations',
	),
	'channels.update': wistiaSchemaEntry('channels.update'),
	'contacts.invite': wistiaSchemaEntry('contacts.invite'),
	'customMetadataFieldDefinitions.archive': wistiaSchemaEntry(
		'customMetadataFieldDefinitions.archive',
	),
	'customMetadataFieldDefinitions.create': wistiaSchemaEntry(
		'customMetadataFieldDefinitions.create',
	),
	'customMetadataFieldDefinitions.get': wistiaSchemaEntry(
		'customMetadataFieldDefinitions.get',
	),
	'customMetadataFieldDefinitions.list': wistiaSchemaEntry(
		'customMetadataFieldDefinitions.list',
	),
	'customMetadataFieldDefinitions.restore': wistiaSchemaEntry(
		'customMetadataFieldDefinitions.restore',
	),
	'customMetadataFieldDefinitions.update': wistiaSchemaEntry(
		'customMetadataFieldDefinitions.update',
	),
	'customMetadataFieldValues.clear': wistiaSchemaEntry(
		'customMetadataFieldValues.clear',
	),
	'customMetadataFieldValues.get': wistiaSchemaEntry(
		'customMetadataFieldValues.get',
	),
	'customMetadataFieldValues.list': wistiaSchemaEntry(
		'customMetadataFieldValues.list',
	),
	'customMetadataFieldValues.set': wistiaSchemaEntry(
		'customMetadataFieldValues.set',
	),
	'customizations.create': wistiaSchemaEntry('customizations.create'),
	'customizations.deleteAll': wistiaSchemaEntry('customizations.deleteAll'),
	'customizations.getAccess': wistiaSchemaEntry('customizations.getAccess'),
	'customizations.getAccessibility': wistiaSchemaEntry(
		'customizations.getAccessibility',
	),
	'customizations.getAppearance': wistiaSchemaEntry(
		'customizations.getAppearance',
	),
	'customizations.getEngagement': wistiaSchemaEntry(
		'customizations.getEngagement',
	),
	'customizations.getLeadCapture': wistiaSchemaEntry(
		'customizations.getLeadCapture',
	),
	'customizations.getPlayback': wistiaSchemaEntry('customizations.getPlayback'),
	'customizations.getRelatedMedia': wistiaSchemaEntry(
		'customizations.getRelatedMedia',
	),
	'customizations.getSharing': wistiaSchemaEntry('customizations.getSharing'),
	'customizations.getThumbnail': wistiaSchemaEntry(
		'customizations.getThumbnail',
	),
	'customizations.list': wistiaSchemaEntry('customizations.list'),
	'customizations.listChapters': wistiaSchemaEntry(
		'customizations.listChapters',
	),
	'customizations.update': wistiaSchemaEntry('customizations.update'),
	'customizations.updateAccess': wistiaSchemaEntry(
		'customizations.updateAccess',
	),
	'customizations.updateAccessibility': wistiaSchemaEntry(
		'customizations.updateAccessibility',
	),
	'customizations.updateAppearance': wistiaSchemaEntry(
		'customizations.updateAppearance',
	),
	'customizations.updateChapters': wistiaSchemaEntry(
		'customizations.updateChapters',
	),
	'customizations.updateEngagement': wistiaSchemaEntry(
		'customizations.updateEngagement',
	),
	'customizations.updateLeadCapture': wistiaSchemaEntry(
		'customizations.updateLeadCapture',
	),
	'customizations.updatePlayback': wistiaSchemaEntry(
		'customizations.updatePlayback',
	),
	'customizations.updateRelatedMedia': wistiaSchemaEntry(
		'customizations.updateRelatedMedia',
	),
	'customizations.updateSharing': wistiaSchemaEntry(
		'customizations.updateSharing',
	),
	'customizations.updateThumbnail': wistiaSchemaEntry(
		'customizations.updateThumbnail',
	),
	'deletedMedia.list': wistiaSchemaEntry('deletedMedia.list'),
	'deletedMedia.restore': wistiaSchemaEntry('deletedMedia.restore'),
	'expiringAccessTokens.create': wistiaSchemaEntry(
		'expiringAccessTokens.create',
	),
	'extendedAudioDescriptions.deleteMedia': wistiaSchemaEntry(
		'extendedAudioDescriptions.deleteMedia',
	),
	'extendedAudioDescriptions.getMedia': wistiaSchemaEntry(
		'extendedAudioDescriptions.getMedia',
	),
	'extendedAudioDescriptions.getOrderStatus': wistiaSchemaEntry(
		'extendedAudioDescriptions.getOrderStatus',
	),
	'extendedAudioDescriptions.listMedia': wistiaSchemaEntry(
		'extendedAudioDescriptions.listMedia',
	),
	'extendedAudioDescriptions.order': wistiaSchemaEntry(
		'extendedAudioDescriptions.order',
	),
	'folderSharings.create': wistiaSchemaEntry('folderSharings.create'),
	'folderSharings.delete': wistiaSchemaEntry('folderSharings.delete'),
	'folderSharings.get': wistiaSchemaEntry('folderSharings.get'),
	'folderSharings.list': wistiaSchemaEntry('folderSharings.list'),
	'folderSharings.update': wistiaSchemaEntry('folderSharings.update'),
	'folders.copy': wistiaSchemaEntry('folders.copy'),
	'folders.create': wistiaSchemaEntry('folders.create'),
	'folders.delete': wistiaSchemaEntry('folders.delete'),
	'folders.get': wistiaSchemaEntry('folders.get'),
	'folders.list': wistiaSchemaEntry('folders.list'),
	'folders.update': wistiaSchemaEntry('folders.update'),
	'localizations.create': wistiaSchemaEntry('localizations.create'),
	'localizations.delete': wistiaSchemaEntry('localizations.delete'),
	'localizations.get': wistiaSchemaEntry('localizations.get'),
	'localizations.list': wistiaSchemaEntry('localizations.list'),
	'media.archiveMany': wistiaSchemaEntry('media.archiveMany'),
	'media.copy': wistiaSchemaEntry('media.copy'),
	'media.copyMany': wistiaSchemaEntry('media.copyMany'),
	'media.delete': wistiaSchemaEntry('media.delete'),
	'media.get': wistiaSchemaEntry('media.get'),
	'media.getStats': wistiaSchemaEntry('media.getStats'),
	'media.importFromUrl': wistiaSchemaEntry('media.importFromUrl'),
	'media.list': wistiaSchemaEntry('media.list'),
	'media.moveMany': wistiaSchemaEntry('media.moveMany'),
	'media.restoreMany': wistiaSchemaEntry('media.restoreMany'),
	'media.swap': wistiaSchemaEntry('media.swap'),
	'media.translate': wistiaSchemaEntry('media.translate'),
	'media.update': wistiaSchemaEntry('media.update'),
	'recordingRooms.create': wistiaSchemaEntry('recordingRooms.create'),
	'recordingRooms.delete': wistiaSchemaEntry('recordingRooms.delete'),
	'recordingRooms.list': wistiaSchemaEntry('recordingRooms.list'),
	'recordingRooms.update': wistiaSchemaEntry('recordingRooms.update'),
	'resourceUrLs.resolve': wistiaSchemaEntry('resourceUrLs.resolve'),
	'reviewBundles.create': wistiaSchemaEntry('reviewBundles.create'),
	'reviewBundles.delete': wistiaSchemaEntry('reviewBundles.delete'),
	'reviewBundles.list': wistiaSchemaEntry('reviewBundles.list'),
	'search.find': wistiaSchemaEntry('search.find'),
	'series.copy': wistiaSchemaEntry('series.copy'),
	'series.create': wistiaSchemaEntry('series.create'),
	'series.createWebinar': wistiaSchemaEntry('series.createWebinar'),
	'series.deleteMany': wistiaSchemaEntry('series.deleteMany'),
	'series.get': wistiaSchemaEntry('series.get'),
	'series.list': wistiaSchemaEntry('series.list'),
	'series.update': wistiaSchemaEntry('series.update'),
	'shareLinks.deleteForMedia': wistiaSchemaEntry('shareLinks.deleteForMedia'),
	'shareLinks.getForMedia': wistiaSchemaEntry('shareLinks.getForMedia'),
	'shareLinks.resolve': wistiaSchemaEntry('shareLinks.resolve'),
	'shareLinks.updateForMedia': wistiaSchemaEntry('shareLinks.updateForMedia'),
	'speakers.assignToMedia': wistiaSchemaEntry('speakers.assignToMedia'),
	'speakers.create': wistiaSchemaEntry('speakers.create'),
	'speakers.delete': wistiaSchemaEntry('speakers.delete'),
	'speakers.list': wistiaSchemaEntry('speakers.list'),
	'speakers.removeFromMedia': wistiaSchemaEntry('speakers.removeFromMedia'),
	'speakers.update': wistiaSchemaEntry('speakers.update'),
	'subfolders.create': wistiaSchemaEntry('subfolders.create'),
	'subfolders.delete': wistiaSchemaEntry('subfolders.delete'),
	'subfolders.deleteMany': wistiaSchemaEntry('subfolders.deleteMany'),
	'subfolders.get': wistiaSchemaEntry('subfolders.get'),
	'subfolders.list': wistiaSchemaEntry('subfolders.list'),
	'subfolders.update': wistiaSchemaEntry('subfolders.update'),
	'taggings.createMany': wistiaSchemaEntry('taggings.createMany'),
	'tags.create': wistiaSchemaEntry('tags.create'),
	'tags.delete': wistiaSchemaEntry('tags.delete'),
	'tags.list': wistiaSchemaEntry('tags.list'),
	'trims.createMedia': wistiaSchemaEntry('trims.createMedia'),
	'webinarCollaborators.create': wistiaSchemaEntry(
		'webinarCollaborators.create',
	),
	'webinarCollaborators.delete': wistiaSchemaEntry(
		'webinarCollaborators.delete',
	),
	'webinarCollaborators.list': wistiaSchemaEntry('webinarCollaborators.list'),
	'webinarRegistrations.create': wistiaSchemaEntry(
		'webinarRegistrations.create',
	),
	'webinarRegistrations.list': wistiaSchemaEntry('webinarRegistrations.list'),
	'webinars.create': wistiaSchemaEntry('webinars.create'),
	'webinars.delete': wistiaSchemaEntry('webinars.delete'),
	'webinars.get': wistiaSchemaEntry('webinars.get'),
	'webinars.list': wistiaSchemaEntry('webinars.list'),
	'webinars.update': wistiaSchemaEntry('webinars.update'),
} satisfies RequiredPluginEndpointSchemas<typeof wistiaEndpointsNested>;

export const wistiaEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Retrieves a summary of the Wistia account including account name, description, URL and counts of records.',
	},
	'account.getCreditBalance': {
		riskLevel: 'read',
		description:
			"Retrieves the current account's available credit balance and expected next recurring credit grant time.",
	},
	'account.getTokenDetails': {
		riskLevel: 'read',
		description:
			'Retrieves a summary of the token used to make the API request.',
	},
	'account.getUsage': {
		riskLevel: 'read',
		description:
			'Retrieves plan, usage, and limit information for the current account.',
	},
	'account.listTranscriptSettings': {
		riskLevel: 'read',
		description: 'Get Transcript Settings.',
	},
	'account.updateTranscriptSettings': {
		riskLevel: 'write',
		description: 'Update Transcript Settings.',
	},
	'allowedDomains.create': {
		riskLevel: 'write',
		description: 'Create Allowed Domain.',
	},
	'allowedDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Allowed Domain.',
	},
	'allowedDomains.get': {
		riskLevel: 'read',
		description: 'Returns the details of an allowed domain.',
	},
	'allowedDomains.list': {
		riskLevel: 'read',
		description: 'List Allowed Domains.',
	},
	'backgroundJobStatus.get': {
		riskLevel: 'read',
		description: 'Show Background Job Status.',
	},
	'brands.apply': {
		riskLevel: 'write',
		description:
			"Applies a brand to a media, folder, or channel, so that resource is styled by the brand's colors, fonts, logos, and layout.",
	},
	'brands.create': {
		riskLevel: 'write',
		description: 'Create Brand in Wistia.',
	},
	'brands.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Brand in Wistia.',
	},
	'brands.get': {
		riskLevel: 'read',
		description: 'Returns the brand with the given id.',
	},
	'brands.list': {
		riskLevel: 'read',
		description: 'Lists the brands belonging to the account.',
	},
	'brands.update': {
		riskLevel: 'write',
		description: 'Update Brand in Wistia.',
	},
	'bulkActions.submit': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Submits a batch of up to 1000 create, update, delete, move, add_tags, archive, and generate actions to be processed asynchronously.',
	},
	'bulkPurchases.submit': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create Bulk Purchase.',
	},
	'captions.create': {
		riskLevel: 'write',
		description:
			'Adds captions to a specified media by providing an SRT file or its contents directly.',
	},
	'captions.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the captions file from a media for the specified language.',
	},
	'captions.editText': {
		riskLevel: 'write',
		description:
			"Applies targeted find-and-replace corrections to a media's transcript for the specified language, preserving the timings of unchanged words.",
	},
	'captions.findMatches': {
		riskLevel: 'read',
		description: 'Find Caption Matches.',
	},
	'captions.get': {
		riskLevel: 'read',
		description: "Returns a media's captions in the specified language.",
	},
	'captions.list': {
		riskLevel: 'read',
		description: 'Lists captions belonging to the account.',
	},
	'captions.listByMedia': {
		riskLevel: 'read',
		description: 'List Captions by Media.',
	},
	'captions.purchase': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This method is for purchasing English captions for a media.',
	},
	'captions.update': {
		riskLevel: 'write',
		description:
			'This method is for replacing the captions on a video or audio media for the specified language.',
	},
	'channelCollaborators.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create Channel Collaborator.',
	},
	'channelCollaborators.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Channel Collaborator.',
	},
	'channelCollaborators.list': {
		riskLevel: 'read',
		description: 'List Channel Collaborators.',
	},
	'channelEpisodes.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create Channel Episode.',
	},
	'channelEpisodes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Channel Episode.',
	},
	'channelEpisodes.get': {
		riskLevel: 'read',
		description: 'Show Channel Episode.',
	},
	'channelEpisodes.list': {
		riskLevel: 'read',
		description: 'List Channel Episodes.',
	},
	'channelEpisodes.listByChannel': {
		riskLevel: 'read',
		description: 'List Channel Episodes by Channel.',
	},
	'channelEpisodes.publish': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Publish Channel Episode.',
	},
	'channelEpisodes.unpublish': {
		riskLevel: 'write',
		description: 'Un-publish Channel Episode.',
	},
	'channelEpisodes.update': {
		riskLevel: 'write',
		description: 'Update Channel Episode.',
	},
	'channels.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create Channel in Wistia.',
	},
	'channels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Channel in Wistia.',
	},
	'channels.get': {
		riskLevel: 'read',
		description: 'Returns the Channel associated with the hashedId.',
	},
	'channels.list': {
		riskLevel: 'read',
		description: 'Lists all Channels belonging to an account.',
	},
	'channels.listCustomizations': {
		riskLevel: 'read',
		description: 'Show Channel Customizations.',
	},
	'channels.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update Channel in Wistia.',
	},
	'contacts.invite': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invites one or more people to the account by email.',
	},
	'customMetadataFieldDefinitions.archive': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Archive Custom Metadata Field Definition.',
	},
	'customMetadataFieldDefinitions.create': {
		riskLevel: 'write',
		description: 'Create Custom Metadata Field Definition.',
	},
	'customMetadataFieldDefinitions.get': {
		riskLevel: 'read',
		description: 'Show Custom Metadata Field Definition.',
	},
	'customMetadataFieldDefinitions.list': {
		riskLevel: 'read',
		description: 'List Custom Metadata Field Definitions.',
	},
	'customMetadataFieldDefinitions.restore': {
		riskLevel: 'write',
		description: 'Restore Custom Metadata Field Definition.',
	},
	'customMetadataFieldDefinitions.update': {
		riskLevel: 'write',
		description: 'Update Custom Metadata Field Definition.',
	},
	'customMetadataFieldValues.clear': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear Custom Metadata Field Value.',
	},
	'customMetadataFieldValues.get': {
		riskLevel: 'read',
		description: 'Show Custom Metadata Field Value.',
	},
	'customMetadataFieldValues.list': {
		riskLevel: 'read',
		description: 'List Custom Metadata Field Values.',
	},
	'customMetadataFieldValues.set': {
		riskLevel: 'write',
		description: 'Set Custom Metadata Field Value.',
	},
	'customizations.create': {
		riskLevel: 'write',
		description: 'Create Customizations.',
	},
	'customizations.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Customizations.',
	},
	'customizations.getAccess': {
		riskLevel: 'read',
		description: 'Show Access Customizations.',
	},
	'customizations.getAccessibility': {
		riskLevel: 'read',
		description: 'Show Accessibility Customizations.',
	},
	'customizations.getAppearance': {
		riskLevel: 'read',
		description: 'Show Appearance Customizations.',
	},
	'customizations.getEngagement': {
		riskLevel: 'read',
		description: 'Show Engagement Customizations.',
	},
	'customizations.getLeadCapture': {
		riskLevel: 'read',
		description: 'Show Lead Capture Customizations.',
	},
	'customizations.getPlayback': {
		riskLevel: 'read',
		description: 'Show Playback Customizations.',
	},
	'customizations.getRelatedMedia': {
		riskLevel: 'read',
		description: 'Show Related Media Customizations.',
	},
	'customizations.getSharing': {
		riskLevel: 'read',
		description: 'Show Sharing Customizations.',
	},
	'customizations.getThumbnail': {
		riskLevel: 'read',
		description: 'Show Thumbnail Customizations.',
	},
	'customizations.list': {
		riskLevel: 'read',
		description: 'Fetches explicitly defined customizations for the video.',
	},
	'customizations.listChapters': {
		riskLevel: 'read',
		description: 'Show Chapters Customizations.',
	},
	'customizations.update': {
		riskLevel: 'write',
		description: 'Update Customizations.',
	},
	'customizations.updateAccess': {
		riskLevel: 'write',
		description: 'Update Access Customizations.',
	},
	'customizations.updateAccessibility': {
		riskLevel: 'write',
		description: 'Update Accessibility Customizations.',
	},
	'customizations.updateAppearance': {
		riskLevel: 'write',
		description: 'Update Appearance Customizations.',
	},
	'customizations.updateChapters': {
		riskLevel: 'write',
		description: 'Update Chapters Customizations.',
	},
	'customizations.updateEngagement': {
		riskLevel: 'write',
		description: 'Update Engagement Customizations.',
	},
	'customizations.updateLeadCapture': {
		riskLevel: 'write',
		description: 'Update Lead Capture Customizations.',
	},
	'customizations.updatePlayback': {
		riskLevel: 'write',
		description: 'Update Playback Customizations.',
	},
	'customizations.updateRelatedMedia': {
		riskLevel: 'write',
		description: 'Update Related Media Customizations.',
	},
	'customizations.updateSharing': {
		riskLevel: 'write',
		description: 'Update Sharing Customizations.',
	},
	'customizations.updateThumbnail': {
		riskLevel: 'write',
		description: 'Update Thumbnail Customizations.',
	},
	'deletedMedia.list': {
		riskLevel: 'read',
		description:
			"Lists media that has been soft-deleted and is still inside the account's restore window.",
	},
	'deletedMedia.restore': {
		riskLevel: 'write',
		description: 'Restore Deleted Media.',
	},
	'expiringAccessTokens.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create Expiring Access Token.',
	},
	'extendedAudioDescriptions.deleteMedia': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Media Extended Audio Description.',
	},
	'extendedAudioDescriptions.getMedia': {
		riskLevel: 'read',
		description: 'Show Media Extended Audio Description.',
	},
	'extendedAudioDescriptions.getOrderStatus': {
		riskLevel: 'read',
		description:
			'Returns the current status of an extended audio description order.',
	},
	'extendedAudioDescriptions.listMedia': {
		riskLevel: 'read',
		description: 'List Media Extended Audio Descriptions.',
	},
	'extendedAudioDescriptions.order': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Order Extended Audio Description.',
	},
	'folderSharings.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create Folder Sharing.',
	},
	'folderSharings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Folder Sharing.',
	},
	'folderSharings.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a specific sharing object for a given folder.',
	},
	'folderSharings.list': {
		riskLevel: 'read',
		description: 'List Folder Sharings.',
	},
	'folderSharings.update': {
		riskLevel: 'write',
		description: 'Update Folder Sharing.',
	},
	'folders.copy': {
		riskLevel: 'write',
		description:
			'This copies a folder (previously called project) and all its media and subfolders asynchronously in a background job.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Creates a new folder (previously called project).',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a folder (previously called project) and the media inside it.',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Retrieves a single folder (previously called project).',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'Lists folders (previously called projects) belonging to the account.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Update Folder in Wistia.',
	},
	'localizations.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Creates a new localization.',
	},
	'localizations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a localization.',
	},
	'localizations.get': {
		riskLevel: 'read',
		description: 'Obtain detailed information about a localization.',
	},
	'localizations.list': {
		riskLevel: 'read',
		description: 'Lists all the localizations for a media.',
	},
	'media.archiveMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This method accepts a list of up to 100 medias to archive per request.',
	},
	'media.copy': {
		riskLevel: 'write',
		description:
			'This endpoint copies a media and its assets to a destination folder (defaults to source media).',
	},
	'media.copyMany': {
		riskLevel: 'write',
		description:
			'This method accepts a list of medias to copy to a destination folder.',
	},
	'media.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Media in Wistia.',
	},
	'media.get': {
		riskLevel: 'read',
		description: 'Fetches a single media by its hashed id.',
	},
	'media.getStats': {
		riskLevel: 'read',
		description: 'Show Media Aggregated Stats.',
	},
	'media.importFromUrl': {
		riskLevel: 'write',
		description: 'Import Media from URL.',
	},
	'media.list': {
		riskLevel: 'read',
		description: 'Lists the media belonging to the account.',
	},
	'media.moveMany': {
		riskLevel: 'write',
		description: 'Moves up to 100 media to a folder and optional subfolder.',
	},
	'media.restoreMany': {
		riskLevel: 'write',
		description: 'Restores archived medias to your account.',
	},
	'media.swap': {
		riskLevel: 'write',
		description: 'Swap one media with another media.',
	},
	'media.translate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Translates the transcript for a media.',
	},
	'media.update': {
		riskLevel: 'write',
		description: 'Updates the attributes on a media.',
	},
	'recordingRooms.create': {
		riskLevel: 'write',
		description: 'Create Recording Room.',
	},
	'recordingRooms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Recording Room.',
	},
	'recordingRooms.list': {
		riskLevel: 'read',
		description: 'List Recording Rooms.',
	},
	'recordingRooms.update': {
		riskLevel: 'write',
		description: 'Update Recording Room.',
	},
	'resourceUrLs.resolve': {
		riskLevel: 'read',
		description: 'Resolve Resource URLs.',
	},
	'reviewBundles.create': {
		riskLevel: 'write',
		description: 'Create Review Bundle.',
	},
	'reviewBundles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Review Bundle.',
	},
	'reviewBundles.list': {
		riskLevel: 'read',
		description: 'Lists review bundles belonging to an account.',
	},
	'search.find': {
		riskLevel: 'read',
		description:
			'Searches media, folders, subfolders, channels, channel episodes, and webinars with filters, sorting, and paging, ranking every type in one list.',
	},
	'series.copy': {
		riskLevel: 'write',
		description:
			'Duplicates a series, copying its settings (registration, branding, email, speakers, and schedule) into a new series.',
	},
	'series.create': {
		riskLevel: 'write',
		description: 'Creates a new webinar series.',
	},
	'series.createWebinar': {
		riskLevel: 'write',
		description: 'Create Webinar in Series.',
	},
	'series.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing webinar series and all of its webinars.',
	},
	'series.get': {
		riskLevel: 'read',
		description: 'Returns the webinar series associated with the hashed id.',
	},
	'series.list': {
		riskLevel: 'read',
		description: 'Lists webinar series belonging to the account.',
	},
	'series.update': {
		riskLevel: 'write',
		description: 'Updates an existing webinar series.',
	},
	'shareLinks.deleteForMedia': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the share link for a media, revoking the URL.',
	},
	'shareLinks.getForMedia': {
		riskLevel: 'write',
		description: 'Fetches the share link for a single media.',
	},
	'shareLinks.resolve': {
		riskLevel: 'read',
		description:
			"Resolves a share link URL segment — the part after `/s/` in a share link like `https://example.wistia.com/s/summer-sale` — to the share link and the media it points to, including the media's hashed ID.",
	},
	'shareLinks.updateForMedia': {
		riskLevel: 'write',
		description: 'Updates the share link for a single media.',
	},
	'speakers.assignToMedia': {
		riskLevel: 'write',
		description: 'Assign Speaker to Media.',
	},
	'speakers.create': {
		riskLevel: 'write',
		description:
			"Adds a reusable speaker profile to the account's speaker library.",
	},
	'speakers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a speaker profile from the account's speaker library.",
	},
	'speakers.list': {
		riskLevel: 'read',
		description: 'Lists reusable speaker profiles belonging to the account.',
	},
	'speakers.removeFromMedia': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Speaker from Media.',
	},
	'speakers.update': {
		riskLevel: 'write',
		description: "Changes a speaker profile's name or title.",
	},
	'subfolders.create': {
		riskLevel: 'write',
		description: 'Creates a new subfolder within a folder.',
	},
	'subfolders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes one subfolder and moves its media to the folder's root level.",
	},
	'subfolders.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Bulk Delete Subfolders.',
	},
	'subfolders.get': {
		riskLevel: 'read',
		description:
			'Retrieves detailed information about a specific subfolder, including all media contained within it.',
	},
	'subfolders.list': {
		riskLevel: 'read',
		description: 'Lists subfolders in a specific folder.',
	},
	'subfolders.update': {
		riskLevel: 'write',
		description: "Updates a subfolder's name and/or description.",
	},
	'taggings.createMany': {
		riskLevel: 'write',
		description: 'This method accepts a list of medias to tag.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create Tags in Wistia.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Tag in Wistia.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'Lists tags belonging to the account.',
	},
	'trims.createMedia': {
		riskLevel: 'write',
		description: 'Create Media from Trims.',
	},
	'webinarCollaborators.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create Webinar Collaborator.',
	},
	'webinarCollaborators.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Webinar Collaborator.',
	},
	'webinarCollaborators.list': {
		riskLevel: 'read',
		description: 'List Webinar Collaborators.',
	},
	'webinarRegistrations.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create Webinar Registration.',
	},
	'webinarRegistrations.list': {
		riskLevel: 'read',
		description: 'List Webinar Registrations.',
	},
	'webinars.create': {
		riskLevel: 'write',
		description: 'Creates a new webinar.',
	},
	'webinars.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing webinar.',
	},
	'webinars.get': {
		riskLevel: 'read',
		description: 'Returns the webinar associated with the hashed id.',
	},
	'webinars.list': {
		riskLevel: 'read',
		description: 'Lists webinars belonging to the account.',
	},
	'webinars.update': {
		riskLevel: 'write',
		description: 'Updates an existing webinar.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof wistiaEndpointsNested>;
