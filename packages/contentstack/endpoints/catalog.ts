// CMA route definitions use the vendor's OpenAPI and endpoint reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { checkDeletion, define } from './define';
import {
	acknowledgement,
	assetInfo,
	collection,
	contentTypeInput,
	entryInput,
	entryPublishTarget,
	environmentInput,
	environmentName,
	environmentUpdate,
	fieldInput,
	folderInput,
	folderUpdate,
	item,
	locale,
	localeInput,
	localeList,
	localeUpdate,
	publishTarget,
	queryFilter,
	resource,
	segment,
	text,
	upload,
} from './shapes';

const operations = {
	'entries.list': define(
		'GET',
		'/v3/content_types/{content_type_uid}/entries',
		{
			content_type_uid: segment,
			apply_draft: z.boolean().optional(),
			locale: locale.optional(),
			include_workflow: z.boolean().optional(),
			include_publish_details: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			query: queryFilter.optional(),
			environment: environmentName.optional(),
			include_metadata: z.boolean().optional(),
		},
		collection('entries'),
		{
			query: [
				'apply_draft',
				'locale',
				'include_workflow',
				'include_publish_details',
				'include_branch',
				'skip',
				'limit',
				'query',
				'environment',
				'include_metadata',
			],
		},
	),
	'entries.get': define(
		'GET',
		'/v3/content_types/{content_type_uid}/entries/{entry_uid}',
		{
			content_type_uid: segment,
			entry_uid: segment,
			'include_embedded_items[]': z.array(z.string().min(1)).min(1).optional(),
			embedded_items_depth: z.int().positive().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			version: z.int().positive().optional(),
			locale: locale.optional(),
			include_workflow: z.boolean().optional(),
			include_publish_details: z.boolean().optional(),
			include_metadata: z.boolean().optional(),
		},
		resource('entry'),
		{
			query: [
				'include_embedded_items[]',
				'embedded_items_depth',
				'include_branch',
				'version',
				'locale',
				'include_workflow',
				'include_publish_details',
				'include_metadata',
			],
		},
	),
	'entries.create': define(
		'POST',
		'/v3/content_types/{content_type_uid}/entries',
		{
			content_type_uid: segment,
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			locale: locale,
			copy_to_master: z.boolean().optional(),
			entry: entryInput,
		},
		resource('entry'),
		{ query: ['include_branch', 'locale', 'copy_to_master'], body: ['entry'] },
	),
	'entries.update': define(
		'PUT',
		'/v3/content_types/{content_type_uid}/entries/{entry_uid}',
		{
			content_type_uid: segment,
			entry_uid: segment,
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			locale: locale.optional(),
			entry: entryInput,
		},
		resource('entry'),
		{ query: ['include_branch', 'locale'], body: ['entry'] },
	),
	'entries.delete': define(
		'DELETE',
		'/v3/content_types/{content_type_uid}/entries/{entry_uid}',
		{
			content_type_uid: segment,
			entry_uid: segment,
			locale: locale.optional(),
			delete_all_localized: z.boolean().optional(),
			branch: segment.optional(),
			entry: z.strictObject({ locales: localeList }).optional(),
		},
		acknowledgement,
		{
			query: ['locale', 'delete_all_localized'],
			body: ['entry'],
			check: checkDeletion,
		},
	),
	'entries.listVersions': define(
		'GET',
		'/v3/content_types/{content_type_uid}/entries/{entry_uid}/versions',
		{
			content_type_uid: segment,
			entry_uid: segment,
			named: z.boolean().optional(),
			include_count: z.boolean().optional(),
			locale: locale.optional(),
			include_updated_at: z.boolean().optional(),
			include_updated_by: z.boolean().optional(),
			branch: segment.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		collection('versions'),
		{
			query: [
				'named',
				'include_count',
				'locale',
				'include_updated_at',
				'include_updated_by',
				'skip',
				'limit',
			],
		},
	),
	'entries.listReferences': define(
		'GET',
		'/v3/content_types/{content_type_uid}/entries/{entry_uid}/references',
		{
			content_type_uid: segment,
			entry_uid: segment,
			include_count: z.boolean().optional(),
			locale: locale.optional(),
			deleted: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			include_publish_details: z.boolean().optional(),
			branch: segment.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		collection('references'),
		{
			query: [
				'include_count',
				'locale',
				'deleted',
				'include_branch',
				'include_publish_details',
				'skip',
				'limit',
			],
		},
	),
	'entries.listLocales': define(
		'GET',
		'/v3/content_types/{content_type_uid}/entries/{entry_uid}/locales',
		{
			content_type_uid: segment,
			entry_uid: segment,
			branch: segment.optional(),
		},
		z.looseObject({ locales: z.array(z.union([z.string(), item])).nullish() }),
		{ query: [] },
	),
	'entries.publish': define(
		'POST',
		'/v3/content_types/{content_type_uid}/entries/{entry_uid}/publish',
		{
			content_type_uid: segment,
			entry_uid: segment,
			branch: segment.optional(),
			publish_all_localized: z.boolean().optional(),
			entry: entryPublishTarget,
			locale: locale.optional(),
			version: z.int().positive().optional(),
			scheduled_at: z.iso.datetime({ offset: true }).optional(),
		},
		acknowledgement,
		{
			query: ['publish_all_localized'],
			body: ['entry', 'locale', 'version', 'scheduled_at'],
			headers: { api_version: '3.2' },
		},
	),
	'entries.unpublish': define(
		'POST',
		'/v3/content_types/{content_type_uid}/entries/{entry_uid}/unpublish',
		{
			content_type_uid: segment,
			entry_uid: segment,
			branch: segment.optional(),
			publish_all_localized: z.boolean().optional(),
			entry: entryPublishTarget,
			locale: locale.optional(),
			version: z.int().positive().optional(),
			scheduled_at: z.iso.datetime({ offset: true }).optional(),
		},
		acknowledgement,
		{
			query: ['publish_all_localized'],
			body: ['entry', 'locale', 'version', 'scheduled_at'],
			headers: { api_version: '3.2' },
		},
	),
	'assets.list': define(
		'GET',
		'/v3/assets',
		{
			folder: text.optional(),
			include_folders: z.boolean().optional(),
			environment: text.optional(),
			version: z.int().positive().optional(),
			include_publish_details: z.boolean().optional(),
			include_count: z.boolean().optional(),
			relative_urls: z.boolean().optional(),
			asc: text.optional(),
			desc: text.optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			query: queryFilter.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		collection('assets'),
		{
			query: [
				'folder',
				'include_folders',
				'environment',
				'version',
				'include_publish_details',
				'include_count',
				'relative_urls',
				'asc',
				'desc',
				'include_branch',
				'query',
				'skip',
				'limit',
			],
		},
	),
	'assets.get': define(
		'GET',
		'/v3/assets/{asset_uid}',
		{
			asset_uid: segment,
			include_path: z.boolean().optional(),
			version: z.int().positive().optional(),
			environment: text.optional(),
			include_publish_details: z.boolean().optional(),
			relative_urls: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
		},
		resource('asset'),
		{
			query: [
				'include_path',
				'version',
				'environment',
				'include_publish_details',
				'relative_urls',
				'include_branch',
			],
		},
	),
	'assets.upload': define(
		'POST',
		'/v3/assets',
		{
			relative_urls: z.boolean().optional(),
			include_dimension: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			asset: upload,
		},
		resource('asset'),
		{
			query: ['relative_urls', 'include_dimension', 'include_branch'],
			body: ['asset'],
			multipart: true,
		},
	),
	'assets.replace': define(
		'PUT',
		'/v3/assets/{asset_uid}',
		{
			asset_uid: segment,
			environment: text.optional(),
			relative_urls: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			asset: upload,
		},
		resource('asset'),
		{
			query: ['environment', 'relative_urls', 'include_branch'],
			body: ['asset'],
			multipart: true,
		},
	),
	'assets.update': define(
		'PUT',
		'/v3/assets/{asset_uid}',
		{
			asset_uid: segment,
			environment: text.optional(),
			relative_urls: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			asset: assetInfo,
			version: z.int().positive().optional(),
		},
		resource('asset'),
		{
			query: ['environment', 'relative_urls', 'include_branch'],
			body: ['asset', 'version'],
		},
	),
	'assets.delete': define(
		'DELETE',
		'/v3/assets/{asset_uid}',
		{ asset_uid: segment, branch: segment.optional() },
		acknowledgement,
		{ query: [] },
	),
	'assets.listVersions': define(
		'GET',
		'/v3/assets/{asset_uid}/versions',
		{
			asset_uid: segment,
			named: z.boolean().optional(),
			include_count: z.boolean().optional(),
			include_updated_at: z.boolean().optional(),
			include_updated_by: z.boolean().optional(),
			branch: segment.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		collection('versions'),
		{
			query: [
				'named',
				'include_count',
				'include_updated_at',
				'include_updated_by',
				'skip',
				'limit',
			],
		},
	),
	'assets.listReferences': define(
		'GET',
		'/v3/assets/{asset_uid}/references',
		{
			asset_uid: segment,
			include_count: z.boolean().optional(),
			deleted: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			include_publish_details: z.boolean().optional(),
			branch: segment.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		collection('references'),
		{
			query: [
				'include_count',
				'deleted',
				'include_branch',
				'include_publish_details',
				'skip',
				'limit',
			],
		},
	),
	'assets.publish': define(
		'POST',
		'/v3/assets/{asset_uid}/publish',
		{
			asset_uid: segment,
			branch: segment.optional(),
			asset: publishTarget,
			version: z.int().positive().optional(),
			scheduled_at: z.iso.datetime({ offset: true }).optional(),
		},
		acknowledgement,
		{
			query: [],
			body: ['asset', 'version', 'scheduled_at'],
			headers: { api_version: '3.2' },
		},
	),
	'assets.unpublish': define(
		'POST',
		'/v3/assets/{asset_uid}/unpublish',
		{
			asset_uid: segment,
			branch: segment.optional(),
			asset: publishTarget,
			version: z.int().positive().optional(),
			scheduled_at: z.iso.datetime({ offset: true }).optional(),
		},
		acknowledgement,
		{
			query: [],
			body: ['asset', 'version', 'scheduled_at'],
			headers: { api_version: '3.2' },
		},
	),
	'folders.get': define(
		'GET',
		'/v3/assets/folders/{folder_uid}',
		{
			folder_uid: segment,
			include_path: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
		},
		resource('asset'),
		{ query: ['include_path', 'include_branch'] },
	),
	'folders.create': define(
		'POST',
		'/v3/assets/folders',
		{
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			asset: folderInput,
		},
		resource('asset'),
		{ query: ['include_branch'], body: ['asset'] },
	),
	'folders.update': define(
		'PUT',
		'/v3/assets/folders/{folder_uid}',
		{
			folder_uid: segment,
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			asset: folderUpdate,
		},
		resource('asset'),
		{ query: ['include_branch'], body: ['asset'] },
	),
	'folders.delete': define(
		'DELETE',
		'/v3/assets/folders/{folder_uid}',
		{ folder_uid: segment, branch: segment.optional() },
		acknowledgement,
		{ query: [] },
	),
	'contentTypes.list': define(
		'GET',
		'/v3/content_types',
		{
			include_count: z.boolean().optional(),
			include_global_field_schema: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		collection('content_types'),
		{
			query: [
				'include_count',
				'include_global_field_schema',
				'include_branch',
				'skip',
				'limit',
			],
		},
	),
	'contentTypes.get': define(
		'GET',
		'/v3/content_types/{content_type_uid}',
		{
			content_type_uid: segment,
			version: z.int().positive().optional(),
			include_global_field_schema: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
		},
		resource('content_type'),
		{ query: ['version', 'include_global_field_schema', 'include_branch'] },
	),
	'contentTypes.create': define(
		'POST',
		'/v3/content_types',
		{
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			content_type: contentTypeInput,
		},
		resource('content_type'),
		{ query: ['include_branch'], body: ['content_type'] },
	),
	'contentTypes.update': define(
		'PUT',
		'/v3/content_types/{content_type_uid}',
		{
			content_type_uid: segment,
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			content_type: contentTypeInput,
		},
		resource('content_type'),
		{ query: ['include_branch'], body: ['content_type'] },
	),
	'contentTypes.delete': define(
		'DELETE',
		'/v3/content_types/{content_type_uid}',
		{
			content_type_uid: segment,
			force: text.optional(),
			branch: segment.optional(),
		},
		acknowledgement,
		{ query: ['force'] },
	),
	'globalFields.list': define(
		'GET',
		'/v3/global_fields',
		{
			include_global_field_schema: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			include_content_types: z.boolean().optional(),
			include_global_fields: z.boolean().optional(),
			include_count: z.boolean().optional(),
			deleted: z.boolean().optional(),
			branch: segment.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
		},
		collection('global_fields'),
		{
			query: [
				'include_global_field_schema',
				'include_branch',
				'include_content_types',
				'include_global_fields',
				'include_count',
				'deleted',
				'skip',
				'limit',
			],
		},
	),
	'globalFields.get': define(
		'GET',
		'/v3/global_fields/{global_field_uid}',
		{
			global_field_uid: segment,
			version: z.int().positive().optional(),
			include_global_field_schema: z.boolean().optional(),
			include_global_fields: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			include_content_types: z.boolean().optional(),
			deleted: z.boolean().optional(),
			branch: segment.optional(),
		},
		resource('global_field'),
		{
			query: [
				'version',
				'include_global_field_schema',
				'include_global_fields',
				'include_branch',
				'include_content_types',
				'deleted',
			],
		},
	),
	'globalFields.create': define(
		'POST',
		'/v3/global_fields',
		{ branch: segment.optional(), global_field: fieldInput },
		resource('global_field'),
		{ query: [], body: ['global_field'] },
	),
	'globalFields.update': define(
		'PUT',
		'/v3/global_fields/{global_field_uid}',
		{
			global_field_uid: segment,
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			global_field: fieldInput,
		},
		resource('global_field'),
		{ query: ['include_branch'], body: ['global_field'] },
	),
	'globalFields.delete': define(
		'DELETE',
		'/v3/global_fields/{global_field_uid}',
		{
			global_field_uid: segment,
			force: text.optional(),
			branch: segment.optional(),
		},
		acknowledgement,
		{ query: ['force'] },
	),
	'locales.list': define(
		'GET',
		'/v3/locales',
		{
			include_count: z.boolean().optional(),
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			query: queryFilter.optional(),
		},
		collection('locales'),
		{ query: ['include_count', 'include_branch', 'skip', 'limit', 'query'] },
	),
	'locales.get': define(
		'GET',
		'/v3/locales/{code}',
		{
			code: segment,
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
		},
		resource('locale'),
		{ query: ['include_branch'] },
	),
	'locales.create': define(
		'POST',
		'/v3/locales',
		{
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			include_language: z.boolean().optional(),
			locale: localeInput,
		},
		resource('locale'),
		{ query: ['include_branch', 'include_language'], body: ['locale'] },
	),
	'locales.update': define(
		'PUT',
		'/v3/locales/{code}',
		{
			code: segment,
			include_branch: z.boolean().optional(),
			branch: segment.optional(),
			locale: localeUpdate,
		},
		resource('locale'),
		{ query: ['include_branch'], body: ['locale'] },
	),
	'locales.delete': define(
		'DELETE',
		'/v3/locales/{code}',
		{ code: segment, branch: segment.optional() },
		acknowledgement,
		{ query: [] },
	),
	'environments.list': define(
		'GET',
		'/v3/environments',
		{
			include_count: z.boolean().optional(),
			asc: text.optional(),
			desc: text.optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			query: queryFilter.optional(),
		},
		collection('environments'),
		{ query: ['include_count', 'asc', 'desc', 'skip', 'limit', 'query'] },
	),
	'environments.get': define(
		'GET',
		'/v3/environments/{environment_name}',
		{ environment_name: environmentName },
		resource('environment'),
		{ query: [] },
	),
	'environments.create': define(
		'POST',
		'/v3/environments',
		{ environment: environmentInput },
		resource('environment'),
		{ query: [], body: ['environment'] },
	),
	'environments.update': define(
		'PUT',
		'/v3/environments/{environment_name}',
		{ environment_name: environmentName, environment: environmentUpdate },
		resource('environment'),
		{ query: [], body: ['environment'] },
	),
	'environments.delete': define(
		'DELETE',
		'/v3/environments/{environment_name}',
		{ environment_name: environmentName },
		acknowledgement,
		{ query: [] },
	),
} as const;
export const endpoints = {
	entries: {
		list: operations['entries.list'].endpoint,
		get: operations['entries.get'].endpoint,
		create: operations['entries.create'].endpoint,
		update: operations['entries.update'].endpoint,
		delete: operations['entries.delete'].endpoint,
		listVersions: operations['entries.listVersions'].endpoint,
		listReferences: operations['entries.listReferences'].endpoint,
		listLocales: operations['entries.listLocales'].endpoint,
		publish: operations['entries.publish'].endpoint,
		unpublish: operations['entries.unpublish'].endpoint,
	},
	assets: {
		list: operations['assets.list'].endpoint,
		get: operations['assets.get'].endpoint,
		upload: operations['assets.upload'].endpoint,
		replace: operations['assets.replace'].endpoint,
		update: operations['assets.update'].endpoint,
		delete: operations['assets.delete'].endpoint,
		listVersions: operations['assets.listVersions'].endpoint,
		listReferences: operations['assets.listReferences'].endpoint,
		publish: operations['assets.publish'].endpoint,
		unpublish: operations['assets.unpublish'].endpoint,
	},
	folders: {
		get: operations['folders.get'].endpoint,
		create: operations['folders.create'].endpoint,
		update: operations['folders.update'].endpoint,
		delete: operations['folders.delete'].endpoint,
	},
	contentTypes: {
		list: operations['contentTypes.list'].endpoint,
		get: operations['contentTypes.get'].endpoint,
		create: operations['contentTypes.create'].endpoint,
		update: operations['contentTypes.update'].endpoint,
		delete: operations['contentTypes.delete'].endpoint,
	},
	globalFields: {
		list: operations['globalFields.list'].endpoint,
		get: operations['globalFields.get'].endpoint,
		create: operations['globalFields.create'].endpoint,
		update: operations['globalFields.update'].endpoint,
		delete: operations['globalFields.delete'].endpoint,
	},
	locales: {
		list: operations['locales.list'].endpoint,
		get: operations['locales.get'].endpoint,
		create: operations['locales.create'].endpoint,
		update: operations['locales.update'].endpoint,
		delete: operations['locales.delete'].endpoint,
	},
	environments: {
		list: operations['environments.list'].endpoint,
		get: operations['environments.get'].endpoint,
		create: operations['environments.create'].endpoint,
		update: operations['environments.update'].endpoint,
		delete: operations['environments.delete'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'entries.list': {
		input: operations['entries.list'].input,
		output: operations['entries.list'].output,
	},
	'entries.get': {
		input: operations['entries.get'].input,
		output: operations['entries.get'].output,
	},
	'entries.create': {
		input: operations['entries.create'].input,
		output: operations['entries.create'].output,
	},
	'entries.update': {
		input: operations['entries.update'].input,
		output: operations['entries.update'].output,
	},
	'entries.delete': {
		input: operations['entries.delete'].input,
		output: operations['entries.delete'].output,
	},
	'entries.listVersions': {
		input: operations['entries.listVersions'].input,
		output: operations['entries.listVersions'].output,
	},
	'entries.listReferences': {
		input: operations['entries.listReferences'].input,
		output: operations['entries.listReferences'].output,
	},
	'entries.listLocales': {
		input: operations['entries.listLocales'].input,
		output: operations['entries.listLocales'].output,
	},
	'entries.publish': {
		input: operations['entries.publish'].input,
		output: operations['entries.publish'].output,
	},
	'entries.unpublish': {
		input: operations['entries.unpublish'].input,
		output: operations['entries.unpublish'].output,
	},
	'assets.list': {
		input: operations['assets.list'].input,
		output: operations['assets.list'].output,
	},
	'assets.get': {
		input: operations['assets.get'].input,
		output: operations['assets.get'].output,
	},
	'assets.upload': {
		input: operations['assets.upload'].input,
		output: operations['assets.upload'].output,
	},
	'assets.replace': {
		input: operations['assets.replace'].input,
		output: operations['assets.replace'].output,
	},
	'assets.update': {
		input: operations['assets.update'].input,
		output: operations['assets.update'].output,
	},
	'assets.delete': {
		input: operations['assets.delete'].input,
		output: operations['assets.delete'].output,
	},
	'assets.listVersions': {
		input: operations['assets.listVersions'].input,
		output: operations['assets.listVersions'].output,
	},
	'assets.listReferences': {
		input: operations['assets.listReferences'].input,
		output: operations['assets.listReferences'].output,
	},
	'assets.publish': {
		input: operations['assets.publish'].input,
		output: operations['assets.publish'].output,
	},
	'assets.unpublish': {
		input: operations['assets.unpublish'].input,
		output: operations['assets.unpublish'].output,
	},
	'folders.get': {
		input: operations['folders.get'].input,
		output: operations['folders.get'].output,
	},
	'folders.create': {
		input: operations['folders.create'].input,
		output: operations['folders.create'].output,
	},
	'folders.update': {
		input: operations['folders.update'].input,
		output: operations['folders.update'].output,
	},
	'folders.delete': {
		input: operations['folders.delete'].input,
		output: operations['folders.delete'].output,
	},
	'contentTypes.list': {
		input: operations['contentTypes.list'].input,
		output: operations['contentTypes.list'].output,
	},
	'contentTypes.get': {
		input: operations['contentTypes.get'].input,
		output: operations['contentTypes.get'].output,
	},
	'contentTypes.create': {
		input: operations['contentTypes.create'].input,
		output: operations['contentTypes.create'].output,
	},
	'contentTypes.update': {
		input: operations['contentTypes.update'].input,
		output: operations['contentTypes.update'].output,
	},
	'contentTypes.delete': {
		input: operations['contentTypes.delete'].input,
		output: operations['contentTypes.delete'].output,
	},
	'globalFields.list': {
		input: operations['globalFields.list'].input,
		output: operations['globalFields.list'].output,
	},
	'globalFields.get': {
		input: operations['globalFields.get'].input,
		output: operations['globalFields.get'].output,
	},
	'globalFields.create': {
		input: operations['globalFields.create'].input,
		output: operations['globalFields.create'].output,
	},
	'globalFields.update': {
		input: operations['globalFields.update'].input,
		output: operations['globalFields.update'].output,
	},
	'globalFields.delete': {
		input: operations['globalFields.delete'].input,
		output: operations['globalFields.delete'].output,
	},
	'locales.list': {
		input: operations['locales.list'].input,
		output: operations['locales.list'].output,
	},
	'locales.get': {
		input: operations['locales.get'].input,
		output: operations['locales.get'].output,
	},
	'locales.create': {
		input: operations['locales.create'].input,
		output: operations['locales.create'].output,
	},
	'locales.update': {
		input: operations['locales.update'].input,
		output: operations['locales.update'].output,
	},
	'locales.delete': {
		input: operations['locales.delete'].input,
		output: operations['locales.delete'].output,
	},
	'environments.list': {
		input: operations['environments.list'].input,
		output: operations['environments.list'].output,
	},
	'environments.get': {
		input: operations['environments.get'].input,
		output: operations['environments.get'].output,
	},
	'environments.create': {
		input: operations['environments.create'].input,
		output: operations['environments.create'].output,
	},
	'environments.update': {
		input: operations['environments.update'].input,
		output: operations['environments.update'].output,
	},
	'environments.delete': {
		input: operations['environments.delete'].input,
		output: operations['environments.delete'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'entries.list': {
		riskLevel: 'read',
		description:
			'List entries of a content type. Use skip and limit to navigate the collection.',
	},
	'entries.get': {
		riskLevel: 'read',
		description:
			'Fetch one entry by UID, optionally pinned to a locale or a version.',
	},
	'entries.create': {
		riskLevel: 'write',
		description:
			'Create an entry. Supply fields defined on the selected content type.',
	},
	'entries.update': {
		riskLevel: 'write',
		description:
			'Update fields on one entry. Pass locale to edit or create the localized version.',
	},
	'entries.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the master entry, a specific locale, or the requested set of localized entries.',
	},
	'entries.listVersions': {
		riskLevel: 'read',
		description:
			'List revisions of an entry, including named revisions when requested.',
	},
	'entries.listReferences': {
		riskLevel: 'read',
		description: 'List entries that reference the given entry.',
	},
	'entries.listLocales': {
		riskLevel: 'read',
		description: 'List the locales available for an entry.',
	},
	'entries.publish': {
		riskLevel: 'destructive',
		description:
			'Publish the entry version to the selected environments and locales. A scheduled time defers the change.',
	},
	'entries.unpublish': {
		riskLevel: 'destructive',
		description:
			'Remove the entry version from the selected publishing environments and locales. A scheduled time defers the change.',
	},
	'assets.list': {
		riskLevel: 'read',
		description:
			'List assets. Filter by folder, environment, or a JSON query, and use skip and limit to navigate pages.',
	},
	'assets.get': {
		riskLevel: 'read',
		description: 'Fetch the metadata of an asset or one of its revisions.',
	},
	'assets.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a file to the asset library, optionally under a parent folder.',
	},
	'assets.replace': {
		riskLevel: 'destructive',
		description: 'Replace an asset file and optionally update its metadata.',
	},
	'assets.update': {
		riskLevel: 'destructive',
		description:
			'Update asset metadata, including title, description, folder, or tags.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		description: 'Delete the asset.',
	},
	'assets.listVersions': {
		riskLevel: 'read',
		description: 'List the recorded versions of an asset.',
	},
	'assets.listReferences': {
		riskLevel: 'read',
		description: 'List entries that reference this asset.',
	},
	'assets.publish': {
		riskLevel: 'destructive',
		description: 'Publish an asset to the selected environments and locales.',
	},
	'assets.unpublish': {
		riskLevel: 'destructive',
		description:
			'Remove an asset from the selected publishing environments and locales.',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Fetch an asset folder and optionally its path.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create an asset folder at the root or under a parent folder.',
	},
	'folders.update': {
		riskLevel: 'destructive',
		description: 'Rename an asset folder or move it into another folder.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description: 'Delete an asset folder and its contents.',
	},
	'contentTypes.list': {
		riskLevel: 'read',
		description:
			'List stack content types. Use skip and limit to page through the results.',
	},
	'contentTypes.get': {
		riskLevel: 'read',
		description: 'Fetch a single content type.',
	},
	'contentTypes.create': {
		riskLevel: 'write',
		description: 'Create a content type in the stack.',
	},
	'contentTypes.update': {
		riskLevel: 'destructive',
		description: 'Update the content type. Supply the complete field schema.',
	},
	'contentTypes.delete': {
		riskLevel: 'destructive',
		description: 'Delete the content type from the stack.',
	},
	'globalFields.list': {
		riskLevel: 'read',
		description:
			'List stack global fields. Use skip and limit to page through the results.',
	},
	'globalFields.get': {
		riskLevel: 'read',
		description: 'Fetch a single global field.',
	},
	'globalFields.create': {
		riskLevel: 'write',
		description: 'Create a global field in the stack.',
	},
	'globalFields.update': {
		riskLevel: 'destructive',
		description: 'Update the global field. Supply the complete field schema.',
	},
	'globalFields.delete': {
		riskLevel: 'destructive',
		description: 'Delete the global field from the stack.',
	},
	'locales.list': {
		riskLevel: 'read',
		description:
			'List stack locales. Use skip and limit to page through the results.',
	},
	'locales.get': { riskLevel: 'read', description: 'Fetch a single locale.' },
	'locales.create': {
		riskLevel: 'write',
		description: 'Create a locale in the stack.',
	},
	'locales.update': { riskLevel: 'write', description: 'Update the locale.' },
	'locales.delete': {
		riskLevel: 'destructive',
		description: 'Delete the locale from the stack.',
	},
	'environments.list': {
		riskLevel: 'read',
		description:
			'List stack environments. Use skip and limit to page through the results.',
	},
	'environments.get': {
		riskLevel: 'read',
		description: 'Fetch a single environment.',
	},
	'environments.create': {
		riskLevel: 'write',
		description: 'Create a environment in the stack.',
	},
	'environments.update': {
		riskLevel: 'destructive',
		description: 'Update the environment.',
	},
	'environments.delete': {
		riskLevel: 'destructive',
		description: 'Delete the environment from the stack.',
	},
} as const;
