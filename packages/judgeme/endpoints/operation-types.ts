// Generated from Judge.me's OpenAPI spec (https://judge.me/api/docs.yaml,
// fetched 2026-12-08); judgeme-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type JudgeMeJsonValue =
	| null
	| boolean
	| number
	| string
	| JudgeMeJsonValue[]
	| { [key: string]: JudgeMeJsonValue | undefined };

export const JUDGEME_OPERATION_IDS = [
	'privateReplies.send',
	'replies.create',
	'reviewRequests.send',
	'reviewers.get',
	'reviewers.requestData',
	'reviewers.update',
	'reviews.count',
	'reviews.create',
	'reviews.get',
	'reviews.list',
	'reviews.update',
	'settings.get',
	'shops.delete',
	'shops.get',
	'shops.update',
	'webhooks.create',
	'webhooks.createMany',
	'webhooks.deleteMany',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'widgets.countAllReviews',
	'widgets.countShopReviews',
	'widgets.getAllReviewsPage',
	'widgets.getAllReviewsRating',
	'widgets.getFeaturedCarousel',
	'widgets.getPreviewBadge',
	'widgets.getProductReviews',
	'widgets.getReviewsTab',
	'widgets.getSettings',
	'widgets.getShopReviewsRating',
	'widgets.getVerifiedBadge',
	'widgets.renderHtml',
] as const;

export type JudgeMeOperationId = (typeof JUDGEME_OPERATION_IDS)[number];

export type JudgeMeRequestReviewerInput = {
	id: JudgeMeInternalIdInput;
	email: JudgeMeEmailInput;
	name: JudgeMePersonNameInput;
	phone?: JudgeMePhoneInput;
	accepts_marketing?: boolean;
	unsubscribed_at?: JudgeMeUnsubscribedAtInput;
} & {
	id?: JudgeMeExternalIdInput;
	tags?: JudgeMeTagsInput;
};

export type JudgeMeRequestWebhookInput = JudgeMeWebhookInput;

/** After a webhook consumer (i.e. a 3rd-party app) create a webhook in Judge.me with a `key` and a `url`, Judge.me will send a POST request to the webhook's `url` when an event associated with `key` happens. */
export type JudgeMeWebhookInput = {
	key: JudgeMeWebhookKeyInput;
	/** URL that receives the webhook */
	url: string;
};

export type JudgeMeEmailInput = string;

/** External (Shopify) ID of the resource. Note: this is NOT internal ID of Judge.me. */
export type JudgeMeExternalIdInput = number;

/** Judge.me internal ID of the resource. Note: this ID is from Judge.me internally. */
export type JudgeMeInternalIdInput = number;

export type JudgeMePersonNameInput = string;

export type JudgeMePhoneInput = string;

export type JudgeMeRatingInput = 1 | 2 | 3 | 4 | 5;

/** Comma-separated tags */
export type JudgeMeTagsInput = string;

/** The time when user has unsubscribed to marketing emails. Blank if user still subscribes. */
export type JudgeMeUnsubscribedAtInput = string;

export type JudgeMeWebhookKeyInput =
	| 'widget/settings/updated'
	| 'widget/review_widget/updated'
	| 'widget/preview_badge/updated'
	| 'widget/all_reviews_count/updated'
	| 'widget/all_reviews_rating/updated'
	| 'widget/shop_reviews_count/updated'
	| 'widget/shop_reviews_rating/updated'
	| 'widget/verified_badge/updated'
	| 'widget/all_reviews_page/updated'
	| 'widget/featured_carousel/updated'
	| 'widget/reviews_tab/updated'
	| 'widget/html_miracle/updated'
	| 'review/created'
	| 'review/updated'
	| 'review/created_fail';

export type JudgeMeWebhookUrlInput = string;

export type JudgeMeResponseReview = JudgeMeReview;

export type JudgeMeResponseReviewer = JudgeMeReviewer & {
	external_id?: JudgeMeExternalId | null;
};

export type JudgeMeResponseWebhook = {
	id?: JudgeMeInternalId | null;
	/** Number of consecutive times that Judge.me receives a non-200 response when sending the webhook. */
	failure_count?: number | null;
} & JudgeMeWebhook;

