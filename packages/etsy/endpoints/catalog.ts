// Generated with endpoints/operation-types.ts from Etsy's OpenAPI spec:
// one entry per operation in etsy-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { etsySchemaEntry } from './openapi-schema';
import { createEtsyOperation as op } from './operations';

export const etsyEndpointsNested = {
	app: {
		getTokenScopes: op('app.getTokenScopes'),
		ping: op('app.ping'),
	},
	buyerTaxonomy: {
		listNodes: op('buyerTaxonomy.listNodes'),
		listProperties: op('buyerTaxonomy.listProperties'),
	},
	economicOperators: {
		create: op('economicOperators.create'),
		get: op('economicOperators.get'),
		list: op('economicOperators.list'),
		update: op('economicOperators.update'),
	},
	holidayPreferences: {
		list: op('holidayPreferences.list'),
		update: op('holidayPreferences.update'),
	},
	ledgerEntries: {
		get: op('ledgerEntries.get'),
		list: op('ledgerEntries.list'),
	},
	listingFiles: {
		delete: op('listingFiles.delete'),
		get: op('listingFiles.get'),
		list: op('listingFiles.list'),
		upload: op('listingFiles.upload'),
	},
	listingImages: {
		delete: op('listingImages.delete'),
		get: op('listingImages.get'),
		list: op('listingImages.list'),
		upload: op('listingImages.upload'),
	},
	listingInventory: {
		get: op('listingInventory.get'),
		getProduct: op('listingInventory.getProduct'),
		update: op('listingInventory.update'),
	},
	listingPersonalization: {
		delete: op('listingPersonalization.delete'),
		get: op('listingPersonalization.get'),
		update: op('listingPersonalization.update'),
	},
	listingProperties: {
		delete: op('listingProperties.delete'),
		list: op('listingProperties.list'),
		update: op('listingProperties.update'),
	},
	listingTranslations: {
		create: op('listingTranslations.create'),
		get: op('listingTranslations.get'),
		update: op('listingTranslations.update'),
	},
	listingVariationImages: {
		list: op('listingVariationImages.list'),
		update: op('listingVariationImages.update'),
	},
	listingVideos: {
		delete: op('listingVideos.delete'),
		get: op('listingVideos.get'),
		list: op('listingVideos.list'),
		upload: op('listingVideos.upload'),
	},
	listings: {
		createDraft: op('listings.createDraft'),
		delete: op('listings.delete'),
		get: op('listings.get'),
		getMany: op('listings.getMany'),
		getManyInventory: op('listings.getManyInventory'),
		getManyShipping: op('listings.getManyShipping'),
		listActive: op('listings.listActive'),
		listActiveByShop: op('listings.listActiveByShop'),
		listByReceipt: op('listings.listByReceipt'),
		listByReturnPolicy: op('listings.listByReturnPolicy'),
		listBySections: op('listings.listBySections'),
		listByShop: op('listings.listByShop'),
		listFeaturedByShop: op('listings.listFeaturedByShop'),
		update: op('listings.update'),
	},
	payments: {
		list: op('payments.list'),
		listByLedgerEntries: op('payments.listByLedgerEntries'),
		listByReceipt: op('payments.listByReceipt'),
	},
	productionPartners: {
		list: op('productionPartners.list'),
	},
	readinessStates: {
		create: op('readinessStates.create'),
		delete: op('readinessStates.delete'),
		get: op('readinessStates.get'),
		list: op('readinessStates.list'),
		update: op('readinessStates.update'),
	},
	receipts: {
		createShipment: op('receipts.createShipment'),
		get: op('receipts.get'),
		list: op('receipts.list'),
		update: op('receipts.update'),
	},
	returnPolicies: {
		consolidate: op('returnPolicies.consolidate'),
		create: op('returnPolicies.create'),
		delete: op('returnPolicies.delete'),
		get: op('returnPolicies.get'),
		list: op('returnPolicies.list'),
		update: op('returnPolicies.update'),
	},
	reviews: {
		listByListing: op('reviews.listByListing'),
		listByShop: op('reviews.listByShop'),
	},
	sellerTaxonomy: {
		listNodes: op('sellerTaxonomy.listNodes'),
		listProperties: op('sellerTaxonomy.listProperties'),
	},
	shippingCarriers: {
		list: op('shippingCarriers.list'),
	},
	shippingProfiles: {
		create: op('shippingProfiles.create'),
		createDestination: op('shippingProfiles.createDestination'),
		createUpgrade: op('shippingProfiles.createUpgrade'),
		delete: op('shippingProfiles.delete'),
		deleteDestination: op('shippingProfiles.deleteDestination'),
		deleteUpgrade: op('shippingProfiles.deleteUpgrade'),
		get: op('shippingProfiles.get'),
		list: op('shippingProfiles.list'),
		listDestinations: op('shippingProfiles.listDestinations'),
		listUpgrades: op('shippingProfiles.listUpgrades'),
		update: op('shippingProfiles.update'),
		updateDestination: op('shippingProfiles.updateDestination'),
		updateUpgrade: op('shippingProfiles.updateUpgrade'),
	},
	shopSections: {
		create: op('shopSections.create'),
		delete: op('shopSections.delete'),
		get: op('shopSections.get'),
		list: op('shopSections.list'),
		update: op('shopSections.update'),
	},
	shops: {
		get: op('shops.get'),
		getByOwner: op('shops.getByOwner'),
		search: op('shops.search'),
		update: op('shops.update'),
	},
	transactions: {
		get: op('transactions.get'),
		list: op('transactions.list'),
		listByListing: op('transactions.listByListing'),
		listByReceipt: op('transactions.listByReceipt'),
	},
	userAddresses: {
		get: op('userAddresses.get'),
		list: op('userAddresses.list'),
	},
	users: {
		get: op('users.get'),
		getMe: op('users.getMe'),
	},
} as const;

