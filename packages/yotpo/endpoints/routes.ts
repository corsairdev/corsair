export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields, by path. */
	tells?: readonly string[];
	/** What a finished change answers: a field by its path, and its value, or several with | between them. One is enough. */
	says?: Readonly<Record<string, string>>;
	/** What a refusal looks like in a reply that seems fine, by path and value, and what it means. */
	fails?: Readonly<{ when: Readonly<Record<string, string>>; say: string }>;
	/** The list a finished delete answers with, empty or not, by path. */
	emptied?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** Fields of the body that hold a file. The body goes out as a multipart form. */
	files?: readonly string[];
	/** The body goes out as application/x-www-form-urlencoded. Lists are joined by commas. */
	urlencoded?: true;
	/** Public data goes out without a key, and loyalty calls take the key of that
	 * program. All others use the access token of the store. */
	auth?: 'none' | 'loyalty';
	/** The name this route has for the store ID, in the body or in the query. */
	appKey?: 'appkey' | 'app_key';
	appQuery?: 'app_key';
	/** Fields where null means that there is none. They are left out of the request. */
	nullOut?: readonly string[];
	/** The reply is a file. */
	binary?: true;
	/** The name of that file when the vendor gives none. */
	filename?: string;
};

export const routes = {
	'products.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/products',
		query: ['page_info', 'limit', 'external_ids', 'handles'],
		riskLevel: 'read',
		description:
			'List the products Yotpo has for the store. Filter by your own product IDs to find the Yotpo ID that an update needs.',
		csv: ['external_ids', 'handles'],
	},
	'products.get': {
		method: 'GET',
		path: '/core/v3/stores/:store/products/{yotpo_product_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one product by its Yotpo ID.',
	},
	'products.create': {
		method: 'POST',
		path: '/core/v3/stores/:store/products',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a product to the catalog that Yotpo keeps. Yotpo has no way to delete it again, only to mark it as discontinued. An external_id that is in use is refused. It does not add anything to the shop itself.',
		tells: ['product.yotpo_id'],
	},
	'products.update': {
		method: 'PATCH',
		path: '/core/v3/stores/:store/products/{yotpo_product_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a product in the catalog that Yotpo keeps. Fields you leave out stay. A new group_name makes the product share its reviews with that group, and an empty one takes it out. A product that is discontinued or on the blocklist gets no review requests and leaves the widgets. The shop itself is not changed.',
		empty: true,
	},
	'variants.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/products/{yotpo_product_id}/variants',
		query: ['page_info', 'limit', 'external_ids'],
		riskLevel: 'read',
		description: 'List the variants of a product.',
		csv: ['external_ids'],
	},
	'variants.get': {
		method: 'GET',
		path: '/core/v3/stores/:store/products/{yotpo_product_id}/variants/{yotpo_variant_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one variant of a product.',
	},
	'variants.create': {
		method: 'POST',
		path: '/core/v3/stores/:store/products/{yotpo_product_id}/variants',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a variant, such as a colour or size, to a product in the Yotpo catalog. Yotpo has no way to delete it again.',
		tells: ['variant.yotpo_id'],
	},
	'variants.update': {
		method: 'PATCH',
		path: '/core/v3/stores/:store/products/{yotpo_product_id}/variants/{yotpo_variant_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a variant in the Yotpo catalog. Fields you leave out stay. A discontinued variant gets no review requests and leaves the widgets.',
		empty: true,
	},
	'collections.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/collections',
		query: ['page_info', 'limit', 'external_ids', 'names'],
		riskLevel: 'read',
		description: 'List the product collections.',
		csv: ['external_ids', 'names'],
	},
	'collections.listForProduct': {
		method: 'GET',
		path: '/core/v3/stores/:store/products/{yotpo_product_id}/collections',
		query: ['page_info', 'limit'],
		riskLevel: 'read',
		description: 'List the collections a product is in.',
	},
	'collections.listProducts': {
		method: 'GET',
		path: '/core/v3/stores/:store/collections/{yotpo_collection_id}/products',
		query: ['page_info', 'limit'],
		riskLevel: 'read',
		description: 'List the products in a collection.',
	},
	'collections.create': {
		method: 'POST',
		path: '/core/v3/stores/:store/collections',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a product collection in Yotpo. Yotpo has no way to delete it again.',
		tells: ['collection.yotpo_id'],
	},
	'collections.update': {
		method: 'PATCH',
		path: '/core/v3/stores/:store/collections/{yotpo_collection_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a collection.',
		empty: true,
	},
	'collections.addProduct': {
		method: 'POST',
		path: '/core/v3/stores/:store/collections/{yotpo_collection_id}/products',
		query: [],
		riskLevel: 'write',
		description: 'Add a product to a collection, by your own product ID.',
		empty: true,
	},
	'collections.removeProduct': {
		method: 'DELETE',
		path: '/core/v3/stores/:store/collections/{yotpo_collection_id}/products',
		query: [],
		riskLevel: 'write',
		description:
			'Take a product out of a collection, by your own product ID. The product stays in the catalog.',
		empty: true,
	},
	'orders.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/orders',
		query: [
			'page_info',
			'limit',
			'external_ids',
			'order_date_min',
			'order_date_max',
		],
		riskLevel: 'read',
		description:
			'List the orders Yotpo has for the store, with their customers and line items. The dates need a time, such as 2027-01-04T00:00:00Z.',
		csv: ['external_ids'],
	},
	'orders.get': {
		method: 'GET',
		path: '/core/v3/stores/:store/orders/{yotpo_order_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one order by its Yotpo ID.',
	},
	'orders.create': {
		method: 'POST',
		path: '/core/v3/stores/:store/orders',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send an order to Yotpo. Once the order has a fulfillment with the status success, Yotpo can email the customer a review request, unless custom_properties.suppress_review_request is "true". The products in it have to be in the catalog already. An order cannot be deleted. It earns no loyalty points: loyaltyOrders.create does that.',
		tells: ['order.yotpo_id'],
	},
	'orders.update': {
		method: 'PATCH',
		path: '/core/v3/stores/:store/orders/{yotpo_order_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an order in Yotpo. Fields you leave out stay. Once the order has a fulfillment with the status success, Yotpo can email the customer a review request, unless custom_properties.suppress_review_request is "true". Every fulfillment in it needs external_id, status and fulfillment_date.',
		empty: true,
	},
	'orders.record': {
		method: 'POST',
		path: '/core/v3/stores/:store/register_purchase',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send an order with its customer, products and fulfillments in one go. Products that Yotpo does not know yet are created. Once the order has a fulfillment with the status success, Yotpo can email the customer a review request, unless custom_properties.suppress_review_request is "true". Neither the order nor the products can be deleted. Only set accepts_sms_marketing or accepts_email_marketing to true for a customer who agreed.',
		empty: true,
	},
	'fulfillments.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/orders/{yotpo_order_id}/fulfillments',
		query: ['page_info', 'limit', 'external_ids'],
		riskLevel: 'read',
		description: 'List the fulfillments of an order.',
		csv: ['external_ids'],
	},
	'fulfillments.get': {
		method: 'GET',
		path: '/core/v3/stores/:store/orders/{yotpo_order_id}/fulfillments/{yotpo_fulfillment_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one fulfillment of an order.',
	},
	'fulfillments.create': {
		method: 'POST',
		path: '/core/v3/stores/:store/orders/{yotpo_order_id}/fulfillments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record that items of an order were sent. With the status success, Yotpo can email the customer a review request. To record one without an email, first set custom_properties.suppress_review_request to "true" on its order with orders.update.',
		tells: ['fulfillment.yotpo_id'],
	},
	'fulfillments.update': {
		method: 'PATCH',
		path: '/core/v3/stores/:store/orders/{yotpo_order_id}/fulfillments/{yotpo_fulfillment_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the status, date or shipment details of a fulfillment. With the status success, Yotpo can email the customer a review request. To record one without an email, first set custom_properties.suppress_review_request to "true" on its order with orders.update.',
		empty: true,
	},
	'customers.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/customers',
		query: [
			'page_info',
			'limit',
			'external_ids',
			'expand',
			'email',
			'phone_number',
			'updated_at_min',
		],
		riskLevel: 'read',
		description:
			'List the customers Yotpo has for the store, or find one by email, phone number or your own customer ID. A new customer shows up after about a minute.',
		csv: ['external_ids'],
	},
	'customers.save': {
		method: 'PATCH',
		path: '/core/v3/stores/:store/customers',
		query: [],
		riskLevel: 'destructive',
		description:
			"Create a customer, or change the one that has this external_id or email already. Give one of the two: a phone number alone is refused. The API has no way to delete a customer. The account's automations may message the customer.",
		empty: true,
	},
	'segments.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/profile_groups',
		query: ['include_profile_groups'],
		riskLevel: 'read',
		description: 'List the customer segments and imported lists.',
	},
	'segments.get': {
		method: 'GET',
		path: '/core/v3/stores/:store/profile_groups/{profile_group_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one customer segment with its size. Deleted and draft segments are returned too, so look at the status.',
	},
	'reviews.list': {
		method: 'GET',
		path: '/v1/apps/:store/reviews',
		query: [
			'since_id',
			'since_date',
			'since_updated_at',
			'count',
			'page',
			'deleted',
			'source',
			'user_reference',
			'id',
		],
		riskLevel: 'read',
		description:
			'List the reviews of the store with the email address of each reviewer. Without deleted only published ones come back. The newest can be missing for about an hour. A page holds up to 100, set with count.',
	},
	'reviews.get': {
		method: 'GET',
		path: '/reviews/{review_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one review by its ID, with the reply of the store.',
	},
	'reviews.listForUser': {
		method: 'GET',
		path: '/products/:store/yotpo_global_reviews/reviews.json',
		query: [
			'user_reference',
			'since_id',
			'since_date',
			'since_updated_at',
			'count',
			'page',
		],
		riskLevel: 'read',
		description:
			'List the reviews of one person by the reference your own system uses for them. This needs a premium plan of Yotpo.',
		auth: 'none',
	},
	'reviews.create': {
		method: 'POST',
		path: '/v1/widget/reviews',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send in a review that a real customer wrote, such as one from your own form. Yotpo emails that customer to verify it, and it can be published in the shop. There is no call to delete a review. It is saved as an anonymous reviewer. It returns a token for reviews.addImages.',
		appKey: 'appkey',
		says: { code: '200' },
		auth: 'none',
	},
	'reviews.addImages': {
		method: 'POST',
		path: '/images/process',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add up to 4 pictures to a review that reviews.create just sent in. Yotpo writes 3 in one place and 4 in another. They can be shown in the shop.',
		says: { code: '200' },
		auth: 'none',
	},
	'reviews.getMetadata': {
		method: 'GET',
		path: '/v1/apps/:store/reviews/{review_id}/metadata',
		query: [],
		riskLevel: 'read',
		description:
			'Read what is stored about the order, customer and product behind a review.',
	},
	'reviews.addMetadata': {
		method: 'POST',
		path: '/v1/apps/:store/reviews/{review_id}/metadata',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add details about the order, customer or product to a review. They cannot be removed later. Yotpo works on it in the background: done means accepted, and it takes up to 6 hours to show.',
		says: { 'status.code': '200' },
	},
	'reviews.updateMetadata': {
		method: 'PUT',
		path: '/v1/apps/:store/reviews/{review_id}/metadata',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change details about the order, customer or product of a review. The old value is lost, and nothing can be removed. Yotpo works on it in the background: done means accepted, and it takes up to 6 hours to show.',
		says: { 'status.code': '200' },
	},
	'reviews.setIncentivized': {
		method: 'PUT',
		path: '/v1/apps/:store/reviews/incentivized_badge',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark reviews as given in return for a reward, or not. Shoppers see this as a badge. Up to 5,000 reviews in one call. Reviews that were not changed are listed in errors.',
		says: { 'status.code': '200' },
	},
	'reviews.getFilterValues': {
		method: 'GET',
		path: '/v1/order/:store/{product_id}/orders.json',
		query: ['order_metadata_fields'],
		riskLevel: 'read',
		description:
			'List the values shoppers can filter the reviews of a product by, such as sizes or countries. Name the fields you want, or nothing comes back.',
		json: ['order_metadata_fields'],
		auth: 'none',
	},
	'reviews.getSummary': {
		method: 'GET',
		path: '/reviews/v3/stores/:store/products/{productId}/reviews_summary',
		query: [],
		riskLevel: 'read',
		description:
			"Read the summary that Yotpo's AI wrote of the reviews of a product. The fields are empty when there is none, or when the product ID is not known.",
	},
	'reviews.getMetrics': {
		method: 'GET',
		path: '/v1/atlas/stores/:store/store_metrics',
		query: [],
		riskLevel: 'read',
		description:
			'Read the review scores of the store for the last 30, 90 and 365 days and for all time, each next to the range of similar stores. Yotpo works them out once a day. Percentages run from 0 to 100.',
	},
	'reviews.listOpportunities': {
		method: 'GET',
		path: '/v1/atlas/stores/:store/opportunities',
		query: [],
		riskLevel: 'read',
		description:
			'List what Yotpo suggests to improve the review scores, and what is marked as done.',
	},
	'reviews.markOpportunity': {
		method: 'PUT',
		path: '/v1/atlas/stores/:store/opportunities',
		query: [],
		riskLevel: 'write',
		description:
			'Mark a suggestion as done or not done. This only records it and turns nothing on.',
		empty: true,
	},
	'storefront.listProductReviews': {
		method: 'GET',
		path: '/v3/storefront/store/:store/product/{productId}/reviews',
		query: ['page', 'perPage', 'sort', 'direction', 'lang'],
		riskLevel: 'read',
		description:
			'List the published reviews of a product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.searchProductReviews': {
		method: 'POST',
		path: '/v3/storefront/store/:store/product/{productId}/reviews',
		query: ['page', 'perPage', 'sort', 'direction', 'lang'],
		riskLevel: 'read',
		description:
			'Search the published reviews of a product by text, stars, topic, country or other filters. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.listStoreReviews': {
		method: 'GET',
		path: '/v3/storefront/store/:store/reviews',
		query: ['page', 'perPage', 'sort', 'direction', 'lang'],
		riskLevel: 'read',
		description:
			'List every published review of the store, for products and the shop itself. This is what shoppers see, up to 3 hours old.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.searchStoreReviews': {
		method: 'POST',
		path: '/v3/storefront/store/:store/reviews',
		query: ['page', 'perPage', 'sort', 'direction', 'lang'],
		riskLevel: 'read',
		description:
			'Search all published reviews of the store by text, stars, topic, country or other filters. This is what shoppers see, up to 3 hours old.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.listTopProductReviews': {
		method: 'GET',
		path: '/v3/storefront/store/:store/product/{productId}/top_reviews',
		query: ['reviewType'],
		riskLevel: 'read',
		description:
			'List the reviews of a product that Yotpo ranks highest. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.listTopStoreReviews': {
		method: 'GET',
		path: '/v3/storefront/store/:store/top_reviews',
		query: ['reviewType'],
		riskLevel: 'read',
		description:
			'List the reviews of the store that Yotpo ranks highest. This is what shoppers see, up to 3 hours old.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.listRatings': {
		method: 'GET',
		path: '/v3/storefront/stores/:store/ratings',
		query: ['perPage', 'page'],
		riskLevel: 'read',
		description:
			'List the average stars and the number of reviews of every product, 10 products at most on a page. This is what shoppers see, up to 3 hours old.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.getProductRating': {
		method: 'GET',
		path: '/v3/storefront/store/:store/product/{productId}/ratings',
		query: [],
		riskLevel: 'read',
		description:
			'Read the average stars and the number of reviews of one product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.getStarDistribution': {
		method: 'GET',
		path: '/v1/star_distribution/store/:store/product/{productId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read how many published reviews a product has for each number of stars. A product that Yotpo does not know gives zeros.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.getProductData': {
		method: 'GET',
		path: '/v3/storefront/stores/:store/products/{productId}/productData',
		query: ['include', 'lang'],
		riskLevel: 'read',
		description:
			'Read review data of a product by block, such as topics, countries, custom questions or the AI summary. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.getProductFilters': {
		method: 'GET',
		path: '/v3/storefront/store/:store/product/{productId}/productFilters',
		query: ['lang'],
		riskLevel: 'read',
		description:
			'List the filters shoppers can use on the reviews of a product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.listTopics': {
		method: 'POST',
		path: '/v1/topic/:store/topics.json',
		query: [],
		riskLevel: 'read',
		description:
			'List the topics that reviews of a product mention most. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.listReviewMedia': {
		method: 'GET',
		path: '/v3/storefront/stores/:store/products/{productId}/reviewsMedia',
		query: ['page', 'perPage'],
		riskLevel: 'read',
		description:
			'List the photos and videos that came with the reviews of a product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.makeRichSnippet': {
		method: 'POST',
		path: '/v3/rich_snippets/store_id/:store/product_id/{productId}',
		query: [],
		riskLevel: 'read',
		description:
			'Make the schema.org markup with the stars of a product, for search engines. Nothing is saved.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.getReviewMarkup': {
		method: 'GET',
		path: '/v1/stores/:store/products/{product_id}/llm-schema',
		query: [],
		riskLevel: 'read',
		description:
			'Read the reviews of a product as HTML to put into the page, so that search engines and AI crawlers can read them. A product that Yotpo does not know gives HTML without reviews.',
		accept: 'text/html',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.listPromotedProducts': {
		method: 'GET',
		path: '/v3/storefront/store/:store/promoted_products',
		query: [],
		riskLevel: 'read',
		description:
			'List the products that Yotpo promotes for the store. This is what shoppers see, up to 3 hours old.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.listPromotedForProduct': {
		method: 'GET',
		path: '/v3/storefront/store/:store/product/{productId}/promoted_products',
		query: ['algoType'],
		riskLevel: 'read',
		description:
			'List the products that Yotpo shows on the page of a product. This is what shoppers see, up to 3 hours old. A product ID that Yotpo does not know gives an empty result, not an error.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.listGalleryMedia': {
		method: 'GET',
		path: '/v3/storefront/stores/:store/widget_instance_id/{widgetInstanceId}/sorted_media',
		query: ['source_album_id', 'external_product_id', 'size', 'offset'],
		riskLevel: 'read',
		description:
			'List the photos and videos of a gallery on the site, in the order the store set. Give source_album_id for a gallery of its own or external_product_id for a product gallery.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'storefront.getGalleryItem': {
		method: 'GET',
		path: '/v3/storefront/stores/:store/album_media/{albumMediaId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one photo or video of a gallery.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'questions.list': {
		method: 'GET',
		path: '/apps/:store/questions.json',
		query: ['status_type'],
		riskLevel: 'read',
		description:
			'List the questions shoppers asked, with their answers. status_type new gives only the ones without an approved answer. Compare the number of questions with total_questions: Yotpo documents no way to page through them.',
	},
	'questions.listForProduct': {
		method: 'GET',
		path: '/products/:store/{sku}/questions',
		query: ['page', 'count'],
		riskLevel: 'read',
		description:
			'List the questions about a product with their public answers.',
		auth: 'none',
	},
	'questions.count': {
		method: 'GET',
		path: '/products/:store/{sku}/qna_bottomline',
		query: [],
		riskLevel: 'read',
		description: 'Count the questions and answers of a product.',
		auth: 'none',
	},
	'questions.listAnswered': {
		method: 'GET',
		path: '/v1/widget/:store/products/{product_id}/questions',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the answered questions of a product as the site shows them, newest first.',
		host: 'https://api-cdn.yotpo.com',
		auth: 'none',
	},
	'questions.create': {
		method: 'POST',
		path: '/questions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send in a question for a shopper without a confirmation email to them. It can be published on the product page. There is no call to delete it.',
		appKey: 'appkey',
		says: { 'status.code': '200' },
	},
	'questions.createAndEmail': {
		method: 'POST',
		path: '/questions/send_confirmation_mail',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send in a question for a shopper. Yotpo emails them to confirm it. The limit is 100 an hour and 500 a day.',
		appKey: 'appkey',
		says: { 'status.code': '200' },
		auth: 'none',
	},
	'questions.answer': {
		method: 'POST',
		path: '/questions/{question_id}/answers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Answer a question as the store. With public true the answer shows on the product page. With public false Yotpo only emails it to the customer who asked.',
		says: { 'status.code': '200' },
	},
	'questions.archive': {
		method: 'POST',
		path: '/questions/archive',
		query: [],
		riskLevel: 'write',
		description:
			'Take questions off the list of new ones, or put them back with archive false. The site does not change: a question with a public answer keeps showing. Without sync the change runs in the background and a wrong ID is not reported.',
		appKey: 'app_key',
		says: { 'status.code': '200' },
	},
	'media.list': {
		method: 'GET',
		path: '/v1/apps/:store/images/export',
		query: ['source', 'since', 'until', 'page', 'per_page', 'media_type'],
		riskLevel: 'read',
		description:
			'List photos and videos from customers by where they came from.',
	},
	'media.listAlbums': {
		method: 'GET',
		path: '/albums/:store',
		query: [],
		riskLevel: 'read',
		description: 'List the names and IDs of the custom albums.',
	},
	'media.listForAlbum': {
		method: 'GET',
		path: '/v1/widget/:store/albums/by_name',
		query: ['album_name', 'page', 'per_page', 'favorite'],
		riskLevel: 'read',
		description: 'List the photos and videos of a custom album, by its name.',
		auth: 'none',
	},
	'media.listForProduct': {
		method: 'GET',
		path: '/v1/widget/:store/albums/product/{product_id}',
		query: ['page', 'per_page', 'from_date', 'to_date', 'favorite'],
		riskLevel: 'read',
		description: 'List the photos and videos chosen for a product.',
		auth: 'none',
	},
	'media.importImages': {
		method: 'POST',
		path: '/v1/widget/:store/images/create_batch',
		query: [],
		riskLevel: 'destructive',
		description:
			'Import up to 8 pictures by their addresses, each with the name of the person who took it. More than 3 at a time need to be agreed with Yotpo support. They can be shown on the site. Yotpo has no call to delete them.',
		empty: true,
	},
	'media.importVideos': {
		method: 'POST',
		path: '/v1/media_upload/video_bulk_upload',
		query: [],
		riskLevel: 'destructive',
		description:
			'Import videos by their addresses. They can be shown on the site, and go into the albums and products you name. Yotpo has no call to delete them. It works in the background: media.listVideoErrors shows what failed.',
		appKey: 'app_key',
		hide: ['log_file', 'message'],
		tells: ['log_file'],
	},
	'media.listVideoErrors': {
		method: 'GET',
		path: '/v1/media_upload/errors',
		query: ['page', 'per_page', 'since', 'until'],
		riskLevel: 'read',
		description: 'List the videos whose import failed, and why.',
		appQuery: 'app_key',
	},
	'coupons.list': {
		method: 'GET',
		path: '/apps/:store/coupons/unique',
		query: [],
		riskLevel: 'read',
		description:
			'List the coupon codes that are ready for review request emails. Whoever has a code can use it.',
	},
	'coupons.upload': {
		method: 'POST',
		path: '/apps/:store/coupons/unique',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add up to 1,000 coupon codes that Yotpo gives to customers who write or share a review. The reply counts the codes it did not take.',
		says: { 'status.code': '200' },
	},
	'coupons.deleteAll': {
		method: 'POST',
		path: '/apps/:store/coupons/unique/delete',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete every coupon code of one coupon action. Customers get none until new ones are uploaded. It works in the background.',
		says: { 'status.code': '200' },
	},
	'emails.unsubscribe': {
		method: 'POST',
		path: '/apps/:store/unsubscribers/mass_create',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop some kinds of Yotpo emails to these addresses. Yotpo suggests 150 addresses in one call. With validate_data the reply lists the addresses it did not take.',
		says: { 'status.code': '200' },
	},
	'emails.resubscribe': {
		method: 'DELETE',
		path: '/apps/:store/unsubscribers/mass_delete',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send some kinds of Yotpo emails to these addresses again. People who unsubscribed themselves stay out. Only do this for people who agreed to it.',
		says: { 'status.code': '200' },
	},
	'reviewPages.getUrl': {
		method: 'GET',
		path: '/v1/reviews_me/url/:store/{product_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Get the address of the public review page of a product on reviews.me.',
		auth: 'none',
	},
	'reviewPages.checkSubdomain': {
		method: 'GET',
		path: '/apps/:store/subomain_check/{subdomain}',
		query: [],
		riskLevel: 'read',
		description:
			'Check whether a yotpo.me subdomain is free. mine means that the store has it.',
	},
	'syndication.listRetailers': {
		method: 'GET',
		path: '/v3/stores/:store/retailer-syndication/syndicated-accounts',
		query: [],
		riskLevel: 'read',
		description:
			'List the retailers that reviews are passed on to, such as Target or Walmart, with their status.',
	},
	'privacy.check': {
		method: 'GET',
		path: '/privacy/data/exists',
		query: ['email'],
		riskLevel: 'read',
		description:
			'Check whether Yotpo Reviews has data about an email address. Loyalty is not looked at: use loyaltyPrivacy.check.',
	},
	'privacy.emailShopperData': {
		method: 'GET',
		path: '/privacy/data',
		query: ['email'],
		riskLevel: 'destructive',
		description:
			"Have Yotpo collect the reviews, questions, orders and photos of a person and email them as a file to the address of the store's Yotpo account. The file is not returned here. Loyalty data is not in it.",
		says: { 'status.code': '200' },
	},
	'privacy.eraseShopper': {
		method: 'DELETE',
		path: '/privacy/data',
		query: [],
		riskLevel: 'destructive',
		description:
			'Erase the personal data of up to 100 people in Yotpo Reviews, for good. About a day later their Loyalty records are made anonymous too. unpublish true also takes their reviews off the site. all_stores true does it in every store of the organization. Wait 5 minutes between calls.',
		says: { 'status.code': '200' },
	},
	'webhookTargets.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/webhooks/targets',
		query: [],
		riskLevel: 'read',
		description:
			'List the addresses that can receive events. Only the host of each is shown.',
		maskUrls: ['webhook_targets.*.url'],
	},
	'webhookTargets.get': {
		method: 'GET',
		path: '/core/v3/stores/:store/webhooks/targets/{yotpo_target_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one address that can receive events. Only its host is shown.',
		maskUrls: ['webhook_target.url'],
	},
	'webhookTargets.create': {
		method: 'POST',
		path: '/core/v3/stores/:store/webhooks/targets',
		query: [],
		riskLevel: 'destructive',
		description:
			'Save an https address that can receive events. Nothing is sent before a subscription uses it. The same address again makes a second one. Yotpo does not sign its deliveries.',
		tells: ['webhook_target.yotpo_id'],
	},
	'webhookTargets.update': {
		method: 'PATCH',
		path: '/core/v3/stores/:store/webhooks/targets/{yotpo_target_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the address. Every subscription that uses it sends its events, with customer data, to the new one at once.',
		empty: true,
	},
	'webhookTargets.delete': {
		method: 'DELETE',
		path: '/core/v3/stores/:store/webhooks/targets/{yotpo_target_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an address. Yotpo refuses it while a subscription uses it.',
		empty: true,
	},
	'webhookFilters.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/webhooks/filters',
		query: [],
		riskLevel: 'read',
		description: 'List the saved choices of events.',
	},
	'webhookFilters.get': {
		method: 'GET',
		path: '/core/v3/stores/:store/webhooks/filters/{yotpo_filter_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one saved choice of events.',
	},
	'webhookFilters.create': {
		method: 'POST',
		path: '/core/v3/stores/:store/webhooks/filters',
		query: [],
		riskLevel: 'write',
		description:
			'Save a choice of events, such as review_create or swell/points/earned. Yotpo takes a misspelled name without a word, and then nothing is sent.',
		tells: ['webhook_filter.yotpo_id'],
	},
	'webhookFilters.update': {
		method: 'PATCH',
		path: '/core/v3/stores/:store/webhooks/filters/{yotpo_filter_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the events of a saved choice. Every subscription that uses it changes at once. Give the whole list.',
		empty: true,
	},
	'webhookFilters.delete': {
		method: 'DELETE',
		path: '/core/v3/stores/:store/webhooks/filters/{yotpo_filter_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a saved choice of events. Yotpo refuses it while a subscription uses it.',
		empty: true,
	},
	'webhookSubscriptions.list': {
		method: 'GET',
		path: '/core/v3/stores/:store/webhooks/subscriptions',
		query: [],
		riskLevel: 'read',
		description: 'List what is sent where.',
	},
	'webhookSubscriptions.get': {
		method: 'GET',
		path: '/core/v3/stores/:store/webhooks/subscriptions/{yotpo_subscription_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one webhook subscription.',
	},
	'webhookSubscriptions.create': {
		method: 'POST',
		path: '/core/v3/stores/:store/webhooks/subscriptions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send the events of a filter to a target. When active is true, the real events of the store, with customer data, go there at once. Yotpo does not sign its deliveries.',
		tells: ['webhook_subscription.yotpo_id'],
	},
	'webhookSubscriptions.update': {
		method: 'PATCH',
		path: '/core/v3/stores/:store/webhooks/subscriptions/{yotpo_subscription_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Pause or start a webhook subscription, or point it to another target or filter. Fields you leave out stay.',
		empty: true,
	},
	'webhookSubscriptions.delete': {
		method: 'DELETE',
		path: '/core/v3/stores/:store/webhooks/subscriptions/{yotpo_subscription_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop sending events and delete the webhook subscription. The target and the filter stay.',
		empty: true,
	},
	'loyaltyCustomers.get': {
		method: 'GET',
		path: '/api/v2/customers',
		query: [
			'customer_email',
			'customer_id',
			'pos_account_id',
			'phone_number',
			'country_iso_code',
			'with_referral_code',
			'with_history',
		],
		riskLevel: 'read',
		description:
			'Read a loyalty customer: points, purchases, tier and, if asked for, referral link and history. Give customer_email, customer_id, pos_account_id or phone_number.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyCustomers.listRecent': {
		method: 'GET',
		path: '/api/v2/customers/recent',
		query: ['page_info', 'per_page'],
		riskLevel: 'read',
		description: 'List the loyalty customers that changed in the last 7 days.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyCustomers.save': {
		method: 'POST',
		path: '/api/v2/customers',
		query: [],
		riskLevel: 'destructive',
		description:
			"Create a loyalty customer, or change the one with this email address. opted_in true signs them up for the loyalty program, so only send it when they agreed. null lets the settings of the store decide, which can sign them up. false keeps a new customer out. Yotpo does not say whether it also takes out one who is in already, so look with loyaltyCustomers.get first. tags replaces all their tags. Joining can earn points or rewards. The account's automations may message the customer.",
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyCustomers.setBirthday': {
		method: 'POST',
		path: '/api/v2/customer_birthdays',
		query: [],
		riskLevel: 'write',
		description:
			'Save the birthday of a customer, over the one that is stored. Give customer_email or customer_id. A birthday campaign can give them points or rewards on that day.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyCustomers.getAnniversary': {
		method: 'GET',
		path: '/api/v2/customer_anniversary',
		query: ['customer_email', 'campaign_id'],
		riskLevel: 'read',
		description: 'Read the anniversary that is stored for a customer.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyCustomers.setAnniversary': {
		method: 'POST',
		path: '/api/v2/customer_anniversary',
		query: [],
		riskLevel: 'write',
		description:
			'Save an anniversary of a customer, such as the day they joined, over the one that is stored. A campaign can give them points or rewards on that day.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyCustomers.deleteAnniversary': {
		method: 'DELETE',
		path: '/api/v2/customer_anniversary',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete the anniversary of a customer. They no longer get rewards for it.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyCustomers.listTags': {
		method: 'GET',
		path: '/api/v2/customer_tags',
		query: ['customer_email', 'customer_id'],
		riskLevel: 'read',
		description:
			'List the tags of a customer. Give customer_email or customer_id.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyCustomers.addTags': {
		method: 'PUT',
		path: '/api/v2/customer_tags/add',
		query: [],
		riskLevel: 'write',
		description:
			'Add up to 20 tags to a customer. Tags can decide which campaigns a customer takes part in. Give customer_email or customer_id.',
		emptied: 'added_tags',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyCustomers.removeTags': {
		method: 'PUT',
		path: '/api/v2/customer_tags/remove',
		query: [],
		riskLevel: 'write',
		description:
			'Take up to 20 tags off a customer. Tags can decide which campaigns a customer takes part in. Give customer_email or customer_id.',
		emptied: 'removed_tags',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyPoints.adjust': {
		method: 'POST',
		path: '/api/v2/points/adjust',
		query: [],
		riskLevel: 'destructive',
		description:
			"Add points to a customer, or take them away with a negative number. Give customer_email or customer_id. Points are worth money in the shop. It shows in the history the customer sees unless visible_to_customer is false. Nothing stops the balance from going below zero, so read it first with loyaltyCustomers.get. A second call counts again. A customer who is not in the program is refused. The account's automations may message the customer.",
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		tells: ['id'],
	},
	'loyaltyPoints.recordAction': {
		method: 'POST',
		path: '/api/v2/actions',
		query: [],
		riskLevel: 'destructive',
		description:
			"Record that a customer did something, such as filling in a survey. Give customer_email or customer_id. They get the points or rewards of the custom action campaign with this action_name, or reward_points in their place. Yotpo works on it in the background: done means accepted. loyaltyCustomers.get with with_history shows the result. The account's automations may message the customer.",
		tells: ['type', 'merchant_id'],
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyPoints.endActionTier': {
		method: 'PUT',
		path: '/api/v2/actions/cancel_all',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a VIP tier away from a customer who got it through an action. Give customer_email or customer_id.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyOrders.create': {
		method: 'POST',
		path: '/api/v2/orders',
		query: [],
		riskLevel: 'destructive',
		description:
			"Send an order to the loyalty program. The customer gets points or rewards for it, and a referral can be completed. Amounts are in cents. The order cannot be deleted: loyaltyOrders.refund takes points back. An order whose status is none of those in the settings of the store is accepted, but earns nothing until you send it again with one that is. A person Yotpo does not know becomes a customer. ignore_ip_ua true switches off the fraud checks on referrals. When you give customer, always give its tags, or the stored ones can be cleared. The account's automations may message the customer.",
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyOrders.refund': {
		method: 'POST',
		path: '/api/v2/refunds',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a refund of an order in the loyalty program, so that the customer loses the points for it. No money is paid back here. The amount is in cents. Compare it with the order first: Yotpo does not stop a refund that is larger. id is your own ID for this refund. Use the same one when you try again, because a new one takes the points again. Yotpo works on it in the background.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyCampaigns.list': {
		method: 'GET',
		path: '/api/v2/campaigns',
		query: ['with_status', 'customer_email', 'customer_id'],
		riskLevel: 'read',
		description:
			'List the ways customers can earn points now. with_status shows how far one customer is, and needs customer_email or customer_id.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyCampaigns.listLimited': {
		method: 'GET',
		path: '/loyalty/v3/stores/:store/campaigns',
		query: ['page', 'page_size', 'status', 'name', 'sort', 'order'],
		riskLevel: 'read',
		description:
			'List the points campaigns with an end, such as double points for a weekend. The first page is 0.',
	},
	'loyaltyCampaigns.getLimited': {
		method: 'GET',
		path: '/loyalty/v3/stores/:store/campaigns/{campaign_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one points campaign with an end, with the state of its customer list.',
	},
	'loyaltyRewards.list': {
		method: 'GET',
		path: '/api/v2/redemption_options',
		query: [
			'is_offline',
			'customer_email',
			'customer_id',
			'phone_number',
			'discount_type',
		],
		riskLevel: 'read',
		description: 'List the rewards customers can get for points.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyRewards.listIssued': {
		method: 'GET',
		path: '/v3/stores/:store/reward_instances',
		query: [
			'discount_type',
			'expiration_days',
			'used',
			'page_info',
			'per_page',
			'customer_email',
		],
		riskLevel: 'read',
		description:
			'List coupons that customers got as rewards, by kind and by whether they were used. Whoever has a code can use it. The first page needs discount_type, the next ones page_info in its place.',
		csv: ['discount_type'],
		host: 'https://loyalty.yotpo.com',
	},
	'loyaltyRewards.uploadCodes': {
		method: 'POST',
		path: '/api/v2/redemption_codes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add up to 10,000 coupon codes to a reward. Customers get one each time they redeem it. If one code appears twice or belongs to another reward, none is added. The API cannot take a code out again.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		tells: ['id'],
	},
	'loyaltyRewards.findCode': {
		method: 'GET',
		path: '/api/v2/redemption_codes',
		query: ['third_party_id', 'code'],
		riskLevel: 'read',
		description: 'Find out who redeemed a coupon, by code or third_party_id.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyRewards.redeem': {
		method: 'POST',
		path: '/api/v2/redemptions',
		query: [],
		riskLevel: 'destructive',
		description:
			"Spend points of a customer on a reward and get its coupon code. The points go at once, unless delay_points_deduction is true: then they go when an order with the code comes in, and the balance can go below zero. It makes a real coupon in the shop, which the API cannot delete. Give one of customer_email, phone_number, pos_account_id or customer_id. A reward that goes into a cart needs the shop's own integration: its token is left out here. The account's automations may message the customer.",
		hide: ['token'],
		fails: {
			when: { approved: 'false', code: 'pending', reward_text: 'pending' },
			say: 'No coupon was issued. The reward may have run out of codes. Read the balance with loyaltyCustomers.get, and do not redeem again before that',
		},
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		tells: ['id'],
	},
	'loyaltyRewards.approveCancellation': {
		method: 'POST',
		path: '/api/v2/redemptions/{point_redemption_id}/cancellation_completed',
		query: [],
		riskLevel: 'destructive',
		description:
			'Confirm that a redeemed coupon was cancelled, after Yotpo asked for it by webhook. The customer gets the points back. Make sure that the code no longer works in the shop first.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyRewards.markUsed': {
		method: 'PUT',
		path: '/v3/stores/:store/redemptions/mark_as_used',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark a coupon as used, such as one taken in a store. It cannot be undone and no points come back. delete_code true also tries to delete the code in the shop. When that fails, Yotpo still says it is done, so check there. Take id, reward_text as code, and customer_id from loyaltyRewards.listIssued.',
		host: 'https://loyalty.yotpo.com',
		empty: true,
	},
	'loyaltyRewards.getProductPoints': {
		method: 'GET',
		path: '/loyalty/v3/stores/:store/product_potential_earnings',
		query: ['product_id', 'price_in_cents'],
		riskLevel: 'read',
		description:
			'Work out how many points a product earns at a price in cents. Extra points of VIP tiers are not counted.',
		host: 'https://storefront.yotpo.com',
		auth: 'none',
	},
	'loyaltyRewards.getVariantPoints': {
		method: 'POST',
		path: '/loyalty/v3/stores/:store/product_potential_points',
		query: [],
		riskLevel: 'read',
		description:
			'Work out how many points each variant of a product earns. Extra points of VIP tiers are not counted. Nothing is saved.',
		host: 'https://storefront.yotpo.com',
		auth: 'none',
	},
	'loyaltyTiers.list': {
		method: 'GET',
		path: '/api/v2/vip_tiers',
		query: [],
		riskLevel: 'read',
		description:
			'List the VIP tiers with what a customer has to do to get in and to stay.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyTiers.getProgram': {
		method: 'GET',
		path: '/loyalty/v3/stores/:store/vip_tiers/programs/current',
		query: [],
		riskLevel: 'read',
		description:
			'Read the VIP program with its tiers, rules and rewards. loyaltyTiers.assign takes the tier IDs from here.',
	},
	'loyaltyTiers.getProgramStatus': {
		method: 'GET',
		path: '/loyalty/v3/stores/:store/vip_tiers/programs/current:status',
		query: [],
		riskLevel: 'read',
		description: 'Read whether the VIP program is active.',
	},
	'loyaltyTiers.assign': {
		method: 'POST',
		path: '/loyalty/v3/stores/:store/vip_tiers/customers/{customer_id}:push_to_tier',
		query: [],
		riskLevel: 'destructive',
		description:
			"Put a customer into a VIP tier by hand. AWARD_ENTRY_REWARDS also gives them the rewards for joining it. It lasts until planned_end_at, or without an end when that is null. The customer ID is the yotpo_customer_id from loyaltyCustomers.get. The account's automations may message the customer.",
		nullOut: ['planned_end_at'],
		says: { status: 'success' },
	},
	'referrals.listPrograms': {
		method: 'GET',
		path: '/loyalty/v3/stores/:store/referrals/programs',
		query: [],
		riskLevel: 'read',
		description: 'List the referral programs with the rewards for both sides.',
		host: 'https://storefront.yotpo.com',
		auth: 'none',
	},
	'referrals.getLink': {
		method: 'POST',
		path: '/api/v2/referral/referrer',
		query: [],
		riskLevel: 'write',
		description:
			'Get the referral link of a customer and who they referred. A person Yotpo does not know yet is saved as a new customer.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		tells: ['id'],
	},
	'referrals.sendInvites': {
		method: 'POST',
		path: '/api/v2/referral/share',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email a referral link to friends of a customer, in the name of that customer. Give email or customer_id for the customer. Only use addresses the customer gave for this.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyPrivacy.check': {
		method: 'GET',
		path: '/api/v2/privacy/data/exists',
		query: ['email'],
		riskLevel: 'read',
		description: 'Check whether Yotpo Loyalty has data about an email address.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
	},
	'loyaltyPrivacy.emailShopperData': {
		method: 'GET',
		path: '/api/v2/privacy/data',
		query: ['email'],
		riskLevel: 'destructive',
		description:
			'Have Yotpo collect the loyalty data of a person and email it as a file to the address of the Loyalty account. The file is not returned here.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
	'loyaltyPrivacy.anonymizeShopper': {
		method: 'DELETE',
		path: '/api/v2/privacy/data',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove the name, email address and phone number of a person from Yotpo Loyalty. It cannot be undone. all_stores true does it in every store of the organization.',
		host: 'https://loyalty.yotpo.com',
		auth: 'loyalty',
		empty: true,
	},
} as const satisfies Record<string, Route>;
