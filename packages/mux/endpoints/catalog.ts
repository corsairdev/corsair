// Generated with endpoints/operation-types.ts from Mux's OpenAPI spec:
// one entry per operation in mux-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { muxSchemaEntry } from './openapi-schema';
import { createMuxOperation as op } from './operations';

export const muxEndpointsNested = {
	analyzeStructure: {
		createJob: op('analyzeStructure.createJob'),
		getJob: op('analyzeStructure.getJob'),
	},
	annotations: {
		create: op('annotations.create'),
		delete: op('annotations.delete'),
		get: op('annotations.get'),
		list: op('annotations.list'),
		update: op('annotations.update'),
	},
	askQuestions: {
		createJob: op('askQuestions.createJob'),
		getJob: op('askQuestions.getJob'),
	},
	assets: {
		create: op('assets.create'),
		createPlaybackId: op('assets.createPlaybackId'),
		createStaticRendition: op('assets.createStaticRendition'),
		createTrack: op('assets.createTrack'),
		delete: op('assets.delete'),
		deleteManyShots: op('assets.deleteManyShots'),
		deletePlaybackId: op('assets.deletePlaybackId'),
		deleteStaticRendition: op('assets.deleteStaticRendition'),
		deleteThumbnailTime: op('assets.deleteThumbnailTime'),
		deleteTrack: op('assets.deleteTrack'),
		generateShots: op('assets.generateShots'),
		generateTrackSubtitles: op('assets.generateTrackSubtitles'),
		get: op('assets.get'),
		getInputInfo: op('assets.getInputInfo'),
		getPlaybackId: op('assets.getPlaybackId'),
		list: op('assets.list'),
		listShots: op('assets.listShots'),
		update: op('assets.update'),
		updateMasterAccess: op('assets.updateMasterAccess'),
		updateTrack: op('assets.updateTrack'),
	},
	deliveryUsage: {
		list: op('deliveryUsage.list'),
	},
	dimensions: {
		list: op('dimensions.list'),
		listElements: op('dimensions.listElements'),
		listValues: op('dimensions.listValues'),
	},
	directUploads: {
		cancel: op('directUploads.cancel'),
		create: op('directUploads.create'),
		get: op('directUploads.get'),
		list: op('directUploads.list'),
	},
	directives: {
		create: op('directives.create'),
		delete: op('directives.delete'),
		get: op('directives.get'),
		getRun: op('directives.getRun'),
		list: op('directives.list'),
		listRuns: op('directives.listRuns'),
		run: op('directives.run'),
	},
	drmConfigurations: {
		get: op('drmConfigurations.get'),
		list: op('drmConfigurations.list'),
	},
	editCaptions: {
		createJob: op('editCaptions.createJob'),
		getJob: op('editCaptions.getJob'),
	},
	engagement: {
		getHeatmapAsset: op('engagement.getHeatmapAsset'),
		getHeatmapPlaybackId: op('engagement.getHeatmapPlaybackId'),
		getHeatmapVideo: op('engagement.getHeatmapVideo'),
		getHotspotsAsset: op('engagement.getHotspotsAsset'),
		getHotspotsPlaybackId: op('engagement.getHotspotsPlaybackId'),
		getHotspotsVideo: op('engagement.getHotspotsVideo'),
	},
	errors: {
		list: op('errors.list'),
	},
	exports: {
		listViews: op('exports.listViews'),
	},
	findBestThumbnails: {
		createJob: op('findBestThumbnails.createJob'),
		getJob: op('findBestThumbnails.getJob'),
	},
	findKeyMoments: {
		createJob: op('findKeyMoments.createJob'),
		getJob: op('findKeyMoments.getJob'),
	},
	generateChapters: {
		createJob: op('generateChapters.createJob'),
		getJob: op('generateChapters.getJob'),
	},
	generateContextualText: {
		createJob: op('generateContextualText.createJob'),
		getJob: op('generateContextualText.getJob'),
	},
	generateEngagementInsights: {
		createJob: op('generateEngagementInsights.createJob'),
		getJob: op('generateEngagementInsights.getJob'),
	},
	generatePremiumCaptions: {
		createJob: op('generatePremiumCaptions.createJob'),
		getJob: op('generatePremiumCaptions.getJob'),
	},
	incidents: {
		get: op('incidents.get'),
		list: op('incidents.list'),
		listRelated: op('incidents.listRelated'),
	},
	jobs: {
		cancel: op('jobs.cancel'),
		list: op('jobs.list'),
	},
	liveStreams: {
		create: op('liveStreams.create'),
		createPlaybackId: op('liveStreams.createPlaybackId'),
		createSimulcastTarget: op('liveStreams.createSimulcastTarget'),
		delete: op('liveStreams.delete'),
		deleteManyNewAssetSettingsStaticRenditions: op(
			'liveStreams.deleteManyNewAssetSettingsStaticRenditions',
		),
		deletePlaybackId: op('liveStreams.deletePlaybackId'),
		deleteSimulcastTarget: op('liveStreams.deleteSimulcastTarget'),
		disable: op('liveStreams.disable'),
		enable: op('liveStreams.enable'),
		get: op('liveStreams.get'),
		getPlaybackId: op('liveStreams.getPlaybackId'),
		getSimulcastTarget: op('liveStreams.getSimulcastTarget'),
		list: op('liveStreams.list'),
		resetStreamKey: op('liveStreams.resetStreamKey'),
		signalComplete: op('liveStreams.signalComplete'),
		update: op('liveStreams.update'),
		updateEmbeddedSubtitles: op('liveStreams.updateEmbeddedSubtitles'),
		updateGeneratedSubtitles: op('liveStreams.updateGeneratedSubtitles'),
		updateNewAssetSettingsStaticRenditions: op(
			'liveStreams.updateNewAssetSettingsStaticRenditions',
		),
	},
	metrics: {
		getTimeseriesData: op('metrics.getTimeseriesData'),
		listAllMetricValues: op('metrics.listAllMetricValues'),
		listBreakdownValues: op('metrics.listBreakdownValues'),
		listInsights: op('metrics.listInsights'),
		listOverallValues: op('metrics.listOverallValues'),
	},
	moderate: {
		createJob: op('moderate.createJob'),
		getJob: op('moderate.getJob'),
	},
	monitoring: {
		getBreakdown: op('monitoring.getBreakdown'),
		listBreakdownTimeseries: op('monitoring.listBreakdownTimeseries'),
		listDimensions: op('monitoring.listDimensions'),
		listHistogramTimeseries: op('monitoring.listHistogramTimeseries'),
		listMetrics: op('monitoring.listMetrics'),
		listTimeseries: op('monitoring.listTimeseries'),
	},
	playbackIds: {
		resolve: op('playbackIds.resolve'),
	},
	playbackRestrictions: {
		create: op('playbackRestrictions.create'),
		delete: op('playbackRestrictions.delete'),
		get: op('playbackRestrictions.get'),
		list: op('playbackRestrictions.list'),
		updateReferrerDomainRestriction: op(
			'playbackRestrictions.updateReferrerDomainRestriction',
		),
		updateUserAgentRestriction: op(
			'playbackRestrictions.updateUserAgentRestriction',
		),
	},
	signingKeys: {
		create: op('signingKeys.create'),
		delete: op('signingKeys.delete'),
		get: op('signingKeys.get'),
		list: op('signingKeys.list'),
	},
	subviewMetrics: {
		listSubviewBreakdownTimeseries: op(
			'subviewMetrics.listSubviewBreakdownTimeseries',
		),
		listSubviewBreakdownValues: op('subviewMetrics.listSubviewBreakdownValues'),
		listSubviewComparisonValues: op(
			'subviewMetrics.listSubviewComparisonValues',
		),
		listSubviewDimensionValues: op('subviewMetrics.listSubviewDimensionValues'),
		listSubviewDimensions: op('subviewMetrics.listSubviewDimensions'),
		listSubviewOverallValues: op('subviewMetrics.listSubviewOverallValues'),
	},
	summarize: {
		createJob: op('summarize.createJob'),
		getJob: op('summarize.getJob'),
	},
	transcriptionVocabularies: {
		create: op('transcriptionVocabularies.create'),
		delete: op('transcriptionVocabularies.delete'),
		get: op('transcriptionVocabularies.get'),
		list: op('transcriptionVocabularies.list'),
		update: op('transcriptionVocabularies.update'),
	},
	translateAudio: {
		createJob: op('translateAudio.createJob'),
		getJob: op('translateAudio.getJob'),
	},
	translateCaptions: {
		createJob: op('translateCaptions.createJob'),
		getJob: op('translateCaptions.getJob'),
	},
	usageExports: {
		list: op('usageExports.list'),
	},
	utilities: {
		getWhoami: op('utilities.getWhoami'),
	},
	videoViews: {
		get: op('videoViews.get'),
		list: op('videoViews.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const muxEndpointSchemas = {
	'analyzeStructure.createJob': muxSchemaEntry('analyzeStructure.createJob'),
	'analyzeStructure.getJob': muxSchemaEntry('analyzeStructure.getJob'),
	'annotations.create': muxSchemaEntry('annotations.create'),
	'annotations.delete': muxSchemaEntry('annotations.delete'),
	'annotations.get': muxSchemaEntry('annotations.get'),
	'annotations.list': muxSchemaEntry('annotations.list'),
	'annotations.update': muxSchemaEntry('annotations.update'),
	'askQuestions.createJob': muxSchemaEntry('askQuestions.createJob'),
	'askQuestions.getJob': muxSchemaEntry('askQuestions.getJob'),
	'assets.create': muxSchemaEntry('assets.create'),
	'assets.createPlaybackId': muxSchemaEntry('assets.createPlaybackId'),
	'assets.createStaticRendition': muxSchemaEntry(
		'assets.createStaticRendition',
	),
	'assets.createTrack': muxSchemaEntry('assets.createTrack'),
	'assets.delete': muxSchemaEntry('assets.delete'),
	'assets.deleteManyShots': muxSchemaEntry('assets.deleteManyShots'),
	'assets.deletePlaybackId': muxSchemaEntry('assets.deletePlaybackId'),
	'assets.deleteStaticRendition': muxSchemaEntry(
		'assets.deleteStaticRendition',
	),
	'assets.deleteThumbnailTime': muxSchemaEntry('assets.deleteThumbnailTime'),
	'assets.deleteTrack': muxSchemaEntry('assets.deleteTrack'),
	'assets.generateShots': muxSchemaEntry('assets.generateShots'),
	'assets.generateTrackSubtitles': muxSchemaEntry(
		'assets.generateTrackSubtitles',
	),
	'assets.get': muxSchemaEntry('assets.get'),
	'assets.getInputInfo': muxSchemaEntry('assets.getInputInfo'),
	'assets.getPlaybackId': muxSchemaEntry('assets.getPlaybackId'),
	'assets.list': muxSchemaEntry('assets.list'),
	'assets.listShots': muxSchemaEntry('assets.listShots'),
	'assets.update': muxSchemaEntry('assets.update'),
	'assets.updateMasterAccess': muxSchemaEntry('assets.updateMasterAccess'),
	'assets.updateTrack': muxSchemaEntry('assets.updateTrack'),
	'deliveryUsage.list': muxSchemaEntry('deliveryUsage.list'),
	'dimensions.list': muxSchemaEntry('dimensions.list'),
	'dimensions.listElements': muxSchemaEntry('dimensions.listElements'),
	'dimensions.listValues': muxSchemaEntry('dimensions.listValues'),
	'directUploads.cancel': muxSchemaEntry('directUploads.cancel'),
	'directUploads.create': muxSchemaEntry('directUploads.create'),
	'directUploads.get': muxSchemaEntry('directUploads.get'),
	'directUploads.list': muxSchemaEntry('directUploads.list'),
	'directives.create': muxSchemaEntry('directives.create'),
	'directives.delete': muxSchemaEntry('directives.delete'),
	'directives.get': muxSchemaEntry('directives.get'),
	'directives.getRun': muxSchemaEntry('directives.getRun'),
	'directives.list': muxSchemaEntry('directives.list'),
	'directives.listRuns': muxSchemaEntry('directives.listRuns'),
	'directives.run': muxSchemaEntry('directives.run'),
	'drmConfigurations.get': muxSchemaEntry('drmConfigurations.get'),
	'drmConfigurations.list': muxSchemaEntry('drmConfigurations.list'),
	'editCaptions.createJob': muxSchemaEntry('editCaptions.createJob'),
	'editCaptions.getJob': muxSchemaEntry('editCaptions.getJob'),
	'engagement.getHeatmapAsset': muxSchemaEntry('engagement.getHeatmapAsset'),
	'engagement.getHeatmapPlaybackId': muxSchemaEntry(
		'engagement.getHeatmapPlaybackId',
	),
	'engagement.getHeatmapVideo': muxSchemaEntry('engagement.getHeatmapVideo'),
	'engagement.getHotspotsAsset': muxSchemaEntry('engagement.getHotspotsAsset'),
	'engagement.getHotspotsPlaybackId': muxSchemaEntry(
		'engagement.getHotspotsPlaybackId',
	),
	'engagement.getHotspotsVideo': muxSchemaEntry('engagement.getHotspotsVideo'),
	'errors.list': muxSchemaEntry('errors.list'),
	'exports.listViews': muxSchemaEntry('exports.listViews'),
	'findBestThumbnails.createJob': muxSchemaEntry(
		'findBestThumbnails.createJob',
	),
	'findBestThumbnails.getJob': muxSchemaEntry('findBestThumbnails.getJob'),
	'findKeyMoments.createJob': muxSchemaEntry('findKeyMoments.createJob'),
	'findKeyMoments.getJob': muxSchemaEntry('findKeyMoments.getJob'),
	'generateChapters.createJob': muxSchemaEntry('generateChapters.createJob'),
	'generateChapters.getJob': muxSchemaEntry('generateChapters.getJob'),
	'generateContextualText.createJob': muxSchemaEntry(
		'generateContextualText.createJob',
	),
	'generateContextualText.getJob': muxSchemaEntry(
		'generateContextualText.getJob',
	),
	'generateEngagementInsights.createJob': muxSchemaEntry(
		'generateEngagementInsights.createJob',
	),
	'generateEngagementInsights.getJob': muxSchemaEntry(
		'generateEngagementInsights.getJob',
	),
	'generatePremiumCaptions.createJob': muxSchemaEntry(
		'generatePremiumCaptions.createJob',
	),
	'generatePremiumCaptions.getJob': muxSchemaEntry(
		'generatePremiumCaptions.getJob',
	),
	'incidents.get': muxSchemaEntry('incidents.get'),
	'incidents.list': muxSchemaEntry('incidents.list'),
	'incidents.listRelated': muxSchemaEntry('incidents.listRelated'),
	'jobs.cancel': muxSchemaEntry('jobs.cancel'),
	'jobs.list': muxSchemaEntry('jobs.list'),
	'liveStreams.create': muxSchemaEntry('liveStreams.create'),
	'liveStreams.createPlaybackId': muxSchemaEntry(
		'liveStreams.createPlaybackId',
	),
	'liveStreams.createSimulcastTarget': muxSchemaEntry(
		'liveStreams.createSimulcastTarget',
	),
	'liveStreams.delete': muxSchemaEntry('liveStreams.delete'),
	'liveStreams.deleteManyNewAssetSettingsStaticRenditions': muxSchemaEntry(
		'liveStreams.deleteManyNewAssetSettingsStaticRenditions',
	),
	'liveStreams.deletePlaybackId': muxSchemaEntry(
		'liveStreams.deletePlaybackId',
	),
	'liveStreams.deleteSimulcastTarget': muxSchemaEntry(
		'liveStreams.deleteSimulcastTarget',
	),
	'liveStreams.disable': muxSchemaEntry('liveStreams.disable'),
	'liveStreams.enable': muxSchemaEntry('liveStreams.enable'),
	'liveStreams.get': muxSchemaEntry('liveStreams.get'),
	'liveStreams.getPlaybackId': muxSchemaEntry('liveStreams.getPlaybackId'),
	'liveStreams.getSimulcastTarget': muxSchemaEntry(
		'liveStreams.getSimulcastTarget',
	),
	'liveStreams.list': muxSchemaEntry('liveStreams.list'),
	'liveStreams.resetStreamKey': muxSchemaEntry('liveStreams.resetStreamKey'),
	'liveStreams.signalComplete': muxSchemaEntry('liveStreams.signalComplete'),
	'liveStreams.update': muxSchemaEntry('liveStreams.update'),
	'liveStreams.updateEmbeddedSubtitles': muxSchemaEntry(
		'liveStreams.updateEmbeddedSubtitles',
	),
	'liveStreams.updateGeneratedSubtitles': muxSchemaEntry(
		'liveStreams.updateGeneratedSubtitles',
	),
	'liveStreams.updateNewAssetSettingsStaticRenditions': muxSchemaEntry(
		'liveStreams.updateNewAssetSettingsStaticRenditions',
	),
	'metrics.getTimeseriesData': muxSchemaEntry('metrics.getTimeseriesData'),
	'metrics.listAllMetricValues': muxSchemaEntry('metrics.listAllMetricValues'),
	'metrics.listBreakdownValues': muxSchemaEntry('metrics.listBreakdownValues'),
	'metrics.listInsights': muxSchemaEntry('metrics.listInsights'),
	'metrics.listOverallValues': muxSchemaEntry('metrics.listOverallValues'),
	'moderate.createJob': muxSchemaEntry('moderate.createJob'),
	'moderate.getJob': muxSchemaEntry('moderate.getJob'),
	'monitoring.getBreakdown': muxSchemaEntry('monitoring.getBreakdown'),
	'monitoring.listBreakdownTimeseries': muxSchemaEntry(
		'monitoring.listBreakdownTimeseries',
	),
	'monitoring.listDimensions': muxSchemaEntry('monitoring.listDimensions'),
	'monitoring.listHistogramTimeseries': muxSchemaEntry(
		'monitoring.listHistogramTimeseries',
	),
	'monitoring.listMetrics': muxSchemaEntry('monitoring.listMetrics'),
	'monitoring.listTimeseries': muxSchemaEntry('monitoring.listTimeseries'),
	'playbackIds.resolve': muxSchemaEntry('playbackIds.resolve'),
	'playbackRestrictions.create': muxSchemaEntry('playbackRestrictions.create'),
	'playbackRestrictions.delete': muxSchemaEntry('playbackRestrictions.delete'),
	'playbackRestrictions.get': muxSchemaEntry('playbackRestrictions.get'),
	'playbackRestrictions.list': muxSchemaEntry('playbackRestrictions.list'),
	'playbackRestrictions.updateReferrerDomainRestriction': muxSchemaEntry(
		'playbackRestrictions.updateReferrerDomainRestriction',
	),
	'playbackRestrictions.updateUserAgentRestriction': muxSchemaEntry(
		'playbackRestrictions.updateUserAgentRestriction',
	),
	'signingKeys.create': muxSchemaEntry('signingKeys.create'),
	'signingKeys.delete': muxSchemaEntry('signingKeys.delete'),
	'signingKeys.get': muxSchemaEntry('signingKeys.get'),
	'signingKeys.list': muxSchemaEntry('signingKeys.list'),
	'subviewMetrics.listSubviewBreakdownTimeseries': muxSchemaEntry(
		'subviewMetrics.listSubviewBreakdownTimeseries',
	),
	'subviewMetrics.listSubviewBreakdownValues': muxSchemaEntry(
		'subviewMetrics.listSubviewBreakdownValues',
	),
	'subviewMetrics.listSubviewComparisonValues': muxSchemaEntry(
		'subviewMetrics.listSubviewComparisonValues',
	),
	'subviewMetrics.listSubviewDimensionValues': muxSchemaEntry(
		'subviewMetrics.listSubviewDimensionValues',
	),
	'subviewMetrics.listSubviewDimensions': muxSchemaEntry(
		'subviewMetrics.listSubviewDimensions',
	),
	'subviewMetrics.listSubviewOverallValues': muxSchemaEntry(
		'subviewMetrics.listSubviewOverallValues',
	),
	'summarize.createJob': muxSchemaEntry('summarize.createJob'),
	'summarize.getJob': muxSchemaEntry('summarize.getJob'),
	'transcriptionVocabularies.create': muxSchemaEntry(
		'transcriptionVocabularies.create',
	),
	'transcriptionVocabularies.delete': muxSchemaEntry(
		'transcriptionVocabularies.delete',
	),
	'transcriptionVocabularies.get': muxSchemaEntry(
		'transcriptionVocabularies.get',
	),
	'transcriptionVocabularies.list': muxSchemaEntry(
		'transcriptionVocabularies.list',
	),
	'transcriptionVocabularies.update': muxSchemaEntry(
		'transcriptionVocabularies.update',
	),
	'translateAudio.createJob': muxSchemaEntry('translateAudio.createJob'),
	'translateAudio.getJob': muxSchemaEntry('translateAudio.getJob'),
	'translateCaptions.createJob': muxSchemaEntry('translateCaptions.createJob'),
	'translateCaptions.getJob': muxSchemaEntry('translateCaptions.getJob'),
	'usageExports.list': muxSchemaEntry('usageExports.list'),
	'utilities.getWhoami': muxSchemaEntry('utilities.getWhoami'),
	'videoViews.get': muxSchemaEntry('videoViews.get'),
	'videoViews.list': muxSchemaEntry('videoViews.list'),
	'webhooks.create': muxSchemaEntry('webhooks.create'),
	'webhooks.delete': muxSchemaEntry('webhooks.delete'),
	'webhooks.get': muxSchemaEntry('webhooks.get'),
	'webhooks.list': muxSchemaEntry('webhooks.list'),
	'webhooks.update': muxSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof muxEndpointsNested>;

export const muxEndpointMeta = {
	'analyzeStructure.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create an 'analyze-structure' job.",
	},
	'analyzeStructure.getJob': {
		riskLevel: 'read',
		description: "Get an 'analyze-structure' job.",
	},
	'annotations.create': {
		riskLevel: 'write',
		description: 'Creates a new annotation.',
	},
	'annotations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an annotation.',
	},
	'annotations.get': {
		riskLevel: 'read',
		description: 'Returns the details of a specific annotation.',
	},
	'annotations.list': {
		riskLevel: 'read',
		description: 'Returns a list of annotations.',
	},
	'annotations.update': {
		riskLevel: 'write',
		description: 'Updates an existing annotation.',
	},
	'askQuestions.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create an 'ask-questions' job.",
	},
	'askQuestions.getJob': {
		riskLevel: 'read',
		description: "Get an 'ask-questions' job.",
	},
	'assets.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a new Mux Video asset.',
	},
	'assets.createPlaybackId': {
		riskLevel: 'write',
		description: 'Create a playback ID.',
	},
	'assets.createStaticRendition': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a static rendition for an asset.',
	},
	'assets.createTrack': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create an asset track.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a video asset and all its data.',
	},
	'assets.deleteManyShots': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes detected shot boundaries and shot preview images on the asset.',
	},
	'assets.deletePlaybackId': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a playback ID.',
	},
	'assets.deleteStaticRendition': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a single static rendition for an asset.',
	},
	'assets.deleteThumbnailTime': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unset the thumbnail time for an asset.',
	},
	'assets.deleteTrack': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an asset track.',
	},
	'assets.generateShots': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Generate shot boundaries and shot preview images.',
	},
	'assets.generateTrackSubtitles': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Generate track subtitles.',
	},
	'assets.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of an asset that has previously been created.',
	},
	'assets.getInputInfo': {
		riskLevel: 'read',
		description: 'Retrieve asset input info.',
	},
	'assets.getPlaybackId': {
		riskLevel: 'read',
		description: 'Retrieve a playback ID.',
	},
	'assets.list': {
		riskLevel: 'read',
		description: 'List all Mux assets.',
	},
	'assets.listShots': {
		riskLevel: 'read',
		description:
			'Retrieves the shot manifest URL containing shot boundaries and shot preview image URLs.',
	},
	'assets.update': {
		riskLevel: 'write',
		description:
			'Updates the details of an existing Asset with the provided Asset ID.',
	},
	'assets.updateMasterAccess': {
		riskLevel: 'write',
		description: 'Update master access.',
	},
	'assets.updateTrack': {
		riskLevel: 'write',
		description: 'Update an asset track.',
	},
	'deliveryUsage.list': {
		riskLevel: 'read',
		description:
			'Returns a list of delivery usage records and their associated Asset IDs or Live Stream IDs.',
	},
	'dimensions.list': {
		riskLevel: 'read',
		description: 'List all available dimensions.',
	},
	'dimensions.listElements': {
		riskLevel: 'read',
		description: 'Lists elements for a trace dimension.',
	},
	'dimensions.listValues': {
		riskLevel: 'read',
		description: 'Lists the values for a specific dimension.',
	},
	'directUploads.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a direct upload.',
	},
	'directUploads.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a new direct upload URL.',
	},
	'directUploads.get': {
		riskLevel: 'read',
		description: "Retrieve a single direct upload's info.",
	},
	'directUploads.list': {
		riskLevel: 'read',
		description: 'Lists direct uploads in the current environment.',
	},
	'directives.create': {
		riskLevel: 'write',
		description:
			'Creates a new directive that defines which Robots workflows should run against Mux assets, and under what resource conditions.',
	},
	'directives.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a directive.',
	},
	'directives.get': {
		riskLevel: 'read',
		description: 'Returns a v1 directive.',
	},
	'directives.getRun': {
		riskLevel: 'read',
		description:
			'Retrieves the status, node states, and outcome of a specific directive run.',
	},
	'directives.list': {
		riskLevel: 'read',
		description: 'Returns active v0 and v1 directive summaries, newest first.',
	},
	'directives.listRuns': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of runs for a directive, newest first.',
	},
	'directives.run': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Trigger a directive run.',
	},
	'drmConfigurations.get': {
		riskLevel: 'read',
		description: 'Retrieve a DRM Configuration.',
	},
	'drmConfigurations.list': {
		riskLevel: 'read',
		description: 'List DRM Configurations.',
	},
	'editCaptions.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create an 'edit-captions' job.",
	},
	'editCaptions.getJob': {
		riskLevel: 'read',
		description: "Get an 'edit-captions' job.",
	},
	'engagement.getHeatmapAsset': {
		riskLevel: 'read',
		description: 'Get Engagement Heatmap for an Asset.',
	},
	'engagement.getHeatmapPlaybackId': {
		riskLevel: 'read',
		description: 'Get Engagement Heatmap for a Playback ID.',
	},
	'engagement.getHeatmapVideo': {
		riskLevel: 'read',
		description: 'Get Engagement Heatmap for a Video.',
	},
	'engagement.getHotspotsAsset': {
		riskLevel: 'read',
		description: 'Get Engagement Hotspots for an Asset.',
	},
	'engagement.getHotspotsPlaybackId': {
		riskLevel: 'read',
		description: 'Get Engagement Hotspots for a Playback ID.',
	},
	'engagement.getHotspotsVideo': {
		riskLevel: 'read',
		description: 'Get Engagement Hotspots for a Video.',
	},
	'errors.list': {
		riskLevel: 'read',
		description: 'Returns a list of errors.',
	},
	'exports.listViews': {
		riskLevel: 'read',
		description: 'List available property view exports.',
	},
	'findBestThumbnails.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'find-best-thumbnails' job.",
	},
	'findBestThumbnails.getJob': {
		riskLevel: 'read',
		description: "Get a 'find-best-thumbnails' job.",
	},
	'findKeyMoments.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'find-key-moments' job.",
	},
	'findKeyMoments.getJob': {
		riskLevel: 'read',
		description: "Get a 'find-key-moments' job.",
	},
	'generateChapters.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'generate-chapters' job.",
	},
	'generateChapters.getJob': {
		riskLevel: 'read',
		description: "Get a 'generate-chapters' job.",
	},
	'generateContextualText.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'generate-contextual-text' job.",
	},
	'generateContextualText.getJob': {
		riskLevel: 'read',
		description: "Get a 'generate-contextual-text' job.",
	},
	'generateEngagementInsights.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'generate-engagement-insights' job.",
	},
	'generateEngagementInsights.getJob': {
		riskLevel: 'read',
		description: "Get a 'generate-engagement-insights' job.",
	},
	'generatePremiumCaptions.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'generate-premium-captions' job.",
	},
	'generatePremiumCaptions.getJob': {
		riskLevel: 'read',
		description: "Get a 'generate-premium-captions' job.",
	},
	'incidents.get': {
		riskLevel: 'read',
		description: 'Returns the details of an incident.',
	},
	'incidents.list': {
		riskLevel: 'read',
		description: 'Returns a list of incidents.',
	},
	'incidents.listRelated': {
		riskLevel: 'read',
		description: 'List Related Incidents.',
	},
	'jobs.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancels a job that is currently pending or processing.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of Robots jobs, with optional filters for workflow, status, and asset_id.',
	},
	'liveStreams.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a live stream.',
	},
	'liveStreams.createPlaybackId': {
		riskLevel: 'write',
		description: 'Create a live stream playback ID.',
	},
	'liveStreams.createSimulcastTarget': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a live stream simulcast target.',
	},
	'liveStreams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a live stream.',
	},
	'liveStreams.deleteManyNewAssetSettingsStaticRenditions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a live stream's static renditions setting for new assets.",
	},
	'liveStreams.deletePlaybackId': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a live stream playback ID.',
	},
	'liveStreams.deleteSimulcastTarget': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a live stream simulcast target.',
	},
	'liveStreams.disable': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable a live stream.',
	},
	'liveStreams.enable': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Enable a live stream.',
	},
	'liveStreams.get': {
		riskLevel: 'destructive',
		description: 'Retrieve a live stream.',
	},
	'liveStreams.getPlaybackId': {
		riskLevel: 'read',
		description: 'Retrieve a live stream playback ID.',
	},
	'liveStreams.getSimulcastTarget': {
		riskLevel: 'destructive',
		description: 'Retrieve a live stream simulcast target.',
	},
	'liveStreams.list': {
		riskLevel: 'destructive',
		description:
			'Lists the live streams that currently exist in the current environment.',
	},
	'liveStreams.resetStreamKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Reset a live stream's stream key.",
	},
	'liveStreams.signalComplete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Signal a live stream is finished.',
	},
	'liveStreams.update': {
		riskLevel: 'destructive',
		description: 'Update a live stream.',
	},
	'liveStreams.updateEmbeddedSubtitles': {
		riskLevel: 'destructive',
		description: "Update a live stream's embedded subtitles.",
	},
	'liveStreams.updateGeneratedSubtitles': {
		riskLevel: 'destructive',
		description: "Update a live stream's generated subtitles.",
	},
	'liveStreams.updateNewAssetSettingsStaticRenditions': {
		riskLevel: 'destructive',
		description: 'Update live stream static renditions for new assets.',
	},
	'metrics.getTimeseriesData': {
		riskLevel: 'read',
		description: 'Get metric timeseries data.',
	},
	'metrics.listAllMetricValues': {
		riskLevel: 'read',
		description: 'List all metric values.',
	},
	'metrics.listBreakdownValues': {
		riskLevel: 'read',
		description: 'List breakdown values.',
	},
	'metrics.listInsights': {
		riskLevel: 'read',
		description: 'Returns a list of insights for a metric.',
	},
	'metrics.listOverallValues': {
		riskLevel: 'read',
		description:
			'Returns the overall value for a specific metric, as well as the total view count and watch time.',
	},
	'moderate.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'moderate' job.",
	},
	'moderate.getJob': {
		riskLevel: 'read',
		description: "Get a 'moderate' job.",
	},
	'monitoring.getBreakdown': {
		riskLevel: 'read',
		description: 'Get Monitoring Breakdown.',
	},
	'monitoring.listBreakdownTimeseries': {
		riskLevel: 'read',
		description: 'Get Monitoring Breakdown Timeseries.',
	},
	'monitoring.listDimensions': {
		riskLevel: 'read',
		description: 'List Monitoring Dimensions.',
	},
	'monitoring.listHistogramTimeseries': {
		riskLevel: 'read',
		description: 'Get Monitoring Histogram Timeseries.',
	},
	'monitoring.listMetrics': {
		riskLevel: 'read',
		description: 'List Monitoring Metrics.',
	},
	'monitoring.listTimeseries': {
		riskLevel: 'read',
		description: 'Get Monitoring Timeseries.',
	},
	'playbackIds.resolve': {
		riskLevel: 'read',
		description: 'Retrieve an asset or live stream ID.',
	},
	'playbackRestrictions.create': {
		riskLevel: 'write',
		description: 'Create a Playback Restriction.',
	},
	'playbackRestrictions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Playback Restriction.',
	},
	'playbackRestrictions.get': {
		riskLevel: 'read',
		description: 'Retrieve a Playback Restriction.',
	},
	'playbackRestrictions.list': {
		riskLevel: 'read',
		description: 'List Playback Restrictions.',
	},
	'playbackRestrictions.updateReferrerDomainRestriction': {
		riskLevel: 'write',
		description: 'Update the Referrer Playback Restriction.',
	},
	'playbackRestrictions.updateUserAgentRestriction': {
		riskLevel: 'write',
		description: 'Update the User Agent Restriction.',
	},
	'signingKeys.create': {
		riskLevel: 'destructive',
		description: 'Create a signing key.',
	},
	'signingKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a signing key.',
	},
	'signingKeys.get': {
		riskLevel: 'read',
		description: 'Retrieve a signing key.',
	},
	'signingKeys.list': {
		riskLevel: 'read',
		description: 'Returns a list of signing keys.',
	},
	'subviewMetrics.listSubviewBreakdownTimeseries': {
		riskLevel: 'read',
		description: 'Get Subview Breakdown Timeseries.',
	},
	'subviewMetrics.listSubviewBreakdownValues': {
		riskLevel: 'read',
		description: 'List Subview Breakdown Values.',
	},
	'subviewMetrics.listSubviewComparisonValues': {
		riskLevel: 'read',
		description: 'List Subview Comparison Values.',
	},
	'subviewMetrics.listSubviewDimensionValues': {
		riskLevel: 'read',
		description: 'List Subview Dimension Values.',
	},
	'subviewMetrics.listSubviewDimensions': {
		riskLevel: 'read',
		description: 'List Subview Dimensions.',
	},
	'subviewMetrics.listSubviewOverallValues': {
		riskLevel: 'read',
		description: 'Get Subview Overall Values.',
	},
	'summarize.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'summarize' job.",
	},
	'summarize.getJob': {
		riskLevel: 'read',
		description: "Get a 'summarize' job.",
	},
	'transcriptionVocabularies.create': {
		riskLevel: 'write',
		description: 'Create a Transcription Vocabulary.',
	},
	'transcriptionVocabularies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Transcription Vocabulary.',
	},
	'transcriptionVocabularies.get': {
		riskLevel: 'read',
		description: 'Retrieve a Transcription Vocabulary.',
	},
	'transcriptionVocabularies.list': {
		riskLevel: 'read',
		description: 'List Transcription Vocabularies.',
	},
	'transcriptionVocabularies.update': {
		riskLevel: 'write',
		description: 'Update a Transcription Vocabulary.',
	},
	'translateAudio.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'translate-audio' job.",
	},
	'translateAudio.getJob': {
		riskLevel: 'read',
		description: "Get a 'translate-audio' job.",
	},
	'translateCaptions.createJob': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Create a 'translate-captions' job.",
	},
	'translateCaptions.getJob': {
		riskLevel: 'read',
		description: "Get a 'translate-captions' job.",
	},
	'usageExports.list': {
		riskLevel: 'read',
		description: 'List usage export CSVs.',
	},
	'utilities.getWhoami': {
		riskLevel: 'read',
		description: 'Retrieve information about your current access token.',
	},
	'videoViews.get': {
		riskLevel: 'read',
		description: 'Returns the details of a video view.',
	},
	'videoViews.list': {
		riskLevel: 'read',
		description:
			'Returns a list of video views which match the filters and have a `view_end` within the specified timeframe.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Creates a new webhook for the current environment.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing webhook.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of a webhook that has previously been created.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Returns a list of webhooks configured for the current environment, sorted by creation time with the most recently created first.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			'Updates the address and/or enabled status of an existing webhook.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof muxEndpointsNested>;
