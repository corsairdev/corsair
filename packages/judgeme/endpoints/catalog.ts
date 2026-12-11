// Generated with endpoints/operation-types.ts from Judge.me's OpenAPI spec:
// one entry per operation in judgeme-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { judgemeSchemaEntry } from './openapi-schema';
import { createJudgeMeOperation as op } from './operations';

export const judgemeEndpointsNested = {
	privateReplies: {
		send: op('privateReplies.send'),
	},
	replies: {
		create: op('replies.create'),
	},
	reviewRequests: {
		send: op('reviewRequests.send'),
	},
	reviewers: {
		get: op('reviewers.get'),
		requestData: op('reviewers.requestData'),
		update: op('reviewers.update'),
	},
	reviews: {
		count: op('reviews.count'),
		create: op('reviews.create'),
		get: op('reviews.get'),
		list: op('reviews.list'),
		update: op('reviews.update'),
	},
	settings: {
		get: op('settings.get'),
	},
	shops: {
		delete: op('shops.delete'),
		get: op('shops.get'),
		update: op('shops.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		createMany: op('webhooks.createMany'),
		deleteMany: op('webhooks.deleteMany'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	widgets: {
		countAllReviews: op('widgets.countAllReviews'),
		countShopReviews: op('widgets.countShopReviews'),
		getAllReviewsPage: op('widgets.getAllReviewsPage'),
		getAllReviewsRating: op('widgets.getAllReviewsRating'),
		getFeaturedCarousel: op('widgets.getFeaturedCarousel'),
		getPreviewBadge: op('widgets.getPreviewBadge'),
		getProductReviews: op('widgets.getProductReviews'),
		getReviewsTab: op('widgets.getReviewsTab'),
		getSettings: op('widgets.getSettings'),
		getShopReviewsRating: op('widgets.getShopReviewsRating'),
		getVerifiedBadge: op('widgets.getVerifiedBadge'),
		renderHtml: op('widgets.renderHtml'),
	},
} as const;

export const judgemeEndpointSchemas = {
	'privateReplies.send': judgemeSchemaEntry('privateReplies.send'),
	'replies.create': judgemeSchemaEntry('replies.create'),
	'reviewRequests.send': judgemeSchemaEntry('reviewRequests.send'),
	'reviewers.get': judgemeSchemaEntry('reviewers.get'),
	'reviewers.requestData': judgemeSchemaEntry('reviewers.requestData'),
	'reviewers.update': judgemeSchemaEntry('reviewers.update'),
	'reviews.count': judgemeSchemaEntry('reviews.count'),
	'reviews.create': judgemeSchemaEntry('reviews.create'),
	'reviews.get': judgemeSchemaEntry('reviews.get'),
	'reviews.list': judgemeSchemaEntry('reviews.list'),
	'reviews.update': judgemeSchemaEntry('reviews.update'),
	'settings.get': judgemeSchemaEntry('settings.get'),
	'shops.delete': judgemeSchemaEntry('shops.delete'),
	'shops.get': judgemeSchemaEntry('shops.get'),
	'shops.update': judgemeSchemaEntry('shops.update'),
	'webhooks.create': judgemeSchemaEntry('webhooks.create'),
	'webhooks.createMany': judgemeSchemaEntry('webhooks.createMany'),
	'webhooks.deleteMany': judgemeSchemaEntry('webhooks.deleteMany'),
	'webhooks.get': judgemeSchemaEntry('webhooks.get'),
	'webhooks.list': judgemeSchemaEntry('webhooks.list'),
	'webhooks.update': judgemeSchemaEntry('webhooks.update'),
	'widgets.countAllReviews': judgemeSchemaEntry('widgets.countAllReviews'),
	'widgets.countShopReviews': judgemeSchemaEntry('widgets.countShopReviews'),
	'widgets.getAllReviewsPage': judgemeSchemaEntry('widgets.getAllReviewsPage'),
	'widgets.getAllReviewsRating': judgemeSchemaEntry(
		'widgets.getAllReviewsRating',
	),
	'widgets.getFeaturedCarousel': judgemeSchemaEntry(
		'widgets.getFeaturedCarousel',
	),
	'widgets.getPreviewBadge': judgemeSchemaEntry('widgets.getPreviewBadge'),
	'widgets.getProductReviews': judgemeSchemaEntry('widgets.getProductReviews'),
	'widgets.getReviewsTab': judgemeSchemaEntry('widgets.getReviewsTab'),
	'widgets.getSettings': judgemeSchemaEntry('widgets.getSettings'),
	'widgets.getShopReviewsRating': judgemeSchemaEntry(
		'widgets.getShopReviewsRating',
	),
	'widgets.getVerifiedBadge': judgemeSchemaEntry('widgets.getVerifiedBadge'),
	'widgets.renderHtml': judgemeSchemaEntry('widgets.renderHtml'),
} satisfies RequiredPluginEndpointSchemas<typeof judgemeEndpointsNested>;

export const judgemeEndpointMeta = {
	'privateReplies.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create. Judge.me POST /private_replies.',
	},
	'replies.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create. Judge.me POST /replies.',
	},
	'reviewRequests.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send a manual review request. Judge.me POST /api/orders/send_manual_review_request.',
	},
	'reviewers.get': {
		riskLevel: 'read',
		description: 'Get. Judge.me GET /reviewers/{id}.',
	},
	'reviewers.requestData': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Data Request. Judge.me POST /reviewers/data_request.',
	},
	'reviewers.update': {
		riskLevel: 'write',
		description: 'Update. Judge.me PUT /reviewers/{id}.',
	},
	'reviews.count': {
		riskLevel: 'read',
		description: 'Count. Judge.me GET /reviews/count.',
	},
	'reviews.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create. Judge.me POST /reviews.',
	},
	'reviews.get': {
		riskLevel: 'read',
		description: 'Get. Judge.me GET /reviews/{id}.',
	},
	'reviews.list': {
		riskLevel: 'read',
		description: 'Index. Judge.me GET /reviews.',
	},
	'reviews.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update. Judge.me PUT /reviews/{id}.',
	},
	'settings.get': {
		riskLevel: 'read',
		description: 'Index. Judge.me GET /settings.',
	},
	'shops.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Uninstall shop from Judge.me. Judge.me DELETE /shops.',
	},
	'shops.get': {
		riskLevel: 'read',
		description: "Get current shop's info. Judge.me GET /shops/info.",
	},
	'shops.update': {
		riskLevel: 'write',
		description: 'Update current shop. Judge.me PUT /shops.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description: 'Create. Judge.me POST /webhooks.',
	},
	'webhooks.createMany': {
		riskLevel: 'write',
		description: 'Bulk Create. Judge.me POST /webhooks/bulk_create.',
	},
	'webhooks.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete. Judge.me DELETE /webhooks.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get. Judge.me GET /webhooks/{id}.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'Index. Judge.me GET /webhooks.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description: 'Update. Judge.me PUT /webhooks/{id}.',
	},
	'widgets.countAllReviews': {
		riskLevel: 'read',
		description:
			'Total number of all reviews. Judge.me GET /widgets/all_reviews_count.',
	},
	'widgets.countShopReviews': {
		riskLevel: 'read',
		description:
			'Total number of shop-level reviews. Judge.me GET /widgets/shop_reviews_count.',
	},
	'widgets.getAllReviewsPage': {
		riskLevel: 'read',
		description: 'All Reviews Page. Judge.me GET /widgets/all_reviews_page.',
	},
	'widgets.getAllReviewsRating': {
		riskLevel: 'read',
		description:
			'Average rating of all reviews. Judge.me GET /widgets/all_reviews_rating.',
	},
	'widgets.getFeaturedCarousel': {
		riskLevel: 'read',
		description:
			'Featured Reviews Carousel. Judge.me GET /widgets/featured_carousel.',
	},
	'widgets.getPreviewBadge': {
		riskLevel: 'read',
		description: 'Product Preview Badge. Judge.me GET /widgets/preview_badge.',
	},
	'widgets.getProductReviews': {
		riskLevel: 'read',
		description: 'Product Review Widget. Judge.me GET /widgets/product_review.',
	},
	'widgets.getReviewsTab': {
		riskLevel: 'read',
		description: 'Floating Reviews Tab. Judge.me GET /widgets/reviews_tab.',
	},
	'widgets.getSettings': {
		riskLevel: 'read',
		description: 'Widget settings of the shop. Judge.me GET /widgets/settings.',
	},
	'widgets.getShopReviewsRating': {
		riskLevel: 'read',
		description:
			'Average rating of shop-level reviews. Judge.me GET /widgets/shop_reviews_rating.',
	},
	'widgets.getVerifiedBadge': {
		riskLevel: 'read',
		description:
			'Verified Reviews Count Badge. Judge.me GET /widgets/verified_badge.',
	},
	'widgets.renderHtml': {
		riskLevel: 'read',
		description: 'Miracle HTML 🪄. Judge.me GET /widgets/html_miracle.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof judgemeEndpointsNested>;
