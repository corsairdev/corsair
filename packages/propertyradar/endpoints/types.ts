import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: search values differ per criterion, and some fields hold a record or a list.
const open = z.json();

/** A field or a fieldset. A minus in front leaves it out. */
const field = z
	.string()
	.regex(/^-?[A-Za-z0-9_]+$/, 'Give the name of a field or fieldset');
/** Listing data can come from an MLS, and PropertyRadar's agreement keeps that away from AI. */
const listing =
	/^-?(ListingsTab|ValueTab|All|isListedForSale|isListedForSaleByOwner|isExpiredListing|wasListed|ListedOn|ListingPrice|ListingPricePerSqFt|ListingDate|ListingStatus|ListingStatusDate|ListingType|DaysOnMarket|LikelyListingScore|CompsListingsForSale)$/;
/** A field or fieldset of a property, without the listings. */
const propertyField = field.refine(
	(name) => name.startsWith('-') || !listing.test(name),
	'Listing fields are left out: PropertyRadar does not allow using MLS data with AI',
);
/** The parts of a criterion. */
const part = z
	.record(z.string(), z.json())
	.refine(
		(value) => Object.keys(value).length > 0,
		'Give a value to search by',
	);

export const propertyradarEndpointInputSchemas = {
	'documents.get': z.strictObject({
		DocumentID: segment.describe(
			'Unique identifier for a document (or notice, or user-created document)',
		),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out. Default: All. The estimated value (AVM) and what is calculated from it come only when named.',
			),
		RadarID: id
			.optional()
			.describe('Unique ID for locating properties within PropertyRadar.'),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'properties.listEvictions': z.strictObject({
		RadarID: segment.describe('A unique identifier for the property.'),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 100, and with Purchase 1 one call can buy that many.',
			),
		Start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip. Left out, PropertyRadar uses 0.'),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'automations.get': z.strictObject({
		ListID: segment.describe(
			'Identifies the list that triggers this automation.',
		),
	}),
	'automations.replace': z.strictObject({
		ListID: segment.describe(
			'Identifies the list that triggers this automation.',
		),
		isEnabled: z
			.union([z.literal([0, 1]), z.boolean()])
			.describe('Indicates if the automation is enabled or not.'),
		Name: z
			.string()
			.nullish()
			.describe(
				'The name of the list, as automations.get gives it. It is not sent.',
			),
		Triggers: z
			.enum(['New Matches', 'Status Changes', 'New Matches,Status Changes'])
			.nullish()
			.describe(
				'The event(s) that trigger this automation. New Matches Occurs when a property is added to your list. Either because it was added manually by you, or because of a change to the property that resulted in it now matching your criteria and being added automatically. Status Changes Occurs when a property that is already in your list has a change in status.',
			),
		DailyEmailMemberIDs: z
			.string()
			.nullish()
			.describe(
				'These are the MemberIDs (separate with comma) to receive a daily email.',
			),
		ImmediateEmailMemberIDs: z
			.string()
			.nullish()
			.describe(
				'These are the MemberIDs (separate with comma) to receive an immediate email.',
			),
		ExportToWebhookIDs: z
			.string()
			.nullish()
			.describe(
				'These are the WebhookIDs (separate with comma) to receive an webhook call. See GET /integrations/webhooks (View all webhooks) to obtain WebhookIDs.',
			),
		DirectMailOrderID: id
			.nullish()
			.describe('Id of the direct mail order the properties go to.'),
		EmailMarketingOrderID: id
			.nullish()
			.describe('Id of the email campaign the properties go to.'),
		MobileNotificationMemberIDs: z
			.string()
			.nullish()
			.describe(
				'These are the MemberIDs (separate with comma) to receive push notifications on the PropertyRadar mobile app.',
			),
		SetInterestLevel: z
			.literal([0, 1, 2, 3, 4, 5])
			.nullish()
			.describe(
				'Set the InterestLevel to which properties will be set when they trigger this automation. Use a number between 1-5 or specify 0 to unset interest.',
			),
		SetStatusLevel: z
			.number()
			.int()
			.nullish()
			.describe(
				'Set the StatusLevel to which properties will be set when they trigger this automation. Use a number between 1-9 or specify 0 to set status to None.',
			),
		AddToLists: z
			.string()
			.nullish()
			.describe(
				'ListIDs to which properties will be added when they trigger this automation. Must not be the same list as triggers the automation. Use GET /lists to see your ListIDs.',
			),
		RemoveFromLists: z
			.string()
			.nullish()
			.describe(
				'ListIDs from which properties will be removed when they trigger this alert. Must not be the same list as triggers the alert',
			),
		PurchasePhoneOptions: z
			.strictObject({
				contacts_to_include: z.enum(['all', 'primary']).optional(),
				has_mobile: z.boolean().optional(),
			})
			.nullish()
			.describe(
				'Buy these for every property that sets off the automation. Charged each time, without refund.',
			),
		PurchaseEmailOptions: z
			.strictObject({
				contacts_to_include: z.enum(['all', 'primary']).optional(),
			})
			.nullish()
			.describe(
				'Buy these for every property that sets off the automation. Charged each time, without refund.',
			),
	}),
	'lists.list': z.strictObject({
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		ListType: z
			.enum(['dynamic', 'static', 'import'])
			.optional()
			.describe('Type of list between dynamic, static and import.'),
		isMonitored: z
			.literal([0, 1])
			.optional()
			.describe(
				'Whether monitoring, insights & automations are turned on or off.',
			),
		ImportType: z
			.enum(['property', 'person'])
			.optional()
			.describe(
				'For Import lists indicates if the list is focused on matching by property or by person.',
			),
		GroupName: z.string().optional().describe('Name of the list group.'),
		DisplayOrder: z
			.number()
			.int()
			.optional()
			.describe('Display order of the list within its group.'),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 1000, and what comes after that is left out without a word.',
			),
		Sort: z
			.string()
			.optional()
			.describe(
				'Fields to sort by, with commas between them. Sortable fields are ListName, TotalCount, and DisplayOrder. Left out, PropertyRadar uses TotalCount.',
			),
		Dir: z
			.string()
			.optional()
			.describe(
				'asc or desc, one for each field in Sort. Left out, PropertyRadar uses desc.',
			),
	}),
	'lists.create': z
		.strictObject({
			Criteria: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						value: z.union([z.array(open).min(1), part]),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'What to search by: a list of name and value, such as {"name":"ZipFive","value":[97202]}. All of them have to fit.',
				),
			ListName: z
				.string()
				.min(1)
				.max(50)
				.describe('Name of the list, at most 50 characters.'),
			ListType: z
				.enum(['dynamic', 'static', 'import'])
				.describe('Type of list between dynamic, static and import.'),
			ImportSource: z
				.enum(['file', 'zapier', 'api'])
				.optional()
				.describe('For an import list: api when lists.importItems fills it.'),
			ImportMatchThreshold: z
				.number()
				.int()
				.optional()
				.describe(
					'For Import lists indicates the threshold to match against a property.',
				),
			ImportType: z
				.enum(['property', 'person'])
				.optional()
				.describe(
					'For Import lists indicates if the list is focused on matching by property or by person.',
				),
			GroupName: z.string().optional().describe('Name of the list group.'),
		})
		.refine(
			(value) => value.ListType !== 'dynamic' || value.Criteria !== undefined,
			{ message: 'A dynamic list needs Criteria', path: ['Criteria'] },
		),
	'properties.listOwners': z.strictObject({
		RadarID: segment.describe(
			'Unique ID for locating properties within PropertyRadar.',
		),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out. Default: default.',
			),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
		PrimaryOnly: z
			.literal([0, 1])
			.optional()
			.describe(
				'When true, returns at most one person per property: the primary contact, or the highest-ranked owner when none is marked primary. Charges and cost previews count only that person. When omitted or false, all associated persons are returned. Left out, PropertyRadar uses false.',
			),
	}),
	'persons.listBankruptcies': z.strictObject({
		PersonKey: segment.describe('A unique identifier for the person.'),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 100, and with Purchase 1 one call can buy that many.',
			),
		Start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip. Left out, PropertyRadar uses 0.'),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'persons.listDivorces': z.strictObject({
		PersonKey: segment.describe('A unique identifier for the person.'),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 100, and with Purchase 1 one call can buy that many.',
			),
		Start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip. Left out, PropertyRadar uses 0.'),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'persons.listLiens': z.strictObject({
		PersonKey: segment.describe('A unique identifier for the person.'),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 500, and with Purchase 1 one call can buy that many.',
			),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'persons.listProbates': z.strictObject({
		PersonKey: segment.describe('A unique identifier for the person.'),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 100, and with Purchase 1 one call can buy that many.',
			),
		Start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip. Left out, PropertyRadar uses 0.'),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'properties.get': z.strictObject({
		RadarID: segment.describe(
			'Unique ID for locating properties within PropertyRadar.',
		),
		Fields: z
			.array(propertyField)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return, a minus in front leaves one out. Left out, you get the fieldset Overview without listings, the estimated value (AVM) and what is calculated from it. Listing fields and the fieldsets ListingsTab, ValueTab, All are refused, and other fieldsets come without their listing fields.',
			),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'lists.get': z.strictObject({
		ListID: segment.describe('Unique identifier for the list.'),
	}),
	'lists.update': z
		.strictObject({
			ListID: segment.describe('Unique identifier for the list.'),
			ListName: z
				.string()
				.min(1)
				.max(50)
				.optional()
				.describe('Name of the list, at most 50 characters.'),
			DisplayOrder: z
				.number()
				.int()
				.optional()
				.describe('Display order of the list within its group.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'lists.setMonitoring': z.strictObject({
		ListID: segment.describe('Unique identifier for the list.'),
		isMonitored: z
			.literal([0, 1])
			.describe(
				'Whether monitoring, insights & automations are turned on or off.',
			),
	}),
	'lists.setImportOptions': z
		.strictObject({
			ListID: segment.describe('Unique identifier for the list.'),
			ImportMatchThreshold: z
				.number()
				.int()
				.optional()
				.describe(
					'For Import lists indicates the threshold to match against a property.',
				),
			ImportType: z
				.enum(['property', 'person'])
				.optional()
				.describe(
					'For Import lists indicates if the list is focused on matching by property or by person.',
				),
			ImportContactOptions: z
				.strictObject({
					add_as_primary_contact: z
						.boolean()
						.optional()
						.describe(
							'If an imported person is not found at the matched property, add them as a contact (primary).',
						),
					set_as_primary_contact: z
						.boolean()
						.optional()
						.describe(
							'If an imported person is found at the matched property but is not primary, set them primary.',
						),
				})
				.optional()
				.describe(
					'For Import lists indicates custom options which affect the match process when the import data includes person or company names.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'lists.delete': z.strictObject({
		ListID: segment.describe('Unique identifier for the list.'),
	}),
	'properties.findIds': z.strictObject({
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 500, and what comes after that is left out without a word.',
			),
		Sort: z
			.string()
			.optional()
			.describe('Fields to sort by, with commas between them.'),
		PageToken: z
			.string()
			.optional()
			.describe(
				'Opaque token used to retrieve the next page of results. Use nextPageToken from the previous response.',
			),
		Criteria: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					value: z.union([z.array(open).min(1), part]),
				}),
			)
			.min(1)
			.describe(
				'What to search by: a list of name and value, such as {"name":"ZipFive","value":[97202]}. All of them have to fit.',
			),
	}),
	'properties.previewSearch': z.strictObject({
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many records you would buy. totalCost is the price of at most this many, 500 when left out.',
			),
		Criteria: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					value: z.union([z.array(open).min(1), part]),
				}),
			)
			.min(1)
			.describe(
				'What to search by: a list of name and value, such as {"name":"ZipFive","value":[97202]}. All of them have to fit.',
			),
	}),
	'properties.search': z.strictObject({
		Fields: z
			.array(propertyField)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return, a minus in front leaves one out. Left out, you get the fieldset Overview without listings, the estimated value (AVM) and what is calculated from it. Listing fields and the fieldsets ListingsTab, ValueTab, All are refused, and other fieldsets come without their listing fields.',
			),
		TopLevelFields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most records to buy. Every record returned is charged: at the list price of 2 cents, 500 records are about $10.',
			),
		Sort: z
			.string()
			.optional()
			.describe('Fields to sort by, with commas between them.'),
		PageToken: z
			.string()
			.optional()
			.describe(
				'Opaque token used to retrieve the next page of results. Use nextPageToken from the previous response.',
			),
		Criteria: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					value: z.union([z.array(open).min(1), part]),
				}),
			)
			.min(1)
			.describe(
				'What to search by: a list of name and value, such as {"name":"ZipFive","value":[97202]}. All of them have to fit.',
			),
	}),
	'fields.listCriteria': z.strictObject({
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		GroupID: id
			.optional()
			.describe(
				'Filter by GroupID using comma-separated identifiers and a "-" prefix for exclusion (for example, -quick_lists).',
			),
	}),
	'properties.listComparableSales': z.strictObject({
		RadarID: segment.describe(
			'Unique ID for locating properties within PropertyRadar.',
		),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out. Default: default. The estimated value (AVM) and what is calculated from it come only when named.',
			),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 10, and with Purchase 1 one call can buy that many.',
			),
		PType: z
			.array(
				z.enum([
					'SFR',
					'CND',
					'MFR',
					'APT',
					'RES',
					'COM',
					'IND',
					'AGR',
					'LND',
					'GOV',
					'REC',
					'TRA',
					'UTL',
					'OTH',
					'UNK',
				]),
			)
			.min(1)
			.optional()
			.describe('Override the basic property type of the subject property'),
		Beds: z
			.number()
			.int()
			.optional()
			.describe('The number of bedrooms in the primary structure.'),
		Baths: z
			.string()
			.optional()
			.describe(
				'The number of bathrooms in the primary structure (.5 is toilet and sink only, .75 adds shower but no tub).',
			),
		Units: z
			.number()
			.int()
			.optional()
			.describe('The number of units, if the property contains more than one.'),
		SqFt: z
			.number()
			.int()
			.optional()
			.describe('The square footage of the primary structure.'),
		LotSize: z
			.number()
			.int()
			.optional()
			.describe('The size of the lot in square feet.'),
		YearBuilt: z
			.string()
			.optional()
			.describe(
				'The year the property was built. Note that many counties will only have this data for newer properties after whatever date they began tracking it.',
			),
		TransferType: z
			.array(
				z.enum([
					'Market',
					'MarketFlip',
					'REOFlip',
					'REOResale',
					'3rdResale',
					'ShortSale',
					'ShortSaleForeclosure',
					'ShortSaleFlip',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'The transfer type of the most recent ownership change. Left out, PropertyRadar uses Market,MarketFlip,ShortSale,ShortSaleFlip,ShortSaleForeclosure,REOResale,REOFlip,3rdResale.',
			),
	}),
	'fields.listPropertyFields': z.strictObject({
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		GroupID: id
			.optional()
			.describe(
				'Filter by GroupID using comma-separated identifiers and a "-" prefix for exclusion (for example, -quick_lists).',
			),
	}),
	'fields.listPersonFields': z.strictObject({
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		GroupID: id
			.optional()
			.describe(
				'Filter by GroupID using comma-separated identifiers and a "-" prefix for exclusion (for example, -quick_lists).',
			),
	}),
	'account.listMembers': z.strictObject({}),
	'lists.listImportedItems': z.strictObject({
		ListID: segment.describe('Unique identifier for the list.'),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 100, and what comes after that is left out without a word. Go on with Start.',
			),
		Sort: z
			.string()
			.optional()
			.describe(
				'Fields to sort by, with commas between them. Left out, PropertyRadar uses ListImportItemID.',
			),
		Dir: z
			.string()
			.optional()
			.describe(
				'asc or desc, one for each field in Sort. Left out, PropertyRadar uses asc.',
			),
		Start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip. Left out, PropertyRadar uses 0.'),
		MatchScore: z
			.number()
			.int()
			.optional()
			.describe('Matching score between 0 and 100.'),
		PropertyStatus: z
			.enum(['Selected', 'Matched', 'Pending', 'Not Found'])
			.optional()
			.describe(
				'Property import status between Selected, Matched, Pending, Not Found.',
			),
		PersonStatus: z
			.enum([
				'Matched Primary',
				'Matched Set as Primary',
				'Added as Primary',
				'Matched',
				'Selected as Primary',
				'Selected',
				'Not Found',
				'No Longer at Property',
			])
			.optional()
			.describe(
				'Person import status between Matched Primary, Matched Set as Primary, Added as Primary, Matched, Selected as Primary, Selected, Not Found, No Longer at Property.',
			),
	}),
	'lists.importItems': z.strictObject({
		ListID: segment.describe('Unique identifier for the list.'),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
		body: z
			.array(
				z.strictObject({
					FirstName: z
						.string()
						.optional()
						.describe('Imported Owner First Name.'),
					LastName: z.string().optional().describe('Imported Owner Last Name.'),
					FullName: z.string().optional().describe('Imported Owner Full Name.'),
					Email: z.string().optional().describe('Imported Email Address.'),
					EmailStatus: z.string().optional().describe('Imported Email Status.'),
					Phone: z.string().optional().describe('Imported Phone Number.'),
					PhoneType: z.string().optional().describe('Imported Phone Type.'),
					PhoneStatus: z.string().optional().describe('Imported Phone Status.'),
					Address: z.string().optional().describe('Imported Address.'),
					City: z.string().optional().describe('Imported City.'),
					State: z.string().optional().describe('Imported State.'),
					ZipFive: z.string().optional().describe('Imported Zip Code.'),
					County: z.string().optional().describe('Imported County.'),
					APN: z.string().optional().describe('Imported APN.'),
				}),
			)
			.min(1),
	}),
	'lists.updateImportMatch': z
		.strictObject({
			ListID: segment.describe('Unique identifier for the list.'),
			ListImportItemID: segment.describe(
				'Unique identifier for the import list item.',
			),
			PersonKey: z
				.union([z.string(), z.number().int().min(0)])
				.optional()
				.describe(
					'A unique identifier for the person, either p-prefixed or not.',
				),
			RadarID: id
				.optional()
				.describe('Unique ID for locating properties within PropertyRadar.'),
		})
		.refine(
			(value) => Object.keys(value).length > 2,
			'Give at least one value to change',
		),
	'lists.removeImportMatch': z.strictObject({
		ListID: segment.describe('Unique identifier for the list.'),
		ListImportItemID: segment.describe(
			'Unique identifier for the import list item.',
		),
	}),
	'lists.listProperties': z.strictObject({
		ListID: segment.describe('Unique identifier for the list'),
		Start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip. Left out, PropertyRadar uses 0.'),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 1000, and what comes after that is left out without a word. Go on with Start.',
			),
		InterestLevel: z
			.array(z.literal([0, 1, 2, 3, 4, 5]))
			.min(1)
			.optional()
			.describe(
				'Zero can be used to filter to properties that are not starred, but have other saved data. The level of interest you selected for the property, from 1 to 5 stars.',
			),
		StatusLevel: z
			.number()
			.int()
			.optional()
			.describe(
				'The enumerated list below shows the default statuses, which you may have adjusted. Use the View status level labels endpoint to see the labels for your statuses. Status values begin with 1, not 0. The status you assigned to the property. You can define possible values for status by selecting Edit Status Settings.',
			),
		hasPhotos: z
			.literal([0, 1])
			.optional()
			.describe('Whether or not you have added any photos of the property.'),
		hasNotes: z
			.literal([0, 1])
			.optional()
			.describe('Whether or not you have added any notes to the property.'),
		hasAnalysis: z
			.literal([0, 1])
			.optional()
			.describe(
				'Whether or not you have edited the investment analysis of a property.',
			),
		hasDocs: z
			.literal([0, 1])
			.optional()
			.describe(
				'Whether or not you have added or edited any documents in the transaction history of a property.',
			),
		PType: z
			.array(
				z.enum([
					'SFR',
					'CND',
					'MFR',
					'APT',
					'RES',
					'COM',
					'IND',
					'AGR',
					'LND',
					'GOV',
					'REC',
					'TRA',
					'UTL',
					'OTH',
					'UNK',
				]),
			)
			.min(1)
			.optional(),
		LastTransferRecDate: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				"The date the most recent change of ownership was recorded at the county recorder's office. If you select Before a specific date, this search will also return any properties for which we do not have a purchase date, as those properties would all have been purchased before we started getting data for that county. Give phrases such as Last 30 Days, or a range such as from: 1/1/2027 to: 1/31/2027.",
			),
		AddedSince: z
			.string()
			.optional()
			.describe(
				'Filter properties based on whether they were added to the list after a specific date and/or time.',
			),
		MostRecentCall: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Filter properties based on when the most recent call was made, or None for properties that have not been called. Give phrases such as Last 30 Days, or a range such as from: 1/1/2027 to: 1/31/2027.',
			),
		MostRecentText: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Filter properties based on when the most recent text was sent, or None for properties that have not been texted. Give phrases such as Last 30 Days, or a range such as from: 1/1/2027 to: 1/31/2027.',
			),
		MostRecentVoicemail: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Filter properties based on when the most recent voicemail was sent, or None for properties for which no voicemail has been sent. Give phrases such as Last 30 Days, or a range such as from: 1/1/2027 to: 1/31/2027.',
			),
		MostRecentDirectMail: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Filter properties based on when the most recent direct mail was sent, or None for properties for which no direct mail has been sent. Give phrases such as Last 30 Days, or a range such as from: 1/1/2027 to: 1/31/2027.',
			),
		MostRecentEmail: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Filter properties based on when the most recent email was sent, or None for properties for which the contacts no email has been sent. Give phrases such as Last 30 Days, or a range such as from: 1/1/2027 to: 1/31/2027.',
			),
	}),
	'lists.addProperties': z.strictObject({
		ListID: segment.describe('Unique identifier for the list'),
		Criteria: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					value: z.union([z.array(open).min(1), part]),
				}),
			)
			.min(1)
			.describe(
				'What to search by: a list of name and value, such as {"name":"ZipFive","value":[97202]}. All of them have to fit.',
			),
	}),
	'lists.removeProperty': z.strictObject({
		ListID: segment.describe('Unique identifier for the list'),
		RadarID: segment.describe(
			'Unique ID for locating properties within PropertyRadar.',
		),
	}),
	'account.listStatusLevels': z.strictObject({}),
	'properties.getParcels': z.strictObject({
		RadarID: segment.describe(
			'Unique ID for locating properties within PropertyRadar.',
		),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'persons.buyPhones': z.strictObject({
		PersonKey: segment.describe('A unique identifier for the person'),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'persons.buyEmails': z.strictObject({
		PersonKey: segment.describe('A unique identifier for the person'),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
	'suggestions.findAddress': z.strictObject({
		SuggestionInput: z
			.string()
			.describe(
				'Typically this is the first few keystrokes the user has entered. Suggestions are filtered to match.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.max(25)
			.optional()
			.describe(
				'Most suggestions to return, up to 25. Left out, PropertyRadar uses 25.',
			),
		Criteria: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					value: z.union([z.array(open).min(1), part]),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'What to search by: a list of name and value, such as {"name":"ZipFive","value":[97202]}. All of them have to fit.',
			),
	}),
	'suggestions.findCounty': z.strictObject({
		SuggestionInput: z
			.string()
			.describe(
				'Typically this is the first few keystrokes the user has entered. Suggestions are filtered to match.',
			),
		Criteria: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					value: z.union([z.array(open).min(1), part]),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'What to search by: a list of name and value, such as {"name":"ZipFive","value":[97202]}. All of them have to fit.',
			),
	}),
	'suggestions.findCity': z.strictObject({
		SuggestionInput: z
			.string()
			.describe(
				'Typically this is the first few keystrokes the user has entered. Suggestions are filtered to match.',
			),
		Criteria: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					value: z.union([z.array(open).min(1), part]),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'What to search by: a list of name and value, such as {"name":"ZipFive","value":[97202]}. All of them have to fit.',
			),
	}),
	'suggestions.findSubdivision': z.strictObject({
		SuggestionInput: z
			.string()
			.describe(
				'Typically this is the first few keystrokes the user has entered. Suggestions are filtered to match.',
			),
		Criteria: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					value: z.union([z.array(open).min(1), part]),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'What to search by: a list of name and value, such as {"name":"ZipFive","value":[97202]}. All of them have to fit.',
			),
	}),
	'properties.listTransactions': z.strictObject({
		RadarID: segment.describe(
			'Unique identifier for the Property. Unique ID for locating properties within PropertyRadar.',
		),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out. Default: Standard. The estimated value (AVM) and what is calculated from it come only when named.',
			),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
		Filter: z
			.enum(['CurrentOwner', 'All'])
			.optional()
			.describe(
				'Filter by CurrentOwner or All. Left out, PropertyRadar uses All.',
			),
		DocType: z
			.string()
			.optional()
			.describe(
				'One or more comma-separated raw three-letter document type codes. Applied before counting, limiting, and billing.',
			),
		DocGroup: z
			.array(
				z.enum([
					'Mortgage',
					'Deed',
					'Foreclosure',
					'Lien',
					'Notice',
					'Release',
					'Other',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'One or more comma-separated product DocGroup values. Applied before counting, limiting, and billing.',
			),
		RecDate: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Recording date filter using RelativeDate grammar (for example, from: 01/01/2020 to: 12/31/2020). Applied before counting, limiting, and billing. Give phrases such as Last 30 Days, or a range such as from: 1/1/2027 to: 1/31/2027.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 500, and with Purchase 1 one call can buy that many.',
			),
		DocumentID: id
			.optional()
			.describe(
				'Document identifier scoped to RadarID. Returns at most one row and bypasses Limit.',
			),
	}),
	'webhooks.list': z.strictObject({
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Most records to return. Left out, PropertyRadar uses 100, and what comes after that is left out without a word. Go on with Start.',
			),
		Sort: z
			.string()
			.optional()
			.describe(
				'Fields to sort by, with commas between them. Left out, PropertyRadar uses WebhookID.',
			),
		Dir: z
			.string()
			.optional()
			.describe(
				'asc or desc, one for each field in Sort. Left out, PropertyRadar uses asc.',
			),
		Start: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip. Left out, PropertyRadar uses 0.'),
	}),
	'webhooks.create': z.strictObject({
		HookUrl: z
			.url({ protocol: /^https$/ })
			.describe('Address that gets the data.'),
		WebhookName: z.string().describe('Webhook name'),
		Secret: z
			.string()
			.regex(
				/^[!-~]{8,}$/,
				'Use at least 8 letters, numbers or signs, without spaces',
			)
			.describe(
				'Sent with every delivery as a bearer token in the Authorization header, so that the receiver knows it is PropertyRadar.',
			),
	}),
	'webhooks.delete': z.strictObject({
		WebhookID: segment.describe('Unique identifier for the webhook.'),
	}),
	'persons.listRelatives': z.strictObject({
		PersonKey: segment.describe('A unique identifier for the person.'),
		Fields: z
			.array(field)
			.min(1)
			.optional()
			.describe(
				'Fields or fieldsets to return. A minus in front of one leaves it out.',
			),
		Purchase: z
			.literal([0, 1])
			.describe(
				'0 only tells the cost. 1 charges the account for every record returned, without refund.',
			),
	}),
};

export const propertyradarEndpointOutputSchemas = {
	'documents.get': z.looseObject({
		results: z
			.array(
				z.looseObject({
					RadarID: text.nullish(),
					DocumentID: text.nullish(),
					Status: text.nullish(),
					DocType: text.nullish(),
					DocNumber: text.nullish(),
					RecDate: text.nullish(),
					CountyST: text.nullish(),
					Grantor: text.nullish(),
					GrantorType: text.nullish(),
					Grantee: text.nullish(),
					GranteeType: text.nullish(),
					Amount: text.nullish(),
					TitleCo: text.nullish(),
					DocImage: text.nullish(),
					AssociatedProperties: text.nullish(),
					TransferType: text.nullish(),
					DownPayment: text.nullish(),
					DownPaymentPercent: text.nullish(),
					isCashTransaction: flag.nullish(),
					isFullValue: flag.nullish(),
					isArmsLength: flag.nullish(),
					wasListed: flag.nullish(),
					LoanPurpose: text.nullish(),
					LoanType: text.nullish(),
					LoanPosition: text.nullish(),
					LoanPositionNum: text.nullish(),
					LoanStatus: text.nullish(),
					Concurrent: flag.nullish(),
					CashOut: text.nullish(),
					LTV: count.nullish(),
					Term: count.nullish(),
					Lender: text.nullish(),
					Assigned: flag.nullish(),
					AssignmentDate: text.nullish(),
					LenderCurrent: text.nullish(),
					Rate: count.nullish(),
					LoanBalance: count.nullish(),
					LoanPayment: count.nullish(),
					LoanMaturityDate: text.nullish(),
					RateType: text.nullish(),
					ARMIndex: text.nullish(),
					ARMMargin: count.nullish(),
					ARMFreq: text.nullish(),
					ARMInitial: text.nullish(),
					ARMNext: text.nullish(),
					ARMPrepay: flag.nullish(),
					ARMPrepayDate: text.nullish(),
					ARMIntOnly: flag.nullish(),
					ARMPayOption: flag.nullish(),
					ARMNegAm: flag.nullish(),
					LienFilingDate: text.nullish(),
					LienRate: count.nullish(),
					LienStatus: text.nullish(),
					PersonLienStatus: text.nullish(),
					LienPosition: text.nullish(),
					LienPositionNum: text.nullish(),
					LienContractDate: text.nullish(),
					LienType: text.nullish(),
					LienCourtCaseNumber: text.nullish(),
					LienNumber: text.nullish(),
					ParentDocumentID: text.nullish(),
					ForeclosureStage: text.nullish(),
					TrusteeSaleNum: text.nullish(),
					DefaultAmount: text.nullish(),
					DefaultAsOf: text.nullish(),
					SaleDate: text.nullish(),
					SaleTime: text.nullish(),
					SalePlace: text.nullish(),
					PostReason: text.nullish(),
					PreviousSaleDate: text.nullish(),
					OriginalSaleDate: text.nullish(),
					SaleAmount: text.nullish(),
					OpeningBid: text.nullish(),
					WinningBid: text.nullish(),
					ForeclosingLender: text.nullish(),
					LenderAddress: text.nullish(),
					LenderCityStZip: text.nullish(),
					LenderPhone: text.nullish(),
					Trustee: text.nullish(),
					TrusteeAddress: text.nullish(),
					TrusteeCityStZip: text.nullish(),
					TrusteePhone: text.nullish(),
					BookNumber: text.nullish(),
					PageNumber: text.nullish(),
					Attorney: text.nullish(),
					AttorneyPhone: text.nullish(),
					CaseNumber: text.nullish(),
					LisPendensType: text.nullish(),
					PublishedBidDiscountToAVMPercent: text.nullish(),
					OpeningBidDiscountToAVMPercent: text.nullish(),
					OpeningBidDiscountToPubBidPercent: text.nullish(),
					WinningBidDiscountToAVMPercent: text.nullish(),
					WinningBidDiscountToPubBidPercent: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'properties.listEvictions': z.looseObject({
		results: z
			.array(
				z.looseObject({
					EvictionCourt: text.nullish(),
					EvictionCountyST: text.nullish(),
					EvictionFilingDate: text.nullish(),
					EvictionCaseNumber: text.nullish(),
					EvictionPlaintiff: text.nullish(),
					EvictionDefendant: text.nullish(),
					EvictionPlaintiffAttorney: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'automations.get': z.looseObject({
		results: z.array(
			z.looseObject({
				Name: text.nullish(),
				isEnabled: flag.nullish(),
				Triggers: text.nullish(),
				DailyEmailMemberIDs: text.nullish(),
				ImmediateEmailMemberIDs: text.nullish(),
				ExportToWebhookIDs: text.nullish(),
				EmailMarketingOrderID: text.nullish(),
				MobileNotificationMemberIDs: text.nullish(),
				SetInterestLevel: count.nullish(),
				SetStatusLevel: count.nullish(),
				AddToLists: text.nullish(),
				PurchasePhoneOptions: z
					.looseObject({
						contacts_to_include: text.nullish(),
						has_mobile: flag.nullish(),
					})
					.nullish(),
				PurchaseEmailOptions: z
					.looseObject({ contacts_to_include: text.nullish() })
					.nullish(),
			}),
		),
	}),
	'automations.replace': z.looseObject({ updateCount: count }),
	'lists.list': z.looseObject({
		results: z.array(
			z.looseObject({
				ListID: text.nullish(),
				ListName: text.nullish(),
				ListType: text.nullish(),
				TotalCount: text.nullish(),
				LastViewed: text.nullish(),
				isMonitored: flag.nullish(),
				NewSinceLastViewedCount: text.nullish(),
				GroupName: text.nullish(),
			}),
		),
	}),
	'lists.create': z.looseObject({
		results: z.array(
			z.looseObject({ ListID: text.nullish(), TotalCount: text.nullish() }),
		),
	}),
	'properties.listOwners': z.looseObject({
		results: z
			.array(
				z.looseObject({
					RadarID: text.nullish(),
					PersonKey: text.nullish(),
					isPrimaryContact: flag.nullish(),
					OwnershipRole: text.nullish(),
					PrimaryResidence: open.nullish(),
					OtherProperties: open.nullish(),
					NumberPropertiesOwned: count.nullish(),
					Status: text.nullish(),
					PersonType: text.nullish(),
					inBankruptcy: flag.nullish(),
					FirstName: text.nullish(),
					MiddleName: text.nullish(),
					LastName: text.nullish(),
					Suffix: text.nullish(),
					EntityName: text.nullish(),
					AlsoKnownAs: text.nullish(),
					Age: text.nullish(),
					Gender: text.nullish(),
					BirthMonth: count.nullish(),
					Language: text.nullish(),
					BusinessOwner: flag.nullish(),
					HomeBusiness: flag.nullish(),
					isDeceased: flag.nullish(),
					inDivorce: flag.nullish(),
					PersonHasOpenLiens: flag.nullish(),
					inProbate: flag.nullish(),
					PersonNote: text.nullish(),
					SocialAccounts: z
						.array(
							z.looseObject({
								href: text.nullish(),
								socialType: text.nullish(),
							}),
						)
						.nullish(),
					MailAddress: open.nullish(),
					MailCity: text.nullish(),
					MailState: text.nullish(),
					MailZipFive: text.nullish(),
					Occupation: text.nullish(),
					Phone: z
						.array(
							z.looseObject({
								href: text.nullish(),
								linktext: text.nullish(),
								phoneType: text.nullish(),
								display_status: text.nullish(),
								status: text.nullish(),
								source: text.nullish(),
							}),
						)
						.nullish(),
					Email: z
						.array(
							z.looseObject({
								href: text.nullish(),
								linktext: text.nullish(),
								display_status: text.nullish(),
								status: text.nullish(),
								source: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'persons.listBankruptcies': z.looseObject({
		results: z
			.array(
				z.looseObject({
					PersonKey: text.nullish(),
					BankruptcyID: text.nullish(),
					BankruptcyCaseNumber: text.nullish(),
					BankruptcyRecordingDate: text.nullish(),
					BankruptcyChapter: text.nullish(),
					BankruptcyStatus: text.nullish(),
					BankruptcyDistrict: text.nullish(),
					BankruptcyJudgeName: text.nullish(),
					BankruptcyProSe: flag.nullish(),
					BankruptcyAsset: flag.nullish(),
					BankruptcyDismissedDate: text.nullish(),
					BankruptcyDischargedDate: text.nullish(),
					BankruptcyClosedDate: text.nullish(),
					BankruptcyTransferredDate: text.nullish(),
					BankruptcyConversionDate: text.nullish(),
					BankruptcyReliefFromStayDate: text.nullish(),
					BankruptcyAttorneyName: text.nullish(),
					BankruptcyAttorneyFirm: text.nullish(),
					BankruptcyAttorneyPhone: text.nullish(),
					BankruptcyTrusteeName: text.nullish(),
					BankruptcyTrusteePhone: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'persons.listDivorces': z.looseObject({
		results: z
			.array(
				z.looseObject({
					CourtCaseID: text.nullish(),
					DivorceCountyST: text.nullish(),
					DivorceFilingDate: text.nullish(),
					DivorceCaseNumber: text.nullish(),
					DivorceAttorney: text.nullish(),
					DivorcePlaintiff: text.nullish(),
					DivorceDefendant: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'persons.listLiens': z.looseObject({
		results: z
			.array(
				z.looseObject({
					PersonKey: text.nullish(),
					PersonLienKey: text.nullish(),
					MyDocumentKey: text.nullish(),
					PersonLienDocType: text.nullish(),
					PersonLienDocTypeUI: text.nullish(),
					PersonLienRecDate: text.nullish(),
					PersonLienStatus: text.nullish(),
					PersonLienType: text.nullish(),
					PersonLienDocNumber: text.nullish(),
					ReferenceDocKey: text.nullish(),
					isParentType: text.nullish(),
					Status: text.nullish(),
					DocImageText: text.nullish(),
					DocImageProductID: text.nullish(),
					DocImageUrl: text.nullish(),
					CountyST: text.nullish(),
					hasDocumentImage: text.nullish(),
					PersonLienAmount: text.nullish(),
					PersonLienRate: text.nullish(),
					PersonLienGrantor: text.nullish(),
					PersonLienGrantorType: text.nullish(),
					PersonLienGrantee: text.nullish(),
					PersonLienGranteeType: text.nullish(),
					PersonLienContractDate: text.nullish(),
					PersonLienFilingDate: text.nullish(),
					PersonLienCourtCaseNumber: text.nullish(),
					PersonLienNumber: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'persons.listProbates': z.looseObject({
		results: z
			.array(
				z.looseObject({
					ProbateCountyST: text.nullish(),
					ProbateCourt: text.nullish(),
					ProbateFilingDate: text.nullish(),
					ProbateCaseNumber: text.nullish(),
					ProbateDecedent: text.nullish(),
					ProbatePlaintiffAttorney: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'properties.get': z.looseObject({
		results: z
			.array(
				z.looseObject({
					PropertyKey: count.nullish(),
					Longitude: count.nullish(),
					Latitude: count.nullish(),
					State: text.nullish(),
					FIPS: text.nullish(),
					County: text.nullish(),
					City: text.nullish(),
					ZipFive: text.nullish(),
					CarrierRoute: text.nullish(),
					SiteCongressionalDistrict: text.nullish(),
					SchoolDistrict: text.nullish(),
					FullAddress: text.nullish(),
					Address: text.nullish(),
					isStreetNumberOdd: text.nullish(),
					SiteStreetName: text.nullish(),
					RadarID: text.nullish(),
					APN: text.nullish(),
					Subdivision: text.nullish(),
					Zoning: text.nullish(),
					TaxRateArea: text.nullish(),
					TaxSearchURL: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					AssessorURL: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					RecorderSearchURL: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					Range: text.nullish(),
					Township: text.nullish(),
					Section: text.nullish(),
					LegalBookPage: text.nullish(),
					LegalBlock: text.nullish(),
					LegalLots: text.nullish(),
					LegalTractNumber: text.nullish(),
					FullLegal: text.nullish(),
					Taxpayer: text.nullish(),
					DirectionsURL: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					CensusTract: text.nullish(),
					CensusBlock: text.nullish(),
					PType: text.nullish(),
					AdvancedPropertyType: text.nullish(),
					PropertyType: z
						.array(
							z.looseObject({
								name: text.nullish(),
								value: z.array(open).nullish(),
							}),
						)
						.nullish(),
					Beds: count.nullish(),
					Baths: text.nullish(),
					SqFt: count.nullish(),
					LotSize: count.nullish(),
					LotSizeAcres: count.nullish(),
					YearBuilt: text.nullish(),
					Units: count.nullish(),
					Rooms: count.nullish(),
					Stories: count.nullish(),
					GarageSize: text.nullish(),
					HVAC: flag.nullish(),
					AirCond: flag.nullish(),
					Heating: flag.nullish(),
					Pool: flag.nullish(),
					Fireplace: flag.nullish(),
					BasementType: text.nullish(),
					BasementFinishType: text.nullish(),
					BasementSqFt: count.nullish(),
					ImprovementCondition: text.nullish(),
					BuildingQuality: text.nullish(),
					ConstructionType: text.nullish(),
					FoundationType: text.nullish(),
					FrameType: text.nullish(),
					ExteriorWallType: text.nullish(),
					FloorType: text.nullish(),
					RoofType: text.nullish(),
					UtilitiesType: text.nullish(),
					ViewType: text.nullish(),
					LocationInfluence: text.nullish(),
					GarageSqFt: count.nullish(),
					LotFrontFootage: count.nullish(),
					LotDepthFootage: count.nullish(),
					isSameMailingOrExempt: flag.nullish(),
					isNotSameMailingOrExempt: flag.nullish(),
					isHighEquity: flag.nullish(),
					isUnderwater: flag.nullish(),
					isFreeAndClear: flag.nullish(),
					isRecentFlip: flag.nullish(),
					isRecentSale: flag.nullish(),
					isCashBuyer: flag.nullish(),
					isDeceasedProperty: flag.nullish(),
					isSiteVacant: flag.nullish(),
					OwnershipType: text.nullish(),
					Owner: text.nullish(),
					Owner2: text.nullish(),
					OwnerFirstName: text.nullish(),
					OwnerLastName: text.nullish(),
					OwnerSpouseFirstName: text.nullish(),
					OwnerAddress: text.nullish(),
					OwnerCity: text.nullish(),
					OwnerZipFive: text.nullish(),
					OwnerState: text.nullish(),
					OwnerCityStateZip: text.nullish(),
					isMailVacant: flag.nullish(),
					MailCongressionalDistrict: text.nullish(),
					isSameMailing: flag.nullish(),
					isSameCounty: flag.nullish(),
					isSameState: flag.nullish(),
					AVM: text.nullish(),
					ValuePerSF: text.nullish(),
					AssessedValue: text.nullish(),
					AssessedValueDividedByAVM: count.nullish(),
					EstimatedRent: text.nullish(),
					EstimatedTaxRate: text.nullish(),
					OwnerExemption: flag.nullish(),
					LandValue: text.nullish(),
					ImpValue: text.nullish(),
					AssessedYear: text.nullish(),
					AnnualTaxes: text.nullish(),
					EquityPercent: text.nullish(),
					EquityBand: text.nullish(),
					CLTV: text.nullish(),
					TotalLoanBalance: text.nullish(),
					CapRate: text.nullish(),
					EstCashReturn: text.nullish(),
					AvailableEquity: text.nullish(),
					NumberLoans: count.nullish(),
					FirstPurpose: text.nullish(),
					FirstLoanType: text.nullish(),
					FirstDate: open.nullish(),
					FirstConcurrent: flag.nullish(),
					FirstAmount: text.nullish(),
					FirstCashOut: text.nullish(),
					FirstAmountLTV: text.nullish(),
					FirstTermInYears: text.nullish(),
					FirstLenderOriginal: text.nullish(),
					FirstLenderCurrent: text.nullish(),
					FirstRateType: text.nullish(),
					FirstRate: count.nullish(),
					SecondPurpose: text.nullish(),
					SecondLoanType: text.nullish(),
					SecondDate: open.nullish(),
					SecondConcurrent: flag.nullish(),
					SecondAmount: text.nullish(),
					SecondCashOut: text.nullish(),
					SecondAmountLTV: text.nullish(),
					SecondTermInYears: text.nullish(),
					SecondLenderOriginal: text.nullish(),
					SecondLenderCurrent: text.nullish(),
					SecondRateType: text.nullish(),
					SecondRate: count.nullish(),
					ForeclosureSelector: text.nullish(),
					NoticeKey: count.nullish(),
					inForeclosure: flag.nullish(),
					inTaxDelinquency: flag.nullish(),
					DelinquentAmount: text.nullish(),
					YearsDelinquent: text.nullish(),
					DelinquentYear: text.nullish(),
					NumberDelinquentInstallments: count.nullish(),
					TaxYear: text.nullish(),
					TaxYearBegin: text.nullish(),
					TaxYearEnd: text.nullish(),
					FirstPaymentInstallment: text.nullish(),
					FirstInstallmentAmount: text.nullish(),
					FirstInstallmentPaid: text.nullish(),
					SecondPaymentInstallment: text.nullish(),
					SecondInstallmentAmount: text.nullish(),
					SecondInstallmentPaid: text.nullish(),
					ThirdPaymentInstallment: text.nullish(),
					ThirdInstallmentAmount: text.nullish(),
					ThirdInstallmentPaid: text.nullish(),
					FourthPaymentInstallment: text.nullish(),
					FourthInstallmentAmount: text.nullish(),
					FourthInstallmentPaid: text.nullish(),
					LastTransferRecDate: open.nullish(),
					LastTransferType: text.nullish(),
					LastTransferValue: text.nullish(),
					LastTransferDownPayment: text.nullish(),
					LastTransferDownPaymentPercent: text.nullish(),
					LastTransferSeller: text.nullish(),
					PriorTransferChangeInPrice: text.nullish(),
					PriorTransferChangeInPricePercent: text.nullish(),
					PriorTransferMonthsSince: count.nullish(),
					ListingPrice: text.nullish(),
					ListingPricePerSqFt: text.nullish(),
					ListingDate: open.nullish(),
					DaysOnMarket: count.nullish(),
					InterestLevel: count.nullish(),
					StatusLevel: count.nullish(),
					isListedForSale: flag.nullish(),
					isListedForSaleByOwner: flag.nullish(),
					Persons: open.nullish(),
					PropertyHasOpenPersonLiens: flag.nullish(),
					PropertyHasOpenLiens: flag.nullish(),
					hasRecentEviction: flag.nullish(),
					inProbateProperty: flag.nullish(),
					inDivorce: flag.nullish(),
					inBankruptcyProperty: flag.nullish(),
					MyValue: text.nullish(),
					MyValuePerSqFt: text.nullish(),
					MyValueDate: text.nullish(),
					AVMPerSqFt: text.nullish(),
					AVMAsOf: text.nullish(),
					AVMReliability: count.nullish(),
					RentBreakEven: text.nullish(),
					RentBreakEvenPerSqFt: text.nullish(),
					RentBreakEvenDate: text.nullish(),
					MyRent: text.nullish(),
					MyRentPerSqFt: text.nullish(),
					MyRentDate: text.nullish(),
					HUDRent: text.nullish(),
					HUDRentPerSqFt: text.nullish(),
					HUDRentDate: text.nullish(),
					ValueBreakEven: text.nullish(),
					ValueBreakEvenPerSqFt: text.nullish(),
					ValueBreakEvenDate: text.nullish(),
					Comparables: text.nullish(),
					PhotoURL1: text.nullish(),
					PrimaryName: text.nullish(),
					PrimaryFirstName: text.nullish(),
					PrimaryLastName: text.nullish(),
					PrimaryPhone1Status: text.nullish(),
					PrimaryMobilePhone1Status: text.nullish(),
					SecondaryPhone1Status: text.nullish(),
					SecondaryMobilePhone1Status: text.nullish(),
					PrimaryPhone1Hashed: text.nullish(),
					PrimaryEmail1Hashed: text.nullish(),
					PrimaryEmail1Status: text.nullish(),
					SecondaryEmail1Status: text.nullish(),
					SecondaryName: text.nullish(),
					SecondaryFirstName: text.nullish(),
					SecondaryLastName: text.nullish(),
					SecondaryPhone1Hashed: text.nullish(),
					SecondaryEmail1Hashed: text.nullish(),
					PhoneAvailability: text.nullish(),
					EmailAvailability: text.nullish(),
					PropertyURL: text.nullish(),
					FloodZone: text.nullish(),
					FloodZoneRisk: text.nullish(),
					FloodMapDate: text.nullish(),
					FloodMapNumber: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					DistressScore: count.nullish(),
					DistressBand: text.nullish(),
					LikelyListingScore: count.nullish(),
					LikelyPurchaseScore: count.nullish(),
					LikelyRefinanceScore: count.nullish(),
					LikelyHelocScore: count.nullish(),
					isExpiredListing: flag.nullish(),
					ForeclosureStage: text.nullish(),
					SaleTime: text.nullish(),
					SalePlace: text.nullish(),
					SaleAmount: text.nullish(),
					OpeningBid: text.nullish(),
					WinningBid: text.nullish(),
					DOTPosition: text.nullish(),
					SaleDate: open.nullish(),
					PostReason: text.nullish(),
					TrusteeSaleNum: text.nullish(),
					PreviousSaleDate: open.nullish(),
					OriginalSaleDate: open.nullish(),
					Trustee: text.nullish(),
					TrusteePhone: text.nullish(),
					ForeclosingLender: text.nullish(),
					DOTAmount: text.nullish(),
					DOTRecDate: open.nullish(),
					DOTDocNum: text.nullish(),
					ForeclosureRecDate: open.nullish(),
					ForeclosureDocType: text.nullish(),
					ForeclosureDocNumber: text.nullish(),
					ForeclosureBookNumber: text.nullish(),
					ForeclosurePageNumber: text.nullish(),
					Attorney: text.nullish(),
					AttorneyPhone: text.nullish(),
					CaseNumber: text.nullish(),
					LisPendensType: text.nullish(),
					OpeningBidDividedByAVM: count.nullish(),
					DefaultAmount: text.nullish(),
					DefaultAsOf: open.nullish(),
					TrusteeAddress: text.nullish(),
					TrusteeCityStZip: text.nullish(),
					LenderAddress: text.nullish(),
					LenderCityStZip: text.nullish(),
					isPreforeclosure: flag.nullish(),
					isAuction: flag.nullish(),
					isBankOwned: flag.nullish(),
					SaleDateRelative: open.nullish(),
					Transactions: text.nullish(),
					CountyRecorderLink: text.nullish(),
					DisclaimerDetails: text.nullish(),
					CompsSales: text.nullish(),
					CompsListingsForSale: text.nullish(),
					_links: text.nullish(),
					EvictionFilings: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
		totalResultCount: count.nullish(),
		maxDistanceMiles: count.nullish(),
	}),
	'lists.get': z.looseObject({
		results: z.array(
			z.looseObject({
				Criteria: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: z
								.union([
									z.array(open),
									text,
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
										radius: open.nullish(),
										radius_units: open.nullish(),
									}),
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
									}),
								])
								.nullish(),
							menuLabels: z.array(text).nullish(),
							chipLabel: text.nullish(),
						}),
					)
					.nullish(),
				ListID: text.nullish(),
				ListName: text.nullish(),
				ListType: text.nullish(),
				TotalCount: text.nullish(),
				LastViewedRaw: text.nullish(),
				LastViewed: text.nullish(),
				isMonitored: flag.nullish(),
				NewSinceLastViewedCount: text.nullish(),
				MonitoringStartedOn: text.nullish(),
				ImportSource: text.nullish(),
				ImportMatchThreshold: count.nullish(),
				ImportType: text.nullish(),
				ImportContactOptions: z
					.looseObject({
						add_as_primary_contact: flag.nullish(),
						set_as_primary_contact: flag.nullish(),
					})
					.nullish(),
				TotalImportItems: text.nullish(),
				TotalProcessedImportItems: text.nullish(),
				MonitoringLockedUntil: text.nullish(),
				isMonitoringLocked: flag.nullish(),
			}),
		),
	}),
	'lists.update': z.looseObject({ updateCount: count }),
	'lists.setMonitoring': z.looseObject({ updateCount: count }),
	'lists.setImportOptions': z.looseObject({ updateCount: count }),
	'lists.delete': z.looseObject({ deleteCount: count }),
	'properties.findIds': z.looseObject({
		results: z.array(
			z.looseObject({
				PropertyKey: count.nullish(),
				Longitude: count.nullish(),
				Latitude: count.nullish(),
				State: text.nullish(),
				FIPS: text.nullish(),
				County: text.nullish(),
				City: text.nullish(),
				ZipFive: text.nullish(),
				CarrierRoute: text.nullish(),
				SiteCongressionalDistrict: text.nullish(),
				SchoolDistrict: text.nullish(),
				FullAddress: text.nullish(),
				Address: text.nullish(),
				isStreetNumberOdd: text.nullish(),
				SiteStreetName: text.nullish(),
				RadarID: text.nullish(),
				APN: text.nullish(),
				Subdivision: text.nullish(),
				Zoning: text.nullish(),
				TaxRateArea: text.nullish(),
				TaxSearchURL: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				AssessorURL: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				RecorderSearchURL: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				Range: text.nullish(),
				Township: text.nullish(),
				Section: text.nullish(),
				LegalBookPage: text.nullish(),
				LegalBlock: text.nullish(),
				LegalLots: text.nullish(),
				LegalTractNumber: text.nullish(),
				FullLegal: text.nullish(),
				Taxpayer: text.nullish(),
				DirectionsURL: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				CensusTract: text.nullish(),
				CensusBlock: text.nullish(),
				PType: text.nullish(),
				AdvancedPropertyType: text.nullish(),
				PropertyType: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: z.array(open).nullish(),
						}),
					)
					.nullish(),
				Beds: count.nullish(),
				Baths: text.nullish(),
				SqFt: count.nullish(),
				LotSize: count.nullish(),
				LotSizeAcres: count.nullish(),
				YearBuilt: text.nullish(),
				Units: count.nullish(),
				Rooms: count.nullish(),
				Stories: count.nullish(),
				GarageSize: text.nullish(),
				HVAC: flag.nullish(),
				AirCond: flag.nullish(),
				Heating: flag.nullish(),
				Pool: flag.nullish(),
				Fireplace: flag.nullish(),
				BasementType: text.nullish(),
				BasementFinishType: text.nullish(),
				BasementSqFt: count.nullish(),
				ImprovementCondition: text.nullish(),
				BuildingQuality: text.nullish(),
				ConstructionType: text.nullish(),
				FoundationType: text.nullish(),
				FrameType: text.nullish(),
				ExteriorWallType: text.nullish(),
				FloorType: text.nullish(),
				RoofType: text.nullish(),
				UtilitiesType: text.nullish(),
				ViewType: text.nullish(),
				LocationInfluence: text.nullish(),
				GarageSqFt: count.nullish(),
				LotFrontFootage: count.nullish(),
				LotDepthFootage: count.nullish(),
				isSameMailingOrExempt: flag.nullish(),
				isNotSameMailingOrExempt: flag.nullish(),
				isHighEquity: flag.nullish(),
				isUnderwater: flag.nullish(),
				isFreeAndClear: flag.nullish(),
				isRecentFlip: flag.nullish(),
				isRecentSale: flag.nullish(),
				isCashBuyer: flag.nullish(),
				isDeceasedProperty: flag.nullish(),
				isSiteVacant: flag.nullish(),
				OwnershipType: text.nullish(),
				Owner: text.nullish(),
				Owner2: text.nullish(),
				OwnerFirstName: text.nullish(),
				OwnerLastName: text.nullish(),
				OwnerSpouseFirstName: text.nullish(),
				OwnerAddress: text.nullish(),
				OwnerCity: text.nullish(),
				OwnerZipFive: text.nullish(),
				OwnerState: text.nullish(),
				OwnerCityStateZip: text.nullish(),
				isMailVacant: flag.nullish(),
				MailCongressionalDistrict: text.nullish(),
				isSameMailing: flag.nullish(),
				isSameCounty: flag.nullish(),
				isSameState: flag.nullish(),
				AVM: text.nullish(),
				ValuePerSF: text.nullish(),
				AssessedValue: text.nullish(),
				AssessedValueDividedByAVM: count.nullish(),
				EstimatedRent: text.nullish(),
				EstimatedTaxRate: text.nullish(),
				OwnerExemption: flag.nullish(),
				LandValue: text.nullish(),
				ImpValue: text.nullish(),
				AssessedYear: text.nullish(),
				AnnualTaxes: text.nullish(),
				EquityPercent: text.nullish(),
				EquityBand: text.nullish(),
				CLTV: text.nullish(),
				TotalLoanBalance: text.nullish(),
				CapRate: text.nullish(),
				EstCashReturn: text.nullish(),
				AvailableEquity: text.nullish(),
				NumberLoans: count.nullish(),
				FirstPurpose: text.nullish(),
				FirstLoanType: text.nullish(),
				FirstDate: open.nullish(),
				FirstConcurrent: flag.nullish(),
				FirstAmount: text.nullish(),
				FirstCashOut: text.nullish(),
				FirstAmountLTV: text.nullish(),
				FirstTermInYears: text.nullish(),
				FirstLenderOriginal: text.nullish(),
				FirstLenderCurrent: text.nullish(),
				FirstRateType: text.nullish(),
				FirstRate: count.nullish(),
				SecondPurpose: text.nullish(),
				SecondLoanType: text.nullish(),
				SecondDate: open.nullish(),
				SecondConcurrent: flag.nullish(),
				SecondAmount: text.nullish(),
				SecondCashOut: text.nullish(),
				SecondAmountLTV: text.nullish(),
				SecondTermInYears: text.nullish(),
				SecondLenderOriginal: text.nullish(),
				SecondLenderCurrent: text.nullish(),
				SecondRateType: text.nullish(),
				SecondRate: count.nullish(),
				ForeclosureSelector: text.nullish(),
				NoticeKey: count.nullish(),
				inForeclosure: flag.nullish(),
				inTaxDelinquency: flag.nullish(),
				DelinquentAmount: text.nullish(),
				YearsDelinquent: text.nullish(),
				DelinquentYear: text.nullish(),
				NumberDelinquentInstallments: count.nullish(),
				TaxYear: text.nullish(),
				TaxYearBegin: text.nullish(),
				TaxYearEnd: text.nullish(),
				FirstPaymentInstallment: text.nullish(),
				FirstInstallmentAmount: text.nullish(),
				FirstInstallmentPaid: text.nullish(),
				SecondPaymentInstallment: text.nullish(),
				SecondInstallmentAmount: text.nullish(),
				SecondInstallmentPaid: text.nullish(),
				ThirdPaymentInstallment: text.nullish(),
				ThirdInstallmentAmount: text.nullish(),
				ThirdInstallmentPaid: text.nullish(),
				FourthPaymentInstallment: text.nullish(),
				FourthInstallmentAmount: text.nullish(),
				FourthInstallmentPaid: text.nullish(),
				LastTransferRecDate: open.nullish(),
				LastTransferType: text.nullish(),
				LastTransferValue: text.nullish(),
				LastTransferDownPayment: text.nullish(),
				LastTransferDownPaymentPercent: text.nullish(),
				LastTransferSeller: text.nullish(),
				PriorTransferChangeInPrice: text.nullish(),
				PriorTransferChangeInPricePercent: text.nullish(),
				PriorTransferMonthsSince: count.nullish(),
				ListingPrice: text.nullish(),
				ListingPricePerSqFt: text.nullish(),
				ListingDate: open.nullish(),
				DaysOnMarket: count.nullish(),
				InterestLevel: count.nullish(),
				StatusLevel: count.nullish(),
				isListedForSale: flag.nullish(),
				isListedForSaleByOwner: flag.nullish(),
				Persons: open.nullish(),
				PropertyHasOpenPersonLiens: flag.nullish(),
				PropertyHasOpenLiens: flag.nullish(),
				hasRecentEviction: flag.nullish(),
				inProbateProperty: flag.nullish(),
				inDivorce: flag.nullish(),
				inBankruptcyProperty: flag.nullish(),
				MyValue: text.nullish(),
				MyValuePerSqFt: text.nullish(),
				MyValueDate: text.nullish(),
				AVMPerSqFt: text.nullish(),
				AVMAsOf: text.nullish(),
				AVMReliability: count.nullish(),
				RentBreakEven: text.nullish(),
				RentBreakEvenPerSqFt: text.nullish(),
				RentBreakEvenDate: text.nullish(),
				MyRent: text.nullish(),
				MyRentPerSqFt: text.nullish(),
				MyRentDate: text.nullish(),
				HUDRent: text.nullish(),
				HUDRentPerSqFt: text.nullish(),
				HUDRentDate: text.nullish(),
				ValueBreakEven: text.nullish(),
				ValueBreakEvenPerSqFt: text.nullish(),
				ValueBreakEvenDate: text.nullish(),
				Comparables: text.nullish(),
				PhotoURL1: text.nullish(),
				PrimaryName: text.nullish(),
				PrimaryFirstName: text.nullish(),
				PrimaryLastName: text.nullish(),
				PrimaryPhone1Status: text.nullish(),
				PrimaryMobilePhone1Status: text.nullish(),
				SecondaryPhone1Status: text.nullish(),
				SecondaryMobilePhone1Status: text.nullish(),
				PrimaryPhone1Hashed: text.nullish(),
				PrimaryEmail1Hashed: text.nullish(),
				PrimaryEmail1Status: text.nullish(),
				SecondaryEmail1Status: text.nullish(),
				SecondaryName: text.nullish(),
				SecondaryFirstName: text.nullish(),
				SecondaryLastName: text.nullish(),
				SecondaryPhone1Hashed: text.nullish(),
				SecondaryEmail1Hashed: text.nullish(),
				PhoneAvailability: text.nullish(),
				EmailAvailability: text.nullish(),
				PropertyURL: text.nullish(),
				FloodZone: text.nullish(),
				FloodZoneRisk: text.nullish(),
				FloodMapDate: text.nullish(),
				FloodMapNumber: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				DistressScore: count.nullish(),
				DistressBand: text.nullish(),
				LikelyListingScore: count.nullish(),
				LikelyPurchaseScore: count.nullish(),
				LikelyRefinanceScore: count.nullish(),
				LikelyHelocScore: count.nullish(),
				isExpiredListing: flag.nullish(),
				ForeclosureStage: text.nullish(),
				SaleTime: text.nullish(),
				SalePlace: text.nullish(),
				SaleAmount: text.nullish(),
				OpeningBid: text.nullish(),
				WinningBid: text.nullish(),
				DOTPosition: text.nullish(),
				SaleDate: open.nullish(),
				PostReason: text.nullish(),
				TrusteeSaleNum: text.nullish(),
				PreviousSaleDate: open.nullish(),
				OriginalSaleDate: open.nullish(),
				Trustee: text.nullish(),
				TrusteePhone: text.nullish(),
				ForeclosingLender: text.nullish(),
				DOTAmount: text.nullish(),
				DOTRecDate: open.nullish(),
				DOTDocNum: text.nullish(),
				ForeclosureRecDate: open.nullish(),
				ForeclosureDocType: text.nullish(),
				ForeclosureDocNumber: text.nullish(),
				ForeclosureBookNumber: text.nullish(),
				ForeclosurePageNumber: text.nullish(),
				Attorney: text.nullish(),
				AttorneyPhone: text.nullish(),
				CaseNumber: text.nullish(),
				LisPendensType: text.nullish(),
				OpeningBidDividedByAVM: count.nullish(),
				DefaultAmount: text.nullish(),
				DefaultAsOf: open.nullish(),
				TrusteeAddress: text.nullish(),
				TrusteeCityStZip: text.nullish(),
				LenderAddress: text.nullish(),
				LenderCityStZip: text.nullish(),
				isPreforeclosure: flag.nullish(),
				isAuction: flag.nullish(),
				isBankOwned: flag.nullish(),
				SaleDateRelative: open.nullish(),
				Transactions: text.nullish(),
				CountyRecorderLink: text.nullish(),
				DisclaimerDetails: text.nullish(),
				CompsSales: text.nullish(),
				CompsListingsForSale: text.nullish(),
				_links: text.nullish(),
				EvictionFilings: text.nullish(),
			}),
		),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
		totalResultCount: count.nullish(),
		maxDistanceMiles: count.nullish(),
		nextPageToken: text.nullish(),
		facets: z
			.record(
				z.string(),
				z.union([
					count,
					z.looseObject({ function: text.nullish(), linktext: text.nullish() }),
				]),
			)
			.nullish(),
	}),
	'properties.previewSearch': z.looseObject({
		results: z
			.array(
				z.looseObject({
					PropertyKey: count.nullish(),
					Longitude: count.nullish(),
					Latitude: count.nullish(),
					State: text.nullish(),
					FIPS: text.nullish(),
					County: text.nullish(),
					City: text.nullish(),
					ZipFive: text.nullish(),
					CarrierRoute: text.nullish(),
					SiteCongressionalDistrict: text.nullish(),
					SchoolDistrict: text.nullish(),
					FullAddress: text.nullish(),
					Address: text.nullish(),
					isStreetNumberOdd: text.nullish(),
					SiteStreetName: text.nullish(),
					RadarID: text.nullish(),
					APN: text.nullish(),
					Subdivision: text.nullish(),
					Zoning: text.nullish(),
					TaxRateArea: text.nullish(),
					TaxSearchURL: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					AssessorURL: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					RecorderSearchURL: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					Range: text.nullish(),
					Township: text.nullish(),
					Section: text.nullish(),
					LegalBookPage: text.nullish(),
					LegalBlock: text.nullish(),
					LegalLots: text.nullish(),
					LegalTractNumber: text.nullish(),
					FullLegal: text.nullish(),
					Taxpayer: text.nullish(),
					DirectionsURL: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					CensusTract: text.nullish(),
					CensusBlock: text.nullish(),
					PType: text.nullish(),
					AdvancedPropertyType: text.nullish(),
					PropertyType: z
						.array(
							z.looseObject({
								name: text.nullish(),
								value: z.array(open).nullish(),
							}),
						)
						.nullish(),
					Beds: count.nullish(),
					Baths: text.nullish(),
					SqFt: count.nullish(),
					LotSize: count.nullish(),
					LotSizeAcres: count.nullish(),
					YearBuilt: text.nullish(),
					Units: count.nullish(),
					Rooms: count.nullish(),
					Stories: count.nullish(),
					GarageSize: text.nullish(),
					HVAC: flag.nullish(),
					AirCond: flag.nullish(),
					Heating: flag.nullish(),
					Pool: flag.nullish(),
					Fireplace: flag.nullish(),
					BasementType: text.nullish(),
					BasementFinishType: text.nullish(),
					BasementSqFt: count.nullish(),
					ImprovementCondition: text.nullish(),
					BuildingQuality: text.nullish(),
					ConstructionType: text.nullish(),
					FoundationType: text.nullish(),
					FrameType: text.nullish(),
					ExteriorWallType: text.nullish(),
					FloorType: text.nullish(),
					RoofType: text.nullish(),
					UtilitiesType: text.nullish(),
					ViewType: text.nullish(),
					LocationInfluence: text.nullish(),
					GarageSqFt: count.nullish(),
					LotFrontFootage: count.nullish(),
					LotDepthFootage: count.nullish(),
					isSameMailingOrExempt: flag.nullish(),
					isNotSameMailingOrExempt: flag.nullish(),
					isHighEquity: flag.nullish(),
					isUnderwater: flag.nullish(),
					isFreeAndClear: flag.nullish(),
					isRecentFlip: flag.nullish(),
					isRecentSale: flag.nullish(),
					isCashBuyer: flag.nullish(),
					isDeceasedProperty: flag.nullish(),
					isSiteVacant: flag.nullish(),
					OwnershipType: text.nullish(),
					Owner: text.nullish(),
					Owner2: text.nullish(),
					OwnerFirstName: text.nullish(),
					OwnerLastName: text.nullish(),
					OwnerSpouseFirstName: text.nullish(),
					OwnerAddress: text.nullish(),
					OwnerCity: text.nullish(),
					OwnerZipFive: text.nullish(),
					OwnerState: text.nullish(),
					OwnerCityStateZip: text.nullish(),
					isMailVacant: flag.nullish(),
					MailCongressionalDistrict: text.nullish(),
					isSameMailing: flag.nullish(),
					isSameCounty: flag.nullish(),
					isSameState: flag.nullish(),
					AVM: text.nullish(),
					ValuePerSF: text.nullish(),
					AssessedValue: text.nullish(),
					AssessedValueDividedByAVM: count.nullish(),
					EstimatedRent: text.nullish(),
					EstimatedTaxRate: text.nullish(),
					OwnerExemption: flag.nullish(),
					LandValue: text.nullish(),
					ImpValue: text.nullish(),
					AssessedYear: text.nullish(),
					AnnualTaxes: text.nullish(),
					EquityPercent: text.nullish(),
					EquityBand: text.nullish(),
					CLTV: text.nullish(),
					TotalLoanBalance: text.nullish(),
					CapRate: text.nullish(),
					EstCashReturn: text.nullish(),
					AvailableEquity: text.nullish(),
					NumberLoans: count.nullish(),
					FirstPurpose: text.nullish(),
					FirstLoanType: text.nullish(),
					FirstDate: open.nullish(),
					FirstConcurrent: flag.nullish(),
					FirstAmount: text.nullish(),
					FirstCashOut: text.nullish(),
					FirstAmountLTV: text.nullish(),
					FirstTermInYears: text.nullish(),
					FirstLenderOriginal: text.nullish(),
					FirstLenderCurrent: text.nullish(),
					FirstRateType: text.nullish(),
					FirstRate: count.nullish(),
					SecondPurpose: text.nullish(),
					SecondLoanType: text.nullish(),
					SecondDate: open.nullish(),
					SecondConcurrent: flag.nullish(),
					SecondAmount: text.nullish(),
					SecondCashOut: text.nullish(),
					SecondAmountLTV: text.nullish(),
					SecondTermInYears: text.nullish(),
					SecondLenderOriginal: text.nullish(),
					SecondLenderCurrent: text.nullish(),
					SecondRateType: text.nullish(),
					SecondRate: count.nullish(),
					ForeclosureSelector: text.nullish(),
					NoticeKey: count.nullish(),
					inForeclosure: flag.nullish(),
					inTaxDelinquency: flag.nullish(),
					DelinquentAmount: text.nullish(),
					YearsDelinquent: text.nullish(),
					DelinquentYear: text.nullish(),
					NumberDelinquentInstallments: count.nullish(),
					TaxYear: text.nullish(),
					TaxYearBegin: text.nullish(),
					TaxYearEnd: text.nullish(),
					FirstPaymentInstallment: text.nullish(),
					FirstInstallmentAmount: text.nullish(),
					FirstInstallmentPaid: text.nullish(),
					SecondPaymentInstallment: text.nullish(),
					SecondInstallmentAmount: text.nullish(),
					SecondInstallmentPaid: text.nullish(),
					ThirdPaymentInstallment: text.nullish(),
					ThirdInstallmentAmount: text.nullish(),
					ThirdInstallmentPaid: text.nullish(),
					FourthPaymentInstallment: text.nullish(),
					FourthInstallmentAmount: text.nullish(),
					FourthInstallmentPaid: text.nullish(),
					LastTransferRecDate: open.nullish(),
					LastTransferType: text.nullish(),
					LastTransferValue: text.nullish(),
					LastTransferDownPayment: text.nullish(),
					LastTransferDownPaymentPercent: text.nullish(),
					LastTransferSeller: text.nullish(),
					PriorTransferChangeInPrice: text.nullish(),
					PriorTransferChangeInPricePercent: text.nullish(),
					PriorTransferMonthsSince: count.nullish(),
					ListingPrice: text.nullish(),
					ListingPricePerSqFt: text.nullish(),
					ListingDate: open.nullish(),
					DaysOnMarket: count.nullish(),
					InterestLevel: count.nullish(),
					StatusLevel: count.nullish(),
					isListedForSale: flag.nullish(),
					isListedForSaleByOwner: flag.nullish(),
					Persons: open.nullish(),
					PropertyHasOpenPersonLiens: flag.nullish(),
					PropertyHasOpenLiens: flag.nullish(),
					hasRecentEviction: flag.nullish(),
					inProbateProperty: flag.nullish(),
					inDivorce: flag.nullish(),
					inBankruptcyProperty: flag.nullish(),
					MyValue: text.nullish(),
					MyValuePerSqFt: text.nullish(),
					MyValueDate: text.nullish(),
					AVMPerSqFt: text.nullish(),
					AVMAsOf: text.nullish(),
					AVMReliability: count.nullish(),
					RentBreakEven: text.nullish(),
					RentBreakEvenPerSqFt: text.nullish(),
					RentBreakEvenDate: text.nullish(),
					MyRent: text.nullish(),
					MyRentPerSqFt: text.nullish(),
					MyRentDate: text.nullish(),
					HUDRent: text.nullish(),
					HUDRentPerSqFt: text.nullish(),
					HUDRentDate: text.nullish(),
					ValueBreakEven: text.nullish(),
					ValueBreakEvenPerSqFt: text.nullish(),
					ValueBreakEvenDate: text.nullish(),
					Comparables: text.nullish(),
					PhotoURL1: text.nullish(),
					PrimaryName: text.nullish(),
					PrimaryFirstName: text.nullish(),
					PrimaryLastName: text.nullish(),
					PrimaryPhone1Status: text.nullish(),
					PrimaryMobilePhone1Status: text.nullish(),
					SecondaryPhone1Status: text.nullish(),
					SecondaryMobilePhone1Status: text.nullish(),
					PrimaryPhone1Hashed: text.nullish(),
					PrimaryEmail1Hashed: text.nullish(),
					PrimaryEmail1Status: text.nullish(),
					SecondaryEmail1Status: text.nullish(),
					SecondaryName: text.nullish(),
					SecondaryFirstName: text.nullish(),
					SecondaryLastName: text.nullish(),
					SecondaryPhone1Hashed: text.nullish(),
					SecondaryEmail1Hashed: text.nullish(),
					PhoneAvailability: text.nullish(),
					EmailAvailability: text.nullish(),
					PropertyURL: text.nullish(),
					FloodZone: text.nullish(),
					FloodZoneRisk: text.nullish(),
					FloodMapDate: text.nullish(),
					FloodMapNumber: z
						.looseObject({ linktext: text.nullish(), href: text.nullish() })
						.nullish(),
					DistressScore: count.nullish(),
					DistressBand: text.nullish(),
					LikelyListingScore: count.nullish(),
					LikelyPurchaseScore: count.nullish(),
					LikelyRefinanceScore: count.nullish(),
					LikelyHelocScore: count.nullish(),
					isExpiredListing: flag.nullish(),
					ForeclosureStage: text.nullish(),
					SaleTime: text.nullish(),
					SalePlace: text.nullish(),
					SaleAmount: text.nullish(),
					OpeningBid: text.nullish(),
					WinningBid: text.nullish(),
					DOTPosition: text.nullish(),
					SaleDate: open.nullish(),
					PostReason: text.nullish(),
					TrusteeSaleNum: text.nullish(),
					PreviousSaleDate: open.nullish(),
					OriginalSaleDate: open.nullish(),
					Trustee: text.nullish(),
					TrusteePhone: text.nullish(),
					ForeclosingLender: text.nullish(),
					DOTAmount: text.nullish(),
					DOTRecDate: open.nullish(),
					DOTDocNum: text.nullish(),
					ForeclosureRecDate: open.nullish(),
					ForeclosureDocType: text.nullish(),
					ForeclosureDocNumber: text.nullish(),
					ForeclosureBookNumber: text.nullish(),
					ForeclosurePageNumber: text.nullish(),
					Attorney: text.nullish(),
					AttorneyPhone: text.nullish(),
					CaseNumber: text.nullish(),
					LisPendensType: text.nullish(),
					OpeningBidDividedByAVM: count.nullish(),
					DefaultAmount: text.nullish(),
					DefaultAsOf: open.nullish(),
					TrusteeAddress: text.nullish(),
					TrusteeCityStZip: text.nullish(),
					LenderAddress: text.nullish(),
					LenderCityStZip: text.nullish(),
					isPreforeclosure: flag.nullish(),
					isAuction: flag.nullish(),
					isBankOwned: flag.nullish(),
					SaleDateRelative: open.nullish(),
					Transactions: text.nullish(),
					CountyRecorderLink: text.nullish(),
					DisclaimerDetails: text.nullish(),
					CompsSales: text.nullish(),
					CompsListingsForSale: text.nullish(),
					_links: text.nullish(),
					EvictionFilings: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
		totalResultCount: count.nullish(),
		maxDistanceMiles: count.nullish(),
		nextPageToken: text.nullish(),
		facets: z
			.record(
				z.string(),
				z.union([
					count,
					z.looseObject({ function: text.nullish(), linktext: text.nullish() }),
				]),
			)
			.nullish(),
	}),
	'properties.search': z.looseObject({
		results: z.array(
			z.looseObject({
				PropertyKey: count.nullish(),
				Longitude: count.nullish(),
				Latitude: count.nullish(),
				State: text.nullish(),
				FIPS: text.nullish(),
				County: text.nullish(),
				City: text.nullish(),
				ZipFive: text.nullish(),
				CarrierRoute: text.nullish(),
				SiteCongressionalDistrict: text.nullish(),
				SchoolDistrict: text.nullish(),
				FullAddress: text.nullish(),
				Address: text.nullish(),
				isStreetNumberOdd: text.nullish(),
				SiteStreetName: text.nullish(),
				RadarID: text.nullish(),
				APN: text.nullish(),
				Subdivision: text.nullish(),
				Zoning: text.nullish(),
				TaxRateArea: text.nullish(),
				TaxSearchURL: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				AssessorURL: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				RecorderSearchURL: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				Range: text.nullish(),
				Township: text.nullish(),
				Section: text.nullish(),
				LegalBookPage: text.nullish(),
				LegalBlock: text.nullish(),
				LegalLots: text.nullish(),
				LegalTractNumber: text.nullish(),
				FullLegal: text.nullish(),
				Taxpayer: text.nullish(),
				DirectionsURL: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				CensusTract: text.nullish(),
				CensusBlock: text.nullish(),
				PType: text.nullish(),
				AdvancedPropertyType: text.nullish(),
				PropertyType: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: z.array(open).nullish(),
						}),
					)
					.nullish(),
				Beds: count.nullish(),
				Baths: text.nullish(),
				SqFt: count.nullish(),
				LotSize: count.nullish(),
				LotSizeAcres: count.nullish(),
				YearBuilt: text.nullish(),
				Units: count.nullish(),
				Rooms: count.nullish(),
				Stories: count.nullish(),
				GarageSize: text.nullish(),
				HVAC: flag.nullish(),
				AirCond: flag.nullish(),
				Heating: flag.nullish(),
				Pool: flag.nullish(),
				Fireplace: flag.nullish(),
				BasementType: text.nullish(),
				BasementFinishType: text.nullish(),
				BasementSqFt: count.nullish(),
				ImprovementCondition: text.nullish(),
				BuildingQuality: text.nullish(),
				ConstructionType: text.nullish(),
				FoundationType: text.nullish(),
				FrameType: text.nullish(),
				ExteriorWallType: text.nullish(),
				FloorType: text.nullish(),
				RoofType: text.nullish(),
				UtilitiesType: text.nullish(),
				ViewType: text.nullish(),
				LocationInfluence: text.nullish(),
				GarageSqFt: count.nullish(),
				LotFrontFootage: count.nullish(),
				LotDepthFootage: count.nullish(),
				isSameMailingOrExempt: flag.nullish(),
				isNotSameMailingOrExempt: flag.nullish(),
				isHighEquity: flag.nullish(),
				isUnderwater: flag.nullish(),
				isFreeAndClear: flag.nullish(),
				isRecentFlip: flag.nullish(),
				isRecentSale: flag.nullish(),
				isCashBuyer: flag.nullish(),
				isDeceasedProperty: flag.nullish(),
				isSiteVacant: flag.nullish(),
				OwnershipType: text.nullish(),
				Owner: text.nullish(),
				Owner2: text.nullish(),
				OwnerFirstName: text.nullish(),
				OwnerLastName: text.nullish(),
				OwnerSpouseFirstName: text.nullish(),
				OwnerAddress: text.nullish(),
				OwnerCity: text.nullish(),
				OwnerZipFive: text.nullish(),
				OwnerState: text.nullish(),
				OwnerCityStateZip: text.nullish(),
				isMailVacant: flag.nullish(),
				MailCongressionalDistrict: text.nullish(),
				isSameMailing: flag.nullish(),
				isSameCounty: flag.nullish(),
				isSameState: flag.nullish(),
				AVM: text.nullish(),
				ValuePerSF: text.nullish(),
				AssessedValue: text.nullish(),
				AssessedValueDividedByAVM: count.nullish(),
				EstimatedRent: text.nullish(),
				EstimatedTaxRate: text.nullish(),
				OwnerExemption: flag.nullish(),
				LandValue: text.nullish(),
				ImpValue: text.nullish(),
				AssessedYear: text.nullish(),
				AnnualTaxes: text.nullish(),
				EquityPercent: text.nullish(),
				EquityBand: text.nullish(),
				CLTV: text.nullish(),
				TotalLoanBalance: text.nullish(),
				CapRate: text.nullish(),
				EstCashReturn: text.nullish(),
				AvailableEquity: text.nullish(),
				NumberLoans: count.nullish(),
				FirstPurpose: text.nullish(),
				FirstLoanType: text.nullish(),
				FirstDate: open.nullish(),
				FirstConcurrent: flag.nullish(),
				FirstAmount: text.nullish(),
				FirstCashOut: text.nullish(),
				FirstAmountLTV: text.nullish(),
				FirstTermInYears: text.nullish(),
				FirstLenderOriginal: text.nullish(),
				FirstLenderCurrent: text.nullish(),
				FirstRateType: text.nullish(),
				FirstRate: count.nullish(),
				SecondPurpose: text.nullish(),
				SecondLoanType: text.nullish(),
				SecondDate: open.nullish(),
				SecondConcurrent: flag.nullish(),
				SecondAmount: text.nullish(),
				SecondCashOut: text.nullish(),
				SecondAmountLTV: text.nullish(),
				SecondTermInYears: text.nullish(),
				SecondLenderOriginal: text.nullish(),
				SecondLenderCurrent: text.nullish(),
				SecondRateType: text.nullish(),
				SecondRate: count.nullish(),
				ForeclosureSelector: text.nullish(),
				NoticeKey: count.nullish(),
				inForeclosure: flag.nullish(),
				inTaxDelinquency: flag.nullish(),
				DelinquentAmount: text.nullish(),
				YearsDelinquent: text.nullish(),
				DelinquentYear: text.nullish(),
				NumberDelinquentInstallments: count.nullish(),
				TaxYear: text.nullish(),
				TaxYearBegin: text.nullish(),
				TaxYearEnd: text.nullish(),
				FirstPaymentInstallment: text.nullish(),
				FirstInstallmentAmount: text.nullish(),
				FirstInstallmentPaid: text.nullish(),
				SecondPaymentInstallment: text.nullish(),
				SecondInstallmentAmount: text.nullish(),
				SecondInstallmentPaid: text.nullish(),
				ThirdPaymentInstallment: text.nullish(),
				ThirdInstallmentAmount: text.nullish(),
				ThirdInstallmentPaid: text.nullish(),
				FourthPaymentInstallment: text.nullish(),
				FourthInstallmentAmount: text.nullish(),
				FourthInstallmentPaid: text.nullish(),
				LastTransferRecDate: open.nullish(),
				LastTransferType: text.nullish(),
				LastTransferValue: text.nullish(),
				LastTransferDownPayment: text.nullish(),
				LastTransferDownPaymentPercent: text.nullish(),
				LastTransferSeller: text.nullish(),
				PriorTransferChangeInPrice: text.nullish(),
				PriorTransferChangeInPricePercent: text.nullish(),
				PriorTransferMonthsSince: count.nullish(),
				ListingPrice: text.nullish(),
				ListingPricePerSqFt: text.nullish(),
				ListingDate: open.nullish(),
				DaysOnMarket: count.nullish(),
				InterestLevel: count.nullish(),
				StatusLevel: count.nullish(),
				isListedForSale: flag.nullish(),
				isListedForSaleByOwner: flag.nullish(),
				Persons: open.nullish(),
				PropertyHasOpenPersonLiens: flag.nullish(),
				PropertyHasOpenLiens: flag.nullish(),
				hasRecentEviction: flag.nullish(),
				inProbateProperty: flag.nullish(),
				inDivorce: flag.nullish(),
				inBankruptcyProperty: flag.nullish(),
				MyValue: text.nullish(),
				MyValuePerSqFt: text.nullish(),
				MyValueDate: text.nullish(),
				AVMPerSqFt: text.nullish(),
				AVMAsOf: text.nullish(),
				AVMReliability: count.nullish(),
				RentBreakEven: text.nullish(),
				RentBreakEvenPerSqFt: text.nullish(),
				RentBreakEvenDate: text.nullish(),
				MyRent: text.nullish(),
				MyRentPerSqFt: text.nullish(),
				MyRentDate: text.nullish(),
				HUDRent: text.nullish(),
				HUDRentPerSqFt: text.nullish(),
				HUDRentDate: text.nullish(),
				ValueBreakEven: text.nullish(),
				ValueBreakEvenPerSqFt: text.nullish(),
				ValueBreakEvenDate: text.nullish(),
				Comparables: text.nullish(),
				PhotoURL1: text.nullish(),
				PrimaryName: text.nullish(),
				PrimaryFirstName: text.nullish(),
				PrimaryLastName: text.nullish(),
				PrimaryPhone1Status: text.nullish(),
				PrimaryMobilePhone1Status: text.nullish(),
				SecondaryPhone1Status: text.nullish(),
				SecondaryMobilePhone1Status: text.nullish(),
				PrimaryPhone1Hashed: text.nullish(),
				PrimaryEmail1Hashed: text.nullish(),
				PrimaryEmail1Status: text.nullish(),
				SecondaryEmail1Status: text.nullish(),
				SecondaryName: text.nullish(),
				SecondaryFirstName: text.nullish(),
				SecondaryLastName: text.nullish(),
				SecondaryPhone1Hashed: text.nullish(),
				SecondaryEmail1Hashed: text.nullish(),
				PhoneAvailability: text.nullish(),
				EmailAvailability: text.nullish(),
				PropertyURL: text.nullish(),
				FloodZone: text.nullish(),
				FloodZoneRisk: text.nullish(),
				FloodMapDate: text.nullish(),
				FloodMapNumber: z
					.looseObject({ linktext: text.nullish(), href: text.nullish() })
					.nullish(),
				DistressScore: count.nullish(),
				DistressBand: text.nullish(),
				LikelyListingScore: count.nullish(),
				LikelyPurchaseScore: count.nullish(),
				LikelyRefinanceScore: count.nullish(),
				LikelyHelocScore: count.nullish(),
				isExpiredListing: flag.nullish(),
				ForeclosureStage: text.nullish(),
				SaleTime: text.nullish(),
				SalePlace: text.nullish(),
				SaleAmount: text.nullish(),
				OpeningBid: text.nullish(),
				WinningBid: text.nullish(),
				DOTPosition: text.nullish(),
				SaleDate: open.nullish(),
				PostReason: text.nullish(),
				TrusteeSaleNum: text.nullish(),
				PreviousSaleDate: open.nullish(),
				OriginalSaleDate: open.nullish(),
				Trustee: text.nullish(),
				TrusteePhone: text.nullish(),
				ForeclosingLender: text.nullish(),
				DOTAmount: text.nullish(),
				DOTRecDate: open.nullish(),
				DOTDocNum: text.nullish(),
				ForeclosureRecDate: open.nullish(),
				ForeclosureDocType: text.nullish(),
				ForeclosureDocNumber: text.nullish(),
				ForeclosureBookNumber: text.nullish(),
				ForeclosurePageNumber: text.nullish(),
				Attorney: text.nullish(),
				AttorneyPhone: text.nullish(),
				CaseNumber: text.nullish(),
				LisPendensType: text.nullish(),
				OpeningBidDividedByAVM: count.nullish(),
				DefaultAmount: text.nullish(),
				DefaultAsOf: open.nullish(),
				TrusteeAddress: text.nullish(),
				TrusteeCityStZip: text.nullish(),
				LenderAddress: text.nullish(),
				LenderCityStZip: text.nullish(),
				isPreforeclosure: flag.nullish(),
				isAuction: flag.nullish(),
				isBankOwned: flag.nullish(),
				SaleDateRelative: open.nullish(),
				Transactions: text.nullish(),
				CountyRecorderLink: text.nullish(),
				DisclaimerDetails: text.nullish(),
				CompsSales: text.nullish(),
				CompsListingsForSale: text.nullish(),
				_links: text.nullish(),
				EvictionFilings: text.nullish(),
			}),
		),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
		totalResultCount: count.nullish(),
		maxDistanceMiles: count.nullish(),
		nextPageToken: text.nullish(),
		facets: z
			.record(
				z.string(),
				z.union([
					count,
					z.looseObject({ function: text.nullish(), linktext: text.nullish() }),
				]),
			)
			.nullish(),
	}),
	'fields.listCriteria': z.looseObject({
		results: z.array(
			z.looseObject({
				Id: text.nullish(),
				Group: text.nullish(),
				GroupID: text.nullish(),
				SubGroup: text.nullish(),
				Status: text.nullish(),
				UIControl: text.nullish(),
				ClientTitle: text.nullish(),
				ClientTooltip: text.nullish(),
				Enumeration: text.nullish(),
				Min: text.nullish(),
				Max: text.nullish(),
				ParentCriteriaId: text.nullish(),
				ChildrenCriteriaId: text.nullish(),
				FilteringEnabled: text.nullish(),
				FilterPrompt: text.nullish(),
				AllowDecimalValue: text.nullish(),
				SuggestedLimit: text.nullish(),
			}),
		),
	}),
	'properties.listComparableSales': z.looseObject({
		results: z
			.array(
				z.looseObject({
					ItemNumber: text.nullish(),
					RadarID: text.nullish(),
					Latitude: count.nullish(),
					Longitude: count.nullish(),
					Address: text.nullish(),
					City: text.nullish(),
					PType: text.nullish(),
					State: text.nullish(),
					ZipFive: text.nullish(),
					Beds: count.nullish(),
					Baths: text.nullish(),
					SqFt: count.nullish(),
					Units: count.nullish(),
					LotSize: count.nullish(),
					YearBuilt: text.nullish(),
					Score: count.nullish(),
					DistanceFeet: count.nullish(),
					TransferValue: text.nullish(),
					TransferDate: text.nullish(),
					TransferType: text.nullish(),
					PricePerSqFt: text.nullish(),
					AVM: text.nullish(),
					ValuePerSF: text.nullish(),
					ValuePerSFRaw: text.nullish(),
					EquityPercent: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'fields.listPropertyFields': z.looseObject({
		results: z.array(
			z.looseObject({
				Id: text.nullish(),
				Group: text.nullish(),
				GroupID: text.nullish(),
				Status: text.nullish(),
				ClientTitle: text.nullish(),
				ClientTooltip: text.nullish(),
				FieldOrder: text.nullish(),
				GroupOrder: text.nullish(),
				GridWidth: text.nullish(),
				ShortTitle: text.nullish(),
			}),
		),
	}),
	'fields.listPersonFields': z.looseObject({
		results: z.array(
			z.looseObject({
				Id: text.nullish(),
				Group: text.nullish(),
				GroupID: text.nullish(),
				Status: text.nullish(),
				ClientTitle: text.nullish(),
				ClientTooltip: text.nullish(),
				FieldOrder: text.nullish(),
				GroupOrder: text.nullish(),
				GridWidth: text.nullish(),
				ShortTitle: text.nullish(),
			}),
		),
	}),
	'account.listMembers': z.looseObject({
		results: z.array(
			z.looseObject({
				UserEmail: text.nullish(),
				UserName: text.nullish(),
				Role: text.nullish(),
				Status: text.nullish(),
				DateAdded: text.nullish(),
				MemberKey: count.nullish(),
				HasAtLeastOneMobileDevice: flag.nullish(),
			}),
		),
	}),
	'lists.listImportedItems': z.looseObject({
		results: z.array(
			z.looseObject({
				ListID: text.nullish(),
				ListImportItemID: text.nullish(),
				FullName: text.nullish(),
				Email: text.nullish(),
				EmailStatus: text.nullish(),
				Phone: text.nullish(),
				PhoneType: text.nullish(),
				PhoneStatus: text.nullish(),
				Address: text.nullish(),
				City: text.nullish(),
				State: text.nullish(),
				ZipFive: text.nullish(),
				County: text.nullish(),
				APN: text.nullish(),
				PropertyStatus: text.nullish(),
				PersonStatus: text.nullish(),
				MatchScore: count.nullish(),
				RadarID: text.nullish(),
			}),
		),
	}),
	'lists.importItems': z.looseObject({
		results: z
			.array(z.looseObject({ ListImportItemID: text.nullish() }))
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'lists.updateImportMatch': z.looseObject({
		results: z.array(
			z.looseObject({
				ListID: text.nullish(),
				ListImportItemID: text.nullish(),
				FullName: text.nullish(),
				Email: text.nullish(),
				EmailStatus: text.nullish(),
				Phone: text.nullish(),
				PhoneType: text.nullish(),
				PhoneStatus: text.nullish(),
				Address: text.nullish(),
				City: text.nullish(),
				State: text.nullish(),
				ZipFive: text.nullish(),
				County: text.nullish(),
				APN: text.nullish(),
				PropertyStatus: text.nullish(),
				PersonStatus: text.nullish(),
				MatchScore: count.nullish(),
				RadarID: text.nullish(),
			}),
		),
	}),
	'lists.removeImportMatch': z.looseObject({ deleteCount: count }),
	'lists.listProperties': z.looseObject({
		results: z.array(z.looseObject({ RadarID: text.nullish() })),
	}),
	'lists.addProperties': z.looseObject({ updateCount: count }),
	'lists.removeProperty': z.looseObject({ deleteCount: count }),
	'account.listStatusLevels': z.looseObject({
		results: z.array(
			z.looseObject({ Value: text.nullish(), Label: text.nullish() }),
		),
	}),
	'properties.getParcels': z.looseObject({
		results: z
			.array(
				z.looseObject({
					RadarID: text.nullish(),
					Boundary: open.nullish(),
					Centroid: open.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'persons.buyPhones': z.looseObject({
		results: z
			.array(
				z.looseObject({
					Value: text.nullish(),
					Href: text.nullish(),
					Linktext: text.nullish(),
					PhoneType: text.nullish(),
					Status: text.nullish(),
					Source: text.nullish(),
					DisplayStatus: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'persons.buyEmails': z.looseObject({
		results: z
			.array(
				z.looseObject({
					Value: text.nullish(),
					Href: text.nullish(),
					Linktext: text.nullish(),
					Status: text.nullish(),
					Source: text.nullish(),
					DisplayStatus: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
	}),
	'suggestions.findAddress': z.looseObject({
		results: z.array(
			z.looseObject({
				Criteria: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: z
								.union([
									z.array(open),
									text,
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
										radius: open.nullish(),
										radius_units: open.nullish(),
									}),
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
									}),
								])
								.nullish(),
							menuLabels: z.array(text).nullish(),
							chipLabel: text.nullish(),
						}),
					)
					.nullish(),
				Label: text.nullish(),
				RadarIDs: open.nullish(),
			}),
		),
	}),
	'suggestions.findCounty': z.looseObject({
		results: z.array(
			z.looseObject({
				Criteria: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: z
								.union([
									z.array(open),
									text,
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
										radius: open.nullish(),
										radius_units: open.nullish(),
									}),
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
									}),
								])
								.nullish(),
							menuLabels: z.array(text).nullish(),
							chipLabel: text.nullish(),
						}),
					)
					.nullish(),
				Label: text.nullish(),
			}),
		),
	}),
	'suggestions.findCity': z.looseObject({
		results: z.array(
			z.looseObject({
				Criteria: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: z
								.union([
									z.array(open),
									text,
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
										radius: open.nullish(),
										radius_units: open.nullish(),
									}),
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
									}),
								])
								.nullish(),
							menuLabels: z.array(text).nullish(),
							chipLabel: text.nullish(),
						}),
					)
					.nullish(),
				Label: text.nullish(),
			}),
		),
	}),
	'suggestions.findSubdivision': z.looseObject({
		results: z.array(
			z.looseObject({
				Criteria: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: z
								.union([
									z.array(open),
									text,
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
										radius: open.nullish(),
										radius_units: open.nullish(),
									}),
									z.looseObject({
										type: open.nullish(),
										coordinates: open.nullish(),
									}),
								])
								.nullish(),
							menuLabels: z.array(text).nullish(),
							chipLabel: text.nullish(),
						}),
					)
					.nullish(),
				Label: text.nullish(),
			}),
		),
	}),
	'properties.listTransactions': z.looseObject({
		results: z
			.array(
				z.looseObject({
					DocTypeUI: text.nullish(),
					RadarID: text.nullish(),
					Status: text.nullish(),
					Purpose: text.nullish(),
					LoanPosition: text.nullish(),
					DocNumber: text.nullish(),
					RecDate: open.nullish(),
					Grantor: text.nullish(),
					Grantee: text.nullish(),
					Amount: text.nullish(),
					LTVorDown: text.nullish(),
					hasDocumentImage: text.nullish(),
					isFirstCurrentOwnerRecord: text.nullish(),
					isParentType: text.nullish(),
					DocumentID: text.nullish(),
					DocGroup: text.nullish(),
					PurchaseMonthsSince: count.nullish(),
					DocType: text.nullish(),
					CountyST: text.nullish(),
					GrantorType: text.nullish(),
					GranteeType: text.nullish(),
					TitleCo: text.nullish(),
					DocImage: z.looseObject({ href: text.nullish() }).nullish(),
					DocImagePurchase: text.nullish(),
					DocImageUpload: text.nullish(),
					AssociatedProperties: text.nullish(),
					TransferType: text.nullish(),
					DownPayment: text.nullish(),
					DownPaymentPercent: text.nullish(),
					isCashTransaction: flag.nullish(),
					isFullValue: flag.nullish(),
					isArmsLength: flag.nullish(),
					wasListed: flag.nullish(),
					LoanPurpose: text.nullish(),
					LoanType: text.nullish(),
					LoanPositionNum: text.nullish(),
					LoanStatus: text.nullish(),
					Concurrent: flag.nullish(),
					CashOut: text.nullish(),
					LTV: count.nullish(),
					Term: count.nullish(),
					Lender: text.nullish(),
					Assigned: flag.nullish(),
					AssignmentDate: text.nullish(),
					LenderCurrent: text.nullish(),
					Rate: count.nullish(),
					LoanBalance: count.nullish(),
					LoanPayment: count.nullish(),
					LoanMaturityDate: text.nullish(),
					RateType: text.nullish(),
					ARMIndex: text.nullish(),
					ARMMargin: count.nullish(),
					ARMFreq: text.nullish(),
					ARMInitial: text.nullish(),
					ARMNext: text.nullish(),
					ARMPrepay: flag.nullish(),
					ARMPrepayDate: text.nullish(),
					ARMIntOnly: flag.nullish(),
					ARMPayOption: flag.nullish(),
					ARMNegAm: flag.nullish(),
					LienFilingDate: text.nullish(),
					LienRate: count.nullish(),
					LienStatus: text.nullish(),
					PersonLienStatus: text.nullish(),
					LienPosition: text.nullish(),
					LienPositionNum: text.nullish(),
					LienContractDate: text.nullish(),
					LienType: text.nullish(),
					LienCourtCaseNumber: text.nullish(),
					LienNumber: text.nullish(),
					ParentDocumentID: text.nullish(),
					ForeclosureStage: text.nullish(),
					TrusteeSaleNum: text.nullish(),
					DefaultAmount: text.nullish(),
					DefaultAsOf: text.nullish(),
					SaleDate: text.nullish(),
					SaleTime: text.nullish(),
					SalePlace: text.nullish(),
					PostReason: text.nullish(),
					PreviousSaleDate: text.nullish(),
					OriginalSaleDate: text.nullish(),
					SaleAmount: text.nullish(),
					OpeningBid: text.nullish(),
					WinningBid: text.nullish(),
					ForeclosingLender: text.nullish(),
					LenderAddress: text.nullish(),
					LenderCityStZip: text.nullish(),
					LenderPhone: text.nullish(),
					Trustee: text.nullish(),
					TrusteeAddress: text.nullish(),
					TrusteeCityStZip: text.nullish(),
					TrusteePhone: text.nullish(),
					BookNumber: text.nullish(),
					PageNumber: text.nullish(),
					Attorney: text.nullish(),
					AttorneyPhone: text.nullish(),
					CaseNumber: text.nullish(),
					LisPendensType: text.nullish(),
					PublishedBidDiscountToAVMPercent: text.nullish(),
					OpeningBidDiscountToAVMPercent: text.nullish(),
					OpeningBidDiscountToPubBidPercent: text.nullish(),
					WinningBidDiscountToAVMPercent: text.nullish(),
					WinningBidDiscountToPubBidPercent: text.nullish(),
					NumProperties: count.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		quantityFreeRemaining: count.nullish(),
		resultCount: count.nullish(),
		totalResultCount: count.nullish(),
	}),
	'webhooks.list': z.looseObject({
		results: z.array(
			z.looseObject({
				WebhookID: text.nullish(),
				HookUrl: text.nullish(),
				WebhookName: text.nullish(),
				ClientName: text.nullish(),
			}),
		),
	}),
	'webhooks.create': z.looseObject({
		results: z.array(z.looseObject({ WebhookID: text.nullish() })),
	}),
	'webhooks.delete': z.looseObject({ deleteCount: count }),
	'persons.listRelatives': z.looseObject({
		results: z
			.array(
				z.looseObject({
					MyPersonKey: text.nullish(),
					RelativeName: text.nullish(),
					RelativeFirstName: text.nullish(),
					RelativeMiddleName: text.nullish(),
					RelativeLastName: text.nullish(),
					RelativeSuffix: text.nullish(),
					RelativeAge: count.nullish(),
					RelativeRelationship: text.nullish(),
					RelativeFullAddress: text.nullish(),
					RelativeStreetAddress: text.nullish(),
					RelativeCity: text.nullish(),
					RelativeState: text.nullish(),
					RelativeZIPCode: text.nullish(),
					RelativePhones: z
						.looseObject({
							value: text.nullish(),
							href: text.nullish(),
							linktext: text.nullish(),
							phoneType: text.nullish(),
						})
						.nullish(),
					RelativeEmails: z
						.looseObject({
							value: text.nullish(),
							href: text.nullish(),
							linktext: text.nullish(),
						})
						.nullish(),
					RecordStatus: text.nullish(),
				}),
			)
			.nullish(),
		totalCost: text.nullish(),
		resultCount: count.nullish(),
		totalResultCount: count.nullish(),
	}),
};
