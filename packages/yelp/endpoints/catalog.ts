// Generated with endpoints/operation-types.ts from Yelp's OpenAPI spec:
// one entry per operation in yelp-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { yelpSchemaEntry } from './openapi-schema';
import { createYelpOperation as op } from './operations';

export const yelpEndpointsNested = {
	businesses: {
		get: op('businesses.get'),
		match: op('businesses.match'),
		search: op('businesses.search'),
		searchByPhone: op('businesses.searchByPhone'),
		searchByTransaction: op('businesses.searchByTransaction'),
	},
	categories: {
		get: op('categories.get'),
		list: op('categories.list'),
	},
	events: {
		get: op('events.get'),
		getFeatured: op('events.getFeatured'),
		search: op('events.search'),
	},
	reviews: {
		list: op('reviews.list'),
		listHighlights: op('reviews.listHighlights'),
	},
	suggestions: {
		autocomplete: op('suggestions.autocomplete'),
	},
} as const;

export const yelpEndpointSchemas = {
	'businesses.get': yelpSchemaEntry('businesses.get'),
	'businesses.match': yelpSchemaEntry('businesses.match'),
	'businesses.search': yelpSchemaEntry('businesses.search'),
	'businesses.searchByPhone': yelpSchemaEntry('businesses.searchByPhone'),
	'businesses.searchByTransaction': yelpSchemaEntry(
		'businesses.searchByTransaction',
	),
	'categories.get': yelpSchemaEntry('categories.get'),
	'categories.list': yelpSchemaEntry('categories.list'),
	'events.get': yelpSchemaEntry('events.get'),
	'events.getFeatured': yelpSchemaEntry('events.getFeatured'),
	'events.search': yelpSchemaEntry('events.search'),
	'reviews.list': yelpSchemaEntry('reviews.list'),
	'reviews.listHighlights': yelpSchemaEntry('reviews.listHighlights'),
	'suggestions.autocomplete': yelpSchemaEntry('suggestions.autocomplete'),
} satisfies RequiredPluginEndpointSchemas<typeof yelpEndpointsNested>;

export const yelpEndpointMeta = {
	'businesses.get': {
		riskLevel: 'read',
		description: 'Read details for a business by Yelp ID or alias.',
	},
	'businesses.match': {
		riskLevel: 'read',
		description: 'Match a business name and address to Yelp listings.',
	},
	'businesses.search': {
		riskLevel: 'read',
		description:
			'Search for nearby businesses by area, category, and other available filters.',
	},
	'businesses.searchByPhone': {
		riskLevel: 'read',
		description: 'Find Yelp businesses with a given phone number.',
	},
	'businesses.searchByTransaction': {
		riskLevel: 'read',
		description:
			'Find businesses that support a transaction type, such as food delivery.',
	},
	'categories.get': {
		riskLevel: 'read',
		description: 'Read details for a Yelp category by alias.',
	},
	'categories.list': {
		riskLevel: 'read',
		description: 'List business categories, optionally filtered by locale.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Read the details for a Yelp event by ID.',
	},
	'events.getFeatured': {
		riskLevel: 'read',
		description: 'Read the featured event for a location.',
	},
	'events.search': {
		riskLevel: 'read',
		description: 'List events that match a location or date range.',
	},
	'reviews.list': {
		riskLevel: 'read',
		description: 'Read the review excerpts available for a business.',
	},
	'reviews.listHighlights': {
		riskLevel: 'read',
		description: 'Read the review highlights available for a business.',
	},
	'suggestions.autocomplete': {
		riskLevel: 'read',
		description: 'Suggest matching businesses, categories, and search terms.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof yelpEndpointsNested>;