export const etsyEndpointSchemas = {
	'app.getTokenScopes': etsySchemaEntry('app.getTokenScopes'),
	'app.ping': etsySchemaEntry('app.ping'),
	'buyerTaxonomy.listNodes': etsySchemaEntry('buyerTaxonomy.listNodes'),
	'buyerTaxonomy.listProperties': etsySchemaEntry(
		'buyerTaxonomy.listProperties',
	),
	'economicOperators.create': etsySchemaEntry('economicOperators.create'),
	'economicOperators.get': etsySchemaEntry('economicOperators.get'),
	'economicOperators.list': etsySchemaEntry('economicOperators.list'),
	'economicOperators.update': etsySchemaEntry('economicOperators.update'),
	'holidayPreferences.list': etsySchemaEntry('holidayPreferences.list'),
	'holidayPreferences.update': etsySchemaEntry('holidayPreferences.update'),
	'ledgerEntries.get': etsySchemaEntry('ledgerEntries.get'),
	'ledgerEntries.list': etsySchemaEntry('ledgerEntries.list'),
	'listingFiles.delete': etsySchemaEntry('listingFiles.delete'),
	'listingFiles.get': etsySchemaEntry('listingFiles.get'),
	'listingFiles.list': etsySchemaEntry('listingFiles.list'),
	'listingFiles.upload': etsySchemaEntry('listingFiles.upload'),
	'listingImages.delete': etsySchemaEntry('listingImages.delete'),
	'listingImages.get': etsySchemaEntry('listingImages.get'),
	'listingImages.list': etsySchemaEntry('listingImages.list'),
	'listingImages.upload': etsySchemaEntry('listingImages.upload'),
	'listingInventory.get': etsySchemaEntry('listingInventory.get'),
	'listingInventory.getProduct': etsySchemaEntry('listingInventory.getProduct'),
	'listingInventory.update': etsySchemaEntry('listingInventory.update'),
	'listingPersonalization.delete': etsySchemaEntry(
		'listingPersonalization.delete',
	),
	'listingPersonalization.get': etsySchemaEntry('listingPersonalization.get'),
	'listingPersonalization.update': etsySchemaEntry(
		'listingPersonalization.update',
	),
	'listingProperties.delete': etsySchemaEntry('listingProperties.delete'),
	'listingProperties.list': etsySchemaEntry('listingProperties.list'),
	'listingProperties.update': etsySchemaEntry('listingProperties.update'),
	'listingTranslations.create': etsySchemaEntry('listingTranslations.create'),
	'listingTranslations.get': etsySchemaEntry('listingTranslations.get'),
	'listingTranslations.update': etsySchemaEntry('listingTranslations.update'),
	'listingVariationImages.list': etsySchemaEntry('listingVariationImages.list'),
	'listingVariationImages.update': etsySchemaEntry(
		'listingVariationImages.update',
	),
	'listingVideos.delete': etsySchemaEntry('listingVideos.delete'),
	'listingVideos.get': etsySchemaEntry('listingVideos.get'),
	'listingVideos.list': etsySchemaEntry('listingVideos.list'),
	'listingVideos.upload': etsySchemaEntry('listingVideos.upload'),
	'listings.createDraft': etsySchemaEntry('listings.createDraft'),
	'listings.delete': etsySchemaEntry('listings.delete'),
	'listings.get': etsySchemaEntry('listings.get'),
	'listings.getMany': etsySchemaEntry('listings.getMany'),
	'listings.getManyInventory': etsySchemaEntry('listings.getManyInventory'),
	'listings.getManyShipping': etsySchemaEntry('listings.getManyShipping'),
	'listings.listActive': etsySchemaEntry('listings.listActive'),
	'listings.listActiveByShop': etsySchemaEntry('listings.listActiveByShop'),
	'listings.listByReceipt': etsySchemaEntry('listings.listByReceipt'),
	'listings.listByReturnPolicy': etsySchemaEntry('listings.listByReturnPolicy'),
	'listings.listBySections': etsySchemaEntry('listings.listBySections'),
	'listings.listByShop': etsySchemaEntry('listings.listByShop'),
	'listings.listFeaturedByShop': etsySchemaEntry('listings.listFeaturedByShop'),
	'listings.update': etsySchemaEntry('listings.update'),
	'payments.list': etsySchemaEntry('payments.list'),
	'payments.listByLedgerEntries': etsySchemaEntry(
		'payments.listByLedgerEntries',
	),
	'payments.listByReceipt': etsySchemaEntry('payments.listByReceipt'),
	'productionPartners.list': etsySchemaEntry('productionPartners.list'),
	'readinessStates.create': etsySchemaEntry('readinessStates.create'),
	'readinessStates.delete': etsySchemaEntry('readinessStates.delete'),
	'readinessStates.get': etsySchemaEntry('readinessStates.get'),
	'readinessStates.list': etsySchemaEntry('readinessStates.list'),
	'readinessStates.update': etsySchemaEntry('readinessStates.update'),
	'receipts.createShipment': etsySchemaEntry('receipts.createShipment'),
	'receipts.get': etsySchemaEntry('receipts.get'),
	'receipts.list': etsySchemaEntry('receipts.list'),
	'receipts.update': etsySchemaEntry('receipts.update'),
	'returnPolicies.consolidate': etsySchemaEntry('returnPolicies.consolidate'),
	'returnPolicies.create': etsySchemaEntry('returnPolicies.create'),
	'returnPolicies.delete': etsySchemaEntry('returnPolicies.delete'),
	'returnPolicies.get': etsySchemaEntry('returnPolicies.get'),
	'returnPolicies.list': etsySchemaEntry('returnPolicies.list'),
	'returnPolicies.update': etsySchemaEntry('returnPolicies.update'),
	'reviews.listByListing': etsySchemaEntry('reviews.listByListing'),
	'reviews.listByShop': etsySchemaEntry('reviews.listByShop'),
	'sellerTaxonomy.listNodes': etsySchemaEntry('sellerTaxonomy.listNodes'),
	'sellerTaxonomy.listProperties': etsySchemaEntry(
		'sellerTaxonomy.listProperties',
	),
	'shippingCarriers.list': etsySchemaEntry('shippingCarriers.list'),
	'shippingProfiles.create': etsySchemaEntry('shippingProfiles.create'),
	'shippingProfiles.createDestination': etsySchemaEntry(
		'shippingProfiles.createDestination',
	),
	'shippingProfiles.createUpgrade': etsySchemaEntry(
		'shippingProfiles.createUpgrade',
	),
	'shippingProfiles.delete': etsySchemaEntry('shippingProfiles.delete'),
	'shippingProfiles.deleteDestination': etsySchemaEntry(
		'shippingProfiles.deleteDestination',
	),
	'shippingProfiles.deleteUpgrade': etsySchemaEntry(
		'shippingProfiles.deleteUpgrade',
	),
	'shippingProfiles.get': etsySchemaEntry('shippingProfiles.get'),
	'shippingProfiles.list': etsySchemaEntry('shippingProfiles.list'),
	'shippingProfiles.listDestinations': etsySchemaEntry(
		'shippingProfiles.listDestinations',
	),
	'shippingProfiles.listUpgrades': etsySchemaEntry(
		'shippingProfiles.listUpgrades',
	),
	'shippingProfiles.update': etsySchemaEntry('shippingProfiles.update'),
	'shippingProfiles.updateDestination': etsySchemaEntry(
		'shippingProfiles.updateDestination',
	),
	'shippingProfiles.updateUpgrade': etsySchemaEntry(
		'shippingProfiles.updateUpgrade',
	),
	'shopSections.create': etsySchemaEntry('shopSections.create'),
	'shopSections.delete': etsySchemaEntry('shopSections.delete'),
	'shopSections.get': etsySchemaEntry('shopSections.get'),
	'shopSections.list': etsySchemaEntry('shopSections.list'),
	'shopSections.update': etsySchemaEntry('shopSections.update'),
	'shops.get': etsySchemaEntry('shops.get'),
	'shops.getByOwner': etsySchemaEntry('shops.getByOwner'),
	'shops.search': etsySchemaEntry('shops.search'),
	'shops.update': etsySchemaEntry('shops.update'),
	'transactions.get': etsySchemaEntry('transactions.get'),
	'transactions.list': etsySchemaEntry('transactions.list'),
	'transactions.listByListing': etsySchemaEntry('transactions.listByListing'),
	'transactions.listByReceipt': etsySchemaEntry('transactions.listByReceipt'),
	'userAddresses.get': etsySchemaEntry('userAddresses.get'),
	'userAddresses.list': etsySchemaEntry('userAddresses.list'),
	'users.get': etsySchemaEntry('users.get'),
	'users.getMe': etsySchemaEntry('users.getMe'),
} satisfies RequiredPluginEndpointSchemas<typeof etsyEndpointsNested>;

