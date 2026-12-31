import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BirdeyeContext } from '../index';
import { routes } from './routes';
import {
	birdeyeEndpointInputSchemas as inputs,
	birdeyeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// An unexpected field is named when it looks like a field name. An email address or a sentence never is.
function where(issue?: z.core.$ZodIssue) {
	const extra =
		issue?.code === 'unrecognized_keys' ? issue.keys.slice(0, 1) : [];
	return [...(issue?.path ?? []), ...extra]
		.filter(
			(part) =>
				typeof part === 'number' || /^[A-Za-z_][\w-]{0,63}$/.test(String(part)),
		)
		.join('.');
}
// An undefined field was left out. Sent on, it could clear a saved value, or turn a filter into every record.
function defined<T>(value: T): T {
	if (Array.isArray(value)) return value.map(defined) as T;
	// Files and other objects with a class stay as they are.
	if (
		!value ||
		typeof value !== 'object' ||
		![Object.prototype, null].includes(Object.getPrototypeOf(value))
	)
		return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, part]) => part !== undefined)
			.map(([name, part]) => [name, defined(part)]),
	) as T;
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BirdeyeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(defined(args));
		if (!input.success)
			throw new Error(
				'Invalid Birdeye ' +
					id +
					' input at ' +
					(where(input.error.issues[0]) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Birdeye ' + id + ' response.'
					: 'Birdeye accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	business: {
		create: operation('business.create'),
		search: operation('business.search'),
		get: operation('business.get'),
		update: operation('business.update'),
		remove: operation('business.remove'),
		setStatus: operation('business.setStatus'),
		listChildren: operation('business.listChildren'),
		setProfileTabs: operation('business.setProfileTabs'),
		getHierarchy: operation('business.getHierarchy'),
		getTree: operation('business.getTree'),
		setHierarchyLevel: operation('business.setHierarchyLevel'),
		listTimezones: operation('business.listTimezones'),
	},
	reports: {
		getProfileViews: operation('reports.getProfileViews'),
		getDashboard: operation('reports.getDashboard'),
		getRequestConversion: operation('reports.getRequestConversion'),
		getRatingOverTime: operation('reports.getRatingOverTime'),
		getRatingByLocation: operation('reports.getRatingByLocation'),
		getCountByRating: operation('reports.getCountByRating'),
		getCountByEmployee: operation('reports.getCountByEmployee'),
		getCategoriesByLocation: operation('reports.getCategoriesByLocation'),
		getNpsOverTime: operation('reports.getNpsOverTime'),
		getNpsByLocation: operation('reports.getNpsByLocation'),
		getReviewsBySource: operation('reports.getReviewsBySource'),
		getVisitors: operation('reports.getVisitors'),
		getUsage: operation('reports.getUsage'),
		getResponseRateOverTime: operation('reports.getResponseRateOverTime'),
		getResponseRateByLocation: operation('reports.getResponseRateByLocation'),
		getResponseTimeByLocation: operation('reports.getResponseTimeByLocation'),
		getResponseTimeOverTime: operation('reports.getResponseTimeOverTime'),
		getQrScans: operation('reports.getQrScans'),
		getListingCompleteness: operation('reports.getListingCompleteness'),
		getAudienceGrowth: operation('reports.getAudienceGrowth'),
		getActiveConversations: operation('reports.getActiveConversations'),
	},
	profileCards: {
		list: operation('profileCards.list'),
		create: operation('profileCards.create'),
		update: operation('profileCards.update'),
		remove: operation('profileCards.remove'),
	},
	customFields: {
		list: operation('customFields.list'),
		get: operation('customFields.get'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		setValue: operation('customFields.setValue'),
		remove: operation('customFields.remove'),
	},
	employees: { list: operation('employees.list') },
	users: {
		get: operation('users.get'),
		create: operation('users.create'),
		update: operation('users.update'),
		remove: operation('users.remove'),
		sendPasswordReset: operation('users.sendPasswordReset'),
	},
	reviews: {
		list: operation('reviews.list'),
		listResponses: operation('reviews.listResponses'),
		listArchived: operation('reviews.listArchived'),
		getSummary: operation('reviews.getSummary'),
		reply: operation('reviews.reply'),
	},
	reviewTags: {
		list: operation('reviewTags.list'),
		create: operation('reviewTags.create'),
		remove: operation('reviewTags.remove'),
		assign: operation('reviewTags.assign'),
		unassign: operation('reviewTags.unassign'),
		unassignAll: operation('reviewTags.unassignAll'),
	},
	reviewSources: {
		list: operation('reviewSources.list'),
		listAliases: operation('reviewSources.listAliases'),
		add: operation('reviewSources.add'),
		remove: operation('reviewSources.remove'),
		setDefaults: operation('reviewSources.setDefaults'),
	},
	contacts: {
		getActivity: operation('contacts.getActivity'),
		save: operation('contacts.save'),
		saveWithConsent: operation('contacts.saveWithConsent'),
		checkIn: operation('contacts.checkIn'),
		setPreferences: operation('contacts.setPreferences'),
		listOptedOut: operation('contacts.listOptedOut'),
		remove: operation('contacts.remove'),
		submitForm: operation('contacts.submitForm'),
	},
	campaigns: { getRequestUrl: operation('campaigns.getRequestUrl') },
	tickets: {
		list: operation('tickets.list'),
		create: operation('tickets.create'),
		addComment: operation('tickets.addComment'),
		update: operation('tickets.update'),
	},
	surveys: {
		list: operation('surveys.list'),
		get: operation('surveys.get'),
		listResponses: operation('surveys.listResponses'),
		getUsageByLocation: operation('surveys.getUsageByLocation'),
		getUsageByChannel: operation('surveys.getUsageByChannel'),
		create: operation('surveys.create'),
		updateAppearance: operation('surveys.updateAppearance'),
		updateSettings: operation('surveys.updateSettings'),
		submitResponse: operation('surveys.submitResponse'),
	},
	media: {
		list: operation('media.list'),
		add: operation('media.add'),
		setCategory: operation('media.setCategory'),
		remove: operation('media.remove'),
	},
	social: {
		createPost: operation('social.createPost'),
		updateScheduledPost: operation('social.updateScheduledPost'),
		updatePublishedPost: operation('social.updatePublishedPost'),
		removePost: operation('social.removePost'),
		getPost: operation('social.getPost'),
		uploadMedia: operation('social.uploadMedia'),
		getMediaUpload: operation('social.getMediaUpload'),
		getPerformance: operation('social.getPerformance'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		create: operation('subscriptions.create'),
		remove: operation('subscriptions.remove'),
	},
	competitors: {
		listBrands: operation('competitors.listBrands'),
		listLocations: operation('competitors.listLocations'),
		listByLocation: operation('competitors.listByLocation'),
		addBrand: operation('competitors.addBrand'),
		addLocation: operation('competitors.addLocation'),
		addReviewSource: operation('competitors.addReviewSource'),
		listBrandReviews: operation('competitors.listBrandReviews'),
		listReviews: operation('competitors.listReviews'),
		getReviewMetrics: operation('competitors.getReviewMetrics'),
		getCategoryScores: operation('competitors.getCategoryScores'),
		getThemes: operation('competitors.getThemes'),
		getKeywords: operation('competitors.getKeywords'),
		getRanking: operation('competitors.getRanking'),
	},
	insights: {
		getExperienceBenchmark: operation('insights.getExperienceBenchmark'),
		getExperienceOverTime: operation('insights.getExperienceOverTime'),
		getExperienceByLocation: operation('insights.getExperienceByLocation'),
		rankByExperience: operation('insights.rankByExperience'),
		getSentimentBenchmark: operation('insights.getSentimentBenchmark'),
		getSentimentByLocation: operation('insights.getSentimentByLocation'),
		rankBySentiment: operation('insights.rankBySentiment'),
		getSentiment: operation('insights.getSentiment'),
		getSentimentOverTime: operation('insights.getSentimentOverTime'),
		getSentimentByCategory: operation('insights.getSentimentByCategory'),
		getReputationBenchmark: operation('insights.getReputationBenchmark'),
		getReputationOverTime: operation('insights.getReputationOverTime'),
		getReputationByLocation: operation('insights.getReputationByLocation'),
		rankByReputation: operation('insights.rankByReputation'),
		getReputationBySource: operation('insights.getReputationBySource'),
	},
	googleQuestions: {
		list: operation('googleQuestions.list'),
		listUnanswered: operation('googleQuestions.listUnanswered'),
		listAll: operation('googleQuestions.listAll'),
		create: operation('googleQuestions.create'),
		answer: operation('googleQuestions.answer'),
		update: operation('googleQuestions.update'),
		updateAnswer: operation('googleQuestions.updateAnswer'),
		remove: operation('googleQuestions.remove'),
		removeAnswer: operation('googleQuestions.removeAnswer'),
	},
	googleServices: {
		list: operation('googleServices.list'),
		listMapping: operation('googleServices.listMapping'),
		create: operation('googleServices.create'),
		update: operation('googleServices.update'),
		remove: operation('googleServices.remove'),
		setMapping: operation('googleServices.setMapping'),
	},
	listings: {
		get: operation('listings.get'),
		getStatus: operation('listings.getStatus'),
		create: operation('listings.create'),
		update: operation('listings.update'),
		publish: operation('listings.publish'),
		deactivate: operation('listings.deactivate'),
		getInsights: operation('listings.getInsights'),
		getChart: operation('listings.getChart'),
		getGoogleKeywords: operation('listings.getGoogleKeywords'),
		listCategories: operation('listings.listCategories'),
		listGoogleAttributes: operation('listings.listGoogleAttributes'),
		listAppleAttributes: operation('listings.listAppleAttributes'),
		listAppleActionLinks: operation('listings.listAppleActionLinks'),
		listMoreHoursTypes: operation('listings.listMoreHoursTypes'),
		listHotelAttributes: operation('listings.listHotelAttributes'),
		getMenus: operation('listings.getMenus'),
	},
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		createDraft: operation('products.createDraft'),
		create: operation('products.create'),
		update: operation('products.update'),
		addToListing: operation('products.addToListing'),
		removeFromListing: operation('products.removeFromListing'),
		remove: operation('products.remove'),
		connectMerchant: operation('products.connectMerchant'),
	},
	aiSearch: {
		getSetup: operation('aiSearch.getSetup'),
		listRuns: operation('aiSearch.listRuns'),
		listBrands: operation('aiSearch.listBrands'),
		listCitations: operation('aiSearch.listCitations'),
		listBusinesses: operation('aiSearch.listBusinesses'),
		getAccuracy: operation('aiSearch.getAccuracy'),
		getSentiment: operation('aiSearch.getSentiment'),
		getVisibility: operation('aiSearch.getVisibility'),
		getVisibilityOverTime: operation('aiSearch.getVisibilityOverTime'),
		getVisibilityByCompetitor: operation('aiSearch.getVisibilityByCompetitor'),
		getShareOfVoice: operation('aiSearch.getShareOfVoice'),
		getCitationShare: operation('aiSearch.getCitationShare'),
		getCitationShareOverTime: operation('aiSearch.getCitationShareOverTime'),
		getCitationShareByCompetitor: operation(
			'aiSearch.getCitationShareByCompetitor',
		),
	},
	integrations: { addLocation: operation('integrations.addLocation') },
};
