// Generated with endpoints/operation-types.ts from Firstbase's OpenAPI spec:
// one entry per operation in firstbase-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { firstbaseSchemaEntry } from './openapi-schema';
import { createFirstbaseOperation as op } from './operations';

export const firstbaseEndpointsNested = {
	assets: {
		create: op('assets.create'),
	},
	brands: {
		list: op('brands.list'),
	},
	bundles: {
		archive: op('bundles.archive'),
		create: op('bundles.create'),
		duplicate: op('bundles.duplicate'),
		get: op('bundles.get'),
		list: op('bundles.list'),
		replace: op('bundles.replace'),
		resolve: op('bundles.resolve'),
	},
	carriers: {
		list: op('carriers.list'),
	},
	categories: {
		list: op('categories.list'),
	},
	dispositionAssets: {
		list: op('dispositionAssets.list'),
	},
	dispositionRequests: {
		create: op('dispositionRequests.create'),
		get: op('dispositionRequests.get'),
		list: op('dispositionRequests.list'),
	},
	inventory: {
		get: op('inventory.get'),
		list: op('inventory.list'),
		update: op('inventory.update'),
	},
	inventoryLevels: {
		create: op('inventoryLevels.create'),
		delete: op('inventoryLevels.delete'),
		list: op('inventoryLevels.list'),
		update: op('inventoryLevels.update'),
	},
	inventoryOrders: {
		cancel: op('inventoryOrders.cancel'),
		create: op('inventoryOrders.create'),
		get: op('inventoryOrders.get'),
		list: op('inventoryOrders.list'),
		update: op('inventoryOrders.update'),
	},
	inventoryTags: {
		add: op('inventoryTags.add'),
		remove: op('inventoryTags.remove'),
	},
	newJoiners: {
		getStats: op('newJoiners.getStats'),
		list: op('newJoiners.list'),
		remind: op('newJoiners.remind'),
	},
	offices: {
		get: op('offices.get'),
		list: op('offices.list'),
		update: op('offices.update'),
	},
	orders: {
		approve: op('orders.approve'),
		create: op('orders.create'),
		decline: op('orders.decline'),
		get: op('orders.get'),
		list: op('orders.list'),
		update: op('orders.update'),
	},
	packageNotes: {
		update: op('packageNotes.update'),
	},
	packages: {
		create: op('packages.create'),
		duplicate: op('packages.duplicate'),
		get: op('packages.get'),
		list: op('packages.list'),
		update: op('packages.update'),
	},
	people: {
		create: op('people.create'),
		delete: op('people.delete'),
		get: op('people.get'),
		list: op('people.list'),
		offboard: op('people.offboard'),
		reactivate: op('people.reactivate'),
		replace: op('people.replace'),
		sendEmail: op('people.sendEmail'),
	},
	regions: {
		get: op('regions.get'),
		list: op('regions.list'),
	},
	replacements: {
		cancel: op('replacements.cancel'),
		create: op('replacements.create'),
		get: op('replacements.get'),
		list: op('replacements.list'),
	},
	returnItems: {
		update: op('returnItems.update'),
	},
	returns: {
		cancel: op('returns.cancel'),
		create: op('returns.create'),
		get: op('returns.get'),
		list: op('returns.list'),
	},
	shipmentNotices: {
		cancel: op('shipmentNotices.cancel'),
		create: op('shipmentNotices.create'),
		get: op('shipmentNotices.get'),
		list: op('shipmentNotices.list'),
		update: op('shipmentNotices.update'),
	},
	shipments: {
		list: op('shipments.list'),
	},
	skus: {
		get: op('skus.get'),
		list: op('skus.list'),
	},
	warehouses: {
		get: op('warehouses.get'),
		list: op('warehouses.list'),
	},
} as const;