export const etsyEndpointMeta = {
	'app.getTokenScopes': {
		riskLevel: 'read',
		description:
			'Checks which OAuth scopes an Etsy access token holds: send the full token (`<user_id>.<token>`) as `token`; the answer lists its `scopes`. The token never appears in an error.',
	},
	'app.ping': {
		riskLevel: 'read',
		description:
			'Check to confirm connectivity to the Etsy API with an application.',
	},
	'buyerTaxonomy.listNodes': {
		riskLevel: 'read',
		description: 'Retrieves the full hierarchy tree of buyer taxonomy nodes.',
	},
	'buyerTaxonomy.listProperties': {
		riskLevel: 'read',
		description:
			'Retrieves a list of product properties, with applicable scales and values, supported for a specific buyer taxonomy ID.',
	},
	'economicOperators.create': {
		riskLevel: 'write',
		description:
			'Creates a new economic operator (a manufacturer or EU responsible person record) for a specific shop, used for GPSR compliance on listings. `operator_name`, `email`, `first_line`, `city`, `zip`, `country_iso`, and `phone` are required and cannot be blank; `trademark_name`, `second_line`, and `phone_country_iso` are optional.',
	},
	'economicOperators.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single economic operator, referenced by economic operator ID and shop ID. Returns `404` if the operator does not exist in the shop or has been deleted. See the GPSR Economic Operators Tutorial for the full guide.',
	},
	'economicOperators.list': {
		riskLevel: 'read',
		description:
			'Retrieves all economic operators (manufacturer and EU responsible person records) of a specific shop, used for GPSR compliance on listings. Deleted operators are not included. Use the `economic_operator_id` of an entry as `gpsr_manufacturer_id` or `gpsr_responsible_person_id` on a listing. See the GPSR Economic Operators Tutorial for the full guide.',
	},
	'economicOperators.update': {
		riskLevel: 'write',
		description:
			"Updates an EU economic operator (GPSR) of the shop by `economic_operator_id`; only the fields sent change. Send `null` for `trademark_name`, `second_line`, `state` or `phone_country_iso` to clear it. The plugin then sends the update as JSON, because a form body can't carry `null`; fields left out stay unchanged. `operator_name` is at most 50 characters; `state` is required for some countries. The change applies to every listing that names this operator.",
	},
	'holidayPreferences.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of holidays that are available to a shop to set a preference for. Currently only supported in the US and CA.',
	},
	'holidayPreferences.update': {
		riskLevel: 'write',
		description:
			'Updates the preference for whether the seller will process orders or not on the holiday. Currently only supported in the US and CA.',
	},
	'ledgerEntries.get': {
		riskLevel: 'read',
		description:
			"Reads one entry of the shop's payment account ledger by `ledger_entry_id`: amount, running balance, currency, description, reference type and id, and when it was created. Needs `transactions_r`.",
	},
	'ledgerEntries.list': {
		riskLevel: 'read',
		description:
			"Lists the shop's payment account ledger entries (each credit or debit to its Etsy Payments balance, with amount, running balance, currency, description and reference) created between `min_created` and `max_created` (Unix seconds, both required), with `limit`/`offset` paging. Needs `transactions_r`.",
	},
	'listingFiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a file from a digital listing by `listing_file_id`. Deleting a listing's last file turns it into a physical listing. Returns `{ success: true }` once Etsy accepts the delete; call listingFiles.list for the files that remain. Needs `listings_w`.",
	},
	'listingFiles.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single file associated with the given digital listing. Requesting a file from a physical listing returns an empty result.',
	},
	'listingFiles.list': {
		riskLevel: 'read',
		description:
			'Retrieves all the files associated with the given digital listing. Requesting files from a physical listing returns an empty result.',
	},
	'listingFiles.upload': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Uploads a new file for a digital listing, or associates an existing file with a specific listing. You must either provide the `listing_file_id` of an existing file, or the name and binary file data for a file to upload. Associating an existing file to a physical listing converts the physical listing into a digital listing, which removes all shipping costs and any product and inventory variations.',
	},
	'listingImages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Open API V3 endpoint to delete a listing image. A copy of the file remains on our servers, and so a deleted image may be re-associated with the listing without re-uploading the original image; see uploadListingImage.',
	},
	'listingImages.get': {
		riskLevel: 'read',
		description:
			'Retrieves the references and metadata for a listing image with a specific image ID.',
	},
	'listingImages.list': {
		riskLevel: 'read',
		description:
			'Retrieves all listing image resources for a listing with a specific listing ID.',
	},
	'listingImages.upload': {
		riskLevel: 'write',
		description:
			"Uploads or assigns an image to a listing identified by a shop ID with a listing ID. To upload a new image, set the image file as the value for the `image` parameter. You can assign a previously deleted image to a listing using the deleted image's image ID in the `listing_image_id` parameter. When a request contains both `image` and `listing_image_id` parameter values, the endpoint uploads the image in the `image` parameter only.",
	},
	'listingInventory.get': {
		riskLevel: 'read',
		description:
			'Retrieves the inventory record for a listing. Listings you did not edit using the Etsy.com inventory tools have no inventory records. Only the owner of the listing may retrieve its inventory record.',
	},
	'listingInventory.getProduct': {
		riskLevel: 'read',
		description: 'Open API V3 endpoint to retrieve a ListingProduct by ID.',
	},
	'listingInventory.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Replaces the inventory of a listing: every product with its SKU, property values and offerings (price, quantity, enabled), and which properties set price, quantity, SKU or processing profile (`*_on_property`). Products left out are removed, and new prices show on a live listing at once. The update fails if the SKUs, quantities, prices or processing profiles don't fit the `*_on_property` fields. Prices are floats: the amount divided by the divisor of Etsy's Money resource.",
	},
	'listingPersonalization.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes all personalization questions from a listing, so buyers are no longer asked for personalization. Needs `listings_w`.',
	},
	'listingPersonalization.get': {
		riskLevel: 'read',
		description:
			"Retrieves a listing's personalization questions by listing ID.",
	},
	'listingPersonalization.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sets a listing's personalization questions (1 to 5: `text_input`, `dropdown`, `unlabeled_upload` or `labeled_upload`), so buyers answer them at checkout. The questions sent replace all of the listing's existing ones: a question left out is deleted (Etsy refuses that with 409 unless `supports_multiple_personalization_questions` is true).",
	},
	'listingProperties.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a property for a Listing.',
	},
	'listingProperties.list': {
		riskLevel: 'read',
		description:
			"Lists a listing's properties (attributes such as color, material or size): each property's id and name, its scale, and the value ids and values set on the listing. Public: needs no OAuth scope.",
	},
	'listingProperties.update': {
		riskLevel: 'write',
		description:
			'Updates or populates the properties list defining product offerings for a listing. Each offering requires both a `value` and a `value_id` that are valid for a `scale_id` assigned to the listing or that you assign to the listing with this request.',
	},
	'listingTranslations.create': {
		riskLevel: 'write',
		description:
			"Creates a translation of a listing's `title`, `description` (both required) and `tags` in `language`, an IETF code of a language the shop is enrolled in (such as `de`, `fr`, `es`). Needs `listings_w`.",
	},
	'listingTranslations.get': {
		riskLevel: 'read',
		description:
			"Reads a listing's translation in `language` (an IETF code such as `de`, `fr`, `es`): its title, description and tags. Public: needs no OAuth scope.",
	},
	'listingTranslations.update': {
		riskLevel: 'write',
		description:
			"Replaces a listing's translation in `language` (an IETF code of a language the shop is enrolled in, such as `de`): `title` and `description` are required, `tags` optional. Needs `listings_w`.",
	},
	'listingVariationImages.list': {
		riskLevel: 'read',
		description: 'Gets all variation images on a listing.',
	},
	'listingVariationImages.update': {
		riskLevel: 'write',
		description:
			'Creates variation images on a listing. `variation_images` is an array with inputs for the `property_id`, `value_id`, and `image_id` fields. `image_ids` are associated with a `ListingImage` on the listing associated with the provided `listing_id`. `property_id` and `value_id` pairs are associated with a `ListingProduct` on the listing associated with the provided `listing_id`. `variation_images` should not contain any duplicates.',
	},
	'listingVideos.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Open API V3 endpoint to delete a listing video. A copy of the video remains on our servers, and so a deleted video may be re-associated with the listing without re-uploading the original video; see uploadListingVideo.',
	},
	'listingVideos.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single video associated with the given listing. Requesting a video from a listing returns an empty result.',
	},
	'listingVideos.list': {
		riskLevel: 'read',
		description:
			'Retrieves all listing video resources for a listing with a specific listing ID.',
	},
	'listingVideos.upload': {
		riskLevel: 'write',
		description:
			"Uploads a new video for a listing, or associates an existing video with a specific listing. You must either provide the `video_id` of an existing video, or the name and binary file data for a video to upload. If providing a `video_id`, the video must already be associated with the same shop as the listing, but it does not need to be currently associated with the listing. It's important to consider there is a rate limiting to perform 10 uploads per listing per day.",
	},
	'listings.createDraft': {
		riskLevel: 'write',
		description:
			'Creates a physical draft listing product in a shop on the Etsy channel.',
	},
	'listings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Open API V3 endpoint to delete a ShopListing. A ShopListing can be deleted only if the state is one of the following: SOLD_OUT, DRAFT, EXPIRED, INACTIVE, ACTIVE and is_available or ACTIVE and has seller flags: SUPRESSED (frozen), VACATION, CUSTOM_SHOPS (pattern), SELL_ON_FACEBOOK.',
	},
	'listings.get': {
		riskLevel: 'read',
		description:
			"Retrieves a listing record by listing ID. Inactive, draft, and expired listings are visible only to the listing's owner, using an access token with the listings_r scope.",
	},
	'listings.getMany': {
		riskLevel: 'read',
		description:
			"Allows to query multiple listing ids at once. Limit 100 ids maximum per query. Inactive, draft, and expired listings are returned only to the listing's owner, using an access token with the listings_r scope, and are omitted from the results for everyone else.",
	},
	'listings.getManyInventory': {
		riskLevel: 'read',
		description:
			'Retrieves the inventory record for each listing referenced by listing ID. Requires the `listings_r` OAuth scope. Limit 100 listing IDs per request. All requested listing IDs must exist — if any single ID is not found, the entire request returns a 404. SKUs within product records are only returned for listings owned by the authenticated user; they are stripped (returned as empty string) for listings owned by other sellers.',
	},
	'listings.getManyShipping': {
		riskLevel: 'read',
		description:
			'Retrieves the shipping profile for each listing referenced by listing ID. Requires the `shops_r` OAuth scope. Limit 100 listing IDs per request. All requested listing IDs must exist — if any single ID is not found, the entire request returns a 404. Shipping profile data (including `shipping_profile_id`) is only returned for listings owned by the authenticated user; it is nulled out for listings owned by other sellers.',
	},
	'listings.listActive': {
		riskLevel: 'read',
		description:
			'A list of all active listings on Etsy paginated by their creation date. Without sort_order listings will be returned newest-first by default.',
	},
	'listings.listActiveByShop': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all active listings on Etsy in a specific shop, paginated by listing creation date.',
	},
	'listings.listByReceipt': {
		riskLevel: 'read',
		description: 'Gets all listings associated with a receipt.',
	},
	'listings.listByReturnPolicy': {
		riskLevel: 'read',
		description: 'Gets all listings associated with a Return Policy.',
	},
	'listings.listBySections': {
		riskLevel: 'read',
		description:
			'Retrieves all the listings from the section of a specific shop.',
	},
	'listings.listByShop': {
		riskLevel: 'read',
		description:
			"Endpoint to list Listings that belong to a Shop. Listings can be filtered using the 'state' param.",
	},
	'listings.listFeaturedByShop': {
		riskLevel: 'read',
		description: 'Retrieves Listings associated to a Shop that are featured.',
	},
	'listings.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates a listing of the shop by `listing_id`; only the fields sent change. A field sent as `null` is cleared: the plugin then sends the update as JSON, because a form body can't carry `null`; fields left out stay unchanged. For example, `gpsr_serial_number: null` clears the serial number. Activating or manually renewing a physical listing needs a complete, valid shipping profile (`shipping_profile_id`) with its destinations and upgrades. Needs `listings_w`.",
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of payments from a shop identified by `shop_id`. You can also filter results using a list of payment IDs.',
	},
	'payments.listByLedgerEntries': {
		riskLevel: 'read',
		description:
			"Reads the payments behind ledger entries: pass `ledger_entry_ids` (a list of ledger entry ids); an entry that isn't a payment returns nothing. Each payment has its receipt, amounts, fees, adjustments and status. Needs `transactions_r`.",
	},
	'payments.listByReceipt': {
		riskLevel: 'read',
		description:
			'Retrieves a payment from a specific receipt, identified by `receipt_id`, from a specific shop, identified by `shop_id`.',
	},
	'productionPartners.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of production partners available in the specific Etsy shop identified by its shop ID.',
	},
	'readinessStates.create': {
		riskLevel: 'write',
		description:
			'Creates a processing profile (readiness state definition): whether products are `ready_to_ship` or `made_to_order`, and the processing time range (`min_processing_time`, `max_processing_time`, in `processing_time_unit`).',
	},
	'readinessStates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a ReadinessStateDefinition by given readiness state definition ID. If there any active offerings linked to the definition, this endpoint will throw a Bad Request error. If you want to delete a ReadinessStateDefinition that is linked to active offerings, you must link the offerings to a different readiness state definition.',
	},
	'readinessStates.get': {
		riskLevel: 'read',
		description:
			'Retrieves a ProcessingProfile referenced by readiness state definition ID.',
	},
	'readinessStates.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of ProcessingProfiles available in the specific Etsy shop identified by its shop ID.',
	},
	'readinessStates.update': {
		riskLevel: 'write',
		description:
			"Updates a processing profile (readiness state definition) by `readiness_state_definition_id`: its readiness state and processing time range. If a definition with the same values already exists, Etsy answers 409 Conflict and points to it only in a response header this plugin doesn't return: call readinessStates.list and pick the definition with the same `readiness_state`, `min_processing_time`, `max_processing_time` and `processing_time_unit`.",
	},
	'receipts.createShipment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Submits tracking information for a Shop Receipt, which creates a Shop Receipt Shipment entry for the given receipt_id. Each time you successfully submit tracking info, Etsy sends a notification email to the buyer User. When send_bcc is true, Etsy sends shipping notifications to the seller as well. When tracking_code and carrier_name aren't sent, the receipt is marked as shipped only.",
	},
	'receipts.get': {
		riskLevel: 'read',
		description:
			"Retrieves a receipt, identified by a receipt id, from an Etsy shop. NOTE Access to ShopReceipt's first_line, second_line, city, state, zip, country_iso and formatted_address is contingent in some regions to a preferred partnership status with Etsy.",
	},
	'receipts.list': {
		riskLevel: 'read',
		description:
			"Requests the Shop Receipts from a specific Shop, unfiltered or filtered by receipt id range or offset, date, paid, and/or shipped purchases. NOTE Access to ShopReceipt's first_line, second_line, city, state, zip, country_iso and formatted_address is contingent in some regions to a preferred partnership status with Etsy.",
	},
	'receipts.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates the status of a receipt, identified by a receipt id, from an Etsy shop. NOTE Access to ShopReceipt's first_line, second_line, city, state, zip, country_iso and formatted_address is contingent in some regions to a preferred partnership status with Etsy.",
	},
	'returnPolicies.consolidate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Consolidates Return Policies by moving all listings from a source return policy to a destination return policy, and deleting the source return policy. This is commonly used in the event that a user attempts to update a Return Policy such that its data is a duplicate of some other Return Policy, which is prevented.',
	},
	'returnPolicies.create': {
		riskLevel: 'write',
		description:
			'Creates a new Return Policy. Note: if either accepts_returns or accepts_exchanges is true, then a return_deadline is required.',
	},
	'returnPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an existing Return Policy. Deletion is only allowed for policies which have no associated listings – move them to another policy before attempting deletion.',
	},
	'returnPolicies.get': {
		riskLevel: 'read',
		description: 'Retrieves an existing Return Policy.',
	},
	'returnPolicies.list': {
		riskLevel: 'read',
		description: "Returns a shop's list of existing Return Policies.",
	},
	'returnPolicies.update': {
		riskLevel: 'write',
		description:
			'Updates an existing Return Policy. Note: if either accepts_returns or accepts_exchanges is true, then a return_deadline is required.',
	},
	'reviews.listByListing': {
		riskLevel: 'read',
		description:
			'Open API V3 to retrieve the reviews for a listing given its ID.',
	},
	'reviews.listByShop': {
		riskLevel: 'read',
		description:
			'Open API V3 to retrieve the reviews from a shop given its ID.',
	},
	'sellerTaxonomy.listNodes': {
		riskLevel: 'read',
		description: 'Retrieves the full hierarchy tree of seller taxonomy nodes.',
	},
	'sellerTaxonomy.listProperties': {
		riskLevel: 'read',
		description:
			'Retrieves a list of product properties, with applicable scales and values, supported for a specific seller taxonomy ID.',
	},
	'shippingCarriers.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of available shipping carriers and the mail classes associated with them for a given country.',
	},
	'shippingProfiles.create': {
		riskLevel: 'write',
		description:
			'Creates a new ShippingProfile. You can pass a country iso code or a region when creating a ShippingProfile, but not both. Only one is required. You must pass either a shipping_carrier_id AND mail_class, or both min and max_delivery_days.',
	},
	'shippingProfiles.createDestination': {
		riskLevel: 'write',
		description:
			'Creates a new shipping destination, which sets the shipping cost, carrier, and class for a destination in a shipping profile. createShopShippingProfileDestination assigns costs using the currency of the associated shop. Set the destination using either `destination_country_iso` or `destination_region`; `destination_country_iso` and `destination_region` are mutually exclusive — set one or the other. Setting both triggers error 400.',
	},
	'shippingProfiles.createUpgrade': {
		riskLevel: 'write',
		description:
			'Creates a new shipping profile upgrade, which can establish a price for a shipping option, such as an alternate carrier or faster delivery.',
	},
	'shippingProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a ShippingProfile by given id.',
	},
	'shippingProfiles.deleteDestination': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a shipping destination and removes the destination option from every listing that uses the associated shipping profile. A shipping profile requires at least one shipping destination, so this endpoint cannot delete the final shipping destination for any shipping profile. To delete the final shipping destination from a shipping profile, you must delete the entire shipping profile.',
	},
	'shippingProfiles.deleteUpgrade': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a shipping profile upgrade and removes the upgrade option from every listing that uses the associated shipping profile.',
	},
	'shippingProfiles.get': {
		riskLevel: 'read',
		description:
			'Retrieves a Shipping Profile referenced by shipping profile ID.',
	},
	'shippingProfiles.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of shipping profiles available in the specific Etsy shop identified by its shop ID.',
	},
	'shippingProfiles.listDestinations': {
		riskLevel: 'read',
		description:
			'Retrieves a list of shipping destination objects associated with a shipping profile.',
	},
	'shippingProfiles.listUpgrades': {
		riskLevel: 'read',
		description:
			'Retrieves the list of shipping profile upgrades assigned to a specific shipping profile.',
	},
	'shippingProfiles.update': {
		riskLevel: 'write',
		description:
			'Changes the settings in a shipping profile. You can pass a country iso code or a region when updating a ShippingProfile, but not both. Only one is required. You must pass either a shipping_carrier_id AND mail_class, or both min and max_delivery_days.',
	},
	'shippingProfiles.updateDestination': {
		riskLevel: 'write',
		description:
			'Updates an existing shipping destination, which can set or reassign the shipping cost, carrier, and class for a destination.',
	},
	'shippingProfiles.updateUpgrade': {
		riskLevel: 'write',
		description:
			'Updates a shipping profile upgrade and updates any listings that use the shipping profile.',
	},
	'shopSections.create': {
		riskLevel: 'write',
		description: 'Creates a new section in a specific shop.',
	},
	'shopSections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a section in a specific shop given a valid shop_section_id.',
	},
	'shopSections.get': {
		riskLevel: 'read',
		description:
			'Retrieves a shop section, referenced by section ID and shop ID.',
	},
	'shopSections.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of shop sections in a specific shop identified by shop ID.',
	},
	'shopSections.update': {
		riskLevel: 'write',
		description:
			'Updates a section in a specific shop given a valid shop_section_id.',
	},
	'shops.get': {
		riskLevel: 'read',
		description: 'Retrieves the shop identified by a specific shop ID.',
	},
	'shops.getByOwner': {
		riskLevel: 'read',
		description: "Retrieves the shop identified by the shop owner's user ID.",
	},
	'shops.search': {
		riskLevel: 'read',
		description:
			'Open API V3 endpoint for searching shops by name. Note: We make every effort to ensure that frozen or removed shops are not included in the search results. However, rarely, due to timing issues, they may appear.',
	},
	'shops.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates a shop. Assumes that all string parameters are provided in the shop's primary language. Please note that the policy_additional field should only be set for shops located in the EU. Passing a value for this field for shops outside of the EU, will result in an error.",
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Reads one transaction of the shop (one purchased listing within a receipt) by `transaction_id`: buyer and seller ids, listing and product, quantity, price, shipping cost, variations, personalization and shipping dates. Needs `transactions_r`.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description: 'Retrieves the list of transactions associated with a shop.',
	},
	'transactions.listByListing': {
		riskLevel: 'read',
		description:
			'Retrieves the list of transactions associated with a listing.',
	},
	'transactions.listByReceipt': {
		riskLevel: 'read',
		description:
			'Retrieves the list of transactions associated with a specific receipt.',
	},
	'userAddresses.get': {
		riskLevel: 'read',
		description: 'Open API V3 endpoint to retrieve a UserAddress for a User.',
	},
	'userAddresses.list': {
		riskLevel: 'read',
		description: 'Open API V3 endpoint to retrieve UserAddresses for a User.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Retrieves a user profile based on a unique user ID. Access is limited to profiles of the authenticated user or linked buyers. For the primary_email field, specific app-based permissions are required and granted case-by-case.',
	},
	'users.getMe': {
		riskLevel: 'read',
		description: 'Returns basic info for the user making the request.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof etsyEndpointsNested>;
