// Generated with endpoints/operation-types.ts from Fullstory's OpenAPI spec:
// one entry per operation in fullstory-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fullstorySchemaEntry } from './openapi-schema';
import { createFullstoryOperation as op } from './operations';

export const fullstoryEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	annotations: {
		create: op('annotations.create'),
	},
	datasets: {
		list: op('datasets.list'),
	},
	elementBlockRules: {
		create: op('elementBlockRules.create'),
		delete: op('elementBlockRules.delete'),
		get: op('elementBlockRules.get'),
		list: op('elementBlockRules.list'),
		update: op('elementBlockRules.update'),
	},
	events: {
		create: op('events.create'),
		createBatchEventsImportJob: op('events.createBatchEventsImportJob'),
		getBatchEventsImportErrors: op('events.getBatchEventsImportErrors'),
		getBatchEventsImportStatus: op('events.getBatchEventsImportStatus'),
		getBatchEventsImports: op('events.getBatchEventsImports'),
	},
	exports: {
		getUserEvents: op('exports.getUserEvents'),
		getUserPages: op('exports.getUserPages'),
	},
	extractionRules: {
		archive: op('extractionRules.archive'),
		create: op('extractionRules.create'),
		get: op('extractionRules.get'),
		list: op('extractionRules.list'),
		unarchive: op('extractionRules.unarchive'),
		update: op('extractionRules.update'),
	},
	operations: {
		cancel: op('operations.cancel'),
		getOperationStatus: op('operations.getOperationStatus'),
		list: op('operations.list'),
	},
	organization: {
		getQuotas: op('organization.getQuotas'),
	},
	search: {
		getSearchExportResults: op('search.getSearchExportResults'),
	},
	segments: {
		createSegmentExport: op('segments.createSegmentExport'),
		get: op('segments.get'),
		list: op('segments.list'),
	},
	sessions: {
		createProfile: op('sessions.createProfile'),
		delete: op('sessions.delete'),
		generateContext: op('sessions.generateContext'),
		generateSummary: op('sessions.generateSummary'),
		generateSummaryWithOverrides: op('sessions.generateSummaryWithOverrides'),
		get: op('sessions.get'),
		list: op('sessions.list'),
		listEvents: op('sessions.listEvents'),
		listProfiles: op('sessions.listProfiles'),
		update: op('sessions.update'),
	},
	settings: {
		getDomain: op('settings.getDomain'),
		getDomainSettingsHistory: op('settings.getDomainSettingsHistory'),
		getGeo: op('settings.getGeo'),
		getGeoSettingsHistory: op('settings.getGeoSettingsHistory'),
		getPrivacy: op('settings.getPrivacy'),
		getRecordingBlockRules: op('settings.getRecordingBlockRules'),
		getRecordingBlockRulesHistory: op('settings.getRecordingBlockRulesHistory'),
		getRecordingFeatures: op('settings.getRecordingFeatures'),
		getRecordingFeaturesHistory: op('settings.getRecordingFeaturesHistory'),
		getTargeting: op('settings.getTargeting'),
		getTargetingSettingsHistory: op('settings.getTargetingSettingsHistory'),
		updateElementBlockRules: op('settings.updateElementBlockRules'),
	},
	users: {
		createBatchUserImportJob: op('users.createBatchUserImportJob'),
		createUserStream: op('users.createUserStream'),
		delete: op('users.delete'),
		get: op('users.get'),
		getBatchUserImportErrors: op('users.getBatchUserImportErrors'),
		getBatchUserImportStatus: op('users.getBatchUserImportStatus'),
		getBatchUserImports: op('users.getBatchUserImports'),
		getCreateUserStreamStatus: op('users.getCreateUserStreamStatus'),
		list: op('users.list'),
		update: op('users.update'),
		upsert: op('users.upsert'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getSampleData: op('webhooks.getSampleData'),
		list: op('webhooks.list'),
		listEventSubcategories: op('webhooks.listEventSubcategories'),
		listEventTypes: op('webhooks.listEventTypes'),
		update: op('webhooks.update'),
	},
} as const;