export type JudgeMeReview = {
	id?: JudgeMeInternalId | null;
	title?: string | null;
	body?: string | null;
	rating?: JudgeMeRating | null;
	pinned?: boolean | null;
	product_external_id?: JudgeMeExternalId | null;
	product_title?: string | null;
	product_handle?: string | null;
	reviewer?: JudgeMeResponseReviewer | null;
	/** Where the review originates. Some sources (e.g. email) determine if review is verified, while other sources (e.g. web) rely on on the **verified** attribute to determine if review is verified. In particular, a web review can be a verified review if its [verified… */
	source?: string | null;
	/** Curated status of the review. - ok: the review is published on the storefront - spam: the review is not published (note: it doesn't mean the review is spam.) - not-yet: the review is waiting to be curated. Note: In the case of not-yet, whether the review is published on storefront depends on… */
	curated?: string | null;
	/** Whether the review is archived and moved to the Archived tab in the Reviews dashboard. Note: whether a review is published on the storefront is determined by the **curated** attribute. An archived review is never published, so `hidden: true` always comes with `curated: "spam"`. */
	hidden?: boolean | null;
	/** Verified status of the review. Learn more about the meaning of each status [here](https://help.judge.me/en/articles/8403775-verified-status-of-judge-me-reviews). Reviews with the following status are considered verified reviews: `confirmed-buyer`, `buyer`, `verified-purchase`,… */
	verified?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	ip_address?: string | null;
	/** Whether or not the review contains published pictures. */
	has_published_pictures?: boolean | null;
	/** Whether or not the review contains published videos. */
	has_published_videos?: boolean | null;
	pictures?: Array<{
		hidden?: boolean | null;
		urls?: {
			/** URL of the review image */
			small?: string | null;
			/** URL of the review image */
			compact?: string | null;
			/** URL of the review image */
			huge?: string | null;
			/** Original URL of the review image */
			original?: string | null;
		} | null;
	}> | null;
};

export type JudgeMeReviewer = {
	id?: JudgeMeInternalId | null;
	email?: JudgeMeEmail | null;
	name?: JudgeMePersonName | null;
	phone?: JudgeMePhone | null;
	tags?: JudgeMeTagsArray | null;
	accepts_marketing?: boolean | null;
	unsubscribed_at?: JudgeMeUnsubscribedAt | null;
};

/** After a webhook consumer (i.e. a 3rd-party app) create a webhook in Judge.me with a `key` and a `url`, Judge.me will send a POST request to the webhook's `url` when an event associated with `key` happens. */
export type JudgeMeWebhook = {
	key?: JudgeMeWebhookKey | null;
	/** URL that receives the webhook */
	url?: string | null;
};

export type JudgeMeEmail = string;

/** External (Shopify) ID of the resource. Note: this is NOT internal ID of Judge.me. */
export type JudgeMeExternalId = number;

/** Judge.me internal ID of the resource. Note: this ID is from Judge.me internally. */
export type JudgeMeInternalId = number;

export type JudgeMePersonName = string;

export type JudgeMePhone = string;

export type JudgeMeRating = number;

export type JudgeMeShopDomain = string;

export type JudgeMeTagsArray = Array<string>;

/** The time when user has unsubscribed to marketing emails. Blank if user still subscribes. */
export type JudgeMeUnsubscribedAt = string;

export type JudgeMeWebhookKey = string;

