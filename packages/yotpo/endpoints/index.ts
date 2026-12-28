import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { YotpoContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	yotpoEndpointInputSchemas as inputs,
	yotpoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const isOurs = (schema: z.ZodType) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (name: PropertyKey) => names.includes(JSON.stringify(name) + ':');
};
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const ours = isOurs(schema);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || ours(part) ? String(part) : '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out, and so
// does a name the schema doesn't have: it can be a customer's.
const reason = (schema: z.ZodType, issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter(isOurs(schema)).slice(0, 5);
	return names.length
		? ' It does not take ' + names.join(', ') + ' here.'
		: ' It has a field that this does not know.';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<YotpoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Yotpo ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(inputs[id], input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Yotpo ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Yotpo accepted ' + id + ', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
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

const products = {
	list: operation('products.list'),
	get: operation('products.get'),
	create: operation('products.create'),
	update: operation('products.update'),
};
const variants = {
	list: operation('variants.list'),
	get: operation('variants.get'),
	create: operation('variants.create'),
	update: operation('variants.update'),
};
const collections = {
	list: operation('collections.list'),
	listForProduct: operation('collections.listForProduct'),
	listProducts: operation('collections.listProducts'),
	create: operation('collections.create'),
	update: operation('collections.update'),
	addProduct: operation('collections.addProduct'),
	removeProduct: operation('collections.removeProduct'),
};
const orders = {
	list: operation('orders.list'),
	get: operation('orders.get'),
	create: operation('orders.create'),
	update: operation('orders.update'),
	record: operation('orders.record'),
};
const fulfillments = {
	list: operation('fulfillments.list'),
	get: operation('fulfillments.get'),
	create: operation('fulfillments.create'),
	update: operation('fulfillments.update'),
};
const customers = {
	list: operation('customers.list'),
	save: operation('customers.save'),
};
const segments = {
	list: operation('segments.list'),
	get: operation('segments.get'),
};
const reviews = {
	list: operation('reviews.list'),
	get: operation('reviews.get'),
	listForUser: operation('reviews.listForUser'),
	create: operation('reviews.create'),
	addImages: operation('reviews.addImages'),
	getMetadata: operation('reviews.getMetadata'),
	addMetadata: operation('reviews.addMetadata'),
	updateMetadata: operation('reviews.updateMetadata'),
	setIncentivized: operation('reviews.setIncentivized'),
	getFilterValues: operation('reviews.getFilterValues'),
	getSummary: operation('reviews.getSummary'),
	getMetrics: operation('reviews.getMetrics'),
	listOpportunities: operation('reviews.listOpportunities'),
	markOpportunity: operation('reviews.markOpportunity'),
};
const storefront = {
	listProductReviews: operation('storefront.listProductReviews'),
	searchProductReviews: operation('storefront.searchProductReviews'),
	listStoreReviews: operation('storefront.listStoreReviews'),
	searchStoreReviews: operation('storefront.searchStoreReviews'),
	listTopProductReviews: operation('storefront.listTopProductReviews'),
	listTopStoreReviews: operation('storefront.listTopStoreReviews'),
	listRatings: operation('storefront.listRatings'),
	getProductRating: operation('storefront.getProductRating'),
	getStarDistribution: operation('storefront.getStarDistribution'),
	getProductData: operation('storefront.getProductData'),
	getProductFilters: operation('storefront.getProductFilters'),
	listTopics: operation('storefront.listTopics'),
	listReviewMedia: operation('storefront.listReviewMedia'),
	makeRichSnippet: operation('storefront.makeRichSnippet'),
	getReviewMarkup: operation('storefront.getReviewMarkup'),
	listPromotedProducts: operation('storefront.listPromotedProducts'),
	listPromotedForProduct: operation('storefront.listPromotedForProduct'),
	listGalleryMedia: operation('storefront.listGalleryMedia'),
	getGalleryItem: operation('storefront.getGalleryItem'),
};
const questions = {
	list: operation('questions.list'),
	listForProduct: operation('questions.listForProduct'),
	count: operation('questions.count'),
	listAnswered: operation('questions.listAnswered'),
	create: operation('questions.create'),
	createAndEmail: operation('questions.createAndEmail'),
	answer: operation('questions.answer'),
	archive: operation('questions.archive'),
};
const media = {
	list: operation('media.list'),
	listAlbums: operation('media.listAlbums'),
	listForAlbum: operation('media.listForAlbum'),
	listForProduct: operation('media.listForProduct'),
	importImages: operation('media.importImages'),
	importVideos: operation('media.importVideos'),
	listVideoErrors: operation('media.listVideoErrors'),
};
const coupons = {
	list: operation('coupons.list'),
	upload: operation('coupons.upload'),
	deleteAll: operation('coupons.deleteAll'),
};
const emails = {
	unsubscribe: operation('emails.unsubscribe'),
	resubscribe: operation('emails.resubscribe'),
};
const reviewPages = {
	getUrl: operation('reviewPages.getUrl'),
	checkSubdomain: operation('reviewPages.checkSubdomain'),
};
const syndication = { listRetailers: operation('syndication.listRetailers') };
const privacy = {
	check: operation('privacy.check'),
	emailShopperData: operation('privacy.emailShopperData'),
	eraseShopper: operation('privacy.eraseShopper'),
};
const webhookTargets = {
	list: operation('webhookTargets.list'),
	get: operation('webhookTargets.get'),
	create: operation('webhookTargets.create'),
	update: operation('webhookTargets.update'),
	delete: operation('webhookTargets.delete'),
};
const webhookFilters = {
	list: operation('webhookFilters.list'),
	get: operation('webhookFilters.get'),
	create: operation('webhookFilters.create'),
	update: operation('webhookFilters.update'),
	delete: operation('webhookFilters.delete'),
};
const webhookSubscriptions = {
	list: operation('webhookSubscriptions.list'),
	get: operation('webhookSubscriptions.get'),
	create: operation('webhookSubscriptions.create'),
	update: operation('webhookSubscriptions.update'),
	delete: operation('webhookSubscriptions.delete'),
};
const loyaltyCustomers = {
	get: operation('loyaltyCustomers.get'),
	listRecent: operation('loyaltyCustomers.listRecent'),
	save: operation('loyaltyCustomers.save'),
	setBirthday: operation('loyaltyCustomers.setBirthday'),
	getAnniversary: operation('loyaltyCustomers.getAnniversary'),
	setAnniversary: operation('loyaltyCustomers.setAnniversary'),
	deleteAnniversary: operation('loyaltyCustomers.deleteAnniversary'),
	listTags: operation('loyaltyCustomers.listTags'),
	addTags: operation('loyaltyCustomers.addTags'),
	removeTags: operation('loyaltyCustomers.removeTags'),
};
const loyaltyPoints = {
	adjust: operation('loyaltyPoints.adjust'),
	recordAction: operation('loyaltyPoints.recordAction'),
	endActionTier: operation('loyaltyPoints.endActionTier'),
};
const loyaltyOrders = {
	create: operation('loyaltyOrders.create'),
	refund: operation('loyaltyOrders.refund'),
};
const loyaltyCampaigns = {
	list: operation('loyaltyCampaigns.list'),
	listLimited: operation('loyaltyCampaigns.listLimited'),
	getLimited: operation('loyaltyCampaigns.getLimited'),
};
const loyaltyRewards = {
	list: operation('loyaltyRewards.list'),
	listIssued: operation('loyaltyRewards.listIssued'),
	uploadCodes: operation('loyaltyRewards.uploadCodes'),
	findCode: operation('loyaltyRewards.findCode'),
	redeem: operation('loyaltyRewards.redeem'),
	approveCancellation: operation('loyaltyRewards.approveCancellation'),
	markUsed: operation('loyaltyRewards.markUsed'),
	getProductPoints: operation('loyaltyRewards.getProductPoints'),
	getVariantPoints: operation('loyaltyRewards.getVariantPoints'),
};
const loyaltyTiers = {
	list: operation('loyaltyTiers.list'),
	getProgram: operation('loyaltyTiers.getProgram'),
	getProgramStatus: operation('loyaltyTiers.getProgramStatus'),
	assign: operation('loyaltyTiers.assign'),
};
const referrals = {
	listPrograms: operation('referrals.listPrograms'),
	getLink: operation('referrals.getLink'),
	sendInvites: operation('referrals.sendInvites'),
};
const loyaltyPrivacy = {
	check: operation('loyaltyPrivacy.check'),
	emailShopperData: operation('loyaltyPrivacy.emailShopperData'),
	anonymizeShopper: operation('loyaltyPrivacy.anonymizeShopper'),
};

export const endpoints = {
	products,
	variants,
	collections,
	orders,
	fulfillments,
	customers,
	segments,
	reviews,
	storefront,
	questions,
	media,
	coupons,
	emails,
	reviewPages,
	syndication,
	privacy,
	webhookTargets,
	webhookFilters,
	webhookSubscriptions,
	loyaltyCustomers,
	loyaltyPoints,
	loyaltyOrders,
	loyaltyCampaigns,
	loyaltyRewards,
	loyaltyTiers,
	referrals,
	loyaltyPrivacy,
};