export const firstbaseEndpointSchemas = {
	'assets.create': firstbaseSchemaEntry('assets.create'),
	'brands.list': firstbaseSchemaEntry('brands.list'),
	'bundles.archive': firstbaseSchemaEntry('bundles.archive'),
	'bundles.create': firstbaseSchemaEntry('bundles.create'),
	'bundles.duplicate': firstbaseSchemaEntry('bundles.duplicate'),
	'bundles.get': firstbaseSchemaEntry('bundles.get'),
	'bundles.list': firstbaseSchemaEntry('bundles.list'),
	'bundles.replace': firstbaseSchemaEntry('bundles.replace'),
	'bundles.resolve': firstbaseSchemaEntry('bundles.resolve'),
	'carriers.list': firstbaseSchemaEntry('carriers.list'),
	'categories.list': firstbaseSchemaEntry('categories.list'),
	'dispositionAssets.list': firstbaseSchemaEntry('dispositionAssets.list'),
	'dispositionRequests.create': firstbaseSchemaEntry(
		'dispositionRequests.create',
	),
	'dispositionRequests.get': firstbaseSchemaEntry('dispositionRequests.get'),
	'dispositionRequests.list': firstbaseSchemaEntry('dispositionRequests.list'),
	'inventory.get': firstbaseSchemaEntry('inventory.get'),
	'inventory.list': firstbaseSchemaEntry('inventory.list'),
	'inventory.update': firstbaseSchemaEntry('inventory.update'),
	'inventoryLevels.create': firstbaseSchemaEntry('inventoryLevels.create'),
	'inventoryLevels.delete': firstbaseSchemaEntry('inventoryLevels.delete'),
	'inventoryLevels.list': firstbaseSchemaEntry('inventoryLevels.list'),
	'inventoryLevels.update': firstbaseSchemaEntry('inventoryLevels.update'),
	'inventoryOrders.cancel': firstbaseSchemaEntry('inventoryOrders.cancel'),
	'inventoryOrders.create': firstbaseSchemaEntry('inventoryOrders.create'),
	'inventoryOrders.get': firstbaseSchemaEntry('inventoryOrders.get'),
	'inventoryOrders.list': firstbaseSchemaEntry('inventoryOrders.list'),
	'inventoryOrders.update': firstbaseSchemaEntry('inventoryOrders.update'),
	'inventoryTags.add': firstbaseSchemaEntry('inventoryTags.add'),
	'inventoryTags.remove': firstbaseSchemaEntry('inventoryTags.remove'),
	'newJoiners.getStats': firstbaseSchemaEntry('newJoiners.getStats'),
	'newJoiners.list': firstbaseSchemaEntry('newJoiners.list'),
	'newJoiners.remind': firstbaseSchemaEntry('newJoiners.remind'),
	'offices.get': firstbaseSchemaEntry('offices.get'),
	'offices.list': firstbaseSchemaEntry('offices.list'),
	'offices.update': firstbaseSchemaEntry('offices.update'),
	'orders.approve': firstbaseSchemaEntry('orders.approve'),
	'orders.create': firstbaseSchemaEntry('orders.create'),
	'orders.decline': firstbaseSchemaEntry('orders.decline'),
	'orders.get': firstbaseSchemaEntry('orders.get'),
	'orders.list': firstbaseSchemaEntry('orders.list'),
	'orders.update': firstbaseSchemaEntry('orders.update'),
	'packageNotes.update': firstbaseSchemaEntry('packageNotes.update'),
	'packages.create': firstbaseSchemaEntry('packages.create'),
	'packages.duplicate': firstbaseSchemaEntry('packages.duplicate'),
	'packages.get': firstbaseSchemaEntry('packages.get'),
	'packages.list': firstbaseSchemaEntry('packages.list'),
	'packages.update': firstbaseSchemaEntry('packages.update'),
	'people.create': firstbaseSchemaEntry('people.create'),
	'people.delete': firstbaseSchemaEntry('people.delete'),
	'people.get': firstbaseSchemaEntry('people.get'),
	'people.list': firstbaseSchemaEntry('people.list'),
	'people.offboard': firstbaseSchemaEntry('people.offboard'),
	'people.reactivate': firstbaseSchemaEntry('people.reactivate'),
	'people.replace': firstbaseSchemaEntry('people.replace'),
	'people.sendEmail': firstbaseSchemaEntry('people.sendEmail'),
	'regions.get': firstbaseSchemaEntry('regions.get'),
	'regions.list': firstbaseSchemaEntry('regions.list'),
	'replacements.cancel': firstbaseSchemaEntry('replacements.cancel'),
	'replacements.create': firstbaseSchemaEntry('replacements.create'),
	'replacements.get': firstbaseSchemaEntry('replacements.get'),
	'replacements.list': firstbaseSchemaEntry('replacements.list'),
	'returnItems.update': firstbaseSchemaEntry('returnItems.update'),
	'returns.cancel': firstbaseSchemaEntry('returns.cancel'),
	'returns.create': firstbaseSchemaEntry('returns.create'),
	'returns.get': firstbaseSchemaEntry('returns.get'),
	'returns.list': firstbaseSchemaEntry('returns.list'),
	'shipmentNotices.cancel': firstbaseSchemaEntry('shipmentNotices.cancel'),
	'shipmentNotices.create': firstbaseSchemaEntry('shipmentNotices.create'),
	'shipmentNotices.get': firstbaseSchemaEntry('shipmentNotices.get'),
	'shipmentNotices.list': firstbaseSchemaEntry('shipmentNotices.list'),
	'shipmentNotices.update': firstbaseSchemaEntry('shipmentNotices.update'),
	'shipments.list': firstbaseSchemaEntry('shipments.list'),
	'skus.get': firstbaseSchemaEntry('skus.get'),
	'skus.list': firstbaseSchemaEntry('skus.list'),
	'warehouses.get': firstbaseSchemaEntry('warehouses.get'),
	'warehouses.list': firstbaseSchemaEntry('warehouses.list'),
} satisfies RequiredPluginEndpointSchemas<typeof firstbaseEndpointsNested>;

