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
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'shop.get': {
		method: 'GET',
		path: '/open-api/v1.0/shops/current',
		query: [],
		riskLevel: 'read',
		description: 'Read the connected shop: name, domain and status.',
	},
	'shop.getContactInfo': {
		method: 'GET',
		path: '/open-api/v1.0/shops/current/contact-info',
		query: [],
		riskLevel: 'read',
		description: 'Read the contact details of the shop.',
	},
	'shop.getProSubscription': {
		method: 'GET',
		path: '/open-api/v1.0/pro-subscription',
		query: [],
		riskLevel: 'read',
		description:
			'Read the Fourthwall Pro plan of the shop and how much of its limits is used.',
	},
	'shop.getPublicToken': {
		method: 'PUT',
		path: '/open-api/v1.0/public-token',
		query: [],
		riskLevel: 'write',
		description:
			'Get the public storefront token of the shop, or create one if there is none. It is meant for use in a browser.',
	},
	'dns.get': {
		method: 'GET',
		path: '/open-api/v1.0/dns',
		query: [],
		riskLevel: 'read',
		description:
			'Read the saved status of the DNS records for the shop domain.',
	},
	'dns.validate': {
		method: 'POST',
		path: '/open-api/v1.0/dns/validate',
		query: [],
		riskLevel: 'write',
		description:
			'Check the DNS records of the shop domain now and save their status. Fourthwall allows 20 of these a minute.',
	},
	'products.list': {
		method: 'GET',
		path: '/open-api/v1.0/products',
		query: ['page', 'size', 'search'],
		riskLevel: 'read',
		description:
			'List products, with their variants and prices. The first page is 0. Raise page until it reaches totalPages.',
	},
	'products.get': {
		method: 'GET',
		path: '/open-api/v1.0/products/{productId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one product with its variants, images and prices.',
	},
	'products.getInventory': {
		method: 'GET',
		path: '/open-api/v1.0/products/{productId}/inventory',
		query: [],
		riskLevel: 'read',
		description: 'Read the stock of each variant of a product.',
	},
	'products.create': {
		method: 'POST',
		path: '/open-api/v1.0/products',
		query: [],
		riskLevel: 'write',
		description:
			'Create a hidden product. A design product prints your artwork on a template, a digital product sells files, and a customization product uses a sketch from customizations.create. Fourthwall allows 5 of these a minute. Publish it with products.setState.',
	},
	'products.createAndPublish': {
		method: 'POST',
		path: '/open-api/v1.0/products',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a product and put it on sale in the shop right away. A design product prints your artwork on a template, a digital product sells files, and a customization product uses a sketch from customizations.create. Fourthwall allows 5 of these a minute.',
	},
	'products.setState': {
		method: 'PUT',
		path: '/open-api/v1.0/products/{productId}/state',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put a product on sale in the shop with PUBLIC, or take it off with HIDDEN.',
	},
	'products.setAvailability': {
		method: 'PUT',
		path: '/open-api/v1.0/products/{productId}/availability',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark a product as available or sold out. Buyers see this right away.',
	},
	'products.archive': {
		method: 'DELETE',
		path: '/open-api/v1.0/products/{productId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Archive a product. It leaves the shop and cannot be brought back.',
		empty: true,
	},
	'products.addImages': {
		method: 'POST',
		path: '/open-api/v1.0/products/{productId}/images',
		query: [],
		riskLevel: 'write',
		description:
			'Add images from the media library to a product. Upload them first with media.uploadImage. Buyers see them if the product is on sale.',
	},
	'products.removeImages': {
		method: 'DELETE',
		path: '/open-api/v1.0/products/{productId}/images',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove images from a product by their URLs.',
	},
	'products.removeDigitalFile': {
		method: 'DELETE',
		path: '/open-api/v1.0/products/{productId}/digital-files',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a file from a digital product, so buyers can no longer download it.',
	},
	'productTemplates.list': {
		method: 'GET',
		path: '/open-api/v1.0/product-templates/page/{page}',
		query: [],
		riskLevel: 'read',
		description:
			'List the blank products you can print on, 25 a page. The first page is 1.',
	},
	'productTemplates.get': {
		method: 'GET',
		path: '/open-api/v1.0/product-templates/{productId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read a blank product: colors, sizes, prices and the regions you can print on.',
	},
	'productTemplates.search': {
		method: 'GET',
		path: '/open-api/v1.0/product-templates/search/{query}/page/{page}',
		query: [],
		riskLevel: 'read',
		description:
			'Find blank products by name, brand, size, color or production method, 25 a page. The first page is 1.',
	},
	'productTemplates.searchFamilies': {
		method: 'GET',
		path: '/open-api/v1.0/product-templates/search-grouped/{query}/page/{page}',
		query: [],
		riskLevel: 'read',
		description:
			'Find blank products, with the production methods of one item grouped together. The first page is 1.',
	},
	'productTemplates.listByCategory': {
		method: 'GET',
		path: '/open-api/v1.0/product-templates/category/{category}/page/{page}',
		query: [],
		riskLevel: 'read',
		description:
			'List the blank products in a category, 25 a page. "Apparel" also matches "Apparel/T-Shirts". The first page is 1.',
	},
	'customizations.create': {
		method: 'POST',
		path: '/open-api/v1.0/customizations',
		query: [],
		riskLevel: 'write',
		description:
			'Put your artwork on a blank product and get preview images. Upload the artwork with media.uploadImage. Pass the ID to products.create. Fourthwall allows 5 of these a minute.',
	},
	'collections.list': {
		method: 'GET',
		path: '/open-api/v1.0/collections',
		query: ['page', 'size', 'search'],
		riskLevel: 'read',
		description:
			'List collections. The first page is 0. Raise page until it reaches totalPages.',
	},
	'collections.get': {
		method: 'GET',
		path: '/open-api/v1.0/collections/{collectionIdOrSlug}',
		query: [],
		riskLevel: 'read',
		description: 'Read a collection by its ID or slug.',
	},
	'collections.listProducts': {
		method: 'GET',
		path: '/open-api/v1.0/collections/{collectionId}/products',
		query: ['page', 'size', 'status'],
		riskLevel: 'read',
		description:
			'List the products in a collection. The first page is 0. Raise page until it reaches totalPages.',
	},
	'collections.create': {
		method: 'POST',
		path: '/open-api/v1.0/collections',
		query: [],
		riskLevel: 'write',
		description: 'Create a collection, with products if you give their IDs.',
	},
	'collections.update': {
		method: 'PUT',
		path: '/open-api/v1.0/collections/{collectionId}',
		query: [],
		riskLevel: 'write',
		description:
			'Edit the name or description of a collection. Use collections.setProducts for its products.',
	},
	'collections.setProducts': {
		method: 'PUT',
		path: '/open-api/v1.0/collections/{collectionId}/products',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace all the products in a collection. Products left out are removed from it.',
	},
	'collections.setAvailability': {
		method: 'PUT',
		path: '/open-api/v1.0/collections/{collectionId}/availability',
		query: [],
		riskLevel: 'destructive',
		description: 'Show or hide a collection in the shop.',
	},
	'orders.list': {
		method: 'GET',
		path: '/open-api/v1.0/order',
		query: [
			'page',
			'size',
			'email',
			'createdAfter',
			'createdBefore',
			'updatedAfter',
			'updatedBefore',
			'status',
		],
		riskLevel: 'read',
		description:
			'List orders, filtered by status, email or date. The first page is 0. Raise page until it reaches totalPages.',
		rename: {
			createdAfter: 'createdAt[gt]',
			createdBefore: 'createdAt[lt]',
			updatedAfter: 'updatedAt[gt]',
			updatedBefore: 'updatedAt[lt]',
		},
	},
	'orders.get': {
		method: 'GET',
		path: '/open-api/v1.0/order/{orderId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one order with its items, amounts and shipping.',
	},
	'orders.getByFriendlyId': {
		method: 'GET',
		path: '/open-api/v1.0/order/by-friendly-id/{friendlyId}',
		query: [],
		riskLevel: 'read',
		description: 'Read an order by the short ID the buyer sees.',
	},
	'orders.markDownloaded': {
		method: 'PUT',
		path: '/open-api/v1.0/order/{orderId}/downloaded',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark the files of a digital order as downloaded. If the order has no file and you give defaultFileUrl, the buyer gets that file.',
		empty: true,
	},
	'orders.markDownloadedByFriendlyId': {
		method: 'PUT',
		path: '/open-api/v1.0/order/by-friendly-id/{friendlyId}/downloaded',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark the files of a digital order as downloaded, by the short ID the buyer sees. If it has no file and you give defaultFileUrl, the buyer gets that file.',
		empty: true,
	},
	'fulfillments.create': {
		method: 'POST',
		path: '/open-api/v1.0/fulfillments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark items you ship yourself as sent, with a tracking number. The buyer is told.',
	},
	'carts.create': {
		method: 'POST',
		path: '/open-api/v1.0/carts',
		query: [],
		riskLevel: 'write',
		description:
			'Create a cart with items. The shopper pays at /cart/checkout?cartId= and the cart ID, on your shop domain.',
	},
	'carts.get': {
		method: 'GET',
		path: '/open-api/v1.0/carts/{cartId}',
		query: [],
		riskLevel: 'read',
		description: 'Read a cart by its ID.',
	},
	'externalOrders.list': {
		method: 'GET',
		path: '/open-api/v1.0/external-orders',
		query: [
			'page',
			'size',
			'externalSource',
			'externalOrderId',
			'status',
			'createdAfter',
			'createdBefore',
		],
		riskLevel: 'read',
		description:
			'List orders that were paid on another marketplace. The first page is 0. Raise page until it reaches totalPages.',
	},
	'externalOrders.get': {
		method: 'GET',
		path: '/open-api/v1.0/external-orders/{externalSource}/{externalOrderId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read an order from another marketplace, by the name of the marketplace and its order ID.',
	},
	'externalOrders.preview': {
		method: 'POST',
		path: '/open-api/v1.0/external-orders/validate',
		query: [],
		riskLevel: 'read',
		description:
			'Check that Fourthwall can make and ship an order from another marketplace, and what it will cost.',
	},
	'externalOrders.create': {
		method: 'POST',
		path: '/open-api/v1.0/external-orders',
		query: [],
		riskLevel: 'destructive',
		description:
			'Have Fourthwall make and ship an order that was paid on another marketplace. You are charged the production and shipping costs. Check them with externalOrders.preview first.',
	},
	'externalOrders.previewCancel': {
		method: 'GET',
		path: '/open-api/v1.0/external-orders/{externalSource}/{externalOrderId}/cancellation-summary',
		query: [],
		riskLevel: 'read',
		description:
			'Check whether an order from another marketplace can still be cancelled, and which shipments that affects.',
	},
	'externalOrders.cancel': {
		method: 'POST',
		path: '/open-api/v1.0/external-orders/{externalSource}/{externalOrderId}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancel an order from another marketplace and its shipments. This does not refund the buyer: do that on the marketplace.',
	},
	'promotions.list': {
		method: 'GET',
		path: '/open-api/v1.0/promotions',
		query: ['page', 'size', 'codes'],
		riskLevel: 'read',
		description:
			'List promotions, or find some by their codes. The first page is 0. Raise page until it reaches totalPages.',
	},
	'promotions.get': {
		method: 'GET',
		path: '/open-api/v1.0/promotions/{promotionId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one promotion.',
	},
	'promotions.create': {
		method: 'POST',
		path: '/open-api/v1.0/promotions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a discount for the shop or for memberships, with one code or several. Buyers can use it right away.',
	},
	'promotions.update': {
		method: 'PUT',
		path: '/open-api/v1.0/promotions/{promotionId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the limits, minimum order or products of a promotion, or start and end it with status. Fields left out keep their values.',
	},
	'donations.list': {
		method: 'GET',
		path: '/open-api/v1.0/donations',
		query: ['page', 'size'],
		riskLevel: 'read',
		description:
			'List donations. The first page is 0. Raise page until it reaches totalPages.',
	},
	'donations.get': {
		method: 'GET',
		path: '/open-api/v1.0/donations/{donationId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one donation.',
	},
	'thankYous.listContributions': {
		method: 'GET',
		path: '/open-api/v1.0/thank-you-contributions',
		query: ['page', 'size', 'state', 'search', 'minValue', 'containsMsg'],
		riskLevel: 'read',
		description:
			'List orders, donations and memberships you can send a thank-you for. The first page is 0. Raise page until it reaches totalPages.',
	},
	'thankYous.get': {
		method: 'GET',
		path: '/open-api/v1.0/thank-yous/{thankYouId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one thank-you.',
	},
	'mailingList.list': {
		method: 'GET',
		path: '/open-api/v1.0/mailing-list-entries',
		query: ['page', 'size'],
		riskLevel: 'read',
		description:
			'List the people who joined the mailing list. The first page is 0. Raise page until it reaches totalPages.',
	},
	'gifting.getConfig': {
		method: 'GET',
		path: '/open-api/v1.0/gifting/config',
		query: [],
		riskLevel: 'read',
		description: 'Read the rules for gifting products to a live chat.',
	},
	'gifting.setConfig': {
		method: 'PUT',
		path: '/open-api/v1.0/gifting/config',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the rules for gifting products to a live chat: on or off, entry time, shipping and products. Viewers see the change right away.',
	},
	'gifting.createCheckout': {
		method: 'POST',
		path: '/open-api/v1.0/gifting/checkout',
		query: [],
		riskLevel: 'write',
		description:
			'Create a checkout link for gifting a product to a live chat. Nothing is charged until someone pays.',
	},
	'gifting.getDraw': {
		method: 'GET',
		path: '/open-api/v1.0/gifting/draw/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read a gift draw with its winners.',
	},
	'gifting.finishDraw': {
		method: 'PUT',
		path: '/open-api/v1.0/gifting/draw/{id}/finish',
		query: [],
		riskLevel: 'destructive',
		description:
			'End a gift draw and pick the winners from the participants. The winners get their gifts.',
	},
	'gifting.getPurchase': {
		method: 'GET',
		path: '/open-api/v1.0/gift-purchase/{giftPurchaseId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one gift purchase. Fourthwall allows this only with an API user, not with a sign-in.',
	},
	'streaming.get': {
		method: 'GET',
		path: '/open-api/v1.0/streaming',
		query: [],
		riskLevel: 'read',
		description:
			'Read whether the shop counts as live on each streaming service.',
	},
	'streaming.start': {
		method: 'PUT',
		path: '/open-api/v1.0/streaming/start',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark the shop as live on a streaming service, which turns on live features for viewers.',
	},
	'streaming.end': {
		method: 'PUT',
		path: '/open-api/v1.0/streaming/end',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark the shop as no longer live on a streaming service, which turns off live features for viewers.',
	},
	'giveaways.create': {
		method: 'POST',
		path: '/open-api/v1.0/giveaways/giveaways',
		query: [],
		riskLevel: 'destructive',
		description: 'Start a giveaway of a product. The shop pays for the prizes.',
	},
	'giveaways.finish': {
		method: 'PUT',
		path: '/open-api/v1.0/giveaways/giveaways/{id}/finish/twitch',
		query: [],
		riskLevel: 'destructive',
		description: 'End a giveaway and pick the winners from the participants.',
	},
	'giveaways.setCheckoutOffer': {
		method: 'PUT',
		path: '/open-api/v1.0/giveaways/giveaway-checkout',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create or replace the giveaway offer that buyers see at checkout.',
		empty: true,
	},
	'giveaways.disableCheckoutOffer': {
		method: 'DELETE',
		path: '/open-api/v1.0/giveaways/giveaway-checkout',
		query: [],
		riskLevel: 'destructive',
		description: 'Turn off the giveaway offer at checkout.',
		empty: true,
	},
	'giveawayLinks.list': {
		method: 'GET',
		path: '/open-api/v1.0/giveaway-links/packages',
		query: [],
		riskLevel: 'read',
		description: 'List the packages of giveaway links.',
	},
	'giveawayLinks.get': {
		method: 'GET',
		path: '/open-api/v1.0/giveaway-links/packages/{packageId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read a package with its giveaway links. Anyone with a link can claim the product.',
	},
	'giveawayLinks.create': {
		method: 'POST',
		path: '/open-api/v1.0/giveaway-links',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create links that each give one product away for free. The shop pays when a link is claimed.',
	},
	'samples.getBalance': {
		method: 'GET',
		path: '/open-api/v1.0/samples/balance',
		query: [],
		riskLevel: 'read',
		description: 'Read how much sample credit the shop has left.',
	},
	'samples.createCheckout': {
		method: 'POST',
		path: '/open-api/v1.0/samples/checkout',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a checkout for product samples that uses the sample credit of the shop.',
	},
	'reports.list': {
		method: 'GET',
		path: '/open-api/v1.0/reports',
		query: [],
		riskLevel: 'read',
		description:
			'List the analytics reports, with their columns and time steps.',
	},
	'reports.get': {
		method: 'GET',
		path: '/open-api/v1.0/reports/{reportId}',
		query: ['from', 'to', 'aggregationTimezone', 'aggregationPrecision'],
		riskLevel: 'read',
		description: 'Read an analytics report for a date range.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/open-api/v1.0/webhooks',
		query: [],
		riskLevel: 'read',
		description: 'List webhooks.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/open-api/v1.0/webhooks/{webhookConfigurationId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one webhook.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/open-api/v1.0/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send events to an https address. They carry names, emails and orders. The signing key is in the shop settings under For developers.',
	},
	'webhooks.update': {
		method: 'PUT',
		path: '/open-api/v1.0/webhooks/{webhookConfigurationId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the address and the event types of a webhook. The types you send replace the saved ones.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/open-api/v1.0/webhooks/{webhookConfigurationId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook, so its address stops getting events.',
		empty: true,
	},
	'webhookEvents.list': {
		method: 'GET',
		path: '/open-api/v1.0/webhook-events',
		query: ['type', 'page', 'size'],
		riskLevel: 'read',
		description:
			'List the events Fourthwall sent, with failed deliveries and their contents. The first page is 0. Raise page until it reaches totalPages.',
	},
	'webhookEvents.get': {
		method: 'GET',
		path: '/open-api/v1.0/webhook-events/{webhookEventId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one event Fourthwall sent.',
	},
	'members.list': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/members',
		query: [
			'page',
			'limit',
			'search_query',
			'tier_ids',
			'intervals',
			'states',
			'member_ids',
			'gifted_by_others',
		],
		riskLevel: 'read',
		description:
			'List members, filtered by tier, interval or state. Raise page to read more.',
		lists: 'brackets',
	},
	'members.get': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/members/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one member with their membership.',
	},
	'members.setAnalyticsTags': {
		method: 'PATCH',
		path: '/open-api/v1.1/memberships/members/{member_id}/analytics/tags',
		query: [],
		riskLevel: 'write',
		description: 'Set the analytics tags of a member.',
		empty: true,
	},
	'tiers.list': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/tiers',
		query: [],
		riskLevel: 'read',
		description: 'List membership tiers.',
	},
	'tiers.get': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/tiers/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one membership tier.',
	},
	'tiers.create': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/tiers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a membership tier that supporters can buy. Amounts are in cents for each currency.',
	},
	'tiers.update': {
		method: 'PATCH',
		path: '/open-api/v1.1/memberships/tiers/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name, text, image or price of a membership tier. Send every price, in cents for each currency.',
		empty: true,
	},
	'posts.list': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/posts',
		query: [
			'page',
			'limit',
			'search_query',
			'types',
			'ids',
			'state',
			'tags_ids',
		],
		riskLevel: 'read',
		description:
			'List membership posts by state: drafts, scheduled or published. Raise page to read more.',
		lists: 'brackets',
	},
	'posts.get': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/posts/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one membership post.',
	},
	'posts.draftText': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/texts',
		query: [],
		riskLevel: 'write',
		description: 'Save a text post as a draft that only you can see.',
	},
	'posts.createText': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/texts',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish a text post for members, now or at liveAt. With notifications enabled, members get an email.',
	},
	'posts.updateText': {
		method: 'PUT',
		path: '/open-api/v1.1/memberships/posts/texts/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a text post. This can publish it, change who can see it and email members.',
	},
	'posts.draftPoll': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/polls',
		query: [],
		riskLevel: 'write',
		description: 'Save a poll as a draft that only you can see.',
	},
	'posts.createPoll': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/polls',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish a poll for members, now or at liveAt. With notifications enabled, members get an email.',
	},
	'posts.updatePoll': {
		method: 'PUT',
		path: '/open-api/v1.1/memberships/posts/polls/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a poll. This can publish it, change who can see it and email members.',
	},
	'posts.draftImage': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/images',
		query: [],
		riskLevel: 'write',
		description: 'Save an image post as a draft that only you can see.',
	},
	'posts.createImage': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/images',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish an image post for members, now or at liveAt. With notifications enabled, members get an email.',
	},
	'posts.updateImage': {
		method: 'PUT',
		path: '/open-api/v1.1/memberships/posts/images/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace an image post. This can publish it, change who can see it and email members.',
		empty: true,
	},
	'posts.draftVideoEmbed': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/video_embeds',
		query: [],
		riskLevel: 'write',
		description:
			'Save a post with a video from another site as a draft that only you can see.',
	},
	'posts.createVideoEmbed': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/video_embeds',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish a post with a video from another site for members, now or at liveAt. With notifications enabled, members get an email.',
	},
	'posts.updateVideoEmbed': {
		method: 'PUT',
		path: '/open-api/v1.1/memberships/posts/video_embeds/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a post with a video from another site. This can publish it, change who can see it and email members.',
	},
	'posts.draftAudio': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/audios',
		query: [],
		riskLevel: 'write',
		description: 'Save an audio post as a draft that only you can see.',
	},
	'posts.createAudio': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/audios',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish an audio post for members, now or at liveAt. With notifications enabled, members get an email.',
	},
	'posts.updateAudio': {
		method: 'PATCH',
		path: '/open-api/v1.1/memberships/posts/audios/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace an audio post. This can publish it, change who can see it and email members.',
	},
	'posts.draftVideo': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/videos',
		query: [],
		riskLevel: 'write',
		description: 'Save a video post as a draft that only you can see.',
	},
	'posts.createVideo': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/videos',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish a video post for members, now or at liveAt. With notifications enabled, members get an email.',
	},
	'posts.updateVideo': {
		method: 'PATCH',
		path: '/open-api/v1.1/memberships/posts/videos/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a video post. This can publish it, change who can see it and email members.',
	},
	'posts.pin': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/posts/{post_id}/pin',
		query: [],
		riskLevel: 'write',
		description: 'Pin a post to the top of the feed.',
		empty: true,
	},
	'posts.unpin': {
		method: 'DELETE',
		path: '/open-api/v1.1/memberships/posts/{post_id}/pin',
		query: [],
		riskLevel: 'write',
		description: 'Unpin a post.',
		empty: true,
	},
	'posts.delete': {
		method: 'DELETE',
		path: '/open-api/v1.1/memberships/posts/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a membership post.',
		empty: true,
	},
	'postTags.list': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/tags/posts',
		query: ['page', 'limit', 'field', 'name', 'ids'],
		riskLevel: 'read',
		description: 'List the tags of membership posts. Raise page to read more.',
		lists: 'brackets',
		rename: { field: 'query[field]', name: 'query[name]', ids: 'query[ids]' },
	},
	'postTags.get': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/tags/posts/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one post tag.',
	},
	'postTags.create': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/tags/posts',
		query: [],
		riskLevel: 'write',
		description: 'Create a post tag.',
	},
	'postTags.update': {
		method: 'PATCH',
		path: '/open-api/v1.1/memberships/tags/posts/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a post tag.',
		empty: true,
	},
	'postTags.setPosts': {
		method: 'PATCH',
		path: '/open-api/v1.1/memberships/tags/posts/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set which posts have a tag. Send the full list: Fourthwall does not say what happens to posts you leave out.',
		empty: true,
	},
	'postTags.delete': {
		method: 'DELETE',
		path: '/open-api/v1.1/memberships/tags/posts/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a post tag and remove it from its posts.',
		empty: true,
	},
	'postSeries.list': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/series/posts',
		query: ['page', 'limit', 'postsType'],
		riskLevel: 'read',
		description:
			'List series of video or audio posts. Raise page to read more.',
	},
	'postSeries.get': {
		method: 'GET',
		path: '/open-api/v1.1/memberships/series/posts/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one series.',
	},
	'postSeries.create': {
		method: 'POST',
		path: '/open-api/v1.1/memberships/series/posts',
		query: [],
		riskLevel: 'write',
		description: 'Create a series of video or audio posts.',
	},
	'postSeries.update': {
		method: 'PUT',
		path: '/open-api/v1.1/memberships/series/posts/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the title, text, images and posts of a series. Posts left out are removed from it.',
		empty: true,
	},
	'postSeries.delete': {
		method: 'DELETE',
		path: '/open-api/v1.1/memberships/series/posts/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a series. Its posts stay.',
		empty: true,
	},
} as const satisfies Record<string, Route>;
