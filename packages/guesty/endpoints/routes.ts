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
	/** Input fields that travel as JSON text in the query. */
	json?: readonly string[];
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** A read whose empty record is a real answer. */
	blank?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/accounts/me',
		query: [],
		riskLevel: 'read',
		description:
			'Read your Guesty account: its ID, settings and custom field values.',
	},
	'accountCustomFields.list': {
		method: 'GET',
		path: '/accounts/{id}/custom-fields',
		query: [],
		riskLevel: 'read',
		description:
			'Retrieve every custom field defined on the account, across all object types. Each field is returned with its fieldId, along with the key, displayName, object and type it was created with.',
	},
	'accountCustomFields.get': {
		method: 'GET',
		path: '/accounts/{id}/custom-fields/{field_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Retrieve a single custom field definition by its ID. The field_id is the fieldId value returned when listing or creating custom fields.',
	},
	'accountCustomFields.create': {
		method: 'POST',
		path: '/accounts/{id}/custom-fields',
		query: [],
		riskLevel: 'write',
		description:
			'Add one or more custom fields to the account in a single request. Each field requires key, object and type; displayName is generated from the key, lowercased with spaces replaced by underscores, and any value you send for it is ignored.',
	},
	'accountCustomFields.replaceAll': {
		method: 'PUT',
		path: '/accounts/{id}/custom-fields',
		query: [],
		riskLevel: 'destructive',
		description:
			"Replace the account's custom field definitions. The customFields array you send replaces the entire existing set, so any field you omit is removed from the account. Returns the account's complete custom field list.",
	},
	'accountCustomFields.delete': {
		method: 'DELETE',
		path: '/accounts/{id}/custom-fields/{field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			"Remove a custom field definition from the account. Returns the account's remaining custom fields.",
	},
	'integrations.list': {
		method: 'GET',
		path: '/integrations',
		query: ['fields', 'limit', 'skip', 'sort'],
		riskLevel: 'read',
		description:
			'List the booking channels and services that are connected to the account. Their stored sign-ins are left out.',
	},
	'integrations.get': {
		method: 'GET',
		path: '/integrations/{id}',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'Read one connected channel or service. Its stored sign-in is left out.',
	},
	'views.list': {
		method: 'GET',
		path: '/views',
		query: ['section', 'fields', 'limit', 'skip'],
		riskLevel: 'read',
		description:
			"Retrieve all your saved listing or reservation views. The section query parameter is required; a request without it is rejected with 400. Results combine your account's own views with Guesty's predefined ones, and are paginated — limit defaults to 25 and is capped at 100.",
	},
	'views.get': {
		method: 'GET',
		path: '/views/{id}',
		query: ['fields'],
		riskLevel: 'read',
		description:
			"Retrieve a single saved view by its ID. Guesty's predefined views are available to any caller; a view belonging to another account returns 403, and an unknown ID returns 404. Use fields to limit the properties returned.",
	},
	'views.create': {
		method: 'POST',
		path: '/views',
		query: [],
		riskLevel: 'write',
		description:
			"Create a saved view for a section. title and section are both required. The new view is owned by the authenticated user and scoped to their account. Returns the created view. Use 'Update view' to set fields and filters.",
	},
	'views.update': {
		method: 'PUT',
		path: '/views/{id}',
		query: [],
		riskLevel: 'write',
		description:
			"Apply a partial update to one of your account's saved views. Only the fields you send are changed, except arrays such as filters and columns, which are replaced wholesale rather than merged. Guesty's predefined views cannot be modified and return 400. Returns the updated view.",
	},
	'views.updateSharing': {
		method: 'PUT',
		path: '/views/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a saved view, including who it is shared with and who gets it by email on a schedule. Each list you send replaces the old one.',
	},
	'views.delete': {
		method: 'DELETE',
		path: '/views/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			"Delete one of your account's saved views. You must be the view's owner, or hold permission to manage all views, otherwise the request returns 403. Guesty's predefined views cannot be deleted and return 400. Deleting a view also revokes any report access previously shared from it.",
		empty: true,
	},
	'webhooks.list': {
		method: 'GET',
		path: '/webhooks',
		query: [],
		riskLevel: 'read',
		description:
			'Retrieve every webhook subscription registered under your account, including the destination URL and the list of events each one is subscribed to.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/webhooks/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Retrieve a single webhook subscription by its ID, including its destination URL and subscribed events. Only webhooks belonging to your account are returned.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Subscribe a destination URL to one or more Guesty events. At least one event is required, and every event name must be one of the supported values — an unrecognized name is rejected with 400. An account may hold up to 100 webhooks.',
	},
	'webhooks.update': {
		method: 'PUT',
		path: '/webhooks/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the set of events a webhook is subscribed to. The destination URL is fixed at creation — sending a different url is rejected with 400, so create a new webhook instead. At least one valid event name is required. Returns 204 with no body on success.',
		empty: true,
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Permanently remove a webhook subscription, stopping all further event deliveries to its destination URL. Returns 204 whether or not a matching webhook existed under your account.',
		empty: true,
	},
	'brands.getByProperty': {
		method: 'GET',
		path: '/account-brands/properties/{propertyId}',
		query: [],
		riskLevel: 'read',
		description: 'Read the brand of a property.',
	},
	'additionalFees.listForAccount': {
		method: 'GET',
		path: '/additional-fees/account',
		query: ['accountPriority', 'listingIds'],
		riskLevel: 'read',
		description:
			'Returns account-level additional fees. These apply to listings with useAccountAdditionalFees set to true, or, when PAC (Property Assignment Component) is enabled, to the listings assigned to each fee. Hidden fees and attribution fields are omitted.',
	},
	'additionalFees.listForListing': {
		method: 'GET',
		path: '/additional-fees/listing/{listingId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the additional fees for the listing. Without PAC, these are the listing-level fees. With PAC (Property Assignment Component) enabled, the response is the effective set for the listing: account-level fees assigned to it, plus listing-level custom fees or overrides.',
	},
	'additionalFees.createForAccount': {
		method: 'POST',
		path: '/additional-fees/account',
		query: [],
		riskLevel: 'destructive',
		description:
			'Creates an account-level additional fee. listingId is not allowed in the body and is rejected with 400 (use the listing route for listing-level fees). Which listings the fee applies to depends on whether PAC (Property Assignment Component) is enabled for the account.',
	},
	'additionalFees.createForListing': {
		method: 'POST',
		path: '/additional-fees/listing/{listingId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Creates an additional fee for the listing in the path; a listingId in the body is overridden by the path value. Fixed value, minAmount, and maxAmount use the listing currency. The response is the created fee, including its _id.',
	},
	'additionalFees.update': {
		method: 'PATCH',
		path: '/additional-fees/{additionalFeeId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Partially updates an additional fee: fields omitted from the body keep their current values. A listingId in the body is ignored, so a fee cannot be moved between listings.',
	},
	'additionalFees.delete': {
		method: 'DELETE',
		path: '/additional-fees/{additionalFeeId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Deletes the additional fee and responds with the plain-text body OK. Deleting an account-level (PAC) fee closes its listing assignments; listing-level fees created from it are not deleted.',
		empty: true,
	},
	'additionalFees.quoteAmounts': {
		method: 'POST',
		path: '/additional-fees/quotes/{quoteId}/amount',
		query: [],
		riskLevel: 'read',
		description:
			"Calculates additional-fee amounts for the quote and returns them as { amounts }. Nothing is saved; the quote and fees are not modified. Each amount uses that fee's currency: listing currency for listing-level fees, account currency for PAC / account-level fees.",
	},
	'additionalFees.setInquiryUpsells': {
		method: 'POST',
		path: '/additional-fees/inquiries/{inquiryId}/upsells',
		query: [],
		riskLevel: 'destructive',
		description:
			"Sets the upsell fees on the inquiry's rate-plan quotes. The call replaces, not appends to, the upsell fees each targeted quote holds: the quote ends up with exactly the fees in additionalFeeIds. A fee that was on the quote and is left out is removed, and an empty additionalFeeIds removes all upsell fees.",
	},
	'additionalFees.listAssignedListings': {
		method: 'GET',
		path: '/additional-fees/{additionalFeeId}/listings',
		query: [],
		riskLevel: 'read',
		description:
			'[Beta] Available only to customers with additional fees PAC (Property Assignment Component) enabled. Returns 403 when PAC is not enabled for the account; without PAC, an account-level fee applies to every listing that has useAccountAdditionalFees set to true instead. name is the listing title.',
	},
	'additionalFees.assignListings': {
		method: 'POST',
		path: '/additional-fees/{additionalFeeId}/listings/assign',
		query: [],
		riskLevel: 'destructive',
		description:
			'[Beta] Available only to customers with additional fees PAC (Property Assignment Component) enabled. Returns 403 when PAC is not enabled for the account; without PAC, an account-level fee applies to every listing that has useAccountAdditionalFees set to true instead.',
	},
	'additionalFees.unassignListings': {
		method: 'POST',
		path: '/additional-fees/{additionalFeeId}/listings/unassign',
		query: [],
		riskLevel: 'destructive',
		description:
			'[Beta] Available only to customers with additional fees PAC (Property Assignment Component) enabled. Returns 403 when PAC is not enabled for the account; without PAC, an account-level fee applies to every listing that has useAccountAdditionalFees set to true instead.',
	},
	'addresses.get': {
		method: 'GET',
		path: '/address/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read the address of a property.',
	},
	'addresses.geocode': {
		method: 'POST',
		path: '/address/geocode',
		query: [],
		riskLevel: 'read',
		description:
			'Turn a full address into coordinates and separate address fields. Nothing is saved.',
	},
	'addresses.update': {
		method: 'PUT',
		path: '/address/{id}/update',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the address of a property. If it is a multi-unit, all sub-units are updated too.',
	},
	'addresses.updateComplex': {
		method: 'PUT',
		path: '/address/{id}/update/complex',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the address of a complex. All its properties are updated too.',
	},
	'airbnbResolutions.list': {
		method: 'GET',
		path: '/airbnb-resolutions-center/reservations/{guestyReservationId}/resolutions',
		query: ['from', 'to'],
		riskLevel: 'read',
		description: 'List the closed Airbnb resolutions of a reservation.',
	},
	'airbnbExpectations.get': {
		method: 'GET',
		path: '/airbnb-resource-service/listing-expectations/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read what a listing tells Airbnb guests to expect, such as stairs or noise.',
	},
	'airbnbExpectations.replace': {
		method: 'PUT',
		path: '/airbnb-resource-service/listing-expectations/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set what a listing tells Airbnb guests to expect. The list you send replaces the old one.',
	},
	'amenities.listSupported': {
		method: 'GET',
		path: '/properties-api/amenities/supported',
		query: [],
		riskLevel: 'read',
		description:
			'Get a list of all supported amenities, including their names, groups and channels.',
	},
	'amenities.listGroups': {
		method: 'GET',
		path: '/properties-api/amenities/groups',
		query: [],
		riskLevel: 'read',
		description: 'List the amenity groups.',
	},
	'amenities.get': {
		method: 'GET',
		path: '/properties-api/amenities/{propertyId}',
		query: [],
		riskLevel: 'read',
		description: 'List the amenities of a property.',
	},
	'amenities.replace': {
		method: 'PUT',
		path: '/properties-api/amenities/{propertyId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the amenities of a property. The list you send replaces the old one.',
	},
	'basicFees.list': {
		method: 'GET',
		path: '/basic-fees/listings',
		query: ['listingIds'],
		riskLevel: 'read',
		description:
			'[Beta] Returns basic fee configuration (cleaning fee) for the given listing IDs. Listing IDs with no basic fees configured are omitted from the 200 array (not 404). Pass listing IDs as repeated query parameters or a single comma-separated value (maximum 50).',
	},
	'basicFees.get': {
		method: 'GET',
		path: '/basic-fees/listings/{listingId}',
		query: [],
		riskLevel: 'read',
		description:
			'[Beta] Returns basic fee configuration (cleaning fee) for a single listing.',
	},
	'basicFees.getForChannel': {
		method: 'GET',
		path: '/basic-fees/listings/{listingId}/channels/{channel}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the cleaning fee of a listing for one booking channel: its own fee there, or the default of the listing. An empty reply means that neither is set.',
		blank: true,
	},
	'basicFees.replace': {
		method: 'PUT',
		path: '/basic-fees/listings/{listingId}',
		query: ['shouldUpdateSubUnits'],
		riskLevel: 'destructive',
		description:
			"[Beta] Creates the listing basic fees if none exist, or replaces them if they do. Replaces stored listing-default cleaningFee only when cleaningFee is sent; omitting it keeps the stored default. This PUT cannot clear only the listing default while keeping overrides — use DELETE on the listing to remove all basic fees for that listing. channelConfigurations is required: send [] to store no overrides (clears existing). When shouldUpdateSubUnits is true, child listings are overwritten with the same payload (not a merge of each child's previous settings).",
	},
	'basicFees.delete': {
		method: 'DELETE',
		path: '/basic-fees/listings/{listingId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'[Beta] Deletes basic fee configuration (cleaning fee) for a listing.',
	},
	'calendar.get': {
		method: 'GET',
		path: '/availability-pricing/api/calendar/listings/{id}',
		query: [
			'startDate',
			'endDate',
			'includeAllotment',
			'ignoreInactiveChildAllotment',
			'ignoreUnlistedChildAllotment',
		],
		riskLevel: 'read',
		description:
			'Read the price, minimum stay and availability of each day of one listing.',
	},
	'calendar.getMinified': {
		method: 'GET',
		path: '/availability-pricing/api/calendar/listings/minified/{listingId}',
		query: [
			'startDate',
			'endDate',
			'includeAllotment',
			'ignoreInactiveChildAllotment',
			'ignoreUnlistedChildAllotment',
			'view',
		],
		riskLevel: 'read',
		description:
			'Read the calendar of one listing in a shorter form, good for long date ranges.',
	},
	'calendar.listForListings': {
		method: 'GET',
		path: '/availability-pricing/api/calendar/listings',
		query: [
			'listingIds',
			'startDate',
			'endDate',
			'includeAllotment',
			'ignoreInactiveChildAllotment',
			'ignoreUnlistedChildAllotment',
		],
		riskLevel: 'read',
		description: 'Read the calendars of several listings for a date range.',
	},
	'calendar.update': {
		method: 'PUT',
		path: '/availability-pricing/api/calendar/listings/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the price, minimum stay or availability of a listing for a range of dates. The booking channels get the change.',
		empty: true,
	},
	'calendar.updateMany': {
		method: 'PUT',
		path: '/availability-pricing/api/calendar/listings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set price, minimum stay or availability for several listings and date ranges at once. The booking channels get the change.',
		empty: true,
	},
	'calendar.listBlockLogs': {
		method: 'GET',
		path: '/api/block-logs',
		query: [
			'listingId',
			'userName',
			'startDate',
			'endDate',
			'blockType',
			'eventType',
		],
		riskLevel: 'read',
		description: 'Read who blocked or opened dates, and when.',
	},
	'exportedCalendars.get': {
		method: 'GET',
		path: '/icalendar-api/exported-calendars/{exportedCalendarId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one exported calendar with its link.',
	},
	'exportedCalendars.getActive': {
		method: 'GET',
		path: '/icalendar-api/exported-calendars',
		query: ['listingId'],
		riskLevel: 'read',
		description:
			'Read the exported calendar of a listing with its link. A listing has one at most.',
	},
	'exportedCalendars.create': {
		method: 'POST',
		path: '/icalendar-api/exported-calendars',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create the calendar link of a listing. Anyone with the link can read when the listing is booked.',
	},
	'exportedCalendars.update': {
		method: 'PUT',
		path: '/icalendar-api/exported-calendars/{exportedCalendarId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change how many days the exported events are moved. The export starts again.',
	},
	'exportedCalendars.delete': {
		method: 'DELETE',
		path: '/icalendar-api/exported-calendars/{exportedCalendarId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete the calendar link of a listing. Services that use the link get a 404 from then on.',
		empty: true,
	},
	'importedCalendars.list': {
		method: 'GET',
		path: '/icalendar-api/imported-calendars',
		query: ['listingId'],
		riskLevel: 'read',
		description: 'List the outside calendars that block dates of a listing.',
	},
	'importedCalendars.get': {
		method: 'GET',
		path: '/icalendar-api/imported-calendars/{importedCalendarId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one imported calendar with its state.',
	},
	'importedCalendars.create': {
		method: 'POST',
		path: '/icalendar-api/imported-calendars',
		query: [],
		riskLevel: 'destructive',
		description:
			'Import an outside calendar by its iCal link. Its events block dates of the listing at once.',
	},
	'importedCalendars.update': {
		method: 'PUT',
		path: '/icalendar-api/imported-calendars/{importedCalendarId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Rename an imported calendar or move its events by some days. The import starts again if you move them.',
	},
	'importedCalendars.pause': {
		method: 'POST',
		path: '/icalendar-api/imported-calendars/{importedCalendarId}/pause',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop importing an outside calendar. New bookings there no longer block dates here.',
	},
	'importedCalendars.resume': {
		method: 'POST',
		path: '/icalendar-api/imported-calendars/{importedCalendarId}/resume',
		query: [],
		riskLevel: 'destructive',
		description: 'Start importing a paused calendar again.',
	},
	'importedCalendars.delete': {
		method: 'DELETE',
		path: '/icalendar-api/imported-calendars/{importedCalendarId}',
		query: ['strategy'],
		riskLevel: 'destructive',
		description:
			'Remove an imported calendar. The strategy decides what happens to the events it brought in.',
		empty: true,
	},
	'channelCommissions.listForAccount': {
		method: 'GET',
		path: '/channel-commissions-v2/account',
		query: [],
		riskLevel: 'read',
		description:
			'Returns all account-level channel commission entries for the authenticated account. Each item includes commission percentage, tax, channel/source, and levelEntityType set to ACCOUNT. Returns an empty array when no account-level configuration exists.',
	},
	'channelCommissions.listForListing': {
		method: 'GET',
		path: '/channel-commissions-v2/unit-type/{unitTypeId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns channel commission entries stored specifically for the given listing (unit type). This does not resolve account-level inheritance — it returns only listing-level stored values. Each item includes levelEntityType set to UNIT_TYPE.',
	},
	'channelCommissions.listEffective': {
		method: 'GET',
		path: '/channel-commissions-v2/unit-type/{unitTypeId}/actual',
		query: [],
		riskLevel: 'read',
		description:
			'Returns the channel commissions that currently apply to the listing, after resolving the listing level configuration. If the listing is configured to use account settings (levelEntityType = ACCOUNT), account-level commissions are returned.',
	},
	'channelCommissions.getLevel': {
		method: 'GET',
		path: '/channel-commissions-v2/unit-type/{unitTypeId}/level-configurations',
		query: [],
		riskLevel: 'read',
		description:
			'Returns whether the listing uses account-level or listing-level channel commissions. levelEntityType is ACCOUNT when reservations on this listing should take commissions from account settings, or UNIT_TYPE when they should use listing-specific commissions.',
	},
	'channelCommissions.setLevel': {
		method: 'PUT',
		path: '/channel-commissions-v2/unit-type/{unitTypeId}/level-configurations',
		query: [],
		riskLevel: 'destructive',
		description:
			'Sets whether channel commissions for reservations on this listing are taken from account-level or listing-level settings. Send levelEntityType: ACCOUNT to inherit account commissions, or UNIT_TYPE to use listing-specific commissions.',
	},
	'channelCommissions.create': {
		method: 'POST',
		path: '/channel-commissions-v2',
		query: [],
		riskLevel: 'destructive',
		description:
			'Creates a single channel commission for a channel and source. Omit unitTypeId for an account-level commission. Provide unitTypeId for a listing-level commission. When the level is ACCOUNT, account-level commissions are used instead. commission, tax, and isPreDeduct are optional.',
	},
	'channelCommissions.update': {
		method: 'PATCH',
		path: '/channel-commissions-v2/{channelCommissionId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Updates an existing channel commission identified by channelCommissionId (the _id from a GET response). Omit unitTypeId for an account-level commission. Provide unitTypeId for a listing-level commission. The body must use the same channel and source as the existing entry. Omit commission or tax to remove them from this entry.',
	},
	'channelCommissions.delete': {
		method: 'DELETE',
		path: '/channel-commissions-v2/{channelCommissionId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Deletes a channel commission by its channelCommissionId — the _id of an item from GET /account, GET /unit-type/{unitTypeId}, or GET /unit-type/{unitTypeId}/actual. If it is the last commission for that account or listing, all commissions at that level are removed. Success returns no body.',
		empty: true,
	},
	'channelCommissions.replaceForAccount': {
		method: 'PUT',
		path: '/channel-commissions-v2/account',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replaces all account-level channel commissions for the authenticated account. Send an array of channel and source commission definitions. Each item requires channel and source; tax and commission are optional (same as POST/PATCH). If none exist yet, they are created. Any account-level commissions missing from the body are removed (an empty array removes all account-level commissions).',
	},
	'channelCommissions.replaceForListing': {
		method: 'PUT',
		path: '/channel-commissions-v2/unit-type/{unitTypeId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replaces all listing-level channel commissions for the given listing. Send an array of channel and source commission definitions. Each item requires channel and source; tax and commission are optional (same as POST/PATCH). If none exist yet, they are created. Any listing-level commissions missing from the body are removed (an empty array removes all listing-level commissions).',
	},
	'channelCommissions.setForReservation': {
		method: 'PUT',
		path: '/channel-commissions-v2/reservations/{reservationId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Sets a custom channel commission amount on a reservation and updates the folio. Send the new amount in the reservation currency and realizationDates for when it should be recognized. Realization-date rules: - Dates are evaluated in the listing timezone. There must be enough days left before checkout.',
	},
	'complexes.list': {
		method: 'GET',
		path: '/properties-api/complexes',
		query: [],
		riskLevel: 'read',
		description:
			'Get a list of all complexes, including their IDs, titles, nicknames, propertyIds, and tags.',
	},
	'complexes.get': {
		method: 'GET',
		path: '/properties-api/complexes/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one complex.',
	},
	'complexes.create': {
		method: 'POST',
		path: '/properties-api/complexes',
		query: [],
		riskLevel: 'write',
		description: 'Create a complex, which groups properties at one place.',
	},
	'complexes.update': {
		method: 'PUT',
		path: '/properties-api/complexes/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Rename a complex or change its tags. The tags you send replace the old ones.',
	},
	'complexes.assignProperties': {
		method: 'PUT',
		path: '/properties-api/complexes/{id}/assign',
		query: [],
		riskLevel: 'write',
		description: 'Put properties into a complex.',
	},
	'complexes.unassignProperties': {
		method: 'PUT',
		path: '/properties-api/complexes/{id}/unassign',
		query: [],
		riskLevel: 'write',
		description: 'Take properties out of a complex.',
	},
	'complexes.delete': {
		method: 'DELETE',
		path: '/properties-api/complexes/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a complex.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/contacts',
		query: ['q', 'fields', 'sort', 'skip', 'limit', 'ids'],
		riskLevel: 'read',
		description: 'List the contacts of the phone book.',
	},
	'contacts.get': {
		method: 'GET',
		path: '/contacts/{contactId}',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read one contact.',
	},
	'contacts.create': {
		method: 'POST',
		path: '/contacts',
		query: [],
		riskLevel: 'write',
		description: 'Add a contact to the phone book.',
	},
	'contacts.update': {
		method: 'PUT',
		path: '/contacts/{contactId}',
		query: [],
		riskLevel: 'write',
		description: 'Change a contact. A list you send replaces the old one.',
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/contacts/{contactId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Permanently deletes a contact from the phonebook.',
	},
	'conversations.list': {
		method: 'GET',
		path: '/communication/conversations',
		query: [
			'filters',
			'fields',
			'sort',
			'limit',
			'cursorAfter',
			'cursorBefore',
			'type',
		],
		riskLevel: 'read',
		description:
			'List conversations with guests and owners. Filter by status, reservation, listing, guest or who it is assigned to.',
		json: ['filters'],
	},
	'conversations.get': {
		method: 'GET',
		path: '/communication/conversations/{conversationId}',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read one conversation.',
	},
	'conversations.listPosts': {
		method: 'GET',
		path: '/communication/conversations/{conversationId}/posts',
		query: ['sort', 'cursorAfter', 'cursorBefore', 'limit'],
		riskLevel: 'read',
		description:
			'Read the messages of a conversation, newest first. Give a limit in the first call: the reply then holds a cursor for the next page.',
	},
	'conversations.addPost': {
		method: 'POST',
		path: '/communication/conversations/{conversationId}/posts',
		query: [],
		riskLevel: 'write',
		description:
			'Add a post to a conversation without sending it to anyone, such as a call note.',
	},
	'conversations.sendMessage': {
		method: 'POST',
		path: '/communication/conversations/{conversationId}/send-message',
		query: [],
		riskLevel: 'destructive',
		description:
			"Send a message to the guest or owner. The module picks the way: email, SMS, WhatsApp, Airbnb and others. Conversations with owners don't take airbnb2, and a platform message there goes out as an email.",
	},
	'descriptionSets.list': {
		method: 'GET',
		path: '/marketing/description-sets/{listingId}',
		query: [],
		riskLevel: 'read',
		description: 'Retrieve a list of description sets for a specific Listing.',
	},
	'descriptionSets.create': {
		method: 'POST',
		path: '/marketing/description-sets',
		query: [],
		riskLevel: 'write',
		description:
			'[Beta] Create a set of descriptions of a listing for some channels.',
	},
	'descriptionSets.update': {
		method: 'PUT',
		path: '/marketing/description-sets/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'[Beta] Rename a description set or change its channels. The channels you send replace the old ones.',
	},
	'descriptionSets.delete': {
		method: 'DELETE',
		path: '/marketing/description-sets/{id}',
		query: [],
		riskLevel: 'destructive',
		description: '[Beta] Delete a description set.',
		empty: true,
	},
	'descriptions.listChannels': {
		method: 'GET',
		path: '/marketing/channels',
		query: [],
		riskLevel: 'read',
		description: 'List the channels that can have their own descriptions.',
	},
	'descriptions.listLanguages': {
		method: 'GET',
		path: '/marketing/languages',
		query: [],
		riskLevel: 'read',
		description: 'List the languages that descriptions can have.',
	},
	'descriptions.listListingLanguages': {
		method: 'GET',
		path: '/marketing/languages/{id}',
		query: [],
		riskLevel: 'read',
		description: '[Beta] List the languages of a listing.',
	},
	'descriptions.setListingLanguages': {
		method: 'PUT',
		path: '/marketing/languages/{id}',
		query: ['updateSubUnits'],
		riskLevel: 'destructive',
		description:
			'[Beta] Set the languages of a listing. The list you send replaces the old one.',
	},
	'descriptions.get': {
		method: 'GET',
		path: '/marketing/fields/{id}',
		query: ['language'],
		riskLevel: 'read',
		description:
			'Read the title and descriptions of a listing in a language, or in all of them.',
	},
	'descriptions.getForChannel': {
		method: 'GET',
		path: '/marketing/fields/{id}/channels/{channel}',
		query: ['language'],
		riskLevel: 'read',
		description:
			'[Beta] Read the title and descriptions that one channel shows.',
	},
	'descriptions.getForSet': {
		method: 'GET',
		path: '/marketing/fields/{id}/description-sets/{descriptionSetId}',
		query: ['language'],
		riskLevel: 'read',
		description:
			'[Beta] Read the title and descriptions of one description set.',
	},
	'descriptions.update': {
		method: 'PUT',
		path: '/marketing/fields/{id}/upsert',
		query: ['language'],
		riskLevel: 'destructive',
		description:
			'Write the title and descriptions of a listing in one language. Guests see them on the booking channels.',
	},
	'expenses.list': {
		method: 'GET',
		path: '/expenses-api/expenses',
		query: [
			'status',
			'categoryId',
			'vendorId',
			'ownerId',
			'listingId',
			'reservationId',
			'expenseRuleId',
			'expenseDateFrom',
			'expenseDateTo',
			'limit',
			'skip',
			'sortBy',
			'sortOrder',
		],
		riskLevel: 'read',
		description:
			'Retrieves expenses with optional filtering and pagination. Filters by status (comma-separated), category, vendor, owner, listing, reservation IDs, and date ranges. Returns up to 100 items per page. Defaults to 50 items, sorted by creation date descending. Needs a paid Guesty add-on.',
		lists: 'csv',
	},
	'expenses.get': {
		method: 'GET',
		path: '/expenses-api/expenses/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Retrieves a specific expense by its ID. Returns expense details including current version (amount, status, dates) and attachments. Needs a paid Guesty add-on.',
	},
	'expenses.create': {
		method: 'POST',
		path: '/expenses-api/expenses',
		query: [],
		riskLevel: 'destructive',
		description:
			'Creates a new manual expense. Validates the expense date against the lock period and rejects creation if the date is locked. Required fields: name, expenseDate, categoryId, chargeableAmount, currency, paymentShareAmountType, revenueShareAmountType, shares, and shareOption. Type (owner_charge or pmc_expense) is optional. If omitted, it is derived from the shares array: PMC_EXPENSE when PMC pays (or both PMC and Owner pay), OWNER_CHARGE when only Owner pays. Needs a paid Guesty add-on.',
	},
	'expenses.cancel': {
		method: 'POST',
		path: '/expenses-api/expenses/{id}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			'Sets the expense status to CANCELED, deletes all associated Journal Entries. Supports cancellation of expenses in SCHEDULED, SUBMITTED, or INSUFFICIENT_FUNDS status. Rejects cancellation for PAID or already CANCELED expenses. Rejects cancellation when any associated Journal Entry is locked, reconciled, or disbursed. Needs a paid Guesty add-on.',
		empty: true,
	},
	'expenses.addAttachments': {
		method: 'POST',
		path: '/expenses-api/expenses/{id}/attachments',
		query: [],
		riskLevel: 'write',
		description:
			'Adds one or more attachments to an existing expense without replacing previously added ones. Accepts up to 10 attachments per request. Each attachment requires: url, urlThumbnail, extension, and fileName. Needs a paid Guesty add-on.',
	},
	'expenses.deleteAttachment': {
		method: 'DELETE',
		path: '/expenses-api/expenses/{id}/attachments/{attachmentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Deletes a single attachment from an existing expense by its attachment ID. Returns the updated expense after the attachment is removed. Needs a paid Guesty add-on.',
	},
	'expenseRules.list': {
		method: 'GET',
		path: '/expenses-api/expense-rules',
		query: [
			'status',
			'listingId',
			'categoryId',
			'vendorId',
			'name',
			'limit',
			'skip',
			'sortBy',
			'sortOrder',
		],
		riskLevel: 'read',
		description:
			'Lists recurring expense rules for the account with filters and offset pagination. Returns one item per rule version (id), not collapsed by prototypeId. By default only active and draft rules are returned; pass status to include inactive or archived. Needs a paid Guesty add-on.',
	},
	'expenseRules.get': {
		method: 'GET',
		path: '/expenses-api/expense-rules/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Retrieves a recurring expense rule by its ID. Returns the rule with its chargeable, share, vendor, channels and tax groups, status, prototypeId, assignedListingsCount, and currently assigned listingIds. Needs a paid Guesty add-on.',
	},
	'expenseRules.create': {
		method: 'POST',
		path: '/expenses-api/expense-rules',
		query: [],
		riskLevel: 'destructive',
		description:
			'Creates a recurring expense rule and assigns it to the given listings. Status can be draft or active. For active, categoryId, the chargeable, share, vendor and channels groups, tax.isTaxEnabled and a non-empty listingIds are required. Currency is taken from the account. Needs a paid Guesty add-on.',
	},
	'externalLinks.list': {
		method: 'GET',
		path: '/properties-api/listing-settings/external-links/{propertyId}',
		query: [],
		riskLevel: 'read',
		description:
			'List the links that are saved on a property, such as a house manual.',
	},
	'externalLinks.create': {
		method: 'POST',
		path: '/properties-api/listing-settings/external-links/{propertyId}',
		query: [],
		riskLevel: 'write',
		description: 'Save a link on a property, such as a house manual.',
	},
	'externalLinks.update': {
		method: 'PUT',
		path: '/properties-api/listing-settings/external-links/{propertyId}/{linkId}',
		query: [],
		riskLevel: 'write',
		description: 'Change the address or the name of a saved link.',
	},
	'externalLinks.reorder': {
		method: 'PUT',
		path: '/properties-api/listing-settings/external-links/{propertyId}/order',
		query: [],
		riskLevel: 'write',
		description:
			'Sets the display order of links. Send linkIds in the order you want (first id = first link). Only the ids you send are moved to the top in that order; any other links for the property stay at the bottom unchanged. All ids must exist for this property; no duplicates. Use GET to obtain current ids.',
	},
	'externalLinks.delete': {
		method: 'DELETE',
		path: '/properties-api/listing-settings/external-links/{propertyId}/{linkId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a saved link from a property.',
		empty: true,
	},
	'financials.get': {
		method: 'GET',
		path: '/financials/listing/{id}',
		query: [],
		riskLevel: 'read',
		description:
			"Retrieve a listing's pricing and fee setup, covering its base price, extra-person and cleaning fees, security deposit and channel commission. Where a connected channel overrides one of these values, the override is returned alongside the default under that channel's name.",
	},
	'financials.update': {
		method: 'PUT',
		path: '/financials/listing/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			"Change the prices of a listing: base price, weekend price, cleaning fee, security deposit and extra-person fee. Guests see them on the booking channels. The token's app needs admin rights.",
	},
	'groups.list': {
		method: 'GET',
		path: '/properties-api/groups/group',
		query: ['type', 'offset', 'limit'],
		riskLevel: 'read',
		description:
			'Retrieve a paginated list of combo properties and property variants (groups) for the account. The term group refers to both types: COMBO (combo properties) and DUPLICATES (property variants). Supports optional filtering by group type.',
	},
	'groups.get': {
		method: 'GET',
		path: '/properties-api/groups/group/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one group of listings with its members.',
	},
	'groups.create': {
		method: 'POST',
		path: '/properties-api/groups/group',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a combo property or property variant (duplicates) to organize related listings with a designated primary listing. The term group refers to both types: COMBO (combo properties) and DUPLICATES (property variants). Check out our Help Center to learn more about these property types.',
	},
	'groups.update': {
		method: 'PATCH',
		path: '/properties-api/groups/group/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Modify a combo property or property variant (group) by adding or removing members, or changing the primary listing. Provide the complete list of members after the update. The term group refers to both types: COMBO (combo properties) and DUPLICATES (property variants).',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/properties-api/groups/group/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a combo property or property variant (group) and disassociate all its members. All associated Smart Calendar Rules will be removed. The term group refers to both types: COMBO (combo properties) and DUPLICATES (property variants).',
		empty: true,
	},
	'groupReservations.get': {
		method: 'GET',
		path: '/reservations-v3/group/{groupId}',
		query: [],
		riskLevel: 'read',
		description:
			"Get group reservation by group id, including it's sub reservations (up to 25 sub reservations)",
	},
	'groupReservations.create': {
		method: 'POST',
		path: '/reservations-v3/group',
		query: [],
		riskLevel: 'destructive',
		description:
			"Book several stays as one group, from quotes. The account's automations may message the guest.",
	},
	'guestApp.getCheckInSummary': {
		method: 'GET',
		path: '/guest-app-api/guest-app-runtime/{reservationId}/module/{moduleType}/summary',
		query: [],
		riskLevel: 'read',
		description:
			"Get a link to the summary of a guest's check-in form. The link works for 1 hour.",
	},
	'guestFolio.getOverview': {
		method: 'GET',
		path: '/guest-folio/overview',
		query: ['reservationIds', 'fields'],
		riskLevel: 'read',
		description:
			'Retrieves a financial overview for one or more reservations from the guest folio. Field selection You must specify at least one field to return via the fields query parameter. reservationId is always included in every result, even if not listed in fields.',
		lists: 'csv',
	},
	'guestFolio.listInvoiceItems': {
		method: 'GET',
		path: '/guest-folio/invoice-items',
		query: ['reservationIds', 'fields'],
		riskLevel: 'read',
		description:
			'Retrieves invoice items for one or more reservations. Field selection You must specify at least one field to return via the fields query parameter. Use the exact enum values listed — any unrecognized field name results in a 400 error. The parent name alone (e.g. adjustments.amount, adjustments.type).',
		lists: 'csv',
	},
	'guestFolio.listSettingsSnapshots': {
		method: 'GET',
		path: '/guest-folio/settings-snapshot',
		query: ['reservationIds', 'fields'],
		riskLevel: 'read',
		description:
			"View the tax, fee, commission, and currency conversion settings that were used to calculate each reservation's financials for every stay. These settings reflect what was applied at the time of calculation, which may differ from your current account or listing setup.",
		lists: 'csv',
	},
	'guestFolio.createInvoiceItem': {
		method: 'POST',
		path: '/invoice-items/reservation/{reservationId}',
		query: [],
		riskLevel: 'destructive',
		description:
			"Adds an invoice item to the reservation's folio and returns the updated folio. Use this when you need to add a one-off charge (for example an additional fee, cleaning fee, or tax) to an existing reservation. The folio is recalculated after the item is added.",
	},
	'guests.list': {
		method: 'GET',
		path: '/guests-crud',
		query: ['columns', 'filters', 'limit', 'skip'],
		riskLevel: 'read',
		description:
			'List or search guests. columns names the fields to return, separated by spaces.',
		json: ['filters'],
	},
	'guests.get': {
		method: 'GET',
		path: '/guests-crud/{guestId}',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'Read one guest. fields names what to return, separated by spaces.',
	},
	'guests.create': {
		method: 'POST',
		path: '/guests-crud',
		query: [],
		riskLevel: 'write',
		description: 'Add a guest.',
	},
	'guests.update': {
		method: 'PUT',
		path: '/guests-crud/{guestId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a guest. Guesty does not say whether fields you leave out stay, so read the guest first. A list you send replaces the old one, and tags has to be sent each time.',
	},
	'guestCodes.get': {
		method: 'GET',
		path: '/guest-code',
		query: ['reservationId'],
		riskLevel: 'read',
		description:
			"Read the door codes of a reservation whose check-out is still ahead. The guest's own codes have the purpose GUEST.",
	},
	'houseRules.list': {
		method: 'GET',
		path: '/properties/house-rules/',
		query: ['propertyIds'],
		riskLevel: 'read',
		description: 'List the house rules of several properties.',
		lists: 'csv',
	},
	'houseRules.get': {
		method: 'GET',
		path: '/properties/house-rules/unit-type/{unitTypeId}',
		query: [],
		riskLevel: 'read',
		description: 'Read the house rules of a property.',
	},
	'houseRules.update': {
		method: 'PUT',
		path: '/properties/house-rules/unit-type/{unitTypeId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the house rules of a property: children, pets, smoking, events, quiet hours and minimum age. Guests book under these rules.',
		empty: true,
	},
	'houseRules.updateMany': {
		method: 'POST',
		path: '/properties/house-rules/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the house rules of several properties at once. Guests book under these rules.',
	},
	'listings.list': {
		method: 'GET',
		path: '/listings',
		query: [
			'ids',
			'nids',
			'viewId',
			'q',
			'city',
			'active',
			'pmsActive',
			'integrationId',
			'listed',
			'available',
			'ignoreFlexibleBlocks',
			'tags',
			'fields',
			'sort',
			'limit',
			'skip',
		],
		riskLevel: 'read',
		description:
			'Retrieve the listings on your account as a paginated result set carrying results, fields and limit. Combine the filter parameters to narrow the set, or pass viewId to apply the filters, fields and sort order saved in a view.',
		json: ['available'],
	},
	'listings.get': {
		method: 'GET',
		path: '/listings/{id}',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'Retrieve a single listing by its ID. By default the full listing is returned; pass fields to select only the properties you need.',
	},
	'listings.create': {
		method: 'POST',
		path: '/listings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a listing on your account. The address you supply is geocoded to resolve its coordinates. A new listing is unlisted until you publish it, and check-in and check-out default to 15:00 and 11:00 when defaultCheckInTime and defaultCheckOutTime are omitted.',
	},
	'listings.updateDetails': {
		method: 'PUT',
		path: '/listings/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the nickname, tags, trash days, Wi-Fi and cleaning notes of a listing. Texts for guests are in listings.update and descriptions.update. Only the fields you send change, and a list you send replaces the old one.',
	},
	'listings.update': {
		method: 'PUT',
		path: '/listings/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the set-up of a listing: size, type, address, check-in times, sub-units, the texts guests see, and whether it is active. Prices are in financials.update, the title in descriptions.update. Only the fields you send change, but a list or a publicDescription you send replaces the old one.',
	},
	'listings.delete': {
		method: 'DELETE',
		path: '/listings/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Permanently delete a listing. A listing that is still connected to a channel cannot be deleted — disconnect it from all its integrations first. Detach the listing from any complex or multi-unit listing before deleting it — the endpoint attempts this itself, but the deletion fails if either step cannot be completed.',
	},
	'listings.updateAvailabilitySettings': {
		method: 'PUT',
		path: '/listings/{id}/availability-settings',
		query: [],
		riskLevel: 'destructive',
		description:
			"Update how a listing's calendar behaves: whether dates are open or blocked by default, the minimum nights required at different times of year, and how much preparation time to leave between reservations.",
	},
	'listings.listCities': {
		method: 'GET',
		path: '/listings/cities',
		query: [],
		riskLevel: 'read',
		description:
			'List the cities your listings are located in. Returns a flat array of unique city names sorted alphabetically, so you can build a city filter without pulling every listing.',
	},
	'listings.listTags': {
		method: 'GET',
		path: '/listings/tags',
		query: [],
		riskLevel: 'read',
		description:
			'List the tags used across your listings. Returns a flat array of unique tag names sorted alphabetically, so you can build a tag filter without pulling every listing.',
	},
	'listings.exportCsv': {
		method: 'POST',
		path: '/listings.csv',
		query: [],
		riskLevel: 'read',
		description: 'Get the listings as a CSV table.',
		accept: 'text/csv',
	},
	'listings.emailReport': {
		method: 'POST',
		path: '/listings.email',
		query: [],
		riskLevel: 'destructive',
		description: 'Email the listings report to someone.',
		empty: true,
	},
	'listingCustomFields.list': {
		method: 'GET',
		path: '/properties-api/custom-fields/{propertyId}',
		query: [],
		riskLevel: 'read',
		description: 'List the custom field values of a property.',
	},
	'listingCustomFields.get': {
		method: 'GET',
		path: '/properties-api/custom-fields/{propertyId}/{fieldId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one custom field value of a property.',
	},
	'listingCustomFields.update': {
		method: 'PUT',
		path: '/properties-api/custom-fields/{propertyId}',
		query: [],
		riskLevel: 'write',
		description:
			'Set custom field values of a property. Fields you leave out stay.',
	},
	'listingCustomFields.updateWithSubUnits': {
		method: 'PUT',
		path: '/properties-api/custom-fields/{propertyId}?updateSubUnits=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set custom field values of a multi-unit property and overwrite them in its sub-units.',
	},
	'listingCustomFields.delete': {
		method: 'DELETE',
		path: '/properties-api/custom-fields/{propertyId}/{fieldId}',
		query: ['updateSubUnits'],
		riskLevel: 'destructive',
		description:
			'Remove a custom field value from a property, and from its sub-units if you ask for that.',
	},
	'listingLogs.list': {
		method: 'GET',
		path: '/property-logs/{id}',
		query: ['user', 'fields', 'from', 'to', 'limit', 'skip'],
		riskLevel: 'read',
		description: 'Read who changed what on a property.',
	},
	'ownerDocuments.list': {
		method: 'GET',
		path: '/owners/{ownerId}/documents',
		query: [
			'skip',
			'limit',
			'sort',
			'q',
			'type',
			'isShared',
			'isExpired',
			'minEndDate',
			'maxEndDate',
			'includeDeleted',
		],
		riskLevel: 'read',
		description: 'List the documents of an owner.',
	},
	'ownerDocuments.get': {
		method: 'GET',
		path: '/owners/{ownerId}/documents/{documentId}',
		query: [],
		riskLevel: 'read',
		description: 'Read the details of one owner document.',
	},
	'ownerDocuments.updateDetails': {
		method: 'PATCH',
		path: '/owners/{ownerId}/documents/{documentId}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, type, dates or description of an owner document.',
	},
	'ownerDocuments.setSharing': {
		method: 'PATCH',
		path: '/owners/{ownerId}/documents/{documentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			"Share an owner document in the owner's portal, or stop sharing it.",
	},
	'ownerDocuments.delete': {
		method: 'DELETE',
		path: '/owners/{ownerId}/documents/{documentId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an owner document.',
		empty: true,
	},
	'ownerReservations.createConfirmed': {
		method: 'POST',
		path: '/reservations-v3/owner/confirmed',
		query: [],
		riskLevel: 'destructive',
		description:
			'Book a confirmed stay for an owner. It blocks the dates at once.',
	},
	'ownerStatements.list': {
		method: 'GET',
		path: '/owner-statement-api/owner-statements',
		query: [
			'skip',
			'limit',
			'ownerId',
			'periodMode',
			'year',
			'month',
			'fromYear',
			'fromMonth',
			'toYear',
			'toMonth',
			'fiscalYear',
			'fromFiscalYear',
			'toFiscalYear',
			'updatedSince',
			'statementType',
			'status',
			'sharedVia',
			'listingId',
			'businessModelId',
			'generatedAtFrom',
			'generatedAtTo',
		],
		riskLevel: 'read',
		description:
			'Returns owner statement metadata with table-parity fields (listings, business models, status, sharing channels, generation date, minimum account balance) and presigned PDF download URLs (valid for 1 hour).',
	},
	'owners.list': {
		method: 'GET',
		path: '/owners',
		query: ['skip', 'limit', 'sort', 'q', 'fields', 'pagination'],
		riskLevel: 'read',
		description: 'List or search owners.',
	},
	'owners.get': {
		method: 'GET',
		path: '/owners/{ownerId}',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read one owner.',
	},
	'owners.create': {
		method: 'POST',
		path: '/owners',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an owner. Active owners can get access to the owner portal.',
	},
	'owners.createMany': {
		method: 'POST',
		path: '/owners/bulk',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add several owners with their listings. Active owners can get access to the owner portal.',
	},
	'owners.update': {
		method: 'PUT',
		path: '/owners/{ownerId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an owner, including the email they sign in with and what their portal shows. Only the fields you send change.',
	},
	'owners.updateNotes': {
		method: 'PUT',
		path: '/owners/{ownerId}',
		query: [],
		riskLevel: 'write',
		description: 'Change the notes, phone or address of an owner.',
	},
	'owners.delete': {
		method: 'DELETE',
		path: '/owners/{ownerId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an owner.',
		empty: true,
	},
	'owners.createGuest': {
		method: 'POST',
		path: '/owners/{ownerId}/guest',
		query: [],
		riskLevel: 'write',
		description:
			'Make a guest record for an owner, so they can book their own stays.',
	},
	'ownerships.getForListing': {
		method: 'GET',
		path: '/owners/listings/{listingId}/ownerships',
		query: [],
		riskLevel: 'read',
		description: 'Read who owns a listing and their shares.',
	},
	'ownerships.getForOwner': {
		method: 'GET',
		path: '/owners/{ownerId}/ownerships',
		query: [],
		riskLevel: 'read',
		description: 'Read which listings an owner has and their share of each.',
	},
	'ownerships.replaceForListing': {
		method: 'PUT',
		path: '/owners/listings/{listingId}/ownerships',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set who owns a listing and their shares. The list you send replaces the old one, so owners you leave out lose the listing.',
	},
	'ownerCapital.get': {
		method: 'GET',
		path: '/accounting-api/owners/{ownerId}/working-capital',
		query: [],
		riskLevel: 'read',
		description:
			"Returns an owner's working capital in the account currency. Working capital is the reserve balance held for the owner and used in owner accounting (for example owner statements and balances). Needs a paid Guesty add-on.",
	},
	'ownerCapital.set': {
		method: 'PUT',
		path: '/accounting-api/owners/{ownerId}/working-capital',
		query: [],
		riskLevel: 'destructive',
		description:
			'Sets the working capital amount of an owner in the account currency, replacing the current value. If the value is unchanged, nothing is recorded. Otherwise the change is saved with an audit entry. workingCapital is required. This operation is idempotent. Needs a paid Guesty add-on.',
	},
	'ownerPayouts.get': {
		method: 'GET',
		path: '/payouts/owners/{ownerId}',
		query: [],
		riskLevel: 'read',
		description: 'Read how an owner gets paid, with the bank account.',
	},
	'ownerPayouts.create': {
		method: 'POST',
		path: '/payouts/owners/{ownerId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Set the bank account an owner gets paid to.',
	},
	'ownerPayouts.update': {
		method: 'PUT',
		path: '/payouts/owners/{ownerId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Change the bank account an owner gets paid to.',
	},
	'ownerPayouts.createMany': {
		method: 'POST',
		path: '/payouts/owners/bulk',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the bank accounts of several owners. The reply says which ones worked.',
	},
	'paymentMethods.list': {
		method: 'GET',
		path: '/payment-methods',
		query: ['guestId', 'reservationId'],
		riskLevel: 'read',
		description:
			'Lists payment methods for a guest or a reservation. Provide exactly one of guestId or reservationId.',
	},
	'paymentMethods.get': {
		method: 'GET',
		path: '/payment-methods/{paymentMethodId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one saved payment method.',
	},
	'paymentMethods.create': {
		method: 'POST',
		path: '/payment-methods',
		query: [],
		riskLevel: 'destructive',
		description:
			'Vaults a payment method for a guest. Card details are not sent here. Send exactly one of _id or stripeCardToken.',
	},
	'paymentProviders.getDefault': {
		method: 'GET',
		path: '/payment-providers/default',
		query: [],
		riskLevel: 'read',
		description: 'Read the default payment provider of the account.',
	},
	'paymentProviders.get': {
		method: 'GET',
		path: '/payment-providers/{providerId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one payment provider.',
	},
	'paymentProviders.getForListing': {
		method: 'GET',
		path: '/payment-providers/provider-by-listing',
		query: ['includeInactiveProviders', 'listingId', 'fields'],
		riskLevel: 'read',
		description: 'Read which payment provider a listing uses.',
	},
	'paymentProviders.getStats': {
		method: 'GET',
		path: '/payment-providers/stats',
		query: [],
		riskLevel: 'read',
		description: 'Read how many listings each payment provider serves.',
	},
	'paymentProviders.getSummary': {
		method: 'GET',
		path: '/payment-providers/summary',
		query: [],
		riskLevel: 'read',
		description: 'Read a summary of the payment providers of the account.',
	},
	'paymentProviders.assignListings': {
		method: 'POST',
		path: '/payment-providers/{id}/assign-listings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Assign listings to a Stripe payment processing account, so that payments collected for those listings are processed through it.',
	},
	'payments.list': {
		method: 'GET',
		path: '/payments',
		query: ['reservationId'],
		riskLevel: 'read',
		description:
			'Returns every payment on the given reservation, including authorization holds and their capture payments, plus reservation payment summary fields.',
	},
	'payments.get': {
		method: 'GET',
		path: '/payments/{paymentId}',
		query: [],
		riskLevel: 'read',
		description: 'Returns a single payment by ID.',
	},
	'payments.create': {
		method: 'POST',
		path: '/payments',
		query: [],
		riskLevel: 'destructive',
		description:
			"Charge the guest's card for a reservation. Without shouldBePaidAt the money is taken at once, or held at once with isAuthorizationHold or isSecurityDeposit. Read status in the reply: a payment can come back as failed.",
	},
	'payments.update': {
		method: 'PATCH',
		path: '/payments/{paymentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Updates amount, paymentMethodId, shouldBePaidAt, or note on a processor payment. Recorded payments must use PATCH /payments/{paymentId}/record.',
	},
	'payments.charge': {
		method: 'POST',
		path: '/payments/{paymentId}/pay',
		query: [],
		riskLevel: 'destructive',
		description:
			'Charges a payment now. The payment must be PENDING (including one scheduled for later) or FAILED. Recorded payments are not charged here. A provider decline returns 200 with status FAILED. When the provider requires guest authentication, the call returns 200 with status PENDING_AUTH.',
	},
	'payments.capture': {
		method: 'POST',
		path: '/payments/{paymentId}/capture',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take the money held by an authorization hold. It returns the new payment. Read status in the reply: a payment can come back as failed.',
	},
	'payments.cancel': {
		method: 'POST',
		path: '/payments/{paymentId}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancels a payment in status PENDING or PENDING_AUTH, or a succeeded recorded payment. A payment that already has refunds cannot be cancelled.',
	},
	'payments.refund': {
		method: 'POST',
		path: '/payments/{paymentId}/refund',
		query: [],
		riskLevel: 'destructive',
		description:
			'Refund a payment that went through. Without an amount, all of it is refunded. The refund can stay PROCESSING for a while: payments.get shows how it ends.',
	},
	'payments.recordChargeback': {
		method: 'POST',
		path: '/payments/{paymentId}/chargeback',
		query: [],
		riskLevel: 'destructive',
		description:
			'Records a chargeback on a succeeded processor payment and returns that payment. Pending payments on the same reservation that used this payment method are detached. Recorded payments are not supported.',
	},
	'recordedPayments.create': {
		method: 'POST',
		path: '/payments/record',
		query: [],
		riskLevel: 'destructive',
		description:
			'Records an offline payment on a reservation without charging a processor.',
	},
	'recordedPayments.update': {
		method: 'PATCH',
		path: '/payments/{paymentId}/record',
		query: [],
		riskLevel: 'destructive',
		description:
			'Updates a recorded payment. Sending a recorded payment method on a failed processor payment marks it as recorded: status becomes SUCCEEDED and paidAt is set to the current date and time.',
	},
	'recordedPayments.createRefund': {
		method: 'POST',
		path: '/payments/{paymentId}/record/refund',
		query: [],
		riskLevel: 'destructive',
		description: 'Records an offline refund on a succeeded recorded payment.',
	},
	'recordedPayments.updateRefund': {
		method: 'PATCH',
		path: '/payments/{paymentId}/record/refund/{refundId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Updates a recorded refund.',
	},
	'paymentReports.listTransactions': {
		method: 'GET',
		path: '/payment-transactions/reports',
		query: [
			'startDate',
			'endDate',
			'subAccountId',
			'reservationConfirmationCode',
			'skip',
			'take',
		],
		riskLevel: 'read',
		description:
			'List the card transactions of the GuestyPay providers, by date, sub-account or reservation.',
	},
	'paymentReports.listPayouts': {
		method: 'GET',
		path: '/payment-transactions/reports/payouts-reconciliation',
		query: [
			'startDate',
			'endDate',
			'subAccountId',
			'reservationConfirmationCode',
			'skip',
			'take',
			'payoutId',
		],
		riskLevel: 'read',
		description:
			'Read what each GuestyPay payout consists of, to reconcile it with the bank.',
	},
	'photos.list': {
		method: 'GET',
		path: '/properties-api/property-photos/property-photos/{propertyId}',
		query: [],
		riskLevel: 'read',
		description: 'List the photos of a property.',
	},
	'photos.addByUrl': {
		method: 'POST',
		path: '/properties-api/property-photos/property-photos/{propertyId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add photos to a property from public links. Guests see them on the booking channels.',
	},
	'photos.updateCaption': {
		method: 'POST',
		path: '/properties-api/property-photos/property-photos/{propertyId}/{photoId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the caption of a photo. Guests see it on the booking channels.',
	},
	'photos.replace': {
		method: 'POST',
		path: '/properties-api/property-photos/property-photos/{propertyId}/{photoId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a photo with another one from a public link. Its place and room stay.',
	},
	'photos.reorder': {
		method: 'POST',
		path: '/properties-api/property-photos/property-photos/{propertyId}/order',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the order of the photos of a property. The photos you name come first, the rest after them. Guests see it on the booking channels.',
	},
	'photos.delete': {
		method: 'DELETE',
		path: '/properties-api/property-photos/property-photos/{propertyId}/{photoId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a photo of a property.',
	},
	'priceAdjustments.list': {
		method: 'GET',
		path: '/price-adjustments/total-amount/{id}',
		query: [],
		riskLevel: 'read',
		description: 'List the manual price changes of a reservation.',
	},
	'priceAdjustments.listAdjustableItems': {
		method: 'GET',
		path: '/price-adjustments/adjustable-line-items/{reservationId}',
		query: ['stayIndex'],
		riskLevel: 'read',
		description:
			'Returns the line items of a reservation that can be adjusted: base line items (such as accommodation fare, cleaning fee and additional fees) and tax line items. Use the returned invoiceItemId as parentInvoiceItemId when creating a price adjustment.',
	},
	'priceAdjustments.create': {
		method: 'POST',
		path: '/price-adjustments/manual-total-amount',
		query: [],
		riskLevel: 'destructive',
		description:
			'Use to create a manual price adjustments (increase or decrease) for a reservation. Amounts are in the reservation currency: a positive amount increases the price and a negative amount decreases it.',
	},
	'priceOptimizer.setBasePrice': {
		method: 'PATCH',
		path: '/dynamic-pricing/listings/{listingId}/base-price',
		query: [],
		riskLevel: 'destructive',
		description:
			"Sets the manual base price that Guesty PriceOptimizer™ uses for a listing, in the listing's own currency with no conversion. The listing stops following its portfolio group's base price settings. A portfolio group is a named group of listings that share one pricing strategy. The price source becomes MANUAL, isUnlocked becomes true, and the recommended, higher or lower base price selection is cleared. Needs a paid Guesty add-on.",
	},
	'promotions.list': {
		method: 'GET',
		path: '/rm-promotions/promotions',
		query: [],
		riskLevel: 'read',
		description:
			'List the promotions of the account: open, running and ended ones.',
	},
	'promotions.listListings': {
		method: 'GET',
		path: '/rm-promotions/promotions/{promotionId}/listings',
		query: ['includeChildren'],
		riskLevel: 'read',
		description: 'List the listings that take part in a promotion.',
	},
	'promotions.assignListings': {
		method: 'PUT',
		path: '/rm-promotions/promotions/{promotionId}/assign',
		query: [],
		riskLevel: 'destructive',
		description: 'Put listings into a promotion, so guests get its discount.',
	},
	'promotions.unassignListings': {
		method: 'PUT',
		path: '/rm-promotions/promotions/{promotionId}/unassign',
		query: [],
		riskLevel: 'destructive',
		description: 'Take listings out of a promotion.',
	},
	'quotes.get': {
		method: 'GET',
		path: '/quotes/{quoteId}',
		query: [
			'mergeAccommodationFarePriceComponents',
			'includePaymentsTemplate',
			'applyGuestFacingMerges',
		],
		riskLevel: 'read',
		description:
			'This endpoint allows retrieval of a specific quote using its unique ID. It is used to fetch details of a previously created quote. If the quote has expired, the endpoint returns an error message indicating that the quote is expired and suggests creating a new quote.',
	},
	'quotes.create': {
		method: 'POST',
		path: '/quotes',
		query: [
			'mergeAccommodationFarePriceComponents',
			'includePaymentsTemplate',
			'applyGuestFacingMerges',
		],
		riskLevel: 'write',
		description:
			"Work out the price of a stay for some dates and guests. It returns a quote that reservations.createFromQuote can book. It doesn't block the dates.",
	},
	'quotes.createMany': {
		method: 'POST',
		path: '/quotes/multiple',
		query: ['mergeAccommodationFarePriceComponents', 'applyGuestFacingMerges'],
		riskLevel: 'write',
		description: 'Work out the prices of several stays at once.',
	},
	'quotes.applyCoupons': {
		method: 'POST',
		path: '/quotes/{quoteId}/coupons',
		query: ['mergeAccommodationFarePriceComponents', 'applyGuestFacingMerges'],
		riskLevel: 'write',
		description: 'Apply coupons to a quote.',
	},
	'ratePlans.list': {
		method: 'GET',
		path: '/rm-rate-plans-ext/rate-plans',
		query: ['skip', 'limit', 'sort', 'channelId'],
		riskLevel: 'read',
		description:
			'Retrieves all rate plans by channel. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations.',
	},
	'ratePlans.get': {
		method: 'GET',
		path: '/rm-rate-plans-ext/rate-plans/{ratePlanId}',
		query: [],
		riskLevel: 'read',
		description:
			'Retrieves a rate plan by querying its ID. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations.',
	},
	'ratePlans.listForListing': {
		method: 'GET',
		path: '/rm-rate-plans-ext/rate-plans/listing/{listingId}',
		query: ['skip', 'limit', 'sort', 'channelId'],
		riskLevel: 'read',
		description:
			'Retrieve rate plans by the listing ID. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations.',
	},
	'ratePlans.create': {
		method: 'POST',
		path: '/rm-rate-plans-ext/rate-plans',
		query: [],
		riskLevel: 'destructive',
		description:
			'Creates a Rate Plan. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations.',
	},
	'ratePlans.update': {
		method: 'PUT',
		path: '/rm-rate-plans-ext/rate-plans/{ratePlanId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a rate plan. Send it whole: a plan without channelSync syncs to no channel, and one without active is active. Pilot feature: these plans do not show in the Guesty dashboard, and work for Booking.com and direct reservations only.',
	},
	'ratePlans.delete': {
		method: 'DELETE',
		path: '/rm-rate-plans-ext/rate-plans/{ratePlanId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Deletes an existing rate plan. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations.',
		empty: true,
	},
	'ratePlans.assignListings': {
		method: 'PUT',
		path: '/rm-rate-plans-ext/rate-plans/{ratePlanId}/init-assign-listings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Assigns listings to a rate plan. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations. Guesty finishes this in the background.',
	},
	'ratePlans.unassignListings': {
		method: 'PUT',
		path: '/rm-rate-plans-ext/rate-plans/{ratePlanId}/init-unassign-listings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Removes listings from a rate plan. Pilot feature: these plans do not show in the Guesty dashboard. This API is available exclusively for Booking.com and direct reservations. Guesty finishes this in the background.',
	},
	'ratePlans.getCalendar': {
		method: 'GET',
		path: '/rm-rate-plans-ext/ari-calendar/listing/{listingId}/ratePlan/{ratePlanId}',
		query: ['fromDate', 'toDate'],
		riskLevel: 'read',
		description:
			"Retrieves the rate plan's rates, availability and inventory by calendar date.",
	},
	'ratePlans.updateCalendar': {
		method: 'PUT',
		path: '/rm-rate-plans-ext/ari-calendar/listing/{listingId}/ratePlan/{ratePlanId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Set rate plan calendar availability, rates and inventory.',
	},
	'rateStrategies.list': {
		method: 'GET',
		path: '/rm-rate-strategies-open-api/rate-strategies',
		query: [],
		riskLevel: 'read',
		description: 'List the rate strategies of the account.',
	},
	'rateStrategies.getForListing': {
		method: 'GET',
		path: '/rm-rate-strategies-open-api/rate-strategies/unitType/{unitTypeId}',
		query: [],
		riskLevel: 'read',
		description: 'Read the rate strategy of a listing.',
	},
	'reservations.search': {
		method: 'GET',
		path: '/reservations-v3/search',
		query: [
			'skip',
			'limit',
			'sort',
			'reservationId_in',
			'reservationId',
			'source',
			'confirmationCode',
			'listingId',
			'status_ne',
			'status',
			'lastUpdatedAt_lt',
			'lastUpdatedAt_gte',
			'createdAt_lt',
			'createdAt_gte',
			'checkOut_lte',
			'checkOut_gte',
			'checkIn_lt',
			'checkIn_gte',
		],
		riskLevel: 'read',
		description:
			'Find reservations by dates, status, listing, source or confirmation code. A filter name ends in its comparison, such as checkIn_gte.',
		rename: {
			reservationId_in: 'filter[reservationId][in]',
			reservationId: 'filter[reservationId]',
			source: 'filter[source]',
			confirmationCode: 'filter[confirmationCode]',
			listingId: 'filter[listingId]',
			status_ne: 'filter[status][ne]',
			status: 'filter[status]',
			lastUpdatedAt_lt: 'filter[lastUpdatedAt][lt]',
			lastUpdatedAt_gte: 'filter[lastUpdatedAt][gte]',
			createdAt_lt: 'filter[createdAt][lt]',
			createdAt_gte: 'filter[createdAt][gte]',
			checkOut_lte: 'filter[checkOut][lte]',
			checkOut_gte: 'filter[checkOut][gte]',
			checkIn_lt: 'filter[checkIn][lt]',
			checkIn_gte: 'filter[checkIn][gte]',
		},
	},
	'reservations.get': {
		method: 'GET',
		path: '/reservations-v3',
		query: [
			'reservationIds',
			'includePaymentsTemplate',
			'mergeAccommodationFarePriceComponents',
			'applyGuestFacingMerges',
			'mergeInclusiveTaxes',
		],
		riskLevel: 'read',
		description:
			'Read up to 10 reservations by ID, with their money, guests and stays.',
		lists: 'brackets',
	},
	'reservations.create': {
		method: 'POST',
		path: '/reservations-v3',
		query: [],
		riskLevel: 'destructive',
		description:
			"Book a stay, or save an inquiry, without a quote. The status decides whether it blocks the dates. The account's automations may message the guest.",
	},
	'reservations.createFromQuote': {
		method: 'POST',
		path: '/reservations-v3/quote',
		query: [],
		riskLevel: 'destructive',
		description:
			"Book a stay from a quote. The account's automations may message the guest.",
	},
	'reservations.updateStatus': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/status',
		query: [],
		riskLevel: 'destructive',
		description:
			"Change the status of a reservation, such as confirm or cancel it. Cancel a booking from a channel in that channel's own extranet, except Vrbo: canceling it here can leave the guest with a valid booking there. The account's automations may message the guest.",
	},
	'reservations.updateDates': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/dates',
		query: ['mergeAccommodationFarePriceComponents', 'applyGuestFacingMerges'],
		riskLevel: 'destructive',
		description:
			'Change the check-in or check-out of a reservation. New dates always recalculate its price. New times alone do so only with applyRecalculation. Guesty overwrites a change to a booking from a channel with the next update from that channel, so make it there.',
	},
	'reservations.updateGuestCount': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/guests',
		query: ['mergeAccommodationFarePriceComponents', 'applyGuestFacingMerges'],
		riskLevel: 'destructive',
		description:
			'Change how many guests a reservation has. Guesty recalculates its price. Guesty overwrites a change to a booking from a channel with the next update from that channel, so make it there.',
	},
	'reservations.relocate': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/relocate',
		query: ['mergeAccommodationFarePriceComponents', 'applyGuestFacingMerges'],
		riskLevel: 'destructive',
		description:
			'Move a reservation to another listing. The price can change. Guesty overwrites a change to a booking from a channel with the next update from that channel, so make it there.',
	},
	'reservations.createMidStay': {
		method: 'POST',
		path: '/reservations-v3/mid-stay',
		query: [],
		riskLevel: 'destructive',
		description: 'Move the guests to another listing during their stay.',
	},
	'reservations.updateSource': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/source',
		query: ['mergeAccommodationFarePriceComponents', 'applyGuestFacingMerges'],
		riskLevel: 'destructive',
		description:
			'Change the source and point of sale of a reservation. Its price is recalculated only with applyRecalculation.',
	},
	'reservations.updateGuestStay': {
		method: 'PUT',
		path: '/reservations-v3/guest-stay',
		query: [],
		riskLevel: 'write',
		description:
			"Mark the guests as checked in, checked out or not shown up. The account's automations may message the guest.",
	},
	'reservations.updateNotes': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/notes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the notes of a reservation, with the key code and special requests. Send all notes: Guesty does not say whether the ones you leave out stay.',
	},
	'reservations.updateTravelInformation': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/travel-information',
		query: [],
		riskLevel: 'write',
		description:
			'Change how the guests travel, why they come, and whether someone else booked for them. Send all of it: Guesty does not say whether parts you leave out stay.',
	},
	'reservations.updateBookingDate': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/booking-date',
		query: [],
		riskLevel: 'write',
		description:
			'Update the real-world booking date for a reservation. The date must be provided in UTC (UTC+0).',
	},
	'reservations.updateConfirmationCode': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/confirmation-code',
		query: [],
		riskLevel: 'write',
		description: 'Change the confirmation code of a reservation.',
	},
	'reservations.lockProperty': {
		method: 'POST',
		path: '/reservations-v3/{reservationId}/property-lock',
		query: [],
		riskLevel: 'write',
		description:
			'Locks the reservation property against listing/unit changes. Idempotent: locking an already locked reservation refreshes lock metadata. Only propertyLock.locked is returned in the response.',
	},
	'reservations.unlockProperty': {
		method: 'DELETE',
		path: '/reservations-v3/{reservationId}/property-lock',
		query: [],
		riskLevel: 'write',
		description:
			'Unlocks the reservation property so listing/unit changes are allowed again. Idempotent for already unlocked reservations. Only propertyLock.locked is returned in the response.',
	},
	'reservations.approve': {
		method: 'POST',
		path: '/reservations-v3/{reservationId}/approve',
		query: [],
		riskLevel: 'destructive',
		description:
			"Approve a channel reservation that is in 'reserved' status. This endpoint creates an approval request that will be processed asynchronously. The reservation must be from a channel (like Airbnb, Booking.com, etc.) and in 'reserved' status to be approved. The guest and the channel are told.",
	},
	'reservations.decline': {
		method: 'POST',
		path: '/reservations-v3/{reservationId}/decline',
		query: [],
		riskLevel: 'destructive',
		description:
			"Decline a channel reservation that is in 'reserved' status with a reason and message to the guest. This endpoint creates a decline request that will be processed asynchronously. The reservation must be from a channel (like Airbnb, Booking.com, etc.) and in 'reserved' status to be declined.",
	},
	'reservations.preApprove': {
		method: 'POST',
		path: '/reservations-v3/{reservationId}/pre-approve',
		query: [],
		riskLevel: 'destructive',
		description:
			"Pre-approve a channel reservation that is in 'inquiry' status. This endpoint creates a pre-approval request that will be processed asynchronously. The reservation must be from a channel (like Airbnb) and in 'inquiry' status to be pre-approved. The guest and the channel are told.",
	},
	'reservations.requestCancellation': {
		method: 'POST',
		path: '/reservations-v3/{reservationId}/request-cancellation',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask Airbnb to cancel a confirmed reservation, with a reason and a message to the guest. Guesty takes this for Airbnb reservations only.',
	},
	'reservations.listLogs': {
		method: 'GET',
		path: '/reservation-logs/{reservationId}',
		query: ['cursor', 'limit', 'sort'],
		riskLevel: 'read',
		description:
			'Retrieve a paginated list of activity log entries for a specific reservation.',
	},
	'reservations.listGuests': {
		method: 'GET',
		path: '/reservations-v3/{reservationId}/guests',
		query: [],
		riskLevel: 'read',
		description:
			'Read-only listing of guest entity links (refs only) for the reservation, including the booker row. Does not hydrate the full guest/contact profile. Guest type values are guest entity types (adult | children | infant) and are not tied to guestsCount / numberOfGuests.',
	},
	'reservations.assignGuest': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/guests/assign',
		query: [],
		riskLevel: 'write',
		description:
			'Assign a single guest entity to a reservation. Guest type (adult / children / infant / pet) is not tied to guestsCount or numberOfGuests.',
	},
	'reservations.unassignGuest': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/guests/unassign',
		query: [],
		riskLevel: 'write',
		description:
			'Unassign a single guest entity from a reservation. Guest entities are not tied to guestsCount or numberOfGuests. The booker cannot be unassigned.',
	},
	'reservations.getFolioBalances': {
		method: 'GET',
		path: '/accounting-api/reservations/{reservationId}/balance',
		query: [],
		riskLevel: 'read',
		description:
			"Returns the folio balance of a reservation, in total and per ledger, in the reservation's currency. Balances include current and future entries. Needs a paid Guesty add-on.",
	},
	'reservationComments.list': {
		method: 'GET',
		path: '/reservations-v3/{reservationId}/comments',
		query: ['limit', 'skip'],
		riskLevel: 'read',
		description:
			'Retrieve internal reservation comments for a reservation, including top-level threads and nested replies.',
	},
	'reservationComments.create': {
		method: 'POST',
		path: '/reservations-v3/{reservationId}/comments',
		query: [],
		riskLevel: 'write',
		description: 'Add an internal comment to a reservation, or answer one.',
	},
	'reservationComments.createWithMentions': {
		method: 'POST',
		path: '/reservations-v3/{reservationId}/comments',
		query: [],
		riskLevel: 'destructive',
		description: 'Add an internal comment that mentions teammates.',
	},
	'reservationComments.update': {
		method: 'PATCH',
		path: '/reservations-v3/{reservationId}/comments/{commentId}',
		query: [],
		riskLevel: 'write',
		description: 'Change the text of an internal comment. Only its author can.',
	},
	'reservationComments.delete': {
		method: 'DELETE',
		path: '/reservations-v3/{reservationId}/comments/{commentId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Soft-delete an internal reservation comment. Only the comment author (from the OAuth token) may delete.',
		empty: true,
	},
	'reservationCustomFields.list': {
		method: 'GET',
		path: '/reservations-v3/{reservationId}/custom-fields',
		query: [],
		riskLevel: 'read',
		description: 'List the custom field values of a reservation.',
	},
	'reservationCustomFields.get': {
		method: 'GET',
		path: '/reservations-v3/{reservationId}/custom-fields/{fieldId}',
		query: [],
		riskLevel: 'read',
		description: 'Get a specific custom field for a reservation by field ID.',
	},
	'reservationCustomFields.update': {
		method: 'PUT',
		path: '/reservations-v3/{reservationId}/custom-fields',
		query: [],
		riskLevel: 'write',
		description:
			"Set custom field values of a reservation. The account's automations may message the guest.",
	},
	'reservationCustomFields.delete': {
		method: 'DELETE',
		path: '/reservations-v3/{reservationId}/custom-fields/{fieldId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an existing custom field from a reservation.',
	},
	'reservationReports.search': {
		method: 'GET',
		path: '/reservations-reports/reservations/search',
		query: [
			'skip',
			'limit',
			'sort',
			'source_in',
			'source',
			'confirmationCode_in',
			'confirmationCode',
			'listingId_in',
			'listingId',
			'status_nin',
			'status_in',
			'status_ne',
			'status',
			'createdAt_lt',
			'createdAt_lte',
			'createdAt_gt',
			'createdAt_gte',
			'checkOutTime_lte',
			'checkOutTime_gte',
			'checkOutDate_lt',
			'checkOutDate_lte',
			'checkOutDate_gt',
			'checkOutDate_gte',
			'checkOut_lt',
			'checkOut_lte',
			'checkOut_gt',
			'checkOut_gte',
			'checkInTime_lte',
			'checkInTime_gte',
			'checkInDate_lt',
			'checkInDate_lte',
			'checkInDate_gt',
			'checkInDate_gte',
			'checkIn_lt',
			'checkIn_lte',
			'checkIn_gt',
			'checkIn_gte',
		],
		riskLevel: 'read',
		description:
			'Find reservations with the full report data: money, listing, guest and accounting. A filter name ends in its comparison, such as checkInDate_gte.',
		rename: {
			source_in: 'filter[source][in]',
			source: 'filter[source]',
			confirmationCode_in: 'filter[confirmationCode][in]',
			confirmationCode: 'filter[confirmationCode]',
			listingId_in: 'filter[listingId][in]',
			listingId: 'filter[listingId]',
			status_nin: 'filter[status][nin]',
			status_in: 'filter[status][in]',
			status_ne: 'filter[status][ne]',
			status: 'filter[status]',
			createdAt_lt: 'filter[createdAt][lt]',
			createdAt_lte: 'filter[createdAt][lte]',
			createdAt_gt: 'filter[createdAt][gt]',
			createdAt_gte: 'filter[createdAt][gte]',
			checkOutTime_lte: 'filter[checkOutTime][lte]',
			checkOutTime_gte: 'filter[checkOutTime][gte]',
			checkOutDate_lt: 'filter[checkOutDate][lt]',
			checkOutDate_lte: 'filter[checkOutDate][lte]',
			checkOutDate_gt: 'filter[checkOutDate][gt]',
			checkOutDate_gte: 'filter[checkOutDate][gte]',
			checkOut_lt: 'filter[checkOut][lt]',
			checkOut_lte: 'filter[checkOut][lte]',
			checkOut_gt: 'filter[checkOut][gt]',
			checkOut_gte: 'filter[checkOut][gte]',
			checkInTime_lte: 'filter[checkInTime][lte]',
			checkInTime_gte: 'filter[checkInTime][gte]',
			checkInDate_lt: 'filter[checkInDate][lt]',
			checkInDate_lte: 'filter[checkInDate][lte]',
			checkInDate_gt: 'filter[checkInDate][gt]',
			checkInDate_gte: 'filter[checkInDate][gte]',
			checkIn_lt: 'filter[checkIn][lt]',
			checkIn_lte: 'filter[checkIn][lte]',
			checkIn_gt: 'filter[checkIn][gt]',
			checkIn_gte: 'filter[checkIn][gte]',
		},
	},
	'reservationReports.getByView': {
		method: 'GET',
		path: '/reservations-reports/{viewId}',
		query: ['limit', 'skip', 'timezone'],
		riskLevel: 'read',
		description: 'Read the reservations of a saved view.',
	},
	'reservationReports.getCsvByView': {
		method: 'GET',
		path: '/reservations-reports/{viewId}/csv',
		query: ['limit', 'skip', 'timezone'],
		riskLevel: 'read',
		description: 'Read the reservations of a saved view as a CSV table.',
		accept: 'text/csv',
	},
	'reviews.list': {
		method: 'GET',
		path: '/reviews',
		query: [
			'channelId',
			'customChannelName',
			'listingId',
			'reservationId',
			'externalReservationId',
			'startDate',
			'endDate',
			'limit',
			'skip',
			'externalReviewId',
			'includeCustomChannels',
		],
		riskLevel: 'read',
		description:
			'List guest reviews, last changed first. Filter by listing, channel, reservation or date.',
	},
	'reviews.get': {
		method: 'GET',
		path: '/reviews/{reviewId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one guest review.',
	},
	'reviews.getAverages': {
		method: 'GET',
		path: '/reviews/listings-average',
		query: ['listingIds', 'includeCustomChannels'],
		riskLevel: 'read',
		description: 'Read the average score of listings.',
	},
	'reviews.publishReply': {
		method: 'PUT',
		path: '/reviews/{reviewId}/reply',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish reply to channel and store in DB. Airbnb and Booking.com allow to publish only one reply per review. Airbnb allows to update reply. Booking.com does not allow to update reply.',
	},
	'reviews.listCustomChannels': {
		method: 'GET',
		path: '/reviews/custom-channels',
		query: [],
		riskLevel: 'read',
		description: 'List the names of your own review channels.',
	},
	'reviews.createCustomChannel': {
		method: 'POST',
		path: '/reviews/custom-channels',
		query: [],
		riskLevel: 'write',
		description: 'Create a review channel of your own.',
	},
	'reviews.publishCustomReview': {
		method: 'POST',
		path: '/reviews/custom-channel-reviews',
		query: [],
		riskLevel: 'destructive',
		description: 'Publish a review on one of your own review channels.',
	},
	'roomPhotos.list': {
		method: 'GET',
		path: '/properties-api/room-photos/property/{propertyId}',
		query: [],
		riskLevel: 'read',
		description: 'List which photo of a property shows which room.',
	},
	'roomPhotos.get': {
		method: 'GET',
		path: '/properties-api/room-photos/photos/{photoId}',
		query: [],
		riskLevel: 'read',
		description: 'Read which room a photo shows.',
	},
	'roomPhotos.assign': {
		method: 'PUT',
		path: '/properties-api/room-photos/photos/{photoId}/assign',
		query: [],
		riskLevel: 'write',
		description: 'Say which room a photo shows.',
	},
	'roomPhotos.unassign': {
		method: 'PUT',
		path: '/properties-api/room-photos/photos/{photoId}/unassign',
		query: [],
		riskLevel: 'write',
		description: 'Take a photo off its room.',
	},
	'rooms.listBedTypes': {
		method: 'GET',
		path: '/properties/spaces/bed-types',
		query: [],
		riskLevel: 'read',
		description: 'List the bed types.',
	},
	'rooms.listRoomTypes': {
		method: 'GET',
		path: '/properties/spaces/room-types',
		query: [],
		riskLevel: 'read',
		description: 'List the room types.',
	},
	'rooms.listForListing': {
		method: 'GET',
		path: '/properties/spaces/unit-type/{unitTypeId}',
		query: [],
		riskLevel: 'read',
		description: 'List the rooms and beds of a listing.',
	},
	'rooms.listForComplex': {
		method: 'GET',
		path: '/properties/spaces/complex/{complexId}',
		query: [],
		riskLevel: 'read',
		description: 'List the rooms and beds of a complex.',
	},
	'rooms.create': {
		method: 'POST',
		path: '/properties/spaces/unit-type/{unitTypeId}/add',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a room with its beds to a listing. Guests see it on the booking channels.',
	},
	'rooms.updateDetails': {
		method: 'PATCH',
		path: '/properties/spaces/space/{spaceId}/details',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name or type of a room. Guests see it on the booking channels.',
	},
	'rooms.updateBeds': {
		method: 'POST',
		path: '/properties/spaces/space/{spaceId}/edit',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set the beds of a room. Give the number of every type, 0 for none, because Guesty counts a missing one as 0. Guests see it on the booking channels.',
	},
	'rooms.delete': {
		method: 'POST',
		path: '/properties/spaces/space/{spaceId}/remove',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a room from its listing.',
	},
	'savedReplies.list': {
		method: 'GET',
		path: '/saved-replies',
		query: [
			'limit',
			'skip',
			'listingId',
			'accountId',
			'returnDefault',
			'fields',
			'sort',
			'q',
		],
		riskLevel: 'read',
		description:
			"Retrieve your account's saved replies as a paginated result set with results, count, limit and skip. Saved replies are account-wide unless you pass listingId, which returns the ones applying to that listing. limit defaults to 25 and is capped at 100.",
	},
	'savedReplies.listForListing': {
		method: 'GET',
		path: '/saved-replies/listing/{listingId}',
		query: [
			'limit',
			'skip',
			'accountId',
			'returnDefault',
			'fields',
			'sort',
			'q',
		],
		riskLevel: 'read',
		description:
			'Returns saved replies filtered by the listing id. By default only ids are returned.',
	},
	'savedReplies.get': {
		method: 'GET',
		path: '/saved-replies/{replyId}',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'Retrieve a single saved reply by its ID. When fields is supplied, _id and accountId are always included in the response alongside the fields you request.',
	},
	'savedReplies.create': {
		method: 'POST',
		path: '/saved-replies',
		query: [],
		riskLevel: 'write',
		description:
			'Create a saved reply for your account. question and answer are required. Leave listingsIds empty to make the reply account-wide, or list the listings it should apply to. Returns the created saved reply.',
	},
	'savedReplies.update': {
		method: 'PUT',
		path: '/saved-replies/{replyId}',
		query: [],
		riskLevel: 'write',
		description:
			'Apply a partial update to a saved reply. Only the fields you send are changed, except arrays such as listingsIds, which are replaced wholesale rather than merged. The response echoes back only the fields you sent, together with accountId — not the full saved reply.',
	},
	'savedReplies.delete': {
		method: 'DELETE',
		path: '/saved-replies/{replyId}',
		query: [],
		riskLevel: 'destructive',
		description:
			"Delete a saved reply. If other listings that you don't manage use it too, it only comes off yours. The result is empty either way.",
		empty: true,
	},
	'tasks.list': {
		method: 'GET',
		path: '/tasks-open-api/tasks',
		query: ['filters', 'columns', 'limit', 'skip'],
		riskLevel: 'read',
		description:
			'List tasks, such as cleanings and repairs. columns names the fields to return, separated by spaces.',
		json: ['filters'],
	},
	'tasks.get': {
		method: 'GET',
		path: '/tasks-open-api/{taskId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one task.',
	},
	'tasks.create': {
		method: 'POST',
		path: '/tasks-open-api/create-single-task',
		query: [],
		riskLevel: 'write',
		description:
			'Create a task, such as a cleaning, for a listing or a reservation. The people it is assigned to see it.',
	},
	'tasks.createWithExpenses': {
		method: 'POST',
		path: '/tasks-open-api/create-single-task',
		query: [],
		riskLevel: 'destructive',
		description: 'Create a task that also books expenses.',
	},
	'tasks.update': {
		method: 'PUT',
		path: '/tasks-open-api/{taskId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a task, with the expenses it books. A list you send replaces the old one, and Guesty does not say whether fields you leave out stay, so read the task first.',
	},
	'tasks.delete': {
		method: 'DELETE',
		path: '/tasks-open-api/{taskId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a task.',
	},
	'taxes.listForAccount': {
		method: 'GET',
		path: '/taxes/account',
		query: [],
		riskLevel: 'read',
		description: 'List the taxes that are set for the whole account.',
	},
	'taxes.listForListing': {
		method: 'GET',
		path: '/taxes/unit-type/{id}',
		query: [],
		riskLevel: 'read',
		description: 'List the taxes that are set on a listing.',
	},
	'taxes.listEffective': {
		method: 'GET',
		path: '/taxes/unit-type/{id}/actual',
		query: [],
		riskLevel: 'read',
		description: 'List the taxes that really apply to a listing.',
	},
	'taxes.getLevel': {
		method: 'GET',
		path: '/taxes/level-configurations/unit-type/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read whether a listing uses the taxes of the account or its own.',
	},
	'taxes.setLevel': {
		method: 'PUT',
		path: '/taxes/level-configurations',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set whether a listing uses the taxes of the account or its own.',
	},
	'taxes.create': {
		method: 'POST',
		path: '/taxes',
		query: [],
		riskLevel: 'destructive',
		description: 'Create tax configuration with the provided settings.',
	},
	'taxes.update': {
		method: 'PATCH',
		path: '/taxes/{id}',
		query: ['applyRequiredChangesToTaxesWithSameType'],
		riskLevel: 'destructive',
		description:
			'Partially updates the tax: only the fields sent in the body are changed, and the updated tax is returned. The tax id, accountId and unitTypeId cannot be changed. An empty name removes the name. The request is validated against the state of all taxes at the same level after the update.',
	},
	'taxes.delete': {
		method: 'DELETE',
		path: '/taxes/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Soft-deletes the tax: it is flagged as deleted and no longer returned by the tax list endpoints or used when taxes are resolved for new quotes and reservations. The document is kept and the delete cannot be undone through the API. Existing reservations are not modified: the delete does not touch their money documents, invoice items or settings snapshots, and does not trigger a recalculation. The tax is not deleted when it is synced to Airbnb (400).',
		empty: true,
	},
	'users.list': {
		method: 'GET',
		path: '/users',
		query: ['fields', 'skip', 'limit', 'sort', 'q'],
		riskLevel: 'read',
		description: 'List the people who can sign in to the account.',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{id}',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read one user.',
	},
	'users.create': {
		method: 'POST',
		path: '/users',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a new user. After creation, please use "Assign roles" endpoint to grant roles to the user, and "Assign scope" endpoint to assign a scope of permitted properties.',
	},
	'users.update': {
		method: 'PUT',
		path: '/users/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Change a user, including the email they sign in with.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/users/{id}',
		query: [],
		riskLevel: 'destructive',
		description: "Delete a user. They can't sign in any more.",
		empty: true,
	},
	'users.listRoles': {
		method: 'GET',
		path: '/roles',
		query: [],
		riskLevel: 'read',
		description: 'List the roles a user can have.',
	},
	'users.getRoles': {
		method: 'GET',
		path: '/roles/{id}',
		query: [],
		riskLevel: 'read',
		description: 'List the roles of a user.',
	},
	'users.assignRoles': {
		method: 'POST',
		path: '/roles/assign',
		query: [],
		riskLevel: 'destructive',
		description:
			'Assigns the specified roles to a user. This will replace any existing role assignments for the user.',
	},
	'users.getScope': {
		method: 'GET',
		path: '/user-scope/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read which properties a user can see.',
	},
	'users.assignScope': {
		method: 'POST',
		path: '/user-scope/assign',
		query: [],
		riskLevel: 'destructive',
		description:
			'Assigns a scope of permitted properties to a user. Replaces any existing scope. Use assignAll: true to grant access to all properties, or provide specific listingIds.',
	},
	'vendors.list': {
		method: 'GET',
		path: '/vendors',
		query: ['limit', 'skip'],
		riskLevel: 'read',
		description:
			'List vendors, such as cleaning companies. Needs the paid accounting add-on.',
	},
	'vendors.get': {
		method: 'GET',
		path: '/vendors/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one vendor. Needs the paid accounting add-on.',
	},
	'vendors.create': {
		method: 'POST',
		path: '/vendors',
		query: [],
		riskLevel: 'write',
		description: 'Add a vendor. Needs the paid accounting add-on.',
	},
	'vendors.createWithPayout': {
		method: 'POST',
		path: '/vendors',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a vendor with the bank account it gets paid to. Needs the paid accounting add-on.',
	},
	'vendors.update': {
		method: 'PATCH',
		path: '/vendors/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, contacts or notes of a vendor. A list you send replaces the old one. Needs the paid accounting add-on.',
	},
	'vendors.updatePayout': {
		method: 'PATCH',
		path: '/vendors/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a vendor, including the bank account it gets paid to. Needs the paid accounting add-on.',
	},
	'virtualTours.get': {
		method: 'GET',
		path: '/properties-api/property-media/virtual-tour/{propertyId}',
		query: [],
		riskLevel: 'read',
		description: "Read the link of a property's virtual tour.",
	},
	'virtualTours.create': {
		method: 'POST',
		path: '/properties-api/property-media/virtual-tour/{propertyId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add the link of a virtual tour to a property. Guests see it on the booking channels.',
	},
	'virtualTours.update': {
		method: 'PUT',
		path: '/properties-api/property-media/virtual-tour/{propertyId}',
		query: [],
		riskLevel: 'destructive',
		description:
			"Change the link of a property's virtual tour. Guests see it on the booking channels.",
	},
	'virtualTours.delete': {
		method: 'DELETE',
		path: '/properties-api/property-media/virtual-tour/{propertyId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove the virtual tour of a property.',
	},
	'accounting.listCategories': {
		method: 'GET',
		path: '/accounting-api/categories',
		query: ['q', 'skip', 'limit'],
		riskLevel: 'read',
		description:
			'Lists categories, both predefined by Guesty® and created by users, sorted by name from A to Z. Use q to search by name. Needs a paid Guesty add-on.',
	},
	'accounting.listDisbursements': {
		method: 'GET',
		path: '/accounting-api/disbursements',
		query: [
			'limit',
			'skip',
			'payoutDateFrom',
			'payoutDateTo',
			'createdAtFrom',
			'createdAtTo',
			'payoutStatus',
			'payoutMethod',
			'entityName',
			'referenceNumber',
			'sort',
		],
		riskLevel: 'read',
		description:
			'Returns account-scoped disbursements with filtering, sorting, and offset pagination. Mirrors the Disbursements report columns. Monetary amount / line-item breakdown is intentionally out of scope for this resource — use journal entries filtered by triggers=DISBURSEMENT when you need amounts. Needs a paid Guesty add-on.',
	},
	'accounting.getDisbursement': {
		method: 'GET',
		path: '/accounting-api/disbursements/{disbursementId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns an account-scoped disbursement. A missing disbursement and a disbursement owned by another account both return 404. Mirrors the Disbursements report columns. accountNumber is masked to its last four digits; bankNumber (routing / bank identifier) is returned in full. Needs a paid Guesty add-on.',
	},
	'accounting.searchJournalEntries': {
		method: 'GET',
		path: '/accounting-api/journal-entries',
		query: [
			'transactionDate',
			'name',
			'description',
			'reservationConfirmationCodes',
			'ledger',
			'guests',
			'vendors',
			'owners',
			'listings',
			'chargeCode',
			'triggers',
			'skip',
			'limit',
			'sortByDate',
		],
		riskLevel: 'read',
		description:
			"Returns only recognized journal entries. To include unrecognized entries, or to filter by recognition status, use GET /journal-entries/all. Entries flagged as reversed are not returned. The transactionDate boundaries use the account's time zone. Needs a paid Guesty add-on.",
		json: ['transactionDate'],
	},
	'accounting.searchAllJournalEntries': {
		method: 'GET',
		path: '/accounting-api/journal-entries/all',
		query: [
			'transactionDate',
			'name',
			'description',
			'reservationConfirmationCodes',
			'ledger',
			'guests',
			'vendors',
			'owners',
			'listings',
			'chargeCode',
			'triggers',
			'skip',
			'limit',
			'sortByDate',
			'recognized',
		],
		riskLevel: 'read',
		description:
			"Returns recognized and unrecognized journal entries. Use the recognized parameter to return only one kind. Each entry includes its transaction category name (category, null when uncategorized). Entries flagged as reversed are not returned. The transactionDate boundaries use the account's time zone. Needs a paid Guesty add-on.",
		json: ['transactionDate'],
	},
	'accounting.createOwnerCharge': {
		method: 'POST',
		path: '/business-models-api/transactions/owner-charges',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create charge for provided owner. Not idempotent: each call creates a new charge; verify whether it was created before retrying after a timeout. Needs a paid Guesty add-on.',
	},
	'accounting.createOwnerChargeForListing': {
		method: 'POST',
		path: '/business-models-api/transactions/owner-charges-by-listing',
		query: [],
		riskLevel: 'destructive',
		description:
			'Charge the owners of a listing. Without ownerId every owner of it is charged. Each call makes a new charge, so check before you repeat one. Needs a paid Guesty add-on.',
	},
	'accounting.createExpense': {
		method: 'POST',
		path: '/business-models-api/transactions/expenses',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a PMC expense (PMC pays the vendor). By default, 100% of the expense is applied to the PMC. If you provide expenseShare, the expense is split between PMC and a specific owner (the owner share portion is charged to the owner). Needs a paid Guesty add-on.',
	},
	'accounting.createExpenseForListing': {
		method: 'POST',
		path: '/business-models-api/transactions/expenses-by-listing',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a PMC expense for a listing (PMC pays the vendor). The listing is taken from expenseShare.listingId, so send expenseShare to attach the expense to a listing — omitting it records the expense on the PMC alone, with no listing. expenseShare.shareSplit sets the owner portion: 0 keeps the full amount on the PMC while still attaching the listing, and a value between 0 and 1 charges that portion to the owner(s) — to expenseShare.ownerId when provided, otherwise spread across all owners of the listing. Needs a paid Guesty add-on.',
	},
	'businessModels.listLight': {
		method: 'GET',
		path: '/business-models-api/light-business-models',
		query: ['skip', 'limit', 'includeAssignedListings'],
		riskLevel: 'read',
		description:
			'Get list of Business Models by accountId, pass includeAssignedListings=true to include per-model assignedListings. Needs a paid Guesty add-on.',
	},
	'businessModels.updateCategory': {
		method: 'PATCH',
		path: '/business-models-api/light-business-models/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Updates only whitelisted fields without requiring full Business Model payload. Creates new version with updated fields. Currently supports: category. Needs a paid Guesty add-on.',
	},
	'businessModels.assignListings': {
		method: 'PUT',
		path: '/business-models-api/assignment/{businessModelId}',
		query: [],
		riskLevel: 'destructive',
		description:
			"Assign provided listings to appropriate Business model. Sends an assignment event to PAC sync and returns once the event is sent. The response does not wait for the listings to be assigned. Listings in the request are moved to this business model; each listing's existing assignment to another business model is replaced, and listings not in the request are unchanged. Needs a paid Guesty add-on.",
	},
	'businessModels.list': {
		method: 'GET',
		path: '/business-models-api/v2/business-models',
		query: ['scope', 'status', 'category', 'search', 'cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Returns the latest version of each business model in the account, with a short summary of its pillars (id and type). Use "Get business model" for the full content. status, category and search filter on that latest version. Results are cursor-paginated. Needs a paid Guesty add-on.',
	},
	'businessModels.get': {
		method: 'GET',
		path: '/business-models-api/v2/business-models/{businessModelId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns one version of a business model with all its pillars, default and additional rules, splits and NRI compositions. Older versions can be read too; use the version history to find them. Needs a paid Guesty add-on.',
	},
	'businessModels.create': {
		method: 'POST',
		path: '/business-models-api/v2/business-models',
		query: [],
		riskLevel: 'destructive',
		description:
			'Creates a new business model (version 1, status active) for the authenticated account. The document must contain exactly five pillars (nri, commission, fees, taxes, deductions), each with a defaultRule that has at least one split; the nri pillar also needs nriCompositions. The author of the new version is taken from the access token. Needs a paid Guesty add-on.',
	},
	'businessModels.update': {
		method: 'POST',
		path: '/business-models-api/v2/business-models/{businessModelId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Business models are versioned: an update never changes an existing version. It saves the document as the next version of the business model, which becomes the current one; earlier versions become inactive and keep their ids. Listings assigned to the business model follow the new version. The author of the new version is taken from the access token. Needs a paid Guesty add-on.',
	},
	'businessModels.listVersions': {
		method: 'GET',
		path: '/business-models-api/v2/business-models/{businessModelId}/versions',
		query: ['cursor', 'limit', 'sort'],
		riskLevel: 'read',
		description:
			'Returns the versions of the business model that the given version belongs to, newest first by default (see sort). Any version id of the business model returns the same list. Results are cursor-paginated. Needs a paid Guesty add-on.',
	},
	'businessModels.listReservations': {
		method: 'GET',
		path: '/business-models-api/v2/business-models/{businessModelId}/reservation-history',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Returns the reservations whose charges were calculated with this exact business model version, one row per reservation with its most recent processing by this version. Reservations processed by other versions of the same business model are not included. Ordered by reservation id and cursor-paginated. Needs a paid Guesty add-on.',
	},
	'businessModels.getForReservation': {
		method: 'GET',
		path: '/business-models-api/v2/reservations/{reservationId}',
		query: ['include'],
		riskLevel: 'read',
		description:
			'With include=businessModel, returns the business model version that most recently calculated the charges of the reservation, with when and how it was processed. The reservation itself is not looked up, so an unknown id is not an error. Needs a paid Guesty add-on.',
	},
	'businessModels.listPillars': {
		method: 'GET',
		path: '/business-models-api/v2/pillars',
		query: ['ids'],
		riskLevel: 'read',
		description:
			'Returns the pillars with the given ids. Ids that do not exist in the account are returned in notFoundIds instead of failing the request. Send between 1 and 50 ids per request. Needs a paid Guesty add-on.',
	},
	'businessModels.getPillar': {
		method: 'GET',
		path: '/business-models-api/v2/pillars/{pillarId}',
		query: [],
		riskLevel: 'read',
		description:
			'Returns one pillar of a business model version with its defaultRule, additional rules, splits and, for the nri pillar, nriCompositions. Needs a paid Guesty add-on.',
	},
	'businessModels.updatePillar': {
		method: 'POST',
		path: '/business-models-api/v2/pillars/{pillarId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replaces one pillar and saves the result as the next version of its business model. The other four pillars and the business model settings are copied from the current (latest) version, so the pillar id may come from an older version without undoing later changes. Read-only fields in the body are ignored; the author of the new version is taken from the access token. If another request saves a newer version first, this one fails with 409 instead of overwriting it. Needs a paid Guesty add-on.',
	},
} as const satisfies Record<string, Route>;