export type JudgeMeOperationInputs = {
	'privateReplies.send': {
		review_id: JudgeMeInternalIdInput;
		/** To indicate whether to send email to reviewer. Default is true */
		send_private_email?: boolean;
		private_reply: {
			/** Email subject */
			email_subject: string;
			/** Email body */
			email_body: string;
		};
	};
	'replies.create': {
		review_id: JudgeMeInternalIdInput;
		/** To indicate whether to send email to reviewer. Default is `true` */
		send_reply_email?: boolean;
		reply: {
			/** Content of the reply */
			content: string;
		};
	};
	'reviewRequests.send': {
		reviewer_name: string;
		reviewer_email: string;
		shopify_product_id: string;
		product_handle: string;
		fulfilled_at: string;
		/** Optional send date in dd/mm/yyyy format. Blank uses the default schedule. */
		processed_at?: string;
		quantity: number;
	};
	'reviewers.get': {
		/** Judge.me internal ID of the Reviewer. Set to `-1` and use `external_id` or `email` param to find Reviewer by external (Shopify) ID or by email of the Reviewer. */
		id: number;
		/** External (Shopify) ID of the Reviewer. Note: this is NOT internal Reviewer ID of Judge.me. */
		external_id?: JudgeMeExternalIdInput;
		email?: JudgeMeEmailInput;
	};
	'reviewers.requestData': Record<string, never>;
	'reviewers.update': {
		/** Judge.me internal ID of the Reviewer. Set to `-1` and use `external_id` or `email` param to find Reviewer by external (Shopify) ID or by email of the Reviewer. */
		id: number;
		/** External (Shopify) ID of the Reviewer. Note: this is NOT internal Reviewer ID of Judge.me. */
		external_id?: JudgeMeExternalIdInput;
		email?: JudgeMeEmailInput;
		reviewer?: JudgeMeRequestReviewerInput;
	};
	'reviews.count': {
		/** Judge.me internal ID of the Reviewer */
		reviewer_id?: JudgeMeInternalIdInput;
		/** Judge.me internal ID of the Product */
		product_id?: JudgeMeInternalIdInput;
		/** Only include reviews with this rating */
		rating?: 1 | 2 | 3 | 4 | 5;
	};
	'reviews.create': {
		/** Domain of the shop */
		shop_domain: string;
		/** Platform of the shop */
		platform: 'shopify' | 'woocommerce' | 'bigcommerce';
		/** External (Shopify) ID of the Product. Note: this is NOT internal Product ID of Judge.me. If blank, the review is considered as a shop-level review. */
		id?: number;
		email: JudgeMeEmailInput;
		name: JudgeMePersonNameInput;
		/** How the `reviewers` want to show their name publicly. Default is showing full name. `Stores` can also choose how they want to display reviewer’s names in all reviews on their stores. When showing reviews, Judge.me will choose the most restrictive option between reviewer's option and store’s… */
		reviewer_name_format?: '' | 'last_initial' | 'all_initials' | 'anonymous';
		rating: JudgeMeRatingInput;
		title?: string;
		body: string;
		/** Answers to the shop's custom forms */
		cf_answers?: Array<{
			/** Judge.me ID of the custom form question */
			cf_question_id: number;
			/** The answer to the custom form question */
			value: string;
		}>;
		picture_urls?: Array<string>;
		/** IP address of the reviewer, used to display location of the review. If blank, Judge.me will use IP address that makes the API request */
		ip_addr?: string;
	};
	'reviews.get': {
		/** Judge.me internal ID of the Review */
		id: number;
	};
	'reviews.list': {
		/** For pagination */
		per_page?: number;
		/** For pagination */
		page?: number;
		/** Judge.me internal ID of the Reviewer */
		reviewer_id?: JudgeMeInternalIdInput;
		/** Judge.me internal ID of the Product */
		product_id?: JudgeMeInternalIdInput;
		/** Only include reviews with this rating */
		rating?: 1 | 2 | 3 | 4 | 5;
	};
	'reviews.update': {
		/** Judge.me internal ID of the Review */
		id: number;
		/** value is either ok or spam: ok is for publish reviews, spam is for hide review */
		curated?: string;
		/** Whether the review is archived (moved to the Archived tab in the Reviews dashboard). An archived review is never published on the storefront, so the two fields move together: - `hidden: true` on its own also sets **curated** to `spam`. - `curated: "ok"` on its own also sets **hidden** to… */
		hidden?: boolean;
	};
	'settings.get': {
		/** Array of keys of settings */
		'setting_keys[]'?: Array<string>;
	};
	'shops.delete': Record<string, never>;
	'shops.get': Record<string, never>;
	'shops.update': {
		body: string;
	};
	'webhooks.create': {
		webhook?: JudgeMeRequestWebhookInput;
	};
	'webhooks.createMany': {
		webhooks?: Array<JudgeMeRequestWebhookInput>;
	};
	'webhooks.deleteMany': {
		key?: JudgeMeWebhookKeyInput;
		url?: JudgeMeWebhookUrlInput;
	};
	'webhooks.get': {
		/** Judge.me internal ID of the Webhook */
		id: number;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.update': {
		/** Judge.me internal ID of the Webhook */
		id: number;
		webhook?: JudgeMeRequestWebhookInput;
	};
	'widgets.countAllReviews': Record<string, never>;
	'widgets.countShopReviews': Record<string, never>;
	'widgets.getAllReviewsPage': {
		/** For pagination */
		page?: number;
		/** Whether to show product reviews, or shop reviews, default to product reviews */
		review_type?: 'product-reviews' | 'shop-reviews';
	};
	'widgets.getAllReviewsRating': Record<string, never>;
	'widgets.getFeaturedCarousel': Record<string, never>;
	'widgets.getPreviewBadge': {
		handle?: string;
		/** External (Shopify) ID of the Product. Note: this is NOT internal Product ID of Judge.me. */
		external_id?: number;
		/** Judge.me internal ID of the Product */
		id?: JudgeMeInternalIdInput;
	};
	'widgets.getProductReviews': {
		handle?: string;
		/** External (Shopify) ID of the Product. Note: this is NOT internal Product ID of Judge.me. */
		external_id?: number;
		/** Judge.me internal ID of the Product */
		id?: JudgeMeInternalIdInput;
		/** For pagination */
		page?: number;
		/** For pagination */
		per_page?: number;
	};
	'widgets.getReviewsTab': {
		/** For pagination */
		page?: number;
		/** For pagination */
		per_page?: number;
		/** Whether to show product reviews, or shop reviews, default to product reviews */
		review_type?: 'product-reviews' | 'shop-reviews';
	};
	'widgets.getSettings': Record<string, never>;
	'widgets.getShopReviewsRating': Record<string, never>;
	'widgets.getVerifiedBadge': Record<string, never>;
	'widgets.renderHtml': Record<string, never>;
};