export const firstbaseEndpointMeta = {
	'assets.create': {
		riskLevel: 'write',
		description:
			"Creates a new asset (inventory item) in the organization's inventory. Identify the product either by sku_id (for known SKUs) or by category_code + description (for custom products). Assign the asset to a person (person_id) or an office (office_id).",
	},
	'brands.list': {
		riskLevel: 'read',
		description:
			'Returns the list of brands available for asset creation. Use the brand code when creating assets with category_code. Optionally filter by code, name (case-insensitive partial match), or active status.',
	},
	'bundles.archive': {
		riskLevel: 'destructive',
		description:
			'Archives a bundle and removes it from any packages that include it. Memberships are detached first, then the bundle is archived (HTTP 200). Returns 403 when bundles are not enabled for your organization.',
	},
	'bundles.create': {
		riskLevel: 'write',
		description:
			"Creates a bundle (product group of type BUNDLE) for the caller's organization. Same validation rules as the admin UI. Returns 403 when bundles are not enabled for your organization.",
	},
	'bundles.duplicate': {
		riskLevel: 'write',
		description:
			"Creates a copy of a bundle with a new friendly ID and '(Copy)' name suffix. Returns 403 when bundles are not enabled for your organization.",
	},
	'bundles.get': {
		riskLevel: 'read',
		description:
			'Returns a bundle and its members for the authenticated organization. Returns 403 when bundles are not enabled for your organization.',
	},
	'bundles.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of bundles (product groups of type BUNDLE) for the caller's organization. Returns 403 when bundles are not enabled for your organization.",
	},
	'bundles.replace': {
		riskLevel: 'destructive',
		description:
			'Fully replaces bundle fields and members. Same validation rules as the admin UI. Returns 403 when bundles are not enabled for your organization.',
	},
	'bundles.resolve': {
		riskLevel: 'read',
		description:
			"Evaluates fulfillability for a bundle using the person's shipping country, the same order-time rules used when placing an order. Returns 403 when bundles are not enabled for your organization.",
	},
	'carriers.list': {
		riskLevel: 'read',
		description:
			'Returns supported carriers for shipment tracking. You can optionally filter carriers by tracking platform.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'Returns the list of product categories available for asset creation. Use the category code when creating assets without a specific SKU. Optionally filter by code, name (case-insensitive partial match), or active status.',
	},
	'dispositionAssets.list': {
		riskLevel: 'read',
		description:
			'List inventory assets eligible for ITAD disposition. Eligibility is based on category, deploy status, and other criteria.',
	},
	'dispositionRequests.create': {
		riskLevel: 'destructive',
		description:
			'Create ITAD requests from a list of inventory IDs. Items are automatically grouped by warehouse, creating one request per warehouse.',
	},
	'dispositionRequests.get': {
		riskLevel: 'read',
		description:
			"Returns full details for a single IT Asset Disposition (ITAD) request belonging to the caller's organization, including all items in the request and their individual disposition statuses.",
	},
	'dispositionRequests.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of ITAD (IT Asset Disposition) requests for the organization. Each request represents a scheduled disposition event for one or more inventory items. Use query parameters to filter by status or date range.',
	},
	'inventory.get': {
		riskLevel: 'read',
		description:
			"Returns full details for a single inventory item belonging to the caller's organization. Returns 400 if the inventory does not belong to the organization.",
	},
	'inventory.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of inventory items owned by the caller's organization. Supports filtering by deploy status, person, office, category, and more. Results are sorted by creation date descending by default. Deprecated deploy statuses (GIFTED, LOCKED, OUT_FOR_REPAIR) are rejected with 400.",
	},
	'inventory.update': {
		riskLevel: 'write',
		description:
			'Update inventory details for the connected Firstbase organization.',
	},
	'inventoryLevels.create': {
		riskLevel: 'destructive',
		description:
			'Creates an inventory level configuration that defines the minimum and maximum stock thresholds for a specific SKU at a specific warehouse. Optionally scoped to a region. Returns 409 if a level already exists for the same SKU + warehouse + region combination.',
	},
	'inventoryLevels.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-deletes (deactivates) an inventory level configuration. The record is not permanently removed; reactivation requires creating a new configuration via POST.',
	},
	'inventoryLevels.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of inventory level configurations (min/max stock rules) for the caller's organization. Each record defines the minimum and maximum quantity thresholds for a specific SKU at a specific warehouse. Supports filtering by SKU, warehouse, region, category, brand, and active status.",
	},
	'inventoryLevels.update': {
		riskLevel: 'destructive',
		description:
			"Partial update for inventory level thresholds and reordering settings. Fields accepted: minQuantity, maxQuantity, includeUsed, autoCreate, active, customerPoNumber. skuId, warehouseId, and regionId are NOT accepted (immutable after creation) — sending any of them returns 400 with a per-field error message. Any other field name returns 400 'Unknown field: <name>'. Sending an empty body returns 400 'At least one modifiable field must be provided'. Setting active=false soft-deletes the level. Reactivating via PATCH (active=true on an inactive level) is not supported; use POST /api/inventory-levels. Sending active=true on an already-active level is a 200 no-op (no state change, no write).",
	},
	'inventoryOrders.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels an inventory order. Allowed only when the order is in SUBMITTED status.',
	},
	'inventoryOrders.create': {
		riskLevel: 'destructive',
		description:
			'Creates an inventory order to ship equipment from a supplier or customer to a Firstbase warehouse. Specify the destination warehouse and the items (SKUs with quantities) to be stocked. The created order begins in SUBMITTED status and will be processed by the Firstbase logistics team.',
	},
	'inventoryOrders.get': {
		riskLevel: 'read',
		description:
			"Returns a single inventory order (including items and shipments) belonging to the caller's organization.",
	},
	'inventoryOrders.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of inventory orders (warehouse stock replenishment requests) for the caller's organization. Supports filtering by status and date range, and sorting by creation date. Each result includes the ordered items and their shipment details.",
	},
	'inventoryOrders.update': {
		riskLevel: 'destructive',
		description:
			'Partially update an inventory order. Field writability depends on order status — see request body schema.',
	},
	'inventoryTags.add': {
		riskLevel: 'write',
		description:
			'Adds one or more tags to an inventory item. Tags are key-value labels used to organize and filter inventory. Existing tags with the same key are not replaced — duplicates are ignored.',
	},
	'inventoryTags.remove': {
		riskLevel: 'destructive',
		description:
			'Remove tag from inventory for the connected Firstbase organization.',
	},
	'newJoiners.getStats': {
		riskLevel: 'read',
		description:
			'Aggregate counts for status cards and provisioning outcomes. Accepts the same filter query parameters as the list endpoint (e.g. countryCodes, equipmentReadiness, urgency) so stats reflect the filtered cohort. When startDateFrom is omitted, the domain applies a default 60-day lookback floor — supply it explicitly to widen the window beyond 60 days. Pagination and sort query parameters accepted on the list endpoint are ignored on this endpoint. Example: ?countryCodes=US&equipmentReadiness=NOT_STARTED.',
	},
	'newJoiners.list': {
		riskLevel: 'read',
		description:
			'Paginated, filterable, sortable list of new joiner rows for the organization. When startDateFrom is omitted, the domain applies a default 60-day lookback floor — supply it explicitly to widen the window beyond 60 days.',
	},
	'newJoiners.remind': {
		riskLevel: 'destructive',
		description:
			'Sends a reminder email to the specified new joiner. Optionally records the sender person for audit purposes.',
	},
	'offices.get': {
		riskLevel: 'read',
		description:
			"Returns full details for a single office belonging to the caller's organization.",
	},
	'offices.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of offices belonging to the caller's organization. Supports pagination. Active and inactive offices are both returned unless filtered.",
	},
	'offices.update': {
		riskLevel: 'destructive',
		description:
			'Partially update an office. Modifiable fields: `name`, `contactName`, `address` (full-object replace when present), `active`. Setting `active=false` soft-deletes the office. Reactivation (`active=true`) is not supported and returns 400. Business-rule rejections (active inventory, active return orders, default-office-for-package) return HTTP 409 with `source="office"` envelope.',
	},
	'orders.approve': {
		riskLevel: 'destructive',
		description:
			'Transitions an order from AWAITING_APPROVAL to APPROVED status. Optionally accepts an approvedByPersonId to record who approved the order. Sends an approval notification email for person orders.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description:
			'Places a new order for one or more SKUs or product-group bundles, delivered to either a person or an office. Exactly one of `personId` or `officeId` must be provided. Shipping address is auto-resolved from the recipient when not explicitly supplied. Returns the newly created order, including its ID and initial status.',
	},
	'orders.decline': {
		riskLevel: 'destructive',
		description:
			'Rejects an order that is awaiting approval. Transitions AWAITING_APPROVAL → DECLINED. All non-cancelled order items are also set to DECLINED. Sends a decline notification email for person orders. Not for cancelling ORDERED or APPROVED orders. To cancel an active order, use PATCH /api/v1/orders/{orderId} with `{"status": "CANCELLED"}` instead.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			"Returns full details for a single order belonging to the caller's organization, including order items, current status, and shipping address.",
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of orders belonging to the caller's organization. Supports filtering by person, date range, status, and sorting. Results are sorted by creation date ascending by default.",
	},
	'orders.update': {
		riskLevel: 'destructive',
		description:
			'Partially update an existing order. Allowed before fulfilment. All request body fields are optional — omit any field to leave it unchanged. Cancel an order: send only `{"status": "CANCELLED"}`. Works for orders in ORDERED, AWAITING_APPROVAL, or DECLINED status (not SHIPPED). This is the correct way to cancel an equipment order; there is no DELETE endpoint for `/api/v1/orders`. Other modifiable fields: products, shippingAddress, deliverToPersonId, deliverToOfficeId. Address validation workflow is unchanged by this endpoint (same as logistics modify-order: `addressValidationNeeded` is not set via PATCH). Each `products[]` line uses the same `preferredCondition` rules as create order (`skus[]`): NEW, USED, or omitted (defaults to NEW-only preference server-side). When `products` is sent, omitted existing line ids are left unchanged; cancel a line with `cancelled: true` and its `id`. New lines omit `id`. The response `orderItems` list includes cancelled rows—filter by `status` for active lines only.',
	},
	'packageNotes.update': {
		riskLevel: 'write',
		description:
			'Partially update a single note attached to a package. Modifiable fields: `note`, `active`. Setting `active=false` soft-deletes the note. The response includes the full package view plus its `notes` collection (upsert semantics surfaced via the refreshed `notes` array).',
	},
	'packages.create': {
		riskLevel: 'destructive',
		description:
			'Creates a package using the redesigned body shape. Send package settings and category rules under `rules` (`rules.package` + `rules.categories`) — not as top-level fields. Omit `rules` to use defaults (booleans false, deliverySetting PERSON, no categories). Optional `skuLines` persist `package_sku_region` and re-sync `package_region` from saved line regions. Omit `skuLines` to use the legacy flat SKU path. Optional `bundleRefs` assigns org-scoped BUNDLE product groups (`productGroupId` + `sortOrder`); GET returns them as `bundleLines`. Returns 403 when the redesigned packages are not enabled for your organization.',
	},
	'packages.duplicate': {
		riskLevel: 'destructive',
		description:
			'Creates a full copy of the package identified by its slug. Every configurable element is copied — SKU lines with their per-SKU regions, category rules, bundle references, used-equipment preferences, instructions and delivery settings. The copy starts active with no one assigned, gets a new slug and friendly id, and its name is suffixed with " (Copy)". PATCH the result to rename or adjust it. This mirrors the admin UI\'s Duplicate action, which pre-populates a new-package editor so integrators do not have to re-pick products.',
	},
	'packages.get': {
		riskLevel: 'read',
		description:
			'Returns the redesigned package shape with stored regions, SKU lines, bundle references, nested `rules`, instructions, and assignment summary. `rules.package` holds automaticOrder / approvalRequired / requireJustification / deliverySetting / defaultOfficeId. `rules.categories` holds per-category quantity rules with camelCase `categoryCode`. Returns 403 when the redesigned packages are not enabled for your organization.',
	},
	'packages.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of redesigned package summaries. List items keep package settings flat (`automaticOrder`, `approvalRequired`, `requireJustification`) for display/filter convenience — nested `rules` appear only on get-by-slug and write responses. Query filters for those settings also stay flat. Region filtering uses stored package_region rows. Returns 403 when the redesigned packages are not enabled for your organization.',
	},
	'packages.update': {
		riskLevel: 'destructive',
		description:
			'Partially update a package by slug. At least one modifiable field is required. Package settings and category rules live under `rules` (not top-level). Omit `rules` to leave both unchanged. When `rules` is present: omit `rules.package` to leave package settings unchanged; omit `rules.categories` to leave categories unchanged; send a partial `rules.package` object to update only included fields (siblings are not wiped). Empty `rules.package: {}` is rejected. When `skuLines` is present, replaces stored SKU line regions and re-syncs `package_region`. Omit `skuLines` to leave line regions unchanged. When `bundleRefs` is present, replaces stored package bundle lines (empty list clears); omit to leave unchanged. Returns 403 when the redesigned packages are not enabled for your organization.',
	},
	'people.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new person record in Firstbase using the SCIM 2.0 protocol. Triggers automatic equipment ordering if the person is assigned to an active package. The `userName` field must be a unique email address. Returns 409 if a user with the same `userName` already exists.',
	},
	'people.delete': {
		riskLevel: 'destructive',
		description:
			'Deleting a User will start the Offboarding process for the user. This is a SOFT delete, in which the user will still have access to the Firstbase platform until offboarding has completed.',
	},
	'people.get': {
		riskLevel: 'read',
		description:
			"Retrieves a person's SCIM representation by their internal Firstbase ID. Use the `attributes` or `excludedAttributes` query parameters to control which SCIM fields are included in the response.",
	},
	'people.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated SCIM ListResponse of people in the caller's organization. Filter by email address or name using SCIM filter expressions. Maximum of 50 users per page.",
	},
	'people.offboard': {
		riskLevel: 'destructive',
		description: 'Offboard a person. for the connected Firstbase organization.',
	},
	'people.reactivate': {
		riskLevel: 'destructive',
		description:
			'Reactivate a person. for the connected Firstbase organization.',
	},
	'people.replace': {
		riskLevel: 'destructive',
		description:
			"Performs a full replacement (PUT) of a person's SCIM attributes. All writable fields in the request body overwrite the existing values. Used by identity providers (IdPs) to keep person data in sync. Returns 409 if the updated `userName` conflicts with another existing user.",
	},
	'people.sendEmail': {
		riskLevel: 'destructive',
		description:
			"Triggers an admin email action for the specified person. The `emailType` determines the action: - RESEND_ACTIVATION — Resends the activation email to a person with INVITED status who has a platform account. - RESEND_OFFBOARDING — Resends the arrange-return / offboarding email to a person who is currently being offboarded (OFFBOARDING status). - SEND_PLATFORM_INVITE — Sends a platform access invite email to an ACTIVE person who does not yet have platform access. Creates a platform account and sets the person's status to INVITED.",
	},
	'regions.get': {
		riskLevel: 'read',
		description:
			"Returns full details for a single region accessible to the caller's organization. Set includeCountries=true to include the region's enabled countries.",
	},
	'regions.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of geographic regions associated with the caller's organization. Regions define where inventory levels apply and where warehouses operate. Optionally filter by region name (partial match) or region code. Page and size are 1-based and capped at 100 per page. Set includeCountries=true to include each region's enabled countries.",
	},
	'replacements.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels a replacement. Allowed only when status is SUBMITTED. Cascades to cancel the associated return order and releases any reserved inventory. Gated by the FBS_2976_PUBLIC_API_ENTITY_MODIFICATION feature flag.',
	},
	'replacements.create': {
		riskLevel: 'destructive',
		description:
			'Creates a replacement consisting of a return order and a new equipment order.',
	},
	'replacements.get': {
		riskLevel: 'read',
		description:
			'Returns the details of a single replacement order by its unique identifier.',
	},
	'replacements.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of replacement orders for the organization. A replacement is created when a defective or lost device needs to be swapped for a new one.',
	},
	'returnItems.update': {
		riskLevel: 'destructive',
		description:
			'Bulk-update items on a return order (used when items physically arrive). Each item: `id`, `status`. When `status` is NOT_RETURNED, send `notReturnedDisposition` DEPLOYED (keep deployed; omit deploy fields) or ARCHIVE (`deployReason` required; non-blank `deployReasonDetails` when deployReason is OTHER). Matches org-app Process Return. Offboarding returns: domain validation may still require deployReason for NOT_RETURNED. Additional RETURNED validation may return 400 with domain detail.',
	},
	'returns.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels a return order. Allowed only when status is SUBMITTED or CONFIRMED. Releases inventory back to active state. Honors offboarding-vs-one-off branching.',
	},
	'returns.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new return order for a person. Items can be identified by inventoryId or serialNumber. If officeId is provided, items are returned to the office (returnMethod forced to SHIPMENT). Otherwise items are returned to the Firstbase warehouse.',
	},
	'returns.get': {
		riskLevel: 'read',
		description:
			"Returns full details for a single return order belonging to the caller's organization. Optionally includes shipment tracking information when includeShipment=true.",
	},
	'returns.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of return orders. Each return includes 4 retrieval method types (PL, RETURN_KIT, INBOUND, NOT_MAPPED) with items grouped by method. Empty arrays indicate no items use that method.',
	},
	'shipmentNotices.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels a shipment notice. Allowed only when notice status is SUBMITTED. Cascades all package item statuses to CANCELLED.',
	},
	'shipmentNotices.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new shipment notice order. Identify the source as SUPPLIER (with purchase_order_number) or OFFICE. Each shipment contains items identified by sku_id with a quantity.',
	},
	'shipmentNotices.get': {
		riskLevel: 'read',
		description:
			"Returns full details for a single shipment notice order belonging to the caller's organization. Each package item includes a full `inventories` list with individual serial numbers and inventory IDs.",
	},
	'shipmentNotices.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of shipment notice orders. V1 exposes a full `inventories` list per package item, replacing the single serial-number field in the legacy endpoint. Supports filtering by status, warehouse, and date range.',
	},
	'shipmentNotices.update': {
		riskLevel: 'destructive',
		description:
			'Partially updates a shipment notice and its packages/items. Editability follows the rule: shipment notice editable when SUBMITTED or PROCESSING with at least one PENDING package. Use `{id, delete: true}` on shipmentNoticePackages or items to remove them. Omit elements to preserve them. Add new packages or items by omitting `id`.',
	},
	'shipments.list': {
		riskLevel: 'read',
		description:
			'Returns shipment details for the provided tracking numbers, paginated. At least one tracking number must be supplied. Each result includes carrier, tracking status, and the order items associated with the shipment.',
	},
	'skus.get': {
		riskLevel: 'read',
		description:
			"Returns pricing and availability details for a single SKU available to the caller's organization. Returns 404 if the SKU does not exist or is not available to this organization.",
	},
	'skus.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of SKUs (stock-keeping units) available to the caller's organization for ordering. Each SKU represents a purchasable product variant with pricing and availability information. Optionally filter by category code (e.g. COMPUTER, MONITOR, HEADSET) to narrow results.",
	},
	'warehouses.get': {
		riskLevel: 'read',
		description:
			"Returns full details for a single warehouse accessible to the caller's organization.",
	},
	'warehouses.list': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of Firstbase warehouses that the caller's organization can use when creating inventory orders or shipment notices. Optionally filter by country code (ISO 3166-1 alpha-2). Page and size are 1-based and capped at 100 per page.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof firstbaseEndpointsNested
>;
