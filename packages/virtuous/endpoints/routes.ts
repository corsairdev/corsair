export const routes = {
	'organizations.list': {
		method: 'GET',
		path: '/api/v2/Organization',
		query: [],
		description:
			'List the organizations this key belongs to, with their public IDs.',
		riskLevel: 'read',
		empty: false,
	},
	'organizations.getCurrent': {
		method: 'GET',
		path: '/api/v2/Organization/Current',
		query: [],
		description:
			'Get the organization this key works in, with its name, time zone and your access.',
		riskLevel: 'read',
		empty: false,
	},
	'permissions.listMine': {
		method: 'GET',
		path: '/api/Permission',
		query: [],
		description:
			'Returns the permissions granted to the authenticated user or API key, as a list of module and action pairs with whether each is allowed. Use it to check access before attempting a call that the key may not be permitted to make.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.get': {
		method: 'GET',
		path: '/api/Contact/{contactId}',
		query: [],
		description:
			"Returns the full contact record, including its individuals, primary address, giving summary, and custom fields. The response also includes URLs you can follow to the contact's gifts, recurring gifts, planned gifts, and other related records.",
		riskLevel: 'read',
		empty: false,
	},
	'contacts.replace': {
		method: 'PUT',
		path: '/api/Contact/{contactId}',
		query: [],
		description:
			"Write a whole contact. Every field you leave out is cleared, so read it first and send each value you want to keep. The read doesn't show formalName, alternateName, preferredAddressee, preferredSalutation or nameFieldsLocked, so set them again if the contact uses them. contacts.update is safer where it is enough.",
		riskLevel: 'destructive',
		empty: false,
	},
	'contacts.update': {
		method: 'PATCH',
		path: '/api/Contact/{contactId}',
		query: [],
		description:
			"Change only the fields you send. Fields you leave out stay as they are. To clear a field, use contacts.replace. A customFields key with an empty value removes that value. isPrivate can only be switched on here: contacts.replace can switch it off. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'contacts.getByReference': {
		method: 'GET',
		path: '/api/Contact/{referenceSource}/{referenceId}',
		query: [],
		description:
			'Returns the contact carrying the given reference from an external system, for example the donor record in the platform you sync from. References are set when the contact is created or imported, or through references.create.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.listByTag': {
		method: 'GET',
		path: '/api/Contact/ByTag/{tagId}',
		query: ['filter', 'sortBy', 'descending', 'skip', 'take'],
		description:
			'Returns the contacts that carry the given tag. Use filter to narrow the results by contact name, and sortBy and descending to control the order. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.find': {
		method: 'GET',
		path: '/api/Contact/Find',
		query: ['email', 'referenceSource', 'referenceId'],
		description:
			'Either email address *or* reference source and id are required. Providing both will prioritize the reference source and id.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.search': {
		method: 'POST',
		path: '/api/Contact/Search',
		query: ['skip', 'take'],
		description:
			'Find contacts by part of a name, email address or other detail. To filter by fields, use contacts.query.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.listNearby': {
		method: 'POST',
		path: '/api/Contact/Proximity',
		query: ['skip', 'take'],
		description:
			"Returns the contacts whose address falls within distanceInMiles of the latitude and longitude in body, along with each contact's coordinates and life-to-date giving. Useful for planning visits or finding donors near an event. Use skip and take to page through the results.",
		riskLevel: 'read',
		empty: false,
	},
	'contacts.listFollowedActivity': {
		method: 'GET',
		path: '/api/Contact/Activity',
		query: ['skip', 'take'],
		description:
			'Returns recent activity on the contacts the authenticated user follows. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.listFollowed': {
		method: 'GET',
		path: '/api/Contact/Following',
		query: ['skip', 'take'],
		description:
			'Returns the contacts the authenticated user follows. Use contacts.toggleFollow to add or remove a contact from this list. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.create': {
		method: 'POST',
		path: '/api/Contact',
		query: [],
		description:
			"Creates a contact directly, along with the individuals, addresses, and contact methods you send. Will not check for contact duplicates. To have the contact checked for changes and duplicates first, use contacts.createTransaction instead. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'contacts.updateMany': {
		method: 'PATCH',
		path: '/api/Contact',
		query: [],
		description:
			"Change up to 1,000 contacts at once. Each item needs the contact ID and only the fields to change. Fields you leave out stay as they are. A customFields key with an empty value removes that value. isPrivate can only be switched on here: contacts.replace can switch it off. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'contacts.archive': {
		method: 'PUT',
		path: '/api/Contact/Archive/{contactId}',
		query: [],
		description:
			'Archives the contact so it no longer appears in everyday lists and searches. Send an archiveReason to record why. Archived contacts are retained, along with their gifts and history, and can be restored with contacts.unarchive.',
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'contacts.unarchive': {
		method: 'PUT',
		path: '/api/Contact/Unarchive/{contactId}',
		query: [],
		description:
			'Restores an archived contact so it appears in lists and searches again. Nothing else on the record changes.',
		riskLevel: 'write',
		empty: false,
	},
	'contacts.toggleFollow': {
		method: 'PUT',
		path: '/api/Contact/ToggleFollow/{contactId}',
		query: [],
		description:
			'Follow a contact with the user of this key, or stop following if they already do.',
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'contacts.listCustomCollections': {
		method: 'GET',
		path: '/api/Contact/CustomCollections',
		query: [],
		description:
			'List the custom collections contacts can have, with their fields. contacts.addCollection takes the ID of a collection. To change or remove an entry, use the collectionInstanceId of that entry instead.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.addCollection': {
		method: 'POST',
		path: '/api/Contact/{contactId}/Collection/{customCollectionId}',
		query: [],
		description:
			'Adds a new instance of the custom collection to the contact and sets its field values. Send one entry in fields for each field you want to populate. The response includes the collectionInstanceId you need to update or delete the instance later.',
		riskLevel: 'write',
		empty: false,
	},
	'contacts.replaceCollection': {
		method: 'PUT',
		path: '/api/Contact/{contactId}/Collection/{collectionInstanceId}',
		query: [],
		description:
			'Replaces the field values on an existing instance of the custom collection on the contact. Fields left out of the request are cleared, so send the full set of values you want to keep.',
		riskLevel: 'destructive',
		empty: false,
	},
	'contacts.removeCollection': {
		method: 'DELETE',
		path: '/api/Contact/{contactId}/Collection/{collectionInstanceId}',
		query: [],
		description:
			'Removes an instance of the custom collection from the contact. The collection definition itself is not affected.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'contacts.createTransaction': {
		method: 'POST',
		path: '/api/Contact/Transaction',
		query: [],
		description:
			"Submit a contact from another system. Virtuous holds it, and a nightly import matches it to an existing contact or creates one. On a match the new data is merged into the existing contact. Someone may first have to review and run the import in Virtuous. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'contacts.createImport': {
		method: 'POST',
		path: '/api/Contact/Batch',
		query: [],
		description:
			"Submit several contacts at once. Virtuous checks each for changes and duplicates before it is applied. On a match the new data is merged into the existing contact. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'contacts.listPrefixes': {
		method: 'GET',
		path: '/api/Contact/Prefixes',
		query: [],
		description:
			'Returns the prefixes and titles — such as Mr., Mrs., and Dr. — that can be set on an individual. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.listTypes': {
		method: 'GET',
		path: '/api/Contact/Types',
		query: [],
		description:
			'Default types include Household, Organization and Foundation. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.listCustomFields': {
		method: 'GET',
		path: '/api/Contact/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Contact object.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.getQueryOptions': {
		method: 'GET',
		path: '/api/Contact/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a contact query. Use it to build the groups and conditions you send to contacts.query.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.query': {
		method: 'POST',
		path: '/api/Contact/Query',
		query: ['skip', 'take'],
		description:
			'Returns the contacts that match the conditions in body. To see which options can be sent, use contacts.getQueryOptions. Each contact is returned in abbreviated form; use contacts.queryFull if you need full contact details. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.queryFull': {
		method: 'POST',
		path: '/api/Contact/Query/FullContact',
		query: ['skip', 'take'],
		description:
			'Includes full contact details instead of an abbreviated contact.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.listReceipts': {
		method: 'GET',
		path: '/api/Contact/Receipts',
		query: ['email', 'skip', 'take'],
		description:
			'Returns the receipts issued to the contact with the given email address. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'contacts.getReceipt': {
		method: 'GET',
		path: '/api/Contact/Receipts/{receiptId}',
		query: [],
		description:
			'Returns a single receipt, including the gifts it covers and the contact it was issued to.',
		riskLevel: 'read',
		empty: false,
	},
	'individuals.listByContact': {
		method: 'GET',
		path: '/api/ContactIndividual/ByContact/{contactId}',
		query: [],
		description:
			'Returns every individual on the contact — for a household, that is each person in it — along with their contact methods and which are primary or secondary.',
		riskLevel: 'read',
		empty: false,
	},
	'individuals.get': {
		method: 'GET',
		path: '/api/ContactIndividual/{contactIndividualId}',
		query: [],
		description:
			'Returns a single individual, including their contact methods, birth date, and custom fields.',
		riskLevel: 'read',
		empty: false,
	},
	'individuals.replace': {
		method: 'PUT',
		path: '/api/ContactIndividual/{contactIndividualId}',
		query: [],
		description:
			"Write a whole individual. Every field you leave out is cleared, so read it first and send each value you want to keep. The read calls setAsPrimary isPrimary and setAsSecondary isSecondary. It doesn't show deceasedDate, prefix2, preMarriageName or nickname, so set them again if the person has them.",
		riskLevel: 'destructive',
		empty: false,
	},
	'individuals.remove': {
		method: 'DELETE',
		path: '/api/ContactIndividual/{contactIndividualId}',
		query: [],
		description:
			'Deletes the individual from its contact, along with their contact methods. The contact itself is not affected.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'individuals.find': {
		method: 'GET',
		path: '/api/ContactIndividual/Find',
		query: ['email'],
		description:
			'Returns the individual with the given email address. Use it to check whether a person already exists before creating them.',
		riskLevel: 'read',
		empty: false,
	},
	'individuals.create': {
		method: 'POST',
		path: '/api/ContactIndividual',
		query: [],
		description:
			"Adds a new individual to an existing contact — for example a spouse on a household, or a staff member at an organization. Send the contactId of the contact they belong to, and use setAsPrimary or setAsSecondary to place them on the record. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'individuals.listCustomCollections': {
		method: 'GET',
		path: '/api/ContactIndividual/CustomCollections',
		query: [],
		description:
			'List the custom collections individuals can have, with their fields. individuals.addCollection takes the ID of a collection. To change or remove an entry, use the collectionInstanceId of that entry instead.',
		riskLevel: 'read',
		empty: false,
	},
	'individuals.addCollection': {
		method: 'POST',
		path: '/api/ContactIndividual/{contactIndividualId}/Collection/{customCollectionId}',
		query: [],
		description:
			'Adds a new instance of the custom collection to the individual and sets its field values. Send one entry in fields for each field you want to populate. The response includes the collectionInstanceId you need to update or delete the instance later.',
		riskLevel: 'write',
		empty: false,
	},
	'individuals.replaceCollection': {
		method: 'PUT',
		path: '/api/ContactIndividual/{contactIndividualId}/Collection/{collectionInstanceId}',
		query: [],
		description:
			'Replaces the field values on an existing instance of the custom collection on the individual. Fields left out of the request are cleared, so send the full set of values you want to keep.',
		riskLevel: 'destructive',
		empty: false,
	},
	'individuals.removeCollection': {
		method: 'DELETE',
		path: '/api/ContactIndividual/{contactIndividualId}/Collection/{customCollectionId}',
		query: ['collectionInstanceId'],
		description:
			'Removes an instance of the custom collection from the individual. Pass the collectionInstanceId of the instance to remove. The collection definition itself is not affected.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'individuals.listCustomFields': {
		method: 'GET',
		path: '/api/ContactIndividual/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Contact Individual object.',
		riskLevel: 'read',
		empty: false,
	},
	'individuals.getQueryOptions': {
		method: 'GET',
		path: '/api/ContactIndividual/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a individual query. Use it to build the groups and conditions you send to individuals.query.',
		riskLevel: 'read',
		empty: false,
	},
	'individuals.query': {
		method: 'POST',
		path: '/api/ContactIndividual/Query',
		query: ['skip', 'take'],
		description:
			'Returns the individuals that match the conditions in body. To see which options can be sent, use individuals.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'savedQueries.list': {
		method: 'GET',
		path: '/api/Query/{queryType}',
		query: ['filter', 'skip', 'take'],
		description:
			"Returns the queries of the given type that are saved in Virtuous and that the caller is allowed to run. These are the queries built and saved on the Queries page in the CRM. Pass the `id` of one to savedQueries.run to get its results without building the filter yourself. The response doesn't include a query's conditions. The max take is 1,000.",
		riskLevel: 'read',
		empty: false,
	},
	'savedQueries.run': {
		method: 'POST',
		path: '/api/Query/{queryType}/{queryId}',
		query: ['skip', 'take'],
		description:
			'Run a saved query and get one page of the matching records. The filter comes from the saved query. fields picks the columns.',
		riskLevel: 'read',
		empty: false,
	},
	'individuals.listEmailLists': {
		method: 'GET',
		path: '/api/ContactIndividual/{contactIndividualId}/EmailList',
		query: ['skip', 'take'],
		description:
			'Returns the email lists the individual belongs to. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'addresses.listByContact': {
		method: 'GET',
		path: '/api/ContactAddress/ByContact/{contactId}',
		query: [],
		description:
			'Returns the addresses on the contact, including which one is primary and any seasonal start and end dates.',
		riskLevel: 'read',
		empty: false,
	},
	'addresses.get': {
		method: 'GET',
		path: '/api/ContactAddress/{contactAddressId}',
		query: [],
		description: 'Returns a single address on a contact.',
		riskLevel: 'read',
		empty: false,
	},
	'addresses.replace': {
		method: 'PUT',
		path: '/api/ContactAddress/{contactAddressId}',
		query: [],
		description:
			'Write a whole contact address. Every field you leave out is cleared, so read it first and send each value you want to keep. The read calls setAsPrimary isPrimary.',
		riskLevel: 'destructive',
		empty: false,
	},
	'addresses.remove': {
		method: 'DELETE',
		path: '/api/ContactAddress/{contactAddressId}',
		query: [],
		description:
			'Deletes the address from its contact. To keep the address for history, archive it instead.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'addresses.create': {
		method: 'POST',
		path: '/api/ContactAddress',
		query: [],
		description:
			"Adds an address to an existing contact. Use setAsPrimary to make it the contact's mailing address, and the start and end month and day fields for a seasonal address.",
		riskLevel: 'write',
		empty: false,
	},
	'addresses.archive': {
		method: 'PUT',
		path: '/api/ContactAddress/Archive/{contactAddressId}',
		query: [],
		description:
			'Archives the address so it is no longer used for mailings while remaining on the record for history.',
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'addresses.unarchive': {
		method: 'PUT',
		path: '/api/ContactAddress/Unarchive/{contactAddressId}',
		query: [],
		description:
			'Restores an archived address so it can be used again. It does not become the primary address.',
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'contactMethods.listTypes': {
		method: 'GET',
		path: '/api/ContactMethod/Types',
		query: [],
		description:
			'Returns the contact method types that can be set on an individual, such as Home Email, Work Phone, and Mobile Phone. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'contactMethods.listRelatedTypes': {
		method: 'GET',
		path: '/api/ContactMethod/RelatedTypes',
		query: ['name'],
		description:
			'Returns only the contact method types related to the type you pass in name. Use it when you need the alternatives for one kind of contact method rather than the full list.',
		riskLevel: 'read',
		empty: false,
	},
	'contactMethods.get': {
		method: 'GET',
		path: '/api/ContactMethod/{contactMethodId}',
		query: [],
		description:
			'Returns a single contact method, including its type, value, opt-in status, and whether it is primary.',
		riskLevel: 'read',
		empty: false,
	},
	'contactMethods.replace': {
		method: 'PUT',
		path: '/api/ContactMethod/{contactMethodId}',
		query: [],
		description:
			'Write a whole contact method. Every field you leave out is cleared, so read it first and send each value you want to keep. The read calls setAsPrimary isPrimary.',
		riskLevel: 'destructive',
		empty: false,
	},
	'contactMethods.remove': {
		method: 'DELETE',
		path: '/api/ContactMethod/{contactMethodId}',
		query: [],
		description:
			'Deletes the contact method from its individual. To keep it for history, archive it instead.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'contactMethods.create': {
		method: 'POST',
		path: '/api/ContactMethod',
		query: [],
		description:
			'Add an email, phone number or other contact method to a person. It starts without consent: opting someone in is a separate step with contactMethods.replace.',
		riskLevel: 'write',
		empty: false,
	},
	'contactMethods.archive': {
		method: 'PUT',
		path: '/api/ContactMethod/Archive/{contactMethodId}',
		query: [],
		description:
			'Archives the contact method so it is no longer used for outreach while remaining on the record for history. Contact and individual reads still return the archived method, with `isArchived` set to `true`.',
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'contactMethods.unarchive': {
		method: 'PUT',
		path: '/api/ContactMethod/Unarchive/{contactMethodId}',
		query: [],
		description:
			'Restores an archived contact method so it can be used again. It does not become the primary method.',
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'contactNotes.listByContact': {
		method: 'GET',
		path: '/api/ContactNote/ByContact/{contactId}',
		query: ['sortBy', 'descending', 'skip', 'take'],
		description:
			'Returns the notes recorded on the contact. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'contactNotes.listImportantByContact': {
		method: 'GET',
		path: '/api/ContactNote/Important/ByContact/{contactId}',
		query: ['sortBy', 'descending', 'skip', 'take'],
		description:
			'Returns only the notes on the contact that are flagged as important. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'contactNotes.get': {
		method: 'GET',
		path: '/api/ContactNote/{noteId}',
		query: [],
		description:
			'Returns a single contact note, including its type, body, and any reminder attached to it.',
		riskLevel: 'read',
		empty: false,
	},
	'contactNotes.replace': {
		method: 'PUT',
		path: '/api/ContactNote/{noteId}',
		query: [],
		description:
			"Write a whole contact note. Every field you leave out is cleared, so read it first and send each value you want to keep. You can't change which individual a note is linked to with this call. The read calls private isPrivate and noteDateTime noteDate. Send private as you read it, or a private note can become visible. Check afterwards that the note is still linked to the right individual.",
		riskLevel: 'destructive',
		empty: false,
	},
	'contactNotes.remove': {
		method: 'DELETE',
		path: '/api/ContactNote/{noteId}',
		query: [],
		description: 'Deletes the note from its contact. This cannot be undone.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'contactNotes.create': {
		method: 'POST',
		path: '/api/ContactNote',
		query: [],
		description:
			'Records a note on a contact — a call, a visit, or any other interaction worth keeping. Use contactNotes.listTypes for the values type accepts, important to surface the note on the contact record, and timeSpent to log how long the interaction took.',
		riskLevel: 'write',
		empty: false,
	},
	'contactNotes.createFromEmail': {
		method: 'POST',
		path: '/api/ContactNote/Email',
		query: [],
		description:
			'Records an email exchange as a note. Virtuous matches the fromEmail and toEmail addresses to individuals and files the note on each contact it finds, so the response can contain more than one note.',
		riskLevel: 'write',
		empty: false,
	},
	'contactNotes.getQueryOptions': {
		method: 'GET',
		path: '/api/ContactNote/QueryOptions',
		query: [],
		description: 'Returns all possible query options for Contact Notes.',
		riskLevel: 'read',
		empty: false,
	},
	'contactNotes.query': {
		method: 'POST',
		path: '/api/ContactNote/Query',
		query: ['skip', 'take'],
		description:
			"To see which options can be sent, use contactNotes.getQueryOptions. If you're going to consistently query for updated contact notes or new contact notes, don't. Use a webhook instead. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.",
		riskLevel: 'read',
		empty: false,
	},
	'contactNotes.listTypes': {
		method: 'GET',
		path: '/api/ContactNote/Types',
		query: [],
		description:
			'Returns the note types that can be set on a contact note, such as Call, Email, and Visit. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'contactNotes.listCustomFields': {
		method: 'GET',
		path: '/api/ContactNote/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Contact Note object.',
		riskLevel: 'read',
		empty: false,
	},
	'references.create': {
		method: 'POST',
		path: '/api/ContactReference',
		query: [],
		description:
			'Creates a reference that links a contact to a record in an external system. The response includes a numeric id for this Contact Reference record; it is different from the external referenceId. Use the numeric id to retrieve, update, or delete this specific reference. Query for an existing contact, referenceSource, and referenceId match before creating a reference if you need to avoid duplicates.',
		riskLevel: 'write',
		empty: false,
	},
	'references.get': {
		method: 'GET',
		path: '/api/ContactReference/{id}',
		query: [],
		description:
			'Returns the Contact Reference with this numeric record id, if it is visible to the current user. The record id is different from the external referenceId.',
		riskLevel: 'read',
		empty: false,
	},
	'references.replace': {
		method: 'PUT',
		path: '/api/ContactReference/{id}',
		query: [],
		description:
			'Write a whole contact reference. Every field you leave out is cleared, so read it first and send each value you want to keep. Updates the external referenceId and, optionally, the associated contactIndividualId. The contact and referenceSource cannot be changed. Omit contactIndividualId or set it to null to clear the association.',
		riskLevel: 'destructive',
		empty: false,
	},
	'references.remove': {
		method: 'DELETE',
		path: '/api/ContactReference/{referenceSource}',
		query: ['referenceId'],
		description:
			'Deletes a Contact Reference without deleting its contact. If the referenceId query parameter is supplied, referenceSource is matched with that external id. If referenceId is omitted, the numeric value in the referenceSource path is treated as the Contact Reference record id. Use the numeric id to delete a specific record when duplicates exist. If multiple visible records match the source and external id, the lowest numeric record id is deleted.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'references.getQueryOptions': {
		method: 'GET',
		path: '/api/ContactReference/QueryOptions',
		query: [],
		description:
			'Returns the parameters and operators available for Contact Reference queries. Use these options when building conditions for references.query. Filter parameters are Contact Id, Contact Individual Id, Reference Source, Reference Id, Create DateTime UTC, and Last Modified DateTime UTC. Id can be sorted but is not a filter. Do not assume an operator is supported unless it appears in this response.',
		riskLevel: 'read',
		empty: false,
	},
	'references.query': {
		method: 'POST',
		path: '/api/ContactReference/Query',
		query: ['skip', 'take'],
		description:
			'Returns a paginated list of Contact References visible to the current user. Use references.getQueryOptions to see supported filters and operators. Conditions in each group are combined with AND; groups are combined with OR. Id can be sorted but is not a filter. Sort by Id, Contact Id, Create DateTime UTC, or Last Modified DateTime UTC; an unsupported sortBy value falls back to Id. Archived contacts are excluded from results.',
		riskLevel: 'read',
		empty: false,
	},
	'tags.list': {
		method: 'GET',
		path: '/api/Tag',
		query: ['skip', 'take'],
		description:
			'Returns every tag defined in the organization, along with how many contacts carry each one. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'tags.search': {
		method: 'POST',
		path: '/api/Tag/Search',
		query: ['skip', 'take'],
		description:
			'Returns the tags whose name matches, fully or partially, the search term in body. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'contactTags.listByContact': {
		method: 'GET',
		path: '/api/ContactTag/ByContact/{contactId}',
		query: ['skip', 'take'],
		description:
			'Returns the tags applied to the contact. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'contactTags.create': {
		method: 'POST',
		path: '/api/ContactTag',
		query: [],
		description:
			"Applies an existing tag to a contact. Use tags.list or tags.search to find the tagId. Tags themselves are created in the CRM, not through the API. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'contactTags.remove': {
		method: 'DELETE',
		path: '/api/ContactTag/{contactTagId}',
		query: [],
		description:
			"Removes the tag from the contact. Pass the contactTagId from the contact's tag list, not the tagId. The tag definition itself is not affected.",
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'organizationGroups.list': {
		method: 'GET',
		path: '/api/OrganizationGroup',
		query: ['filter', 'skip', 'take'],
		description:
			'Returns the organization groups defined in the organization — the departments, chapters, or campuses that contacts can belong to. Use filter to narrow the results by name. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationGroups.listByContact': {
		method: 'GET',
		path: '/api/OrganizationGroup/ByContact/{contactId}',
		query: [],
		description:
			"Returns the organization groups the contact belongs to. Returns an empty list when the contact is not visible to the API user, for example a private contact when the user can't view private contacts, or a contact outside the user's organization group when the user is restricted to that group.",
		riskLevel: 'read',
		empty: false,
	},
	'organizationGroups.listContacts': {
		method: 'GET',
		path: '/api/OrganizationGroup/{organizationGroupId}/contacts',
		query: ['skip', 'take'],
		description:
			"Returns the contacts that belong to the organization group. Use skip and take to page through the results. Only contacts the API user can view are returned, and `total` counts only those contacts. Private contacts are left out when the user can't view private contacts. A user restricted to an organization group only sees contacts in that group, so listing any other group returns an empty list with a `total` of 0.",
		riskLevel: 'read',
		empty: false,
	},
	'organizationGroups.get': {
		method: 'GET',
		path: '/api/OrganizationGroup/{organizationGroupId}',
		query: [],
		description:
			'Returns a single organization group, including its name, location, and description.',
		riskLevel: 'read',
		empty: false,
	},
	'organizationGroups.addContact': {
		method: 'PUT',
		path: '/api/OrganizationGroup/{organizationGroupId}/contacts/{contactId}',
		query: [],
		description:
			'Add a contact to an organization group. A user limited to a group sees only the contacts in it, so this can show the donor to more staff.',
		riskLevel: 'destructive',
		empty: false,
	},
	'organizationGroups.removeContact': {
		method: 'DELETE',
		path: '/api/OrganizationGroup/{organizationGroupId}/contacts/{contactId}',
		query: [],
		description:
			'Take a contact out of an organization group. A user limited to that group can no longer see the donor. Neither the contact nor the group is deleted.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'relationships.listByContact': {
		method: 'GET',
		path: '/api/Relationship/ByContact/{contactId}',
		query: ['skip', 'take'],
		description:
			'Returns the relationships recorded on the contact — board members, employers, family outside the household — including the related contact and individual on each side. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'relationships.create': {
		method: 'POST',
		path: '/api/Relationship',
		query: [],
		description:
			'Records a relationship between two contacts, or between individuals on them. Use relationships.listTypes for the values relationshipType accepts; the matching inverse relationship is recorded on the related contact automatically.',
		riskLevel: 'write',
		empty: false,
	},
	'relationships.replace': {
		method: 'PUT',
		path: '/api/Relationship/{relationshipId}',
		query: [],
		description:
			'Write a whole relationship. Every field you leave out is cleared, so read it first and send each value you want to keep.',
		riskLevel: 'destructive',
		empty: false,
	},
	'relationships.remove': {
		method: 'DELETE',
		path: '/api/Relationship/{relationshipId}',
		query: [],
		description:
			'Deletes the relationship, including the inverse recorded on the related contact. Neither contact is affected.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'relationships.listTypes': {
		method: 'GET',
		path: '/api/Relationship/Types',
		query: [],
		description:
			'Returns the relationship types that can be set on a relationship, each with the inverse recorded on the other side — for example Employer and Employee. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'tributes.search': {
		method: 'GET',
		path: '/api/Tribute/Search',
		query: ['firstName', 'lastName', 'city', 'state', 'tributeType'],
		description:
			'Find tributes by the start of a name, by city, state or type. All matches come at once. To find one by ID, use tributes.query with the Is operator.',
		riskLevel: 'read',
		empty: false,
	},
	'tributes.getQueryOptions': {
		method: 'GET',
		path: '/api/Tribute/QueryOptions',
		query: [],
		description:
			"Returns the parameters and operators available for a tribute query. Use each option's parameter and operatorOptions when building conditions for tributes.query. Tribute Id supports the Is operator for exact matches.",
		riskLevel: 'read',
		empty: false,
	},
	'tributes.query': {
		method: 'POST',
		path: '/api/Tribute/Query',
		query: ['skip', 'take'],
		description:
			'Returns a paginated list of tributes matching the request conditions. Use Is with Tribute Id for an exact id match, or Is with First Name for an exact name match. Retrieve other available parameters and operators from tributes.getQueryOptions. Unlike tributes.search, name matching with Is does not match prefixes.',
		riskLevel: 'read',
		empty: false,
	},
	'tributes.create': {
		method: 'POST',
		path: '/api/Tribute',
		query: [],
		description:
			'Creates a tribute for the person a gift can be given in honor or memory of. Set defaultAcknowledgeeIndividualId to the individual who should be notified when a tribute gift is received.',
		riskLevel: 'write',
		empty: false,
	},
	'tributes.get': {
		method: 'GET',
		path: '/api/Tribute/{tributeId}',
		query: [],
		description:
			'Returns a tribute by its identifier in the current organization.',
		riskLevel: 'read',
		empty: false,
	},
	'tributes.replace': {
		method: 'PUT',
		path: '/api/Tribute/{tributeId}',
		query: [],
		description:
			'Write a whole tribute. Every field you leave out is cleared, so read it first and send each value you want to keep.',
		riskLevel: 'destructive',
		empty: false,
	},
	'gifts.listByContact': {
		method: 'GET',
		path: '/api/Gift/ByContact/{contactId}',
		query: ['sortBy', 'descending', 'skip', 'take'],
		description:
			'Returns the gifts credited to the contact. You can sort by Id, Amount, GiftDate, ReceiptDate and Batch. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'gifts.listPassthroughByContact': {
		method: 'GET',
		path: '/api/Gift/Passthrough/ByContact/{contactId}',
		query: ['sortBy', 'descending', 'skip', 'take'],
		description:
			'Returns the gifts that passed through the contact on their way to another contact — for example gifts given through a donor-advised fund or an employer match. You can sort by Id, Amount, GiftDate, ReceiptDate and Batch. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'gifts.get': {
		method: 'GET',
		path: '/api/Gift/{giftId}',
		query: [],
		description:
			'Returns the full gift record, including its designations, premiums, tribute, payment details, and the contact it is credited to.',
		riskLevel: 'read',
		empty: false,
	},
	'gifts.replace': {
		method: 'PUT',
		path: '/api/Gift/{giftId}',
		query: [],
		description:
			"Write a whole gift. Every field you leave out is cleared, so read it first and send each value you want to keep. GiftDate will just use the Date portion of the value to set the UTC date. There is no date or time conversion on this field, so make sure that the gift date is the UTC date of the gift. In giftDesignations send projectId and amount: the read calls the amount amountDesignated. In pledgePayments send id and amount: the read calls the amount actualAmount. Entries as the read shows them are refused. Send the receiptDate you read, or the gift may look unreceipted. The read doesn't show the check number, card type, crypto, stock, IRA and non-cash details, state, receiptSegmentId, passthroughGiftAskId, tributeDescription or acknowledgement, and it calls acknowledgeeId acknowledgeeIndividualId. Set again what the gift has of these, or it is lost. gifts.update is safer for notes, segment, receipt date and custom fields.",
		riskLevel: 'destructive',
		empty: false,
	},
	'gifts.remove': {
		method: 'DELETE',
		path: '/api/Gift/{giftId}',
		query: [],
		description:
			"Deletes the gift and its designations from the contact record. This cannot be undone, and it changes the contact's giving history and totals. To record a refund or a returned payment instead, use gifts.createReversal.",
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'gifts.update': {
		method: 'PATCH',
		path: '/api/Gift/{giftId}',
		query: [],
		description:
			"Change only the fields you send. Fields you leave out stay as they are. To clear a field, use gifts.replace. Tributes and custom fields can't be cleared here. A receiptDate marks the gift as receipted. The projects of a gift are changed with gifts.replaceDesignations. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'gifts.getByTransaction': {
		method: 'GET',
		path: '/api/Gift/{transactionSource}/{transactionId}',
		query: [],
		description:
			'Returns the gift recorded with the given transaction source and transaction id — the pair identifying the payment in the system it came from. Use it to check whether a payment has already been imported before sending it again.',
		riskLevel: 'read',
		empty: false,
	},
	'gifts.updateMany': {
		method: 'PATCH',
		path: '/api/Gift',
		query: [],
		description:
			"Change several gifts at once. Each item needs the gift ID and only the fields to change. Tributes can't be set here. A receiptDateUtc marks a gift as receipted. Check a gift with gifts.get afterwards. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'gifts.createReversal': {
		method: 'POST',
		path: '/api/Gift/ReversingTransaction',
		query: [],
		description:
			'Reverse a whole gift in the books: this adds a gift with the opposite amount and splits. It returns no money to the donor, so refund the payment at the payment processor.',
		riskLevel: 'destructive',
		empty: false,
	},
	'gifts.createTransaction': {
		method: 'POST',
		path: '/api/v2/Gift/Transaction',
		query: [],
		description:
			"Submit a gift. This is the way Virtuous recommends. Virtuous holds the transaction, and a nightly import matches it to a donor, recurring gift and project and then creates the gift. Someone may first have to review and run the import in Virtuous. The reply has no gift ID: gifts.getByTransaction finds the gift once it exists, unless the source or ID holds a slash, a backslash or one of % ? #. Sending the same source and ID again does not make a second gift. To change or cancel a recurring gift, use the recurringGifts operations. Send the projects in designations, each with a code and amountDesignated, which must add up to the amount. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'gifts.createTransactions': {
		method: 'POST',
		path: '/api/v2/Gift/Transactions',
		query: [],
		description:
			"Submit several gifts at once. Virtuous holds them until an import creates them, like gifts.createTransaction. Look each one up later with gifts.getByTransaction. To change or cancel a recurring gift, use the recurringGifts operations. With createImport they are grouped into an import to review in Virtuous. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'gifts.listCustomFields': {
		method: 'GET',
		path: '/api/Gift/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Gift object.',
		riskLevel: 'read',
		empty: false,
	},
	'gifts.listNonCashTypes': {
		method: 'GET',
		path: '/api/Gift/NonCashGiftTypes',
		query: ['skip', 'take', 'sortBy', 'descending'],
		description:
			'Returns the non-cash gift types that can be set on a gift, such as stock, in-kind goods, or cryptocurrency. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'gifts.getQueryOptions': {
		method: 'GET',
		path: '/api/Gift/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a gift query. Use it to build the groups and conditions you send to gifts.query.',
		riskLevel: 'read',
		empty: false,
	},
	'gifts.query': {
		method: 'POST',
		path: '/api/Gift/Query',
		query: ['skip', 'take'],
		description:
			'Returns the gifts that match the conditions in body, each in abbreviated form; use gifts.queryFull if you need full gift details. To see which options can be sent, use gifts.getQueryOptions. You can sort by Id, Amount, GiftDate, ReceiptDate and Batch. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'gifts.queryFull': {
		method: 'POST',
		path: '/api/Gift/Query/FullGift',
		query: ['skip', 'take'],
		description:
			'Query gifts and get every detail of each one. This is slow, so use gifts.query unless you need them. You can sort by Id, Amount, GiftDate, ReceiptDate and Batch.',
		riskLevel: 'read',
		empty: false,
	},
	'giftDesignations.getQueryOptions': {
		method: 'GET',
		path: '/api/GiftDesignation/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a gift designation query. Use it to build the groups and conditions you send to giftDesignations.query.',
		riskLevel: 'read',
		empty: false,
	},
	'giftDesignations.query': {
		method: 'POST',
		path: '/api/GiftDesignation/Query',
		query: ['skip', 'take'],
		description:
			'Returns gifts broken out by designation, so a gift split across several projects is returned once per project. To see which options can be sent, use giftDesignations.getQueryOptions. You can sort by Id, Amount, GiftDate, ReceiptDate and Batch. If requests are timing out, you may be asking for too many items at once. The max take is 1,000. Each row includes `batchId`, the gift batch identifier (null when the gift does not belong to a batch), and `importId`, the identifier of the import that created the gift, as shown on the Imports screen (null when the gift was not created by an import).',
		riskLevel: 'read',
		empty: false,
	},
	'giftAsks.listByContact': {
		method: 'GET',
		path: '/api/GiftAsk/ByContact/{contactId}',
		query: ['skip', 'take'],
		description:
			'Returns the gift asks recorded for the contact, including the amount asked for, the ask date, and whether it was declined. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'giftAsks.listGifts': {
		method: 'GET',
		path: '/api/GiftAsk/{giftAskId}/Gifts',
		query: [],
		description:
			'Returns the gifts applied to the gift ask, so you can compare what was given against what was asked for.',
		riskLevel: 'read',
		empty: false,
	},
	'giftAsks.get': {
		method: 'GET',
		path: '/api/GiftAsk/{giftAskId}',
		query: [],
		description:
			'Returns a single gift ask, including the amount, ask and expected fulfillment dates, assigned users, and the project and segment it is tied to.',
		riskLevel: 'read',
		empty: false,
	},
	'giftAsks.replace': {
		method: 'PUT',
		path: '/api/GiftAsk/{giftAskId}',
		query: [],
		description:
			'Write a whole gift ask. Every field you leave out is cleared, so read it first and send each value you want to keep. askType is FixedAsk or RecurringAsk, and customFields take only name and value.',
		riskLevel: 'destructive',
		empty: false,
	},
	'giftAsks.create': {
		method: 'POST',
		path: '/api/GiftAsk',
		query: [],
		description:
			'Records a gift ask on a contact — a solicitation for a specific amount, usually tied to a project and a fundraiser. Set declined when the ask was turned down, and expectedFulfillmentDate to track when you expect the gift.',
		riskLevel: 'write',
		empty: false,
	},
	'giftAsks.listCustomFields': {
		method: 'GET',
		path: '/api/GiftAsk/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Gift Ask object.',
		riskLevel: 'read',
		empty: false,
	},
	'giftAsks.getQueryOptions': {
		method: 'GET',
		path: '/api/GiftAsk/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a gift ask query. Use it to build the groups and conditions you send to giftAsks.query.',
		riskLevel: 'read',
		empty: false,
	},
	'giftAsks.query': {
		method: 'POST',
		path: '/api/GiftAsk/Query',
		query: ['skip', 'take'],
		description:
			'Returns the gift asks that match the conditions in body. To see which options can be sent, use giftAsks.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'plannedGifts.listByContact': {
		method: 'GET',
		path: '/api/PlannedGift/ByContact/{contactId}',
		query: ['skip', 'take'],
		description:
			'Returns the planned gifts recorded for the contact, including the anticipated amount and current value of each. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'plannedGifts.get': {
		method: 'GET',
		path: '/api/PlannedGift/{plannedGiftId}',
		query: [],
		description:
			'Returns a single planned gift, including its type, frequency, anticipated amount, current value, and the project and segment it is tied to.',
		riskLevel: 'read',
		empty: false,
	},
	'plannedGifts.replace': {
		method: 'PUT',
		path: '/api/PlannedGift/{plannedGiftId}',
		query: [],
		description:
			"Write a whole planned gift. Every field you leave out is cleared, so read it first and send each value you want to keep. Send amounts as numbers and dates as 2026-12-01, not as the text the read shows. frequency is Once, Monthly, Quarterly, Semiannually, Annually or Biennially. The read spells the type pkannedGiftType and doesn't show assignedUserId, so send plannedGiftType and assignedUserId again.",
		riskLevel: 'destructive',
		empty: false,
	},
	'plannedGifts.listGifts': {
		method: 'GET',
		path: '/api/PlannedGift/{plannedGiftId}/Gifts',
		query: [],
		description:
			'Returns the gifts applied to the planned gift, so you can see how much of it has been realized.',
		riskLevel: 'read',
		empty: false,
	},
	'plannedGifts.create': {
		method: 'POST',
		path: '/api/PlannedGift',
		query: [],
		description:
			'Records a planned gift on a contact, such as a bequest or a trust. Use anticipatedAmount and anticipatedStartDate for what you expect to receive, and currentValue for what the commitment is worth today.',
		riskLevel: 'write',
		empty: false,
	},
	'plannedGifts.listCustomFields': {
		method: 'GET',
		path: '/api/PlannedGift/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Planned Gift object.',
		riskLevel: 'read',
		empty: false,
	},
	'plannedGifts.getQueryOptions': {
		method: 'GET',
		path: '/api/PlannedGift/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a planned gift query. Use it to build the groups and conditions you send to plannedGifts.query.',
		riskLevel: 'read',
		empty: false,
	},
	'plannedGifts.query': {
		method: 'POST',
		path: '/api/PlannedGift/Query',
		query: ['skip', 'take'],
		description:
			'Returns the planned gifts that match the conditions in body. To see which options can be sent, use plannedGifts.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'pledges.listByContact': {
		method: 'GET',
		path: '/api/v2/Pledge/ByContact/{contactId}',
		query: ['sortBy', 'descending', 'skip', 'take'],
		description:
			"Returns the pledges recorded for the contact, including each pledge's payment schedule and status. Use skip and take to page through the results.",
		riskLevel: 'read',
		empty: false,
	},
	'pledges.get': {
		method: 'GET',
		path: '/api/v2/Pledge/{pledgeId}',
		query: [],
		description:
			'Returns a single pledge, including its amount, frequency, expected payments, and how much has been paid so far.',
		riskLevel: 'read',
		empty: false,
	},
	'pledges.replace': {
		method: 'PUT',
		path: '/api/v2/Pledge/{pledgeId}',
		query: [],
		description:
			"Write a whole pledge. Every field you leave out is cleared, so read it first and send each value you want to keep. In payments send only expectedPaymentDate and expectedAmount, and in customFields only name and value. The read doesn't show giftAskId, so set it again if the pledge has one.",
		riskLevel: 'destructive',
		empty: false,
	},
	'pledges.create': {
		method: 'POST',
		path: '/api/v2/Pledge',
		query: [],
		description:
			"Records a pledge — a commitment to give a set amount, usually over several payments. Send payments to define the schedule the pledge is expected to be paid on, and expectedFulfillmentDate for when it should be paid in full. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'pledges.writeOff': {
		method: 'PUT',
		path: '/api/v2/Pledge/WriteOff/{pledgeId}',
		query: [],
		description:
			'Writes off the unpaid balance of the pledge so it no longer counts as expected revenue. Send a reason to record why. Payments already applied are kept.',
		riskLevel: 'destructive',
		empty: false,
	},
	'pledges.listCustomFields': {
		method: 'GET',
		path: '/api/v2/Pledge/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Pledge object.',
		riskLevel: 'read',
		empty: false,
	},
	'pledges.getQueryOptions': {
		method: 'GET',
		path: '/api/v2/Pledge/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a pledge query. Use it to build the groups and conditions you send to pledges.query.',
		riskLevel: 'read',
		empty: false,
	},
	'pledges.query': {
		method: 'POST',
		path: '/api/v2/Pledge/Query',
		query: ['skip', 'take'],
		description:
			'Returns the pledges that match the conditions in body. To see which options can be sent, use pledges.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'premiums.get': {
		method: 'GET',
		path: '/api/Premium/{premiumId}',
		query: [],
		description:
			'Returns a single premium — an item given to donors, such as a book or event ticket — including its price, fair market value, cost, and remaining inventory.',
		riskLevel: 'read',
		empty: false,
	},
	'premiums.replace': {
		method: 'PUT',
		path: '/api/Premium/{premiumId}',
		query: [],
		description:
			'Write a whole premium. Every field you leave out is cleared, so read it first and send each value you want to keep.',
		riskLevel: 'destructive',
		empty: false,
	},
	'premiums.getByCode': {
		method: 'GET',
		path: '/api/Premium/Code/{premiumCode}',
		query: [],
		description:
			'Returns the premium with the given code. Useful when your system tracks premiums by code rather than by Virtuous identifier.',
		riskLevel: 'read',
		empty: false,
	},
	'premiums.search': {
		method: 'POST',
		path: '/api/Premium/Search',
		query: ['skip', 'take'],
		description:
			'Returns the premiums whose name or code matches, fully or partially, the search term in body. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'premiums.create': {
		method: 'POST',
		path: '/api/Premium',
		query: [],
		description:
			'Create a premium that can be sent to donors. The code must be unique. price is what a donor pays, and fairMarketValue lowers the tax-deductible part of a gift. Set inventoryCount to the stock you have, then change it with premiums.addStock and premiums.removeStock.',
		riskLevel: 'write',
		empty: false,
	},
	'premiums.addStock': {
		method: 'PUT',
		path: '/api/Premium/Increment/{premiumId}',
		query: ['incrementor'],
		description:
			'Raise the stock of a premium. It goes up by 1 if you leave out the number.',
		riskLevel: 'write',
		empty: false,
	},
	'premiums.removeStock': {
		method: 'PUT',
		path: '/api/Premium/Decrement/{premiumId}',
		query: ['decrementor'],
		description:
			'Lower the stock of a premium. The number must be negative, and it goes down by 1 if you leave it out.',
		riskLevel: 'write',
		empty: false,
	},
	'premiums.listCustomFields': {
		method: 'GET',
		path: '/api/Premium/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Premium object.',
		riskLevel: 'read',
		empty: false,
	},
	'premiums.query': {
		method: 'POST',
		path: '/api/Premium/Query',
		query: ['skip', 'take'],
		description:
			'Returns the premiums that match the conditions in body. To see which options can be sent, use premiums.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'premiums.getQueryOptions': {
		method: 'GET',
		path: '/api/Premium/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a premium query. Use it to build the groups and conditions you send to premiums.query.',
		riskLevel: 'read',
		empty: false,
	},
	'recurringGifts.listByContact': {
		method: 'GET',
		path: '/api/RecurringGift/ByContact/{contactId}',
		query: ['sortBy', 'descending', 'skip', 'take'],
		description:
			'Returns the recurring gifts recorded for the contact, including their status, amount, and next expected payment date. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'recurringGifts.get': {
		method: 'GET',
		path: '/api/RecurringGift/{recurringGiftId}',
		query: [],
		description:
			'Returns a single recurring gift, including its schedule, designations, status, and next expected payment date.',
		riskLevel: 'read',
		empty: false,
	},
	'recurringGifts.replace': {
		method: 'PUT',
		path: '/api/RecurringGift/{recurringGiftId}',
		query: [],
		description:
			"Write a whole recurring gift. Every field you leave out is cleared, so read it first and send each value you want to keep. In designations send only projectId and amountDesignated. The read doesn't show thankYouDate, so set it again if there is one.",
		riskLevel: 'destructive',
		empty: false,
	},
	'recurringGifts.create': {
		method: 'POST',
		path: '/api/RecurringGift',
		query: [],
		description:
			"Records a recurring gift on a contact — a commitment to give on a schedule. Set automatedPayments when payments are collected by an external processor, and trackPayments to have Virtuous expect a payment each period so missed ones surface. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'recurringGifts.cancel': {
		method: 'PUT',
		path: '/api/RecurringGift/Cancel/{recurringGiftId}',
		query: [],
		description:
			"Mark a recurring gift as cancelled in Virtuous, so it expects no further payments. This can't be undone through the API. Virtuous only keeps the record: the donor may still be charged until the payments are stopped at the payment processor too. Send a cancelReason, and a categoryId to group cancellations in reports. Payments already recorded are kept.",
		riskLevel: 'destructive',
		empty: false,
	},
	'recurringGifts.listCustomFields': {
		method: 'GET',
		path: '/api/RecurringGift/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Recurring Gift object.',
		riskLevel: 'read',
		empty: false,
	},
	'recurringGifts.getQueryOptions': {
		method: 'GET',
		path: '/api/RecurringGift/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a recurring gift query. Use it to build the groups and conditions you send to recurringGifts.query.',
		riskLevel: 'read',
		empty: false,
	},
	'recurringGifts.query': {
		method: 'POST',
		path: '/api/RecurringGift/Query',
		query: ['skip', 'take'],
		description:
			'Returns the recurring gifts that match the conditions in body. To see which options can be sent, use recurringGifts.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'recurringGifts.listPayments': {
		method: 'GET',
		path: '/api/RecurringGiftPayment/{recurringGiftId}',
		query: ['skip', 'take'],
		description:
			'Returns the expected payments for the recurring gift, each with the gift that fulfilled it, or the date it was dismissed if it was never collected. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'campaigns.get': {
		method: 'GET',
		path: '/api/Campaign/{campaignId}',
		query: [],
		description:
			'Returns a single campaign, including its date range and its giving, new giver, and total gift goals.',
		riskLevel: 'read',
		empty: false,
	},
	'campaigns.replace': {
		method: 'PUT',
		path: '/api/Campaign/{campaignId}',
		query: [],
		description:
			'Write a whole campaign. Every field you leave out is cleared, so read it first and send each value you want to keep. The read calls the dates startDateTimeUtc and endDateTimeUtc. Send them as startDate and endDate.',
		riskLevel: 'destructive',
		empty: false,
	},
	'campaigns.create': {
		method: 'POST',
		path: '/api/Campaign',
		query: [],
		description:
			'Creates a campaign. name must be unique within the organization, and ownerId must resolve to an organization user — use organizations.getCurrent to look up the id of the API user. Optionally pass projectTypeNames to auto-create a communication for each recognized channel type on the new campaign; unrecognized names are skipped.',
		riskLevel: 'write',
		empty: false,
	},
	'campaigns.listSteps': {
		method: 'GET',
		path: '/api/Campaign/GetStepsByCampaignId/{campaignId}',
		query: [],
		description:
			'Returns the steps defined for the campaign, in the order they run. Steps group the communications that make up a multi-touch campaign.',
		riskLevel: 'read',
		empty: false,
	},
	'campaigns.getQueryOptions': {
		method: 'GET',
		path: '/api/Campaign/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a campaign query. Use it to build the groups and conditions you send to campaigns.query.',
		riskLevel: 'read',
		empty: false,
	},
	'campaigns.query': {
		method: 'POST',
		path: '/api/Campaign/Query',
		query: ['skip', 'take'],
		description:
			'To see which options can be sent, use campaigns.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'communications.listByCampaign': {
		method: 'GET',
		path: '/api/Communication/ByCampaign/{campaignId}',
		query: ['filter', 'sortBy', 'descending', 'skip', 'take'],
		description:
			'Returns the communications that belong to the campaign — the individual mailings, emails, and calls it is made up of. Use filter to narrow the results by name. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'communications.get': {
		method: 'GET',
		path: '/api/Communication/{communicationId}',
		query: [],
		description:
			'Returns a single communication, including its channel and communication type, start date, giving goal, and the campaign and project it is tied to.',
		riskLevel: 'read',
		empty: false,
	},
	'communications.listChannelTypes': {
		method: 'GET',
		path: '/api/Communication/ChannelTypes',
		query: [],
		description:
			'Returns the channel types a communication can use, such as Mail, Email, and Phone. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'communications.listTypes': {
		method: 'GET',
		path: '/api/Communication/CommunicationTypes',
		query: [],
		description:
			'Returns the communication types that can be set on a communication, such as Appeal, Newsletter, and Acknowledgement. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'communications.create': {
		method: 'POST',
		path: '/api/Communication',
		query: [],
		description:
			"Creates a communication within a campaign — one mailing, email, or call in the campaign's plan. Use communications.listChannelTypes and communications.listTypes for the values channelType and communicationType accept, and the cost and reach fields to track what it takes to run.",
		riskLevel: 'write',
		empty: false,
	},
	'communications.query': {
		method: 'POST',
		path: '/api/Communication/Query',
		query: ['skip', 'take'],
		description:
			'Query communications. communications.getQueryOptions lists what you can filter by.',
		riskLevel: 'read',
		empty: false,
	},
	'communications.getQueryOptions': {
		method: 'GET',
		path: '/api/Communication/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a communication query. Use it to build the groups and conditions you send to communications.query.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.listByContact': {
		method: 'GET',
		path: '/api/Segment/ByContact/{contactId}',
		query: ['skip', 'take'],
		description:
			'Returns the segments the contact belongs to, so you can see which appeals they were included in. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.get': {
		method: 'GET',
		path: '/api/Segment/{segmentId}',
		query: [],
		description:
			'Returns a single segment, including its code, the communication and campaign it belongs to, and its contact count and cost.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.replace': {
		method: 'PUT',
		path: '/api/Segment/{segmentId}',
		query: [],
		description:
			"Write a whole segment. Every field you leave out is cleared, so read it first and send each value you want to keep. The read doesn't show totalContacts, costPerContact, packageCode or packageDescription, so set them again if the segment has them.",
		riskLevel: 'destructive',
		empty: false,
	},
	'segments.getByCode': {
		method: 'GET',
		path: '/api/Segment/Code/{segmentCode}',
		query: [],
		description:
			'Returns the segment with the given code. Useful when matching gifts back to the appeal they came from, since segment codes travel with response devices and online forms.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.search': {
		method: 'POST',
		path: '/api/Segment/Search',
		query: ['skip', 'take'],
		description:
			'Returns the segments whose name or code matches, fully or partially, the search term in body. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'segments.create': {
		method: 'POST',
		path: '/api/Segment',
		query: [],
		description:
			"Creates a segment within a communication — the audience for one version of an appeal. code must be unique, and totalContacts and costPerContact let Virtuous report on the segment's return.",
		riskLevel: 'write',
		empty: false,
	},
	'projects.get': {
		method: 'GET',
		path: '/api/Project/{projectId}',
		query: [],
		description:
			'Returns the full project record, including its code, type, balances, financial need, and the giving recorded against it.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.replace': {
		method: 'PUT',
		path: '/api/Project/{projectId}',
		query: [],
		description:
			"Write a whole project. Every field you leave out is cleared, so read it first and send each value you want to keep. customFields is a list of name and value here, not the map the read shows. The read doesn't show revenueAccountingCode, so set it again if the project has one. It can make the project public or open it for online giving.",
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.getByCode': {
		method: 'GET',
		path: '/api/Project/Code/{projectCode}',
		query: [],
		description:
			'Returns the project with the given code. Useful when your system designates gifts by project code rather than by Virtuous identifier.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.search': {
		method: 'POST',
		path: '/api/Project/Search',
		query: ['skip', 'take'],
		description:
			'Returns the projects whose name or code matches, fully or partially, the search term in body. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.create': {
		method: 'POST',
		path: '/api/Project',
		query: [],
		description:
			'Create a project. It stays hidden from the public and from online giving forms. projects.replace can open it.',
		riskLevel: 'write',
		empty: false,
		fixed: { isPublic: false, isAvailableOnline: false },
	},
	'projects.updateMany': {
		method: 'PATCH',
		path: '/api/Project',
		query: [],
		description:
			'Change several projects at once. Each item needs the project ID and only the fields to change. Balances are set with projects.setBalance. onlineDisplayName is the name donors see online, and a public project changes at once.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'projects.holdStatus': {
		method: 'PUT',
		path: '/api/Project/{projectId}/Status',
		query: ['inventoryStatus', 'durationMinutes'],
		description:
			"Change the inventory status of a project for some minutes, after which the old status comes back. This can open or close a project for giving. Virtuous doesn't list the possible values, so use one that projects.get shows as inventoryStatus.",
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'projects.setBalance': {
		method: 'PUT',
		path: '/api/Project/{projectId}/Balance',
		query: [],
		description:
			"Sets the project's beginning and current balances. Use it to seed balances when a project is first synced from your accounting system, or to correct them afterward. Gifts and expenses are not changed.",
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.listCustomFields': {
		method: 'GET',
		path: '/api/Project/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Project object.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.listTypes': {
		method: 'GET',
		path: '/api/Project/Types',
		query: [],
		description:
			'Returns the project types that can be set on a project, such as Program, Fund, and Event. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.getQueryOptions': {
		method: 'GET',
		path: '/api/Project/QueryOptions',
		query: [],
		description: 'Returns all possible query options for Projects.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.query': {
		method: 'POST',
		path: '/api/Project/Query',
		query: ['skip', 'take'],
		description:
			"To see which options can be sent, use projects.getQueryOptions. If you're going to consistently query for updated projects or new projects, don't. Use a webhook instead. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.",
		riskLevel: 'read',
		empty: false,
	},
	'projectExpenses.list': {
		method: 'GET',
		path: '/api/ProjectExpense',
		query: ['projectId', 'projectCode', 'filter', 'skip', 'take'],
		description:
			'Returns the expenses recorded against a project. Identify the project by projectId or projectCode, and use filter to narrow the results by description or accounting code. Use skip and take to page through the results. skip defaults to 0; take defaults to 10 and is capped at 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'projectExpenses.create': {
		method: 'POST',
		path: '/api/ProjectExpense',
		query: [],
		description:
			'Records an expense against a project, so the cost of the work can be reported alongside the giving that funds it. Set accountingCode to the code the expense should post to in your accounting system.',
		riskLevel: 'write',
		empty: false,
	},
	'projectExpenses.get': {
		method: 'GET',
		path: '/api/ProjectExpense/{projectExpenseId}',
		query: [],
		description:
			'Returns a single project expense, including its amount, date, accounting code, and the project it belongs to.',
		riskLevel: 'read',
		empty: false,
	},
	'projectExpenses.replace': {
		method: 'PUT',
		path: '/api/ProjectExpense/{projectExpenseId}',
		query: [],
		description:
			'Write a whole project expense. Every field you leave out is cleared, so read it first and send each value you want to keep. The expense cannot be moved to a different project.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projectExpenses.createMany': {
		method: 'POST',
		path: '/api/ProjectExpense/Batch',
		query: [],
		description:
			'Records many project expenses in one call. Send the expenses in projectExpenses, each shaped like the body of projectExpenses.create. Use it for periodic syncs from an accounting system instead of one request per expense.',
		riskLevel: 'write',
		empty: true,
		noReply: true,
	},
	'projectNotes.listByProject': {
		method: 'GET',
		path: '/api/ProjectNote/ByProject/{projectId}',
		query: ['skip', 'take'],
		description:
			'Returns the notes recorded on the project. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'projectNotes.get': {
		method: 'GET',
		path: '/api/ProjectNote/{noteId}',
		query: [],
		description:
			'Returns a single project note, including its type, body, and whether it is flagged as important or private.',
		riskLevel: 'read',
		empty: false,
	},
	'projectNotes.replace': {
		method: 'PUT',
		path: '/api/ProjectNote/{noteId}',
		query: [],
		description:
			'Write a whole project note. Every field you leave out is cleared, so read it first and send each value you want to keep. The read calls private isPrivate. Send it as you read it, or a private note can become visible.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projectNotes.remove': {
		method: 'DELETE',
		path: '/api/ProjectNote/{noteId}',
		query: [],
		description: 'Deletes the note from its project. This cannot be undone.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'projectNotes.create': {
		method: 'POST',
		path: '/api/ProjectNote',
		query: [],
		description:
			'Records a note on a project — an update on the work, a decision, or a conversation about it. Use projectNotes.listTypes for the values type accepts, and contactId to tie the note to the contact it concerns.',
		riskLevel: 'write',
		empty: false,
	},
	'projectNotes.listTypes': {
		method: 'GET',
		path: '/api/ProjectNote/Types',
		query: [],
		description:
			'Returns the note types that can be set on a project note. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'projectRoles.listByContact': {
		method: 'GET',
		path: '/api/ProjectRole/ByContact/{contactId}',
		query: ['skip', 'take'],
		description:
			'Returns the projects the contact has a role on, along with the role they hold. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'projectRoles.listByProject': {
		method: 'GET',
		path: '/api/ProjectRole/ByProject/{projectId}',
		query: ['skip', 'take'],
		description:
			'Returns the contacts who have a role on the project, along with the role each one holds. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'projectRoles.get': {
		method: 'GET',
		path: '/api/ProjectRole/{projectRoleId}',
		query: [],
		description:
			'Returns a single project role, including the contact, the project, and the role type.',
		riskLevel: 'read',
		empty: false,
	},
	'projectRoles.replace': {
		method: 'PUT',
		path: '/api/ProjectRole/{projectRoleId}',
		query: [],
		description:
			'Write a whole project role. Every field you leave out is cleared, so read it first and send each value you want to keep. Changes the role type on an existing project role. The contact and project stay the same; to move the role to a different contact, delete it and create a new one.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projectRoles.remove': {
		method: 'DELETE',
		path: '/api/ProjectRole/{projectRoleId}',
		query: [],
		description:
			"Removes the contact's role on the project. Neither the contact nor the project is affected.",
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'projectRoles.create': {
		method: 'POST',
		path: '/api/ProjectRole',
		query: [],
		description:
			'Gives a contact a role on a project — a sponsor, a beneficiary, or a staff lead. Use projectRoles.listTypes for the values projectRoleTypeId accepts.',
		riskLevel: 'write',
		empty: false,
	},
	'projectRoles.listTypes': {
		method: 'GET',
		path: '/api/ProjectRole/Types',
		query: ['skip', 'take', 'sortBy', 'descending'],
		description:
			'Returns the role types that can be assigned on a project. Configurable via CRM. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'events.list': {
		method: 'GET',
		path: '/api/Event',
		query: ['skip', 'take'],
		description:
			'Returns the events defined in the organization, including invite, RSVP, attendance, and giving totals for each. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'events.create': {
		method: 'POST',
		path: '/api/Event',
		query: [],
		description:
			"Creates an event you can invite contacts to and record attendance and giving against. Send startDateTime and endDateTime in the event's local time along with a timeZone, set inviteOnly and rsvpRequired to control how attendees are managed, and use tables and meals for seating and catering options.",
		riskLevel: 'write',
		empty: false,
	},
	'events.get': {
		method: 'GET',
		path: '/api/Event/{eventId}',
		query: [],
		description:
			'Returns a single event, including its location, schedule, and its invite, RSVP, attendance, and giving totals.',
		riskLevel: 'read',
		empty: false,
	},
	'events.replace': {
		method: 'PUT',
		path: '/api/Event/{eventId}',
		query: [],
		description:
			"Write a whole event. Every field you leave out is cleared, so read it first and send each value you want to keep. The read doesn't show eventbriteId, so set it again if the event has one.",
		riskLevel: 'destructive',
		empty: false,
	},
	'events.remove': {
		method: 'DELETE',
		path: '/api/Event/{eventId}',
		query: [],
		description:
			'Deletes the event, along with its attendees and event contacts. Gifts recorded against the event stay on their contacts.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'events.find': {
		method: 'GET',
		path: '/api/Event/Search',
		query: ['filter'],
		description:
			'Returns the events whose name matches, fully or partially, the filter you pass. Use it for type-ahead lookups; for structured filtering, use events.query instead.',
		riskLevel: 'read',
		empty: false,
	},
	'events.listTypes': {
		method: 'GET',
		path: '/api/Event/Types',
		query: ['sortBy', 'descending', 'skip', 'take'],
		description:
			'Returns the event types that can be set on an event, such as Gala, Golf Tournament, and Open House. Configurable via CRM.',
		riskLevel: 'read',
		empty: false,
	},
	'events.listCustomFields': {
		method: 'GET',
		path: '/api/Event/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Event object.',
		riskLevel: 'read',
		empty: false,
	},
	'events.getQueryOptions': {
		method: 'GET',
		path: '/api/Event/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a event query. Use it to build the groups and conditions you send to events.query.',
		riskLevel: 'read',
		empty: false,
	},
	'events.query': {
		method: 'POST',
		path: '/api/Event/Query',
		query: ['skip', 'take'],
		description:
			'Returns the events that match the conditions in body. To see which options can be sent, use events.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'eventAttendees.list': {
		method: 'GET',
		path: '/api/Event/{eventId}/Attendees',
		query: ['skip', 'take'],
		description:
			"Returns the individuals invited to the event, along with each one's RSVP and attendance status. Use skip and take to page through the results.",
		riskLevel: 'read',
		empty: false,
	},
	'eventAttendees.create': {
		method: 'POST',
		path: '/api/Event/{eventId}/Attendees',
		query: [],
		description:
			"Invites an individual to the event. Send the contactIndividualId of the person attending; use eventAttendees.replace afterward to record their RSVP, seating, meal, and attendance. The organization's automations may message the contact.",
		riskLevel: 'write',
		empty: false,
	},
	'eventAttendees.get': {
		method: 'GET',
		path: '/api/Event/{eventId}/Attendees/{eventAttendeeId}',
		query: [],
		description:
			'Returns a single event attendee, including their RSVP, attendance, and invitation email status.',
		riskLevel: 'read',
		empty: false,
	},
	'eventAttendees.replace': {
		method: 'PUT',
		path: '/api/Event/{eventId}/Attendees/{eventAttendeeId}',
		query: [],
		description:
			"Write a whole event attendee. Every field you leave out is cleared, so read it first and send each value you want to keep. Records an attendee's RSVP, seating, meal, and whether they attended. Send invited, rsvp and attended as true or false, not as the text the read shows. The read doesn't show rsvpResponse.",
		riskLevel: 'destructive',
		empty: false,
	},
	'eventAttendees.remove': {
		method: 'DELETE',
		path: '/api/Event/{eventId}/Attendees/{eventAttendeeId}',
		query: [],
		description:
			'Removes the attendee from the event, along with their RSVP and attendance record. The individual and their contact are not affected.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'eventAttendees.listCustomFields': {
		method: 'GET',
		path: '/api/EventAttendee/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Event Attendee object.',
		riskLevel: 'read',
		empty: false,
	},
	'eventAttendees.getQueryOptions': {
		method: 'GET',
		path: '/api/EventAttendee/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a event attendee query. Use it to build the groups and conditions you send to eventAttendees.query.',
		riskLevel: 'read',
		empty: false,
	},
	'eventAttendees.query': {
		method: 'POST',
		path: '/api/EventAttendee/Query',
		query: ['skip', 'take'],
		description:
			'Returns the event attendees that match the conditions in body. To see which options can be sent, use eventAttendees.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'eventOrganizers.list': {
		method: 'GET',
		path: '/api/Event/{eventId}/Contacts',
		query: ['skip', 'take'],
		description:
			'Returns the individuals working the event — the organizers, hosts, and staff responsible for it, as opposed to the attendees. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'eventOrganizers.create': {
		method: 'POST',
		path: '/api/Event/{eventId}/Contacts',
		query: [],
		description:
			'Adds an individual to the event as an organizer or host. Send the contactIndividualId of the person responsible. To invite someone as a guest instead, use eventAttendees.create.',
		riskLevel: 'write',
		empty: false,
	},
	'eventOrganizers.get': {
		method: 'GET',
		path: '/api/Event/{eventId}/Contacts/{eventContactId}',
		query: [],
		description:
			'Returns a single event contact, including their name and primary phone and email.',
		riskLevel: 'read',
		empty: false,
	},
	'eventOrganizers.remove': {
		method: 'DELETE',
		path: '/api/Event/{eventId}/Contacts/{eventContactId}',
		query: [],
		description:
			"Removes the individual from the event's organizers. The individual and their contact are not affected.",
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'grants.listByContact': {
		method: 'GET',
		path: '/api/Grant/ByContact/{contactId}',
		query: ['skip', 'take'],
		description:
			'Returns the grants recorded for the contact, whether they are the granting organization or the recipient. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'grants.get': {
		method: 'GET',
		path: '/api/Grant/{grantId}',
		query: [],
		description:
			'Returns a single grant, including its status, key dates, anticipated and awarded amounts, point of contact, and the project it funds.',
		riskLevel: 'read',
		empty: false,
	},
	'grants.replace': {
		method: 'PUT',
		path: '/api/Grant/{grantId}',
		query: [],
		description:
			'Write a whole grant. Every field you leave out is cleared, so read it first and send each value you want to keep. The read calls the dates dueDateUtc, submissionDateUtc, anticipatedAwardDateUtc and awardedDateUtc. Send them without Utc.',
		riskLevel: 'destructive',
		empty: false,
	},
	'grants.remove': {
		method: 'DELETE',
		path: '/api/Grant/{grantId}',
		query: [],
		description:
			'Deletes the grant. Gifts already applied to it stay on their contacts.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'grants.getByReferenceId': {
		method: 'GET',
		path: '/api/Grant/ByReference/{referenceId}',
		query: [],
		description:
			'Returns the grant carrying the given reference from an external system, such as a grant management tool. Use it to look a grant up by your own identifier instead of the Virtuous one.',
		riskLevel: 'read',
		empty: false,
	},
	'grants.listGifts': {
		method: 'GET',
		path: '/api/Grant/{grantId}/Gifts',
		query: [],
		description:
			'Returns the gifts applied to the grant, so you can see how much of the award has been received.',
		riskLevel: 'read',
		empty: false,
	},
	'grants.create': {
		method: 'POST',
		path: '/api/Grant',
		query: [],
		description:
			'Records a grant you are pursuing or have been awarded. Track it through submission and award with status and the date fields, set referenceId to your own identifier for the grant, and set projectId to the project the funding supports.',
		riskLevel: 'write',
		empty: false,
	},
	'grants.listCustomFields': {
		method: 'GET',
		path: '/api/Grant/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Grant object.',
		riskLevel: 'read',
		empty: false,
	},
	'grants.getQueryOptions': {
		method: 'GET',
		path: '/api/Grant/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a grant query. Use it to build the groups and conditions you send to grants.query.',
		riskLevel: 'read',
		empty: false,
	},
	'grants.query': {
		method: 'POST',
		path: '/api/Grant/Query',
		query: ['skip', 'take'],
		description:
			'Returns the grants that match the conditions in body. To see which options can be sent, use grants.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteerOpportunities.list': {
		method: 'GET',
		path: '/api/VolunteerOpportunity',
		query: ['filter', 'skip', 'take'],
		description:
			"Returns the volunteer opportunities defined in the organization, including each one's schedule, current need, and volunteer and hour totals. Use filter to narrow the results by name. Use skip and take to page through the results.",
		riskLevel: 'read',
		empty: false,
	},
	'volunteerOpportunities.create': {
		method: 'POST',
		path: '/api/VolunteerOpportunity',
		query: [],
		description:
			"Creates a volunteer opportunity that individuals can be signed up for. Send startDateTime and endDateTime in the opportunity's local time along with a timeZone, use currentNeed and currentPriority to show how many volunteers are still needed and how urgent it is, and projectId to tie the work to a project.",
		riskLevel: 'write',
		empty: false,
	},
	'volunteerOpportunities.get': {
		method: 'GET',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}',
		query: [],
		description:
			'Returns a single volunteer opportunity, including its schedule, location, organizers, current need, and volunteer and hour totals.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteerOpportunities.replace': {
		method: 'PUT',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}',
		query: [],
		description:
			'Write a whole volunteer opportunity. Every field you leave out is cleared, so read it first and send each value you want to keep. The read shows the address as one line in displayAddress. Send its parts, or the address is cleared.',
		riskLevel: 'destructive',
		empty: false,
	},
	'volunteerOpportunities.remove': {
		method: 'DELETE',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}',
		query: [],
		description:
			'Delete a volunteer opportunity. Once an Opportunity has any Organizers or Volunteers, the Opportunity can no longer be deleted, only archived.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'volunteerOpportunities.listCustomFields': {
		method: 'GET',
		path: '/api/VolunteerOpportunity/CustomFields',
		query: [],
		description:
			'Will return all enabled custom fields available for the Volunteer Opportunity object.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteerOpportunities.getQueryOptions': {
		method: 'GET',
		path: '/api/VolunteerOpportunity/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a volunteer opportunity query. Use it to build the groups and conditions you send to volunteerOpportunities.query.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteerOpportunities.query': {
		method: 'POST',
		path: '/api/VolunteerOpportunity/Query',
		query: ['skip', 'take'],
		description:
			'Returns the volunteer opportunities that match the conditions in body. To see which options can be sent, use volunteerOpportunities.getQueryOptions.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteers.list': {
		method: 'GET',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Volunteers',
		query: ['skip', 'take'],
		description:
			"Returns the volunteers signed up for the opportunity, along with each one's hours and how many times they have volunteered. Use skip and take to page through the results.",
		riskLevel: 'read',
		empty: false,
	},
	'volunteers.create': {
		method: 'POST',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Volunteers',
		query: [],
		description:
			'Signs an individual up for the volunteer opportunity. Send the contactIndividualId of the person volunteering, then log their time with volunteerAttendance.create.',
		riskLevel: 'write',
		empty: false,
	},
	'volunteers.get': {
		method: 'GET',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Volunteers/{volunteerId}',
		query: [],
		description:
			'Returns a single volunteer on the opportunity, including their contact details, total hours, and times volunteered.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteers.remove': {
		method: 'DELETE',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Volunteers/{volunteerId}',
		query: [],
		description:
			'Removes the volunteer from the opportunity, along with the attendance recorded for them on it. The individual and their contact are not affected.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'volunteers.search': {
		method: 'GET',
		path: '/api/Volunteer/Search',
		query: [
			'volunteerOpportunityId',
			'volunteerId',
			'contactId',
			'contactIndividualId',
			'emailAddress',
			'skip',
			'take',
		],
		description:
			'Returns the volunteers that match the parameters you pass, across all opportunities. Search by opportunity, volunteer, contact, individual, or email address to find an existing signup — for example before recording attendance for a walk-in.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteers.getQueryOptions': {
		method: 'GET',
		path: '/api/Volunteer/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a volunteer query. Use it to build the groups and conditions you send to volunteers.query.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteers.query': {
		method: 'POST',
		path: '/api/Volunteer/Query',
		query: ['skip', 'take'],
		description:
			'Returns the volunteers that match the conditions in body. To see which options can be sent, use volunteers.getQueryOptions.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteerAttendance.list': {
		method: 'GET',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Volunteers/{volunteerId}/Attendance',
		query: [],
		description:
			"Returns the attendance records logged for the volunteer on the opportunity, each with the hours served and the shift's start and end times.",
		riskLevel: 'read',
		empty: false,
	},
	'volunteerAttendance.create': {
		method: 'POST',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Volunteers/{volunteerId}/Attendance',
		query: [],
		description:
			"Logs a shift for the volunteer on the opportunity, with the hours served and the shift's start and end times.",
		riskLevel: 'write',
		empty: false,
	},
	'volunteerAttendance.get': {
		method: 'GET',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Attendance/{volunteerAttendanceId}',
		query: [],
		description:
			"Returns a single volunteer attendance record, including the hours served and the shift's start and end times.",
		riskLevel: 'read',
		empty: false,
	},
	'volunteerAttendance.replace': {
		method: 'PUT',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Attendance/{volunteerAttendanceId}',
		query: [],
		description:
			'Write a whole volunteer attendance. Every field you leave out is cleared, so read it first and send each value you want to keep. Corrects a logged shift.',
		riskLevel: 'destructive',
		empty: false,
	},
	'volunteerAttendance.remove': {
		method: 'DELETE',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Attendance/{volunteerAttendanceId}',
		query: [],
		description:
			"Deletes the attendance record, removing its hours from the volunteer's and the opportunity's totals.",
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'volunteerOrganizers.list': {
		method: 'GET',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Organizers',
		query: [],
		description:
			"Returns the individuals organizing the opportunity — the staff and volunteers responsible for running it, including each organizer's contactIndividualId.",
		riskLevel: 'read',
		empty: false,
	},
	'volunteerOrganizers.create': {
		method: 'POST',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Organizers',
		query: [],
		description:
			'Adds an individual to the opportunity as an organizer. Send the contactIndividualId of the person responsible. To sign someone up to serve instead, use volunteers.create.',
		riskLevel: 'write',
		empty: false,
	},
	'volunteerOrganizers.get': {
		method: 'GET',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Organizers/{volunteerOrganizerId}',
		query: [],
		description:
			'Returns a single volunteer organizer, including their name and primary phone and email.',
		riskLevel: 'read',
		empty: false,
	},
	'volunteerOrganizers.remove': {
		method: 'DELETE',
		path: '/api/VolunteerOpportunity/{volunteerOpportunityId}/Organizers/{volunteerOrganizerId}',
		query: [],
		description:
			"Removes the individual from the opportunity's organizers. The individual and their contact are not affected.",
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'emails.search': {
		method: 'POST',
		path: '/api/Email/Search',
		query: ['skip', 'take'],
		description:
			'Returns the emails whose name or subject matches, fully or partially, the search term in body. Use it to find the emailId you need for emails.send. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'emails.send': {
		method: 'POST',
		path: '/api/Email/Send',
		query: [],
		description:
			"Send an existing Virtuous email to the contacts you list. emails.search finds the email. The send can't be undone or checked here, so don't send again after an unclear reply before looking in Virtuous.",
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'emailLists.search': {
		method: 'POST',
		path: '/api/EmailList/Search',
		query: ['skip', 'take'],
		description:
			'Returns the email lists whose name matches, fully or partially, the search term in body. Use it to find the list you need for emailLists.addIndividuals. Use skip and take to page through the results.',
		riskLevel: 'read',
		empty: false,
	},
	'emailLists.addIndividuals': {
		method: 'POST',
		path: '/api/EmailList',
		query: [],
		description:
			'Add people to email lists, so they start getting those emails. This can take up to four hours. Virtuous asks to add people in bulk, not one at a time.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'search.all': {
		method: 'POST',
		path: '/api/Search',
		query: ['skip', 'take'],
		description:
			'Search contacts, individuals, campaigns, projects, segments and tags at once, grouped by type. filterTypes narrows it down.',
		riskLevel: 'read',
		empty: false,
	},
	'tasks.create': {
		method: 'POST',
		path: '/api/Task',
		query: [],
		description:
			'Creates a task with a due date, optionally tied to a contact. Use tasks.listTypes for the values taskType accepts.',
		riskLevel: 'write',
		empty: false,
	},
	'tasks.get': {
		method: 'GET',
		path: '/api/Task/{id}',
		query: [],
		description:
			"Returns a task by its identifier, including its status, due date, and whether it is resolved or past due. You can get any task you could also find with tasks.query: administrators can get any task in the organization, and other users can get only the tasks they created or own. When you can't view the task's contact, the task is still returned with `contactId`, `contact`, and `contactUrl` set to null.",
		riskLevel: 'read',
		empty: false,
	},
	'tasks.replace': {
		method: 'PUT',
		path: '/api/Task/{id}',
		query: [],
		description:
			"Write a whole task. Every field you leave out is cleared, so read it first and send each value you want to keep. Replaces a task's type, title, description, due date, contact, and contact individual with the values you send, and returns the task in its resulting state. This is a full update: `description`, `contactId`, and `contactIndividualId` are cleared when you leave them out. The one exception is a task whose contact you can't view. If you send no `contactId` for that task, its contact and contact individual are kept. This call doesn't change the status or owner. Use tasks.setStatus to change the status.",
		riskLevel: 'destructive',
		empty: false,
	},
	'tasks.setStatus': {
		method: 'PUT',
		path: '/api/Task/{id}/Status',
		query: [],
		description:
			'Complete, dismiss, block or reopen a task. Completing a task that an administrator assigned emails that administrator. status is NotStarted, InProgress, Blocked, Completed or Dismissed, or its number from 0 to 4 as text, such as "3".',
		riskLevel: 'destructive',
		empty: false,
	},
	'tasks.listTypes': {
		method: 'GET',
		path: '/api/Task/Types',
		query: [],
		description: 'Returns the task types that can be set on a task.',
		riskLevel: 'read',
		empty: false,
	},
	'tasks.query': {
		method: 'POST',
		path: '/api/Task/Query',
		query: ['skip', 'take'],
		description:
			'To see which options can be sent, use tasks.getQueryOptions. If requests are timing out, you may be asking for too many items at once. The max take is 1,000. To filter by status, use the `Task Status` parameter with the `Is` or `IsNot` operator. Send the status name (for example `InProgress`) or its display name (for example `In Progress`) as the value, spelled exactly; this value is case sensitive. To sort by when tasks were completed or dismissed, send `ResolutionDate` as `sortBy`. Results with the same sort value are ordered by task id, so paging with `skip` and `take` does not skip or repeat tasks.',
		riskLevel: 'read',
		empty: false,
	},
	'tasks.getQueryOptions': {
		method: 'GET',
		path: '/api/Task/QueryOptions',
		query: [],
		description:
			'Returns the fields, operators, and values you can use when building a task query. Use it to build the groups and conditions you send to tasks.query.',
		riskLevel: 'read',
		empty: false,
	},
	'webhooks.get': {
		method: 'GET',
		path: '/api/Webhook/{webhookId}',
		query: [],
		description:
			'Returns a single webhook, including its payload URL, whether it is active, and which events it is subscribed to. The signing secret is not returned.',
		riskLevel: 'read',
		empty: false,
	},
	'webhooks.replace': {
		method: 'PUT',
		path: '/api/Webhook/{webhookId}',
		query: [],
		description:
			"Write a whole webhook. Every field you leave out is cleared, so read it first and send each value you want to keep. Updates the webhook's payload URL, signing secret, and event subscriptions. Omit secret or send null to keep the stored signing secret; send a new value to replace it or an empty string to clear it. The signing secret is not returned in the response. Include the payload URL and all event selections you want to retain. To pause delivery without changing the subscription, use webhooks.setActive. Send the full address again: the read masks its secret parts, and the mask is refused. Leave out secret to keep the stored one. active is required, because leaving it out may switch the webhook off.",
		riskLevel: 'destructive',
		empty: false,
	},
	'webhooks.remove': {
		method: 'DELETE',
		path: '/api/Webhook/{webhookId}',
		query: [],
		description:
			'Deletes the webhook and stops all delivery to its payload URL. To stop delivery temporarily, set the webhook inactive instead.',
		riskLevel: 'destructive',
		empty: true,
		noReply: true,
	},
	'webhooks.create': {
		method: 'POST',
		path: '/api/Webhook',
		query: [],
		description:
			'Send events to an address from now on, or later if active is false. Choose at least one event. They hold personal data of donors. Keep the secret you choose: Virtuous never shows it again.',
		riskLevel: 'destructive',
		empty: false,
	},
	'webhooks.setActive': {
		method: 'PUT',
		path: '/api/Webhook/{webhookId}/Active',
		query: ['active'],
		description:
			'Activates or pauses delivery for the webhook. Pass active=true to resume delivery and active=false to pause it, leaving the payload URL and event subscriptions in place. The signing secret is not returned.',
		riskLevel: 'destructive',
		empty: false,
	},
	'gifts.replaceDesignations': {
		method: 'PATCH',
		path: '/api/Gift/{giftId}',
		query: [],
		description:
			"Replace the projects a gift is split over. The list takes the place of the current one: projects you leave out are removed from the gift. The amounts must add up to the gift amount, or Virtuous doesn't change them. Read gifts.get first and send every project to keep. The read calls the amount amountDesignated.",
		riskLevel: 'destructive',
		empty: false,
	},
	'webhooks.list': {
		method: 'GET',
		path: '/api/Webhook',
		query: [],
		description:
			'List the webhooks of this organization with their IDs, events and the host they send to.',
		riskLevel: 'read',
		empty: false,
	},
} as const;