export const fullstoryEndpointSchemas = {
	'account.get': fullstorySchemaEntry('account.get'),
	'annotations.create': fullstorySchemaEntry('annotations.create'),
	'datasets.list': fullstorySchemaEntry('datasets.list'),
	'elementBlockRules.create': fullstorySchemaEntry('elementBlockRules.create'),
	'elementBlockRules.delete': fullstorySchemaEntry('elementBlockRules.delete'),
	'elementBlockRules.get': fullstorySchemaEntry('elementBlockRules.get'),
	'elementBlockRules.list': fullstorySchemaEntry('elementBlockRules.list'),
	'elementBlockRules.update': fullstorySchemaEntry('elementBlockRules.update'),
	'events.create': fullstorySchemaEntry('events.create'),
	'events.createBatchEventsImportJob': fullstorySchemaEntry(
		'events.createBatchEventsImportJob',
	),
	'events.getBatchEventsImportErrors': fullstorySchemaEntry(
		'events.getBatchEventsImportErrors',
	),
	'events.getBatchEventsImportStatus': fullstorySchemaEntry(
		'events.getBatchEventsImportStatus',
	),
	'events.getBatchEventsImports': fullstorySchemaEntry(
		'events.getBatchEventsImports',
	),
	'exports.getUserEvents': fullstorySchemaEntry('exports.getUserEvents'),
	'exports.getUserPages': fullstorySchemaEntry('exports.getUserPages'),
	'extractionRules.archive': fullstorySchemaEntry('extractionRules.archive'),
	'extractionRules.create': fullstorySchemaEntry('extractionRules.create'),
	'extractionRules.get': fullstorySchemaEntry('extractionRules.get'),
	'extractionRules.list': fullstorySchemaEntry('extractionRules.list'),
	'extractionRules.unarchive': fullstorySchemaEntry(
		'extractionRules.unarchive',
	),
	'extractionRules.update': fullstorySchemaEntry('extractionRules.update'),
	'operations.cancel': fullstorySchemaEntry('operations.cancel'),
	'operations.getOperationStatus': fullstorySchemaEntry(
		'operations.getOperationStatus',
	),
	'operations.list': fullstorySchemaEntry('operations.list'),
	'organization.getQuotas': fullstorySchemaEntry('organization.getQuotas'),
	'search.getSearchExportResults': fullstorySchemaEntry(
		'search.getSearchExportResults',
	),
	'segments.createSegmentExport': fullstorySchemaEntry(
		'segments.createSegmentExport',
	),
	'segments.get': fullstorySchemaEntry('segments.get'),
	'segments.list': fullstorySchemaEntry('segments.list'),
	'sessions.createProfile': fullstorySchemaEntry('sessions.createProfile'),
	'sessions.delete': fullstorySchemaEntry('sessions.delete'),
	'sessions.generateContext': fullstorySchemaEntry('sessions.generateContext'),
	'sessions.generateSummary': fullstorySchemaEntry('sessions.generateSummary'),
	'sessions.generateSummaryWithOverrides': fullstorySchemaEntry(
		'sessions.generateSummaryWithOverrides',
	),
	'sessions.get': fullstorySchemaEntry('sessions.get'),
	'sessions.list': fullstorySchemaEntry('sessions.list'),
	'sessions.listEvents': fullstorySchemaEntry('sessions.listEvents'),
	'sessions.listProfiles': fullstorySchemaEntry('sessions.listProfiles'),
	'sessions.update': fullstorySchemaEntry('sessions.update'),
	'settings.getDomain': fullstorySchemaEntry('settings.getDomain'),
	'settings.getDomainSettingsHistory': fullstorySchemaEntry(
		'settings.getDomainSettingsHistory',
	),
	'settings.getGeo': fullstorySchemaEntry('settings.getGeo'),
	'settings.getGeoSettingsHistory': fullstorySchemaEntry(
		'settings.getGeoSettingsHistory',
	),
	'settings.getPrivacy': fullstorySchemaEntry('settings.getPrivacy'),
	'settings.getRecordingBlockRules': fullstorySchemaEntry(
		'settings.getRecordingBlockRules',
	),
	'settings.getRecordingBlockRulesHistory': fullstorySchemaEntry(
		'settings.getRecordingBlockRulesHistory',
	),
	'settings.getRecordingFeatures': fullstorySchemaEntry(
		'settings.getRecordingFeatures',
	),
	'settings.getRecordingFeaturesHistory': fullstorySchemaEntry(
		'settings.getRecordingFeaturesHistory',
	),
	'settings.getTargeting': fullstorySchemaEntry('settings.getTargeting'),
	'settings.getTargetingSettingsHistory': fullstorySchemaEntry(
		'settings.getTargetingSettingsHistory',
	),
	'settings.updateElementBlockRules': fullstorySchemaEntry(
		'settings.updateElementBlockRules',
	),
	'users.createBatchUserImportJob': fullstorySchemaEntry(
		'users.createBatchUserImportJob',
	),
	'users.createUserStream': fullstorySchemaEntry('users.createUserStream'),
	'users.delete': fullstorySchemaEntry('users.delete'),
	'users.get': fullstorySchemaEntry('users.get'),
	'users.getBatchUserImportErrors': fullstorySchemaEntry(
		'users.getBatchUserImportErrors',
	),
	'users.getBatchUserImportStatus': fullstorySchemaEntry(
		'users.getBatchUserImportStatus',
	),
	'users.getBatchUserImports': fullstorySchemaEntry(
		'users.getBatchUserImports',
	),
	'users.getCreateUserStreamStatus': fullstorySchemaEntry(
		'users.getCreateUserStreamStatus',
	),
	'users.list': fullstorySchemaEntry('users.list'),
	'users.update': fullstorySchemaEntry('users.update'),
	'users.upsert': fullstorySchemaEntry('users.upsert'),
	'webhooks.create': fullstorySchemaEntry('webhooks.create'),
	'webhooks.delete': fullstorySchemaEntry('webhooks.delete'),
	'webhooks.get': fullstorySchemaEntry('webhooks.get'),
	'webhooks.getSampleData': fullstorySchemaEntry('webhooks.getSampleData'),
	'webhooks.list': fullstorySchemaEntry('webhooks.list'),
	'webhooks.listEventSubcategories': fullstorySchemaEntry(
		'webhooks.listEventSubcategories',
	),
	'webhooks.listEventTypes': fullstorySchemaEntry('webhooks.listEventTypes'),
	'webhooks.update': fullstorySchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof fullstoryEndpointsNested>;

export const fullstoryEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Read the account associated with the API key.',
	},
	'annotations.create': {
		riskLevel: 'write',
		description: 'Create Annotation (POST /v2/annotations).',
	},
	'datasets.list': {
		riskLevel: 'read',
		description: 'List Datasets (GET /v2beta/datasets).',
	},
	'elementBlockRules.create': {
		riskLevel: 'write',
		description: 'Create Element Block Rule.',
	},
	'elementBlockRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Element Block Rule.',
	},
	'elementBlockRules.get': {
		riskLevel: 'read',
		description: 'Get Element Block Rule.',
	},
	'elementBlockRules.list': {
		riskLevel: 'read',
		description: 'List Element Block Rules.',
	},
	'elementBlockRules.update': {
		riskLevel: 'write',
		description: 'Update Element Block Rule.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description: 'Create Event (POST /v2/events).',
	},
	'events.createBatchEventsImportJob': {
		riskLevel: 'destructive',
		description: 'Create Events Batch Import.',
	},
	'events.getBatchEventsImportErrors': {
		riskLevel: 'destructive',
		description: 'Get Batch Import Errors.',
	},
	'events.getBatchEventsImportStatus': {
		riskLevel: 'destructive',
		description: 'Get Batch Import Job Details.',
	},
	'events.getBatchEventsImports': {
		riskLevel: 'destructive',
		description: 'Get Batch Imported Events.',
	},
	'exports.getUserEvents': {
		riskLevel: 'read',
		description: 'Get User Events (GET /api/v1/export/userEvents).',
	},
	'exports.getUserPages': {
		riskLevel: 'read',
		description: 'Get User Pages (GET /api/v1/export/userPages).',
	},
	'extractionRules.archive': {
		riskLevel: 'destructive',
		description: 'Archive Extraction Rule.',
	},
	'extractionRules.create': {
		riskLevel: 'write',
		description: 'Create Extraction Rule.',
	},
	'extractionRules.get': {
		riskLevel: 'read',
		description: 'Get Extraction Rule (GET /v2beta/extraction/rules/{id}).',
	},
	'extractionRules.list': {
		riskLevel: 'read',
		description: 'List Extraction Rules.',
	},
	'extractionRules.unarchive': {
		riskLevel: 'destructive',
		description: 'Unarchive Extraction Rule.',
	},
	'extractionRules.update': {
		riskLevel: 'write',
		description: 'Update Extraction Rule.',
	},
	'operations.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel Operation (POST /operations/v1/{id}/cancel).',
	},
	'operations.getOperationStatus': {
		riskLevel: 'read',
		description: 'Get Operation (GET /operations/v1/{id}).',
	},
	'operations.list': {
		riskLevel: 'read',
		description: 'List Operation (GET /operations/v1).',
	},
	'organization.getQuotas': {
		riskLevel: 'read',
		description: 'Get Quota (GET /v2/organization/quotas).',
	},
	'search.getSearchExportResults': {
		riskLevel: 'read',
		description: 'Get Export Results (GET /search/v1/exports/{id}/results).',
	},
	'segments.createSegmentExport': {
		riskLevel: 'write',
		description: 'Create Export (POST /segments/v1/exports).',
	},
	'segments.get': {
		riskLevel: 'read',
		description: 'Get Segment (GET /segments/v1/{id}).',
	},
	'segments.list': {
		riskLevel: 'read',
		description: 'List Segments (GET /segments/v1).',
	},
	'sessions.createProfile': {
		riskLevel: 'write',
		description: 'Create Profile (POST /v2/visit_profile).',
	},
	'sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Profile (DELETE /v2/visit_profile/{id}).',
	},
	'sessions.generateContext': {
		riskLevel: 'destructive',
		description: 'Generate Context (POST /v2/sessions/{session_id}/context).',
	},
	'sessions.generateSummary': {
		riskLevel: 'destructive',
		description: 'Generate Summary (GET /v2/sessions/{session_id}/summary).',
	},
	'sessions.generateSummaryWithOverrides': {
		riskLevel: 'destructive',
		description: 'Generate Summary With Overrides.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description: 'Get Profile (GET /v2/visit_profile/{id}).',
	},
	'sessions.list': {
		riskLevel: 'read',
		description: 'List Sessions (GET /v2/sessions).',
	},
	'sessions.listEvents': {
		riskLevel: 'read',
		description: 'Get Session Events (GET /v2/sessions/{session_id}/events).',
	},
	'sessions.listProfiles': {
		riskLevel: 'read',
		description: 'List Profiles (GET /v2/visit_profile).',
	},
	'sessions.update': {
		riskLevel: 'write',
		description: 'Update Profile (POST /v2/visit_profile/{id}).',
	},
	'settings.getDomain': {
		riskLevel: 'read',
		description: 'Get Domain Settings (GET /settings/recording/v1/domain).',
	},
	'settings.getDomainSettingsHistory': {
		riskLevel: 'read',
		description: 'Get Domain Settings History.',
	},
	'settings.getGeo': {
		riskLevel: 'read',
		description: 'Get Geo Settings (GET /settings/recording/v1/geo).',
	},
	'settings.getGeoSettingsHistory': {
		riskLevel: 'read',
		description: 'Get Geo Settings History.',
	},
	'settings.getPrivacy': {
		riskLevel: 'read',
		description: 'Get Privacy Settings.',
	},
	'settings.getRecordingBlockRules': {
		riskLevel: 'read',
		description: 'Get Block Rules (GET /settings/recording/v1/blocking).',
	},
	'settings.getRecordingBlockRulesHistory': {
		riskLevel: 'read',
		description: 'Get Block Rules History.',
	},
	'settings.getRecordingFeatures': {
		riskLevel: 'read',
		description: 'Get Recording Features.',
	},
	'settings.getRecordingFeaturesHistory': {
		riskLevel: 'read',
		description: 'Get Recording Features History.',
	},
	'settings.getTargeting': {
		riskLevel: 'read',
		description: 'Get Target Rules (GET /settings/recording/v1/targeting).',
	},
	'settings.getTargetingSettingsHistory': {
		riskLevel: 'read',
		description: 'Get Target Rules History.',
	},
	'settings.updateElementBlockRules': {
		riskLevel: 'write',
		description: 'Update Element Block Rules (Deprecated).',
	},
	'users.createBatchUserImportJob': {
		riskLevel: 'destructive',
		description: 'Create Batch Import (POST /v2/users/batch).',
	},
	'users.createUserStream': {
		riskLevel: 'write',
		description: 'Create Stream Import.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User (DELETE /v2/users/{id}).',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get User (GET /v2/users/{id}).',
	},
	'users.getBatchUserImportErrors': {
		riskLevel: 'destructive',
		description: 'Get Batch Import Errors.',
	},
	'users.getBatchUserImportStatus': {
		riskLevel: 'destructive',
		description: 'Get Batch Import Job Details.',
	},
	'users.getBatchUserImports': {
		riskLevel: 'destructive',
		description: 'Get Batch Imported Users.',
	},
	'users.getCreateUserStreamStatus': {
		riskLevel: 'read',
		description: 'Get Stream Import Request Details.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Users (GET /v2/users).',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update User (POST /v2/users/{id}).',
	},
	'users.upsert': {
		riskLevel: 'write',
		description: 'Create User (POST /v2/users).',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Create Endpoint (POST /webhooks/v1/endpoints).',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Endpoint (DELETE /webhooks/v1/endpoints/{id}).',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get Endpoint (GET /webhooks/v1/endpoints/{id}).',
	},
	'webhooks.getSampleData': {
		riskLevel: 'read',
		description:
			'Get Sample Data (GET /webhooks/v1/event-types/{event_name}/sample).',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List Endpoints (GET /webhooks/v1/endpoints).',
	},
	'webhooks.listEventSubcategories': {
		riskLevel: 'read',
		description: 'List Event Subcategories.',
	},
	'webhooks.listEventTypes': {
		riskLevel: 'read',
		description: 'List Event Types (GET /webhooks/v1/event-types).',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description: 'Update Endpoint (POST /webhooks/v1/endpoints/{id}).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof fullstoryEndpointsNested
>;
