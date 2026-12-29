# @corsair-dev/etsy

Manage an Etsy shop through the Open API v3: listings, inventory, images, videos and digital files, orders (receipts, transactions, shipments), payments and ledger entries, shipping and return policies, sections, reviews and taxonomy.

## Install

```bash
pnpm add @corsair-dev/etsy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `app.getTokenScopes` | `etsy.api.app.getTokenScopes` | `read` | Checks which OAuth scopes an Etsy access token holds: send the full token (`<user_id>.<token>`) as `token`; the answer lists its `scopes`. The token never appears in an error. |
| `app.ping` | `etsy.api.app.ping` | `read` | Check to confirm connectivity to the Etsy API with an application. |
| `buyerTaxonomy.listNodes` | `etsy.api.buyerTaxonomy.listNodes` | `read` | Retrieves the full hierarchy tree of buyer taxonomy nodes. |
| `buyerTaxonomy.listProperties` | `etsy.api.buyerTaxonomy.listProperties` | `read` | Retrieves a list of product properties, with applicable scales and values, supported for a specific buyer taxonomy ID. |
| `economicOperators.create` | `etsy.api.economicOperators.create` | `write` | Creates a new economic operator (a manufacturer or EU responsible person record) for a specific shop, used for GPSR compliance on listings. `operator_name`, `email`, `first_line`, `city`, `zip`, `country_iso`, and `phone` are required and cannot be blank; `trademark_name`, `second_line`, and `phone_country_iso` are optional. |
| `economicOperators.get` | `etsy.api.economicOperators.get` | `read` | Retrieves a single economic operator, referenced by economic operator ID and shop ID. Returns `404` if the operator does not exist in the shop or has been deleted. See the GPSR Economic Operators Tutorial for the full guide. |
| `economicOperators.list` | `etsy.api.economicOperators.list` | `read` | Retrieves all economic operators (manufacturer and EU responsible person records) of a specific shop, used for GPSR compliance on listings. Deleted operators are not included. Use the `economic_operator_id` of an entry as `gpsr_manufacturer_id` or `gpsr_responsible_person_id` on a listing. See the GPSR Economic Operators Tutorial for the full guide. |
| `economicOperators.update` | `etsy.api.economicOperators.update` | `write` | Updates an EU economic operator (GPSR) of the shop by `economic_operator_id`; only the fields sent change. Send `null` for `trademark_name`, `second_line`, `state` or `phone_country_iso` to clear it. The plugin then sends the update as JSON, because a form body can't carry `null`; fields left out stay unchanged. `operator_name` is at most 50 characters; `state` is required for some countries. The change applies to every listing that names this operator. |
| `holidayPreferences.list` | `etsy.api.holidayPreferences.list` | `read` | Retrieves a list of holidays that are available to a shop to set a preference for. Currently only supported in the US and CA. |
| `holidayPreferences.update` | `etsy.api.holidayPreferences.update` | `write` | Updates the preference for whether the seller will process orders or not on the holiday. Currently only supported in the US and CA. |
| `ledgerEntries.get` | `etsy.api.ledgerEntries.get` | `read` | Reads one entry of the shop's payment account ledger by `ledger_entry_id`: amount, running balance, currency, description, reference type and id, and when it was created. Needs `transactions_r`. |
| `ledgerEntries.list` | `etsy.api.ledgerEntries.list` | `read` | Lists the shop's payment account ledger entries (each credit or debit to its Etsy Payments balance, with amount, running balance, currency, description and reference) created between `min_created` and `max_created` (Unix seconds, both required), with `limit`/`offset` paging. Needs `transactions_r`. |
| `listingFiles.delete` | `etsy.api.listingFiles.delete` | `destructive` | Deletes a file from a digital listing by `listing_file_id`. Deleting a listing's last file turns it into a physical listing. Returns `{ success: true }` once Etsy accepts the delete; call listingFiles.list for the files that remain. Needs `listings_w`. |
| `listingFiles.get` | `etsy.api.listingFiles.get` | `read` | Retrieves a single file associated with the given digital listing. Requesting a file from a physical listing returns an empty result. |
| `listingFiles.list` | `etsy.api.listingFiles.list` | `read` | Retrieves all the files associated with the given digital listing. Requesting files from a physical listing returns an empty result. |
| `listingFiles.upload` | `etsy.api.listingFiles.upload` | `destructive` | Uploads a new file for a digital listing, or associates an existing file with a specific listing. You must either provide the `listing_file_id` of an existing file, or the name and binary file data for a file to upload. Associating an existing file to a physical listing converts the physical listing into a digital listing, which removes all shipping costs and any product and inventory variations. |
| `listingImages.delete` | `etsy.api.listingImages.delete` | `destructive` | Open API V3 endpoint to delete a listing image. A copy of the file remains on our servers, and so a deleted image may be re-associated with the listing without re-uploading the original image; see uploadListingImage. |
| `listingImages.get` | `etsy.api.listingImages.get` | `read` | Retrieves the references and metadata for a listing image with a specific image ID. |
| `listingImages.list` | `etsy.api.listingImages.list` | `read` | Retrieves all listing image resources for a listing with a specific listing ID. |
| `listingImages.upload` | `etsy.api.listingImages.upload` | `write` | Uploads or assigns an image to a listing identified by a shop ID with a listing ID. To upload a new image, set the image file as the value for the `image` parameter. You can assign a previously deleted image to a listing using the deleted image's image ID in the `listing_image_id` parameter. When a request contains both `image` and `listing_image_id` parameter values, the endpoint uploads the image in the `image` parameter only. |
| `listingInventory.get` | `etsy.api.listingInventory.get` | `read` | Retrieves the inventory record for a listing. Listings you did not edit using the Etsy.com inventory tools have no inventory records. Only the owner of the listing may retrieve its inventory record. |
| `listingInventory.getProduct` | `etsy.api.listingInventory.getProduct` | `read` | Open API V3 endpoint to retrieve a ListingProduct by ID. |
| `listingInventory.update` | `etsy.api.listingInventory.update` | `destructive` | Replaces the inventory of a listing: every product with its SKU, property values and offerings (price, quantity, enabled), and which properties set price, quantity, SKU or processing profile (`*_on_property`). Products left out are removed, and new prices show on a live listing at once. The update fails if the SKUs, quantities, prices or processing profiles don't fit the `*_on_property` fields. Prices are floats: the amount divided by the divisor of Etsy's Money resource. |
| `listingPersonalization.delete` | `etsy.api.listingPersonalization.delete` | `destructive` | Removes all personalization questions from a listing, so buyers are no longer asked for personalization. Needs `listings_w`. |
| `listingPersonalization.get` | `etsy.api.listingPersonalization.get` | `read` | Retrieves a listing's personalization questions by listing ID. |
| `listingPersonalization.update` | `etsy.api.listingPersonalization.update` | `destructive` | Sets a listing's personalization questions (1 to 5: `text_input`, `dropdown`, `unlabeled_upload` or `labeled_upload`), so buyers answer them at checkout. The questions sent replace all of the listing's existing ones: a question left out is deleted (Etsy refuses that with 409 unless `supports_multiple_personalization_questions` is true). |
| `listingProperties.delete` | `etsy.api.listingProperties.delete` | `destructive` | Deletes a property for a Listing. |
| `listingProperties.list` | `etsy.api.listingProperties.list` | `read` | Lists a listing's properties (attributes such as color, material or size): each property's id and name, its scale, and the value ids and values set on the listing. Public: needs no OAuth scope. |
| `listingProperties.update` | `etsy.api.listingProperties.update` | `write` | Updates or populates the properties list defining product offerings for a listing. Each offering requires both a `value` and a `value_id` that are valid for a `scale_id` assigned to the listing or that you assign to the listing with this request. |
| `listings.createDraft` | `etsy.api.listings.createDraft` | `write` | Creates a physical draft listing product in a shop on the Etsy channel. |
| `listings.delete` | `etsy.api.listings.delete` | `destructive` | Open API V3 endpoint to delete a ShopListing. A ShopListing can be deleted only if the state is one of the following: SOLD_OUT, DRAFT, EXPIRED, INACTIVE, ACTIVE and is_available or ACTIVE and has seller flags: SUPRESSED (frozen), VACATION, CUSTOM_SHOPS (pattern), SELL_ON_FACEBOOK. |
| `listings.get` | `etsy.api.listings.get` | `read` | Retrieves a listing record by listing ID. Inactive, draft, and expired listings are visible only to the listing's owner, using an access token with the listings_r scope. |
| `listings.getMany` | `etsy.api.listings.getMany` | `read` | Allows to query multiple listing ids at once. Limit 100 ids maximum per query. Inactive, draft, and expired listings are returned only to the listing's owner, using an access token with the listings_r scope, and are omitted from the results for everyone else. |
| `listings.getManyInventory` | `etsy.api.listings.getManyInventory` | `read` | Retrieves the inventory record for each listing referenced by listing ID. Requires the `listings_r` OAuth scope. Limit 100 listing IDs per request. All requested listing IDs must exist — if any single ID is not found, the entire request returns a 404. SKUs within product records are only returned for listings owned by the authenticated user; they are stripped (returned as empty string) for listings owned by other sellers. |
| `listings.getManyShipping` | `etsy.api.listings.getManyShipping` | `read` | Retrieves the shipping profile for each listing referenced by listing ID. Requires the `shops_r` OAuth scope. Limit 100 listing IDs per request. All requested listing IDs must exist — if any single ID is not found, the entire request returns a 404. Shipping profile data (including `shipping_profile_id`) is only returned for listings owned by the authenticated user; it is nulled out for listings owned by other sellers. |
| `listings.listActive` | `etsy.api.listings.listActive` | `read` | A list of all active listings on Etsy paginated by their creation date. Without sort_order listings will be returned newest-first by default. |
| `listings.listActiveByShop` | `etsy.api.listings.listActiveByShop` | `read` | Retrieves a list of all active listings on Etsy in a specific shop, paginated by listing creation date. |
| `listings.listByReceipt` | `etsy.api.listings.listByReceipt` | `read` | Gets all listings associated with a receipt. |
| `listings.listByReturnPolicy` | `etsy.api.listings.listByReturnPolicy` | `read` | Gets all listings associated with a Return Policy. |
| `listings.listBySections` | `etsy.api.listings.listBySections` | `read` | Retrieves all the listings from the section of a specific shop. |
| `listings.listByShop` | `etsy.api.listings.listByShop` | `read` | Endpoint to list Listings that belong to a Shop. Listings can be filtered using the 'state' param. |
| `listings.listFeaturedByShop` | `etsy.api.listings.listFeaturedByShop` | `read` | Retrieves Listings associated to a Shop that are featured. |
| `listings.update` | `etsy.api.listings.update` | `destructive` | Updates a listing of the shop by `listing_id`; only the fields sent change. A field sent as `null` is cleared: the plugin then sends the update as JSON, because a form body can't carry `null`; fields left out stay unchanged. For example, `gpsr_serial_number: null` clears the serial number. Activating or manually renewing a physical listing needs a complete, valid shipping profile (`shipping_profile_id`) with its destinations and upgrades. Needs `listings_w`. |
| `listingTranslations.create` | `etsy.api.listingTranslations.create` | `write` | Creates a translation of a listing's `title`, `description` (both required) and `tags` in `language`, an IETF code of a language the shop is enrolled in (such as `de`, `fr`, `es`). Needs `listings_w`. |
| `listingTranslations.get` | `etsy.api.listingTranslations.get` | `read` | Reads a listing's translation in `language` (an IETF code such as `de`, `fr`, `es`): its title, description and tags. Public: needs no OAuth scope. |
| `listingTranslations.update` | `etsy.api.listingTranslations.update` | `write` | Replaces a listing's translation in `language` (an IETF code of a language the shop is enrolled in, such as `de`): `title` and `description` are required, `tags` optional. Needs `listings_w`. |
| `listingVariationImages.list` | `etsy.api.listingVariationImages.list` | `read` | Gets all variation images on a listing. |
| `listingVariationImages.update` | `etsy.api.listingVariationImages.update` | `write` | Creates variation images on a listing. `variation_images` is an array with inputs for the `property_id`, `value_id`, and `image_id` fields. `image_ids` are associated with a `ListingImage` on the listing associated with the provided `listing_id`. `property_id` and `value_id` pairs are associated with a `ListingProduct` on the listing associated with the provided `listing_id`. `variation_images` should not contain any duplicates. |
| `listingVideos.delete` | `etsy.api.listingVideos.delete` | `destructive` | Open API V3 endpoint to delete a listing video. A copy of the video remains on our servers, and so a deleted video may be re-associated with the listing without re-uploading the original video; see uploadListingVideo. |
| `listingVideos.get` | `etsy.api.listingVideos.get` | `read` | Retrieves a single video associated with the given listing. Requesting a video from a listing returns an empty result. |
| `listingVideos.list` | `etsy.api.listingVideos.list` | `read` | Retrieves all listing video resources for a listing with a specific listing ID. |
| `listingVideos.upload` | `etsy.api.listingVideos.upload` | `write` | Uploads a new video for a listing, or associates an existing video with a specific listing. You must either provide the `video_id` of an existing video, or the name and binary file data for a video to upload. If providing a `video_id`, the video must already be associated with the same shop as the listing, but it does not need to be currently associated with the listing. It's important to consider there is a rate limiting to perform 10 uploads per listing per day. |
| `payments.list` | `etsy.api.payments.list` | `read` | Retrieves a list of payments from a shop identified by `shop_id`. You can also filter results using a list of payment IDs. |
| `payments.listByLedgerEntries` | `etsy.api.payments.listByLedgerEntries` | `read` | Reads the payments behind ledger entries: pass `ledger_entry_ids` (a list of ledger entry ids); an entry that isn't a payment returns nothing. Each payment has its receipt, amounts, fees, adjustments and status. Needs `transactions_r`. |
| `payments.listByReceipt` | `etsy.api.payments.listByReceipt` | `read` | Retrieves a payment from a specific receipt, identified by `receipt_id`, from a specific shop, identified by `shop_id`. |
| `productionPartners.list` | `etsy.api.productionPartners.list` | `read` | Retrieves a list of production partners available in the specific Etsy shop identified by its shop ID. |
| `readinessStates.create` | `etsy.api.readinessStates.create` | `write` | Creates a processing profile (readiness state definition): whether products are `ready_to_ship` or `made_to_order`, and the processing time range (`min_processing_time`, `max_processing_time`, in `processing_time_unit`). |
| `readinessStates.delete` | `etsy.api.readinessStates.delete` | `destructive` | Deletes a ReadinessStateDefinition by given readiness state definition ID. If there any active offerings linked to the definition, this endpoint will throw a Bad Request error. If you want to delete a ReadinessStateDefinition that is linked to active offerings, you must link the offerings to a different readiness state definition. |
| `readinessStates.get` | `etsy.api.readinessStates.get` | `read` | Retrieves a ProcessingProfile referenced by readiness state definition ID. |
| `readinessStates.list` | `etsy.api.readinessStates.list` | `read` | Retrieves a list of ProcessingProfiles available in the specific Etsy shop identified by its shop ID. |
| `readinessStates.update` | `etsy.api.readinessStates.update` | `write` | Updates a processing profile (readiness state definition) by `readiness_state_definition_id`: its readiness state and processing time range. |
| `receipts.createShipment` | `etsy.api.receipts.createShipment` | `destructive` | Submits tracking information for a Shop Receipt, which creates a Shop Receipt Shipment entry for the given receipt_id. Each time you successfully submit tracking info, Etsy sends a notification email to the buyer User. When send_bcc is true, Etsy sends shipping notifications to the seller as well. When tracking_code and carrier_name aren't sent, the receipt is marked as shipped only. |
| `receipts.get` | `etsy.api.receipts.get` | `read` | Retrieves a receipt, identified by a receipt id, from an Etsy shop. NOTE Access to ShopReceipt's first_line, second_line, city, state, zip, country_iso and formatted_address is contingent in some regions to a preferred partnership status with Etsy. |
| `receipts.list` | `etsy.api.receipts.list` | `read` | Requests the Shop Receipts from a specific Shop, unfiltered or filtered by receipt id range or offset, date, paid, and/or shipped purchases. NOTE Access to ShopReceipt's first_line, second_line, city, state, zip, country_iso and formatted_address is contingent in some regions to a preferred partnership status with Etsy. |
| `receipts.update` | `etsy.api.receipts.update` | `destructive` | Updates the status of a receipt, identified by a receipt id, from an Etsy shop. NOTE Access to ShopReceipt's first_line, second_line, city, state, zip, country_iso and formatted_address is contingent in some regions to a preferred partnership status with Etsy. |
| `returnPolicies.consolidate` | `etsy.api.returnPolicies.consolidate` | `destructive` | Consolidates Return Policies by moving all listings from a source return policy to a destination return policy, and deleting the source return policy. This is commonly used in the event that a user attempts to update a Return Policy such that its data is a duplicate of some other Return Policy, which is prevented. |
| `returnPolicies.create` | `etsy.api.returnPolicies.create` | `write` | Creates a new Return Policy. Note: if either accepts_returns or accepts_exchanges is true, then a return_deadline is required. |
| `returnPolicies.delete` | `etsy.api.returnPolicies.delete` | `destructive` | Deletes an existing Return Policy. Deletion is only allowed for policies which have no associated listings – move them to another policy before attempting deletion. |
| `returnPolicies.get` | `etsy.api.returnPolicies.get` | `read` | Retrieves an existing Return Policy. |
| `returnPolicies.list` | `etsy.api.returnPolicies.list` | `read` | Returns a shop's list of existing Return Policies. |
| `returnPolicies.update` | `etsy.api.returnPolicies.update` | `write` | Updates an existing Return Policy. Note: if either accepts_returns or accepts_exchanges is true, then a return_deadline is required. |
| `reviews.listByListing` | `etsy.api.reviews.listByListing` | `read` | Open API V3 to retrieve the reviews for a listing given its ID. |
| `reviews.listByShop` | `etsy.api.reviews.listByShop` | `read` | Open API V3 to retrieve the reviews from a shop given its ID. |
| `sellerTaxonomy.listNodes` | `etsy.api.sellerTaxonomy.listNodes` | `read` | Retrieves the full hierarchy tree of seller taxonomy nodes. |
| `sellerTaxonomy.listProperties` | `etsy.api.sellerTaxonomy.listProperties` | `read` | Retrieves a list of product properties, with applicable scales and values, supported for a specific seller taxonomy ID. |
| `shippingCarriers.list` | `etsy.api.shippingCarriers.list` | `read` | Retrieves a list of available shipping carriers and the mail classes associated with them for a given country. |
| `shippingProfiles.create` | `etsy.api.shippingProfiles.create` | `write` | Creates a new ShippingProfile. You can pass a country iso code or a region when creating a ShippingProfile, but not both. Only one is required. You must pass either a shipping_carrier_id AND mail_class, or both min and max_delivery_days. |
| `shippingProfiles.createDestination` | `etsy.api.shippingProfiles.createDestination` | `write` | Creates a new shipping destination, which sets the shipping cost, carrier, and class for a destination in a shipping profile. createShopShippingProfileDestination assigns costs using the currency of the associated shop. Set the destination using either `destination_country_iso` or `destination_region`; `destination_country_iso` and `destination_region` are mutually exclusive — set one or the other. Setting both triggers error 400. |
| `shippingProfiles.createUpgrade` | `etsy.api.shippingProfiles.createUpgrade` | `write` | Creates a new shipping profile upgrade, which can establish a price for a shipping option, such as an alternate carrier or faster delivery. |
| `shippingProfiles.delete` | `etsy.api.shippingProfiles.delete` | `destructive` | Deletes a ShippingProfile by given id. |
| `shippingProfiles.deleteDestination` | `etsy.api.shippingProfiles.deleteDestination` | `destructive` | Deletes a shipping destination and removes the destination option from every listing that uses the associated shipping profile. A shipping profile requires at least one shipping destination, so this endpoint cannot delete the final shipping destination for any shipping profile. To delete the final shipping destination from a shipping profile, you must delete the entire shipping profile. |
| `shippingProfiles.deleteUpgrade` | `etsy.api.shippingProfiles.deleteUpgrade` | `destructive` | Deletes a shipping profile upgrade and removes the upgrade option from every listing that uses the associated shipping profile. |
| `shippingProfiles.get` | `etsy.api.shippingProfiles.get` | `read` | Retrieves a Shipping Profile referenced by shipping profile ID. |
| `shippingProfiles.list` | `etsy.api.shippingProfiles.list` | `read` | Retrieves a list of shipping profiles available in the specific Etsy shop identified by its shop ID. |
| `shippingProfiles.listDestinations` | `etsy.api.shippingProfiles.listDestinations` | `read` | Retrieves a list of shipping destination objects associated with a shipping profile. |
| `shippingProfiles.listUpgrades` | `etsy.api.shippingProfiles.listUpgrades` | `read` | Retrieves the list of shipping profile upgrades assigned to a specific shipping profile. |
| `shippingProfiles.update` | `etsy.api.shippingProfiles.update` | `write` | Changes the settings in a shipping profile. You can pass a country iso code or a region when updating a ShippingProfile, but not both. Only one is required. You must pass either a shipping_carrier_id AND mail_class, or both min and max_delivery_days. |
| `shippingProfiles.updateDestination` | `etsy.api.shippingProfiles.updateDestination` | `write` | Updates an existing shipping destination, which can set or reassign the shipping cost, carrier, and class for a destination. |
| `shippingProfiles.updateUpgrade` | `etsy.api.shippingProfiles.updateUpgrade` | `write` | Updates a shipping profile upgrade and updates any listings that use the shipping profile. |
| `shops.get` | `etsy.api.shops.get` | `read` | Retrieves the shop identified by a specific shop ID. |
| `shops.getByOwner` | `etsy.api.shops.getByOwner` | `read` | Retrieves the shop identified by the shop owner's user ID. |
| `shops.search` | `etsy.api.shops.search` | `read` | Open API V3 endpoint for searching shops by name. Note: We make every effort to ensure that frozen or removed shops are not included in the search results. However, rarely, due to timing issues, they may appear. |
| `shops.update` | `etsy.api.shops.update` | `destructive` | Updates a shop. Assumes that all string parameters are provided in the shop's primary language. Please note that the policy_additional field should only be set for shops located in the EU. Passing a value for this field for shops outside of the EU, will result in an error. |
| `shopSections.create` | `etsy.api.shopSections.create` | `write` | Creates a new section in a specific shop. |
| `shopSections.delete` | `etsy.api.shopSections.delete` | `destructive` | Deletes a section in a specific shop given a valid shop_section_id. |
| `shopSections.get` | `etsy.api.shopSections.get` | `read` | Retrieves a shop section, referenced by section ID and shop ID. |
| `shopSections.list` | `etsy.api.shopSections.list` | `read` | Retrieves the list of shop sections in a specific shop identified by shop ID. |
| `shopSections.update` | `etsy.api.shopSections.update` | `write` | Updates a section in a specific shop given a valid shop_section_id. |
| `transactions.get` | `etsy.api.transactions.get` | `read` | Reads one transaction of the shop (one purchased listing within a receipt) by `transaction_id`: buyer and seller ids, listing and product, quantity, price, shipping cost, variations, personalization and shipping dates. Needs `transactions_r`. |
| `transactions.list` | `etsy.api.transactions.list` | `read` | Retrieves the list of transactions associated with a shop. |
| `transactions.listByListing` | `etsy.api.transactions.listByListing` | `read` | Retrieves the list of transactions associated with a listing. |
| `transactions.listByReceipt` | `etsy.api.transactions.listByReceipt` | `read` | Retrieves the list of transactions associated with a specific receipt. |
| `userAddresses.get` | `etsy.api.userAddresses.get` | `read` | Open API V3 endpoint to retrieve a UserAddress for a User. |
| `userAddresses.list` | `etsy.api.userAddresses.list` | `read` | Open API V3 endpoint to retrieve UserAddresses for a User. |
| `users.get` | `etsy.api.users.get` | `read` | Retrieves a user profile based on a unique user ID. Access is limited to profiles of the authenticated user or linked buyers. For the primary_email field, specific app-based permissions are required and granted case-by-case. |
| `users.getMe` | `etsy.api.users.getMe` | `read` | Returns basic info for the user making the request. |

## Auth

Auth: API key, OAuth 2.0 (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/etsy

## License

Apache-2.0