export type JudgeMeOperationOutputs = {
	'privateReplies.send': {
		/** Judge.me accepted the call; it answered with no body. */
		success: true;
	};
	'replies.create': {
		/** Judge.me accepted the call; it answered with no body. */
		success: true;
	};
	'reviewRequests.send': Record<string, JudgeMeJsonValue>;
	'reviewers.get': {
		reviewer?: JudgeMeResponseReviewer | null;
	};
	'reviewers.requestData': {
		/** Judge.me accepted the call; it answered with no body. */
		success: true;
	};
	'reviewers.update': {
		reviewer?: JudgeMeResponseReviewer | null;
	};
	'reviews.count': {
		count?: number | null;
	};
	'reviews.create': {
		/** Judge.me accepted the call; it answered with no body. */
		success: true;
	};
	'reviews.get': {
		review?: JudgeMeResponseReview | null;
	};
	'reviews.list': {
		current_page?: number | null;
		per_page?: number | null;
		reviews?: Array<JudgeMeResponseReview> | null;
	};
	'reviews.update': {
		message?: string | null;
	};
	'settings.get': {
		/** An key-value-pair object whose keys are setting keys, values are the value of each setting */
		settings?: Record<string, JudgeMeJsonValue> | null;
	};
	'shops.delete': JudgeMeJsonValue;
	'shops.get': JudgeMeJsonValue;
	'shops.update': JudgeMeJsonValue;
	'webhooks.create': {
		shop_id?: JudgeMeInternalId | null;
		shop_domain?: JudgeMeShopDomain | null;
		webhook?: JudgeMeResponseWebhook | null;
	};
	'webhooks.createMany': {
		/** Judge.me accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.deleteMany': Record<string, JudgeMeJsonValue>;
	'webhooks.get': {
		shop_id?: JudgeMeInternalId | null;
		shop_domain?: JudgeMeShopDomain | null;
		webhook?: JudgeMeResponseWebhook | null;
	};
	'webhooks.list': {
		shop_id?: JudgeMeInternalId | null;
		shop_domain?: JudgeMeShopDomain | null;
		webhooks?: Array<JudgeMeResponseWebhook> | null;
	};
	'webhooks.update': {
		shop_id?: JudgeMeInternalId | null;
		shop_domain?: JudgeMeShopDomain | null;
		webhook?: JudgeMeResponseWebhook | null;
	};
	'widgets.countAllReviews': JudgeMeJsonValue;
	'widgets.countShopReviews': JudgeMeJsonValue;
	'widgets.getAllReviewsPage': JudgeMeJsonValue;
	'widgets.getAllReviewsRating': JudgeMeJsonValue;
	'widgets.getFeaturedCarousel': JudgeMeJsonValue;
	'widgets.getPreviewBadge': {
		/** The response body as text. */
		text: string;
		/** The content type Judge.me answered with. */
		contentType: string | null;
	};
	'widgets.getProductReviews': {
		/** The response body as text. */
		text: string;
		/** The content type Judge.me answered with. */
		contentType: string | null;
	};
	'widgets.getReviewsTab': {
		/** The response body as text. */
		text: string;
		/** The content type Judge.me answered with. */
		contentType: string | null;
	};
	'widgets.getSettings': JudgeMeJsonValue;
	'widgets.getShopReviewsRating': JudgeMeJsonValue;
	'widgets.getVerifiedBadge': JudgeMeJsonValue;
	'widgets.renderHtml': JudgeMeJsonValue;
};
