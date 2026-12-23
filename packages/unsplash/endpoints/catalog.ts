// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';
import {
	collection,
	collectionId,
	downloadLocation,
	photo,
	profile,
	search,
	segment,
	stats,
	topic,
} from './shapes';

const operations = {
	'photos.trackDownload': define(
		'GET',
		'/photos/{id}/download',
		{ downloadLocation: downloadLocation },
		z.looseObject({ url: z.string().nullish() }),
		{ tracked: true },
	),
	'collections.list': define(
		'GET',
		'/collections',
		{
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
		},
		z.array(collection),
		{ query: ['page', 'per_page'], pagination: true },
	),
	'collections.create': define(
		'POST',
		'/collections',
		{
			title: z.string().min(1),
			description: z.string().optional(),
			private: z.boolean().optional(),
		},
		collection,
		{ body: ['title', 'description', 'private'], oauth: true },
	),
	'collections.addPhoto': define(
		'POST',
		'/collections/{collectionId}/add',
		{ collectionId: collectionId, photo_id: segment },
		z.looseObject({ photo: photo.nullish(), collection: collection.nullish() }),
		{ body: ['photo_id'], oauth: true },
	),
	'collections.listPhotos': define(
		'GET',
		'/collections/{collectionId}/photos',
		{
			collectionId: collectionId,
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
			orientation: z.enum(['landscape', 'portrait', 'squarish']).optional(),
			order_by: z.enum(['latest', 'oldest', 'popular']).optional(),
		},
		z.array(photo),
		{
			query: ['page', 'per_page', 'orientation', 'order_by'],
			pagination: true,
		},
	),
	'collections.removePhoto': define(
		'DELETE',
		'/collections/{collectionId}/remove',
		{ collectionId: collectionId, photo_id: segment },
		z.looseObject({ photo: photo.nullish(), collection: collection.nullish() }),
		{ query: ['photo_id'], oauth: true },
	),
	'collections.listRelated': define(
		'GET',
		'/collections/{collectionId}/related',
		{ collectionId: collectionId },
		z.array(collection),
		{},
	),
	'collections.delete': define(
		'DELETE',
		'/collections/{collectionId}',
		{ collectionId: collectionId },
		z.looseObject({}),
		{ oauth: true },
	),
	'collections.get': define(
		'GET',
		'/collections/{collectionId}',
		{ collectionId: collectionId },
		collection,
		{},
	),
	'collections.update': define(
		'PUT',
		'/collections/{collectionId}',
		{
			collectionId: collectionId,
			title: z.string().min(1).optional(),
			description: z.string().optional(),
			private: z.boolean().optional(),
		},
		collection,
		{ body: ['title', 'description', 'private'], oauth: true },
	),
	'profile.get': define('GET', '/me', {}, profile, { oauth: true }),
	'profile.update': define(
		'PUT',
		'/me',
		{
			username: z.string().optional(),
			first_name: z.string().optional(),
			last_name: z.string().nullable().optional(),
			email: z.email().optional(),
			url: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional(),
			location: z.string().nullable().optional(),
			bio: z.string().nullable().optional(),
			instagram_username: z.string().nullable().optional(),
		},
		profile,
		{
			body: [
				'username',
				'first_name',
				'last_name',
				'email',
				'url',
				'location',
				'bio',
				'instagram_username',
			],
			oauth: true,
		},
	),
	'photos.list': define(
		'GET',
		'/photos',
		{
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
		},
		z.array(photo),
		{ query: ['page', 'per_page'], pagination: true },
	),
	'photos.getRandom': define(
		'GET',
		'/photos/random',
		{
			count: z.int().min(1).max(30).optional(),
			collections: z.array(segment).min(1).optional(),
			topics: z.array(segment).min(1).optional(),
			username: z.string().optional(),
			orientation: z.enum(['landscape', 'portrait', 'squarish']).optional(),
			content_filter: z.enum(['low', 'high']).optional(),
			query: z.string().optional(),
		},
		z.union([photo, z.array(photo)]),
		{
			query: [
				'count',
				'collections',
				'topics',
				'username',
				'orientation',
				'content_filter',
				'query',
			],
		},
	),
	'photos.get': define(
		'GET',
		'/photos/{assetSlug}',
		{ assetSlug: segment },
		photo,
		{},
	),
	'photos.update': define(
		'PUT',
		'/photos/{assetSlug}',
		{
			assetSlug: segment,
			show_on_profile: z.boolean().optional(),
			description: z.string().optional(),
			exif: z
				.strictObject({
					make: z.string().nullable().optional(),
					model: z.string().nullable().optional(),
					exposure_time: z.string().nullable().optional(),
					aperture_value: z.number().nullable().optional(),
					focal_length: z.number().nullable().optional(),
					iso_speed_ratings: z.number().nullable().optional(),
				})
				.optional(),
			location: z
				.strictObject({
					city: z.string().nullable().optional(),
					country: z.string().nullable().optional(),
					name: z.string().nullable().optional(),
					latitude: z.number().nullable().optional(),
					longitude: z.number().nullable().optional(),
				})
				.optional(),
			tags: z.array(z.string()).optional(),
		},
		photo,
		{
			body: ['show_on_profile', 'description', 'exif', 'location', 'tags'],
			oauth: true,
		},
	),
	'photos.getStatistics': define(
		'GET',
		'/photos/{assetSlug}/statistics',
		{
			assetSlug: segment,
			resolution: z.enum(['days']).optional(),
			quantity: z.int().min(1).max(30).optional(),
		},
		stats,
		{ query: ['resolution', 'quantity'] },
	),
	'collections.search': define(
		'GET',
		'/search/collections',
		{
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
			query: z.string(),
		},
		search(collection),
		{ query: ['page', 'per_page', 'query'], pagination: true },
	),
	'photos.search': define(
		'GET',
		'/search/photos',
		{
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
			query: z.string(),
			order_by: z.enum(['latest', 'editorial', 'relevant']).optional(),
			orientation: z.enum(['landscape', 'portrait', 'squarish']).optional(),
			collections: z.array(segment).min(1).optional(),
			content_filter: z.enum(['low', 'high']).optional(),
			color: z
				.enum([
					'black_and_white',
					'black',
					'white',
					'yellow',
					'orange',
					'red',
					'purple',
					'magenta',
					'green',
					'teal',
					'blue',
				])
				.optional(),
			lang: z
				.enum([
					'af',
					'sq',
					'am',
					'ar',
					'hy',
					'as',
					'az',
					'bn',
					'ba',
					'eu',
					'bs',
					'bg',
					'yue',
					'ca',
					'lzh',
					'zh-Hans',
					'zh-Hant',
					'hr',
					'cs',
					'da',
					'prs',
					'dv',
					'nl',
					'en',
					'et',
					'fo',
					'fj',
					'fil',
					'fi',
					'fr',
					'fr-ca',
					'gl',
					'ka',
					'de',
					'el',
					'gu',
					'ht',
					'he',
					'hi',
					'mww',
					'hu',
					'is',
					'id',
					'ikt',
					'iu',
					'iu-Latn',
					'ga',
					'it',
					'ja',
					'kn',
					'kk',
					'km',
					'ko',
					'ku',
					'kmr',
					'ky',
					'lo',
					'lv',
					'lt',
					'mk',
					'mg',
					'ms',
					'ml',
					'mt',
					'mi',
					'mr',
					'mn-Cyrl',
					'mn-Mong',
					'my',
					'ne',
					'nb',
					'or',
					'ps',
					'fa',
					'pl',
					'pt',
					'pt-pt',
					'pa',
					'otq',
					'ro',
					'ru',
					'sm',
					'sr-Cyrl',
					'sr-Latn',
					'sk',
					'sl',
					'so',
					'es',
					'sw',
					'sv',
					'ty',
					'ta',
					'tt',
					'te',
					'th',
					'bo',
					'ti',
					'to',
					'tr',
					'tk',
					'uk',
					'hsb',
					'ur',
					'ug',
					'uz',
					'vi',
					'cy',
					'yua',
					'zu',
				])
				.optional(),
		},
		search(photo),
		{
			query: [
				'page',
				'per_page',
				'query',
				'order_by',
				'orientation',
				'collections',
				'content_filter',
				'color',
				'lang',
			],
			pagination: true,
		},
	),
	'users.search': define(
		'GET',
		'/search/users',
		{
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
			query: z.string(),
		},
		search(profile),
		{ query: ['page', 'per_page', 'query'], pagination: true },
	),
	'statistics.getMonthly': define('GET', '/stats/month', {}, stats, {}),
	'statistics.getTotal': define('GET', '/stats/total', {}, stats, {}),
	'topics.get': define(
		'GET',
		'/topics/{topicSlug}',
		{ topicSlug: segment },
		topic,
		{},
	),
	'topics.listPhotos': define(
		'GET',
		'/topics/{topicSlug}/photos',
		{
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
			topicSlug: segment,
			orientation: z.enum(['landscape', 'portrait', 'squarish']).optional(),
			order_by: z.enum(['latest', 'oldest', 'popular']).optional(),
		},
		z.array(photo),
		{
			query: ['page', 'per_page', 'orientation', 'order_by'],
			pagination: true,
		},
	),
	'topics.list': define(
		'GET',
		'/topics',
		{
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
			order_by: z
				.enum([
					'featured',
					'latest',
					'oldest',
					'position',
					'temporary',
					'updated',
				])
				.optional(),
			ids: z.array(z.string()).min(1).optional(),
		},
		z.array(topic),
		{ query: ['page', 'per_page', 'order_by', 'ids'], pagination: true },
	),
	'users.listCollections': define(
		'GET',
		'/users/{username}/collections',
		{
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
			username: segment,
		},
		z.array(collection),
		{ query: ['page', 'per_page'], pagination: true },
	),
	'users.listPhotos': define(
		'GET',
		'/users/{username}/photos',
		{
			page: z.int().min(1).optional(),
			per_page: z.int().min(1).max(30).optional(),
			username: segment,
			order_by: z
				.enum(['latest', 'oldest', 'popular', 'views', 'downloads', 'pinned'])
				.optional(),
			stats: z.boolean().optional(),
			resolution: z.enum(['days']).optional(),
			quantity: z.int().min(1).max(30).optional(),
			orientation: z.enum(['landscape', 'portrait', 'squarish']).optional(),
		},
		z.array(photo),
		{
			query: [
				'page',
				'per_page',
				'order_by',
				'stats',
				'resolution',
				'quantity',
				'orientation',
			],
			pagination: true,
		},
	),
	'users.getStatistics': define(
		'GET',
		'/users/{username}/statistics',
		{
			username: segment,
			resolution: z.enum(['days']).optional(),
			quantity: z.int().min(1).max(30).optional(),
		},
		stats,
		{ query: ['resolution', 'quantity'] },
	),
	'users.get': define(
		'GET',
		'/users/{username}',
		{ username: segment },
		profile,
		{},
	),
} as const;
export const endpoints = {
	photos: {
		trackDownload: operations['photos.trackDownload'].endpoint,
		list: operations['photos.list'].endpoint,
		getRandom: operations['photos.getRandom'].endpoint,
		get: operations['photos.get'].endpoint,
		update: operations['photos.update'].endpoint,
		getStatistics: operations['photos.getStatistics'].endpoint,
		search: operations['photos.search'].endpoint,
	},
	collections: {
		list: operations['collections.list'].endpoint,
		create: operations['collections.create'].endpoint,
		addPhoto: operations['collections.addPhoto'].endpoint,
		listPhotos: operations['collections.listPhotos'].endpoint,
		removePhoto: operations['collections.removePhoto'].endpoint,
		listRelated: operations['collections.listRelated'].endpoint,
		delete: operations['collections.delete'].endpoint,
		get: operations['collections.get'].endpoint,
		update: operations['collections.update'].endpoint,
		search: operations['collections.search'].endpoint,
	},
	profile: {
		get: operations['profile.get'].endpoint,
		update: operations['profile.update'].endpoint,
	},
	users: {
		search: operations['users.search'].endpoint,
		listCollections: operations['users.listCollections'].endpoint,
		listPhotos: operations['users.listPhotos'].endpoint,
		getStatistics: operations['users.getStatistics'].endpoint,
		get: operations['users.get'].endpoint,
	},
	statistics: {
		getMonthly: operations['statistics.getMonthly'].endpoint,
		getTotal: operations['statistics.getTotal'].endpoint,
	},
	topics: {
		get: operations['topics.get'].endpoint,
		listPhotos: operations['topics.listPhotos'].endpoint,
		list: operations['topics.list'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'photos.trackDownload': {
		input: operations['photos.trackDownload'].input,
		output: operations['photos.trackDownload'].output,
	},
	'collections.list': {
		input: operations['collections.list'].input,
		output: operations['collections.list'].output,
	},
	'collections.create': {
		input: operations['collections.create'].input,
		output: operations['collections.create'].output,
	},
	'collections.addPhoto': {
		input: operations['collections.addPhoto'].input,
		output: operations['collections.addPhoto'].output,
	},
	'collections.listPhotos': {
		input: operations['collections.listPhotos'].input,
		output: operations['collections.listPhotos'].output,
	},
	'collections.removePhoto': {
		input: operations['collections.removePhoto'].input,
		output: operations['collections.removePhoto'].output,
	},
	'collections.listRelated': {
		input: operations['collections.listRelated'].input,
		output: operations['collections.listRelated'].output,
	},
	'collections.delete': {
		input: operations['collections.delete'].input,
		output: operations['collections.delete'].output,
	},
	'collections.get': {
		input: operations['collections.get'].input,
		output: operations['collections.get'].output,
	},
	'collections.update': {
		input: operations['collections.update'].input,
		output: operations['collections.update'].output,
	},
	'profile.get': {
		input: operations['profile.get'].input,
		output: operations['profile.get'].output,
	},
	'profile.update': {
		input: operations['profile.update'].input,
		output: operations['profile.update'].output,
	},
	'photos.list': {
		input: operations['photos.list'].input,
		output: operations['photos.list'].output,
	},
	'photos.getRandom': {
		input: operations['photos.getRandom'].input,
		output: operations['photos.getRandom'].output,
	},
	'photos.get': {
		input: operations['photos.get'].input,
		output: operations['photos.get'].output,
	},
	'photos.update': {
		input: operations['photos.update'].input,
		output: operations['photos.update'].output,
	},
	'photos.getStatistics': {
		input: operations['photos.getStatistics'].input,
		output: operations['photos.getStatistics'].output,
	},
	'collections.search': {
		input: operations['collections.search'].input,
		output: operations['collections.search'].output,
	},
	'photos.search': {
		input: operations['photos.search'].input,
		output: operations['photos.search'].output,
	},
	'users.search': {
		input: operations['users.search'].input,
		output: operations['users.search'].output,
	},
	'statistics.getMonthly': {
		input: operations['statistics.getMonthly'].input,
		output: operations['statistics.getMonthly'].output,
	},
	'statistics.getTotal': {
		input: operations['statistics.getTotal'].input,
		output: operations['statistics.getTotal'].output,
	},
	'topics.get': {
		input: operations['topics.get'].input,
		output: operations['topics.get'].output,
	},
	'topics.listPhotos': {
		input: operations['topics.listPhotos'].input,
		output: operations['topics.listPhotos'].output,
	},
	'topics.list': {
		input: operations['topics.list'].input,
		output: operations['topics.list'].output,
	},
	'users.listCollections': {
		input: operations['users.listCollections'].input,
		output: operations['users.listCollections'].output,
	},
	'users.listPhotos': {
		input: operations['users.listPhotos'].input,
		output: operations['users.listPhotos'].output,
	},
	'users.getStatistics': {
		input: operations['users.getStatistics'].input,
		output: operations['users.getStatistics'].output,
	},
	'users.get': {
		input: operations['users.get'].input,
		output: operations['users.get'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
// https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines
const photoRules =
	'Where you show a photo, load it from its urls and credit the photographer and Unsplash with the names and links in its credit field. Once the user picks a photo to use, pass its links.download_location to photos.trackDownload.';
export const meta = {
	'photos.trackDownload': {
		riskLevel: 'write',
		description:
			'Record a photo download or equivalent use. Pass the complete links.download_location from the selected photo, including its tracking query. Use the original photo.urls to display the image.',
	},
	'collections.list': {
		riskLevel: 'read',
		description: 'Page through public collections.',
	},
	'collections.create': {
		riskLevel: 'destructive',
		description:
			'Create a collection for the authenticated user. Set private to true to keep it private. Requires write_collections.',
	},
	'collections.addPhoto': {
		riskLevel: 'destructive',
		description:
			'Add a photo to an existing collection. This can make the photo appear in a public collection. Requires write_collections.',
	},
	'collections.listPhotos': {
		riskLevel: 'read',
		description: `Page through the photos in a collection. ${photoRules}`,
	},
	'collections.removePhoto': {
		riskLevel: 'destructive',
		description:
			'Remove a photo from a collection. Requires write_collections.',
	},
	'collections.listRelated': {
		riskLevel: 'read',
		description: 'Find collections related to the given collection.',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a collection belonging to the authenticated user. Requires write_collections.',
	},
	'collections.get': {
		riskLevel: 'read',
		description:
			'Get a collection by its ID. Use read_collections for private collections.',
	},
	'collections.update': {
		riskLevel: 'destructive',
		description:
			'Change a collection title, description, or visibility. Requires write_collections.',
	},
	'profile.get': {
		riskLevel: 'read',
		description:
			'Get the authenticated user profile, including private account metadata. Requires read_user.',
	},
	'profile.update': {
		riskLevel: 'destructive',
		description:
			'Edit the authenticated profile. Username and email can change the user’s login or public identity. Requires write_user.',
	},
	'photos.list': {
		riskLevel: 'read',
		description: `Page through photos in the Editorial feed. ${photoRules}`,
	},
	'photos.getRandom': {
		riskLevel: 'read',
		description: `Get one random photo or an array of up to 30 photos by setting count. Filter by query, collections, topics, user, or orientation. ${photoRules}`,
	},
	'photos.get': {
		riskLevel: 'read',
		description: `Get one photo, including its hotlinking and download-tracking URLs. ${photoRules}`,
	},
	'photos.update': {
		riskLevel: 'destructive',
		description:
			'Edit photo metadata, tags, location, or visibility on the authenticated user’s profile. Requires write_photos.',
	},
	'photos.getStatistics': {
		riskLevel: 'read',
		description:
			'Get the photo’s download and view statistics over the selected number of days.',
	},
	'collections.search': {
		riskLevel: 'read',
		description:
			'Search public collections by keyword and page through the matches.',
	},
	'photos.search': {
		riskLevel: 'read',
		description: `Search photos by keyword, orientation, color, and collection. Language filtering needs Unsplash beta access. ${photoRules}`,
	},
	'users.search': {
		riskLevel: 'read',
		description: 'Search public user profiles by keyword.',
	},
	'statistics.getMonthly': {
		riskLevel: 'read',
		description: 'Read Unsplash platform activity for the last 30 days.',
	},
	'statistics.getTotal': {
		riskLevel: 'read',
		description: 'Read cumulative public Unsplash activity.',
	},
	'topics.get': {
		riskLevel: 'read',
		description: 'Get one topic by its ID or slug.',
	},
	'topics.listPhotos': {
		riskLevel: 'read',
		description: `Page through the photos assigned to a topic. ${photoRules}`,
	},
	'topics.list': {
		riskLevel: 'read',
		description:
			'Page through topics, optionally selecting particular IDs or slugs.',
	},
	'users.listCollections': {
		riskLevel: 'read',
		description: 'Page through collections created by a user.',
	},
	'users.listPhotos': {
		riskLevel: 'read',
		description: `Page through photos uploaded by the user. Stats and sorting options are optional. ${photoRules}`,
	},
	'users.getStatistics': {
		riskLevel: 'read',
		description:
			'Get aggregate downloads, views, and likes for a user’s photos.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get a publicly visible photographer profile.',
	},
} as const;
