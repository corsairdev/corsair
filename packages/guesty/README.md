# @corsair-dev/guesty

Run short-term rentals in Guesty: listings, calendars, prices, reservations, guests, messages, payments, tasks and owners.

## Install

```bash
pnpm add @corsair-dev/guesty
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `guesty.api.account.get` | `read` | Read your Guesty account: its ID, settings and custom field values. |
| `accountCustomFields.create` | `guesty.api.accountCustomFields.create` | `write` | Add one or more custom fields to the account in a single request. Each field requires key, object and type; displayName is generated from the key, lowercased with spaces replaced by underscores, and any value you send for it is ignored. |
| `accountCustomFields.delete` | `guesty.api.accountCustomFields.delete` | `destructive` | Remove a custom field definition from the account. Returns the account's remaining custom fields. |
| `accountCustomFields.get` | `guesty.api.accountCustomFields.get` | `read` | Retrieve a single custom field definition by its ID. The field_id is the fieldId value returned when listing or creating custom fields. |
| `accountCustomFields.list` | `guesty.api.accountCustomFields.list` | `read` | Retrieve every custom field defined on the account, across all object types. Each field is returned with its fieldId, along with the key, displayName, object and type it was created with. |
| `accountCustomFields.replaceAll` | `guesty.api.accountCustomFields.replaceAll` | `destructive` | Replace the account's custom field definitions. The customFields array you send replaces the entire existing set, so any field you omit is removed from the account. Returns the account's complete custom field list. |
| `accounting.createExpense` | `guesty.api.accounting.createExpense` | `destructive` | Create a PMC expense (PMC pays the vendor). By default, 100% of the expense is applied to the PMC. If you provide expenseShare, the expense is split between PMC and a specific owner (the owner share portion is charged to the owner). Needs a paid Guesty add-on. |
| `accounting.createExpenseForListing` | `guesty.api.accounting.createExpenseForListing` | `destructive` | Create a PMC expense for a listing (PMC pays the vendor). The listing is taken from expenseShare.listingId, so send expenseShare to attach the expense to a listing — omitting it records the expense on the PMC alone, with no listing. expenseShare.shareSplit sets the owner portion: 0 keeps the full amount on the PMC while still attaching the listing, and a value between 0 and 1 charges that portion to the owner(s) — to expenseShare.ownerId when provided, otherwise spread across all owners of the listing. Needs a paid Guesty add-on. |
| `accounting.createOwnerCharge` | `guesty.api.accounting.createOwnerCharge` | `destructive` | Create charge for provided owner. Not idempotent: each call creates a new charge; verify whether it was created before retrying after a timeout. Needs a paid Guesty add-on. |
| `accounting.createOwnerChargeForListing` | `guesty.api.accounting.createOwnerChargeForListing` | `destructive` | Charge the owners of a listing. Without ownerId every owner of it is charged. Each call makes a new charge, so check before you repeat one. Needs a paid Guesty add-on. |
| `accounting.getDisbursement` | `guesty.api.accounting.getDisbursement` | `read` | Returns an account-scoped disbursement. A missing disbursement and a disbursement owned by another account both return 404. Mirrors the Disbursements report columns. accountNumber is masked to its last four digits; bankNumber (routing / bank identifier) is returned in full. Needs a paid Guesty add-on. |
| `accounting.listCategories` | `guesty.api.accounting.listCategories` | `read` | Lists categories, both predefined by Guesty® and created by users, sorted by name from A to Z. Use q to search by name. Needs a paid Guesty add-on. |
| `accounting.listDisbursements` | `guesty.api.accounting.listDisbursements` | `read` | Returns account-scoped disbursements with filtering, sorting, and offset pagination. Mirrors the Disbursements report columns. Monetary amount / line-item breakdown is intentionally out of scope for this resource — use journal entries filtered by triggers=DISBURSEMENT when you need amounts. Needs a paid Guesty add-on. |
| `accounting.searchAllJournalEntries` | `guesty.api.accounting.searchAllJournalEntries` | `read` | Returns recognized and unrecognized journal entries. Use the recognized parameter to return only one kind. Each entry includes its transaction category name (category, null when uncategorized). Entries flagged as reversed are not returned. The transactionDate boundaries use the account's time zone. Needs a paid Guesty add-on. |
| `accounting.searchJournalEntries` | `guesty.api.accounting.searchJournalEntries` | `read` | Returns only recognized journal entries. To include unrecognized entries, or to filter by recognition status, use GET /journal-entries/all. Entries flagged as reversed are not returned. The transactionDate boundaries use the account's time zone. Needs a paid Guesty add-on. |
| `additionalFees.assignListings` | `guesty.api.additionalFees.assignListings` | `destructive` | [Beta] Available only to customers with additional fees PAC (Property Assignment Component) enabled. Returns 403 when PAC is not enabled for the account; without PAC, an account-level fee applies to every listing that has useAccountAdditionalFees set to true instead. |
| `additionalFees.createForAccount` | `guesty.api.additionalFees.createForAccount` | `destructive` | Creates an account-level additional fee. listingId is not allowed in the body and is rejected with 400 (use the listing route for listing-level fees). Which listings the fee applies to depends on whether PAC (Property Assignment Component) is enabled for the account. |
| `additionalFees.createForListing` | `guesty.api.additionalFees.createForListing` | `destructive` | Creates an additional fee for the listing in the path; a listingId in the body is overridden by the path value. Fixed value, minAmount, and maxAmount use the listing currency. The response is the created fee, including its _id. |
| `additionalFees.delete` | `guesty.api.additionalFees.delete` | `destructive` | Deletes the additional fee and responds with the plain-text body OK. Deleting an account-level (PAC) fee closes its listing assignments; listing-level fees created from it are not deleted. |
| `additionalFees.listAssignedListings` | `guesty.api.additionalFees.listAssignedListings` | `read` | [Beta] Available only to customers with additional fees PAC (Property Assignment Component) enabled. Returns 403 when PAC is not enabled for the account; without PAC, an account-level fee applies to every listing that has useAccountAdditionalFees set to true instead. name is the listing title. |
| `additionalFees.listForAccount` | `guesty.api.additionalFees.listForAccount` | `read` | Returns account-level additional fees. These apply to listings with useAccountAdditionalFees set to true, or, when PAC (Property Assignment Component) is enabled, to the listings assigned to each fee. Hidden fees and attribution fields are omitted. |
| `additionalFees.listForListing` | `guesty.api.additionalFees.listForListing` | `read` | Returns the additional fees for the listing. Without PAC, these are the listing-level fees. With PAC (Property Assignment Component) enabled, the response is the effective set for the listing: account-level fees assigned to it, plus listing-level custom fees or overrides. |
| `additionalFees.quoteAmounts` | `guesty.api.additionalFees.quoteAmounts` | `read` | Calculates additional-fee amounts for the quote and returns them as { amounts }. Nothing is saved; the quote and fees are not modified. Each amount uses that fee's currency: listing currency for listing-level fees, account currency for PAC / account-level fees. |
| `additionalFees.setInquiryUpsells` | `guesty.api.additionalFees.setInquiryUpsells` | `destructive` | Sets the upsell fees on the inquiry's rate-plan quotes. The call replaces, not appends to, the upsell fees each targeted quote holds: the quote ends up with exactly the fees in additionalFeeIds. A fee that was on the quote and is left out is removed, and an empty additionalFeeIds removes all upsell fees. |
| `additionalFees.unassignListings` | `guesty.api.additionalFees.unassignListings` | `destructive` | [Beta] Available only to customers with additional fees PAC (Property Assignment Component) enabled. Returns 403 when PAC is not enabled for the account; without PAC, an account-level fee applies to every listing that has useAccountAdditionalFees set to true instead. |
| `additionalFees.update` | `guesty.api.additionalFees.update` | `destructive` | Partially updates an additional fee: fields omitted from the body keep their current values. A listingId in the body is ignored, so a fee cannot be moved between listings. |
| `addresses.geocode` | `guesty.api.addresses.geocode` | `read` | Turn a full address into coordinates and separate address fields. Nothing is saved. |
| `addresses.get` | `guesty.api.addresses.get` | `read` | Read the address of a property. |
| `addresses.update` | `guesty.api.addresses.update` | `destructive` | Replace the address of a property. If it is a multi-unit, all sub-units are updated too. |
| `addresses.updateComplex` | `guesty.api.addresses.updateComplex` | `destructive` | Replace the address of a complex. All its properties are updated too. |
| `airbnbExpectations.get` | `guesty.api.airbnbExpectations.get` | `read` | Read what a listing tells Airbnb guests to expect, such as stairs or noise. |
| `airbnbExpectations.replace` | `guesty.api.airbnbExpectations.replace` | `destructive` | Set what a listing tells Airbnb guests to expect. The list you send replaces the old one. |
| `airbnbResolutions.list` | `guesty.api.airbnbResolutions.list` | `read` | List the closed Airbnb resolutions of a reservation. |
| `amenities.get` | `guesty.api.amenities.get` | `read` | List the amenities of a property. |
| `amenities.listGroups` | `guesty.api.amenities.listGroups` | `read` | List the amenity groups. |
| `amenities.listSupported` | `guesty.api.amenities.listSupported` | `read` | Get a list of all supported amenities, including their names, groups and channels. |
| `amenities.replace` | `guesty.api.amenities.replace` | `destructive` | Set the amenities of a property. The list you send replaces the old one. |
| `basicFees.delete` | `guesty.api.basicFees.delete` | `destructive` | [Beta] Deletes basic fee configuration (cleaning fee) for a listing. |
| `basicFees.get` | `guesty.api.basicFees.get` | `read` | [Beta] Returns basic fee configuration (cleaning fee) for a single listing. |
| `basicFees.getForChannel` | `guesty.api.basicFees.getForChannel` | `read` | Read the cleaning fee of a listing for one booking channel: its own fee there, or the default of the listing. An empty reply means that neither is set. |
| `basicFees.list` | `guesty.api.basicFees.list` | `read` | [Beta] Returns basic fee configuration (cleaning fee) for the given listing IDs. Listing IDs with no basic fees configured are omitted from the 200 array (not 404). Pass listing IDs as repeated query parameters or a single comma-separated value (maximum 50). |
| `basicFees.replace` | `guesty.api.basicFees.replace` | `destructive` | [Beta] Creates the listing basic fees if none exist, or replaces them if they do. Replaces stored listing-default cleaningFee only when cleaningFee is sent; omitting it keeps the stored default. This PUT cannot clear only the listing default while keeping overrides — use DELETE on the listing to remove all basic fees for that listing. channelConfigurations is required: send [] to store no overrides (clears existing). When shouldUpdateSubUnits is true, child listings are overwritten with the same payload (not a merge of each child's previous settings). |
| `brands.getByProperty` | `guesty.api.brands.getByProperty` | `read` | Read the brand of a property. |
| `businessModels.assignListings` | `guesty.api.businessModels.assignListings` | `destructive` | Assign provided listings to appropriate Business model. Sends an assignment event to PAC sync and returns once the event is sent. The response does not wait for the listings to be assigned. Listings in the request are moved to this business model; each listing's existing assignment to another business model is replaced, and listings not in the request are unchanged. Needs a paid Guesty add-on. |
| `businessModels.create` | `guesty.api.businessModels.create` | `destructive` | Creates a new business model (version 1, status active) for the authenticated account. The document must contain exactly five pillars (nri, commission, fees, taxes, deductions), each with a defaultRule that has at least one split; the nri pillar also needs nriCompositions. The author of the new version is taken from the access token. Needs a paid Guesty add-on. |
| `businessModels.get` | `guesty.api.businessModels.get` | `read` | Returns one version of a business model with all its pillars, default and additional rules, splits and NRI compositions. Older versions can be read too; use the version history to find them. Needs a paid Guesty add-on. |
| `businessModels.getForReservation` | `guesty.api.businessModels.getForReservation` | `read` | With include=businessModel, returns the business model version that most recently calculated the charges of the reservation, with when and how it was processed. The reservation itself is not looked up, so an unknown id is not an error. Needs a paid Guesty add-on. |
| `businessModels.getPillar` | `guesty.api.businessModels.getPillar` | `read` | Returns one pillar of a business model version with its defaultRule, additional rules, splits and, for the nri pillar, nriCompositions. Needs a paid Guesty add-on. |
| `businessModels.list` | `guesty.api.businessModels.list` | `read` | Returns the latest version of each business model in the account, with a short summary of its pillars (id and type). Use "Get business model" for the full content. status, category and search filter on that latest version. Results are cursor-paginated. Needs a paid Guesty add-on. |
| `businessModels.listLight` | `guesty.api.businessModels.listLight` | `read` | Get list of Business Models by accountId, pass includeAssignedListings=true to include per-model assignedListings. Needs a paid Guesty add-on. |
| `businessModels.listPillars` | `guesty.api.businessModels.listPillars` | `read` | Returns the pillars with the given ids. Ids that do not exist in the account are returned in notFoundIds instead of failing the request. Send between 1 and 50 ids per request. Needs a paid Guesty add-on. |
| `businessModels.listReservations` | `guesty.api.businessModels.listReservations` | `read` | Returns the reservations whose charges were calculated with this exact business model version, one row per reservation with its most recent processing by this version. Reservations processed by other versions of the same business model are not included. Ordered by reservation id and cursor-paginated. Needs a paid Guesty add-on. |
| `businessModels.listVersions` | `guesty.api.businessModels.listVersions` | `read` | Returns the versions of the business model that the given version belongs to, newest first by default (see sort). Any version id of the business model returns the same list. Results are cursor-paginated. Needs a paid Guesty add-on. |
| `businessModels.update` | `guesty.api.businessModels.update` | `destructive` | Business models are versioned: an update never changes an existing version. It saves the document as the next version of the business model, which becomes the current one; earlier versions become inactive and keep their ids. Listings assigned to the business model follow the new version. The author of the new version is taken from the access token. Needs a paid Guesty add-on. |
| `businessModels.updateCategory` | `guesty.api.businessModels.updateCategory` | `write` | Updates only whitelisted fields without requiring full Business Model payload. Creates new version with updated fields. Currently supports: category. Needs a paid Guesty add-on. |
| `businessModels.updatePillar` | `guesty.api.businessModels.updatePillar` | `destructive` | Replaces one pillar and saves the result as the next version of its business model. The other four pillars and the business model settings are copied from the current (latest) version, so the pillar id may come from an older version without undoing later changes. Read-only fields in the body are ignored; the author of the new version is taken from the access token. If another request saves a newer version first, this one fails with 409 instead of overwriting it. Needs a paid Guesty add-on. |
| `calendar.get` | `guesty.api.calendar.get` | `read` | Read the price, minimum stay and availability of each day of one listing. |
| `calendar.getMinified` | `guesty.api.calendar.getMinified` | `read` | Read the calendar of one listing in a shorter form, good for long date ranges. |
| `calendar.listBlockLogs` | `guesty.api.calendar.listBlockLogs` | `read` | Read who blocked or opened dates, and when. |
| `calendar.listForListings` | `guesty.api.calendar.listForListings` | `read` | Read the calendars of several listings for a date range. |
| `calendar.update` | `guesty.api.calendar.update` | `destructive` | Set the price, minimum stay or availability of a listing for a range of dates. The booking channels get the change. |
| `calendar.updateMany` | `guesty.api.calendar.updateMany` | `destructive` | Set price, minimum stay or availability for several listings and date ranges at once. The booking channels get the change. |
| `channelCommissions.create` | `guesty.api.channelCommissions.create` | `destructive` | Creates a single channel commission for a channel and source. Omit unitTypeId for an account-level commission. Provide unitTypeId for a listing-level commission. When the level is ACCOUNT, account-level commissions are used instead. commission, tax, and isPreDeduct are optional. |
| `channelCommissions.delete` | `guesty.api.channelCommissions.delete` | `destructive` | Deletes a channel commission by its channelCommissionId — the _id of an item from GET /account, GET /unit-type/{unitTypeId}, or GET /unit-type/{unitTypeId}/actual. If it is the last commission for that account or listing, all commissions at that level are removed. Success returns no body. |
| `channelCommissions.getLevel` | `guesty.api.channelCommissions.getLevel` | `read` | Returns whether the listing uses account-level or listing-level channel commissions. levelEntityType is ACCOUNT when reservations on this listing should take commissions from account settings, or UNIT_TYPE when they should use listing-specific commissions. |
| `channelCommissions.listEffective` | `guesty.api.channelCommissions.listEffective` | `read` | Returns the channel commissions that currently apply to the listing, after resolving the listing level configuration. If the listing is configured to use account settings (levelEntityType = ACCOUNT), account-level commissions are returned. |
| `channelCommissions.listForAccount` | `guesty.api.channelCommissions.listForAccount` | `read` | Returns all account-level channel commission entries for the authenticated account. Each item includes commission percentage, tax, channel/source, and levelEntityType set to ACCOUNT. Returns an empty array when no account-level configuration exists. |
| `channelCommissions.listForListing` | `guesty.api.channelCommissions.listForListing` | `read` | Returns channel commission entries stored specifically for the given listing (unit type). This does not resolve account-level inheritance — it returns only listing-level stored values. Each item includes levelEntityType set to UNIT_TYPE. |
| `channelCommissions.replaceForAccount` | `guesty.api.channelCommissions.replaceForAccount` | `destructive` | Replaces all account-level channel commissions for the authenticated account. Send an array of channel and source commission definitions. Each item requires channel and source; tax and commission are optional (same as POST/PATCH). If none exist yet, they are created. Any account-level commissions missing from the body are removed (an empty array removes all account-level commissions). |
| `channelCommissions.replaceForListing` | `guesty.api.channelCommissions.replaceForListing` | `destructive` | Replaces all listing-level channel commissions for the given listing. Send an array of channel and source commission definitions. Each item requires channel and source; tax and commission are optional (same as POST/PATCH). If none exist yet, they are created. Any listing-level commissions missing from the body are removed (an empty array removes all listing-level commissions). |
| `channelCommissions.setForReservation` | `guesty.api.channelCommissions.setForReservation` | `destructive` | Sets a custom channel commission amount on a reservation and updates the folio. Send the new amount in the reservation currency and realizationDates for when it should be recognized. Realization-date rules: - Dates are evaluated in the listing timezone. There must be enough days left before checkout. |
| `channelCommissions.setLevel` | `guesty.api.channelCommissions.setLevel` | `destructive` | Sets whether channel commissions for reservations on this listing are taken from account-level or listing-level settings. Send levelEntityType: ACCOUNT to inherit account commissions, or UNIT_TYPE to use listing-specific commissions. |
| `channelCommissions.update` | `guesty.api.channelCommissions.update` | `destructive` | Updates an existing channel commission identified by channelCommissionId (the _id from a GET response). Omit unitTypeId for an account-level commission. Provide unitTypeId for a listing-level commission. The body must use the same channel and source as the existing entry. Omit commission or tax to remove them from this entry. |
| `complexes.assignProperties` | `guesty.api.complexes.assignProperties` | `write` | Put properties into a complex. |
| `complexes.create` | `guesty.api.complexes.create` | `write` | Create a complex, which groups properties at one place. |
| `complexes.delete` | `guesty.api.complexes.delete` | `destructive` | Delete a complex. |
| `complexes.get` | `guesty.api.complexes.get` | `read` | Read one complex. |
| `complexes.list` | `guesty.api.complexes.list` | `read` | Get a list of all complexes, including their IDs, titles, nicknames, propertyIds, and tags. |
| `complexes.unassignProperties` | `guesty.api.complexes.unassignProperties` | `write` | Take properties out of a complex. |
| `complexes.update` | `guesty.api.complexes.update` | `write` | Rename a complex or change its tags. The tags you send replace the old ones. |
| `contacts.create` | `guesty.api.contacts.create` | `write` | Add a contact to the phone book. |
| `contacts.delete` | `guesty.api.contacts.delete` | `destructive` | Permanently deletes a contact from the phonebook. |
| `contacts.get` | `guesty.api.contacts.get` | `read` | Read one contact. |
| `contacts.list` | `guesty.api.contacts.list` | `read` | List the contacts of the phone book. |
| `contacts.update` | `guesty.api.contacts.update` | `write` | Change a contact. A list you send replaces the old one. |
| `conversations.addPost` | `guesty.api.conversations.addPost` | `write` | Add a post to a conversation without sending it to anyone, such as a call note. |
| `conversations.get` | `guesty.api.conversations.get` | `read` | Read one conversation. |
| `conversations.list` | `guesty.api.conversations.list` | `read` | List conversations with guests and owners. Filter by status, reservation, listing, guest or who it is assigned to. |
| `conversations.listPosts` | `guesty.api.conversations.listPosts` | `read` | Read the messages of a conversation, newest first. Give a limit in the first call: the reply then holds a cursor for the next page. |
| `conversations.sendMessage` | `guesty.api.conversations.sendMessage` | `destructive` | Send a message to the guest or owner. The module picks the way: email, SMS, WhatsApp, Airbnb and others. Conversations with owners don't take airbnb2, and a platform message there goes out as an email. |
| `descriptions.get` | `guesty.api.descriptions.get` | `read` | Read the title and descriptions of a listing in a language, or in all of them. |
| `descriptions.getForChannel` | `guesty.api.descriptions.getForChannel` | `read` | [Beta] Read the title and descriptions that one channel shows. |
| `descriptions.getForSet` | `guesty.api.descriptions.getForSet` | `read` | [Beta] Read the title and descriptions of one description set. |
| `descriptions.listChannels` | `guesty.api.descriptions.listChannels` | `read` | List the channels that can have their own descriptions. |
| `descriptions.listLanguages` | `guesty.api.descriptions.listLanguages` | `read` | List the languages that descriptions can have. |
| `descriptions.listListingLanguages` | `guesty.api.descriptions.listListingLanguages` | `read` | [Beta] List the languages of a listing. |
| `descriptions.setListingLanguages` | `guesty.api.descriptions.setListingLanguages` | `destructive` | [Beta] Set the languages of a listing. The list you send replaces the old one. |
| `descriptions.update` | `guesty.api.descriptions.update` | `destructive` | Write the title and descriptions of a listing in one language. Guests see them on the booking channels. |
| `descriptionSets.create` | `guesty.api.descriptionSets.create` | `write` | [Beta] Create a set of descriptions of a listing for some channels. |
| `descriptionSets.delete` | `guesty.api.descriptionSets.delete` | `destructive` | [Beta] Delete a description set. |
| `descriptionSets.list` | `guesty.api.descriptionSets.list` | `read` | Retrieve a list of description sets for a specific Listing. |
| `descriptionSets.update` | `guesty.api.descriptionSets.update` | `destructive` | [Beta] Rename a description set or change its channels. The channels you send replace the old ones. |
| `expenseRules.create` | `guesty.api.expenseRules.create` | `destructive` | Creates a recurring expense rule and assigns it to the given listings. Status can be draft or active. For active, categoryId, the chargeable, share, vendor and channels groups, tax.isTaxEnabled and a non-empty listingIds are required. Currency is taken from the account. Needs a paid Guesty add-on. |
| `expenseRules.get` | `guesty.api.expenseRules.get` | `read` | Retrieves a recurring expense rule by its ID. Returns the rule with its chargeable, share, vendor, channels and tax groups, status, prototypeId, assignedListingsCount, and currently assigned listingIds. Needs a paid Guesty add-on. |
| `expenseRules.list` | `guesty.api.expenseRules.list` | `read` | Lists recurring expense rules for the account with filters and offset pagination. Returns one item per rule version (id), not collapsed by prototypeId. By default only active and draft rules are returned; pass status to include inactive or archived. Needs a paid Guesty add-on. |
| `expenses.addAttachments` | `guesty.api.expenses.addAttachments` | `write` | Adds one or more attachments to an existing expense without replacing previously added ones. Accepts up to 10 attachments per request. Each attachment requires: url, urlThumbnail, extension, and fileName. Needs a paid Guesty add-on. |
| `expenses.cancel` | `guesty.api.expenses.cancel` | `destructive` | Sets the expense status to CANCELED, deletes all associated Journal Entries. Supports cancellation of expenses in SCHEDULED, SUBMITTED, or INSUFFICIENT_FUNDS status. Rejects cancellation for PAID or already CANCELED expenses. Rejects cancellation when any associated Journal Entry is locked, reconciled, or disbursed. Needs a paid Guesty add-on. |
| `expenses.create` | `guesty.api.expenses.create` | `destructive` | Creates a new manual expense. Validates the expense date against the lock period and rejects creation if the date is locked. Required fields: name, expenseDate, categoryId, chargeableAmount, currency, paymentShareAmountType, revenueShareAmountType, shares, and shareOption. Type (owner_charge or pmc_expense) is optional. If omitted, it is derived from the shares array: PMC_EXPENSE when PMC pays (or both PMC and Owner pay), OWNER_CHARGE when only Owner pays. Needs a paid Guesty add-on. |
| `expenses.deleteAttachment` | `guesty.api.expenses.deleteAttachment` | `destructive` | Deletes a single attachment from an existing expense by its attachment ID. Returns the updated expense after the attachment is removed. Needs a paid Guesty add-on. |
| `expenses.get` | `guesty.api.expenses.get` | `read` | Retrieves a specific expense by its ID. Returns expense details including current version (amount, status, dates) and attachments. Needs a paid Guesty add-on. |
| `expenses.list` | `guesty.api.expenses.list` | `read` | Retrieves expenses with optional filtering and pagination. Filters by status (comma-separated), category, vendor, owner, listing, reservation IDs, and date ranges. Returns up to 100 items per page. Defaults to 50 items, sorted by creation date descending. Needs a paid Guesty add-on. |
| `exportedCalendars.create` | `guesty.api.exportedCalendars.create` | `destructive` | Create the calendar link of a listing. Anyone with the link can read when the listing is booked. |
| `exportedCalendars.delete` | `guesty.api.exportedCalendars.delete` | `destructive` | Delete the calendar link of a listing. Services that use the link get a 404 from then on. |
| `exportedCalendars.get` | `guesty.api.exportedCalendars.get` | `read` | Read one exported calendar with its link. |
| `exportedCalendars.getActive` | `guesty.api.exportedCalendars.getActive` | `read` | Read the exported calendar of a listing with its link. A listing has one at most. |
| `exportedCalendars.update` | `guesty.api.exportedCalendars.update` | `destructive` | Change how many days the exported events are moved. The export starts again. |
| `externalLinks.create` | `guesty.api.externalLinks.create` | `write` | Save a link on a property, such as a house manual. |
| `externalLinks.delete` | `guesty.api.externalLinks.delete` | `destructive` | Remove a saved link from a property. |
| `externalLinks.list` | `guesty.api.externalLinks.list` | `read` | List the links that are saved on a property, such as a house manual. |
| `externalLinks.reorder` | `guesty.api.externalLinks.reorder` | `write` | Sets the display order of links. Send linkIds in the order you want (first id = first link). Only the ids you send are moved to the top in that order; any other links for the property stay at the bottom unchanged. All ids must exist for this property; no duplicates. Use GET to obtain current ids. |
| `externalLinks.update` | `guesty.api.externalLinks.update` | `write` | Change the address or the name of a saved link. |
| `financials.get` | `guesty.api.financials.get` | `read` | Retrieve a listing's pricing and fee setup, covering its base price, extra-person and cleaning fees, security deposit and channel commission. Where a connected channel overrides one of these values, the override is returned alongside the default under that channel's name. |
| `financials.update` | `guesty.api.financials.update` | `destructive` | Change the prices of a listing: base price, weekend price, cleaning fee, security deposit and extra-person fee. Guests see them on the booking channels. The token's app needs admin rights. |
| `groupReservations.create` | `guesty.api.groupReservations.create` | `destructive` | Book several stays as one group, from quotes. The account's automations may message the guest. |
| `groupReservations.get` | `guesty.api.groupReservations.get` | `read` | Get group reservation by group id, including it's sub reservations (up to 25 sub reservations) |
| `groups.create` | `guesty.api.groups.create` | `destructive` | Create a combo property or property variant (duplicates) to organize related listings with a designated primary listing. The term group refers to both types: COMBO (combo properties) and DUPLICATES (property variants). Check out our Help Center to learn more about these property types. |
| `groups.delete` | `guesty.api.groups.delete` | `destructive` | Delete a combo property or property variant (group) and disassociate all its members. All associated Smart Calendar Rules will be removed. The term group refers to both types: COMBO (combo properties) and DUPLICATES (property variants). |
| `groups.get` | `guesty.api.groups.get` | `read` | Read one group of listings with its members. |
| `groups.list` | `guesty.api.groups.list` | `read` | Retrieve a paginated list of combo properties and property variants (groups) for the account. The term group refers to both types: COMBO (combo properties) and DUPLICATES (property variants). Supports optional filtering by group type. |
| `groups.update` | `guesty.api.groups.update` | `destructive` | Modify a combo property or property variant (group) by adding or removing members, or changing the primary listing. Provide the complete list of members after the update. The term group refers to both types: COMBO (combo properties) and DUPLICATES (property variants). |
| `guestApp.getCheckInSummary` | `guesty.api.guestApp.getCheckInSummary` | `read` | Get a link to the summary of a guest's check-in form. The link works for 1 hour. |
| `guestCodes.get` | `guesty.api.guestCodes.get` | `read` | Read the door codes of a reservation whose check-out is still ahead. The guest's own codes have the purpose GUEST. |
| `guestFolio.createInvoiceItem` | `guesty.api.guestFolio.createInvoiceItem` | `destructive` | Adds an invoice item to the reservation's folio and returns the updated folio. Use this when you need to add a one-off charge (for example an additional fee, cleaning fee, or tax) to an existing reservation. The folio is recalculated after the item is added. |
| `guestFolio.getOverview` | `guesty.api.guestFolio.getOverview` | `read` | Retrieves a financial overview for one or more reservations from the guest folio. Field selection You must specify at least one field to return via the fields query parameter. reservationId is always included in every result, even if not listed in fields. |
| `guestFolio.listInvoiceItems` | `guesty.api.guestFolio.listInvoiceItems` | `read` | Retrieves invoice items for one or more reservations. Field selection You must specify at least one field to return via the fields query parameter. Use the exact enum values listed — any unrecognized field name results in a 400 error. The parent name alone (e.g. adjustments.amount, adjustments.type). |
| `guestFolio.listSettingsSnapshots` | `guesty.api.guestFolio.listSettingsSnapshots` | `read` | View the tax, fee, commission, and currency conversion settings that were used to calculate each reservation's financials for every stay. These settings reflect what was applied at the time of calculation, which may differ from your current account or listing setup. |
| `guests.create` | `guesty.api.guests.create` | `write` | Add a guest. |
| `guests.get` | `guesty.api.guests.get` | `read` | Read one guest. fields names what to return, separated by spaces. |
| `guests.list` | `guesty.api.guests.list` | `read` | List or search guests. columns names the fields to return, separated by spaces. |
| `guests.update` | `guesty.api.guests.update` | `destructive` | Change a guest. Guesty does not say whether fields you leave out stay, so read the guest first. A list you send replaces the old one, and tags has to be sent each time. |
| `houseRules.get` | `guesty.api.houseRules.get` | `read` | Read the house rules of a property. |
| `houseRules.list` | `guesty.api.houseRules.list` | `read` | List the house rules of several properties. |
| `houseRules.update` | `guesty.api.houseRules.update` | `destructive` | Change the house rules of a property: children, pets, smoking, events, quiet hours and minimum age. Guests book under these rules. |
| `houseRules.updateMany` | `guesty.api.houseRules.updateMany` | `destructive` | Change the house rules of several properties at once. Guests book under these rules. |
| `importedCalendars.create` | `guesty.api.importedCalendars.create` | `destructive` | Import an outside calendar by its iCal link. Its events block dates of the listing at once. |
| `importedCalendars.delete` | `guesty.api.importedCalendars.delete` | `destructive` | Remove an imported calendar. The strategy decides what happens to the events it brought in. |
| `importedCalendars.get` | `guesty.api.importedCalendars.get` | `read` | Read one imported calendar with its state. |
| `importedCalendars.list` | `guesty.api.importedCalendars.list` | `read` | List the outside calendars that block dates of a listing. |
| `importedCalendars.pause` | `guesty.api.importedCalendars.pause` | `destructive` | Stop importing an outside calendar. New bookings there no longer block dates here. |
| `importedCalendars.resume` | `guesty.api.importedCalendars.resume` | `destructive` | Start importing a paused calendar again. |
| `importedCalendars.update` | `guesty.api.importedCalendars.update` | `destructive` | Rename an imported calendar or move its events by some days. The import starts again if you move them. |
| `integrations.get` | `guesty.api.integrations.get` | `read` | Read one connected channel or service. Its stored sign-in is left out. |
| `integrations.list` | `guesty.api.integrations.list` | `read` | List the booking channels and services that are connected to the account. Their stored sign-ins are left out. |
| `listingCustomFields.delete` | `guesty.api.listingCustomFields.delete` | `destructive` | Remove a custom field value from a property, and from its sub-units if you ask for that. |
| `listingCustomFields.get` | `guesty.api.listingCustomFields.get` | `read` | Read one custom field value of a property. |
| `listingCustomFields.list` | `guesty.api.listingCustomFields.list` | `read` | List the custom field values of a property. |
| `listingCustomFields.update` | `guesty.api.listingCustomFields.update` | `write` | Set custom field values of a property. Fields you leave out stay. |
| `listingCustomFields.updateWithSubUnits` | `guesty.api.listingCustomFields.updateWithSubUnits` | `destructive` | Set custom field values of a multi-unit property and overwrite them in its sub-units. |
| `listingLogs.list` | `guesty.api.listingLogs.list` | `read` | Read who changed what on a property. |
| `listings.create` | `guesty.api.listings.create` | `destructive` | Create a listing on your account. The address you supply is geocoded to resolve its coordinates. A new listing is unlisted until you publish it, and check-in and check-out default to 15:00 and 11:00 when defaultCheckInTime and defaultCheckOutTime are omitted. |
| `listings.delete` | `guesty.api.listings.delete` | `destructive` | Permanently delete a listing. A listing that is still connected to a channel cannot be deleted — disconnect it from all its integrations first. Detach the listing from any complex or multi-unit listing before deleting it — the endpoint attempts this itself, but the deletion fails if either step cannot be completed. |
| `listings.emailReport` | `guesty.api.listings.emailReport` | `destructive` | Email the listings report to someone. |
| `listings.exportCsv` | `guesty.api.listings.exportCsv` | `read` | Get the listings as a CSV table. |
| `listings.get` | `guesty.api.listings.get` | `read` | Retrieve a single listing by its ID. By default the full listing is returned; pass fields to select only the properties you need. |
| `listings.list` | `guesty.api.listings.list` | `read` | Retrieve the listings on your account as a paginated result set carrying results, fields and limit. Combine the filter parameters to narrow the set, or pass viewId to apply the filters, fields and sort order saved in a view. |
| `listings.listCities` | `guesty.api.listings.listCities` | `read` | List the cities your listings are located in. Returns a flat array of unique city names sorted alphabetically, so you can build a city filter without pulling every listing. |
| `listings.listTags` | `guesty.api.listings.listTags` | `read` | List the tags used across your listings. Returns a flat array of unique tag names sorted alphabetically, so you can build a tag filter without pulling every listing. |
| `listings.update` | `guesty.api.listings.update` | `destructive` | Change the set-up of a listing: size, type, address, check-in times, sub-units, the texts guests see, and whether it is active. Prices are in financials.update, the title in descriptions.update. Only the fields you send change, but a list or a publicDescription you send replaces the old one. |
| `listings.updateAvailabilitySettings` | `guesty.api.listings.updateAvailabilitySettings` | `destructive` | Update how a listing's calendar behaves: whether dates are open or blocked by default, the minimum nights required at different times of year, and how much preparation time to leave between reservations. |
| `listings.updateDetails` | `guesty.api.listings.updateDetails` | `write` | Change the nickname, tags, trash days, Wi-Fi and cleaning notes of a listing. Texts for guests are in listings.update and descriptions.update. Only the fields you send change, and a list you send replaces the old one. |
| `ownerCapital.get` | `guesty.api.ownerCapital.get` | `read` | Returns an owner's working capital in the account currency. Working capital is the reserve balance held for the owner and used in owner accounting (for example owner statements and balances). Needs a paid Guesty add-on. |
| `ownerCapital.set` | `guesty.api.ownerCapital.set` | `destructive` | Sets the working capital amount of an owner in the account currency, replacing the current value. If the value is unchanged, nothing is recorded. Otherwise the change is saved with an audit entry. workingCapital is required. This operation is idempotent. Needs a paid Guesty add-on. |
| `ownerDocuments.create` | `guesty.api.ownerDocuments.create` | `write` | Save a PDF with an owner, such as a contract. The owner does not see it. |
| `ownerDocuments.createShared` | `guesty.api.ownerDocuments.createShared` | `destructive` | Save a PDF with an owner and share it in the owner's portal. |
| `ownerDocuments.delete` | `guesty.api.ownerDocuments.delete` | `destructive` | Delete an owner document. |
| `ownerDocuments.download` | `guesty.api.ownerDocuments.download` | `read` | Download the PDF of an owner document. |
| `ownerDocuments.get` | `guesty.api.ownerDocuments.get` | `read` | Read the details of one owner document. |
| `ownerDocuments.list` | `guesty.api.ownerDocuments.list` | `read` | List the documents of an owner. |
| `ownerDocuments.setSharing` | `guesty.api.ownerDocuments.setSharing` | `destructive` | Share an owner document in the owner's portal, or stop sharing it. |
| `ownerDocuments.updateDetails` | `guesty.api.ownerDocuments.updateDetails` | `write` | Change the name, type, dates or description of an owner document. |
| `ownerPayouts.create` | `guesty.api.ownerPayouts.create` | `destructive` | Set the bank account an owner gets paid to. |
| `ownerPayouts.createMany` | `guesty.api.ownerPayouts.createMany` | `destructive` | Set the bank accounts of several owners. The reply says which ones worked. |
| `ownerPayouts.get` | `guesty.api.ownerPayouts.get` | `read` | Read how an owner gets paid, with the bank account. |
| `ownerPayouts.update` | `guesty.api.ownerPayouts.update` | `destructive` | Change the bank account an owner gets paid to. |
| `ownerReservations.createConfirmed` | `guesty.api.ownerReservations.createConfirmed` | `destructive` | Book a confirmed stay for an owner. It blocks the dates at once. |
| `owners.create` | `guesty.api.owners.create` | `destructive` | Add an owner. Active owners can get access to the owner portal. |
| `owners.createGuest` | `guesty.api.owners.createGuest` | `write` | Make a guest record for an owner, so they can book their own stays. |
| `owners.createMany` | `guesty.api.owners.createMany` | `destructive` | Add several owners with their listings. Active owners can get access to the owner portal. |
| `owners.delete` | `guesty.api.owners.delete` | `destructive` | Delete an owner. |
| `owners.get` | `guesty.api.owners.get` | `read` | Read one owner. |
| `owners.list` | `guesty.api.owners.list` | `read` | List or search owners. |
| `owners.update` | `guesty.api.owners.update` | `destructive` | Change an owner, including the email they sign in with and what their portal shows. Only the fields you send change. |
| `owners.updateNotes` | `guesty.api.owners.updateNotes` | `write` | Change the notes, phone or address of an owner. |
| `ownerships.getForListing` | `guesty.api.ownerships.getForListing` | `read` | Read who owns a listing and their shares. |
| `ownerships.getForOwner` | `guesty.api.ownerships.getForOwner` | `read` | Read which listings an owner has and their share of each. |
| `ownerships.replaceForListing` | `guesty.api.ownerships.replaceForListing` | `destructive` | Set who owns a listing and their shares. The list you send replaces the old one, so owners you leave out lose the listing. |
| `ownerStatements.list` | `guesty.api.ownerStatements.list` | `read` | Returns owner statement metadata with table-parity fields (listings, business models, status, sharing channels, generation date, minimum account balance) and presigned PDF download URLs (valid for 1 hour). |
| `paymentMethods.create` | `guesty.api.paymentMethods.create` | `destructive` | Vaults a payment method for a guest. Card details are not sent here. Send exactly one of _id or stripeCardToken. |
| `paymentMethods.get` | `guesty.api.paymentMethods.get` | `read` | Read one saved payment method. |
| `paymentMethods.list` | `guesty.api.paymentMethods.list` | `read` | Lists payment methods for a guest or a reservation. Provide exactly one of guestId or reservationId. |
| `paymentProviders.assignListings` | `guesty.api.paymentProviders.assignListings` | `destructive` | Assign listings to a Stripe payment processing account, so that payments collected for those listings are processed through it. |
| `paymentProviders.get` | `guesty.api.paymentProviders.get` | `read` | Read one payment provider. |
| `paymentProviders.getDefault` | `guesty.api.paymentProviders.getDefault` | `read` | Read the default payment provider of the account. |
| `paymentProviders.getForListing` | `guesty.api.paymentProviders.getForListing` | `read` | Read which payment provider a listing uses. |
| `paymentProviders.getStats` | `guesty.api.paymentProviders.getStats` | `read` | Read how many listings each payment provider serves. |
| `paymentProviders.getSummary` | `guesty.api.paymentProviders.getSummary` | `read` | Read a summary of the payment providers of the account. |
| `paymentReports.listPayouts` | `guesty.api.paymentReports.listPayouts` | `read` | Read what each GuestyPay payout consists of, to reconcile it with the bank. |
| `paymentReports.listTransactions` | `guesty.api.paymentReports.listTransactions` | `read` | List the card transactions of the GuestyPay providers, by date, sub-account or reservation. |
| `payments.cancel` | `guesty.api.payments.cancel` | `destructive` | Cancels a payment in status PENDING or PENDING_AUTH, or a succeeded recorded payment. A payment that already has refunds cannot be cancelled. |
| `payments.capture` | `guesty.api.payments.capture` | `destructive` | Take the money held by an authorization hold. It returns the new payment. Read status in the reply: a payment can come back as failed. |
| `payments.charge` | `guesty.api.payments.charge` | `destructive` | Charges a payment now. The payment must be PENDING (including one scheduled for later) or FAILED. Recorded payments are not charged here. A provider decline returns 200 with status FAILED. When the provider requires guest authentication, the call returns 200 with status PENDING_AUTH. |
| `payments.create` | `guesty.api.payments.create` | `destructive` | Charge the guest's card for a reservation. Without shouldBePaidAt the money is taken at once, or held at once with isAuthorizationHold or isSecurityDeposit. Read status in the reply: a payment can come back as failed. |
| `payments.get` | `guesty.api.payments.get` | `read` | Returns a single payment by ID. |
| `payments.list` | `guesty.api.payments.list` | `read` | Returns every payment on the given reservation, including authorization holds and their capture payments, plus reservation payment summary fields. |
| `payments.recordChargeback` | `guesty.api.payments.recordChargeback` | `destructive` | Records a chargeback on a succeeded processor payment and returns that payment. Pending payments on the same reservation that used this payment method are detached. Recorded payments are not supported. |
| `payments.refund` | `guesty.api.payments.refund` | `destructive` | Refund a payment that went through. Without an amount, all of it is refunded. The refund can stay PROCESSING for a while: payments.get shows how it ends. |
| `payments.update` | `guesty.api.payments.update` | `destructive` | Updates amount, paymentMethodId, shouldBePaidAt, or note on a processor payment. Recorded payments must use PATCH /payments/{paymentId}/record. |
| `photos.addByUrl` | `guesty.api.photos.addByUrl` | `destructive` | Add photos to a property from public links. Guests see them on the booking channels. |
| `photos.delete` | `guesty.api.photos.delete` | `destructive` | Delete a photo of a property. |
| `photos.list` | `guesty.api.photos.list` | `read` | List the photos of a property. |
| `photos.reorder` | `guesty.api.photos.reorder` | `destructive` | Change the order of the photos of a property. The photos you name come first, the rest after them. Guests see it on the booking channels. |
| `photos.replace` | `guesty.api.photos.replace` | `destructive` | Replace a photo with another one from a public link. Its place and room stay. |
| `photos.updateCaption` | `guesty.api.photos.updateCaption` | `destructive` | Change the caption of a photo. Guests see it on the booking channels. |
| `photos.upload` | `guesty.api.photos.upload` | `destructive` | Upload a photo to a property. Guests see it on the booking channels. |
| `priceAdjustments.create` | `guesty.api.priceAdjustments.create` | `destructive` | Use to create a manual price adjustments (increase or decrease) for a reservation. Amounts are in the reservation currency: a positive amount increases the price and a negative amount decreases it. |
| `priceAdjustments.list` | `guesty.api.priceAdjustments.list` | `read` | List the manual price changes of a reservation. |
| `priceAdjustments.listAdjustableItems` | `guesty.api.priceAdjustments.listAdjustableItems` | `read` | Returns the line items of a reservation that can be adjusted: base line items (such as accommodation fare, cleaning fee and additional fees) and tax line items. Use the returned invoiceItemId as parentInvoiceItemId when creating a price adjustment. |
| `priceOptimizer.setBasePrice` | `guesty.api.priceOptimizer.setBasePrice` | `destructive` | Sets the manual base price that Guesty PriceOptimizer™ uses for a listing, in the listing's own currency with no conversion. The listing stops following its portfolio group's base price settings. A portfolio group is a named group of listings that share one pricing strategy. The price source becomes MANUAL, isUnlocked becomes true, and the recommended, higher or lower base price selection is cleared. Needs a paid Guesty add-on. |
| `promotions.assignListings` | `guesty.api.promotions.assignListings` | `destructive` | Put listings into a promotion, so guests get its discount. |
| `promotions.list` | `guesty.api.promotions.list` | `read` | List the promotions of the account: open, running and ended ones. |
| `promotions.listListings` | `guesty.api.promotions.listListings` | `read` | List the listings that take part in a promotion. |
| `promotions.unassignListings` | `guesty.api.promotions.unassignListings` | `destructive` | Take listings out of a promotion. |
| `quotes.applyCoupons` | `guesty.api.quotes.applyCoupons` | `write` | Apply coupons to a quote. |
| `quotes.create` | `guesty.api.quotes.create` | `write` | Work out the price of a stay for some dates and guests. It returns a quote that reservations.createFromQuote can book. It doesn't block the dates. |
| `quotes.createMany` | `guesty.api.quotes.createMany` | `write` | Work out the prices of several stays at once. |
| `quotes.get` | `guesty.api.quotes.get` | `read` | This endpoint allows retrieval of a specific quote using its unique ID. It is used to fetch details of a previously created quote. If the quote has expired, the endpoint returns an error message indicating that the quote is expired and suggests creating a new quote. |
| `ratePlans.assignListings` | `guesty.api.ratePlans.assignListings` | `destructive` | Assigns listings to a rate plan. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations. Guesty finishes this in the background. |
| `ratePlans.create` | `guesty.api.ratePlans.create` | `destructive` | Creates a Rate Plan. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations. |
| `ratePlans.delete` | `guesty.api.ratePlans.delete` | `destructive` | Deletes an existing rate plan. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations. |
| `ratePlans.get` | `guesty.api.ratePlans.get` | `read` | Retrieves a rate plan by querying its ID. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations. |
| `ratePlans.getCalendar` | `guesty.api.ratePlans.getCalendar` | `read` | Retrieves the rate plan's rates, availability and inventory by calendar date. |
| `ratePlans.list` | `guesty.api.ratePlans.list` | `read` | Retrieves all rate plans by channel. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations. |
| `ratePlans.listForListing` | `guesty.api.ratePlans.listForListing` | `read` | Retrieve rate plans by the listing ID. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations. |
| `ratePlans.unassignListings` | `guesty.api.ratePlans.unassignListings` | `destructive` | Removes listings from a rate plan. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations. Guesty finishes this in the background. |
| `ratePlans.update` | `guesty.api.ratePlans.update` | `destructive` | Change a rate plan. Send it whole: a plan without channelSync syncs to no channel, and one without active is active. Pilot feature: these plans do not show in the Guesty dashboard, and work for Booking.com and direct reservations only. |
| `ratePlans.updateCalendar` | `guesty.api.ratePlans.updateCalendar` | `destructive` | Set rate plan calendar availability, rates and inventory. |
| `rateStrategies.getForListing` | `guesty.api.rateStrategies.getForListing` | `read` | Read the rate strategy of a listing. |
| `rateStrategies.list` | `guesty.api.rateStrategies.list` | `read` | List the rate strategies of the account. |
| `recordedPayments.create` | `guesty.api.recordedPayments.create` | `destructive` | Records an offline payment on a reservation without charging a processor. |
| `recordedPayments.createRefund` | `guesty.api.recordedPayments.createRefund` | `destructive` | Records an offline refund on a succeeded recorded payment. |
| `recordedPayments.update` | `guesty.api.recordedPayments.update` | `destructive` | Updates a recorded payment. Sending a recorded payment method on a failed processor payment marks it as recorded: status becomes SUCCEEDED and paidAt is set to the current date and time. |
| `recordedPayments.updateRefund` | `guesty.api.recordedPayments.updateRefund` | `destructive` | Updates a recorded refund. |
| `reservationComments.create` | `guesty.api.reservationComments.create` | `write` | Add an internal comment to a reservation, or answer one. |
| `reservationComments.createWithMentions` | `guesty.api.reservationComments.createWithMentions` | `destructive` | Add an internal comment that mentions teammates. |
| `reservationComments.delete` | `guesty.api.reservationComments.delete` | `destructive` | Soft-delete an internal reservation comment. Only the comment author (from the OAuth token) may delete. |
| `reservationComments.list` | `guesty.api.reservationComments.list` | `read` | Retrieve internal reservation comments for a reservation, including top-level threads and nested replies. |
| `reservationComments.update` | `guesty.api.reservationComments.update` | `write` | Change the text of an internal comment. Only its author can. |
| `reservationCustomFields.delete` | `guesty.api.reservationCustomFields.delete` | `destructive` | Delete an existing custom field from a reservation. |
| `reservationCustomFields.get` | `guesty.api.reservationCustomFields.get` | `read` | Get a specific custom field for a reservation by field ID. |
| `reservationCustomFields.list` | `guesty.api.reservationCustomFields.list` | `read` | List the custom field values of a reservation. |
| `reservationCustomFields.update` | `guesty.api.reservationCustomFields.update` | `write` | Set custom field values of a reservation. The account's automations may message the guest. |
| `reservationReports.getByView` | `guesty.api.reservationReports.getByView` | `read` | Read the reservations of a saved view. |
| `reservationReports.getCsvByView` | `guesty.api.reservationReports.getCsvByView` | `read` | Read the reservations of a saved view as a CSV table. |
| `reservationReports.search` | `guesty.api.reservationReports.search` | `read` | Find reservations with the full report data: money, listing, guest and accounting. A filter name ends in its comparison, such as checkInDate_gte. |
| `reservations.approve` | `guesty.api.reservations.approve` | `destructive` | Approve a channel reservation that is in 'reserved' status. This endpoint creates an approval request that will be processed asynchronously. The reservation must be from a channel (like Airbnb, Booking.com, etc.) and in 'reserved' status to be approved. The guest and the channel are told. |
| `reservations.assignGuest` | `guesty.api.reservations.assignGuest` | `write` | Assign a single guest entity to a reservation. Guest type (adult / children / infant / pet) is not tied to guestsCount or numberOfGuests. |
| `reservations.create` | `guesty.api.reservations.create` | `destructive` | Book a stay, or save an inquiry, without a quote. The status decides whether it blocks the dates. The account's automations may message the guest. |
| `reservations.createFromQuote` | `guesty.api.reservations.createFromQuote` | `destructive` | Book a stay from a quote. The account's automations may message the guest. |
| `reservations.createMidStay` | `guesty.api.reservations.createMidStay` | `destructive` | Move the guests to another listing during their stay. |
| `reservations.decline` | `guesty.api.reservations.decline` | `destructive` | Decline a channel reservation that is in 'reserved' status with a reason and message to the guest. This endpoint creates a decline request that will be processed asynchronously. The reservation must be from a channel (like Airbnb, Booking.com, etc.) and in 'reserved' status to be declined. |
| `reservations.get` | `guesty.api.reservations.get` | `read` | Read up to 10 reservations by ID, with their money, guests and stays. |
| `reservations.getFolioBalances` | `guesty.api.reservations.getFolioBalances` | `read` | Returns the folio balance of a reservation, in total and per ledger, in the reservation's currency. Balances include current and future entries. Needs a paid Guesty add-on. |
| `reservations.listGuests` | `guesty.api.reservations.listGuests` | `read` | Read-only listing of guest entity links (refs only) for the reservation, including the booker row. Does not hydrate the full guest/contact profile. Guest type values are guest entity types (adult \| children \| infant) and are not tied to guestsCount / numberOfGuests. |
| `reservations.listLogs` | `guesty.api.reservations.listLogs` | `read` | Retrieve a paginated list of activity log entries for a specific reservation. |
| `reservations.lockProperty` | `guesty.api.reservations.lockProperty` | `write` | Locks the reservation property against listing/unit changes. Idempotent: locking an already locked reservation refreshes lock metadata. Only propertyLock.locked is returned in the response. |
| `reservations.preApprove` | `guesty.api.reservations.preApprove` | `destructive` | Pre-approve a channel reservation that is in 'inquiry' status. This endpoint creates a pre-approval request that will be processed asynchronously. The reservation must be from a channel (like Airbnb) and in 'inquiry' status to be pre-approved. The guest and the channel are told. |
| `reservations.relocate` | `guesty.api.reservations.relocate` | `destructive` | Move a reservation to another listing. The price can change. Guesty overwrites a change to a booking from a channel with the next update from that channel, so make it there. |
| `reservations.requestCancellation` | `guesty.api.reservations.requestCancellation` | `destructive` | Ask Airbnb to cancel a confirmed reservation, with a reason and a message to the guest. Guesty takes this for Airbnb reservations only. |
| `reservations.search` | `guesty.api.reservations.search` | `read` | Find reservations by dates, status, listing, source or confirmation code. A filter name ends in its comparison, such as checkIn_gte. |
| `reservations.unassignGuest` | `guesty.api.reservations.unassignGuest` | `write` | Unassign a single guest entity from a reservation. Guest entities are not tied to guestsCount or numberOfGuests. The booker cannot be unassigned. |
| `reservations.unlockProperty` | `guesty.api.reservations.unlockProperty` | `write` | Unlocks the reservation property so listing/unit changes are allowed again. Idempotent for already unlocked reservations. Only propertyLock.locked is returned in the response. |
| `reservations.updateBookingDate` | `guesty.api.reservations.updateBookingDate` | `write` | Update the real-world booking date for a reservation. The date must be provided in UTC (UTC+0). |
| `reservations.updateConfirmationCode` | `guesty.api.reservations.updateConfirmationCode` | `write` | Change the confirmation code of a reservation. |
| `reservations.updateDates` | `guesty.api.reservations.updateDates` | `destructive` | Change the check-in or check-out of a reservation. New dates always recalculate its price. New times alone do so only with applyRecalculation. Guesty overwrites a change to a booking from a channel with the next update from that channel, so make it there. |
| `reservations.updateGuestCount` | `guesty.api.reservations.updateGuestCount` | `destructive` | Change how many guests a reservation has. Guesty recalculates its price. Guesty overwrites a change to a booking from a channel with the next update from that channel, so make it there. |
| `reservations.updateGuestStay` | `guesty.api.reservations.updateGuestStay` | `write` | Mark the guests as checked in, checked out or not shown up. The account's automations may message the guest. |
| `reservations.updateNotes` | `guesty.api.reservations.updateNotes` | `destructive` | Change the notes of a reservation, with the key code and special requests. Send all notes: Guesty does not say whether the ones you leave out stay. |
| `reservations.updateSource` | `guesty.api.reservations.updateSource` | `destructive` | Change the source and point of sale of a reservation. Its price is recalculated only with applyRecalculation. |
| `reservations.updateStatus` | `guesty.api.reservations.updateStatus` | `destructive` | Change the status of a reservation, such as confirm or cancel it. Cancel a booking from a channel in that channel's own extranet, except Vrbo: canceling it here can leave the guest with a valid booking there. The account's automations may message the guest. |
| `reservations.updateTravelInformation` | `guesty.api.reservations.updateTravelInformation` | `write` | Change how the guests travel, why they come, and whether someone else booked for them. Send all of it: Guesty does not say whether parts you leave out stay. |
| `reviews.createCustomChannel` | `guesty.api.reviews.createCustomChannel` | `write` | Create a review channel of your own. |
| `reviews.get` | `guesty.api.reviews.get` | `read` | Read one guest review. |
| `reviews.getAverages` | `guesty.api.reviews.getAverages` | `read` | Read the average score of listings. |
| `reviews.list` | `guesty.api.reviews.list` | `read` | List guest reviews, last changed first. Filter by listing, channel, reservation or date. |
| `reviews.listCustomChannels` | `guesty.api.reviews.listCustomChannels` | `read` | List the names of your own review channels. |
| `reviews.publishCustomReview` | `guesty.api.reviews.publishCustomReview` | `destructive` | Publish a review on one of your own review channels. |
| `reviews.publishReply` | `guesty.api.reviews.publishReply` | `destructive` | Publish reply to channel and store in DB. Airbnb and Booking.com allow to publish only one reply per review. Airbnb allows to update reply. Booking.com does not allow to update reply. |
| `roomPhotos.assign` | `guesty.api.roomPhotos.assign` | `write` | Say which room a photo shows. |
| `roomPhotos.get` | `guesty.api.roomPhotos.get` | `read` | Read which room a photo shows. |
| `roomPhotos.list` | `guesty.api.roomPhotos.list` | `read` | List which photo of a property shows which room. |
| `roomPhotos.unassign` | `guesty.api.roomPhotos.unassign` | `write` | Take a photo off its room. |
| `rooms.create` | `guesty.api.rooms.create` | `destructive` | Add a room with its beds to a listing. Guests see it on the booking channels. |
| `rooms.delete` | `guesty.api.rooms.delete` | `destructive` | Remove a room from its listing. |
| `rooms.listBedTypes` | `guesty.api.rooms.listBedTypes` | `read` | List the bed types. |
| `rooms.listForComplex` | `guesty.api.rooms.listForComplex` | `read` | List the rooms and beds of a complex. |
| `rooms.listForListing` | `guesty.api.rooms.listForListing` | `read` | List the rooms and beds of a listing. |
| `rooms.listRoomTypes` | `guesty.api.rooms.listRoomTypes` | `read` | List the room types. |
| `rooms.updateBeds` | `guesty.api.rooms.updateBeds` | `destructive` | Set the beds of a room. Give the number of every type, 0 for none, because Guesty counts a missing one as 0. Guests see it on the booking channels. |
| `rooms.updateDetails` | `guesty.api.rooms.updateDetails` | `destructive` | Change the name or type of a room. Guests see it on the booking channels. |
| `savedReplies.create` | `guesty.api.savedReplies.create` | `write` | Create a saved reply for your account. question and answer are required. Leave listingsIds empty to make the reply account-wide, or list the listings it should apply to. Returns the created saved reply. |
| `savedReplies.delete` | `guesty.api.savedReplies.delete` | `destructive` | Delete a saved reply. If other listings that you don't manage use it too, it only comes off yours. The result is empty either way. |
| `savedReplies.get` | `guesty.api.savedReplies.get` | `read` | Retrieve a single saved reply by its ID. When fields is supplied, _id and accountId are always included in the response alongside the fields you request. |
| `savedReplies.list` | `guesty.api.savedReplies.list` | `read` | Retrieve your account's saved replies as a paginated result set with results, count, limit and skip. Saved replies are account-wide unless you pass listingId, which returns the ones applying to that listing. limit defaults to 25 and is capped at 100. |
| `savedReplies.listForListing` | `guesty.api.savedReplies.listForListing` | `read` | Returns saved replies filtered by the listing id. By default only ids are returned. |
| `savedReplies.update` | `guesty.api.savedReplies.update` | `write` | Apply a partial update to a saved reply. Only the fields you send are changed, except arrays such as listingsIds, which are replaced wholesale rather than merged. The response echoes back only the fields you sent, together with accountId — not the full saved reply. |
| `tasks.create` | `guesty.api.tasks.create` | `write` | Create a task, such as a cleaning, for a listing or a reservation. The people it is assigned to see it. |
| `tasks.createWithExpenses` | `guesty.api.tasks.createWithExpenses` | `destructive` | Create a task that also books expenses. |
| `tasks.delete` | `guesty.api.tasks.delete` | `destructive` | Delete a task. |
| `tasks.get` | `guesty.api.tasks.get` | `read` | Read one task. |
| `tasks.list` | `guesty.api.tasks.list` | `read` | List tasks, such as cleanings and repairs. columns names the fields to return, separated by spaces. |
| `tasks.update` | `guesty.api.tasks.update` | `destructive` | Change a task, with the expenses it books. A list you send replaces the old one, and Guesty does not say whether fields you leave out stay, so read the task first. |
| `taxes.create` | `guesty.api.taxes.create` | `destructive` | Create tax configuration with the provided settings. |
| `taxes.delete` | `guesty.api.taxes.delete` | `destructive` | Soft-deletes the tax: it is flagged as deleted and no longer returned by the tax list endpoints or used when taxes are resolved for new quotes and reservations. The document is kept and the delete cannot be undone through the API. Existing reservations are not modified: the delete does not touch their money documents, invoice items or settings snapshots, and does not trigger a recalculation. The tax is not deleted when it is synced to Airbnb (400). |
| `taxes.getLevel` | `guesty.api.taxes.getLevel` | `read` | Read whether a listing uses the taxes of the account or its own. |
| `taxes.listEffective` | `guesty.api.taxes.listEffective` | `read` | List the taxes that really apply to a listing. |
| `taxes.listForAccount` | `guesty.api.taxes.listForAccount` | `read` | List the taxes that are set for the whole account. |
| `taxes.listForListing` | `guesty.api.taxes.listForListing` | `read` | List the taxes that are set on a listing. |
| `taxes.setLevel` | `guesty.api.taxes.setLevel` | `destructive` | Set whether a listing uses the taxes of the account or its own. |
| `taxes.update` | `guesty.api.taxes.update` | `destructive` | Partially updates the tax: only the fields sent in the body are changed, and the updated tax is returned. The tax id, accountId and unitTypeId cannot be changed. An empty name removes the name. The request is validated against the state of all taxes at the same level after the update. |
| `users.assignRoles` | `guesty.api.users.assignRoles` | `destructive` | Assigns the specified roles to a user. This will replace any existing role assignments for the user. |
| `users.assignScope` | `guesty.api.users.assignScope` | `destructive` | Assigns a scope of permitted properties to a user. Replaces any existing scope. Use assignAll: true to grant access to all properties, or provide specific listingIds. |
| `users.create` | `guesty.api.users.create` | `destructive` | Create a new user. After creation, please use "Assign roles" endpoint to grant roles to the user, and "Assign scope" endpoint to assign a scope of permitted properties. |
| `users.delete` | `guesty.api.users.delete` | `destructive` | Delete a user. They can't sign in any more. |
| `users.get` | `guesty.api.users.get` | `read` | Read one user. |
| `users.getRoles` | `guesty.api.users.getRoles` | `read` | List the roles of a user. |
| `users.getScope` | `guesty.api.users.getScope` | `read` | Read which properties a user can see. |
| `users.list` | `guesty.api.users.list` | `read` | List the people who can sign in to the account. |
| `users.listRoles` | `guesty.api.users.listRoles` | `read` | List the roles a user can have. |
| `users.update` | `guesty.api.users.update` | `destructive` | Change a user, including the email they sign in with. |
| `vendors.create` | `guesty.api.vendors.create` | `write` | Add a vendor. Needs the paid accounting add-on. |
| `vendors.createWithPayout` | `guesty.api.vendors.createWithPayout` | `destructive` | Add a vendor with the bank account it gets paid to. Needs the paid accounting add-on. |
| `vendors.get` | `guesty.api.vendors.get` | `read` | Read one vendor. Needs the paid accounting add-on. |
| `vendors.list` | `guesty.api.vendors.list` | `read` | List vendors, such as cleaning companies. Needs the paid accounting add-on. |
| `vendors.update` | `guesty.api.vendors.update` | `write` | Change the name, contacts or notes of a vendor. A list you send replaces the old one. Needs the paid accounting add-on. |
| `vendors.updatePayout` | `guesty.api.vendors.updatePayout` | `destructive` | Change a vendor, including the bank account it gets paid to. Needs the paid accounting add-on. |
| `views.create` | `guesty.api.views.create` | `write` | Create a saved view for a section. title and section are both required. The new view is owned by the authenticated user and scoped to their account. Returns the created view. Use 'Update view' to set fields and filters. |
| `views.delete` | `guesty.api.views.delete` | `destructive` | Delete one of your account's saved views. You must be the view's owner, or hold permission to manage all views, otherwise the request returns 403. Guesty's predefined views cannot be deleted and return 400. Deleting a view also revokes any report access previously shared from it. |
| `views.get` | `guesty.api.views.get` | `read` | Retrieve a single saved view by its ID. Guesty's predefined views are available to any caller; a view belonging to another account returns 403, and an unknown ID returns 404. Use fields to limit the properties returned. |
| `views.list` | `guesty.api.views.list` | `read` | Retrieve all your saved listing or reservation views. The section query parameter is required; a request without it is rejected with 400. Results combine your account's own views with Guesty's predefined ones, and are paginated — limit defaults to 25 and is capped at 100. |
| `views.update` | `guesty.api.views.update` | `write` | Apply a partial update to one of your account's saved views. Only the fields you send are changed, except arrays such as filters and columns, which are replaced wholesale rather than merged. Guesty's predefined views cannot be modified and return 400. Returns the updated view. |
| `views.updateSharing` | `guesty.api.views.updateSharing` | `destructive` | Change a saved view, including who it is shared with and who gets it by email on a schedule. Each list you send replaces the old one. |
| `virtualTours.create` | `guesty.api.virtualTours.create` | `destructive` | Add the link of a virtual tour to a property. Guests see it on the booking channels. |
| `virtualTours.delete` | `guesty.api.virtualTours.delete` | `destructive` | Remove the virtual tour of a property. |
| `virtualTours.get` | `guesty.api.virtualTours.get` | `read` | Read the link of a property's virtual tour. |
| `virtualTours.update` | `guesty.api.virtualTours.update` | `destructive` | Change the link of a property's virtual tour. Guests see it on the booking channels. |
| `webhooks.create` | `guesty.api.webhooks.create` | `destructive` | Subscribe a destination URL to one or more Guesty events. At least one event is required, and every event name must be one of the supported values — an unrecognized name is rejected with 400. An account may hold up to 100 webhooks. |
| `webhooks.delete` | `guesty.api.webhooks.delete` | `destructive` | Permanently remove a webhook subscription, stopping all further event deliveries to its destination URL. Returns 204 whether or not a matching webhook existed under your account. |
| `webhooks.get` | `guesty.api.webhooks.get` | `read` | Retrieve a single webhook subscription by its ID, including its destination URL and subscribed events. Only webhooks belonging to your account are returned. |
| `webhooks.list` | `guesty.api.webhooks.list` | `read` | Retrieve every webhook subscription registered under your account, including the destination URL and the list of events each one is subscribed to. |
| `webhooks.update` | `guesty.api.webhooks.update` | `destructive` | Replace the set of events a webhook is subscribed to. The destination URL is fixed at creation — sending a different url is rejected with 400, so create a new webhook instead. At least one valid event name is required. Returns 204 with no body on success. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 30 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/guesty

## License

Apache-2.0
