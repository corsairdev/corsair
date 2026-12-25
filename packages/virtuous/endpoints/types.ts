import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// Custom fields and merge fields hold whatever the organization set up, so they are read as JSON.
const custom = z.record(z.string(), z.json());
// Virtuous names a few replies without describing them, so any JSON in them is passed on.
const undocumented = z.union([
	custom.refine((v) => Object.keys(v).length > 0),
	z.array(z.json()),
]);
const stamp = z.union([
	z.iso.date(),
	z.iso.datetime({ offset: true, local: true }),
]);
const flag = z.union([z.boolean(), z.string()]);
const text = z.union([z.string(), z.number()]);
const webhookUrl = z
	.url({ protocol: /^https$/ })
	.refine((u) => !/\*{3}|%2A%2A%2A/i.test(u), {
		message: 'Enter the real address, not the masked one.',
	});
const condition = z.strictObject({
	parameter: z
		.string()
		.min(1)
		.describe('Name of a parameter from getQueryOptions.'),
	operator: z
		.string()
		.min(1)
		.describe('Operator of that parameter, such as Is, Between or Is After.'),
	value: z.string().optional(),
	secondaryValue: z.string().optional().describe('Second value, for Between.'),
	values: z
		.array(z.string())
		.optional()
		.describe('Values, for operators that take a list.'),
});
const groups = z
	.array(z.strictObject({ conditions: z.array(condition).min(1) }))
	.describe(
		'Every condition inside a group must match, and any one of the groups.',
	);

export const virtuousEndpointInputSchemas = {
	'organizations.list': z.strictObject({}),
	'organizations.getCurrent': z.strictObject({}),
	'permissions.listMine': z.strictObject({}),
	'contacts.get': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
	}),
	'contacts.replace': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		body: z.strictObject({
			contactType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The type of contact, for example Household, Organization, or Foundation. Must match a contact type configured for the organization.',
				),
			name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The full name of the contact, for example "Bob and Jane Smith" for a household.',
				),
			informalName: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The informal name used in salutations, for example "Bob and Jane".',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the contact.'),
			website: z
				.string()
				.nullable()
				.optional()
				.describe('The website address for the contact.'),
			maritalStatus: z
				.string()
				.nullable()
				.optional()
				.describe('The marital status of the contact.'),
			anniversaryMonth: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The month of the anniversary date, from 1 to 12.'),
			anniversaryDay: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The day of the month of the anniversary date.'),
			anniversaryYear: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The year of the anniversary date.'),
			originSegmentId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the segment that the contact was originally acquired through.',
				),
			isPrivate: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the record is only visible to users with permission to view private records.',
				),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			customCollections: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						fields: z
							.array(
								z.strictObject({
									name: z
										.string()
										.nullable()
										.optional()
										.describe(
											'The name of the field in the custom collection.',
										),
									value: z
										.string()
										.nullable()
										.optional()
										.describe('The value to store in the field.'),
								}),
							)
							.nullable()
							.optional()
							.describe(
								'The values for the fields in this collection instance.',
							),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom collection instances to set on the record. Each entry supplies the collection name and the values for its fields.',
				),
			formalName: z.string().nullable().optional(),
			alternateName: z.string().nullable().optional(),
			preferredAddressee: z.number().int().nullable().optional(),
			preferredSalutation: z.number().int().nullable().optional(),
			nameFieldsLocked: z.boolean().nullable().optional(),
		}),
	}),
	'contacts.update': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		body: z.strictObject({
			informalName: z
				.string()
				.optional()
				.describe('The informal name of the contact.'),
			website: z.string().optional().describe("The contact's website."),
			customFields: custom
				.optional()
				.describe(
					"Custom field values keyed by custom field name. Keys you don't send are left unchanged, and a key with a value sets that field. A key with a null or empty value removes that custom field value from the contact.",
				),
			contactType: z
				.string()
				.optional()
				.describe(
					'The contact type name, such as Household, Organization or Foundation, as configured in Virtuous. An unknown name fails the update.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'The name of the contact. Set it only for Organization or Foundation contacts.',
				),
			formalName: z
				.string()
				.optional()
				.describe('The formal name of the contact.'),
			alternateName: z
				.string()
				.optional()
				.describe('The alternate name of the contact.'),
			description: z
				.string()
				.optional()
				.describe('A free-text description of the contact.'),
			isPrivate: z
				.literal(true)
				.optional()
				.describe(
					'When true, the record is only visible to users with permission to view private records.',
				),
			originSegmentId: identifier
				.optional()
				.describe(
					'The identifier of the segment that the contact was originally acquired through.',
				),
			maritalStatus: z
				.string()
				.optional()
				.describe(
					'The marital status, such as Single, Married, Divorced or Widowed, as configured in Virtuous.',
				),
			anniversaryMonth: z
				.number()
				.int()
				.optional()
				.describe(
					'The month of the anniversary date. Only valid for Households.',
				),
			anniversaryDay: z
				.number()
				.int()
				.optional()
				.describe(
					'The day of the anniversary date. Only valid for Households.',
				),
			anniversaryYear: z
				.number()
				.int()
				.optional()
				.describe(
					'The year of the anniversary date. Only valid for Households.',
				),
			preferredAddressee: z
				.enum([
					'ContactName',
					'InformalName',
					'FormalContactName',
					'AlternateContactName',
				])
				.optional()
				.describe('The contact name field to use as the addressee.'),
			preferredSalutation: z
				.enum([
					'ContactName',
					'InformalName',
					'FormalContactName',
					'AlternateContactName',
				])
				.optional()
				.describe('The contact name field to use as the salutation.'),
			nameFieldsLocked: z
				.boolean()
				.optional()
				.describe(
					"When true, Virtuous doesn't update the contact name fields automatically.",
				),
		}),
	}),
	'contacts.getByReference': z.strictObject({
		referenceSource: segment.describe('The reference source.'),
		referenceId: segment.describe('The reference identifier.'),
	}),
	'contacts.listByTag': z.strictObject({
		tagId: segment.describe('The tag identifier.'),
		filter: z
			.string()
			.optional()
			.describe(
				'The filter. If provided will filter by Id, Name or Email address.',
			),
		sortBy: z
			.string()
			.optional()
			.describe(
				'The field to be sorted. Supported: Id, Name, CreatedDateTime.',
			),
		descending: z
			.boolean()
			.optional()
			.describe(
				'The direction to sort the results. Set to true to sort in descending order.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'contacts.find': z
		.strictObject({
			email: z.string().optional().describe('The email address.'),
			referenceSource: z
				.string()
				.optional()
				.describe('The reference source. Examples: Stripe, MailChimp, Shopify'),
			referenceId: identifier
				.optional()
				.describe(
					'The reference identifier that belongs to the reference source.',
				),
		})
		.refine(
			(v) =>
				v.email !== undefined ||
				(v.referenceSource !== undefined && v.referenceId !== undefined),
			{ message: 'Send an email, or a reference source with its ID.' },
		),
	'contacts.search': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({ search: z.string().optional() }),
	}),
	'contacts.listNearby': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			latitude: z.number().optional(),
			longitude: z.number().optional(),
			distanceInMiles: z.number().int().optional(),
		}),
	}),
	'contacts.listFollowedActivity': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'contacts.listFollowed': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'contacts.create': z.strictObject({
		body: z.strictObject({
			contactType: z
				.string()
				.optional()
				.describe(
					'The type of contact, for example Household, Organization, or Foundation. Must match a contact type configured for the organization.',
				),
			referenceSource: z
				.string()
				.optional()
				.describe(
					'The name of the external system that owns the reference identifier, for example Stripe, MailChimp, or Shopify.',
				),
			referenceId: identifier
				.optional()
				.describe(
					'The identifier of the record in the reference source system.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'The full name of the contact, for example "Bob and Jane Smith" for a household.',
				),
			informalName: z
				.string()
				.optional()
				.describe(
					'The informal name used in salutations, for example "Bob and Jane".',
				),
			description: z
				.string()
				.optional()
				.describe('A free-text description of the contact.'),
			website: z
				.string()
				.optional()
				.describe('The website address for the contact.'),
			maritalStatus: z
				.string()
				.optional()
				.describe('The marital status of the contact.'),
			anniversaryMonth: z
				.number()
				.int()
				.optional()
				.describe('The month of the anniversary date, from 1 to 12.'),
			anniversaryDay: z
				.number()
				.int()
				.optional()
				.describe('The day of the month of the anniversary date.'),
			anniversaryYear: z
				.number()
				.int()
				.optional()
				.describe('The year of the anniversary date.'),
			originSegmentId: identifier
				.optional()
				.describe(
					'The identifier of the segment that the contact was originally acquired through.',
				),
			isPrivate: z
				.boolean()
				.optional()
				.describe(
					'When true, the record is only visible to users with permission to view private records.',
				),
			isArchived: z
				.boolean()
				.optional()
				.describe('When true, the contact is created in an archived state.'),
			contactAddresses: z
				.array(
					z.strictObject({
						label: z.string().optional(),
						address1: z.string().optional(),
						address2: z.string().optional(),
						city: z.string().optional(),
						stateCode: z.string().optional(),
						postal: z.string().optional(),
						countryCode: z.string().optional(),
						isPrimary: z.boolean().optional(),
						latitude: z.number().optional(),
						longitude: z.number().optional(),
					}),
				)
				.optional()
				.describe('The addresses to create with the contact.'),
			contactIndividuals: z
				.array(
					z.strictObject({
						firstName: z.string().optional(),
						lastName: z.string().optional(),
						prefix: z.string().optional(),
						middleName: z.string().optional(),
						suffix: z.string().optional(),
						birthMonth: z.number().int().optional(),
						birthDay: z.number().int().optional(),
						birthYear: z.number().int().optional(),
						approximateAge: z.number().int().optional(),
						gender: z.string().optional(),
						passion: z.string().optional(),
						isPrimary: z.boolean().optional(),
						isSecondary: z.boolean().optional(),
						isDeceased: z.boolean().optional(),
						contactMethods: z
							.array(
								z.strictObject({
									type: z.string().optional(),
									value: z.string().optional(),
									isOptedIn: z.literal(false).default(false),
									isPrimary: z.boolean().optional(),
								}),
							)
							.optional(),
						customFields: custom.optional(),
					}),
				)
				.optional()
				.describe('The individuals to create with the contact.'),
			customFields: custom
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			customCollections: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						fields: z
							.array(
								z.strictObject({
									name: z
										.string()
										.optional()
										.describe(
											'The name of the field in the custom collection.',
										),
									value: z
										.string()
										.optional()
										.describe('The value to store in the field.'),
								}),
							)
							.optional()
							.describe(
								'The values for the fields in this collection instance.',
							),
					}),
				)
				.optional()
				.describe(
					'Custom collection instances to set on the record. Each entry supplies the collection name and the values for its fields.',
				),
		}),
	}),
	'contacts.updateMany': z.strictObject({
		body: z
			.array(
				z.strictObject({
					id: identifier.describe('The identifier of the contact to update.'),
					customFields: custom
						.optional()
						.describe(
							"Custom field values keyed by custom field name. Keys you don't send are left unchanged, and a key with a value sets that field. A key with a null or empty value removes that custom field value from the contact.",
						),
					informalName: z
						.string()
						.optional()
						.describe('The informal name of the contact.'),
					contactType: z
						.string()
						.optional()
						.describe(
							'The contact type name, such as Household, Organization or Foundation, as configured in Virtuous. An unknown name fails the update.',
						),
					name: z
						.string()
						.optional()
						.describe(
							'The name of the contact. Set it only for Organization or Foundation contacts.',
						),
					formalName: z
						.string()
						.optional()
						.describe('The formal name of the contact.'),
					alternateName: z
						.string()
						.optional()
						.describe('The alternate name of the contact.'),
					description: z
						.string()
						.optional()
						.describe('A free-text description of the contact.'),
					website: z.string().optional().describe("The contact's website."),
					isPrivate: z
						.literal(true)
						.optional()
						.describe(
							'When true, the record is only visible to users with permission to view private records.',
						),
					originSegmentId: identifier
						.optional()
						.describe(
							'The identifier of the segment that the contact was originally acquired through.',
						),
					maritalStatus: z
						.string()
						.optional()
						.describe(
							'The marital status, such as Single, Married, Divorced or Widowed, as configured in Virtuous.',
						),
					anniversaryMonth: z
						.number()
						.int()
						.optional()
						.describe(
							'The month of the anniversary date. Only valid for Households.',
						),
					anniversaryDay: z
						.number()
						.int()
						.optional()
						.describe(
							'The day of the anniversary date. Only valid for Households.',
						),
					anniversaryYear: z
						.number()
						.int()
						.optional()
						.describe(
							'The year of the anniversary date. Only valid for Households.',
						),
					preferredAddressee: z
						.enum([
							'ContactName',
							'InformalName',
							'FormalContactName',
							'AlternateContactName',
						])
						.optional()
						.describe('The contact name field to use as the addressee.'),
					preferredSalutation: z
						.enum([
							'ContactName',
							'InformalName',
							'FormalContactName',
							'AlternateContactName',
						])
						.optional()
						.describe('The contact name field to use as the salutation.'),
					nameFieldsLocked: z
						.boolean()
						.optional()
						.describe(
							"When true, Virtuous doesn't update the contact name fields automatically.",
						),
				}),
			)
			.min(1)
			.max(1000),
	}),
	'contacts.archive': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		body: z.strictObject({
			archiveReason: z
				.string()
				.optional()
				.describe('The reason the contact is being archived.'),
		}),
	}),
	'contacts.unarchive': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
	}),
	'contacts.toggleFollow': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
	}),
	'contacts.listCustomCollections': z.strictObject({}),
	'contacts.addCollection': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		customCollectionId: segment.describe('The custom collection identifier.'),
		body: z.strictObject({
			fields: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						value: z.string().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'contacts.replaceCollection': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		collectionInstanceId: segment.describe(
			'Which entry of the collection to change: the collectionInstanceId that addCollection or the read returned. This is not the ID of the collection itself.',
		),
		body: z.strictObject({
			fields: z
				.array(
					z.strictObject({
						name: z.string().nullable().optional(),
						value: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
		}),
	}),
	'contacts.removeCollection': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		collectionInstanceId: segment.describe(
			'Which entry of the collection to change: the collectionInstanceId that addCollection or the read returned. This is not the ID of the collection itself.',
		),
	}),
	'contacts.createTransaction': z.strictObject({
		body: z.strictObject({
			referenceSource: z
				.string()
				.optional()
				.describe(
					'The name of the external system that owns the reference identifier, for example Stripe, MailChimp, or Shopify.',
				),
			referenceId: identifier
				.optional()
				.describe(
					'The identifier of the record in the reference source system.',
				),
			contactType: z
				.string()
				.optional()
				.describe(
					'The type of contact, for example Household, Organization, or Foundation. Must match a contact type configured for the organization.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'The full name of the contact, for example "Bob and Jane Smith" for a household.',
				),
			title: z.string().optional(),
			firstName: z
				.string()
				.optional()
				.describe('The first name of the individual.'),
			middleName: z
				.string()
				.optional()
				.describe('The middle name of the individual.'),
			lastName: z
				.string()
				.optional()
				.describe('The last name of the individual.'),
			suffix: z
				.string()
				.optional()
				.describe(
					'The name suffix for the individual, for example Jr. or III.',
				),
			emailType: z.string().optional(),
			email: z.string().optional(),
			phoneType: z.string().optional(),
			phone: z.string().optional(),
			address1: z
				.string()
				.optional()
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.optional()
				.describe('The second line of the street address.'),
			city: z.string().optional().describe('The city of the address.'),
			state: z
				.string()
				.optional()
				.describe('The state or province of the address.'),
			postal: z
				.string()
				.optional()
				.describe('The postal or ZIP code of the address.'),
			country: z.string().optional().describe('The country of the address.'),
			eventId: identifier.optional(),
			eventName: z.string().optional(),
			invited: z.boolean().optional(),
			rsvp: z.boolean().optional(),
			rsvpResponse: z.boolean().optional(),
			attended: z.boolean().optional(),
			tags: z.string().optional(),
			originSegmentCode: z.string().optional(),
			customFields: custom
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			volunteerAttendances: z
				.array(
					z.strictObject({
						volunteerOpportunityId: identifier.optional(),
						volunteerOpportunityName: z.string().optional(),
						date: z.string().optional(),
						hours: z.string().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'contacts.createImport': z.strictObject({
		body: z.strictObject({
			referenceSource: z
				.string()
				.optional()
				.describe(
					'The name of the external system that owns the reference identifier, for example Stripe, MailChimp, or Shopify.',
				),
			contacts: z
				.array(
					z.strictObject({
						referenceId: identifier.optional(),
						contactType: z.string().optional(),
						name: z.string().optional(),
						title: z.string().optional(),
						firstName: z.string().optional(),
						middleName: z.string().optional(),
						lastName: z.string().optional(),
						suffix: z.string().optional(),
						emailType: z.string().optional(),
						email: z.string().optional(),
						phoneType: z.string().optional(),
						phone: z.string().optional(),
						address1: z.string().optional(),
						address2: z.string().optional(),
						city: z.string().optional(),
						state: z.string().optional(),
						postal: z.string().optional(),
						country: z.string().optional(),
						eventId: identifier.optional(),
						eventName: z.string().optional(),
						invited: z.boolean().optional(),
						rsvp: z.boolean().optional(),
						rsvpResponse: z.boolean().optional(),
						attended: z.boolean().optional(),
						tags: z.string().optional(),
						originSegmentCode: z.string().optional(),
						customFields: custom.optional(),
						volunteerAttendances: z
							.array(
								z.strictObject({
									volunteerOpportunityId: identifier.optional(),
									volunteerOpportunityName: z.string().optional(),
									date: z.string().optional(),
									hours: z.string().optional(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'contacts.listPrefixes': z.strictObject({}),
	'contacts.listTypes': z.strictObject({}),
	'contacts.listCustomFields': z.strictObject({}),
	'contacts.getQueryOptions': z.strictObject({}),
	'contacts.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			includeArchived: z
				.boolean()
				.optional()
				.describe(
					'When true, archived contacts are included in the results. Defaults to false.',
				),
			queryLocation: z
				.strictObject({
					topLatitude: z
						.number()
						.optional()
						.describe('The latitude of the north edge of the bounding box.'),
					leftLongitude: z
						.number()
						.optional()
						.describe('The longitude of the west edge of the bounding box.'),
					bottomLatitude: z
						.number()
						.optional()
						.describe('The latitude of the south edge of the bounding box.'),
					rightLongitude: z
						.number()
						.optional()
						.describe('The longitude of the east edge of the bounding box.'),
				})
				.optional()
				.describe(
					'An optional bounding box that limits results to contacts with an address inside it.',
				),
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'contacts.queryFull': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			includeArchived: z
				.boolean()
				.optional()
				.describe(
					'When true, archived contacts are included in the results. Defaults to false.',
				),
			queryLocation: z
				.strictObject({
					topLatitude: z
						.number()
						.optional()
						.describe('The latitude of the north edge of the bounding box.'),
					leftLongitude: z
						.number()
						.optional()
						.describe('The longitude of the west edge of the bounding box.'),
					bottomLatitude: z
						.number()
						.optional()
						.describe('The latitude of the south edge of the bounding box.'),
					rightLongitude: z
						.number()
						.optional()
						.describe('The longitude of the east edge of the bounding box.'),
				})
				.optional()
				.describe(
					'An optional bounding box that limits results to contacts with an address inside it.',
				),
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'contacts.listReceipts': z.strictObject({
		email: z.string().optional().describe('The email address.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'contacts.getReceipt': z.strictObject({
		receiptId: segment.describe('The donor receipt identifier.'),
	}),
	'individuals.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
	}),
	'individuals.get': z.strictObject({
		contactIndividualId: segment.describe('The contact individual identifier.'),
	}),
	'individuals.replace': z.strictObject({
		contactIndividualId: segment.describe('The contact individual identifier.'),
		body: z.strictObject({
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe('The first name of the individual.'),
			lastName: z
				.string()
				.nullable()
				.optional()
				.describe('The last name of the individual.'),
			prefix: z
				.string()
				.nullable()
				.optional()
				.describe('The name prefix for the individual, for example Mr. or Dr.'),
			middleName: z
				.string()
				.nullable()
				.optional()
				.describe('The middle name of the individual.'),
			suffix: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The name suffix for the individual, for example Jr. or III.',
				),
			gender: z
				.string()
				.nullable()
				.optional()
				.describe('The gender of the individual.'),
			setAsPrimary: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, this record becomes the primary one for the contact, replacing any existing primary.',
				),
			setAsSecondary: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, this record becomes the secondary one for the contact, replacing any existing secondary.',
				),
			birthMonth: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The month of the birth date, from 1 to 12.'),
			birthDay: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The day of the month of the birth date.'),
			birthYear: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The year of the birth date.'),
			approximateAge: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The estimated age of the individual, used when the birth date is unknown.',
				),
			isDeceased: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the individual is marked as deceased.'),
			deceasedDate: stamp
				.nullable()
				.optional()
				.describe('The date the individual died.'),
			passion: z
				.string()
				.nullable()
				.optional()
				.describe('The stated interests or passions of the individual.'),
			avatarUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The URL of the profile image for the individual. Must be an absolute URL, such as `https://example.org/photos/jane.jpg`. A value that is not an absolute URL returns `400` with a `modelState` error on `AvatarUrl`, and nothing is saved. Omit it or send an empty value to leave the avatar unchanged.',
				),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			customCollections: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						fields: z
							.array(
								z.strictObject({
									name: z
										.string()
										.nullable()
										.optional()
										.describe(
											'The name of the field in the custom collection.',
										),
									value: z
										.string()
										.nullable()
										.optional()
										.describe('The value to store in the field.'),
								}),
							)
							.nullable()
							.optional()
							.describe(
								'The values for the fields in this collection instance.',
							),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom collection instances to set on the record. Each entry supplies the collection name and the values for its fields.',
				),
			prefix2: z.string().nullable().optional(),
			preMarriageName: z.string().nullable().optional(),
			nickname: z.string().nullable().optional(),
		}),
	}),
	'individuals.remove': z.strictObject({
		contactIndividualId: segment.describe('The contact individual identifier.'),
	}),
	'individuals.find': z.strictObject({
		email: z.string().describe('The email address.'),
	}),
	'individuals.create': z.strictObject({
		body: z.strictObject({
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
			firstName: z
				.string()
				.optional()
				.describe('The first name of the individual.'),
			lastName: z
				.string()
				.optional()
				.describe('The last name of the individual.'),
			contactMethods: z
				.array(
					z.strictObject({
						type: z.string().optional(),
						value: z.string().optional(),
						isOptedIn: z.literal(false).default(false),
						isPrimary: z.boolean().optional(),
					}),
				)
				.optional()
				.describe('The contact methods to create for the individual.'),
			prefix: z
				.string()
				.optional()
				.describe('The name prefix for the individual, for example Mr. or Dr.'),
			middleName: z
				.string()
				.optional()
				.describe('The middle name of the individual.'),
			suffix: z
				.string()
				.optional()
				.describe(
					'The name suffix for the individual, for example Jr. or III.',
				),
			gender: z.string().optional().describe('The gender of the individual.'),
			setAsPrimary: z
				.boolean()
				.optional()
				.describe(
					'When true, this record becomes the primary one for the contact, replacing any existing primary.',
				),
			setAsSecondary: z
				.boolean()
				.optional()
				.describe(
					'When true, this record becomes the secondary one for the contact, replacing any existing secondary.',
				),
			birthMonth: z
				.number()
				.int()
				.optional()
				.describe('The month of the birth date, from 1 to 12.'),
			birthDay: z
				.number()
				.int()
				.optional()
				.describe('The day of the month of the birth date.'),
			birthYear: z
				.number()
				.int()
				.optional()
				.describe('The year of the birth date.'),
			approximateAge: z
				.number()
				.int()
				.optional()
				.describe(
					'The estimated age of the individual, used when the birth date is unknown.',
				),
			isDeceased: z
				.boolean()
				.optional()
				.describe('When true, the individual is marked as deceased.'),
			deceasedDate: stamp.optional().describe('The date the individual died.'),
			passion: z
				.string()
				.optional()
				.describe('The stated interests or passions of the individual.'),
			avatarUrl: z
				.string()
				.optional()
				.describe(
					'The URL of the profile image for the individual. Must be an absolute URL, such as `https://example.org/photos/jane.jpg`. A value that is not an absolute URL returns `400` with a `modelState` error on `AvatarUrl`, and nothing is saved. Omit it or send an empty value to leave the avatar unchanged.',
				),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
						displayName: z
							.string()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			customCollections: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						fields: z
							.array(
								z.strictObject({
									name: z
										.string()
										.optional()
										.describe(
											'The name of the field in the custom collection.',
										),
									value: z
										.string()
										.optional()
										.describe('The value to store in the field.'),
								}),
							)
							.optional()
							.describe(
								'The values for the fields in this collection instance.',
							),
					}),
				)
				.optional()
				.describe(
					'Custom collection instances to set on the record. Each entry supplies the collection name and the values for its fields.',
				),
		}),
	}),
	'individuals.listCustomCollections': z.strictObject({}),
	'individuals.addCollection': z.strictObject({
		contactIndividualId: segment.describe('The contact individual identifier.'),
		customCollectionId: segment.describe('The custom collection identifier.'),
		body: z.strictObject({
			name: z
				.string()
				.optional()
				.describe('The name of the custom collection.'),
			fields: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						value: z.string().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'individuals.replaceCollection': z.strictObject({
		contactIndividualId: segment.describe('The contact individual identifier.'),
		collectionInstanceId: segment.describe(
			'Which entry of the collection to change: the collectionInstanceId that addCollection or the read returned. This is not the ID of the collection itself.',
		),
		body: z.strictObject({
			fields: z
				.array(
					z.strictObject({
						name: z.string().nullable().optional(),
						value: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
		}),
	}),
	'individuals.removeCollection': z.strictObject({
		contactIndividualId: segment.describe('The contact individual identifier.'),
		customCollectionId: segment.describe('The custom collection identifier.'),
		collectionInstanceId: identifier.describe(
			'The collection instance identifier.',
		),
	}),
	'individuals.listCustomFields': z.strictObject({}),
	'individuals.getQueryOptions': z.strictObject({}),
	'individuals.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'savedQueries.list': z.strictObject({
		queryType: segment.describe(
			'The type of saved query to list. Supported values are `Contact` and `ContactIndividual`. `Individual`, the name the CRM uses, is also accepted. Matching ignores case, and numeric query type values are rejected.',
		),
		filter: z
			.string()
			.optional()
			.describe("Text matched against each query's name and description."),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'savedQueries.run': z.strictObject({
		queryType: segment.describe(
			'The type of the saved query: `Contact` or `ContactIndividual` (`Individual` is also accepted). It must match the `queryType` the query was saved as. Matching ignores case, and numeric values are rejected.',
		),
		queryId: segment.describe(
			'The `id` of the saved query, from List Saved Queries.',
		),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			sortBy: z
				.string()
				.optional()
				.describe(
					'The field to sort the results by. Defaults to `Id`. For contacts, the supported values are `Id`, `Name`, `CreateDate` and `ModifiedDateTimeUtc`. An unrecognized value sorts by `Id` instead of failing.',
				),
			descending: z
				.boolean()
				.optional()
				.describe('Set to true to sort in descending order. Default = false.'),
			fields: z
				.array(z.string())
				.optional()
				.describe(
					"The result columns to return. When omitted, the columns saved with the query are used. When the query has none saved, the default columns for its type are used. Each name must be a result field available for the query's type; an unrecognized name returns `400`.",
				),
		}),
	}),
	'individuals.listEmailLists': z.strictObject({
		contactIndividualId: segment.describe('The contact individual identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'addresses.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
	}),
	'addresses.get': z.strictObject({
		contactAddressId: segment.describe('The contact address identifier.'),
	}),
	'addresses.replace': z.strictObject({
		contactAddressId: segment.describe('The contact address identifier.'),
		body: z.strictObject({
			label: z
				.string()
				.nullable()
				.optional()
				.describe('The label for the address, for example Home or Work.'),
			address1: z
				.string()
				.nullable()
				.optional()
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.nullable()
				.optional()
				.describe('The second line of the street address.'),
			city: z
				.string()
				.nullable()
				.optional()
				.describe('The city of the address.'),
			state: z
				.string()
				.nullable()
				.optional()
				.describe('The state or province of the address.'),
			postal: z
				.string()
				.nullable()
				.optional()
				.describe('The postal or ZIP code of the address.'),
			country: z
				.string()
				.nullable()
				.optional()
				.describe('The country of the address.'),
			setAsPrimary: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, this record becomes the primary one for the contact, replacing any existing primary.',
				),
			startMonth: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The month the seasonal address becomes active, from 1 to 12.',
				),
			startDay: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The day of the month the seasonal address becomes active.'),
			endMonth: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The month the seasonal address stops being active, from 1 to 12.',
				),
			endDay: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The day of the month the seasonal address stops being active.',
				),
		}),
	}),
	'addresses.remove': z.strictObject({
		contactAddressId: segment.describe('The contact address identifier.'),
	}),
	'addresses.create': z.strictObject({
		body: z.strictObject({
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
			label: z
				.string()
				.optional()
				.describe('The label for the address, for example Home or Work.'),
			address1: z
				.string()
				.optional()
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.optional()
				.describe('The second line of the street address.'),
			city: z.string().optional().describe('The city of the address.'),
			state: z
				.string()
				.optional()
				.describe('The state or province of the address.'),
			postal: z
				.string()
				.optional()
				.describe('The postal or ZIP code of the address.'),
			country: z.string().optional().describe('The country of the address.'),
			setAsPrimary: z
				.boolean()
				.optional()
				.describe(
					'When true, this record becomes the primary one for the contact, replacing any existing primary.',
				),
			startMonth: z
				.number()
				.int()
				.optional()
				.describe(
					'The month the seasonal address becomes active, from 1 to 12.',
				),
			startDay: z
				.number()
				.int()
				.optional()
				.describe('The day of the month the seasonal address becomes active.'),
			endMonth: z
				.number()
				.int()
				.optional()
				.describe(
					'The month the seasonal address stops being active, from 1 to 12.',
				),
			endDay: z
				.number()
				.int()
				.optional()
				.describe(
					'The day of the month the seasonal address stops being active.',
				),
		}),
	}),
	'addresses.archive': z.strictObject({
		contactAddressId: segment.describe('The contact address identifier.'),
	}),
	'addresses.unarchive': z.strictObject({
		contactAddressId: segment.describe('The contact address identifier.'),
	}),
	'contactMethods.listTypes': z.strictObject({}),
	'contactMethods.listRelatedTypes': z.strictObject({
		name: z
			.string()
			.describe(
				'The name to use when restricting the returned types to only related contact method types.',
			),
	}),
	'contactMethods.get': z.strictObject({
		contactMethodId: segment.describe('The contact method identifier.'),
	}),
	'contactMethods.replace': z.strictObject({
		contactMethodId: segment.describe('The contact method identifier.'),
		body: z.strictObject({
			type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The contact method type, for example "Home Email" or "Mobile Phone". Must match a contact method type configured for the organization.',
				),
			value: z
				.string()
				.nullable()
				.optional()
				.describe('The email address or phone number for the contact method.'),
			isOptedIn: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the individual has opted in to being contacted at this contact method.',
				),
			setAsPrimary: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, this record becomes the primary one for the contact, replacing any existing primary.',
				),
		}),
	}),
	'contactMethods.remove': z.strictObject({
		contactMethodId: segment.describe('The contact method identifier.'),
	}),
	'contactMethods.create': z.strictObject({
		body: z.strictObject({
			contactIndividualId: identifier
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
			type: z
				.string()
				.optional()
				.describe(
					'The contact method type, for example "Home Email" or "Mobile Phone". Must match a contact method type configured for the organization.',
				),
			value: z
				.string()
				.optional()
				.describe('The email address or phone number for the contact method.'),
			isOptedIn: z
				.literal(false)
				.default(false)
				.describe(
					'When true, the individual has opted in to being contacted at this contact method.',
				),
			setAsPrimary: z
				.boolean()
				.optional()
				.describe(
					'When true, this record becomes the primary one for the contact, replacing any existing primary.',
				),
		}),
	}),
	'contactMethods.archive': z.strictObject({
		contactMethodId: segment.describe('The contact method identifier.'),
	}),
	'contactMethods.unarchive': z.strictObject({
		contactMethodId: segment.describe('The contact method identifier.'),
	}),
	'contactNotes.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		sortBy: z
			.string()
			.optional()
			.describe(
				'The field to be sorted. Supported: Id, NoteDate, CreatedDateTime.',
			),
		descending: z
			.boolean()
			.optional()
			.describe(
				'The direction to sort the results. Set to true to sort in descending order.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'contactNotes.listImportantByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		sortBy: z
			.string()
			.optional()
			.describe(
				'The field to be sorted. Supported: Id, NoteDate, CreatedDateTime.',
			),
		descending: z
			.boolean()
			.optional()
			.describe(
				'The direction to sort the results. Set to true to sort in descending order.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'contactNotes.get': z.strictObject({
		noteId: segment.describe('The note identifier.'),
	}),
	'contactNotes.replace': z.strictObject({
		noteId: segment.describe('The note identifier.'),
		body: z.strictObject({
			type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The note type. Must match a note type configured for the organization.',
				),
			note: z.string().nullable().optional().describe('The body of the note.'),
			noteDateTime: stamp
				.nullable()
				.optional()
				.describe('The date and time the note applies to.'),
			important: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the note is flagged as important.'),
			private: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the note is only visible to users with permission to view private notes.',
				),
			timeSpent: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The number of minutes spent on the interaction the note records.',
				),
			customFields: z
				.array(
					z.strictObject({
						dataType: z.string().nullable().optional(),
						name: z.string().nullable().optional(),
						value: z.string().nullable().optional(),
						displayName: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
		}),
	}),
	'contactNotes.remove': z.strictObject({
		noteId: segment.describe('The note identifier.'),
	}),
	'contactNotes.create': z.strictObject({
		body: z.strictObject({
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
			type: z
				.string()
				.optional()
				.describe(
					'The note type. Must match a note type configured for the organization.',
				),
			note: z.string().optional().describe('The body of the note.'),
			noteDateTime: stamp
				.optional()
				.describe('The date and time the note applies to.'),
			important: z
				.boolean()
				.optional()
				.describe('When true, the note is flagged as important.'),
			private: z
				.boolean()
				.optional()
				.describe(
					'When true, the note is only visible to users with permission to view private notes.',
				),
			timeSpent: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of minutes spent on the interaction the note records.',
				),
		}),
	}),
	'contactNotes.createFromEmail': z.strictObject({
		body: z.strictObject({
			fromEmail: z.string().optional(),
			toEmail: z.string().optional(),
			subject: z.string().optional(),
			body: z.string().optional(),
		}),
	}),
	'contactNotes.getQueryOptions': z.strictObject({}),
	'contactNotes.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'contactNotes.listTypes': z.strictObject({}),
	'contactNotes.listCustomFields': z.strictObject({}),
	'references.create': z.strictObject({
		body: z.strictObject({
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
			contactIndividualId: z
				.json()
				.optional()
				.describe("The contact individual's identifier, if applicable."),
			referenceSource: z
				.string()
				.optional()
				.describe(
					'The name of the external system that owns the reference identifier, for example Stripe, MailChimp, or Shopify.',
				),
			referenceId: identifier
				.optional()
				.describe(
					'The identifier of the record in the reference source system.',
				),
		}),
	}),
	'references.get': z.strictObject({
		id: segment.describe('The numeric id of the Contact Reference record.'),
	}),
	'references.replace': z.strictObject({
		id: segment.describe('The numeric id of the Contact Reference record.'),
		body: z.strictObject({
			referenceId: identifier.describe('The external record identifier.'),
			contactIndividualId: z
				.json()
				.nullable()
				.optional()
				.describe(
					"The contact individual's identifier, or null to clear the association.",
				),
		}),
	}),
	'references.remove': z.strictObject({
		referenceSource: segment.describe(
			'The reference source when referenceId is supplied, or the numeric Contact Reference record id when referenceId is omitted.',
		),
		referenceId: identifier
			.optional()
			.describe(
				'The external reference identifier. Supply this with referenceSource to delete by the external source and identifier pair. Omit it to delete by numeric Contact Reference record id.',
			),
	}),
	'references.getQueryOptions': z.strictObject({}),
	'references.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe(
					'Sort by Id, Contact Id, Create DateTime UTC, or Last Modified DateTime UTC. Unsupported values fall back to Id.',
				),
			descending: z.boolean().optional(),
			includeArchived: z
				.boolean()
				.optional()
				.describe(
					'Archived contacts are excluded from results regardless of this value.',
				),
		}),
	}),
	'tags.list': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'tags.search': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({ search: z.string().optional() }),
	}),
	'contactTags.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'contactTags.create': z.strictObject({
		body: z.strictObject({
			tagId: identifier.optional(),
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
		}),
	}),
	'contactTags.remove': z.strictObject({
		contactTagId: segment.describe('The contact tag identifier.'),
	}),
	'organizationGroups.list': z.strictObject({
		filter: z.string().optional().describe('The optional filter.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'organizationGroups.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
	}),
	'organizationGroups.listContacts': z.strictObject({
		organizationGroupId: segment.describe('The organization group identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'organizationGroups.get': z.strictObject({
		organizationGroupId: segment.describe('The organization group identifier.'),
	}),
	'organizationGroups.addContact': z.strictObject({
		organizationGroupId: segment.describe('The organization group identifier.'),
		contactId: segment.describe('The contact identifier.'),
	}),
	'organizationGroups.removeContact': z.strictObject({
		organizationGroupId: segment.describe('The organization group identifier.'),
		contactId: segment.describe('The contact identifier.'),
	}),
	'relationships.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'relationships.create': z.strictObject({
		body: z.strictObject({
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
			relationshipType: z
				.string()
				.optional()
				.describe(
					'The type of relationship between the two contacts, for example Spouse or Employer. Must match a relationship type configured for the organization.',
				),
			contactIndividualId: identifier
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
			relatedContactId: identifier.optional(),
			relatedContactIndividualId: identifier.optional(),
			notes: z
				.string()
				.optional()
				.describe('Free-text notes stored on the record.'),
		}),
	}),
	'relationships.replace': z.strictObject({
		relationshipId: segment.describe('The relationship identifier.'),
		body: z.strictObject({
			relationshipType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The type of relationship between the two contacts, for example Spouse or Employer. Must match a relationship type configured for the organization.',
				),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe('Free-text notes stored on the record.'),
		}),
	}),
	'relationships.remove': z.strictObject({
		relationshipId: segment.describe('The relationship identifier.'),
	}),
	'relationships.listTypes': z.strictObject({}),
	'tributes.search': z.strictObject({
		firstName: z.string().optional().describe('The tribute first name.'),
		lastName: z.string().optional().describe('The tribute last name.'),
		city: z.string().optional().describe('The tribute city.'),
		state: z.string().optional().describe('The tribute state abbreviation..'),
		tributeType: z
			.string()
			.optional()
			.describe('The tribute type. Options: "InHonorOf", "InMemoryOf"'),
	}),
	'tributes.getQueryOptions': z.strictObject({}),
	'tributes.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z.string().optional(),
			descending: z.boolean().optional(),
			includeArchived: z.boolean().optional(),
		}),
	}),
	'tributes.create': z.strictObject({
		body: z.strictObject({
			tributeType: z
				.string()
				.optional()
				.describe(
					'Whether gifts to this tribute are given in honor of or in memory of the person. Send `InHonorOf` or `InMemoryOf`. A display label such as `In Honor Of` is not accepted and the request returns 400 Bad Request.',
				),
			firstName: z
				.string()
				.optional()
				.describe('The first name of the individual.'),
			lastName: z
				.string()
				.optional()
				.describe('The last name of the individual.'),
			address1: z
				.string()
				.optional()
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.optional()
				.describe('The second line of the street address.'),
			city: z.string().optional().describe('The city of the address.'),
			state: z
				.string()
				.optional()
				.describe('The state or province of the address.'),
			postalCode: z
				.string()
				.optional()
				.describe('The postal or ZIP code of the address.'),
			contactIndividualId: identifier
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
			defaultAcknowledgeeIndividualId: identifier.optional(),
		}),
	}),
	'tributes.get': z.strictObject({
		tributeId: segment.describe('The tribute identifier.'),
	}),
	'tributes.replace': z.strictObject({
		tributeId: segment.describe('The tribute identifier.'),
		body: z.strictObject({
			tributeType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Whether gifts to this tribute are given in honor of or in memory of the person. Send `InHonorOf` or `InMemoryOf`. A display label such as `In Honor Of` is not accepted and the request returns 400 Bad Request.',
				),
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe('The first name of the individual.'),
			lastName: z
				.string()
				.nullable()
				.optional()
				.describe('The last name of the individual.'),
			address1: z
				.string()
				.nullable()
				.optional()
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.nullable()
				.optional()
				.describe('The second line of the street address.'),
			city: z
				.string()
				.nullable()
				.optional()
				.describe('The city of the address.'),
			state: z
				.string()
				.nullable()
				.optional()
				.describe('The state or province of the address.'),
			postalCode: z
				.string()
				.nullable()
				.optional()
				.describe('The postal or ZIP code of the address.'),
			contactIndividualId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
			defaultAcknowledgeeIndividualId: identifier.nullable().optional(),
		}),
	}),
	'gifts.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		sortBy: z
			.string()
			.optional()
			.describe(
				'The field to be sorted. Supported: Id, GiftDate, Amount, Batch, CreatedDateTime.',
			),
		descending: z
			.boolean()
			.optional()
			.describe(
				'The direction to sort the results. Set to true to sort in descending order.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'gifts.listPassthroughByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		sortBy: z
			.string()
			.optional()
			.describe(
				'The field to be sorted. Supported: Id, GiftDate, Amount, Batch, CreatedDateTime.',
			),
		descending: z
			.boolean()
			.optional()
			.describe(
				'The direction to sort the results. Set to true to sort in descending order.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'gifts.get': z.strictObject({
		giftId: segment.describe('The gift identifier.'),
	}),
	'gifts.replace': z.strictObject({
		giftId: segment.describe('The gift identifier.'),
		body: z.strictObject({
			giftType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The type of gift, for example Cash, Credit, Check, Stock, or Other. Must match a gift type configured for the organization.',
				),
			giftDate: stamp
				.nullable()
				.optional()
				.describe('The date the gift was received.'),
			amount: z
				.number()
				.nullable()
				.optional()
				.describe('The monetary amount of the gift.'),
			batch: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The batch name used to group this gift with others for reconciliation.',
				),
			segmentId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the segment this record is attributed to.',
				),
			receiptSegmentId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the segment used when receipting the gift, when it differs from the gift segment.',
				),
			mediaOutletId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the media outlet that generated the response.',
				),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe('Free-text notes stored on the record.'),
			isPrivate: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the record is only visible to users with permission to view private records.',
				),
			receiptDate: stamp
				.nullable()
				.optional()
				.describe(
					"The date the gift was receipted. Leave empty for gifts that have not been receipted. Omitting this property or sending null keeps the gift's existing receipt date.",
				),
			contactIndividualId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
			contactPassthroughId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the contact that facilitated the gift, for a gift given through a donor advised fund or similar intermediary.',
				),
			cashAccountingCode: z
				.string()
				.nullable()
				.optional()
				.describe('The accounting code the gift revenue is posted to.'),
			state: z.string().nullable().optional(),
			isTaxDeductible: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the gift is treated as tax deductible.'),
			giftAskId: identifier
				.nullable()
				.optional()
				.describe('The identifier of the gift ask this gift fulfills.'),
			passthroughGiftAskId: identifier.nullable().optional(),
			grantId: identifier
				.nullable()
				.optional()
				.describe('The identifier of the grant this gift was awarded from.'),
			contactMembershipId: identifier.nullable().optional(),
			currencyCode: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The ISO 4217 code of the currency the gift was given in, for example USD.',
				),
			exchangeRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'The rate used to convert the gift amount into the organization base currency.',
				),
			checkNumber: z
				.string()
				.nullable()
				.optional()
				.describe('The check number, for gifts given by check.'),
			creditCardType: z
				.string()
				.nullable()
				.optional()
				.describe('The card brand, for gifts given by credit card.'),
			cryptocoinType: z.string().nullable().optional(),
			transactionHash: z.string().nullable().optional(),
			coinSoldForCash: z.boolean().nullable().optional(),
			coinAmount: z.number().nullable().optional(),
			dateCoinWasSold: stamp.nullable().optional(),
			coinSaleAmount: z.number().nullable().optional(),
			tickerSymbol: z.string().nullable().optional(),
			numberOfShares: z.number().nullable().optional(),
			stockSoldForCash: z.boolean().nullable().optional(),
			dateStockWasSold: stamp.nullable().optional(),
			stockSaleAmount: z.number().nullable().optional(),
			iraCustodian: z.string().nullable().optional(),
			nonCashGiftTypeId: identifier.nullable().optional(),
			nonCashGiftType: z.string().nullable().optional(),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the record.'),
			nonCashSoldForCash: z.boolean().nullable().optional(),
			dateNonCashWasSold: stamp.nullable().optional(),
			nonCashOriginalAmount: z.number().nullable().optional(),
			nonCashSaleAmount: z.number().nullable().optional(),
			giftDesignations: z
				.array(
					z.strictObject({
						projectId: identifier.nullable().optional(),
						amount: z.number().nullable().optional(),
						state: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'How the gift amount is split across projects. The designated amounts must add up to the gift amount.',
				),
			giftPremiums: z
				.array(
					z.strictObject({
						premiumId: identifier.nullable().optional(),
						quantity: z.number().int().nullable().optional(),
						state: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional()
				.describe('The premiums sent to the donor in exchange for the gift.'),
			pledgePayments: z
				.array(
					z.strictObject({
						id: identifier.nullable().optional(),
						amount: z.number().nullable().optional(),
						state: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'The pledges this gift pays down, and the amount applied to each.',
				),
			recurringGiftPayments: z
				.array(
					z.strictObject({
						id: identifier.nullable().optional(),
						amount: z.number().nullable().optional(),
						state: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'The recurring gifts this gift pays, and the amount applied to each.',
				),
			tributeType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Whether the gift is given in honor of or in memory of the tribute set in `tributeId`. Send `InHonorOf` or `InMemoryOf`. A display label such as `In Honor Of` is not accepted and the request returns 400 Bad Request.',
				),
			tributeId: identifier
				.nullable()
				.optional()
				.describe('The identifier of the tribute the gift honors.'),
			tributeDescription: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the tribute.'),
			acknowledgeeId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the contact individual who should be notified of the tribute gift.',
				),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			passthroughCreditType: z.number().int().nullable().optional(),
			tribute: z.string().nullable().optional(),
			isAcknowledgedGift: z.boolean().nullable().optional(),
			acknowledgementDate: stamp.nullable().optional(),
			acknowledgementNotes: z.string().nullable().optional(),
			reversedGiftId: identifier.nullable().optional(),
			giftPassthroughs: z
				.array(
					z.strictObject({
						id: identifier.nullable().optional(),
						contactId: identifier.nullable().optional(),
						passthroughAmount: z.number().nullable().optional(),
						giftId: identifier.nullable().optional(),
						giftAskId: identifier.nullable().optional(),
						giftAskDescription: z.string().nullable().optional(),
						acknowledgementDateUtc: stamp.nullable().optional(),
						state: z.number().int().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
		}),
	}),
	'gifts.remove': z.strictObject({
		giftId: segment.describe('The gift identifier.'),
	}),
	'gifts.update': z.strictObject({
		giftId: segment.describe('The gift identifier.'),
		body: z.strictObject({
			receiptDate: stamp.optional().describe('The receipt date for the gift.'),
			notes: z
				.string()
				.optional()
				.describe('Free-text notes stored on the gift.'),
			payoutId: identifier
				.optional()
				.describe(
					"The payment processor payout that paid out the gift's funds, for example a Stripe payout ID that starts with `po_`. Virtuous trims spaces before it checks the length and saves the value. Null or blank leaves the stored value unchanged, so you can set or change it but not clear it. Rejected on gifts that came from Raise, which sets it.",
				),
			payoutDateTimeUtc: stamp
				.optional()
				.describe(
					'When the payout was made. Send it in UTC with a `Z` suffix. Virtuous converts a value with an offset to UTC and reads a value with neither as UTC. Dates before 1753-01-01 are rejected. Null leaves the stored value unchanged. Rejected on gifts that came from Raise, which sets it.',
				),
			traceId: identifier
				.optional()
				.describe(
					'The bank trace identifier for the payout. Virtuous trims spaces before it checks the length and saves the value. Null or blank leaves the stored value unchanged. Rejected on gifts that came from Raise, which sets it.',
				),
			giftDesignations: z
				.array(
					z.strictObject({
						projectId: identifier
							.optional()
							.describe(
								'The identifier of the project the amount is designated to.',
							),
						amount: z
							.number()
							.optional()
							.describe('The amount designated to the project.'),
					}),
				)
				.optional()
				.describe(
					"The gift's designations. Leave this field out, or send null, to keep the current designations. A list replaces them by `projectId`: Virtuous adds new projects, updates matching ones and removes the rest. The amounts must add up to the gift amount, or Virtuous doesn't change the designations. An empty list removes every designation on the gift.",
				),
			receiptDateUtc: stamp
				.optional()
				.describe('Deprecated. Use `receiptDate` instead.'),
			segmentId: identifier
				.optional()
				.describe('The identifier of the segment this gift is attributed to.'),
			virtuousGivingPaymentId: identifier
				.optional()
				.describe('The Virtuous Giving payment identifier for the gift.'),
			customFields: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					"Custom field values keyed by custom field name. Keys you don't send are left unchanged. A key with a null or empty value is ignored, so use `PUT /api/Gift/{giftId}` to clear a custom field.",
				),
		}),
	}),
	'gifts.getByTransaction': z.strictObject({
		transactionSource: segment.describe('The transaction source.'),
		transactionId: segment.describe('The transaction identifier.'),
	}),
	'gifts.updateMany': z.strictObject({
		body: z
			.array(
				z.strictObject({
					id: identifier,
					payoutId: identifier
						.optional()
						.describe(
							"The payment processor payout that paid out the gift's funds, for example a Stripe payout ID that starts with `po_`. Virtuous trims spaces before it checks the length and saves the value. Null or blank leaves the stored value unchanged, so you can set or change it but not clear it. Rejected on gifts that came from Raise, which sets it.",
						),
					payoutDateTimeUtc: stamp
						.optional()
						.describe(
							'When the payout was made. Send it in UTC with a `Z` suffix. Virtuous converts a value with an offset to UTC and reads a value with neither as UTC. Dates before 1753-01-01 are rejected. Null leaves the stored value unchanged. Rejected on gifts that came from Raise, which sets it.',
						),
					traceId: identifier
						.optional()
						.describe(
							'The bank trace identifier for the payout. Virtuous trims spaces before it checks the length and saves the value. Null or blank leaves the stored value unchanged. Rejected on gifts that came from Raise, which sets it.',
						),
					receiptDateUtc: stamp.optional(),
					segmentId: identifier
						.optional()
						.describe(
							'The identifier of the segment this record is attributed to.',
						),
					notes: z
						.string()
						.optional()
						.describe('Free-text notes stored on the record.'),
					customFields: custom
						.optional()
						.describe(
							'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
						),
				}),
			)
			.min(1)
			.max(1000),
	}),
	'gifts.createReversal': z.strictObject({
		body: z.strictObject({
			giftDate: stamp.optional().describe('The date the gift was received.'),
			reversedGiftId: identifier.describe(
				'The identifier of the gift this transaction reverses.',
			),
			notes: z
				.string()
				.optional()
				.describe('Free-text notes stored on the record.'),
		}),
	}),
	'gifts.createTransaction': z.strictObject({
		body: z.strictObject({
			transactionSource: z
				.string()
				.optional()
				.describe(
					'The name of the external system the record came from, for example Stripe or Classy. Paired with transactionId to keep imports idempotent.',
				),
			transactionId: identifier
				.optional()
				.describe(
					'The identifier of this transaction in the source system. A repeated transactionSource and transactionId pair is treated as the same transaction and is not imported twice.',
				),
			contact: z
				.strictObject({
					referenceId: identifier.optional(),
					id: identifier.optional(),
					name: z.string().optional(),
					type: z.string().optional(),
					title: z.string().optional(),
					firstname: z.string().optional(),
					middlename: z.string().optional(),
					lastname: z.string().optional(),
					suffix: z.string().optional(),
					birthMonth: z.string().optional(),
					birthDay: z.string().optional(),
					birthYear: z.string().optional(),
					gender: z.string().optional(),
					emailType: z.string().optional(),
					email: z.string().optional(),
					phoneType: z.string().optional(),
					phone: z.string().optional(),
					address: z
						.strictObject({
							address1: z.string().optional(),
							address2: z.string().optional(),
							city: z.string().optional(),
							state: z.string().optional(),
							postal: z.string().optional(),
							country: z.string().optional(),
						})
						.optional(),
					tags: z.string().optional(),
				})
				.optional()
				.describe(
					'The donor for the transaction. An existing contact is matched, or a new one is created.',
				),
			giftDate: stamp.optional().describe('The date the gift was received.'),
			cancelDate: stamp.optional(),
			giftType: z
				.string()
				.optional()
				.describe(
					'The type of gift, for example Cash, Credit, Check, Stock, or Other. Must match a gift type configured for the organization.',
				),
			amount: z
				.string()
				.optional()
				.describe('The monetary amount of the gift.'),
			currencyCode: z
				.string()
				.optional()
				.describe(
					'The ISO 4217 code of the currency the gift was given in, for example USD.',
				),
			exchangeRate: z
				.number()
				.optional()
				.describe(
					'The rate used to convert the gift amount into the organization base currency.',
				),
			frequency: z
				.string()
				.optional()
				.describe(
					'How often the payment recurs, for example Monthly, Quarterly, or Annually.',
				),
			recurringGiftTransactionId: identifier.optional(),
			recurringGiftTransactionUpdate: z.boolean().optional(),
			recurringGiftTrackPayments: z
				.boolean()
				.optional()
				.describe(
					'Only used when the transaction creates a recurring gift. Set to false to create the recurring gift with Track Payments off, so Virtuous generates no expected-payment schedule for it and the gift in this transaction is linked to it as a paid payment. Omit it or set it to true to track payments. Does not change an existing recurring gift.',
				),
			pledgeFrequency: z.string().optional(),
			pledgeTransactionId: identifier.optional(),
			pledgeExpectedFullfillmentDate: stamp.optional(),
			batch: z
				.string()
				.optional()
				.describe(
					'The batch name used to group this gift with others for reconciliation.',
				),
			notes: z
				.string()
				.optional()
				.describe('Free-text notes stored on the record.'),
			segment: z.string().optional(),
			mediaOutlet: z.string().optional(),
			receiptDate: stamp
				.optional()
				.describe(
					'The date the gift was receipted. Leave empty for gifts that have not been receipted.',
				),
			receiptSegment: z.string().optional(),
			cashAccountingCode: z
				.string()
				.optional()
				.describe('The accounting code the gift revenue is posted to.'),
			tribute: z.string().optional(),
			tributeDedication: z
				.strictObject({
					tributeId: identifier.optional(),
					tributeType: z
						.string()
						.optional()
						.describe('The type of tribute: `InHonorOf` or `InMemoryOf`.'),
					tributeFirstName: z.string().optional(),
					tributeLastName: z.string().optional(),
					tributeCity: z.string().optional(),
					tributeState: z.string().optional(),
					acknowledgeeIndividualId: identifier.optional(),
					acknowledgeeFirstName: z.string().optional(),
					acknowledgeeLastName: z.string().optional(),
					acknowledgeeAddress: z.string().optional(),
					acknowledgeeCity: z.string().optional(),
					acknowledgeeState: z.string().optional(),
					acknowledgeePostal: z.string().optional(),
					acknowledgeeEmail: z.string().optional(),
					acknowledgeePhone: z.string().optional(),
				})
				.optional(),
			isPrivate: z
				.boolean()
				.optional()
				.describe(
					'When true, the record is only visible to users with permission to view private records.',
				),
			isTaxDeductible: z
				.boolean()
				.optional()
				.describe('When true, the gift is treated as tax deductible.'),
			checkNumber: z
				.string()
				.optional()
				.describe('The check number, for gifts given by check.'),
			creditCardType: z
				.string()
				.optional()
				.describe('The card brand, for gifts given by credit card.'),
			nonCashGiftTypeId: identifier.optional(),
			nonCashGiftType: z.string().optional(),
			nonCashGiftDescription: z.string().optional(),
			stockTickerSymbol: z.string().optional(),
			stockNumberOfShares: z.number().int().optional(),
			iraCustodian: z.string().optional(),
			submissionUrl: z.string().optional(),
			designations: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						name: z.string().optional(),
						code: z.string().optional(),
						amountDesignated: z.string().optional(),
					}),
				)
				.optional()
				.describe(
					'How the amount is split across projects. The designated amounts must add up to the total amount.',
				),
			premiums: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						name: z.string().optional(),
						code: z.string().optional(),
						quantity: z.string().optional(),
					}),
				)
				.optional(),
			customFields: custom
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			customObjects: z
				.array(
					z.strictObject({
						name: z.string().optional(),
						fields: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			contactIndividualId: identifier
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
			passthroughContact: z
				.strictObject({
					referenceId: identifier.optional(),
					id: identifier.optional(),
					name: z.string().optional(),
					type: z.string().optional(),
					title: z.string().optional(),
					firstname: z.string().optional(),
					middlename: z.string().optional(),
					lastname: z.string().optional(),
					suffix: z.string().optional(),
					birthMonth: z.string().optional(),
					birthDay: z.string().optional(),
					birthYear: z.string().optional(),
					gender: z.string().optional(),
					emailType: z.string().optional(),
					email: z.string().optional(),
					phoneType: z.string().optional(),
					phone: z.string().optional(),
					address: z
						.strictObject({
							address1: z.string().optional(),
							address2: z.string().optional(),
							city: z.string().optional(),
							state: z.string().optional(),
							postal: z.string().optional(),
							country: z.string().optional(),
						})
						.optional(),
					tags: z.string().optional(),
				})
				.optional(),
			eventAttendee: z
				.strictObject({
					eventId: identifier.optional(),
					eventName: z.string().optional(),
					invited: z.boolean().optional(),
					rsvp: z.boolean().optional(),
					rsvpResponse: z.boolean().optional(),
					attended: z.boolean().optional(),
				})
				.optional(),
		}),
	}),
	'gifts.createTransactions': z.strictObject({
		body: z.strictObject({
			transactionSource: z
				.string()
				.optional()
				.describe(
					'The name of the external system the record came from, for example Stripe or Classy. Paired with transactionId to keep imports idempotent.',
				),
			transactions: z
				.array(
					z.strictObject({
						transactionSource: z.string().optional(),
						transactionId: identifier.optional(),
						contact: z
							.strictObject({
								referenceId: identifier.optional(),
								id: identifier.optional(),
								name: z.string().optional(),
								type: z.string().optional(),
								title: z.string().optional(),
								firstname: z.string().optional(),
								middlename: z.string().optional(),
								lastname: z.string().optional(),
								suffix: z.string().optional(),
								birthMonth: z.string().optional(),
								birthDay: z.string().optional(),
								birthYear: z.string().optional(),
								gender: z.string().optional(),
								emailType: z.string().optional(),
								email: z.string().optional(),
								phoneType: z.string().optional(),
								phone: z.string().optional(),
								address: z
									.strictObject({
										address1: z.string().optional(),
										address2: z.string().optional(),
										city: z.string().optional(),
										state: z.string().optional(),
										postal: z.string().optional(),
										country: z.string().optional(),
									})
									.optional(),
								tags: z.string().optional(),
							})
							.optional(),
						giftDate: stamp.optional(),
						cancelDate: stamp.optional(),
						giftType: z.string().optional(),
						amount: z.string().optional(),
						frequency: z.string().optional(),
						recurringGiftTransactionId: identifier.optional(),
						recurringGiftTransactionUpdate: z.boolean().optional(),
						recurringGiftTrackPayments: z
							.boolean()
							.optional()
							.describe(
								'Only used when the transaction creates a recurring gift. Set to false to create the recurring gift with Track Payments off, so Virtuous generates no expected-payment schedule for it and the gift in this transaction is linked to it as a paid payment. Omit it or set it to true to track payments. Does not change an existing recurring gift.',
							),
						pledgeFrequency: z.string().optional(),
						pledgeTransactionId: identifier.optional(),
						batch: z.string().optional(),
						notes: z.string().optional(),
						segment: z.string().optional(),
						mediaOutlet: z.string().optional(),
						receiptDate: stamp.optional(),
						receiptSegment: z.string().optional(),
						cashAccountingCode: z.string().optional(),
						tribute: z.string().optional(),
						tributeDedication: z
							.strictObject({
								tributeId: identifier.optional(),
								tributeType: z
									.string()
									.optional()
									.describe(
										'The type of tribute: `InHonorOf` or `InMemoryOf`.',
									),
								tributeFirstName: z.string().optional(),
								tributeLastName: z.string().optional(),
								tributeCity: z.string().optional(),
								tributeState: z.string().optional(),
								acknowledgeeIndividualId: identifier.optional(),
								acknowledgeeFirstName: z.string().optional(),
								acknowledgeeLastName: z.string().optional(),
								acknowledgeeAddress: z.string().optional(),
								acknowledgeeCity: z.string().optional(),
								acknowledgeeState: z.string().optional(),
								acknowledgeePostal: z.string().optional(),
								acknowledgeeEmail: z.string().optional(),
								acknowledgeePhone: z.string().optional(),
							})
							.optional(),
						isPrivate: z.boolean().optional(),
						isTaxDeductible: z.boolean().optional(),
						checkNumber: z.string().optional(),
						creditCardType: z.string().optional(),
						nonCashGiftType: z.string().optional(),
						nonCashGiftDescription: z.string().optional(),
						stockTickerSymbol: z.string().optional(),
						stockNumberOfShares: z.number().int().optional(),
						submissionUrl: z.string().optional(),
						designations: z
							.array(
								z.strictObject({
									id: identifier.optional(),
									name: z.string().optional(),
									code: z.string().optional(),
									amountDesignated: z.string().optional(),
								}),
							)
							.optional(),
						premiums: z
							.array(
								z.strictObject({
									id: identifier.optional(),
									name: z.string().optional(),
									code: z.string().optional(),
									quantity: z.string().optional(),
								}),
							)
							.optional(),
						customFields: custom.optional(),
						customObjects: z
							.array(
								z.strictObject({
									name: z.string().optional(),
									fields: z
										.array(
											z.strictObject({
												name: z.string().optional(),
												value: z.string().optional(),
											}),
										)
										.optional(),
								}),
							)
							.optional(),
						contactIndividualId: identifier.optional(),
						passthroughContact: z
							.strictObject({
								referenceId: identifier.optional(),
								id: identifier.optional(),
								name: z.string().optional(),
								type: z.string().optional(),
								title: z.string().optional(),
								firstname: z.string().optional(),
								middlename: z.string().optional(),
								lastname: z.string().optional(),
								suffix: z.string().optional(),
								birthMonth: z.string().optional(),
								birthDay: z.string().optional(),
								birthYear: z.string().optional(),
								gender: z.string().optional(),
								emailType: z.string().optional(),
								email: z.string().optional(),
								phoneType: z.string().optional(),
								phone: z.string().optional(),
								address: z
									.strictObject({
										address1: z.string().optional(),
										address2: z.string().optional(),
										city: z.string().optional(),
										state: z.string().optional(),
										postal: z.string().optional(),
										country: z.string().optional(),
									})
									.optional(),
								tags: z.string().optional(),
							})
							.optional(),
						eventAttendee: z
							.strictObject({
								eventId: identifier.optional(),
								eventName: z.string().optional(),
								invited: z.boolean().optional(),
								rsvp: z.boolean().optional(),
								rsvpResponse: z.boolean().optional(),
								attended: z.boolean().optional(),
							})
							.optional(),
						currencyCode: z.string().optional(),
						exchangeRate: z.number().optional(),
						nonCashGiftTypeId: identifier.optional(),
						iraCustodian: z.string().optional(),
					}),
				)
				.optional()
				.describe('The transactions to import in this batch.'),
			createImport: z
				.boolean()
				.optional()
				.describe(
					'When true, the transactions are grouped into an import that can be reviewed in Virtuous before being committed.',
				),
			importName: z
				.string()
				.optional()
				.describe(
					'The name given to the import created for these transactions.',
				),
			batch: z
				.string()
				.optional()
				.describe(
					'The batch name used to group this gift with others for reconciliation.',
				),
			batchTotal: z
				.number()
				.optional()
				.describe(
					'The expected total of the batch, used to verify the import.',
				),
			defaultGiftDate: stamp
				.optional()
				.describe(
					'The gift date applied to transactions that do not supply one.',
				),
			defaultGiftType: z
				.string()
				.optional()
				.describe(
					'The gift type applied to transactions that do not supply one.',
				),
		}),
	}),
	'gifts.listCustomFields': z.strictObject({}),
	'gifts.listNonCashTypes': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		sortBy: z.string().optional().describe('The field to sort the results by.'),
		descending: z
			.boolean()
			.optional()
			.describe(
				'The direction to sort the results. Set to true to sort in descending order.',
			),
	}),
	'gifts.getQueryOptions': z.strictObject({}),
	'gifts.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'gifts.queryFull': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'giftDesignations.getQueryOptions': z.strictObject({}),
	'giftDesignations.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'giftAsks.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'giftAsks.listGifts': z.strictObject({
		giftAskId: segment.describe('The gift ask identifier.'),
	}),
	'giftAsks.get': z.strictObject({
		giftAskId: segment.describe('The gift ask identifier.'),
	}),
	'giftAsks.replace': z.strictObject({
		giftAskId: segment.describe('The gift ask identifier.'),
		body: z.strictObject({
			askAmount: z.number().describe('The amount being asked for.'),
			askDate: stamp
				.nullable()
				.optional()
				.describe('The date the ask was made.'),
			expectedFulfillmentDate: stamp
				.nullable()
				.optional()
				.describe('The date the pledge is expected to be paid in full.'),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe('Free-text notes stored on the record.'),
			askType: z
				.enum(['FixedAsk', 'RecurringAsk'])
				.describe('The type of ask, for example a solicitation or a proposal.'),
			frequency: z
				.string()
				.nullable()
				.optional()
				.describe(
					'How often the requested gift would recur, for one-time or recurring asks.',
				),
			declined: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the ask was declined by the donor.'),
			projectId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			segmentId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the segment this record is attributed to.',
				),
			assignedUserId: identifier
				.nullable()
				.optional()
				.describe('The identifier of the user responsible for the record.'),
			secondaryAssignedUserId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of a second user responsible for the record.',
				),
			status: z.string().describe('The current status of the record.'),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			currencyCode: z.string().nullable().optional(),
			giftAskType: z.number().int().nullable().optional(),
			projectDesignationId: identifier.nullable().optional(),
		}),
	}),
	'giftAsks.create': z.strictObject({
		body: z.strictObject({
			contactId: identifier.describe(
				'The identifier of the contact this record belongs to.',
			),
			askAmount: z.number().describe('The amount being asked for.'),
			askDate: stamp.optional().describe('The date the ask was made.'),
			expectedFulfillmentDate: stamp
				.optional()
				.describe('The date the pledge is expected to be paid in full.'),
			notes: z
				.string()
				.optional()
				.describe('Free-text notes stored on the record.'),
			askType: z
				.enum(['FixedAsk', 'RecurringAsk'])
				.describe('The type of ask, for example a solicitation or a proposal.'),
			frequency: z
				.string()
				.optional()
				.describe(
					'How often the requested gift would recur, for one-time or recurring asks.',
				),
			declined: z
				.boolean()
				.optional()
				.describe('When true, the ask was declined by the donor.'),
			projectId: identifier
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			segmentId: identifier
				.optional()
				.describe(
					'The identifier of the segment this record is attributed to.',
				),
			assignedUserId: identifier
				.optional()
				.describe('The identifier of the user responsible for the record.'),
			secondaryAssignedUserId: identifier
				.optional()
				.describe(
					'The identifier of a second user responsible for the record.',
				),
			status: z.string().describe('The current status of the record.'),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'giftAsks.listCustomFields': z.strictObject({}),
	'giftAsks.getQueryOptions': z.strictObject({}),
	'giftAsks.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'plannedGifts.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'plannedGifts.get': z.strictObject({
		plannedGiftId: segment.describe('The planned gift identifier.'),
	}),
	'plannedGifts.replace': z.strictObject({
		plannedGiftId: segment.describe('The planned gift identifier.'),
		body: z.strictObject({
			plannedGiftDate: stamp
				.nullable()
				.optional()
				.describe('The date the planned gift was committed.'),
			plannedGiftType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The type of planned gift, for example a bequest or a charitable trust.',
				),
			frequency: z
				.string()
				.nullable()
				.optional()
				.describe(
					'How often the payment recurs, for example Monthly, Quarterly, or Annually.',
				),
			anticipatedAmount: z
				.number()
				.nullable()
				.optional()
				.describe('The amount the organization expects to receive.'),
			anticipatedStartDate: stamp
				.nullable()
				.optional()
				.describe(
					'The date the organization expects to start receiving payments.',
				),
			numberOfOccurrences: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The number of payments expected.'),
			currentValue: z
				.number()
				.nullable()
				.optional()
				.describe('The current value of the planned gift.'),
			contactIndividualId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
			assignedUserId: identifier
				.nullable()
				.optional()
				.describe('The identifier of the user responsible for the record.'),
			projectId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			segmentId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the segment this record is attributed to.',
				),
			thankYouDate: stamp
				.nullable()
				.optional()
				.describe('The date the donor was thanked.'),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			currencyCode: z.string().nullable().optional(),
		}),
	}),
	'plannedGifts.listGifts': z.strictObject({
		plannedGiftId: segment.describe('The planned gift identifier.'),
	}),
	'plannedGifts.create': z.strictObject({
		body: z.strictObject({
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
			plannedGiftDate: stamp
				.optional()
				.describe('The date the planned gift was committed.'),
			plannedGiftType: z
				.string()
				.optional()
				.describe(
					'The type of planned gift, for example a bequest or a charitable trust.',
				),
			frequency: z
				.string()
				.optional()
				.describe(
					'How often the payment recurs, for example Monthly, Quarterly, or Annually.',
				),
			anticipatedAmount: z
				.number()
				.optional()
				.describe('The amount the organization expects to receive.'),
			anticipatedStartDate: stamp
				.optional()
				.describe(
					'The date the organization expects to start receiving payments.',
				),
			numberOfOccurrences: z
				.number()
				.int()
				.optional()
				.describe('The number of payments expected.'),
			currentValue: z
				.number()
				.optional()
				.describe('The current value of the planned gift.'),
			contactIndividualId: identifier
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
			assignedUserId: identifier
				.optional()
				.describe('The identifier of the user responsible for the record.'),
			projectId: identifier
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			segmentId: identifier
				.optional()
				.describe(
					'The identifier of the segment this record is attributed to.',
				),
			thankYouDate: stamp
				.optional()
				.describe('The date the donor was thanked.'),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
						displayName: z
							.string()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'plannedGifts.listCustomFields': z.strictObject({}),
	'plannedGifts.getQueryOptions': z.strictObject({}),
	'plannedGifts.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'pledges.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		sortBy: z
			.string()
			.optional()
			.describe(
				'The field to be sorted. Supported: Id, PledgeDate, AmountPledged, CreatedDateTime.',
			),
		descending: z
			.boolean()
			.optional()
			.describe(
				'The direction to sort the results. Set to true to sort in descending order.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'pledges.get': z.strictObject({
		pledgeId: segment.describe('The pledge identifier.'),
	}),
	'pledges.replace': z.strictObject({
		pledgeId: segment.describe('The pledge identifier.'),
		body: z.strictObject({
			amountPledged: z
				.number()
				.describe('The total amount the donor has committed to give.'),
			frequency: z
				.enum([
					'Once',
					'Weekly',
					'Monthly',
					'Quarterly',
					'Semiannually',
					'Annually',
					'Biennially',
					'Custom',
				])
				.describe(
					'How often the pledge is paid, for example Monthly or Annually.',
				),
			pledgeDate: stamp.describe('The date the pledge was made.'),
			expectedFulfillmentDate: stamp.describe(
				'The date the pledge is expected to be paid in full.',
			),
			giftAskId: identifier
				.nullable()
				.optional()
				.describe('The identifier of the gift ask this gift fulfills.'),
			segmentId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the segment this record is attributed to.',
				),
			projectId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			isPrivate: z
				.boolean()
				.describe(
					'When true, the record is only visible to users with permission to view private records.',
				),
			payments: z
				.array(
					z.strictObject({
						expectedPaymentDate: stamp,
						expectedAmount: z.number(),
					}),
				)
				.nullable()
				.optional()
				.describe('The scheduled payments that make up the pledge.'),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			currencyCode: z.string().nullable().optional(),
		}),
	}),
	'pledges.create': z.strictObject({
		body: z.strictObject({
			contactId: identifier.describe(
				'The identifier of the contact this record belongs to.',
			),
			amountPledged: z
				.number()
				.describe('The total amount the donor has committed to give.'),
			frequency: z
				.enum([
					'Once',
					'Weekly',
					'Monthly',
					'Quarterly',
					'Semiannually',
					'Annually',
					'Biennially',
					'Custom',
				])
				.describe(
					'How often the pledge is paid, for example Monthly or Annually.',
				),
			pledgeDate: stamp.describe('The date the pledge was made.'),
			expectedFulfillmentDate: stamp.describe(
				'The date the pledge is expected to be paid in full.',
			),
			giftAskId: identifier
				.optional()
				.describe('The identifier of the gift ask this gift fulfills.'),
			segmentId: identifier
				.optional()
				.describe(
					'The identifier of the segment this record is attributed to.',
				),
			projectId: identifier
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			isPrivate: z
				.boolean()
				.describe(
					'When true, the record is only visible to users with permission to view private records.',
				),
			payments: z
				.array(
					z.strictObject({
						expectedPaymentDate: stamp,
						expectedAmount: z.number(),
					}),
				)
				.optional()
				.describe('The scheduled payments that make up the pledge.'),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'pledges.writeOff': z.strictObject({
		pledgeId: segment.describe('The pledge identifier.'),
		body: z.strictObject({
			reason: z
				.string()
				.describe(
					'The reason the remaining pledge balance is being written off.',
				),
		}),
	}),
	'pledges.listCustomFields': z.strictObject({}),
	'pledges.getQueryOptions': z.strictObject({}),
	'pledges.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'premiums.get': z.strictObject({
		premiumId: segment.describe('The premium identifier.'),
	}),
	'premiums.replace': z.strictObject({
		premiumId: segment.describe('The premium identifier.'),
		body: z.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the premium.'),
			code: z
				.string()
				.nullable()
				.optional()
				.describe('The code that identifies the record.'),
			price: z
				.number()
				.nullable()
				.optional()
				.describe('The price of the premium.'),
			fairMarketValue: z
				.number()
				.nullable()
				.optional()
				.describe(
					'The fair market value of the premium, used to reduce the tax deductible portion of a gift.',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the record.'),
			cost: z
				.number()
				.nullable()
				.optional()
				.describe('The cost to the organization of the premium.'),
			inventoryCount: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The number of units currently in inventory.'),
			isActive: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the record is active and available for use.'),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'premiums.getByCode': z.strictObject({
		premiumCode: segment.describe('The premium code.'),
	}),
	'premiums.search': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({ search: z.string().optional() }),
	}),
	'premiums.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('The name of the premium.'),
			code: z
				.string()
				.optional()
				.describe('The code that identifies the record.'),
			price: z.number().optional().describe('The price of the premium.'),
			fairMarketValue: z
				.number()
				.optional()
				.describe(
					'The fair market value of the premium, used to reduce the tax deductible portion of a gift.',
				),
			description: z
				.string()
				.optional()
				.describe('A free-text description of the record.'),
			cost: z
				.number()
				.optional()
				.describe('The cost to the organization of the premium.'),
			inventoryCount: z
				.number()
				.int()
				.optional()
				.describe('The number of units currently in inventory.'),
			isActive: z
				.boolean()
				.optional()
				.describe('When true, the record is active and available for use.'),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
						displayName: z
							.string()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'premiums.addStock': z.strictObject({
		premiumId: segment.describe('The premium identifier.'),
		incrementor: z.number().int().min(1).optional().describe('The incrementor'),
	}),
	'premiums.removeStock': z.strictObject({
		premiumId: segment.describe('The premium identifier.'),
		decrementor: z
			.number()
			.int()
			.max(-1)
			.optional()
			.describe('The decrementor.'),
	}),
	'premiums.listCustomFields': z.strictObject({}),
	'premiums.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'premiums.getQueryOptions': z.strictObject({}),
	'recurringGifts.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		sortBy: z
			.string()
			.optional()
			.describe(
				'The field to be sorted. Supported: Id, RecurringGiftDate, Amount, CreatedDateTime.',
			),
		descending: z
			.boolean()
			.optional()
			.describe(
				'The direction to sort the results. Set to true to sort in descending order.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'recurringGifts.get': z.strictObject({
		recurringGiftId: segment.describe('The recurring gift identifier.'),
	}),
	'recurringGifts.replace': z.strictObject({
		recurringGiftId: segment.describe('The recurring gift identifier.'),
		body: z.strictObject({
			startDate: stamp
				.nullable()
				.optional()
				.describe('The date the schedule starts.'),
			frequency: z
				.string()
				.nullable()
				.optional()
				.describe(
					'How often the payment recurs, for example Monthly, Quarterly, or Annually.',
				),
			amount: z
				.number()
				.nullable()
				.optional()
				.describe('The amount of each scheduled payment.'),
			nextExpectedPaymentDate: stamp
				.nullable()
				.optional()
				.describe('The date the next payment is expected.'),
			anticipatedEndDate: stamp
				.nullable()
				.optional()
				.describe(
					'The date the schedule is expected to end, if it is not open ended.',
				),
			thankYouDate: stamp
				.nullable()
				.optional()
				.describe('The date the donor was thanked.'),
			segmentId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the segment this record is attributed to.',
				),
			automatedPayments: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, payments are collected automatically by an external processor rather than entered by hand.',
				),
			trackPayments: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, gifts are matched against this schedule so that missed payments can be reported.',
				),
			isPrivate: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the record is only visible to users with permission to view private records.',
				),
			designations: z
				.array(
					z.strictObject({
						projectId: identifier.nullable().optional(),
						amountDesignated: z.number().nullable().optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'How the amount is split across projects. The designated amounts must add up to the total amount.',
				),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			recurringGiftDate: stamp.nullable().optional(),
			currencyCode: z.string().nullable().optional(),
			expectedFulfillmentDate: stamp.nullable().optional(),
			projectId: identifier.nullable().optional(),
		}),
	}),
	'recurringGifts.create': z.strictObject({
		body: z.strictObject({
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
			startDate: stamp.optional().describe('The date the schedule starts.'),
			frequency: z
				.string()
				.optional()
				.describe(
					'How often the payment recurs, for example Monthly, Quarterly, or Annually.',
				),
			amount: z
				.number()
				.optional()
				.describe('The amount of each scheduled payment.'),
			nextExpectedPaymentDate: stamp
				.optional()
				.describe('The date the next payment is expected.'),
			anticipatedEndDate: stamp
				.optional()
				.describe(
					'The date the schedule is expected to end, if it is not open ended.',
				),
			thankYouDate: stamp
				.optional()
				.describe('The date the donor was thanked.'),
			segmentId: identifier
				.optional()
				.describe(
					'The identifier of the segment this record is attributed to.',
				),
			automatedPayments: z
				.boolean()
				.optional()
				.describe(
					'When true, payments are collected automatically by an external processor rather than entered by hand.',
				),
			trackPayments: z
				.boolean()
				.optional()
				.describe(
					'When true, gifts are matched against this schedule so that missed payments can be reported.',
				),
			isPrivate: z
				.boolean()
				.optional()
				.describe(
					'When true, the record is only visible to users with permission to view private records.',
				),
			designations: z
				.array(
					z.strictObject({
						projectId: identifier.optional(),
						amountDesignated: z.number().optional(),
					}),
				)
				.optional()
				.describe(
					'How the amount is split across projects. The designated amounts must add up to the total amount.',
				),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
						displayName: z
							.string()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'recurringGifts.cancel': z.strictObject({
		recurringGiftId: segment.describe('The recurring gift identifier.'),
		body: z.strictObject({
			cancelReason: z
				.string()
				.optional()
				.describe('The reason the recurring gift is being cancelled.'),
			categoryId: identifier.optional(),
		}),
	}),
	'recurringGifts.listCustomFields': z.strictObject({}),
	'recurringGifts.getQueryOptions': z.strictObject({}),
	'recurringGifts.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'recurringGifts.listPayments': z.strictObject({
		recurringGiftId: segment.describe('The recurring gift identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'campaigns.get': z.strictObject({
		campaignId: segment.describe('The campaign identifier.'),
	}),
	'campaigns.replace': z.strictObject({
		campaignId: segment.describe('The campaign identifier.'),
		body: z.strictObject({
			name: z
				.string()
				.describe(
					'The name of the campaign. Must be unique within the organization.',
				),
			startDate: stamp.describe(
				"The start date of the campaign, in the organization's local time zone.",
			),
			endDate: stamp.describe(
				"The end date of the campaign, in the organization's local time zone.",
			),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the campaign.'),
			givingGoal: z
				.number()
				.nullable()
				.optional()
				.describe(
					'The dollar amount the campaign aims to raise. Defaults to 0.',
				),
			newGiverGoal: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The number of new givers the campaign aims to acquire. Defaults to 0.',
				),
			totalGiftGoal: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The number of gifts the campaign aims to receive. Defaults to 0.',
				),
			hashtag: z
				.string()
				.nullable()
				.optional()
				.describe('The hashtag associated with the campaign.'),
			googleAnalyticsViewId: identifier
				.nullable()
				.optional()
				.describe(
					'The Google Analytics view identifier to track the campaign with.',
				),
			googleAnalyticsCampaign: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The Google Analytics campaign name to track the campaign with.',
				),
			ownerId: identifier.describe(
				'The identifier of the organization user who owns the campaign. Use the Get Current Organization endpoint to look up the id of the API user.',
			),
		}),
	}),
	'campaigns.create': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.describe(
					'The name of the campaign. Must be unique within the organization.',
				),
			startDate: stamp.describe(
				"The start date of the campaign, in the organization's local time zone.",
			),
			endDate: stamp.describe(
				"The end date of the campaign, in the organization's local time zone.",
			),
			description: z
				.string()
				.optional()
				.describe('A free-text description of the campaign.'),
			givingGoal: z
				.number()
				.optional()
				.describe(
					'The dollar amount the campaign aims to raise. Defaults to 0.',
				),
			newGiverGoal: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of new givers the campaign aims to acquire. Defaults to 0.',
				),
			totalGiftGoal: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of gifts the campaign aims to receive. Defaults to 0.',
				),
			hashtag: z
				.string()
				.optional()
				.describe('The hashtag associated with the campaign.'),
			googleAnalyticsViewId: identifier
				.optional()
				.describe(
					'The Google Analytics view identifier to track the campaign with.',
				),
			googleAnalyticsCampaign: z
				.string()
				.optional()
				.describe(
					'The Google Analytics campaign name to track the campaign with.',
				),
			ownerId: identifier.describe(
				'The identifier of the organization user who owns the campaign. Use the Get Current Organization endpoint to look up the id of the API user.',
			),
			projectTypeNames: z
				.array(z.string())
				.optional()
				.describe(
					"The names of communication channel types to automatically create a communication for on the new campaign. Names that don't match a configured channel type are ignored.",
				),
		}),
	}),
	'campaigns.listSteps': z.strictObject({
		campaignId: segment.describe('The campaign identifier.'),
	}),
	'campaigns.getQueryOptions': z.strictObject({}),
	'campaigns.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'communications.listByCampaign': z.strictObject({
		campaignId: segment.describe('The campaign identifier.'),
		filter: z.string().optional().describe('The filter.'),
		sortBy: z
			.string()
			.optional()
			.describe(
				'The field to be sorted. Supported: Id, Name, CreatedDateTime.',
			),
		descending: z
			.boolean()
			.optional()
			.describe(
				'The direction to sort the results. Set to true to sort in descending order.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'communications.get': z.strictObject({
		communicationId: segment.describe('The communication identifier.'),
	}),
	'communications.listChannelTypes': z.strictObject({}),
	'communications.listTypes': z.strictObject({}),
	'communications.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('The name of the communication.'),
			campaignId: identifier
				.optional()
				.describe('The identifier of the campaign this record belongs to.'),
			channelType: z.string().optional(),
			communicationType: z.string().optional(),
			communicationStep: z.string().optional(),
			startDateTime: stamp.optional(),
			ownerId: identifier.optional(),
			givingGoal: z.number().optional(),
			newGiverGoal: z.number().int().optional(),
			internalCostEstimate: z.number().optional(),
			vendorCostEstimate: z.number().optional(),
			networkReach: z.number().int().optional(),
		}),
	}),
	'communications.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z.string().optional(),
			descending: z.boolean().optional(),
			includeArchived: z.boolean().optional(),
		}),
	}),
	'communications.getQueryOptions': z.strictObject({}),
	'segments.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'segments.get': z.strictObject({
		segmentId: segment.describe('The segment identifier.'),
	}),
	'segments.replace': z.strictObject({
		segmentId: segment.describe('The segment identifier.'),
		body: z.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the segment.'),
			code: z
				.string()
				.nullable()
				.optional()
				.describe('The code that identifies the record.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the record.'),
			totalContacts: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The number of contacts the segment was sent to.'),
			contactQueryId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the saved contact query that defines the segment.',
				),
			costPerContact: z
				.number()
				.nullable()
				.optional()
				.describe('The cost of reaching one contact in the segment.'),
			packageCode: z
				.string()
				.nullable()
				.optional()
				.describe('The code that identifies the package used for the segment.'),
			packageDescription: z
				.string()
				.nullable()
				.optional()
				.describe('A description of the package used for the segment.'),
			receiptSegmentId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the segment used when receipting the gift, when it differs from the gift segment.',
				),
			segmentOrganizerId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the segment organizer this segment belongs to.',
				),
		}),
	}),
	'segments.getByCode': z.strictObject({
		segmentCode: segment.describe('The segment code.'),
	}),
	'segments.search': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({ search: z.string().optional() }),
	}),
	'segments.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('The name of the segment.'),
			code: z
				.string()
				.optional()
				.describe('The code that identifies the record.'),
			communicationId: identifier
				.optional()
				.describe(
					'The identifier of the communication this record belongs to.',
				),
			description: z
				.string()
				.optional()
				.describe('A free-text description of the record.'),
			totalContacts: z
				.number()
				.int()
				.optional()
				.describe('The number of contacts the segment was sent to.'),
			contactQueryId: identifier
				.optional()
				.describe(
					'The identifier of the saved contact query that defines the segment.',
				),
			costPerContact: z
				.number()
				.optional()
				.describe('The cost of reaching one contact in the segment.'),
			packageCode: z
				.string()
				.optional()
				.describe('The code that identifies the package used for the segment.'),
			packageDescription: z
				.string()
				.optional()
				.describe('A description of the package used for the segment.'),
			receiptSegmentId: identifier
				.optional()
				.describe(
					'The identifier of the segment used when receipting the gift, when it differs from the gift segment.',
				),
			segmentOrganizerId: identifier
				.optional()
				.describe(
					'The identifier of the segment organizer this segment belongs to.',
				),
		}),
	}),
	'projects.get': z.strictObject({
		projectId: segment.describe('The project identifier.'),
	}),
	'projects.replace': z.strictObject({
		projectId: segment.describe('The project identifier.'),
		body: z.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The internal name of the project.'),
			revenueAccountingCode: z
				.string()
				.nullable()
				.optional()
				.describe('The accounting code project revenue is posted to.'),
			inventoryStatus: z
				.string()
				.nullable()
				.optional()
				.describe('The inventory status of the project.'),
			type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The project type. Must match a project type configured for the organization.',
				),
			location: z
				.string()
				.nullable()
				.optional()
				.describe('The location associated with the project.'),
			onlineDisplayName: z
				.string()
				.nullable()
				.optional()
				.describe('The project name shown to donors online.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the record.'),
			externalAccountingCode: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The code that identifies this project in the accounting system.',
				),
			durationType: z
				.string()
				.nullable()
				.optional()
				.describe('Whether the project runs for a fixed period or is ongoing.'),
			startDate: stamp
				.nullable()
				.optional()
				.describe('The date the project starts.'),
			endDate: stamp
				.nullable()
				.optional()
				.describe('The date the project ends.'),
			financialNeedAmount: z
				.number()
				.nullable()
				.optional()
				.describe('The funding goal for the project.'),
			financialNeedType: z
				.string()
				.nullable()
				.optional()
				.describe('How the funding goal is measured.'),
			financialNeedFrequency: z
				.string()
				.nullable()
				.optional()
				.describe('How often the funding goal resets.'),
			isPublic: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the project is visible outside the organization.',
				),
			isActive: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the record is active and available for use.'),
			isAvailableOnline: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the project can be selected on online giving forms.',
				),
			isLimitedToFinancialNeed: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the project stops accepting gifts once the funding goal is met.',
				),
			isTaxDeductible: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the gift is treated as tax deductible.'),
			treatAsAccountsPayable: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, amounts designated to the project are treated as a liability rather than revenue.',
				),
			isRestrictedToGiftSpecifications: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, gifts to the project must match a configured gift specification.',
				),
			parentId: identifier
				.nullable()
				.optional()
				.describe('The identifier of the parent project, for a sub project.'),
			beginningBalance: z
				.number()
				.nullable()
				.optional()
				.describe('The project balance at the start of the reporting period.'),
			currentBalance: z
				.number()
				.nullable()
				.optional()
				.describe('The current project balance.'),
			enableSync: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the project is synced with the accounting system.',
				),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'projects.getByCode': z.strictObject({
		projectCode: segment.describe('The project code.'),
	}),
	'projects.search': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({ search: z.string().optional() }),
	}),
	'projects.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('The internal name of the project.'),
			revenueAccountingCode: z
				.string()
				.optional()
				.describe('The accounting code project revenue is posted to.'),
			inventoryStatus: z
				.string()
				.optional()
				.describe('The inventory status of the project.'),
			type: z
				.string()
				.optional()
				.describe(
					'The project type. Must match a project type configured for the organization.',
				),
			location: z
				.string()
				.optional()
				.describe('The location associated with the project.'),
			onlineDisplayName: z
				.string()
				.optional()
				.describe('The project name shown to donors online.'),
			description: z
				.string()
				.optional()
				.describe('A free-text description of the record.'),
			externalAccountingCode: z
				.string()
				.optional()
				.describe(
					'The code that identifies this project in the accounting system.',
				),
			durationType: z
				.string()
				.optional()
				.describe('Whether the project runs for a fixed period or is ongoing.'),
			startDate: stamp.optional().describe('The date the project starts.'),
			endDate: stamp.optional().describe('The date the project ends.'),
			financialNeedAmount: z
				.number()
				.optional()
				.describe('The funding goal for the project.'),
			financialNeedType: z
				.string()
				.optional()
				.describe('How the funding goal is measured.'),
			financialNeedFrequency: z
				.string()
				.optional()
				.describe('How often the funding goal resets.'),
			isActive: z
				.boolean()
				.optional()
				.describe('When true, the record is active and available for use.'),
			isLimitedToFinancialNeed: z
				.boolean()
				.optional()
				.describe(
					'When true, the project stops accepting gifts once the funding goal is met.',
				),
			isTaxDeductible: z
				.boolean()
				.optional()
				.describe('When true, the gift is treated as tax deductible.'),
			treatAsAccountsPayable: z
				.boolean()
				.optional()
				.describe(
					'When true, amounts designated to the project are treated as a liability rather than revenue.',
				),
			isRestrictedToGiftSpecifications: z
				.boolean()
				.optional()
				.describe(
					'When true, gifts to the project must match a configured gift specification.',
				),
			parentId: identifier
				.optional()
				.describe('The identifier of the parent project, for a sub project.'),
			beginningBalance: z
				.number()
				.optional()
				.describe('The project balance at the start of the reporting period.'),
			currentBalance: z
				.number()
				.optional()
				.describe('The current project balance.'),
			enableSync: z
				.boolean()
				.optional()
				.describe(
					'When true, the project is synced with the accounting system.',
				),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
						displayName: z
							.string()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'projects.updateMany': z.strictObject({
		body: z
			.array(
				z.strictObject({
					id: identifier,
					name: z
						.string()
						.optional()
						.describe('The internal name of the project.'),
					projectCode: z
						.string()
						.optional()
						.describe('The code that identifies the project.'),
					onlineDisplayName: z
						.string()
						.optional()
						.describe('The project name shown to donors online.'),
					description: z
						.string()
						.optional()
						.describe('A free-text description of the record.'),
					financialNeedAmount: z
						.number()
						.optional()
						.describe('The funding goal for the project.'),
					type: z
						.string()
						.optional()
						.describe(
							'The project type. Must match a project type configured for the organization.',
						),
					startDate: stamp.optional().describe('The date the project starts.'),
					endDate: stamp.optional().describe('The date the project ends.'),
					customFields: custom
						.optional()
						.describe(
							'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
						),
				}),
			)
			.min(1)
			.max(1000),
	}),
	'projects.holdStatus': z.strictObject({
		projectId: segment.describe('The project identifier.'),
		inventoryStatus: z.string().describe('The inventory status to apply.'),
		durationMinutes: z
			.number()
			.int()
			.describe('The number of minutes the inventory status stays in effect.'),
	}),
	'projects.setBalance': z.strictObject({
		projectId: segment.describe('The project identifier.'),
		body: z.strictObject({
			beginningBalance: z
				.number()
				.optional()
				.describe('The project balance at the start of the reporting period.'),
			currentBalance: z
				.number()
				.optional()
				.describe('The current project balance.'),
		}),
	}),
	'projects.listCustomFields': z.strictObject({}),
	'projects.listTypes': z.strictObject({}),
	'projects.getQueryOptions': z.strictObject({}),
	'projects.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'projectExpenses.list': z.strictObject({
		projectId: identifier
			.optional()
			.describe(
				'The identifier of the project whose expenses should be returned.',
			),
		projectCode: z
			.string()
			.optional()
			.describe(
				'The code of the project whose expenses should be returned. Use this instead of projectId when you only store the project code.',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'An optional text filter that matches project expenses by description or accounting code.',
			),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'projectExpenses.create': z.strictObject({
		body: z.strictObject({
			projectId: identifier
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			expenseAmount: z.number().optional(),
			expenseDate: stamp.optional(),
			accountingCode: z.string().optional(),
			expenseDescription: z.string().optional(),
		}),
	}),
	'projectExpenses.get': z.strictObject({
		projectExpenseId: segment.describe('The project expense identifier.'),
	}),
	'projectExpenses.replace': z.strictObject({
		projectExpenseId: segment.describe('The project expense identifier.'),
		body: z.strictObject({
			expenseAmount: z.number().nullable().optional(),
			expenseDate: stamp.nullable().optional(),
			accountingCode: z.string().nullable().optional(),
			expenseDescription: z.string().nullable().optional(),
		}),
	}),
	'projectExpenses.createMany': z.strictObject({
		body: z.strictObject({
			projectExpenses: z
				.array(
					z.strictObject({
						projectId: identifier.optional(),
						expenseAmount: z.number().optional(),
						expenseDate: stamp.optional(),
						accountingCode: z.string().optional(),
						expenseDescription: z.string().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'projectNotes.listByProject': z.strictObject({
		projectId: segment.describe('The project identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'projectNotes.get': z.strictObject({
		noteId: segment.describe('The note identifier.'),
	}),
	'projectNotes.replace': z.strictObject({
		noteId: segment.describe('The note identifier.'),
		body: z.strictObject({
			type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The note type. Must match a note type configured for the organization.',
				),
			note: z.string().nullable().optional().describe('The body of the note.'),
			important: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the note is flagged as important.'),
			private: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'When true, the note is only visible to users with permission to view private notes.',
				),
			contactId: identifier
				.nullable()
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
		}),
	}),
	'projectNotes.remove': z.strictObject({
		noteId: segment.describe('The note identifier.'),
	}),
	'projectNotes.create': z.strictObject({
		body: z.strictObject({
			projectId: identifier
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			type: z
				.string()
				.optional()
				.describe(
					'The note type. Must match a note type configured for the organization.',
				),
			note: z.string().optional().describe('The body of the note.'),
			important: z
				.boolean()
				.optional()
				.describe('When true, the note is flagged as important.'),
			private: z
				.boolean()
				.optional()
				.describe(
					'When true, the note is only visible to users with permission to view private notes.',
				),
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
		}),
	}),
	'projectNotes.listTypes': z.strictObject({}),
	'projectRoles.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'projectRoles.listByProject': z.strictObject({
		projectId: segment.describe('The project identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'projectRoles.get': z.strictObject({
		projectRoleId: segment.describe('The project role identifier.'),
	}),
	'projectRoles.replace': z.strictObject({
		projectRoleId: segment.describe('The project role identifier.'),
		body: z.strictObject({
			projectRoleTypeId: identifier.nullable().optional(),
		}),
	}),
	'projectRoles.remove': z.strictObject({
		projectRoleId: segment.describe('The project role identifier.'),
	}),
	'projectRoles.create': z.strictObject({
		body: z.strictObject({
			projectDesignationId: identifier.optional(),
			contactId: identifier
				.optional()
				.describe('The identifier of the contact this record belongs to.'),
			projectRoleTypeId: identifier.optional(),
		}),
	}),
	'projectRoles.listTypes': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		sortBy: z.string().optional(),
		descending: z.boolean().optional(),
	}),
	'events.list': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'events.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('The display name of the record.'),
			eventType: z.string().optional(),
			startDateTime: stamp.optional(),
			endDateTime: stamp.optional(),
			timeZone: z.string().optional(),
			communicationId: identifier
				.optional()
				.describe(
					'The identifier of the communication this record belongs to.',
				),
			locationName: z.string().optional(),
			description: z
				.string()
				.optional()
				.describe('A free-text description of the record.'),
			specialInstructions: z.string().optional(),
			inviteOnly: z.boolean().optional(),
			rsvpRequired: z.boolean().optional(),
			tables: z.array(z.string()).optional(),
			meals: z.array(z.string()).optional(),
			address1: z
				.string()
				.optional()
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.optional()
				.describe('The second line of the street address.'),
			city: z.string().optional().describe('The city of the address.'),
			state: z
				.string()
				.optional()
				.describe('The state or province of the address.'),
			postal: z
				.string()
				.optional()
				.describe('The postal or ZIP code of the address.'),
			country: z.string().optional().describe('The country of the address.'),
			eventbriteId: identifier.optional(),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
						displayName: z
							.string()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'events.get': z.strictObject({
		eventId: segment.describe('The event identifier.'),
	}),
	'events.replace': z.strictObject({
		eventId: segment.describe('The event identifier.'),
		body: z.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The display name of the record.'),
			eventType: z.string().nullable().optional(),
			startDateTime: stamp.nullable().optional(),
			endDateTime: stamp.nullable().optional(),
			timeZone: z.string().nullable().optional(),
			communicationId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the communication this record belongs to.',
				),
			locationName: z.string().nullable().optional(),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the record.'),
			specialInstructions: z.string().nullable().optional(),
			inviteOnly: z.boolean().nullable().optional(),
			rsvpRequired: z.boolean().nullable().optional(),
			tables: z.array(z.string()).nullable().optional(),
			meals: z.array(z.string()).nullable().optional(),
			address1: z
				.string()
				.nullable()
				.optional()
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.nullable()
				.optional()
				.describe('The second line of the street address.'),
			city: z
				.string()
				.nullable()
				.optional()
				.describe('The city of the address.'),
			state: z
				.string()
				.nullable()
				.optional()
				.describe('The state or province of the address.'),
			postal: z
				.string()
				.nullable()
				.optional()
				.describe('The postal or ZIP code of the address.'),
			country: z
				.string()
				.nullable()
				.optional()
				.describe('The country of the address.'),
			eventbriteId: identifier.nullable().optional(),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			generosityEventTypeId: identifier.nullable().optional(),
		}),
	}),
	'events.remove': z.strictObject({
		eventId: segment.describe('The event identifier.'),
	}),
	'events.find': z.strictObject({ filter: z.string().describe('The filter.') }),
	'events.listTypes': z.strictObject({
		sortBy: z.string().optional(),
		descending: z.boolean().optional(),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'events.listCustomFields': z.strictObject({}),
	'events.getQueryOptions': z.strictObject({}),
	'events.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'eventAttendees.list': z.strictObject({
		eventId: segment.describe('The event identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'eventAttendees.create': z.strictObject({
		eventId: segment.describe('The event identifier.'),
		body: z.strictObject({
			contactIndividualId: identifier
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
						displayName: z
							.string()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'eventAttendees.get': z.strictObject({
		eventId: segment.describe('The event identifier.'),
		eventAttendeeId: segment.describe('The event attendee identifier.'),
	}),
	'eventAttendees.replace': z.strictObject({
		eventId: segment.describe('The event identifier.'),
		eventAttendeeId: segment.describe('The event attendee identifier.'),
		body: z.strictObject({
			invited: z.boolean().nullable().optional(),
			rsvp: z.boolean().nullable().optional(),
			rsvpResponse: z.boolean().nullable().optional(),
			attended: z.boolean().nullable().optional(),
			schedule: z.string().nullable().optional(),
			table: z.string().nullable().optional(),
			meal: z.string().nullable().optional(),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'eventAttendees.remove': z.strictObject({
		eventId: segment.describe('The event identifier.'),
		eventAttendeeId: segment.describe('The event attendee identifier.'),
	}),
	'eventAttendees.listCustomFields': z.strictObject({}),
	'eventAttendees.getQueryOptions': z.strictObject({}),
	'eventAttendees.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'eventOrganizers.list': z.strictObject({
		eventId: segment.describe('The event identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'eventOrganizers.create': z.strictObject({
		eventId: segment.describe('The event identifier.'),
		body: z.strictObject({
			contactIndividualId: identifier
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
		}),
	}),
	'eventOrganizers.get': z.strictObject({
		eventContactId: segment.describe('The event contact identifier.'),
		eventId: segment.describe('The event identifier.'),
	}),
	'eventOrganizers.remove': z.strictObject({
		eventContactId: segment.describe('The event contact identifier.'),
		eventId: segment.describe('The event identifier.'),
	}),
	'grants.listByContact': z.strictObject({
		contactId: segment.describe('The contact identifier.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'grants.get': z.strictObject({
		grantId: segment.describe('The grant identifier.'),
	}),
	'grants.replace': z.strictObject({
		grantId: segment.describe('The grant identifier.'),
		body: z.strictObject({
			ownerId: identifier.nullable().optional(),
			title: z.string().nullable().optional(),
			grantingOrganizationId: identifier.nullable().optional(),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the record.'),
			referenceId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the record in the reference source system.',
				),
			receivingOrganizationId: identifier.nullable().optional(),
			projectId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			dueDate: stamp.nullable().optional(),
			totalAnticipatedAmount: z.number().nullable().optional(),
			status: z
				.string()
				.nullable()
				.optional()
				.describe('The current status of the record.'),
			submissionDate: stamp.nullable().optional(),
			anticipatedAwardDate: stamp.nullable().optional(),
			pointOfContactName: z.string().nullable().optional(),
			pointOfContactEmail: z.string().nullable().optional(),
			pointOfContactPhone: z.string().nullable().optional(),
			website: z
				.string()
				.nullable()
				.optional()
				.describe('The website address for the contact.'),
			awardedGrant: z.boolean().nullable().optional(),
			awardedAmount: z.number().nullable().optional(),
			awardedDate: stamp.nullable().optional(),
			awardTerms: z.string().nullable().optional(),
			grantType: z.string().nullable().optional(),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			projectDesignationId: identifier.nullable().optional(),
			dueDateUtc: stamp.nullable().optional(),
			submissionDateUtc: stamp.nullable().optional(),
			anticipatedAwardDateUtc: stamp.nullable().optional(),
			awardedDateUtc: stamp.nullable().optional(),
		}),
	}),
	'grants.remove': z.strictObject({
		grantId: segment.describe('The grant identifier.'),
	}),
	'grants.getByReferenceId': z.strictObject({
		referenceId: segment.describe('The reference identifier.'),
	}),
	'grants.listGifts': z.strictObject({
		grantId: segment.describe('The grant identifier.'),
	}),
	'grants.create': z.strictObject({
		body: z.strictObject({
			ownerId: identifier.optional(),
			title: z.string().optional(),
			grantingOrganizationId: identifier.optional(),
			description: z
				.string()
				.optional()
				.describe('A free-text description of the record.'),
			referenceId: identifier
				.optional()
				.describe(
					'The identifier of the record in the reference source system.',
				),
			receivingOrganizationId: identifier.optional(),
			projectId: identifier
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			dueDate: stamp.optional(),
			totalAnticipatedAmount: z.number().optional(),
			status: z
				.string()
				.optional()
				.describe('The current status of the record.'),
			submissionDate: stamp.optional(),
			anticipatedAwardDate: stamp.optional(),
			pointOfContactName: z.string().optional(),
			pointOfContactEmail: z.string().optional(),
			pointOfContactPhone: z.string().optional(),
			website: z
				.string()
				.optional()
				.describe('The website address for the contact.'),
			awardedGrant: z.boolean().optional(),
			awardedAmount: z.number().optional(),
			awardedDate: stamp.optional(),
			awardTerms: z.string().optional(),
			grantType: z.string().optional(),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
						displayName: z
							.string()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'grants.listCustomFields': z.strictObject({}),
	'grants.getQueryOptions': z.strictObject({}),
	'grants.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'volunteerOpportunities.list': z.strictObject({
		filter: z.string().optional().describe('The optional filter.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'volunteerOpportunities.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('The display name of the record.'),
			startDateTime: stamp.optional(),
			endDateTime: stamp.optional(),
			timeZone: z.string().optional(),
			preferredNumberOfHours: z.number().optional(),
			projectId: identifier
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			locationName: z.string().optional(),
			description: z
				.string()
				.optional()
				.describe('A free-text description of the record.'),
			isActive: z
				.boolean()
				.optional()
				.describe('When true, the record is active and available for use.'),
			isLocalOnly: z.boolean().optional(),
			address1: z
				.string()
				.optional()
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.optional()
				.describe('The second line of the street address.'),
			city: z.string().optional().describe('The city of the address.'),
			state: z
				.string()
				.optional()
				.describe('The state or province of the address.'),
			postal: z
				.string()
				.optional()
				.describe('The postal or ZIP code of the address.'),
			country: z.string().optional().describe('The country of the address.'),
			preferredDateTime: stamp.optional(),
			currentPriority: z.string().optional(),
			currentNeed: z.number().int().optional(),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z.string().optional().describe('The value to store.'),
						displayName: z
							.string()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
		}),
	}),
	'volunteerOpportunities.get': z.strictObject({
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
	}),
	'volunteerOpportunities.replace': z.strictObject({
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
		body: z.strictObject({
			name: z
				.string()
				.nullable()
				.optional()
				.describe('The display name of the record.'),
			startDateTime: stamp.nullable().optional(),
			endDateTime: stamp.nullable().optional(),
			timeZone: z.string().nullable().optional(),
			preferredNumberOfHours: z.number().nullable().optional(),
			projectId: identifier
				.nullable()
				.optional()
				.describe(
					'The identifier of the project this record is designated to.',
				),
			locationName: z.string().nullable().optional(),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('A free-text description of the record.'),
			isActive: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the record is active and available for use.'),
			isLocalOnly: z.boolean().nullable().optional(),
			address1: z
				.string()
				.nullable()
				.optional()
				.describe('The first line of the street address.'),
			address2: z
				.string()
				.nullable()
				.optional()
				.describe('The second line of the street address.'),
			city: z
				.string()
				.nullable()
				.optional()
				.describe('The city of the address.'),
			state: z
				.string()
				.nullable()
				.optional()
				.describe('The state or province of the address.'),
			postal: z
				.string()
				.nullable()
				.optional()
				.describe('The postal or ZIP code of the address.'),
			country: z
				.string()
				.nullable()
				.optional()
				.describe('The country of the address.'),
			preferredDateTime: stamp.nullable().optional(),
			currentPriority: z.string().nullable().optional(),
			currentNeed: z.number().int().nullable().optional(),
			customFields: z
				.array(
					z.strictObject({
						name: z
							.string()
							.nullable()
							.optional()
							.describe(
								'The name of the custom field or custom collection, as configured in Virtuous.',
							),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('The value to store.'),
						displayName: z
							.string()
							.nullable()
							.optional()
							.describe('The label shown for the field in Virtuous.'),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Custom field values to set on the record. Field names must match custom fields configured for the organization.',
				),
			url: z.string().nullable().optional(),
			anytime: z.boolean().nullable().optional(),
			anywhere: z.boolean().nullable().optional(),
		}),
	}),
	'volunteerOpportunities.remove': z.strictObject({
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
	}),
	'volunteerOpportunities.listCustomFields': z.strictObject({}),
	'volunteerOpportunities.getQueryOptions': z.strictObject({}),
	'volunteerOpportunities.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z
				.string()
				.optional()
				.describe('The field to sort the results by.'),
			descending: z
				.boolean()
				.optional()
				.describe(
					'The direction to sort the results. Set to true to sort in descending order.',
				),
		}),
	}),
	'volunteers.list': z.strictObject({
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'volunteers.create': z.strictObject({
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
		body: z.strictObject({
			contactIndividualId: identifier
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
		}),
	}),
	'volunteers.get': z.strictObject({
		volunteerId: segment.describe('The volunteer identifier.'),
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
	}),
	'volunteers.remove': z.strictObject({
		volunteerId: segment.describe('The volunteer identifier.'),
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
	}),
	'volunteers.search': z.strictObject({
		volunteerOpportunityId: identifier
			.optional()
			.describe('The volunteer opportunity identifier.'),
		volunteerId: identifier.optional().describe('The volunteer identifier.'),
		contactId: identifier.optional().describe('The contact identifier.'),
		contactIndividualId: identifier
			.optional()
			.describe('The contact individual identifier.'),
		emailAddress: z
			.string()
			.optional()
			.describe('The email address of the volunteer.'),
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
	}),
	'volunteers.getQueryOptions': z.strictObject({}),
	'volunteers.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z.string().optional(),
			descending: z.boolean().optional(),
			includeArchived: z.boolean().optional(),
		}),
	}),
	'volunteerAttendance.list': z.strictObject({
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
		volunteerId: segment.describe('The volunteer identifier.'),
	}),
	'volunteerAttendance.create': z.strictObject({
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
		volunteerId: segment.describe('The volunteer identifier.'),
		body: z.strictObject({
			timeZone: z.string().optional(),
			hours: z.number().optional(),
			startDateTimeUtc: stamp.optional(),
			endDateTimeUtc: stamp.optional(),
		}),
	}),
	'volunteerAttendance.get': z.strictObject({
		volunteerAttendanceId: segment.describe(
			'The volunteer attendance identifier.',
		),
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
	}),
	'volunteerAttendance.replace': z.strictObject({
		volunteerAttendanceId: segment.describe(
			'The volunteer attendance identifier.',
		),
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
		body: z.strictObject({
			timeZone: z.string().nullable().optional(),
			hours: z.number().nullable().optional(),
			startDateTimeUtc: stamp.nullable().optional(),
			endDateTimeUtc: stamp.nullable().optional(),
		}),
	}),
	'volunteerAttendance.remove': z.strictObject({
		volunteerAttendanceId: segment.describe(
			'The volunteer attendance identifier.',
		),
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
	}),
	'volunteerOrganizers.list': z.strictObject({
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
	}),
	'volunteerOrganizers.create': z.strictObject({
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
		body: z.strictObject({
			contactIndividualId: identifier
				.optional()
				.describe(
					'The identifier of the contact individual this record belongs to.',
				),
		}),
	}),
	'volunteerOrganizers.get': z.strictObject({
		volunteerOrganizerId: segment.describe(
			'The volunteer organizer identifier.',
		),
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
	}),
	'volunteerOrganizers.remove': z.strictObject({
		volunteerOrganizerId: segment.describe(
			'The volunteer organizer identifier.',
		),
		volunteerOpportunityId: segment.describe(
			'The volunteer opportunity identifier.',
		),
	}),
	'emails.search': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({ search: z.string().optional() }),
	}),
	'emails.send': z.strictObject({
		body: z.strictObject({
			emailId: identifier,
			contactIds: z.array(z.number().int()).min(1),
			personalizations: z
				.array(
					z.strictObject({
						contactId: identifier.optional(),
						mergeFields: custom.optional(),
					}),
				)
				.optional(),
			sections: custom.optional(),
		}),
	}),
	'emailLists.search': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({ search: z.string().optional() }),
	}),
	'emailLists.addIndividuals': z.strictObject({
		body: z.strictObject({
			emailListIds: z.array(z.number().int()).min(1),
			contactIndividualIds: z.array(z.number().int()).min(1),
		}),
	}),
	'search.all': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			query: z.string().optional(),
			filterTypes: z.array(z.string()).optional(),
		}),
	}),
	'tasks.create': z.strictObject({
		body: z.strictObject({
			taskType: z
				.string()
				.describe('The type of task. Use List Task Types for valid values.'),
			task: z.string().describe('The task to be completed.'),
			description: z
				.string()
				.optional()
				.describe('Optional. A description of the task.'),
			dueDateTime: stamp.describe(
				'The due date and time of the task, local to the user.',
			),
			contactId: identifier
				.optional()
				.describe('Optional. The contact this task is regarding.'),
			contactIndividualId: identifier
				.optional()
				.describe(
					"Optional. The contact individual (a person in the contact's household) this task is regarding. Requires `contactId`, and the individual must belong to that contact. Sending it without `contactId` returns `400` with the message under `errors.ContactId`.",
				),
			ownerEmail: z
				.string()
				.optional()
				.describe('Optional. The email of the user who owns this task.'),
		}),
	}),
	'tasks.get': z.strictObject({ id: segment.describe('The task identifier.') }),
	'tasks.replace': z.strictObject({
		id: segment.describe('The task identifier.'),
		body: z.strictObject({
			taskType: z
				.string()
				.describe('The type of task. Use List Task Types for valid values.'),
			task: z.string().describe('The task to be completed.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Optional. A description of the task. Cleared when left out.',
				),
			dueDateTime: stamp.describe(
				'The due date and time of the task, local to the user. It is normalized the same way as when a task is created.',
			),
			contactId: identifier
				.nullable()
				.optional()
				.describe(
					"Optional. The contact this task is regarding. Cleared when left out, unless you can't view the task's current contact.",
				),
			contactIndividualId: identifier
				.nullable()
				.optional()
				.describe(
					"Optional. The contact individual (a person in the contact's household) this task is regarding. Requires `contactId`, and the individual must belong to that contact. Cleared when left out.",
				),
		}),
	}),
	'tasks.setStatus': z.strictObject({
		id: segment.describe('The task identifier.'),
		body: z.strictObject({
			status: z
				.string()
				.describe(
					'The new status: NotStarted, InProgress, Blocked, Completed, or Dismissed. Display names, numbers, and the aliases listed above are also accepted.',
				),
		}),
	}),
	'tasks.listTypes': z.strictObject({}),
	'tasks.query': z.strictObject({
		skip: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many records to skip.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many records to return, at most 1,000.'),
		body: z.strictObject({
			groups: groups.optional(),
			sortBy: z.string().optional(),
			descending: z.boolean().optional(),
			includeArchived: z.boolean().optional(),
		}),
	}),
	'tasks.getQueryOptions': z.strictObject({}),
	'webhooks.get': z.strictObject({
		webhookId: segment.describe('The webhook identifier.'),
	}),
	'webhooks.replace': z.strictObject({
		webhookId: segment.describe('The webhook identifier.'),
		body: z.strictObject({
			payloadUrl: webhookUrl.describe(
				'The HTTPS endpoint the webhook payload is posted to.',
			),
			secret: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The shared signing secret. Omit it or send null to keep the stored value; send a new value to replace it or an empty string to clear it. Never returned in a response.',
				),
			contactCreate: z.boolean().nullable().optional(),
			contactUpdate: z.boolean().nullable().optional(),
			giftCreate: z.boolean().nullable().optional(),
			giftUpdate: z.boolean().nullable().optional(),
			giftDelete: z.boolean().nullable().optional(),
			projectCreate: z.boolean().nullable().optional(),
			projectUpdate: z.boolean().nullable().optional(),
			projectDelete: z.boolean().nullable().optional(),
			formSubmission: z.boolean().nullable().optional(),
			contactNoteCreate: z.boolean().nullable().optional(),
			contactNoteUpdate: z.boolean().nullable().optional(),
			contactNoteDelete: z.boolean().nullable().optional(),
			eventCreate: z.boolean().nullable().optional(),
			eventUpdate: z.boolean().nullable().optional(),
			eventDelete: z.boolean().nullable().optional(),
			active: z
				.boolean()
				.nullable()
				.optional()
				.describe('When true, the webhook is enabled and will receive events.'),
		}),
	}),
	'webhooks.remove': z.strictObject({
		webhookId: segment.describe('The webhook identifier.'),
	}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			payloadUrl: webhookUrl.describe(
				'The HTTPS endpoint the webhook payload is posted to.',
			),
			secret: z
				.string()
				.min(16)
				.describe(
					'The shared secret you supply to sign webhook deliveries. Store it securely before creating the webhook; it is never returned in a response.',
				),
			contactCreate: z.boolean().optional(),
			contactUpdate: z.boolean().optional(),
			giftCreate: z.boolean().optional(),
			giftUpdate: z.boolean().optional(),
			giftDelete: z.boolean().optional(),
			projectCreate: z.boolean().optional(),
			projectUpdate: z.boolean().optional(),
			projectDelete: z.boolean().optional(),
			formSubmission: z.boolean().optional(),
			contactNoteCreate: z.boolean().optional(),
			contactNoteUpdate: z.boolean().optional(),
			contactNoteDelete: z.boolean().optional(),
			eventCreate: z.boolean().optional(),
			eventUpdate: z.boolean().optional(),
			eventDelete: z.boolean().optional(),
			active: z
				.boolean()
				.optional()
				.describe('When true, the webhook is enabled and will receive events.'),
		}),
	}),
	'webhooks.setActive': z.strictObject({
		webhookId: segment.describe('The webhook identifier.'),
		active: z.boolean().describe('The active value.'),
	}),
};
export const virtuousEndpointOutputSchemas = {
	'organizations.list': z.array(
		z.looseObject({
			organizationUserId: identifier.nullish(),
			organizationName: text.nullish(),
			organizationId: identifier.nullish(),
		}),
	),
	'organizations.getCurrent': z.looseObject({
		organizationUserId: identifier,
		organizationId: identifier.nullish(),
		organizationName: text.nullish(),
		organizationTimeZone: text.nullish(),
		organizationCulture: text.nullish(),
		currentUserTimeZone: text.nullish(),
		isAdministrator: flag.nullish(),
		isEnabled: flag.nullish(),
		organizationGroupId: z.json().nullish(),
		organizationGroupName: z.json().nullish(),
		isRestrictedByOrganizationGroup: flag.nullish(),
	}),
	'permissions.listMine': z.array(
		z.looseObject({
			module: text.nullish(),
			action: text.nullish(),
			allowed: flag.nullish(),
		}),
	),
	'contacts.get': z.looseObject({
		isCurrentUserFollowing: flag.nullish(),
		id: identifier,
		contactType: text.nullish(),
		isPrivate: flag.nullish(),
		name: text.nullish(),
		informalName: text.nullish(),
		description: text.nullish(),
		website: z.json().nullish(),
		maritalStatus: text.nullish(),
		anniversaryMonth: z.json().nullish(),
		anniversaryDay: z.json().nullish(),
		anniversaryYear: z.json().nullish(),
		mergedIntoContactId: z.json().nullish(),
		address: z
			.looseObject({
				id: identifier.nullish(),
				label: text.nullish(),
				address1: text.nullish(),
				address2: z.json().nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postal: text.nullish(),
				country: text.nullish(),
				isPrimary: flag.nullish(),
				canBePrimary: flag.nullish(),
				startMonth: z.json().nullish(),
				startDay: z.json().nullish(),
				endMonth: z.json().nullish(),
				endDay: z.json().nullish(),
			})
			.nullish(),
		giftAskAmount: text.nullish(),
		giftAskType: text.nullish(),
		lifeToDateGiving: text.nullish(),
		yearToDateGiving: text.nullish(),
		lastGiftAmount: text.nullish(),
		lastGiftDate: text.nullish(),
		financialScore: z.union([z.number(), text]).nullish(),
		contactIndividuals: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					contactId: identifier.nullish(),
					prefix: text.nullish(),
					firstName: text.nullish(),
					middleName: text.nullish(),
					lastName: text.nullish(),
					suffix: z.json().nullish(),
					gender: text.nullish(),
					isPrimary: flag.nullish(),
					canBePrimary: flag.nullish(),
					isSecondary: flag.nullish(),
					canBeSecondary: flag.nullish(),
					birthMonth: z.union([z.number(), text]).nullish(),
					birthDay: z.union([z.number(), text]).nullish(),
					birthYear: z.union([z.number(), text]).nullish(),
					birthDate: text.nullish(),
					approximateAge: z.union([z.number(), text]).nullish(),
					isDeceased: flag.nullish(),
					passion: text.nullish(),
					avatarUrl: text.nullish(),
					contactMethods: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								type: text.nullish(),
								value: text.nullish(),
								isOptedIn: flag.nullish(),
								isPrimary: flag.nullish(),
								canBePrimary: flag.nullish(),
								isArchived: flag.nullish(),
							}),
						)
						.nullish(),
					createDateTimeUtc: text.nullish(),
					modifiedDateTimeUtc: text.nullish(),
					customFields: z
						.array(
							z.looseObject({
								name: text.nullish(),
								value: text.nullish(),
								displayName: text.nullish(),
							}),
						)
						.nullish(),
					customCollections: z
						.array(
							z.looseObject({
								customCollectionId: identifier.nullish(),
								customCollectionName: text.nullish(),
								collectionInstanceId: identifier.nullish(),
								fields: z
									.array(
										z.looseObject({
											name: text.nullish(),
											value: text.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		contactGiftsUrl: text.nullish(),
		contactPassthroughGiftsUrl: text.nullish(),
		contactPlannedGiftsUrl: text.nullish(),
		contactRecurringGiftsUrl: text.nullish(),
		contactImportantNotesUrl: text.nullish(),
		contactNotesUrl: text.nullish(),
		contactTagsUrl: text.nullish(),
		contactRelationshipsUrl: text.nullish(),
		primaryAvatarUrl: text.nullish(),
		contactReferences: z
			.array(
				z.looseObject({ source: text.nullish(), id: identifier.nullish() }),
			)
			.nullish(),
		originSegmentId: identifier.nullish(),
		originSegment: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		tags: z.array(text.nullable()).nullish(),
		organizationGroups: z.array(text.nullable()).nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
		customCollections: z
			.array(
				z.looseObject({
					customCollectionId: identifier.nullish(),
					customCollectionName: text.nullish(),
					collectionInstanceId: identifier.nullish(),
					fields: z
						.array(
							z.looseObject({ name: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.replace': z.looseObject({
		isCurrentUserFollowing: flag.nullish(),
		id: identifier,
		contactType: text.nullish(),
		isPrivate: flag.nullish(),
		name: text.nullish(),
		informalName: text.nullish(),
		description: text.nullish(),
		website: z.json().nullish(),
		maritalStatus: text.nullish(),
		anniversaryMonth: z.json().nullish(),
		anniversaryDay: z.json().nullish(),
		anniversaryYear: z.json().nullish(),
		mergedIntoContactId: z.json().nullish(),
		address: z
			.looseObject({
				id: identifier.nullish(),
				label: text.nullish(),
				address1: text.nullish(),
				address2: z.json().nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postal: text.nullish(),
				country: text.nullish(),
				isPrimary: flag.nullish(),
				canBePrimary: flag.nullish(),
				startMonth: z.json().nullish(),
				startDay: z.json().nullish(),
				endMonth: z.json().nullish(),
				endDay: z.json().nullish(),
			})
			.nullish(),
		giftAskAmount: text.nullish(),
		giftAskType: text.nullish(),
		lifeToDateGiving: text.nullish(),
		yearToDateGiving: text.nullish(),
		lastGiftAmount: text.nullish(),
		lastGiftDate: text.nullish(),
		financialScore: z.union([z.number(), text]).nullish(),
		contactIndividuals: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					contactId: identifier.nullish(),
					prefix: text.nullish(),
					firstName: text.nullish(),
					middleName: text.nullish(),
					lastName: text.nullish(),
					suffix: z.json().nullish(),
					gender: text.nullish(),
					isPrimary: flag.nullish(),
					canBePrimary: flag.nullish(),
					isSecondary: flag.nullish(),
					canBeSecondary: flag.nullish(),
					birthMonth: z.union([z.number(), text]).nullish(),
					birthDay: z.union([z.number(), text]).nullish(),
					birthYear: z.union([z.number(), text]).nullish(),
					birthDate: text.nullish(),
					approximateAge: z.union([z.number(), text]).nullish(),
					isDeceased: flag.nullish(),
					passion: text.nullish(),
					avatarUrl: text.nullish(),
					contactMethods: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								type: text.nullish(),
								value: text.nullish(),
								isOptedIn: flag.nullish(),
								isPrimary: flag.nullish(),
								canBePrimary: flag.nullish(),
								isArchived: flag.nullish(),
							}),
						)
						.nullish(),
					createDateTimeUtc: text.nullish(),
					modifiedDateTimeUtc: text.nullish(),
					customFields: z
						.array(
							z.looseObject({
								name: text.nullish(),
								value: text.nullish(),
								displayName: text.nullish(),
							}),
						)
						.nullish(),
					customCollections: z
						.array(
							z.looseObject({
								customCollectionId: identifier.nullish(),
								customCollectionName: text.nullish(),
								collectionInstanceId: identifier.nullish(),
								fields: z
									.array(
										z.looseObject({
											name: text.nullish(),
											value: text.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		contactGiftsUrl: text.nullish(),
		contactPassthroughGiftsUrl: text.nullish(),
		contactPlannedGiftsUrl: text.nullish(),
		contactRecurringGiftsUrl: text.nullish(),
		contactImportantNotesUrl: text.nullish(),
		contactNotesUrl: text.nullish(),
		contactTagsUrl: text.nullish(),
		contactRelationshipsUrl: text.nullish(),
		primaryAvatarUrl: text.nullish(),
		contactReferences: z
			.array(
				z.looseObject({ source: text.nullish(), id: identifier.nullish() }),
			)
			.nullish(),
		originSegmentId: identifier.nullish(),
		originSegment: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		tags: z.array(text.nullable()).nullish(),
		organizationGroups: z.array(text.nullable()).nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
		customCollections: z
			.array(
				z.looseObject({
					customCollectionId: identifier.nullish(),
					customCollectionName: text.nullish(),
					collectionInstanceId: identifier.nullish(),
					fields: z
						.array(
							z.looseObject({ name: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.update': custom,
	'contacts.getByReference': z.looseObject({
		isCurrentUserFollowing: flag.nullish(),
		id: identifier,
		contactType: text.nullish(),
		isPrivate: flag.nullish(),
		name: text.nullish(),
		informalName: text.nullish(),
		description: text.nullish(),
		website: z.json().nullish(),
		maritalStatus: text.nullish(),
		anniversaryMonth: z.json().nullish(),
		anniversaryDay: z.json().nullish(),
		anniversaryYear: z.json().nullish(),
		mergedIntoContactId: z.json().nullish(),
		address: z
			.looseObject({
				id: identifier.nullish(),
				label: text.nullish(),
				address1: text.nullish(),
				address2: z.json().nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postal: text.nullish(),
				country: text.nullish(),
				isPrimary: flag.nullish(),
				canBePrimary: flag.nullish(),
				startMonth: z.json().nullish(),
				startDay: z.json().nullish(),
				endMonth: z.json().nullish(),
				endDay: z.json().nullish(),
			})
			.nullish(),
		giftAskAmount: text.nullish(),
		giftAskType: text.nullish(),
		lifeToDateGiving: text.nullish(),
		yearToDateGiving: text.nullish(),
		lastGiftAmount: text.nullish(),
		lastGiftDate: text.nullish(),
		financialScore: z.union([z.number(), text]).nullish(),
		contactIndividuals: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					contactId: identifier.nullish(),
					prefix: text.nullish(),
					firstName: text.nullish(),
					middleName: text.nullish(),
					lastName: text.nullish(),
					suffix: z.json().nullish(),
					gender: text.nullish(),
					isPrimary: flag.nullish(),
					canBePrimary: flag.nullish(),
					isSecondary: flag.nullish(),
					canBeSecondary: flag.nullish(),
					birthMonth: z.union([z.number(), text]).nullish(),
					birthDay: z.union([z.number(), text]).nullish(),
					birthYear: z.union([z.number(), text]).nullish(),
					birthDate: text.nullish(),
					approximateAge: z.union([z.number(), text]).nullish(),
					isDeceased: flag.nullish(),
					passion: text.nullish(),
					avatarUrl: text.nullish(),
					contactMethods: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								type: text.nullish(),
								value: text.nullish(),
								isOptedIn: flag.nullish(),
								isPrimary: flag.nullish(),
								canBePrimary: flag.nullish(),
								isArchived: flag.nullish(),
							}),
						)
						.nullish(),
					createDateTimeUtc: text.nullish(),
					modifiedDateTimeUtc: text.nullish(),
					customFields: z
						.array(
							z.looseObject({
								name: text.nullish(),
								value: text.nullish(),
								displayName: text.nullish(),
							}),
						)
						.nullish(),
					customCollections: z
						.array(
							z.looseObject({
								customCollectionId: identifier.nullish(),
								customCollectionName: text.nullish(),
								collectionInstanceId: identifier.nullish(),
								fields: z
									.array(
										z.looseObject({
											name: text.nullish(),
											value: text.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		contactGiftsUrl: text.nullish(),
		contactPassthroughGiftsUrl: text.nullish(),
		contactPlannedGiftsUrl: text.nullish(),
		contactRecurringGiftsUrl: text.nullish(),
		contactImportantNotesUrl: text.nullish(),
		contactNotesUrl: text.nullish(),
		contactTagsUrl: text.nullish(),
		contactRelationshipsUrl: text.nullish(),
		primaryAvatarUrl: text.nullish(),
		contactReferences: z
			.array(
				z.looseObject({ source: text.nullish(), id: identifier.nullish() }),
			)
			.nullish(),
		originSegmentId: identifier.nullish(),
		originSegment: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		tags: z.array(text.nullable()).nullish(),
		organizationGroups: z.array(text.nullable()).nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
		customCollections: z
			.array(
				z.looseObject({
					customCollectionId: identifier.nullish(),
					customCollectionName: text.nullish(),
					collectionInstanceId: identifier.nullish(),
					fields: z
						.array(
							z.looseObject({ name: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.listByTag': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				contactType: text.nullish(),
				contactName: text.nullish(),
				address: text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				contactViewUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contacts.find': z.looseObject({
		id: identifier,
		contactType: text.nullish(),
		isPrivate: flag.nullish(),
		name: text.nullish(),
		informalName: text.nullish(),
		description: text.nullish(),
		website: z.json().nullish(),
		maritalStatus: text.nullish(),
		anniversaryMonth: z.json().nullish(),
		anniversaryDay: z.json().nullish(),
		anniversaryYear: z.json().nullish(),
		mergedIntoContactId: z.json().nullish(),
		address: z
			.looseObject({
				id: identifier.nullish(),
				label: text.nullish(),
				address1: text.nullish(),
				address2: z.json().nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postal: text.nullish(),
				country: text.nullish(),
				isPrimary: flag.nullish(),
				canBePrimary: flag.nullish(),
				startMonth: z.json().nullish(),
				startDay: z.json().nullish(),
				endMonth: z.json().nullish(),
				endDay: z.json().nullish(),
			})
			.nullish(),
		giftAskAmount: text.nullish(),
		giftAskType: text.nullish(),
		lifeToDateGiving: text.nullish(),
		yearToDateGiving: text.nullish(),
		lastGiftAmount: text.nullish(),
		lastGiftDate: text.nullish(),
		financialScore: z.union([z.number(), text]).nullish(),
		contactIndividuals: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					contactId: identifier.nullish(),
					prefix: text.nullish(),
					firstName: text.nullish(),
					middleName: text.nullish(),
					lastName: text.nullish(),
					suffix: z.json().nullish(),
					gender: text.nullish(),
					isPrimary: flag.nullish(),
					canBePrimary: flag.nullish(),
					isSecondary: flag.nullish(),
					canBeSecondary: flag.nullish(),
					birthMonth: z.union([z.number(), text]).nullish(),
					birthDay: z.union([z.number(), text]).nullish(),
					birthYear: z.union([z.number(), text]).nullish(),
					birthDate: text.nullish(),
					approximateAge: z.union([z.number(), text]).nullish(),
					isDeceased: flag.nullish(),
					passion: text.nullish(),
					avatarUrl: text.nullish(),
					contactMethods: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								type: text.nullish(),
								value: text.nullish(),
								isOptedIn: flag.nullish(),
								isPrimary: flag.nullish(),
								canBePrimary: flag.nullish(),
								isArchived: flag.nullish(),
							}),
						)
						.nullish(),
					createDateTimeUtc: text.nullish(),
					modifiedDateTimeUtc: text.nullish(),
					customFields: z
						.array(
							z.looseObject({
								name: text.nullish(),
								value: text.nullish(),
								displayName: text.nullish(),
							}),
						)
						.nullish(),
					customCollections: z
						.array(
							z.looseObject({
								customCollectionId: identifier.nullish(),
								customCollectionName: text.nullish(),
								collectionInstanceId: identifier.nullish(),
								fields: z
									.array(
										z.looseObject({
											name: text.nullish(),
											value: text.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		contactGiftsUrl: text.nullish(),
		contactPassthroughGiftsUrl: text.nullish(),
		contactPlannedGiftsUrl: text.nullish(),
		contactRecurringGiftsUrl: text.nullish(),
		contactImportantNotesUrl: text.nullish(),
		contactNotesUrl: text.nullish(),
		contactTagsUrl: text.nullish(),
		contactRelationshipsUrl: text.nullish(),
		primaryAvatarUrl: text.nullish(),
		contactReferences: z
			.array(
				z.looseObject({ source: text.nullish(), id: identifier.nullish() }),
			)
			.nullish(),
		originSegmentId: identifier.nullish(),
		originSegment: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		tags: z.array(text.nullable()).nullish(),
		organizationGroups: z.array(text.nullable()).nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
		customCollections: z
			.array(
				z.looseObject({
					customCollectionId: identifier.nullish(),
					customCollectionName: text.nullish(),
					collectionInstanceId: identifier.nullish(),
					fields: z
						.array(
							z.looseObject({ name: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.search': z.looseObject({
		list: z.array(
			z.looseObject({
				individualId: identifier.nullish(),
				name: text.nullish(),
				id: identifier.nullish(),
				contactType: text.nullish(),
				contactName: text.nullish(),
				address: text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				contactViewUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contacts.listNearby': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: text.nullish(),
			address: text.nullish(),
			lifeToDateGiving: text.nullish(),
			contactViewUrl: text.nullish(),
			latitude: z.union([z.number(), text]).nullish(),
			longitude: z.union([z.number(), text]).nullish(),
		}),
	),
	'contacts.listFollowedActivity': z.looseObject({
		list: z.array(
			z.looseObject({
				contactId: identifier.nullish(),
				contactName: text.nullish(),
				activity: text.nullish(),
				contactViewUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contacts.listFollowed': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				contactType: text.nullish(),
				contactName: text.nullish(),
				address: text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				contactViewUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contacts.create': z.looseObject({
		id: identifier,
		contactType: text.nullish(),
		isPrivate: flag.nullish(),
		name: text.nullish(),
		informalName: text.nullish(),
		description: z.json().nullish(),
		website: z.json().nullish(),
		maritalStatus: z.json().nullish(),
		anniversaryMonth: z.json().nullish(),
		anniversaryDay: z.json().nullish(),
		anniversaryYear: z.json().nullish(),
		mergedIntoContactId: z.json().nullish(),
		address: z
			.looseObject({
				id: identifier.nullish(),
				label: text.nullish(),
				address1: text.nullish(),
				address2: z.json().nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postal: text.nullish(),
				country: text.nullish(),
				isPrimary: flag.nullish(),
				canBePrimary: flag.nullish(),
				startMonth: z.json().nullish(),
				startDay: z.json().nullish(),
				endMonth: z.json().nullish(),
				endDay: z.json().nullish(),
			})
			.nullish(),
		giftAskAmount: z.json().nullish(),
		giftAskType: z.json().nullish(),
		lifeToDateGiving: text.nullish(),
		yearToDateGiving: text.nullish(),
		lastGiftAmount: text.nullish(),
		lastGiftDate: z.json().nullish(),
		financialScore: z.json().nullish(),
		contactIndividuals: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					contactId: identifier.nullish(),
					prefix: text.nullish(),
					firstName: text.nullish(),
					middleName: z.json().nullish(),
					lastName: text.nullish(),
					suffix: z.json().nullish(),
					gender: text.nullish(),
					isPrimary: flag.nullish(),
					canBePrimary: flag.nullish(),
					isSecondary: flag.nullish(),
					canBeSecondary: flag.nullish(),
					birthMonth: z.union([z.number(), text]).nullish(),
					birthDay: z.union([z.number(), text]).nullish(),
					birthYear: z.union([z.number(), text]).nullish(),
					birthDate: text.nullish(),
					approximateAge: z.union([z.number(), text]).nullish(),
					isDeceased: flag.nullish(),
					passion: z.json().nullish(),
					avatarUrl: text.nullish(),
					contactMethods: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								type: text.nullish(),
								value: text.nullish(),
								isOptedIn: flag.nullish(),
								isPrimary: flag.nullish(),
								canBePrimary: flag.nullish(),
								isArchived: flag.nullish(),
							}),
						)
						.nullish(),
					createDateTimeUtc: text.nullish(),
					modifiedDateTimeUtc: text.nullish(),
					customFields: z
						.array(
							z.looseObject({
								name: text.nullish(),
								value: text.nullish(),
								displayName: text.nullish(),
							}),
						)
						.nullish(),
					customCollections: z
						.array(
							z.looseObject({
								customCollectionId: identifier.nullish(),
								customCollectionName: text.nullish(),
								collectionInstanceId: identifier.nullish(),
								fields: z
									.array(
										z.looseObject({
											name: text.nullish(),
											value: text.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		contactGiftsUrl: text.nullish(),
		contactPassthroughGiftsUrl: text.nullish(),
		contactPlannedGiftsUrl: text.nullish(),
		contactRecurringGiftsUrl: text.nullish(),
		contactImportantNotesUrl: text.nullish(),
		contactNotesUrl: text.nullish(),
		contactTagsUrl: text.nullish(),
		contactRelationshipsUrl: text.nullish(),
		primaryAvatarUrl: text.nullish(),
		contactReferences: z
			.array(
				z.looseObject({ source: text.nullish(), id: identifier.nullish() }),
			)
			.nullish(),
		originSegmentId: z.json().nullish(),
		originSegment: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		tags: z.array(text.nullable()).nullish(),
		organizationGroups: z.array(text.nullable()).nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
		customCollections: z
			.array(
				z.looseObject({
					customCollectionId: identifier.nullish(),
					customCollectionName: text.nullish(),
					collectionInstanceId: identifier.nullish(),
					fields: z
						.array(
							z.looseObject({ name: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.updateMany': z.null(),
	'contacts.archive': z.null(),
	'contacts.unarchive': custom,
	'contacts.toggleFollow': z.null(),
	'contacts.listCustomCollections': z.array(
		z.looseObject({
			id: identifier.nullish(),
			entityType: text.nullish(),
			name: text.nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
			fields: z
				.array(
					z.looseObject({
						dataType: text.nullish(),
						name: text.nullish(),
						displayName: text.nullish(),
						required: flag.nullish(),
						options: z.array(text.nullable()).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'contacts.addCollection': z.looseObject({
		customCollectionId: identifier.nullish(),
		customCollectionName: text.nullish(),
		collectionInstanceId: identifier.nullish(),
		fields: z
			.array(z.looseObject({ name: text.nullish(), value: text.nullish() }))
			.nullish(),
	}),
	'contacts.replaceCollection': z.looseObject({
		customCollectionId: identifier.nullish(),
		customCollectionName: text.nullish(),
		collectionInstanceId: identifier.nullish(),
		fields: z
			.array(z.looseObject({ name: text.nullish(), value: text.nullish() }))
			.nullish(),
	}),
	'contacts.removeCollection': z.null(),
	'contacts.createTransaction': z.null(),
	'contacts.createImport': z.null(),
	'contacts.listPrefixes': z.array(text.nullable()),
	'contacts.listTypes': z.array(
		z.looseObject({ parentType: text.nullish(), type: text.nullish() }),
	),
	'contacts.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'contacts.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				contactType: text.nullish(),
				contactName: text.nullish(),
				address: text.nullish(),
				email: text.nullish(),
				phone: text.nullish(),
				contactViewUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contacts.queryFull': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactType: text.nullish(),
				isPrivate: flag.nullish(),
				name: text.nullish(),
				informalName: text.nullish(),
				description: text.nullish(),
				website: z.json().nullish(),
				maritalStatus: text.nullish(),
				anniversaryMonth: z.json().nullish(),
				anniversaryDay: z.json().nullish(),
				anniversaryYear: z.json().nullish(),
				mergedIntoContactId: z.json().nullish(),
				address: z
					.looseObject({
						id: identifier.nullish(),
						label: text.nullish(),
						address1: text.nullish(),
						address2: z.json().nullish(),
						city: text.nullish(),
						state: text.nullish(),
						postal: text.nullish(),
						country: text.nullish(),
						isPrimary: flag.nullish(),
						canBePrimary: flag.nullish(),
						startMonth: z.json().nullish(),
						startDay: z.json().nullish(),
						endMonth: z.json().nullish(),
						endDay: z.json().nullish(),
					})
					.nullish(),
				giftAskAmount: text.nullish(),
				giftAskType: text.nullish(),
				lifeToDateGiving: text.nullish(),
				yearToDateGiving: text.nullish(),
				lastGiftAmount: text.nullish(),
				lastGiftDate: text.nullish(),
				financialScore: z.union([z.number(), text]).nullish(),
				contactIndividuals: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							contactId: identifier.nullish(),
							prefix: text.nullish(),
							firstName: text.nullish(),
							middleName: text.nullish(),
							lastName: text.nullish(),
							suffix: z.json().nullish(),
							gender: text.nullish(),
							isPrimary: flag.nullish(),
							canBePrimary: flag.nullish(),
							isSecondary: flag.nullish(),
							canBeSecondary: flag.nullish(),
							birthMonth: z.union([z.number(), text]).nullish(),
							birthDay: z.union([z.number(), text]).nullish(),
							birthYear: z.union([z.number(), text]).nullish(),
							birthDate: text.nullish(),
							approximateAge: z.union([z.number(), text]).nullish(),
							isDeceased: flag.nullish(),
							passion: text.nullish(),
							avatarUrl: text.nullish(),
							contactMethods: z
								.array(
									z.looseObject({
										id: identifier.nullish(),
										type: text.nullish(),
										value: text.nullish(),
										isOptedIn: flag.nullish(),
										isPrimary: flag.nullish(),
										canBePrimary: flag.nullish(),
										isArchived: flag.nullish(),
									}),
								)
								.nullish(),
							createDateTimeUtc: text.nullish(),
							modifiedDateTimeUtc: text.nullish(),
							customFields: z
								.array(
									z.looseObject({
										name: text.nullish(),
										value: text.nullish(),
										displayName: text.nullish(),
									}),
								)
								.nullish(),
							customCollections: z
								.array(
									z.looseObject({
										customCollectionId: identifier.nullish(),
										customCollectionName: text.nullish(),
										collectionInstanceId: identifier.nullish(),
										fields: z.array(z.json()).nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				contactGiftsUrl: text.nullish(),
				contactPassthroughGiftsUrl: text.nullish(),
				contactPlannedGiftsUrl: text.nullish(),
				contactRecurringGiftsUrl: text.nullish(),
				contactImportantNotesUrl: text.nullish(),
				contactNotesUrl: text.nullish(),
				contactTagsUrl: text.nullish(),
				contactRelationshipsUrl: text.nullish(),
				primaryAvatarUrl: text.nullish(),
				contactReferences: z
					.array(
						z.looseObject({ source: text.nullish(), id: identifier.nullish() }),
					)
					.nullish(),
				originSegmentId: identifier.nullish(),
				originSegment: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				tags: z.array(text.nullable()).nullish(),
				organizationGroups: z.array(text.nullable()).nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
				customCollections: z
					.array(
						z.looseObject({
							customCollectionId: identifier.nullish(),
							customCollectionName: text.nullish(),
							collectionInstanceId: identifier.nullish(),
							fields: z
								.array(
									z.looseObject({
										name: text.nullish(),
										value: text.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contacts.listReceipts': undocumented,
	'contacts.getReceipt': undocumented,
	'individuals.listByContact': z.array(
		z.looseObject({
			id: identifier.nullish(),
			contactId: identifier.nullish(),
			prefix: text.nullish(),
			firstName: text.nullish(),
			middleName: text.nullish(),
			lastName: text.nullish(),
			suffix: z.json().nullish(),
			gender: text.nullish(),
			isPrimary: flag.nullish(),
			canBePrimary: flag.nullish(),
			isSecondary: flag.nullish(),
			canBeSecondary: flag.nullish(),
			birthMonth: z.union([z.number(), text]).nullish(),
			birthDay: z.union([z.number(), text]).nullish(),
			birthYear: z.union([z.number(), text]).nullish(),
			birthDate: text.nullish(),
			approximateAge: z.union([z.number(), text]).nullish(),
			isDeceased: flag.nullish(),
			passion: text.nullish(),
			isGloballyUnsubscribed: flag.nullish(),
			avatarUrl: text.nullish(),
			contactMethods: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						type: text.nullish(),
						value: text.nullish(),
						isOptedIn: flag.nullish(),
						isPrimary: flag.nullish(),
						canBePrimary: flag.nullish(),
						isArchived: flag.nullish(),
					}),
				)
				.nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
			customFields: z
				.array(
					z.looseObject({
						name: text.nullish(),
						value: text.nullish(),
						displayName: text.nullish(),
					}),
				)
				.nullish(),
			customCollections: z
				.array(
					z.looseObject({
						customCollectionId: identifier.nullish(),
						customCollectionName: text.nullish(),
						collectionInstanceId: identifier.nullish(),
						fields: z
							.array(
								z.looseObject({ name: text.nullish(), value: text.nullish() }),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'individuals.get': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		prefix: text.nullish(),
		firstName: text.nullish(),
		middleName: text.nullish(),
		lastName: text.nullish(),
		suffix: z.json().nullish(),
		gender: text.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		isSecondary: flag.nullish(),
		canBeSecondary: flag.nullish(),
		birthMonth: z.union([z.number(), text]).nullish(),
		birthDay: z.union([z.number(), text]).nullish(),
		birthYear: z.union([z.number(), text]).nullish(),
		birthDate: text.nullish(),
		approximateAge: z.union([z.number(), text]).nullish(),
		isDeceased: flag.nullish(),
		passion: text.nullish(),
		isGloballyUnsubscribed: flag.nullish(),
		avatarUrl: text.nullish(),
		contactMethods: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					isOptedIn: flag.nullish(),
					isPrimary: flag.nullish(),
					canBePrimary: flag.nullish(),
					isArchived: flag.nullish(),
				}),
			)
			.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
		customCollections: z
			.array(
				z.looseObject({
					customCollectionId: identifier.nullish(),
					customCollectionName: text.nullish(),
					collectionInstanceId: identifier.nullish(),
					fields: z
						.array(
							z.looseObject({ name: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'individuals.replace': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		prefix: text.nullish(),
		firstName: text.nullish(),
		middleName: text.nullish(),
		lastName: text.nullish(),
		suffix: z.json().nullish(),
		gender: text.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		isSecondary: flag.nullish(),
		canBeSecondary: flag.nullish(),
		birthMonth: z.union([z.number(), text]).nullish(),
		birthDay: z.union([z.number(), text]).nullish(),
		birthYear: z.union([z.number(), text]).nullish(),
		birthDate: text.nullish(),
		approximateAge: z.union([z.number(), text]).nullish(),
		isDeceased: flag.nullish(),
		deceasedDate: z.json().nullish(),
		passion: text.nullish(),
		isGloballyUnsubscribed: flag.nullish(),
		avatarUrl: text.nullish(),
		contactMethods: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					isOptedIn: flag.nullish(),
					isPrimary: flag.nullish(),
					canBePrimary: flag.nullish(),
					isArchived: flag.nullish(),
				}),
			)
			.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
		customCollections: z
			.array(
				z.looseObject({
					customCollectionId: identifier.nullish(),
					customCollectionName: text.nullish(),
					collectionInstanceId: identifier.nullish(),
					fields: z
						.array(
							z.looseObject({ name: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'individuals.remove': z.null(),
	'individuals.find': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		prefix: text.nullish(),
		firstName: text.nullish(),
		middleName: text.nullish(),
		lastName: text.nullish(),
		suffix: z.json().nullish(),
		gender: text.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		isSecondary: flag.nullish(),
		canBeSecondary: flag.nullish(),
		birthMonth: z.union([z.number(), text]).nullish(),
		birthDay: z.union([z.number(), text]).nullish(),
		birthYear: z.union([z.number(), text]).nullish(),
		birthDate: text.nullish(),
		approximateAge: z.union([z.number(), text]).nullish(),
		isDeceased: flag.nullish(),
		passion: text.nullish(),
		isGloballyUnsubscribed: flag.nullish(),
		avatarUrl: text.nullish(),
		contactMethods: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					isOptedIn: flag.nullish(),
					isPrimary: flag.nullish(),
					canBePrimary: flag.nullish(),
					isArchived: flag.nullish(),
				}),
			)
			.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
		customCollections: z
			.array(
				z.looseObject({
					customCollectionId: identifier.nullish(),
					customCollectionName: text.nullish(),
					collectionInstanceId: identifier.nullish(),
					fields: z
						.array(
							z.looseObject({ name: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'individuals.create': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		prefix: text.nullish(),
		firstName: text.nullish(),
		middleName: text.nullish(),
		lastName: text.nullish(),
		suffix: z.json().nullish(),
		gender: text.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		isSecondary: flag.nullish(),
		canBeSecondary: flag.nullish(),
		birthMonth: z.union([z.number(), text]).nullish(),
		birthDay: z.union([z.number(), text]).nullish(),
		birthYear: z.union([z.number(), text]).nullish(),
		birthDate: text.nullish(),
		approximateAge: z.union([z.number(), text]).nullish(),
		isDeceased: flag.nullish(),
		passion: text.nullish(),
		isGloballyUnsubscribed: flag.nullish(),
		avatarUrl: text.nullish(),
		contactMethods: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					isOptedIn: flag.nullish(),
					isPrimary: flag.nullish(),
					canBePrimary: flag.nullish(),
					isArchived: flag.nullish(),
				}),
			)
			.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
		customCollections: z
			.array(
				z.looseObject({
					customCollectionId: identifier.nullish(),
					customCollectionName: text.nullish(),
					collectionInstanceId: identifier.nullish(),
					fields: z
						.array(
							z.looseObject({ name: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'individuals.listCustomCollections': z.array(
		z.looseObject({
			id: identifier.nullish(),
			entityType: text.nullish(),
			name: text.nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
			fields: z
				.array(
					z.looseObject({
						dataType: text.nullish(),
						name: text.nullish(),
						displayName: text.nullish(),
						required: flag.nullish(),
						options: z.array(text.nullable()).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'individuals.addCollection': z.looseObject({
		customCollectionId: identifier.nullish(),
		customCollectionName: text.nullish(),
		collectionInstanceId: identifier.nullish(),
		fields: z
			.array(z.looseObject({ name: text.nullish(), value: text.nullish() }))
			.nullish(),
	}),
	'individuals.replaceCollection': z.looseObject({
		customCollectionId: identifier.nullish(),
		customCollectionName: text.nullish(),
		collectionInstanceId: identifier.nullish(),
		fields: z
			.array(z.looseObject({ name: text.nullish(), value: text.nullish() }))
			.nullish(),
	}),
	'individuals.removeCollection': z.null(),
	'individuals.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'individuals.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'individuals.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				prefix: text.nullish(),
				firstName: text.nullish(),
				middleName: text.nullish(),
				lastName: text.nullish(),
				suffix: z.json().nullish(),
				gender: text.nullish(),
				isPrimary: flag.nullish(),
				canBePrimary: flag.nullish(),
				isSecondary: flag.nullish(),
				canBeSecondary: flag.nullish(),
				birthMonth: z.union([z.number(), text]).nullish(),
				birthDay: z.union([z.number(), text]).nullish(),
				birthYear: z.union([z.number(), text]).nullish(),
				birthDate: text.nullish(),
				approximateAge: z.union([z.number(), text]).nullish(),
				isDeceased: flag.nullish(),
				passion: text.nullish(),
				isGloballyUnsubscribed: flag.nullish(),
				avatarUrl: text.nullish(),
				contactMethods: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							type: text.nullish(),
							value: text.nullish(),
							isOptedIn: flag.nullish(),
							isPrimary: flag.nullish(),
							canBePrimary: flag.nullish(),
							isArchived: flag.nullish(),
						}),
					)
					.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
				customCollections: z
					.array(
						z.looseObject({
							customCollectionId: identifier.nullish(),
							customCollectionName: text.nullish(),
							collectionInstanceId: identifier.nullish(),
							fields: z
								.array(
									z.looseObject({
										name: text.nullish(),
										value: text.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'savedQueries.list': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				queryType: text.nullish(),
				isPrivate: flag.nullish(),
				isBestPractice: flag.nullish(),
				selectedResultFields: z.array(text.nullable()).nullish(),
				createdDateTimeUtc: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				lastExecutionUtc: text.nullish(),
				lastResultCount: z.union([z.number(), text]).nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'savedQueries.run': z.looseObject({
		fields: z.array(text.nullable()).nullish(),
		list: z.array(
			z.looseObject({
				item: z
					.looseObject({
						id: identifier.nullish(),
						contactId: identifier.nullish(),
						firstName: text.nullish(),
						lastName: text.nullish(),
						isPrimary: flag.nullish(),
						contactMethods: z
							.array(
								z.looseObject({
									id: identifier.nullish(),
									type: text.nullish(),
									value: text.nullish(),
									isOptedIn: flag.nullish(),
									isPrimary: flag.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				values: z.array(z.union([z.number(), text]).nullable()).nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'individuals.listEmailLists': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				isSubscribed: flag.nullish(),
				unsubscribeReason: text.nullish(),
				unsubscribeType: text.nullish(),
				unsubscribeDateTimeUtc: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'addresses.listByContact': z.array(
		z.looseObject({
			id: identifier.nullish(),
			label: text.nullish(),
			address1: text.nullish(),
			address2: z.json().nullish(),
			city: text.nullish(),
			state: text.nullish(),
			postal: text.nullish(),
			country: text.nullish(),
			isPrimary: flag.nullish(),
			canBePrimary: flag.nullish(),
			startMonth: z.json().nullish(),
			startDay: z.json().nullish(),
			endMonth: z.json().nullish(),
			endDay: z.json().nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'addresses.get': z.looseObject({
		id: identifier,
		label: text.nullish(),
		address1: text.nullish(),
		address2: z.json().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		postal: text.nullish(),
		country: text.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		startMonth: z.json().nullish(),
		startDay: z.json().nullish(),
		endMonth: z.json().nullish(),
		endDay: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'addresses.replace': z.looseObject({
		id: identifier,
		label: text.nullish(),
		address1: text.nullish(),
		address2: z.json().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		postal: text.nullish(),
		country: text.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		startMonth: z.json().nullish(),
		startDay: z.json().nullish(),
		endMonth: z.json().nullish(),
		endDay: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'addresses.remove': z.null(),
	'addresses.create': z.looseObject({
		id: identifier,
		label: text.nullish(),
		address1: text.nullish(),
		address2: z.json().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		postal: text.nullish(),
		country: text.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		startMonth: z.json().nullish(),
		startDay: z.json().nullish(),
		endMonth: z.json().nullish(),
		endDay: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'addresses.archive': z.null(),
	'addresses.unarchive': z.null(),
	'contactMethods.listTypes': z.array(text.nullable()),
	'contactMethods.listRelatedTypes': z.array(text.nullable()),
	'contactMethods.get': z.looseObject({
		id: identifier,
		type: text.nullish(),
		value: text.nullish(),
		isOptedIn: flag.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		isArchived: flag.nullish(),
	}),
	'contactMethods.replace': z.looseObject({
		id: identifier,
		type: text.nullish(),
		value: text.nullish(),
		isOptedIn: flag.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		isArchived: flag.nullish(),
	}),
	'contactMethods.remove': z.null(),
	'contactMethods.create': z.looseObject({
		id: identifier,
		type: text.nullish(),
		value: text.nullish(),
		isOptedIn: flag.nullish(),
		isPrimary: flag.nullish(),
		canBePrimary: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		isArchived: flag.nullish(),
	}),
	'contactMethods.archive': z.null(),
	'contactMethods.unarchive': z.null(),
	'contactNotes.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				timeSpent: z.union([z.number(), text]).nullish(),
				contactId: identifier.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				createdByUserId: identifier.nullish(),
				createdByUserEmail: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				noteDate: text.nullish(),
				type: text.nullish(),
				note: text.nullish(),
				important: flag.nullish(),
				isPrivate: flag.nullish(),
				createdByAvatarUrl: text.nullish(),
				reminder: z
					.looseObject({
						id: identifier.nullish(),
						message: text.nullish(),
						targetDate: text.nullish(),
						targetResolutionDateUtc: text.nullish(),
						contactId: identifier.nullish(),
						contactViewUrl: text.nullish(),
						contactDisplayName: text.nullish(),
						contactAvatarUrl: text.nullish(),
						reminderType: text.nullish(),
						reminderTypeDisplayName: text.nullish(),
						taskStatus: text.nullish(),
						taskStatusDisplayName: text.nullish(),
						completeUrl: text.nullish(),
						dismissUrl: text.nullish(),
						description: text.nullish(),
						hasContact: flag.nullish(),
						isPastDue: flag.nullish(),
						isUnresolved: flag.nullish(),
						canComplete: flag.nullish(),
						completeActionName: text.nullish(),
						canCompleteWithNote: flag.nullish(),
						owner: text.nullish(),
						ownerAvatarUrl: text.nullish(),
					})
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contactNotes.listImportantByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				timeSpent: z.union([z.number(), text]).nullish(),
				contactId: identifier.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				createdByUserId: identifier.nullish(),
				createdByUserEmail: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				noteDate: text.nullish(),
				type: text.nullish(),
				note: text.nullish(),
				important: flag.nullish(),
				isPrivate: flag.nullish(),
				createdByAvatarUrl: text.nullish(),
				reminder: z
					.looseObject({
						id: identifier.nullish(),
						message: text.nullish(),
						targetDate: text.nullish(),
						targetResolutionDateUtc: text.nullish(),
						contactId: identifier.nullish(),
						contactViewUrl: text.nullish(),
						contactDisplayName: text.nullish(),
						contactAvatarUrl: text.nullish(),
						reminderType: text.nullish(),
						reminderTypeDisplayName: text.nullish(),
						taskStatus: text.nullish(),
						taskStatusDisplayName: text.nullish(),
						completeUrl: text.nullish(),
						dismissUrl: text.nullish(),
						description: text.nullish(),
						hasContact: flag.nullish(),
						isPastDue: flag.nullish(),
						isUnresolved: flag.nullish(),
						canComplete: flag.nullish(),
						completeActionName: text.nullish(),
						canCompleteWithNote: flag.nullish(),
						owner: text.nullish(),
						ownerAvatarUrl: text.nullish(),
					})
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contactNotes.get': z.looseObject({
		id: identifier,
		timeSpent: z.union([z.number(), text]).nullish(),
		contactId: identifier.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		createdByUserId: identifier.nullish(),
		createdByUserEmail: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		noteDate: text.nullish(),
		type: text.nullish(),
		note: text.nullish(),
		important: flag.nullish(),
		isPrivate: flag.nullish(),
		createdByAvatarUrl: text.nullish(),
		reminder: z
			.looseObject({
				id: identifier.nullish(),
				message: text.nullish(),
				targetDate: text.nullish(),
				targetResolutionDateUtc: text.nullish(),
				contactId: identifier.nullish(),
				contactViewUrl: text.nullish(),
				contactDisplayName: text.nullish(),
				contactAvatarUrl: text.nullish(),
				reminderType: text.nullish(),
				reminderTypeDisplayName: text.nullish(),
				taskStatus: text.nullish(),
				taskStatusDisplayName: text.nullish(),
				completeUrl: text.nullish(),
				dismissUrl: text.nullish(),
				description: text.nullish(),
				hasContact: flag.nullish(),
				isPastDue: flag.nullish(),
				isUnresolved: flag.nullish(),
				canComplete: flag.nullish(),
				completeActionName: text.nullish(),
				canCompleteWithNote: flag.nullish(),
				owner: text.nullish(),
				ownerAvatarUrl: text.nullish(),
			})
			.nullish(),
	}),
	'contactNotes.replace': z.looseObject({
		id: identifier,
		timeSpent: z.union([z.number(), text]).nullish(),
		contactId: identifier.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		createdByUserId: identifier.nullish(),
		createdByUserEmail: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		noteDate: text.nullish(),
		type: text.nullish(),
		note: text.nullish(),
		important: flag.nullish(),
		isPrivate: flag.nullish(),
		createdByAvatarUrl: text.nullish(),
		reminder: z
			.looseObject({
				id: identifier.nullish(),
				message: text.nullish(),
				targetDate: text.nullish(),
				targetResolutionDateUtc: text.nullish(),
				contactId: identifier.nullish(),
				contactViewUrl: text.nullish(),
				contactDisplayName: text.nullish(),
				contactAvatarUrl: text.nullish(),
				reminderType: text.nullish(),
				reminderTypeDisplayName: text.nullish(),
				taskStatus: text.nullish(),
				taskStatusDisplayName: text.nullish(),
				completeUrl: text.nullish(),
				dismissUrl: text.nullish(),
				description: text.nullish(),
				hasContact: flag.nullish(),
				isPastDue: flag.nullish(),
				isUnresolved: flag.nullish(),
				canComplete: flag.nullish(),
				completeActionName: text.nullish(),
				canCompleteWithNote: flag.nullish(),
				owner: text.nullish(),
				ownerAvatarUrl: text.nullish(),
			})
			.nullish(),
	}),
	'contactNotes.remove': z.null(),
	'contactNotes.create': z.looseObject({
		id: identifier,
		timeSpent: z.union([z.number(), text]).nullish(),
		contactId: identifier.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		createdByUserId: identifier.nullish(),
		createdByUserEmail: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		noteDate: text.nullish(),
		type: text.nullish(),
		note: text.nullish(),
		important: flag.nullish(),
		isPrivate: flag.nullish(),
		createdByAvatarUrl: z.json().nullish(),
		reminder: z.json().nullish(),
	}),
	'contactNotes.createFromEmail': z.array(
		z.looseObject({
			id: identifier.nullish(),
			contactId: identifier.nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			createdByUserId: identifier.nullish(),
			createdByUserEmail: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
			noteDate: text.nullish(),
			type: text.nullish(),
			note: text.nullish(),
			important: flag.nullish(),
			isPrivate: flag.nullish(),
			createdByAvatarUrl: text.nullish(),
			reminder: z
				.looseObject({
					id: identifier.nullish(),
					message: text.nullish(),
					targetDate: text.nullish(),
					targetResolutionDateUtc: text.nullish(),
					contactId: identifier.nullish(),
					contactViewUrl: text.nullish(),
					contactDisplayName: text.nullish(),
					contactAvatarUrl: text.nullish(),
					reminderType: text.nullish(),
					reminderTypeDisplayName: text.nullish(),
					taskStatus: text.nullish(),
					taskStatusDisplayName: text.nullish(),
					completeUrl: text.nullish(),
					dismissUrl: text.nullish(),
					description: text.nullish(),
					hasContact: flag.nullish(),
					isPastDue: flag.nullish(),
					isUnresolved: flag.nullish(),
					canComplete: flag.nullish(),
					completeActionName: text.nullish(),
					canCompleteWithNote: flag.nullish(),
					owner: text.nullish(),
					ownerAvatarUrl: text.nullish(),
				})
				.nullish(),
		}),
	),
	'contactNotes.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'contactNotes.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				timeSpent: z.union([z.number(), text]).nullish(),
				contactId: identifier.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				createdByUserId: identifier.nullish(),
				createdByUserEmail: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				noteDate: text.nullish(),
				type: text.nullish(),
				note: text.nullish(),
				important: flag.nullish(),
				isPrivate: flag.nullish(),
				createdByAvatarUrl: text.nullish(),
				reminder: z
					.looseObject({
						id: identifier.nullish(),
						message: text.nullish(),
						targetDate: text.nullish(),
						targetResolutionDateUtc: text.nullish(),
						contactId: identifier.nullish(),
						contactViewUrl: text.nullish(),
						contactDisplayName: text.nullish(),
						contactAvatarUrl: text.nullish(),
						reminderType: text.nullish(),
						reminderTypeDisplayName: text.nullish(),
						taskStatus: text.nullish(),
						taskStatusDisplayName: text.nullish(),
						completeUrl: text.nullish(),
						dismissUrl: text.nullish(),
						description: text.nullish(),
						hasContact: flag.nullish(),
						isPastDue: flag.nullish(),
						isUnresolved: flag.nullish(),
						canComplete: flag.nullish(),
						completeActionName: text.nullish(),
						canCompleteWithNote: flag.nullish(),
						owner: text.nullish(),
						ownerAvatarUrl: text.nullish(),
					})
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contactNotes.listTypes': custom,
	'contactNotes.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'references.create': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		contactIndividualId: z.json().nullish(),
		referenceSource: text.nullish(),
		referenceId: identifier.nullish(),
	}),
	'references.get': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		contactIndividualId: z.json().nullish(),
		referenceSource: text.nullish(),
		referenceId: identifier.nullish(),
	}),
	'references.replace': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		contactIndividualId: z.json().nullish(),
		referenceSource: text.nullish(),
		referenceId: identifier.nullish(),
	}),
	'references.remove': z.null(),
	'references.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'references.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				contactIndividualId: z.json().nullish(),
				referenceSource: text.nullish(),
				referenceId: identifier.nullish(),
				createdDateTimeUtc: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'tags.list': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				tagName: text.nullish(),
				tagGroupName: text.nullish(),
				contactsByTagUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'tags.search': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				tagName: text.nullish(),
				tagGroupName: text.nullish(),
				contactsByTagUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contactTags.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				contactTagId: identifier.nullish(),
				tagId: identifier.nullish(),
				name: text.nullish(),
				total: z.union([z.number(), text]).nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				contactsByTagUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'contactTags.create': z.looseObject({
		contactTagId: identifier.nullish(),
		tagId: identifier.nullish(),
		name: text.nullish(),
		total: z.union([z.number(), text]).nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		contactsByTagUrl: text.nullish(),
	}),
	'contactTags.remove': z.null(),
	'organizationGroups.list': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				organizationGroupUrl: text.nullish(),
				organizationId: identifier.nullish(),
				organizationName: text.nullish(),
				name: text.nullish(),
				location: text.nullish(),
				description: text.nullish(),
				organizationGroupContactsUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'organizationGroups.listByContact': z.array(
		z.looseObject({
			id: identifier.nullish(),
			organizationGroupUrl: text.nullish(),
			organizationId: identifier.nullish(),
			organizationName: text.nullish(),
			name: text.nullish(),
			location: text.nullish(),
			description: text.nullish(),
			organizationGroupContactsUrl: text.nullish(),
		}),
	),
	'organizationGroups.listContacts': z.looseObject({
		list: z.array(
			z.looseObject({
				organizationGroupId: identifier.nullish(),
				organizationGroupUrl: text.nullish(),
				organizationId: identifier.nullish(),
				organizationName: text.nullish(),
				organizationGroupName: text.nullish(),
				organizationGroupLocation: text.nullish(),
				organizationGroupDescription: text.nullish(),
				contactId: identifier.nullish(),
				contactName: text.nullish(),
				contactUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'organizationGroups.get': z.looseObject({
		id: identifier,
		organizationGroupUrl: text.nullish(),
		organizationId: identifier.nullish(),
		organizationName: text.nullish(),
		name: text.nullish(),
		location: text.nullish(),
		description: text.nullish(),
		organizationGroupContactsUrl: text.nullish(),
	}),
	'organizationGroups.addContact': z.looseObject({
		organizationGroupId: identifier.nullish(),
		organizationGroupUrl: text.nullish(),
		organizationId: identifier.nullish(),
		organizationName: text.nullish(),
		organizationGroupName: text.nullish(),
		organizationGroupLocation: text.nullish(),
		organizationGroupDescription: text.nullish(),
		contactId: identifier.nullish(),
		contactName: text.nullish(),
		contactUrl: text.nullish(),
	}),
	'organizationGroups.removeContact': z.null(),
	'relationships.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				contact: text.nullish(),
				contactIndividual: text.nullish(),
				relatedContactId: identifier.nullish(),
				relatedContact: text.nullish(),
				relatedContactIndividual: text.nullish(),
				relationshipType: text.nullish(),
				notes: text.nullish(),
				relatedContactViewUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'relationships.create': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		contact: text.nullish(),
		contactIndividual: text.nullish(),
		relatedContactId: identifier.nullish(),
		relatedContact: text.nullish(),
		relatedContactIndividual: text.nullish(),
		relationshipType: text.nullish(),
		notes: text.nullish(),
		relatedContactViewUrl: text.nullish(),
	}),
	'relationships.replace': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		contact: text.nullish(),
		contactIndividual: text.nullish(),
		relatedContactId: identifier.nullish(),
		relatedContact: text.nullish(),
		relatedContactIndividual: text.nullish(),
		relationshipType: text.nullish(),
		notes: text.nullish(),
		relatedContactViewUrl: text.nullish(),
	}),
	'relationships.remove': z.null(),
	'relationships.listTypes': z.array(
		z.looseObject({
			group: text.nullish(),
			relationship: text.nullish(),
			inverseRelationship: text.nullish(),
		}),
	),
	'tributes.search': z.array(
		z.looseObject({
			id: identifier.nullish(),
			tributeType: text.nullish(),
			firstName: text.nullish(),
			lastName: text.nullish(),
			address1: text.nullish(),
			address2: z.json().nullish(),
			city: text.nullish(),
			state: text.nullish(),
			postalCode: text.nullish(),
			contactIndividualId: identifier.nullish(),
			contactIndividualUrl: text.nullish(),
			defaultAcknowledgeeIndividualId: identifier.nullish(),
			defaultAcknowledgeeIndividualUrl: text.nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'tributes.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'tributes.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				tributeType: text.nullish(),
				firstName: text.nullish(),
				lastName: text.nullish(),
				address1: text.nullish(),
				address2: z.json().nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postalCode: text.nullish(),
				contactIndividualId: identifier.nullish(),
				contactIndividualUrl: text.nullish(),
				defaultAcknowledgeeIndividualId: identifier.nullish(),
				defaultAcknowledgeeIndividualUrl: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'tributes.create': z.looseObject({
		id: identifier,
		tributeType: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		address1: text.nullish(),
		address2: z.json().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		postalCode: text.nullish(),
		contactIndividualId: identifier.nullish(),
		contactIndividualUrl: text.nullish(),
		defaultAcknowledgeeIndividualId: identifier.nullish(),
		defaultAcknowledgeeIndividualUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'tributes.get': z.looseObject({
		id: identifier,
		tributeType: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		address1: text.nullish(),
		address2: z.json().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		postalCode: text.nullish(),
		contactIndividualId: identifier.nullish(),
		contactIndividualUrl: text.nullish(),
		defaultAcknowledgeeIndividualId: identifier.nullish(),
		defaultAcknowledgeeIndividualUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'tributes.replace': z.looseObject({
		id: identifier,
		tributeType: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		address1: text.nullish(),
		address2: z.json().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		postalCode: text.nullish(),
		contactIndividualId: identifier.nullish(),
		contactIndividualUrl: text.nullish(),
		defaultAcknowledgeeIndividualId: identifier.nullish(),
		defaultAcknowledgeeIndividualUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'gifts.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				giftType: text.nullish(),
				giftDate: text.nullish(),
				amount: text.nullish(),
				segment: text.nullish(),
				batch: text.nullish(),
				batchId: identifier.nullish(),
				importId: identifier.nullish(),
				giftUrl: text.nullish(),
				culture: text.nullish(),
				exchangeRate: z.union([z.number(), text]).nullish(),
				tributeId: identifier.nullish(),
				tributeType: text.nullish(),
				acknowledgeeIndividualId: identifier.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'gifts.listPassthroughByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				giftType: text.nullish(),
				giftDate: text.nullish(),
				amount: text.nullish(),
				segment: text.nullish(),
				batch: text.nullish(),
				batchId: identifier.nullish(),
				importId: identifier.nullish(),
				giftUrl: text.nullish(),
				culture: text.nullish(),
				exchangeRate: z.union([z.number(), text]).nullish(),
				tributeId: identifier.nullish(),
				tributeType: text.nullish(),
				acknowledgeeIndividualId: identifier.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'gifts.get': z.looseObject({
		id: identifier,
		transactionSource: z.json().nullish(),
		transactionId: z.json().nullish(),
		contactId: identifier.nullish(),
		contactName: text.nullish(),
		contactUrl: text.nullish(),
		giftType: text.nullish(),
		giftTypeFormatted: text.nullish(),
		giftDate: text.nullish(),
		giftDateFormatted: text.nullish(),
		amount: z.union([z.number(), text]).nullish(),
		amountFormatted: text.nullish(),
		currencyCode: text.nullish(),
		exchangeRate: z.union([z.number(), text]).nullish(),
		baseCurrencyCode: text.nullish(),
		batch: text.nullish(),
		batchId: identifier.nullish(),
		importId: identifier.nullish(),
		virtuousGivingPaymentId: z.json().nullish(),
		payoutId: z.json().nullish(),
		payoutDateTimeUtc: z.json().nullish(),
		traceId: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		segmentCode: text.nullish(),
		segmentUrl: text.nullish(),
		mediaOutletId: z.json().nullish(),
		mediaOutlet: z.json().nullish(),
		grantId: z.json().nullish(),
		grant: z.json().nullish(),
		grantUrl: z.json().nullish(),
		notes: text.nullish(),
		tribute: z.json().nullish(),
		tributeId: z.json().nullish(),
		tributeType: z.json().nullish(),
		acknowledgeeIndividualId: z.json().nullish(),
		receiptDate: text.nullish(),
		receiptDateFormatted: text.nullish(),
		contactPassthroughId: z.json().nullish(),
		contactPassthroughUrl: z.json().nullish(),
		contactIndividualId: identifier.nullish(),
		cashAccountingCode: z.json().nullish(),
		giftAskId: z.json().nullish(),
		contactMembershipId: z.json().nullish(),
		giftDesignations: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					projectId: identifier.nullish(),
					project: text.nullish(),
					projectCode: text.nullish(),
					externalAccountingCode: text.nullish(),
					projectType: text.nullish(),
					projectLocation: text.nullish(),
					projectUrl: text.nullish(),
					amountDesignated: z.union([z.number(), text]).nullish(),
					display: text.nullish(),
				}),
			)
			.nullish(),
		giftPremiums: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					premiumId: identifier.nullish(),
					premium: text.nullish(),
					premiumUrl: text.nullish(),
					quantity: text.nullish(),
					display: text.nullish(),
				}),
			)
			.nullish(),
		pledgePayments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					expectedPaymentDate: text.nullish(),
					expectedAmount: z.union([z.number(), text]).nullish(),
					giftId: identifier.nullish(),
					actualAmount: z.union([z.number(), text]).nullish(),
				}),
			)
			.nullish(),
		recurringGiftPayments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					gift: z
						.looseObject({
							id: identifier.nullish(),
							contactId: identifier.nullish(),
							giftDate: text.nullish(),
							amount: text.nullish(),
						})
						.nullish(),
					expectedAmount: text.nullish(),
					expectedPaymentDate: text.nullish(),
					dismissPaymentDate: text.nullish(),
					fulfillPaymentDate: text.nullish(),
				}),
			)
			.nullish(),
		giftUrl: text.nullish(),
		isPrivate: flag.nullish(),
		isTaxDeductible: flag.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'gifts.replace': z.looseObject({
		id: identifier,
		transactionSource: z.json().nullish(),
		transactionId: z.json().nullish(),
		contactId: identifier.nullish(),
		contactName: text.nullish(),
		contactUrl: text.nullish(),
		giftType: text.nullish(),
		giftTypeFormatted: text.nullish(),
		giftDate: text.nullish(),
		giftDateFormatted: text.nullish(),
		amount: z.union([z.number(), text]).nullish(),
		amountFormatted: text.nullish(),
		currencyCode: text.nullish(),
		exchangeRate: z.union([z.number(), text]).nullish(),
		baseCurrencyCode: text.nullish(),
		batch: text.nullish(),
		batchId: identifier.nullish(),
		importId: identifier.nullish(),
		virtuousGivingPaymentId: z.json().nullish(),
		payoutId: z.json().nullish(),
		payoutDateTimeUtc: z.json().nullish(),
		traceId: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		segmentCode: text.nullish(),
		segmentUrl: text.nullish(),
		mediaOutletId: z.json().nullish(),
		mediaOutlet: z.json().nullish(),
		grantId: z.json().nullish(),
		grant: z.json().nullish(),
		grantUrl: z.json().nullish(),
		notes: text.nullish(),
		tribute: z.json().nullish(),
		tributeId: z.json().nullish(),
		tributeType: z.json().nullish(),
		acknowledgeeIndividualId: z.json().nullish(),
		receiptDate: text.nullish(),
		receiptDateFormatted: text.nullish(),
		contactPassthroughId: z.json().nullish(),
		contactPassthroughUrl: z.json().nullish(),
		contactIndividualId: identifier.nullish(),
		cashAccountingCode: z.json().nullish(),
		giftAskId: z.json().nullish(),
		contactMembershipId: z.json().nullish(),
		giftDesignations: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					projectId: identifier.nullish(),
					project: text.nullish(),
					projectCode: text.nullish(),
					externalAccountingCode: text.nullish(),
					projectType: text.nullish(),
					projectLocation: text.nullish(),
					projectUrl: text.nullish(),
					amountDesignated: z.union([z.number(), text]).nullish(),
					display: text.nullish(),
				}),
			)
			.nullish(),
		giftPremiums: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					premiumId: identifier.nullish(),
					premium: text.nullish(),
					premiumUrl: text.nullish(),
					quantity: text.nullish(),
					display: text.nullish(),
				}),
			)
			.nullish(),
		pledgePayments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					expectedPaymentDate: text.nullish(),
					expectedAmount: z.union([z.number(), text]).nullish(),
					giftId: identifier.nullish(),
					actualAmount: z.union([z.number(), text]).nullish(),
				}),
			)
			.nullish(),
		recurringGiftPayments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					gift: z
						.looseObject({
							id: identifier.nullish(),
							contactId: identifier.nullish(),
							giftDate: text.nullish(),
							amount: text.nullish(),
						})
						.nullish(),
					expectedAmount: text.nullish(),
					expectedPaymentDate: text.nullish(),
					dismissPaymentDate: text.nullish(),
					fulfillPaymentDate: text.nullish(),
				}),
			)
			.nullish(),
		giftUrl: text.nullish(),
		isPrivate: flag.nullish(),
		isTaxDeductible: flag.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'gifts.remove': z.null(),
	'gifts.update': custom,
	'gifts.getByTransaction': z.looseObject({
		id: identifier,
		transactionSource: z.json().nullish(),
		transactionId: z.json().nullish(),
		contactId: identifier.nullish(),
		contactName: text.nullish(),
		contactUrl: text.nullish(),
		giftType: text.nullish(),
		giftTypeFormatted: text.nullish(),
		giftDate: text.nullish(),
		giftDateFormatted: text.nullish(),
		amount: z.union([z.number(), text]).nullish(),
		amountFormatted: text.nullish(),
		currencyCode: text.nullish(),
		exchangeRate: z.union([z.number(), text]).nullish(),
		baseCurrencyCode: text.nullish(),
		batch: text.nullish(),
		batchId: identifier.nullish(),
		importId: identifier.nullish(),
		virtuousGivingPaymentId: z.json().nullish(),
		payoutId: z.json().nullish(),
		payoutDateTimeUtc: z.json().nullish(),
		traceId: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		segmentCode: text.nullish(),
		segmentUrl: text.nullish(),
		mediaOutletId: z.json().nullish(),
		mediaOutlet: z.json().nullish(),
		grantId: z.json().nullish(),
		grant: z.json().nullish(),
		grantUrl: z.json().nullish(),
		notes: text.nullish(),
		tribute: z.json().nullish(),
		tributeId: z.json().nullish(),
		tributeType: z.json().nullish(),
		acknowledgeeIndividualId: z.json().nullish(),
		receiptDate: text.nullish(),
		receiptDateFormatted: text.nullish(),
		contactPassthroughId: z.json().nullish(),
		contactPassthroughUrl: z.json().nullish(),
		contactIndividualId: identifier.nullish(),
		cashAccountingCode: z.json().nullish(),
		giftAskId: z.json().nullish(),
		contactMembershipId: z.json().nullish(),
		giftDesignations: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					projectId: identifier.nullish(),
					project: text.nullish(),
					projectCode: text.nullish(),
					externalAccountingCode: text.nullish(),
					projectType: text.nullish(),
					projectLocation: text.nullish(),
					projectUrl: text.nullish(),
					amountDesignated: z.union([z.number(), text]).nullish(),
					display: text.nullish(),
				}),
			)
			.nullish(),
		giftPremiums: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					premiumId: identifier.nullish(),
					premium: text.nullish(),
					premiumUrl: text.nullish(),
					quantity: text.nullish(),
					display: text.nullish(),
				}),
			)
			.nullish(),
		pledgePayments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					expectedPaymentDate: text.nullish(),
					expectedAmount: z.union([z.number(), text]).nullish(),
					giftId: identifier.nullish(),
					actualAmount: z.union([z.number(), text]).nullish(),
				}),
			)
			.nullish(),
		recurringGiftPayments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					gift: z
						.looseObject({
							id: identifier.nullish(),
							contactId: identifier.nullish(),
							giftDate: text.nullish(),
							amount: text.nullish(),
						})
						.nullish(),
					expectedAmount: text.nullish(),
					expectedPaymentDate: text.nullish(),
					dismissPaymentDate: text.nullish(),
					fulfillPaymentDate: text.nullish(),
				}),
			)
			.nullish(),
		giftUrl: text.nullish(),
		isPrivate: flag.nullish(),
		isTaxDeductible: flag.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'gifts.updateMany': custom,
	'gifts.createReversal': z.looseObject({
		id: identifier,
		transactionSource: z.json().nullish(),
		transactionId: z.json().nullish(),
		contactId: identifier.nullish(),
		contactName: text.nullish(),
		contactUrl: text.nullish(),
		giftType: text.nullish(),
		giftTypeFormatted: text.nullish(),
		giftDate: text.nullish(),
		giftDateFormatted: text.nullish(),
		amount: z.union([z.number(), text]).nullish(),
		amountFormatted: text.nullish(),
		currencyCode: text.nullish(),
		exchangeRate: z.union([z.number(), text]).nullish(),
		baseCurrencyCode: text.nullish(),
		batch: text.nullish(),
		batchId: identifier.nullish(),
		importId: identifier.nullish(),
		virtuousGivingPaymentId: z.json().nullish(),
		payoutId: z.json().nullish(),
		payoutDateTimeUtc: z.json().nullish(),
		traceId: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		segmentCode: text.nullish(),
		segmentUrl: text.nullish(),
		mediaOutletId: z.json().nullish(),
		mediaOutlet: z.json().nullish(),
		grantId: z.json().nullish(),
		grant: z.json().nullish(),
		grantUrl: z.json().nullish(),
		notes: text.nullish(),
		tribute: z.json().nullish(),
		tributeId: z.json().nullish(),
		tributeType: z.json().nullish(),
		acknowledgeeIndividualId: z.json().nullish(),
		receiptDate: text.nullish(),
		receiptDateFormatted: text.nullish(),
		contactPassthroughId: z.json().nullish(),
		contactPassthroughUrl: z.json().nullish(),
		contactIndividualId: identifier.nullish(),
		cashAccountingCode: z.json().nullish(),
		giftAskId: z.json().nullish(),
		contactMembershipId: z.json().nullish(),
		giftDesignations: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					projectId: identifier.nullish(),
					project: text.nullish(),
					projectCode: text.nullish(),
					externalAccountingCode: text.nullish(),
					projectType: text.nullish(),
					projectLocation: text.nullish(),
					projectUrl: text.nullish(),
					amountDesignated: z.union([z.number(), text]).nullish(),
					display: text.nullish(),
				}),
			)
			.nullish(),
		giftPremiums: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					premiumId: identifier.nullish(),
					premium: text.nullish(),
					premiumUrl: text.nullish(),
					quantity: text.nullish(),
					display: text.nullish(),
				}),
			)
			.nullish(),
		pledgePayments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					expectedPaymentDate: text.nullish(),
					expectedAmount: z.union([z.number(), text]).nullish(),
					giftId: identifier.nullish(),
					actualAmount: z.union([z.number(), text]).nullish(),
				}),
			)
			.nullish(),
		recurringGiftPayments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					gift: z
						.looseObject({
							id: identifier.nullish(),
							contactId: identifier.nullish(),
							giftDate: text.nullish(),
							amount: text.nullish(),
						})
						.nullish(),
					expectedAmount: text.nullish(),
					expectedPaymentDate: text.nullish(),
					dismissPaymentDate: text.nullish(),
					fulfillPaymentDate: text.nullish(),
				}),
			)
			.nullish(),
		giftUrl: text.nullish(),
		isPrivate: flag.nullish(),
		isTaxDeductible: flag.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'gifts.createTransaction': z.null(),
	'gifts.createTransactions': z.null(),
	'gifts.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'gifts.listNonCashTypes': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				isEnabled: flag.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'gifts.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'gifts.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				giftType: text.nullish(),
				giftDate: text.nullish(),
				amount: text.nullish(),
				segment: text.nullish(),
				batch: text.nullish(),
				batchId: identifier.nullish(),
				importId: identifier.nullish(),
				giftUrl: text.nullish(),
				culture: text.nullish(),
				exchangeRate: z.union([z.number(), text]).nullish(),
				tributeId: identifier.nullish(),
				tributeType: text.nullish(),
				acknowledgeeIndividualId: identifier.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'gifts.queryFull': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				transactionSource: z.json().nullish(),
				transactionId: z.json().nullish(),
				contactId: identifier.nullish(),
				contactName: text.nullish(),
				contactUrl: text.nullish(),
				giftType: text.nullish(),
				giftTypeFormatted: text.nullish(),
				giftDate: text.nullish(),
				giftDateFormatted: text.nullish(),
				amount: z.union([z.number(), text]).nullish(),
				amountFormatted: text.nullish(),
				currencyCode: text.nullish(),
				exchangeRate: z.union([z.number(), text]).nullish(),
				baseCurrencyCode: text.nullish(),
				batch: text.nullish(),
				batchId: identifier.nullish(),
				importId: identifier.nullish(),
				virtuousGivingPaymentId: z.json().nullish(),
				payoutId: z.json().nullish(),
				payoutDateTimeUtc: z.json().nullish(),
				traceId: z.json().nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				segmentId: identifier.nullish(),
				segment: text.nullish(),
				segmentCode: text.nullish(),
				segmentUrl: text.nullish(),
				mediaOutletId: z.json().nullish(),
				mediaOutlet: z.json().nullish(),
				grantId: z.json().nullish(),
				grant: z.json().nullish(),
				grantUrl: z.json().nullish(),
				notes: text.nullish(),
				tribute: z.json().nullish(),
				tributeId: z.json().nullish(),
				tributeType: z.json().nullish(),
				acknowledgeeIndividualId: z.json().nullish(),
				receiptDate: text.nullish(),
				receiptDateFormatted: text.nullish(),
				contactPassthroughId: z.json().nullish(),
				contactPassthroughUrl: z.json().nullish(),
				contactIndividualId: identifier.nullish(),
				cashAccountingCode: z.json().nullish(),
				giftAskId: z.json().nullish(),
				contactMembershipId: z.json().nullish(),
				giftDesignations: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							projectId: identifier.nullish(),
							project: text.nullish(),
							projectCode: text.nullish(),
							externalAccountingCode: text.nullish(),
							projectType: text.nullish(),
							projectLocation: text.nullish(),
							projectUrl: text.nullish(),
							amountDesignated: z.union([z.number(), text]).nullish(),
							display: text.nullish(),
						}),
					)
					.nullish(),
				giftPremiums: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							premiumId: identifier.nullish(),
							premium: text.nullish(),
							premiumUrl: text.nullish(),
							quantity: text.nullish(),
							display: text.nullish(),
						}),
					)
					.nullish(),
				pledgePayments: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							expectedPaymentDate: text.nullish(),
							expectedAmount: z.union([z.number(), text]).nullish(),
							giftId: identifier.nullish(),
							actualAmount: z.union([z.number(), text]).nullish(),
						}),
					)
					.nullish(),
				recurringGiftPayments: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							gift: z
								.looseObject({
									id: identifier.nullish(),
									contactId: identifier.nullish(),
									giftDate: text.nullish(),
									amount: text.nullish(),
								})
								.nullish(),
							expectedAmount: text.nullish(),
							expectedPaymentDate: text.nullish(),
							dismissPaymentDate: text.nullish(),
							fulfillPaymentDate: text.nullish(),
						}),
					)
					.nullish(),
				giftUrl: text.nullish(),
				isPrivate: flag.nullish(),
				isTaxDeductible: flag.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'giftDesignations.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'giftDesignations.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				createDate: text.nullish(),
				amountDesignated: z.union([z.number(), text]).nullish(),
				giftId: identifier.nullish(),
				giftDate: text.nullish(),
				giftType: text.nullish(),
				giftIsPrivate: flag.nullish(),
				giftCustomFields: custom.nullish(),
				giftUrl: text.nullish(),
				contactId: identifier.nullish(),
				contactName: text.nullish(),
				contactType: text.nullish(),
				contactUrl: text.nullish(),
				projectId: identifier.nullish(),
				project: text.nullish(),
				projectCode: text.nullish(),
				projectExternalAccountingCode: text.nullish(),
				projectType: text.nullish(),
				projectLocation: text.nullish(),
				projectCustomFields: custom.nullish(),
				projectUrl: text.nullish(),
				parentProjectId: identifier.nullish(),
				parentProject: text.nullish(),
				parentProjectCode: text.nullish(),
				parentProjectExternalAccountingCode: text.nullish(),
				parentProjectType: text.nullish(),
				parentProjectLocation: text.nullish(),
				parentProjectCustomFields: custom.nullish(),
				parentProjectUrl: text.nullish(),
				batch: text.nullish(),
				segmentName: text.nullish(),
				segmentCode: text.nullish(),
				currencyCode: text.nullish(),
				exchangeRate: z.union([z.number(), text]).nullish(),
				baseCurrencyCode: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'giftAsks.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				giftAskUrl: text.nullish(),
				giftsAppliedUrl: text.nullish(),
				contactId: identifier.nullish(),
				contactUrl: text.nullish(),
				askAmount: z.union([z.number(), text]).nullish(),
				askAmountFormatted: text.nullish(),
				askDate: text.nullish(),
				askDateFormatted: text.nullish(),
				expectedFulfillmentDate: text.nullish(),
				expectedFulfillmentDateFormatted: text.nullish(),
				notes: text.nullish(),
				askType: text.nullish(),
				frequency: text.nullish(),
				declined: flag.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				projectId: identifier.nullish(),
				project: text.nullish(),
				projectUrl: text.nullish(),
				segmentId: identifier.nullish(),
				segment: text.nullish(),
				segmentCode: text.nullish(),
				segmentUrl: text.nullish(),
				assignedUserId: identifier.nullish(),
				assignedUser: text.nullish(),
				secondaryAssignedUser: text.nullish(),
				secondaryAssignedUserId: identifier.nullish(),
				status: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'giftAsks.listGifts': z.array(
		z.looseObject({
			id: identifier.nullish(),
			transactionSource: z.json().nullish(),
			transactionId: z.json().nullish(),
			contactId: identifier.nullish(),
			contactName: text.nullish(),
			contactUrl: text.nullish(),
			giftType: text.nullish(),
			giftTypeFormatted: text.nullish(),
			giftDate: text.nullish(),
			giftDateFormatted: text.nullish(),
			amount: z.union([z.number(), text]).nullish(),
			amountFormatted: text.nullish(),
			currencyCode: text.nullish(),
			exchangeRate: z.union([z.number(), text]).nullish(),
			baseCurrencyCode: text.nullish(),
			batch: text.nullish(),
			batchId: identifier.nullish(),
			importId: identifier.nullish(),
			virtuousGivingPaymentId: z.json().nullish(),
			payoutId: z.json().nullish(),
			payoutDateTimeUtc: z.json().nullish(),
			traceId: z.json().nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
			segmentId: identifier.nullish(),
			segment: text.nullish(),
			segmentCode: text.nullish(),
			segmentUrl: text.nullish(),
			mediaOutletId: z.json().nullish(),
			mediaOutlet: z.json().nullish(),
			grantId: z.json().nullish(),
			grant: z.json().nullish(),
			grantUrl: z.json().nullish(),
			notes: text.nullish(),
			tribute: z.json().nullish(),
			tributeId: z.json().nullish(),
			tributeType: z.json().nullish(),
			acknowledgeeIndividualId: z.json().nullish(),
			receiptDate: text.nullish(),
			receiptDateFormatted: text.nullish(),
			contactPassthroughId: z.json().nullish(),
			contactPassthroughUrl: z.json().nullish(),
			contactIndividualId: identifier.nullish(),
			cashAccountingCode: z.json().nullish(),
			giftAskId: z.json().nullish(),
			contactMembershipId: z.json().nullish(),
			giftDesignations: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						projectId: identifier.nullish(),
						project: text.nullish(),
						projectCode: text.nullish(),
						externalAccountingCode: text.nullish(),
						projectType: text.nullish(),
						projectLocation: text.nullish(),
						projectUrl: text.nullish(),
						amountDesignated: z.union([z.number(), text]).nullish(),
						display: text.nullish(),
					}),
				)
				.nullish(),
			giftPremiums: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						premiumId: identifier.nullish(),
						premium: text.nullish(),
						premiumUrl: text.nullish(),
						quantity: text.nullish(),
						display: text.nullish(),
						createDateTimeUtc: text.nullish(),
						createdByUser: text.nullish(),
						modifiedDateTimeUtc: text.nullish(),
						modifiedByUser: text.nullish(),
					}),
				)
				.nullish(),
			pledgePayments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						expectedPaymentDate: text.nullish(),
						expectedAmount: z.union([z.number(), text]).nullish(),
						giftId: identifier.nullish(),
						actualAmount: z.union([z.number(), text]).nullish(),
					}),
				)
				.nullish(),
			recurringGiftPayments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						gift: z
							.looseObject({
								id: identifier.nullish(),
								contactId: identifier.nullish(),
								giftDate: text.nullish(),
								amount: text.nullish(),
							})
							.nullish(),
						expectedAmount: text.nullish(),
						expectedPaymentDate: text.nullish(),
						dismissPaymentDate: text.nullish(),
						fulfillPaymentDate: text.nullish(),
					}),
				)
				.nullish(),
			giftUrl: text.nullish(),
			isPrivate: flag.nullish(),
			isTaxDeductible: flag.nullish(),
			customFields: z
				.array(
					z.looseObject({
						name: text.nullish(),
						value: text.nullish(),
						displayName: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'giftAsks.get': z.looseObject({
		id: identifier,
		giftAskUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		askAmount: z.union([z.number(), text]).nullish(),
		askAmountFormatted: text.nullish(),
		askDate: text.nullish(),
		askDateFormatted: text.nullish(),
		expectedFulfillmentDate: text.nullish(),
		expectedFulfillmentDateFormatted: text.nullish(),
		notes: text.nullish(),
		askType: text.nullish(),
		frequency: text.nullish(),
		declined: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		projectUrl: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		segmentCode: text.nullish(),
		segmentUrl: text.nullish(),
		assignedUserId: identifier.nullish(),
		assignedUser: text.nullish(),
		secondaryAssignedUser: text.nullish(),
		secondaryAssignedUserId: identifier.nullish(),
		status: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'giftAsks.replace': z.looseObject({
		id: identifier,
		giftAskUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		askAmount: z.union([z.number(), text]).nullish(),
		askAmountFormatted: text.nullish(),
		askDate: text.nullish(),
		askDateFormatted: text.nullish(),
		expectedFulfillmentDate: text.nullish(),
		expectedFulfillmentDateFormatted: text.nullish(),
		notes: text.nullish(),
		askType: text.nullish(),
		frequency: text.nullish(),
		declined: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		projectUrl: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		segmentCode: text.nullish(),
		segmentUrl: text.nullish(),
		assignedUserId: identifier.nullish(),
		assignedUser: text.nullish(),
		secondaryAssignedUser: text.nullish(),
		secondaryAssignedUserId: identifier.nullish(),
		status: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'giftAsks.create': z.looseObject({
		id: identifier,
		giftAskUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		askAmount: z.union([z.number(), text]).nullish(),
		askAmountFormatted: text.nullish(),
		askDate: text.nullish(),
		askDateFormatted: text.nullish(),
		expectedFulfillmentDate: text.nullish(),
		expectedFulfillmentDateFormatted: text.nullish(),
		notes: text.nullish(),
		askType: text.nullish(),
		frequency: text.nullish(),
		declined: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		projectUrl: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		segmentCode: text.nullish(),
		segmentUrl: text.nullish(),
		assignedUserId: identifier.nullish(),
		assignedUser: text.nullish(),
		secondaryAssignedUser: text.nullish(),
		secondaryAssignedUserId: identifier.nullish(),
		status: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'giftAsks.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'giftAsks.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'giftAsks.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				giftAskUrl: text.nullish(),
				giftsAppliedUrl: text.nullish(),
				contactId: identifier.nullish(),
				contactUrl: text.nullish(),
				askAmount: z.union([z.number(), text]).nullish(),
				askAmountFormatted: text.nullish(),
				askDate: text.nullish(),
				askDateFormatted: text.nullish(),
				expectedFulfillmentDate: text.nullish(),
				expectedFulfillmentDateFormatted: text.nullish(),
				notes: text.nullish(),
				askType: text.nullish(),
				frequency: text.nullish(),
				declined: flag.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				projectId: identifier.nullish(),
				project: text.nullish(),
				projectUrl: text.nullish(),
				segmentId: identifier.nullish(),
				segment: text.nullish(),
				segmentCode: text.nullish(),
				segmentUrl: text.nullish(),
				assignedUserId: identifier.nullish(),
				assignedUser: text.nullish(),
				secondaryAssignedUser: text.nullish(),
				secondaryAssignedUserId: identifier.nullish(),
				status: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'plannedGifts.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				contactIndividualUrl: text.nullish(),
				thankYouDate: text.nullish(),
				plannedGiftUrl: text.nullish(),
				giftsAppliedUrl: text.nullish(),
				contactId: identifier.nullish(),
				contactUrl: text.nullish(),
				plannedGiftDate: text.nullish(),
				pkannedGiftType: text.nullish(),
				frequency: text.nullish(),
				anticipatedAmount: text.nullish(),
				anticipatedStartDate: text.nullish(),
				numberOfOccurrences: z.union([z.number(), text]).nullish(),
				currentValue: text.nullish(),
				fulfilled: text.nullish(),
				projectId: identifier.nullish(),
				project: text.nullish(),
				projectUrl: text.nullish(),
				segmentId: z.json().nullish(),
				segment: z.json().nullish(),
				segmentUrl: z.json().nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'plannedGifts.get': z.looseObject({
		id: identifier,
		contactIndividualId: identifier.nullish(),
		contactIndividualUrl: text.nullish(),
		thankYouDate: text.nullish(),
		plannedGiftUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		plannedGiftDate: text.nullish(),
		pkannedGiftType: text.nullish(),
		frequency: text.nullish(),
		anticipatedAmount: text.nullish(),
		anticipatedStartDate: text.nullish(),
		numberOfOccurrences: z.union([z.number(), text]).nullish(),
		currentValue: text.nullish(),
		fulfilled: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		projectUrl: text.nullish(),
		segmentId: z.json().nullish(),
		segment: z.json().nullish(),
		segmentUrl: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'plannedGifts.replace': z.looseObject({
		id: identifier,
		contactIndividualId: identifier.nullish(),
		contactIndividualUrl: text.nullish(),
		thankYouDate: text.nullish(),
		plannedGiftUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		plannedGiftDate: text.nullish(),
		pkannedGiftType: text.nullish(),
		frequency: text.nullish(),
		anticipatedAmount: text.nullish(),
		anticipatedStartDate: text.nullish(),
		numberOfOccurrences: z.union([z.number(), text]).nullish(),
		currentValue: text.nullish(),
		fulfilled: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		projectUrl: text.nullish(),
		segmentId: z.json().nullish(),
		segment: z.json().nullish(),
		segmentUrl: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'plannedGifts.listGifts': z.array(
		z.looseObject({
			id: identifier.nullish(),
			transactionSource: z.json().nullish(),
			transactionId: z.json().nullish(),
			contactId: identifier.nullish(),
			contactName: text.nullish(),
			contactUrl: text.nullish(),
			giftType: text.nullish(),
			giftTypeFormatted: text.nullish(),
			giftDate: text.nullish(),
			giftDateFormatted: text.nullish(),
			amount: z.union([z.number(), text]).nullish(),
			amountFormatted: text.nullish(),
			currencyCode: text.nullish(),
			exchangeRate: z.union([z.number(), text]).nullish(),
			baseCurrencyCode: text.nullish(),
			batch: text.nullish(),
			batchId: identifier.nullish(),
			importId: identifier.nullish(),
			virtuousGivingPaymentId: z.json().nullish(),
			payoutId: z.json().nullish(),
			payoutDateTimeUtc: z.json().nullish(),
			traceId: z.json().nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
			segmentId: identifier.nullish(),
			segment: text.nullish(),
			segmentCode: text.nullish(),
			segmentUrl: text.nullish(),
			mediaOutletId: z.json().nullish(),
			mediaOutlet: z.json().nullish(),
			grantId: z.json().nullish(),
			grant: z.json().nullish(),
			grantUrl: z.json().nullish(),
			notes: text.nullish(),
			tribute: z.json().nullish(),
			tributeId: z.json().nullish(),
			tributeType: z.json().nullish(),
			acknowledgeeIndividualId: z.json().nullish(),
			receiptDate: text.nullish(),
			receiptDateFormatted: text.nullish(),
			contactPassthroughId: z.json().nullish(),
			contactPassthroughUrl: z.json().nullish(),
			contactIndividualId: identifier.nullish(),
			cashAccountingCode: z.json().nullish(),
			giftAskId: z.json().nullish(),
			contactMembershipId: z.json().nullish(),
			giftDesignations: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						projectId: identifier.nullish(),
						project: text.nullish(),
						projectCode: text.nullish(),
						externalAccountingCode: text.nullish(),
						projectType: text.nullish(),
						projectLocation: text.nullish(),
						projectUrl: text.nullish(),
						amountDesignated: z.union([z.number(), text]).nullish(),
						display: text.nullish(),
					}),
				)
				.nullish(),
			giftPremiums: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						premiumId: identifier.nullish(),
						premium: text.nullish(),
						premiumUrl: text.nullish(),
						quantity: text.nullish(),
						display: text.nullish(),
						createDateTimeUtc: text.nullish(),
						createdByUser: text.nullish(),
						modifiedDateTimeUtc: text.nullish(),
						modifiedByUser: text.nullish(),
					}),
				)
				.nullish(),
			pledgePayments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						expectedPaymentDate: text.nullish(),
						expectedAmount: z.union([z.number(), text]).nullish(),
						giftId: identifier.nullish(),
						actualAmount: z.union([z.number(), text]).nullish(),
					}),
				)
				.nullish(),
			recurringGiftPayments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						gift: z
							.looseObject({
								id: identifier.nullish(),
								contactId: identifier.nullish(),
								giftDate: text.nullish(),
								amount: text.nullish(),
							})
							.nullish(),
						expectedAmount: text.nullish(),
						expectedPaymentDate: text.nullish(),
						dismissPaymentDate: text.nullish(),
						fulfillPaymentDate: text.nullish(),
					}),
				)
				.nullish(),
			giftUrl: text.nullish(),
			isPrivate: flag.nullish(),
			isTaxDeductible: flag.nullish(),
			customFields: z
				.array(
					z.looseObject({
						name: text.nullish(),
						value: text.nullish(),
						displayName: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'plannedGifts.create': z.looseObject({
		id: identifier,
		contactIndividualId: identifier.nullish(),
		contactIndividualUrl: text.nullish(),
		thankYouDate: text.nullish(),
		plannedGiftUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		plannedGiftDate: text.nullish(),
		pkannedGiftType: text.nullish(),
		frequency: text.nullish(),
		anticipatedAmount: text.nullish(),
		anticipatedStartDate: text.nullish(),
		numberOfOccurrences: z.union([z.number(), text]).nullish(),
		currentValue: text.nullish(),
		fulfilled: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		projectUrl: text.nullish(),
		segmentId: z.json().nullish(),
		segment: z.json().nullish(),
		segmentUrl: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'plannedGifts.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'plannedGifts.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'plannedGifts.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				contactIndividualUrl: text.nullish(),
				thankYouDate: text.nullish(),
				plannedGiftUrl: text.nullish(),
				giftsAppliedUrl: text.nullish(),
				contactId: identifier.nullish(),
				contactUrl: text.nullish(),
				plannedGiftDate: text.nullish(),
				pkannedGiftType: text.nullish(),
				frequency: text.nullish(),
				anticipatedAmount: text.nullish(),
				anticipatedStartDate: text.nullish(),
				numberOfOccurrences: z.union([z.number(), text]).nullish(),
				currentValue: text.nullish(),
				fulfilled: text.nullish(),
				projectId: identifier.nullish(),
				project: text.nullish(),
				projectUrl: text.nullish(),
				segmentId: z.json().nullish(),
				segment: z.json().nullish(),
				segmentUrl: z.json().nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'pledges.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				amountPledged: z.union([z.number(), text]).nullish(),
				frequency: text.nullish(),
				pledgeDate: text.nullish(),
				expectedFulfillmentDate: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				segmentId: identifier.nullish(),
				segment: text.nullish(),
				projectId: identifier.nullish(),
				project: text.nullish(),
				isPrivate: flag.nullish(),
				status: text.nullish(),
				payments: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							expectedPaymentDate: text.nullish(),
							expectedAmount: z.union([z.number(), text]).nullish(),
							giftId: identifier.nullish(),
							actualAmount: z.union([z.number(), text]).nullish(),
						}),
					)
					.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'pledges.get': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		amountPledged: z.union([z.number(), text]).nullish(),
		frequency: text.nullish(),
		pledgeDate: text.nullish(),
		expectedFulfillmentDate: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		isPrivate: flag.nullish(),
		status: text.nullish(),
		payments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					expectedPaymentDate: text.nullish(),
					expectedAmount: z.union([z.number(), text]).nullish(),
					giftId: identifier.nullish(),
					actualAmount: z.union([z.number(), text]).nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'pledges.replace': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		amountPledged: z.union([z.number(), text]).nullish(),
		frequency: text.nullish(),
		pledgeDate: text.nullish(),
		expectedFulfillmentDate: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		isPrivate: flag.nullish(),
		status: text.nullish(),
		payments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					expectedPaymentDate: text.nullish(),
					expectedAmount: z.union([z.number(), text]).nullish(),
					giftId: identifier.nullish(),
					actualAmount: z.union([z.number(), text]).nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'pledges.create': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		amountPledged: z.union([z.number(), text]).nullish(),
		frequency: text.nullish(),
		pledgeDate: text.nullish(),
		expectedFulfillmentDate: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		isPrivate: flag.nullish(),
		status: text.nullish(),
		payments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					expectedPaymentDate: text.nullish(),
					expectedAmount: z.union([z.number(), text]).nullish(),
					giftId: z.json().nullish(),
					actualAmount: z.json().nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'pledges.writeOff': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		amountPledged: z.union([z.number(), text]).nullish(),
		frequency: text.nullish(),
		pledgeDate: text.nullish(),
		expectedFulfillmentDate: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: identifier.nullish(),
		segment: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		isPrivate: flag.nullish(),
		status: text.nullish(),
		payments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					expectedPaymentDate: text.nullish(),
					expectedAmount: z.union([z.number(), text]).nullish(),
					giftId: identifier.nullish(),
					actualAmount: z.union([z.number(), text]).nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'pledges.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'pledges.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'pledges.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				amountPledged: z.union([z.number(), text]).nullish(),
				frequency: text.nullish(),
				pledgeDate: text.nullish(),
				expectedFulfillmentDate: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				segmentId: identifier.nullish(),
				segment: text.nullish(),
				projectId: identifier.nullish(),
				project: text.nullish(),
				isPrivate: flag.nullish(),
				status: text.nullish(),
				payments: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							expectedPaymentDate: text.nullish(),
							expectedAmount: z.union([z.number(), text]).nullish(),
							giftId: identifier.nullish(),
							actualAmount: z.union([z.number(), text]).nullish(),
						}),
					)
					.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'premiums.get': z.looseObject({
		id: identifier,
		name: text.nullish(),
		code: text.nullish(),
		description: text.nullish(),
		price: z.union([z.number(), text]).nullish(),
		fairMarketValue: z.union([z.number(), text]).nullish(),
		cost: z.union([z.number(), text]).nullish(),
		inventoryCount: z.union([z.number(), text]).nullish(),
		isActive: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'premiums.replace': z.looseObject({
		id: identifier,
		name: text.nullish(),
		code: text.nullish(),
		description: text.nullish(),
		price: z.union([z.number(), text]).nullish(),
		fairMarketValue: z.union([z.number(), text]).nullish(),
		cost: z.union([z.number(), text]).nullish(),
		inventoryCount: z.union([z.number(), text]).nullish(),
		isActive: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'premiums.getByCode': z.looseObject({
		id: identifier,
		name: text.nullish(),
		code: text.nullish(),
		description: text.nullish(),
		price: z.union([z.number(), text]).nullish(),
		fairMarketValue: z.union([z.number(), text]).nullish(),
		cost: z.union([z.number(), text]).nullish(),
		inventoryCount: z.union([z.number(), text]).nullish(),
		isActive: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'premiums.search': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				code: text.nullish(),
				description: text.nullish(),
				price: z.union([z.number(), text]).nullish(),
				fairMarketValue: z.union([z.number(), text]).nullish(),
				cost: z.union([z.number(), text]).nullish(),
				inventoryCount: z.union([z.number(), text]).nullish(),
				isActive: flag.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'premiums.create': z.looseObject({
		id: identifier,
		name: text.nullish(),
		code: text.nullish(),
		description: text.nullish(),
		price: z.union([z.number(), text]).nullish(),
		fairMarketValue: z.union([z.number(), text]).nullish(),
		cost: z.union([z.number(), text]).nullish(),
		inventoryCount: z.union([z.number(), text]).nullish(),
		isActive: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'premiums.addStock': z.looseObject({
		id: identifier,
		name: text.nullish(),
		code: text.nullish(),
		description: text.nullish(),
		price: z.union([z.number(), text]).nullish(),
		fairMarketValue: z.union([z.number(), text]).nullish(),
		cost: z.union([z.number(), text]).nullish(),
		inventoryCount: z.union([z.number(), text]).nullish(),
		isActive: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'premiums.removeStock': z.looseObject({
		id: identifier,
		name: text.nullish(),
		code: text.nullish(),
		description: text.nullish(),
		price: z.union([z.number(), text]).nullish(),
		fairMarketValue: z.union([z.number(), text]).nullish(),
		cost: z.union([z.number(), text]).nullish(),
		inventoryCount: z.union([z.number(), text]).nullish(),
		isActive: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'premiums.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'premiums.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				code: text.nullish(),
				description: text.nullish(),
				price: z.union([z.number(), text]).nullish(),
				fairMarketValue: z.union([z.number(), text]).nullish(),
				cost: z.union([z.number(), text]).nullish(),
				inventoryCount: z.union([z.number(), text]).nullish(),
				isActive: flag.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'premiums.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'recurringGifts.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				transactionSource: z.json().nullish(),
				transactionId: z.json().nullish(),
				contactId: identifier.nullish(),
				startDate: text.nullish(),
				amount: z.union([z.number(), text]).nullish(),
				frequency: text.nullish(),
				anticipatedEndDate: z.json().nullish(),
				cancelDateTimeUtc: z.json().nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				segmentId: z.json().nullish(),
				segment: z.json().nullish(),
				segmentUrl: z.json().nullish(),
				automatedPayments: flag.nullish(),
				trackPayments: flag.nullish(),
				isPrivate: flag.nullish(),
				status: text.nullish(),
				nextExpectedPaymentDate: text.nullish(),
				designations: z
					.array(
						z.looseObject({
							projectId: identifier.nullish(),
							project: text.nullish(),
							projectUrl: text.nullish(),
							amountDesignated: z.union([z.number(), text]).nullish(),
							projectCode: text.nullish(),
						}),
					)
					.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'recurringGifts.get': z.looseObject({
		id: identifier,
		transactionSource: z.json().nullish(),
		transactionId: z.json().nullish(),
		contactId: identifier.nullish(),
		startDate: text.nullish(),
		amount: z.union([z.number(), text]).nullish(),
		frequency: text.nullish(),
		anticipatedEndDate: z.json().nullish(),
		cancelDateTimeUtc: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: z.json().nullish(),
		segment: z.json().nullish(),
		segmentUrl: z.json().nullish(),
		automatedPayments: flag.nullish(),
		trackPayments: flag.nullish(),
		isPrivate: flag.nullish(),
		status: text.nullish(),
		nextExpectedPaymentDate: text.nullish(),
		designations: z
			.array(
				z.looseObject({
					projectId: identifier.nullish(),
					project: text.nullish(),
					projectUrl: text.nullish(),
					amountDesignated: z.union([z.number(), text]).nullish(),
					projectCode: text.nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'recurringGifts.replace': z.looseObject({
		id: identifier,
		transactionSource: z.json().nullish(),
		transactionId: z.json().nullish(),
		contactId: identifier.nullish(),
		startDate: text.nullish(),
		amount: z.union([z.number(), text]).nullish(),
		frequency: text.nullish(),
		anticipatedEndDate: z.json().nullish(),
		cancelDateTimeUtc: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: z.json().nullish(),
		segment: z.json().nullish(),
		segmentUrl: z.json().nullish(),
		automatedPayments: flag.nullish(),
		trackPayments: flag.nullish(),
		isPrivate: flag.nullish(),
		status: text.nullish(),
		nextExpectedPaymentDate: text.nullish(),
		designations: z
			.array(
				z.looseObject({
					projectId: identifier.nullish(),
					project: text.nullish(),
					projectUrl: text.nullish(),
					amountDesignated: z.union([z.number(), text]).nullish(),
					projectCode: text.nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'recurringGifts.create': z.looseObject({
		id: identifier,
		transactionSource: z.json().nullish(),
		transactionId: z.json().nullish(),
		contactId: identifier.nullish(),
		startDate: text.nullish(),
		amount: z.union([z.number(), text]).nullish(),
		frequency: text.nullish(),
		anticipatedEndDate: z.json().nullish(),
		cancelDateTimeUtc: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: z.json().nullish(),
		segment: z.json().nullish(),
		segmentUrl: z.json().nullish(),
		automatedPayments: flag.nullish(),
		trackPayments: flag.nullish(),
		isPrivate: flag.nullish(),
		status: text.nullish(),
		nextExpectedPaymentDate: text.nullish(),
		designations: z
			.array(
				z.looseObject({
					projectId: identifier.nullish(),
					project: text.nullish(),
					projectUrl: text.nullish(),
					amountDesignated: z.union([z.number(), text]).nullish(),
					projectCode: text.nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'recurringGifts.cancel': z.looseObject({
		id: identifier,
		transactionSource: z.json().nullish(),
		transactionId: z.json().nullish(),
		contactId: identifier.nullish(),
		startDate: text.nullish(),
		amount: z.union([z.number(), text]).nullish(),
		frequency: text.nullish(),
		anticipatedEndDate: z.json().nullish(),
		cancelDateTimeUtc: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		segmentId: z.json().nullish(),
		segment: z.json().nullish(),
		segmentUrl: z.json().nullish(),
		automatedPayments: flag.nullish(),
		trackPayments: flag.nullish(),
		isPrivate: flag.nullish(),
		status: text.nullish(),
		nextExpectedPaymentDate: z.json().nullish(),
		designations: z
			.array(
				z.looseObject({
					projectId: identifier.nullish(),
					project: text.nullish(),
					projectUrl: text.nullish(),
					amountDesignated: z.union([z.number(), text]).nullish(),
					projectCode: text.nullish(),
				}),
			)
			.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'recurringGifts.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'recurringGifts.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'recurringGifts.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				transactionSource: z.json().nullish(),
				transactionId: z.json().nullish(),
				contactId: identifier.nullish(),
				startDate: text.nullish(),
				amount: z.union([z.number(), text]).nullish(),
				frequency: text.nullish(),
				anticipatedEndDate: z.json().nullish(),
				cancelDateTimeUtc: z.json().nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				segmentId: z.json().nullish(),
				segment: z.json().nullish(),
				segmentUrl: z.json().nullish(),
				automatedPayments: flag.nullish(),
				trackPayments: flag.nullish(),
				isPrivate: flag.nullish(),
				status: text.nullish(),
				nextExpectedPaymentDate: text.nullish(),
				designations: z
					.array(
						z.looseObject({
							projectId: identifier.nullish(),
							project: text.nullish(),
							projectUrl: text.nullish(),
							amountDesignated: z.union([z.number(), text]).nullish(),
							projectCode: text.nullish(),
						}),
					)
					.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'recurringGifts.listPayments': z.looseObject({
		id: identifier,
		gift: z
			.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				giftDate: text.nullish(),
				amount: z.union([z.number(), text]).nullish(),
			})
			.nullish(),
		expectedAmount: z.union([z.number(), text]).nullish(),
		expectedPaymentDate: text.nullish(),
		dismissPaymentDate: z.json().nullish(),
		fulfillPaymentDate: text.nullish(),
	}),
	'campaigns.get': z.looseObject({
		campaignId: identifier.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		startDateTimeUtc: text.nullish(),
		endDateTimeUtc: text.nullish(),
		givingGoal: z.union([z.number(), text]).nullish(),
		newGiverGoal: z.union([z.number(), text]).nullish(),
		totalGiftGoal: z.union([z.number(), text]).nullish(),
		hashtag: text.nullish(),
		googleAnalyticsViewId: identifier.nullish(),
		googleAnalyticsCampaign: text.nullish(),
		ownerId: identifier.nullish(),
		isArchived: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'campaigns.replace': z.looseObject({
		campaignId: identifier.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		startDateTimeUtc: text.nullish(),
		endDateTimeUtc: text.nullish(),
		givingGoal: z.union([z.number(), text]).nullish(),
		newGiverGoal: z.union([z.number(), text]).nullish(),
		totalGiftGoal: z.union([z.number(), text]).nullish(),
		hashtag: text.nullish(),
		googleAnalyticsViewId: identifier.nullish(),
		googleAnalyticsCampaign: text.nullish(),
		ownerId: identifier.nullish(),
		isArchived: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'campaigns.create': z.looseObject({
		campaignId: identifier.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		startDateTimeUtc: text.nullish(),
		endDateTimeUtc: text.nullish(),
		givingGoal: z.union([z.number(), text]).nullish(),
		newGiverGoal: z.union([z.number(), text]).nullish(),
		totalGiftGoal: z.union([z.number(), text]).nullish(),
		hashtag: text.nullish(),
		googleAnalyticsViewId: identifier.nullish(),
		googleAnalyticsCampaign: text.nullish(),
		ownerId: identifier.nullish(),
		isArchived: flag.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'campaigns.listSteps': z.array(text.nullable()),
	'campaigns.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'campaigns.query': z.looseObject({
		list: z.array(
			z.looseObject({
				campaignId: identifier.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				startDateTimeUtc: text.nullish(),
				endDateTimeUtc: text.nullish(),
				givingGoal: z.union([z.number(), text]).nullish(),
				newGiverGoal: z.union([z.number(), text]).nullish(),
				totalGiftGoal: z.union([z.number(), text]).nullish(),
				hashtag: text.nullish(),
				googleAnalyticsViewId: identifier.nullish(),
				googleAnalyticsCampaign: text.nullish(),
				ownerId: identifier.nullish(),
				isArchived: flag.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'communications.listByCampaign': z.looseObject({
		list: z.array(
			z.looseObject({
				communicationId: identifier.nullish(),
				name: text.nullish(),
				campaignId: identifier.nullish(),
				campaignName: text.nullish(),
				channelType: text.nullish(),
				communicationType: text.nullish(),
				startDateTimeUtc: text.nullish(),
				givingGoal: z.union([z.number(), text]).nullish(),
				projectId: identifier.nullish(),
				projectCode: text.nullish(),
				projectName: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'communications.get': z.looseObject({
		communicationId: identifier.nullish(),
		name: text.nullish(),
		campaignId: identifier.nullish(),
		campaignName: text.nullish(),
		channelType: text.nullish(),
		communicationType: text.nullish(),
		startDateTimeUtc: text.nullish(),
		givingGoal: z.union([z.number(), text]).nullish(),
		projectId: identifier.nullish(),
		projectCode: text.nullish(),
		projectName: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'communications.listChannelTypes': z.array(text.nullable()),
	'communications.listTypes': z.array(text.nullable()),
	'communications.create': z.looseObject({
		communicationId: identifier.nullish(),
		name: text.nullish(),
		campaignId: identifier.nullish(),
		campaignName: text.nullish(),
		channelType: text.nullish(),
		communicationType: text.nullish(),
		startDateTimeUtc: text.nullish(),
		givingGoal: z.union([z.number(), text]).nullish(),
		projectId: identifier.nullish(),
		projectCode: text.nullish(),
		projectName: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'communications.query': z.looseObject({
		list: z.array(
			z.looseObject({
				communicationId: identifier.nullish(),
				name: text.nullish(),
				campaignId: identifier.nullish(),
				campaignName: text.nullish(),
				channelType: text.nullish(),
				communicationType: text.nullish(),
				startDateTimeUtc: text.nullish(),
				givingGoal: z.union([z.number(), text]).nullish(),
				projectId: identifier.nullish(),
				projectCode: text.nullish(),
				projectName: text.nullish(),
				description: text.nullish(),
				dataSegmentDescription: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				lastModifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'communications.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'segments.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactQueryId: identifier.nullish(),
				receiptSegmentId: identifier.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				code: text.nullish(),
				communicationId: identifier.nullish(),
				communicationName: text.nullish(),
				campaignId: identifier.nullish(),
				campaignName: text.nullish(),
				segmentOrganizerId: identifier.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'segments.get': z.looseObject({
		id: identifier,
		contactQueryId: identifier.nullish(),
		receiptSegmentId: identifier.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		code: text.nullish(),
		communicationId: identifier.nullish(),
		communicationName: text.nullish(),
		campaignId: identifier.nullish(),
		campaignName: text.nullish(),
		segmentOrganizerId: identifier.nullish(),
	}),
	'segments.replace': z.looseObject({
		id: identifier,
		contactQueryId: identifier.nullish(),
		receiptSegmentId: identifier.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		code: text.nullish(),
		communicationId: identifier.nullish(),
		communicationName: text.nullish(),
		campaignId: identifier.nullish(),
		campaignName: text.nullish(),
		segmentOrganizerId: identifier.nullish(),
	}),
	'segments.getByCode': z.looseObject({
		id: identifier,
		contactQueryId: identifier.nullish(),
		receiptSegmentId: identifier.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		code: text.nullish(),
		communicationId: identifier.nullish(),
		communicationName: text.nullish(),
		campaignId: identifier.nullish(),
		campaignName: text.nullish(),
		segmentOrganizerId: identifier.nullish(),
	}),
	'segments.search': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactQueryId: identifier.nullish(),
				receiptSegmentId: identifier.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				code: text.nullish(),
				communicationId: identifier.nullish(),
				communicationName: text.nullish(),
				campaignId: identifier.nullish(),
				campaignName: text.nullish(),
				segmentOrganizerId: identifier.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'segments.create': z.looseObject({
		id: identifier,
		contactQueryId: identifier.nullish(),
		receiptSegmentId: identifier.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		code: text.nullish(),
		communicationId: identifier.nullish(),
		communicationName: text.nullish(),
		campaignId: identifier.nullish(),
		campaignName: text.nullish(),
		segmentOrganizerId: identifier.nullish(),
	}),
	'projects.get': z.looseObject({
		id: identifier,
		enableSync: flag.nullish(),
		name: text.nullish(),
		projectCode: text.nullish(),
		externalAccountingCode: text.nullish(),
		onlineDisplayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		parentId: z.json().nullish(),
		parentName: z.json().nullish(),
		isSubProject: flag.nullish(),
		inventoryStatus: text.nullish(),
		type: text.nullish(),
		location: text.nullish(),
		isRestrictedToGiftSpecifications: flag.nullish(),
		isLimitedToFinancialNeed: flag.nullish(),
		isPublic: flag.nullish(),
		isActive: flag.nullish(),
		isAvailableOnline: flag.nullish(),
		isTaxDeductible: flag.nullish(),
		treatAsAccountsPayable: flag.nullish(),
		beginningBalance: z.union([z.number(), text]).nullish(),
		currentBalance: z.union([z.number(), text]).nullish(),
		financialNeedType: text.nullish(),
		financialNeedFrequency: text.nullish(),
		financialNeedAmount: z.union([z.number(), text]).nullish(),
		startDate: text.nullish(),
		endDate: text.nullish(),
		durationType: text.nullish(),
		lifeToDateGiving: z.union([z.number(), text]).nullish(),
		lifeToDateGiftCount: z.union([z.number(), text]).nullish(),
		lifeToDateGiversCount: z.union([z.number(), text]).nullish(),
		lifeToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiving: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiftCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiversCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		giftSpecifications: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), text]).nullish(),
					frequency: text.nullish(),
				}),
			)
			.nullish(),
		customFields: custom.nullish(),
	}),
	'projects.replace': z.looseObject({
		id: identifier,
		enableSync: flag.nullish(),
		name: text.nullish(),
		projectCode: text.nullish(),
		externalAccountingCode: text.nullish(),
		onlineDisplayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		parentId: z.json().nullish(),
		parentName: z.json().nullish(),
		isSubProject: flag.nullish(),
		inventoryStatus: text.nullish(),
		type: text.nullish(),
		location: text.nullish(),
		isRestrictedToGiftSpecifications: flag.nullish(),
		isLimitedToFinancialNeed: flag.nullish(),
		isPublic: flag.nullish(),
		isActive: flag.nullish(),
		isAvailableOnline: flag.nullish(),
		isTaxDeductible: flag.nullish(),
		treatAsAccountsPayable: flag.nullish(),
		beginningBalance: z.union([z.number(), text]).nullish(),
		currentBalance: z.union([z.number(), text]).nullish(),
		financialNeedType: text.nullish(),
		financialNeedFrequency: text.nullish(),
		financialNeedAmount: z.union([z.number(), text]).nullish(),
		startDate: text.nullish(),
		endDate: text.nullish(),
		durationType: text.nullish(),
		lifeToDateGiving: z.union([z.number(), text]).nullish(),
		lifeToDateGiftCount: z.union([z.number(), text]).nullish(),
		lifeToDateGiversCount: z.union([z.number(), text]).nullish(),
		lifeToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiving: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiftCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiversCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		giftSpecifications: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), text]).nullish(),
					frequency: text.nullish(),
				}),
			)
			.nullish(),
		customFields: custom.nullish(),
	}),
	'projects.getByCode': z.looseObject({
		id: identifier,
		enableSync: flag.nullish(),
		name: text.nullish(),
		projectCode: text.nullish(),
		externalAccountingCode: text.nullish(),
		onlineDisplayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		parentId: z.json().nullish(),
		parentName: z.json().nullish(),
		isSubProject: flag.nullish(),
		inventoryStatus: text.nullish(),
		type: text.nullish(),
		location: text.nullish(),
		isRestrictedToGiftSpecifications: flag.nullish(),
		isLimitedToFinancialNeed: flag.nullish(),
		isPublic: flag.nullish(),
		isActive: flag.nullish(),
		isAvailableOnline: flag.nullish(),
		isTaxDeductible: flag.nullish(),
		treatAsAccountsPayable: flag.nullish(),
		beginningBalance: z.union([z.number(), text]).nullish(),
		currentBalance: z.union([z.number(), text]).nullish(),
		financialNeedType: text.nullish(),
		financialNeedFrequency: text.nullish(),
		financialNeedAmount: z.union([z.number(), text]).nullish(),
		startDate: text.nullish(),
		endDate: text.nullish(),
		durationType: text.nullish(),
		lifeToDateGiving: z.union([z.number(), text]).nullish(),
		lifeToDateGiftCount: z.union([z.number(), text]).nullish(),
		lifeToDateGiversCount: z.union([z.number(), text]).nullish(),
		lifeToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiving: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiftCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiversCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		giftSpecifications: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), text]).nullish(),
					frequency: text.nullish(),
				}),
			)
			.nullish(),
		customFields: custom.nullish(),
	}),
	'projects.search': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				enableSync: flag.nullish(),
				name: text.nullish(),
				projectCode: text.nullish(),
				externalAccountingCode: text.nullish(),
				onlineDisplayName: text.nullish(),
				description: text.nullish(),
				photoUrl: text.nullish(),
				parentId: identifier.nullish(),
				parentName: text.nullish(),
				isSubProject: flag.nullish(),
				inventoryStatus: text.nullish(),
				type: text.nullish(),
				location: text.nullish(),
				isRestrictedToGiftSpecifications: flag.nullish(),
				isLimitedToFinancialNeed: flag.nullish(),
				isPublic: flag.nullish(),
				isActive: flag.nullish(),
				isAvailableOnline: flag.nullish(),
				isTaxDeductible: flag.nullish(),
				treatAsAccountsPayable: flag.nullish(),
				beginningBalance: z.union([z.number(), text]).nullish(),
				currentBalance: z.union([z.number(), text]).nullish(),
				financialNeedType: text.nullish(),
				financialNeedFrequency: text.nullish(),
				financialNeedAmount: z.union([z.number(), text]).nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
				durationType: text.nullish(),
				lifeToDateGiving: z.union([z.number(), text]).nullish(),
				lifeToDateGiftCount: z.union([z.number(), text]).nullish(),
				lifeToDateGiversCount: z.union([z.number(), text]).nullish(),
				lifeToDateExpenseTotal: z.union([z.number(), text]).nullish(),
				calendarYearToDateGiving: z.union([z.number(), text]).nullish(),
				calendarYearToDateGiftCount: z.union([z.number(), text]).nullish(),
				calendarYearToDateGiversCount: z.union([z.number(), text]).nullish(),
				calendarYearToDateExpenseTotal: z.union([z.number(), text]).nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				giftSpecifications: z
					.array(
						z.looseObject({
							amount: z.union([z.number(), text]).nullish(),
							frequency: text.nullish(),
						}),
					)
					.nullish(),
				customFields: custom.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'projects.create': z.looseObject({
		id: identifier,
		enableSync: flag.nullish(),
		name: text.nullish(),
		projectCode: text.nullish(),
		externalAccountingCode: text.nullish(),
		onlineDisplayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		parentId: z.json().nullish(),
		parentName: z.json().nullish(),
		isSubProject: flag.nullish(),
		inventoryStatus: text.nullish(),
		type: text.nullish(),
		location: text.nullish(),
		isRestrictedToGiftSpecifications: flag.nullish(),
		isLimitedToFinancialNeed: flag.nullish(),
		isPublic: flag.nullish(),
		isActive: flag.nullish(),
		isAvailableOnline: flag.nullish(),
		isTaxDeductible: flag.nullish(),
		treatAsAccountsPayable: flag.nullish(),
		beginningBalance: z.union([z.number(), text]).nullish(),
		currentBalance: z.union([z.number(), text]).nullish(),
		financialNeedType: text.nullish(),
		financialNeedFrequency: text.nullish(),
		financialNeedAmount: z.union([z.number(), text]).nullish(),
		startDate: text.nullish(),
		endDate: text.nullish(),
		durationType: text.nullish(),
		lifeToDateGiving: z.union([z.number(), text]).nullish(),
		lifeToDateGiftCount: z.union([z.number(), text]).nullish(),
		lifeToDateGiversCount: z.union([z.number(), text]).nullish(),
		lifeToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiving: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiftCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiversCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		giftSpecifications: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), text]).nullish(),
					frequency: text.nullish(),
				}),
			)
			.nullish(),
		customFields: custom.nullish(),
	}),
	'projects.updateMany': custom,
	'projects.holdStatus': z.null(),
	'projects.setBalance': z.looseObject({
		id: identifier,
		enableSync: flag.nullish(),
		name: text.nullish(),
		projectCode: text.nullish(),
		externalAccountingCode: text.nullish(),
		onlineDisplayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		parentId: z.json().nullish(),
		parentName: z.json().nullish(),
		isSubProject: flag.nullish(),
		inventoryStatus: text.nullish(),
		type: text.nullish(),
		location: text.nullish(),
		isRestrictedToGiftSpecifications: flag.nullish(),
		isLimitedToFinancialNeed: flag.nullish(),
		isPublic: flag.nullish(),
		isActive: flag.nullish(),
		isAvailableOnline: flag.nullish(),
		isTaxDeductible: flag.nullish(),
		treatAsAccountsPayable: flag.nullish(),
		beginningBalance: z.union([z.number(), text]).nullish(),
		currentBalance: z.union([z.number(), text]).nullish(),
		financialNeedType: text.nullish(),
		financialNeedFrequency: text.nullish(),
		financialNeedAmount: z.union([z.number(), text]).nullish(),
		startDate: text.nullish(),
		endDate: text.nullish(),
		durationType: text.nullish(),
		lifeToDateGiving: z.union([z.number(), text]).nullish(),
		lifeToDateGiftCount: z.union([z.number(), text]).nullish(),
		lifeToDateGiversCount: z.union([z.number(), text]).nullish(),
		lifeToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiving: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiftCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateGiversCount: z.union([z.number(), text]).nullish(),
		calendarYearToDateExpenseTotal: z.union([z.number(), text]).nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		giftSpecifications: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), text]).nullish(),
					frequency: text.nullish(),
				}),
			)
			.nullish(),
		customFields: custom.nullish(),
	}),
	'projects.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'projects.listTypes': z.array(text.nullable()),
	'projects.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'projects.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				enableSync: flag.nullish(),
				name: text.nullish(),
				projectCode: text.nullish(),
				externalAccountingCode: text.nullish(),
				onlineDisplayName: text.nullish(),
				description: text.nullish(),
				photoUrl: text.nullish(),
				parentId: identifier.nullish(),
				parentName: text.nullish(),
				isSubProject: flag.nullish(),
				inventoryStatus: text.nullish(),
				type: text.nullish(),
				location: text.nullish(),
				isRestrictedToGiftSpecifications: flag.nullish(),
				isLimitedToFinancialNeed: flag.nullish(),
				isPublic: flag.nullish(),
				isActive: flag.nullish(),
				isAvailableOnline: flag.nullish(),
				isTaxDeductible: flag.nullish(),
				treatAsAccountsPayable: flag.nullish(),
				beginningBalance: z.union([z.number(), text]).nullish(),
				currentBalance: z.union([z.number(), text]).nullish(),
				financialNeedType: text.nullish(),
				financialNeedFrequency: text.nullish(),
				financialNeedAmount: z.union([z.number(), text]).nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
				durationType: text.nullish(),
				lifeToDateGiving: z.union([z.number(), text]).nullish(),
				lifeToDateGiftCount: z.union([z.number(), text]).nullish(),
				lifeToDateGiversCount: z.union([z.number(), text]).nullish(),
				lifeToDateExpenseTotal: z.union([z.number(), text]).nullish(),
				calendarYearToDateGiving: z.union([z.number(), text]).nullish(),
				calendarYearToDateGiftCount: z.union([z.number(), text]).nullish(),
				calendarYearToDateGiversCount: z.union([z.number(), text]).nullish(),
				calendarYearToDateExpenseTotal: z.union([z.number(), text]).nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				giftSpecifications: z
					.array(
						z.looseObject({
							amount: z.union([z.number(), text]).nullish(),
							frequency: text.nullish(),
						}),
					)
					.nullish(),
				customFields: custom.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'projectExpenses.list': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				projectId: identifier.nullish(),
				projectName: text.nullish(),
				projectCode: text.nullish(),
				parentProjectId: identifier.nullish(),
				parentProjectName: text.nullish(),
				parentProjectCode: text.nullish(),
				expenseAmount: z.union([z.number(), text]).nullish(),
				expenseDate: text.nullish(),
				accountingCode: text.nullish(),
				expenseDescription: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'projectExpenses.create': z.looseObject({
		id: identifier,
		projectId: identifier.nullish(),
		projectName: text.nullish(),
		projectCode: text.nullish(),
		parentProjectId: identifier.nullish(),
		parentProjectName: text.nullish(),
		parentProjectCode: text.nullish(),
		expenseAmount: z.union([z.number(), text]).nullish(),
		expenseDate: text.nullish(),
		accountingCode: text.nullish(),
		expenseDescription: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'projectExpenses.get': z.looseObject({
		id: identifier,
		projectId: identifier.nullish(),
		projectName: text.nullish(),
		projectCode: text.nullish(),
		parentProjectId: identifier.nullish(),
		parentProjectName: text.nullish(),
		parentProjectCode: text.nullish(),
		expenseAmount: z.union([z.number(), text]).nullish(),
		expenseDate: text.nullish(),
		accountingCode: text.nullish(),
		expenseDescription: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'projectExpenses.replace': z.looseObject({
		id: identifier,
		projectId: identifier.nullish(),
		projectName: text.nullish(),
		projectCode: text.nullish(),
		parentProjectId: identifier.nullish(),
		parentProjectName: text.nullish(),
		parentProjectCode: text.nullish(),
		expenseAmount: z.union([z.number(), text]).nullish(),
		expenseDate: text.nullish(),
		accountingCode: text.nullish(),
		expenseDescription: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'projectExpenses.createMany': z.null(),
	'projectNotes.listByProject': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				createdByAvatarUrl: text.nullish(),
				type: text.nullish(),
				note: text.nullish(),
				important: flag.nullish(),
				isPrivate: flag.nullish(),
				binaryPath: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'projectNotes.get': z.looseObject({
		id: identifier,
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		createdByAvatarUrl: text.nullish(),
		type: text.nullish(),
		note: text.nullish(),
		important: flag.nullish(),
		isPrivate: flag.nullish(),
		binaryPath: z.json().nullish(),
	}),
	'projectNotes.replace': z.looseObject({
		id: identifier,
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		createdByAvatarUrl: text.nullish(),
		type: text.nullish(),
		note: text.nullish(),
		important: flag.nullish(),
		isPrivate: flag.nullish(),
		binaryPath: z.json().nullish(),
	}),
	'projectNotes.remove': z.null(),
	'projectNotes.create': z.looseObject({
		id: identifier,
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		createdByAvatarUrl: z.json().nullish(),
		type: text.nullish(),
		note: text.nullish(),
		important: flag.nullish(),
		isPrivate: flag.nullish(),
		binaryPath: z.json().nullish(),
	}),
	'projectNotes.listTypes': z.array(text.nullable()),
	'projectRoles.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				contactName: text.nullish(),
				projectDesignationId: identifier.nullish(),
				projectDesignationName: text.nullish(),
				projectRoleTypeId: identifier.nullish(),
				projectRoleType: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'projectRoles.listByProject': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				contactId: identifier.nullish(),
				contactName: text.nullish(),
				projectDesignationId: identifier.nullish(),
				projectDesignationName: text.nullish(),
				projectRoleTypeId: identifier.nullish(),
				projectRoleType: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'projectRoles.get': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		contactName: text.nullish(),
		projectDesignationId: identifier.nullish(),
		projectDesignationName: text.nullish(),
		projectRoleTypeId: identifier.nullish(),
		projectRoleType: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'projectRoles.replace': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		contactName: text.nullish(),
		projectDesignationId: identifier.nullish(),
		projectDesignationName: text.nullish(),
		projectRoleTypeId: identifier.nullish(),
		projectRoleType: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'projectRoles.remove': z.null(),
	'projectRoles.create': z.looseObject({
		id: identifier,
		contactId: identifier.nullish(),
		contactName: text.nullish(),
		projectDesignationId: identifier.nullish(),
		projectDesignationName: text.nullish(),
		projectRoleTypeId: identifier.nullish(),
		projectRoleType: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'projectRoles.listTypes': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				role: text.nullish(),
				isEnabled: flag.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'events.list': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				address1: text.nullish(),
				address2: z.json().nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postal: text.nullish(),
				country: text.nullish(),
				eventViewUrl: text.nullish(),
				name: text.nullish(),
				eventType: text.nullish(),
				locationName: text.nullish(),
				displayAddress: text.nullish(),
				geocodeAddress: text.nullish(),
				startDateTime: text.nullish(),
				endDateTime: text.nullish(),
				timeZone: text.nullish(),
				description: text.nullish(),
				specialInstructions: text.nullish(),
				inviteOnly: flag.nullish(),
				rsvpRequired: flag.nullish(),
				totalInvites: z.union([z.number(), text]).nullish(),
				totalRsvps: z.union([z.number(), text]).nullish(),
				totalAttended: z.union([z.number(), text]).nullish(),
				totalGifts: z.union([z.number(), text]).nullish(),
				totalGiving: text.nullish(),
				communicationId: z.json().nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				eventContactsUrl: text.nullish(),
				generosityEventContacts: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							eventContactUrl: text.nullish(),
							contactId: identifier.nullish(),
							contactUrl: text.nullish(),
							displayName: text.nullish(),
							firstName: text.nullish(),
							avatarUrl: text.nullish(),
							primaryPhone: text.nullish(),
							primaryEmail: text.nullish(),
						}),
					)
					.nullish(),
				tables: z.array(text.nullable()).nullish(),
				meals: z.array(text.nullable()).nullish(),
				eventInvitationsUrl: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'events.create': z.looseObject({
		id: identifier,
		address1: text.nullish(),
		address2: z.json().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		postal: text.nullish(),
		country: text.nullish(),
		eventViewUrl: text.nullish(),
		name: text.nullish(),
		eventType: text.nullish(),
		locationName: text.nullish(),
		displayAddress: text.nullish(),
		geocodeAddress: text.nullish(),
		startDateTime: text.nullish(),
		endDateTime: text.nullish(),
		timeZone: text.nullish(),
		description: text.nullish(),
		specialInstructions: z.json().nullish(),
		inviteOnly: flag.nullish(),
		rsvpRequired: flag.nullish(),
		totalInvites: z.union([z.number(), text]).nullish(),
		totalRsvps: z.union([z.number(), text]).nullish(),
		totalAttended: z.union([z.number(), text]).nullish(),
		totalGifts: z.union([z.number(), text]).nullish(),
		totalGiving: text.nullish(),
		communicationId: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		eventContactsUrl: text.nullish(),
		generosityEventContacts: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					eventContactUrl: text.nullish(),
					contactId: identifier.nullish(),
					contactUrl: text.nullish(),
					displayName: text.nullish(),
					firstName: text.nullish(),
					avatarUrl: text.nullish(),
					primaryPhone: text.nullish(),
					primaryEmail: text.nullish(),
				}),
			)
			.nullish(),
		tables: z.array(text.nullable()).nullish(),
		meals: z.array(text.nullable()).nullish(),
		eventInvitationsUrl: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'events.get': z.looseObject({
		id: identifier,
		address1: text.nullish(),
		address2: z.json().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		postal: text.nullish(),
		country: text.nullish(),
		eventViewUrl: text.nullish(),
		name: text.nullish(),
		eventType: text.nullish(),
		locationName: text.nullish(),
		displayAddress: text.nullish(),
		geocodeAddress: text.nullish(),
		startDateTime: text.nullish(),
		endDateTime: text.nullish(),
		timeZone: text.nullish(),
		description: text.nullish(),
		specialInstructions: text.nullish(),
		inviteOnly: flag.nullish(),
		rsvpRequired: flag.nullish(),
		totalInvites: z.union([z.number(), text]).nullish(),
		totalRsvps: z.union([z.number(), text]).nullish(),
		totalAttended: z.union([z.number(), text]).nullish(),
		totalGifts: z.union([z.number(), text]).nullish(),
		totalGiving: text.nullish(),
		communicationId: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		eventContactsUrl: text.nullish(),
		generosityEventContacts: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					eventContactUrl: text.nullish(),
					contactId: identifier.nullish(),
					contactUrl: text.nullish(),
					displayName: text.nullish(),
					firstName: text.nullish(),
					avatarUrl: text.nullish(),
					primaryPhone: text.nullish(),
					primaryEmail: text.nullish(),
				}),
			)
			.nullish(),
		tables: z.array(text.nullable()).nullish(),
		meals: z.array(text.nullable()).nullish(),
		eventInvitationsUrl: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'events.replace': z.looseObject({
		id: identifier,
		address1: text.nullish(),
		address2: z.json().nullish(),
		city: text.nullish(),
		state: text.nullish(),
		postal: text.nullish(),
		country: text.nullish(),
		eventViewUrl: text.nullish(),
		name: text.nullish(),
		eventType: text.nullish(),
		locationName: text.nullish(),
		displayAddress: text.nullish(),
		geocodeAddress: text.nullish(),
		startDateTime: text.nullish(),
		endDateTime: text.nullish(),
		timeZone: text.nullish(),
		description: text.nullish(),
		specialInstructions: text.nullish(),
		inviteOnly: flag.nullish(),
		rsvpRequired: flag.nullish(),
		totalInvites: z.union([z.number(), text]).nullish(),
		totalRsvps: z.union([z.number(), text]).nullish(),
		totalAttended: z.union([z.number(), text]).nullish(),
		totalGifts: z.union([z.number(), text]).nullish(),
		totalGiving: text.nullish(),
		communicationId: z.json().nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		eventContactsUrl: text.nullish(),
		generosityEventContacts: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					eventContactUrl: text.nullish(),
					contactId: identifier.nullish(),
					contactUrl: text.nullish(),
					displayName: text.nullish(),
					firstName: text.nullish(),
					avatarUrl: text.nullish(),
					primaryPhone: text.nullish(),
					primaryEmail: text.nullish(),
				}),
			)
			.nullish(),
		tables: z.array(text.nullable()).nullish(),
		meals: z.array(text.nullable()).nullish(),
		eventInvitationsUrl: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'events.remove': z.null(),
	'events.find': z.array(
		z.looseObject({
			id: identifier.nullish(),
			address1: text.nullish(),
			address2: text.nullish(),
			city: text.nullish(),
			state: text.nullish(),
			postal: text.nullish(),
			country: text.nullish(),
			eventViewUrl: text.nullish(),
			name: text.nullish(),
			eventType: text.nullish(),
			locationName: text.nullish(),
			displayAddress: text.nullish(),
			geocodeAddress: text.nullish(),
			startDateTime: text.nullish(),
			endDateTime: text.nullish(),
			timeZone: text.nullish(),
			description: text.nullish(),
			specialInstructions: text.nullish(),
			inviteOnly: flag.nullish(),
			rsvpRequired: flag.nullish(),
			totalInvites: z.union([z.number(), text]).nullish(),
			totalRsvps: z.union([z.number(), text]).nullish(),
			totalAttended: z.union([z.number(), text]).nullish(),
			totalGifts: z.union([z.number(), text]).nullish(),
			totalGiving: text.nullish(),
			communicationId: identifier.nullish(),
			eventContactsUrl: text.nullish(),
			generosityEventContacts: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						eventContactUrl: text.nullish(),
						contactId: identifier.nullish(),
						contactUrl: text.nullish(),
						displayName: text.nullish(),
						firstName: text.nullish(),
						avatarUrl: text.nullish(),
						primaryPhone: text.nullish(),
						primaryEmail: text.nullish(),
					}),
				)
				.nullish(),
			tables: z.array(text.nullable()).nullish(),
			meals: z.array(text.nullable()).nullish(),
			eventInvitationsUrl: text.nullish(),
			customFields: z
				.array(
					z.looseObject({
						name: text.nullish(),
						value: text.nullish(),
						displayName: text.nullish(),
					}),
				)
				.nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'events.listTypes': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				isEnabled: flag.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'events.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'events.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'events.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				address1: text.nullish(),
				address2: z.json().nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postal: text.nullish(),
				country: text.nullish(),
				eventViewUrl: text.nullish(),
				name: text.nullish(),
				eventType: text.nullish(),
				locationName: text.nullish(),
				displayAddress: text.nullish(),
				geocodeAddress: text.nullish(),
				startDateTime: text.nullish(),
				endDateTime: text.nullish(),
				timeZone: text.nullish(),
				description: text.nullish(),
				specialInstructions: text.nullish(),
				inviteOnly: flag.nullish(),
				rsvpRequired: flag.nullish(),
				totalInvites: z.union([z.number(), text]).nullish(),
				totalRsvps: z.union([z.number(), text]).nullish(),
				totalAttended: z.union([z.number(), text]).nullish(),
				totalGifts: z.union([z.number(), text]).nullish(),
				totalGiving: text.nullish(),
				communicationId: z.json().nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				eventContactsUrl: text.nullish(),
				generosityEventContacts: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							eventContactUrl: text.nullish(),
							contactId: identifier.nullish(),
							contactUrl: text.nullish(),
							displayName: text.nullish(),
							firstName: text.nullish(),
							avatarUrl: text.nullish(),
							primaryPhone: text.nullish(),
							primaryEmail: text.nullish(),
						}),
					)
					.nullish(),
				tables: z.array(text.nullable()).nullish(),
				meals: z.array(text.nullable()).nullish(),
				eventInvitationsUrl: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'eventAttendees.list': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				schedule: text.nullish(),
				table: text.nullish(),
				meal: text.nullish(),
				eventInvitationUrl: text.nullish(),
				contactId: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				invitee: text.nullish(),
				contactUrl: text.nullish(),
				event: text.nullish(),
				eventId: identifier.nullish(),
				eventViewUrl: text.nullish(),
				location: text.nullish(),
				startDateTime: text.nullish(),
				endDateTime: text.nullish(),
				timeZone: text.nullish(),
				rsvp: text.nullish(),
				attended: text.nullish(),
				emailAddress: text.nullish(),
				invited: text.nullish(),
				emailStatus: text.nullish(),
				emailSent: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'eventAttendees.create': z.looseObject({
		id: identifier,
		schedule: text.nullish(),
		table: text.nullish(),
		meal: text.nullish(),
		eventInvitationUrl: text.nullish(),
		contactId: identifier.nullish(),
		contactIndividualId: identifier.nullish(),
		invitee: text.nullish(),
		contactUrl: text.nullish(),
		event: text.nullish(),
		eventId: identifier.nullish(),
		eventViewUrl: text.nullish(),
		location: text.nullish(),
		startDateTime: text.nullish(),
		endDateTime: text.nullish(),
		timeZone: text.nullish(),
		rsvp: text.nullish(),
		attended: text.nullish(),
		emailAddress: text.nullish(),
		invited: text.nullish(),
		emailStatus: text.nullish(),
		emailSent: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'eventAttendees.get': z.looseObject({
		id: identifier,
		schedule: text.nullish(),
		table: text.nullish(),
		meal: text.nullish(),
		eventInvitationUrl: text.nullish(),
		contactId: identifier.nullish(),
		contactIndividualId: identifier.nullish(),
		invitee: text.nullish(),
		contactUrl: text.nullish(),
		event: text.nullish(),
		eventId: identifier.nullish(),
		eventViewUrl: text.nullish(),
		location: text.nullish(),
		startDateTime: text.nullish(),
		endDateTime: text.nullish(),
		timeZone: text.nullish(),
		rsvp: text.nullish(),
		attended: text.nullish(),
		emailAddress: text.nullish(),
		invited: text.nullish(),
		emailStatus: text.nullish(),
		emailSent: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'eventAttendees.replace': z.looseObject({
		id: identifier,
		schedule: text.nullish(),
		table: text.nullish(),
		meal: text.nullish(),
		eventInvitationUrl: text.nullish(),
		contactId: identifier.nullish(),
		contactIndividualId: identifier.nullish(),
		invitee: text.nullish(),
		contactUrl: text.nullish(),
		event: text.nullish(),
		eventId: identifier.nullish(),
		eventViewUrl: text.nullish(),
		location: text.nullish(),
		startDateTime: text.nullish(),
		endDateTime: text.nullish(),
		timeZone: text.nullish(),
		rsvp: text.nullish(),
		attended: text.nullish(),
		emailAddress: text.nullish(),
		invited: text.nullish(),
		emailStatus: text.nullish(),
		emailSent: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'eventAttendees.remove': z.null(),
	'eventAttendees.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'eventAttendees.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'eventAttendees.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				schedule: text.nullish(),
				table: text.nullish(),
				meal: text.nullish(),
				eventInvitationUrl: text.nullish(),
				contactId: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				invitee: text.nullish(),
				contactUrl: text.nullish(),
				event: text.nullish(),
				eventId: identifier.nullish(),
				eventViewUrl: text.nullish(),
				location: text.nullish(),
				startDateTime: text.nullish(),
				endDateTime: text.nullish(),
				timeZone: text.nullish(),
				rsvp: text.nullish(),
				attended: text.nullish(),
				emailAddress: text.nullish(),
				invited: text.nullish(),
				emailStatus: text.nullish(),
				emailSent: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'eventOrganizers.list': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				eventContactUrl: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				contactId: identifier.nullish(),
				contactUrl: text.nullish(),
				displayName: text.nullish(),
				firstName: text.nullish(),
				avatarUrl: text.nullish(),
				primaryPhone: text.nullish(),
				primaryEmail: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'eventOrganizers.create': z.looseObject({
		id: identifier,
		eventContactUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		displayName: text.nullish(),
		firstName: text.nullish(),
		avatarUrl: text.nullish(),
		primaryPhone: text.nullish(),
		primaryEmail: text.nullish(),
	}),
	'eventOrganizers.get': z.looseObject({
		id: identifier,
		eventContactUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		displayName: text.nullish(),
		firstName: text.nullish(),
		avatarUrl: text.nullish(),
		primaryPhone: text.nullish(),
		primaryEmail: text.nullish(),
	}),
	'eventOrganizers.remove': z.null(),
	'grants.listByContact': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				grantUrl: text.nullish(),
				giftsAppliedUrl: text.nullish(),
				ownerId: identifier.nullish(),
				title: text.nullish(),
				grantingOrganizationId: identifier.nullish(),
				grantingOrganizationUrl: text.nullish(),
				description: text.nullish(),
				referenceId: identifier.nullish(),
				receivingOrganizationId: z.json().nullish(),
				receivingOrganizationUrl: z.json().nullish(),
				projectUrl: text.nullish(),
				projectId: identifier.nullish(),
				project: text.nullish(),
				dueDateUtc: text.nullish(),
				totalAnticipatedAmount: z.union([z.number(), text]).nullish(),
				status: text.nullish(),
				submissionDateUtc: text.nullish(),
				anticipatedAwardDateUtc: text.nullish(),
				pointOfContactName: text.nullish(),
				pointOfContactEmail: text.nullish(),
				pointOfContactPhone: text.nullish(),
				website: text.nullish(),
				awardedGrant: flag.nullish(),
				awardedAmount: z.union([z.number(), text]).nullish(),
				awardedDateUtc: text.nullish(),
				awardTerms: text.nullish(),
				grantType: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'grants.get': z.looseObject({
		id: identifier,
		grantUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		ownerId: identifier.nullish(),
		title: text.nullish(),
		grantingOrganizationId: identifier.nullish(),
		grantingOrganizationUrl: text.nullish(),
		description: text.nullish(),
		referenceId: identifier.nullish(),
		receivingOrganizationId: z.json().nullish(),
		receivingOrganizationUrl: z.json().nullish(),
		projectUrl: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		dueDateUtc: text.nullish(),
		totalAnticipatedAmount: z.union([z.number(), text]).nullish(),
		status: text.nullish(),
		submissionDateUtc: text.nullish(),
		anticipatedAwardDateUtc: text.nullish(),
		pointOfContactName: text.nullish(),
		pointOfContactEmail: text.nullish(),
		pointOfContactPhone: text.nullish(),
		website: text.nullish(),
		awardedGrant: flag.nullish(),
		awardedAmount: z.union([z.number(), text]).nullish(),
		awardedDateUtc: text.nullish(),
		awardTerms: text.nullish(),
		grantType: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'grants.replace': z.looseObject({
		id: identifier,
		grantUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		ownerId: identifier.nullish(),
		title: text.nullish(),
		grantingOrganizationId: identifier.nullish(),
		grantingOrganizationUrl: text.nullish(),
		description: text.nullish(),
		referenceId: identifier.nullish(),
		receivingOrganizationId: z.json().nullish(),
		receivingOrganizationUrl: z.json().nullish(),
		projectUrl: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		dueDateUtc: text.nullish(),
		totalAnticipatedAmount: z.union([z.number(), text]).nullish(),
		status: text.nullish(),
		submissionDateUtc: text.nullish(),
		anticipatedAwardDateUtc: text.nullish(),
		pointOfContactName: text.nullish(),
		pointOfContactEmail: text.nullish(),
		pointOfContactPhone: text.nullish(),
		website: text.nullish(),
		awardedGrant: flag.nullish(),
		awardedAmount: z.union([z.number(), text]).nullish(),
		awardedDateUtc: text.nullish(),
		awardTerms: text.nullish(),
		grantType: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'grants.remove': z.null(),
	'grants.getByReferenceId': z.looseObject({
		id: identifier,
		grantUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		ownerId: identifier.nullish(),
		title: text.nullish(),
		grantingOrganizationId: identifier.nullish(),
		grantingOrganizationUrl: text.nullish(),
		description: text.nullish(),
		referenceId: identifier.nullish(),
		receivingOrganizationId: z.json().nullish(),
		receivingOrganizationUrl: z.json().nullish(),
		projectUrl: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		dueDateUtc: text.nullish(),
		totalAnticipatedAmount: z.union([z.number(), text]).nullish(),
		status: text.nullish(),
		submissionDateUtc: text.nullish(),
		anticipatedAwardDateUtc: text.nullish(),
		pointOfContactName: text.nullish(),
		pointOfContactEmail: text.nullish(),
		pointOfContactPhone: text.nullish(),
		website: text.nullish(),
		awardedGrant: flag.nullish(),
		awardedAmount: z.union([z.number(), text]).nullish(),
		awardedDateUtc: text.nullish(),
		awardTerms: text.nullish(),
		grantType: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'grants.listGifts': z.array(
		z.looseObject({
			id: identifier.nullish(),
			transactionSource: z.json().nullish(),
			transactionId: z.json().nullish(),
			contactId: identifier.nullish(),
			contactName: text.nullish(),
			contactUrl: text.nullish(),
			giftType: text.nullish(),
			giftTypeFormatted: text.nullish(),
			giftDate: text.nullish(),
			giftDateFormatted: text.nullish(),
			amount: z.union([z.number(), text]).nullish(),
			amountFormatted: text.nullish(),
			currencyCode: text.nullish(),
			exchangeRate: z.union([z.number(), text]).nullish(),
			baseCurrencyCode: text.nullish(),
			batch: text.nullish(),
			batchId: identifier.nullish(),
			importId: identifier.nullish(),
			virtuousGivingPaymentId: z.json().nullish(),
			payoutId: z.json().nullish(),
			payoutDateTimeUtc: z.json().nullish(),
			traceId: z.json().nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
			segmentId: identifier.nullish(),
			segment: text.nullish(),
			segmentCode: text.nullish(),
			segmentUrl: text.nullish(),
			mediaOutletId: z.json().nullish(),
			mediaOutlet: z.json().nullish(),
			grantId: identifier.nullish(),
			grant: text.nullish(),
			grantUrl: text.nullish(),
			notes: text.nullish(),
			tribute: z.json().nullish(),
			tributeId: z.json().nullish(),
			tributeType: z.json().nullish(),
			acknowledgeeIndividualId: z.json().nullish(),
			receiptDate: text.nullish(),
			receiptDateFormatted: text.nullish(),
			contactPassthroughId: z.json().nullish(),
			contactPassthroughUrl: z.json().nullish(),
			contactIndividualId: z.json().nullish(),
			cashAccountingCode: z.json().nullish(),
			giftAskId: z.json().nullish(),
			contactMembershipId: z.json().nullish(),
			giftDesignations: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						projectId: identifier.nullish(),
						project: text.nullish(),
						projectCode: text.nullish(),
						externalAccountingCode: text.nullish(),
						projectType: text.nullish(),
						projectLocation: text.nullish(),
						projectUrl: text.nullish(),
						amountDesignated: z.union([z.number(), text]).nullish(),
						display: text.nullish(),
					}),
				)
				.nullish(),
			giftPremiums: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						premiumId: identifier.nullish(),
						premium: text.nullish(),
						premiumUrl: text.nullish(),
						quantity: text.nullish(),
						display: text.nullish(),
						createDateTimeUtc: text.nullish(),
						createdByUser: text.nullish(),
						modifiedDateTimeUtc: text.nullish(),
						modifiedByUser: text.nullish(),
					}),
				)
				.nullish(),
			pledgePayments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						expectedPaymentDate: text.nullish(),
						expectedAmount: z.union([z.number(), text]).nullish(),
						giftId: identifier.nullish(),
						actualAmount: z.union([z.number(), text]).nullish(),
					}),
				)
				.nullish(),
			recurringGiftPayments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						gift: z
							.looseObject({
								id: identifier.nullish(),
								contactId: identifier.nullish(),
								giftDate: text.nullish(),
								amount: text.nullish(),
							})
							.nullish(),
						expectedAmount: text.nullish(),
						expectedPaymentDate: text.nullish(),
						dismissPaymentDate: text.nullish(),
						fulfillPaymentDate: text.nullish(),
					}),
				)
				.nullish(),
			giftUrl: text.nullish(),
			isPrivate: flag.nullish(),
			isTaxDeductible: flag.nullish(),
			customFields: z
				.array(
					z.looseObject({
						name: text.nullish(),
						value: text.nullish(),
						displayName: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'grants.create': z.looseObject({
		id: identifier,
		grantUrl: text.nullish(),
		giftsAppliedUrl: text.nullish(),
		ownerId: identifier.nullish(),
		title: text.nullish(),
		grantingOrganizationId: identifier.nullish(),
		grantingOrganizationUrl: text.nullish(),
		description: text.nullish(),
		referenceId: identifier.nullish(),
		receivingOrganizationId: z.json().nullish(),
		receivingOrganizationUrl: z.json().nullish(),
		projectUrl: text.nullish(),
		projectId: identifier.nullish(),
		project: text.nullish(),
		dueDateUtc: text.nullish(),
		totalAnticipatedAmount: z.union([z.number(), text]).nullish(),
		status: text.nullish(),
		submissionDateUtc: text.nullish(),
		anticipatedAwardDateUtc: text.nullish(),
		pointOfContactName: text.nullish(),
		pointOfContactEmail: text.nullish(),
		pointOfContactPhone: text.nullish(),
		website: text.nullish(),
		awardedGrant: flag.nullish(),
		awardedAmount: z.json().nullish(),
		awardedDateUtc: z.json().nullish(),
		awardTerms: z.json().nullish(),
		grantType: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'grants.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'grants.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'grants.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				grantUrl: text.nullish(),
				giftsAppliedUrl: text.nullish(),
				ownerId: identifier.nullish(),
				title: text.nullish(),
				grantingOrganizationId: identifier.nullish(),
				grantingOrganizationUrl: text.nullish(),
				description: text.nullish(),
				referenceId: identifier.nullish(),
				receivingOrganizationId: z.json().nullish(),
				receivingOrganizationUrl: z.json().nullish(),
				projectUrl: text.nullish(),
				projectId: identifier.nullish(),
				project: text.nullish(),
				dueDateUtc: text.nullish(),
				totalAnticipatedAmount: z.union([z.number(), text]).nullish(),
				status: text.nullish(),
				submissionDateUtc: text.nullish(),
				anticipatedAwardDateUtc: text.nullish(),
				pointOfContactName: text.nullish(),
				pointOfContactEmail: text.nullish(),
				pointOfContactPhone: text.nullish(),
				website: text.nullish(),
				awardedGrant: flag.nullish(),
				awardedAmount: z.union([z.number(), text]).nullish(),
				awardedDateUtc: text.nullish(),
				awardTerms: text.nullish(),
				grantType: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'volunteerOpportunities.list': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				url: text.nullish(),
				description: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				anytime: flag.nullish(),
				startDateTime: text.nullish(),
				endDateTime: text.nullish(),
				timeZone: text.nullish(),
				isActive: flag.nullish(),
				isLocalOnly: flag.nullish(),
				currentPriority: text.nullish(),
				currentNeed: z.union([z.number(), text]).nullish(),
				preferredNumberOfHours: z.union([z.number(), text]).nullish(),
				anywhere: flag.nullish(),
				locationName: text.nullish(),
				address1: text.nullish(),
				address2: text.nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postal: text.nullish(),
				country: text.nullish(),
				totalVolunteers: z.union([z.number(), text]).nullish(),
				totalVolunteerHours: z.union([z.number(), text]).nullish(),
				currentNeedFilledPercentage: z.union([z.number(), text]).nullish(),
				hoursFilledPercentage: z.union([z.number(), text]).nullish(),
				volunteerOrganizers: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							contactId: identifier.nullish(),
							contactIndividualId: identifier.nullish(),
							displayName: text.nullish(),
							firstName: text.nullish(),
							avatarUrl: z.json().nullish(),
							primaryPhone: text.nullish(),
							primaryEmail: text.nullish(),
							contactUrl: text.nullish(),
							volunteerOrganizerUrl: text.nullish(),
							volunteerOpportunityUrl: text.nullish(),
						}),
					)
					.nullish(),
				volunteerOpportunityUrl: text.nullish(),
				volunteerOrganizersUrl: text.nullish(),
				volunteersUrl: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'volunteerOpportunities.create': z.looseObject({
		id: identifier,
		volunteerOpportunityUrl: text.nullish(),
		name: text.nullish(),
		locationName: text.nullish(),
		displayAddress: text.nullish(),
		startDateTime: text.nullish(),
		endDateTime: text.nullish(),
		preferredDateTime: text.nullish(),
		timeZone: text.nullish(),
		description: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		isActive: flag.nullish(),
		isLocalOnly: flag.nullish(),
		preferredNumberOfHours: z.union([z.number(), text]).nullish(),
		projectId: identifier.nullish(),
		totalVolunteers: z.union([z.number(), text]).nullish(),
		totalVolunteerHours: z.union([z.number(), text]).nullish(),
		volunteerOrganizers: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					volunteerOrganizerUrl: text.nullish(),
					contactId: identifier.nullish(),
					displayName: text.nullish(),
					firstName: text.nullish(),
					avatarUrl: text.nullish(),
					primaryPhone: text.nullish(),
					primaryEmail: text.nullish(),
					contactUrl: text.nullish(),
					volunteerOpportunityUrl: text.nullish(),
				}),
			)
			.nullish(),
		currentNeed: z.union([z.number(), text]).nullish(),
		currentPriority: text.nullish(),
		currentPriorityName: text.nullish(),
		currentNeedFilledPercentage: z.union([z.number(), text]).nullish(),
		hoursFilledPercentage: z.union([z.number(), text]).nullish(),
		volunteerOrganizersUrl: text.nullish(),
		volunteersUrl: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'volunteerOpportunities.get': z.looseObject({
		id: identifier,
		volunteerOpportunityUrl: text.nullish(),
		name: text.nullish(),
		locationName: text.nullish(),
		displayAddress: text.nullish(),
		startDateTime: text.nullish(),
		endDateTime: text.nullish(),
		preferredDateTime: text.nullish(),
		timeZone: text.nullish(),
		description: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		isActive: flag.nullish(),
		isLocalOnly: flag.nullish(),
		preferredNumberOfHours: z.union([z.number(), text]).nullish(),
		projectId: identifier.nullish(),
		totalVolunteers: z.union([z.number(), text]).nullish(),
		totalVolunteerHours: z.union([z.number(), text]).nullish(),
		volunteerOrganizers: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					volunteerOrganizerUrl: text.nullish(),
					contactId: identifier.nullish(),
					displayName: text.nullish(),
					firstName: text.nullish(),
					avatarUrl: text.nullish(),
					primaryPhone: text.nullish(),
					primaryEmail: text.nullish(),
					contactUrl: text.nullish(),
					volunteerOpportunityUrl: text.nullish(),
				}),
			)
			.nullish(),
		currentNeed: z.union([z.number(), text]).nullish(),
		currentPriority: text.nullish(),
		currentPriorityName: text.nullish(),
		currentNeedFilledPercentage: z.union([z.number(), text]).nullish(),
		hoursFilledPercentage: z.union([z.number(), text]).nullish(),
		volunteerOrganizersUrl: text.nullish(),
		volunteersUrl: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'volunteerOpportunities.replace': z.looseObject({
		id: identifier,
		volunteerOpportunityUrl: text.nullish(),
		name: text.nullish(),
		locationName: text.nullish(),
		displayAddress: text.nullish(),
		startDateTime: text.nullish(),
		endDateTime: text.nullish(),
		preferredDateTime: text.nullish(),
		timeZone: text.nullish(),
		description: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		isActive: flag.nullish(),
		isLocalOnly: flag.nullish(),
		preferredNumberOfHours: z.union([z.number(), text]).nullish(),
		projectId: identifier.nullish(),
		totalVolunteers: z.union([z.number(), text]).nullish(),
		totalVolunteerHours: z.union([z.number(), text]).nullish(),
		volunteerOrganizers: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					volunteerOrganizerUrl: text.nullish(),
					contactId: identifier.nullish(),
					displayName: text.nullish(),
					firstName: text.nullish(),
					avatarUrl: text.nullish(),
					primaryPhone: text.nullish(),
					primaryEmail: text.nullish(),
					contactUrl: text.nullish(),
					volunteerOpportunityUrl: text.nullish(),
				}),
			)
			.nullish(),
		currentNeed: z.union([z.number(), text]).nullish(),
		currentPriority: text.nullish(),
		currentPriorityName: text.nullish(),
		currentNeedFilledPercentage: z.union([z.number(), text]).nullish(),
		hoursFilledPercentage: z.union([z.number(), text]).nullish(),
		volunteerOrganizersUrl: text.nullish(),
		volunteersUrl: text.nullish(),
		customFields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					value: text.nullish(),
					displayName: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'volunteerOpportunities.remove': z.null(),
	'volunteerOpportunities.listCustomFields': z.array(
		z.looseObject({
			dataType: text.nullish(),
			name: text.nullish(),
			displayName: text.nullish(),
			options: z.array(text.nullable()).nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'volunteerOpportunities.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(z.json()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'volunteerOpportunities.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				url: text.nullish(),
				description: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				anytime: flag.nullish(),
				startDateTime: text.nullish(),
				endDateTime: text.nullish(),
				timeZone: text.nullish(),
				isActive: flag.nullish(),
				isLocalOnly: flag.nullish(),
				currentPriority: text.nullish(),
				currentNeed: z.union([z.number(), text]).nullish(),
				preferredNumberOfHours: z.union([z.number(), text]).nullish(),
				anywhere: flag.nullish(),
				locationName: text.nullish(),
				address1: text.nullish(),
				address2: text.nullish(),
				city: text.nullish(),
				state: text.nullish(),
				postal: text.nullish(),
				country: text.nullish(),
				totalVolunteers: z.union([z.number(), text]).nullish(),
				totalVolunteerHours: z.union([z.number(), text]).nullish(),
				currentNeedFilledPercentage: z.union([z.number(), text]).nullish(),
				hoursFilledPercentage: z.union([z.number(), text]).nullish(),
				volunteerOrganizers: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							contactId: identifier.nullish(),
							contactIndividualId: identifier.nullish(),
							displayName: text.nullish(),
							firstName: text.nullish(),
							avatarUrl: z.json().nullish(),
							primaryPhone: text.nullish(),
							primaryEmail: text.nullish(),
							contactUrl: text.nullish(),
							volunteerOrganizerUrl: text.nullish(),
							volunteerOpportunityUrl: text.nullish(),
						}),
					)
					.nullish(),
				volunteerOpportunityUrl: text.nullish(),
				volunteerOrganizersUrl: text.nullish(),
				volunteersUrl: text.nullish(),
				customFields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							value: text.nullish(),
							displayName: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'volunteers.list': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				volunteerUrl: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				contactId: identifier.nullish(),
				contactUrl: text.nullish(),
				displayName: text.nullish(),
				firstName: text.nullish(),
				avatarUrl: text.nullish(),
				primaryPhone: text.nullish(),
				primaryEmail: text.nullish(),
				totalHours: z.union([z.number(), text]).nullish(),
				timesVolunteered: z.union([z.number(), text]).nullish(),
				volunteerAttendanceUrl: text.nullish(),
				volunteerOpportunityId: identifier.nullish(),
				volunteerOpportunityUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'volunteers.create': z.looseObject({
		id: identifier,
		volunteerUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		displayName: text.nullish(),
		firstName: text.nullish(),
		avatarUrl: text.nullish(),
		primaryPhone: text.nullish(),
		primaryEmail: text.nullish(),
		totalHours: z.union([z.number(), text]).nullish(),
		timesVolunteered: z.union([z.number(), text]).nullish(),
		volunteerAttendanceUrl: text.nullish(),
		volunteerOpportunityId: identifier.nullish(),
		volunteerOpportunityUrl: text.nullish(),
	}),
	'volunteers.get': z.looseObject({
		id: identifier,
		volunteerUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
		contactId: identifier.nullish(),
		contactUrl: text.nullish(),
		displayName: text.nullish(),
		firstName: text.nullish(),
		avatarUrl: text.nullish(),
		primaryPhone: text.nullish(),
		primaryEmail: text.nullish(),
		totalHours: z.union([z.number(), text]).nullish(),
		timesVolunteered: z.union([z.number(), text]).nullish(),
		volunteerAttendanceUrl: text.nullish(),
		volunteerOpportunityId: identifier.nullish(),
		volunteerOpportunityUrl: text.nullish(),
	}),
	'volunteers.remove': z.null(),
	'volunteers.search': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				volunteerUrl: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				contactId: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				contactUrl: text.nullish(),
				displayName: text.nullish(),
				firstName: text.nullish(),
				avatarUrl: text.nullish(),
				primaryPhone: text.nullish(),
				primaryEmail: text.nullish(),
				totalHours: z.union([z.number(), text]).nullish(),
				timesVolunteered: z.union([z.number(), text]).nullish(),
				volunteerAttendanceUrl: text.nullish(),
				volunteerOpportunityId: identifier.nullish(),
				volunteerOpportunityUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'volunteers.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(z.json()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'volunteers.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				volunteerUrl: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
				contactId: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				contactUrl: text.nullish(),
				displayName: text.nullish(),
				firstName: text.nullish(),
				avatarUrl: text.nullish(),
				primaryPhone: text.nullish(),
				primaryEmail: text.nullish(),
				totalHours: z.union([z.number(), text]).nullish(),
				timesVolunteered: z.union([z.number(), text]).nullish(),
				volunteerAttendanceUrl: text.nullish(),
				volunteerOpportunityId: identifier.nullish(),
				volunteerOpportunityUrl: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'volunteerAttendance.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			volunteerAttendanceUrl: text.nullish(),
			volunteerId: identifier.nullish(),
			volunteerUrl: text.nullish(),
			volunteerOpportunityId: identifier.nullish(),
			volunteerOpportunityUrl: text.nullish(),
			hours: z.union([z.number(), text]).nullish(),
			startDateTimeUtc: text.nullish(),
			startDateTime: text.nullish(),
			endDateTimeUtc: text.nullish(),
			endDateTime: text.nullish(),
			timeZone: text.nullish(),
			createDateTimeUtc: text.nullish(),
			createdByUser: text.nullish(),
			modifiedDateTimeUtc: text.nullish(),
			modifiedByUser: text.nullish(),
		}),
	),
	'volunteerAttendance.create': z.looseObject({
		id: identifier,
		volunteerAttendanceUrl: text.nullish(),
		volunteerId: identifier.nullish(),
		volunteerUrl: text.nullish(),
		volunteerOpportunityId: identifier.nullish(),
		volunteerOpportunityUrl: text.nullish(),
		hours: z.union([z.number(), text]).nullish(),
		startDateTimeUtc: text.nullish(),
		startDateTime: text.nullish(),
		endDateTimeUtc: text.nullish(),
		endDateTime: text.nullish(),
		timeZone: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'volunteerAttendance.get': z.looseObject({
		id: identifier,
		volunteerAttendanceUrl: text.nullish(),
		volunteerId: identifier.nullish(),
		volunteerUrl: text.nullish(),
		volunteerOpportunityId: identifier.nullish(),
		volunteerOpportunityUrl: text.nullish(),
		hours: z.union([z.number(), text]).nullish(),
		startDateTimeUtc: text.nullish(),
		startDateTime: text.nullish(),
		endDateTimeUtc: text.nullish(),
		endDateTime: text.nullish(),
		timeZone: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'volunteerAttendance.replace': z.looseObject({
		id: identifier,
		volunteerAttendanceUrl: text.nullish(),
		volunteerId: identifier.nullish(),
		volunteerUrl: text.nullish(),
		volunteerOpportunityId: identifier.nullish(),
		volunteerOpportunityUrl: text.nullish(),
		hours: z.union([z.number(), text]).nullish(),
		startDateTimeUtc: text.nullish(),
		startDateTime: text.nullish(),
		endDateTimeUtc: text.nullish(),
		endDateTime: text.nullish(),
		timeZone: text.nullish(),
		createDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		modifiedByUser: text.nullish(),
	}),
	'volunteerAttendance.remove': z.null(),
	'volunteerOrganizers.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			contactIndividualId: identifier.nullish(),
			contactId: identifier.nullish(),
			displayName: text.nullish(),
			firstName: text.nullish(),
			primaryPhone: text.nullish(),
			primaryEmail: text.nullish(),
			avatarUrl: text.nullish(),
			contactUrl: text.nullish(),
			volunteerOrganizerUrl: text.nullish(),
			volunteerOpportunityUrl: text.nullish(),
		}),
	),
	'volunteerOrganizers.create': z.looseObject({
		id: identifier,
		contactIndividualId: identifier.nullish(),
		volunteerOrganizerUrl: text.nullish(),
		contactId: identifier.nullish(),
		displayName: text.nullish(),
		firstName: text.nullish(),
		avatarUrl: text.nullish(),
		primaryPhone: text.nullish(),
		primaryEmail: text.nullish(),
		contactUrl: text.nullish(),
		volunteerOpportunityUrl: text.nullish(),
	}),
	'volunteerOrganizers.get': z.looseObject({
		id: identifier,
		contactIndividualId: identifier.nullish(),
		volunteerOrganizerUrl: text.nullish(),
		contactId: identifier.nullish(),
		displayName: text.nullish(),
		firstName: text.nullish(),
		avatarUrl: text.nullish(),
		primaryPhone: text.nullish(),
		primaryEmail: text.nullish(),
		contactUrl: text.nullish(),
		volunteerOpportunityUrl: text.nullish(),
	}),
	'volunteerOrganizers.remove': z.null(),
	'emails.search': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				name: text.nullish(),
				subject: text.nullish(),
				fromName: text.nullish(),
				fromEmail: text.nullish(),
				html: text.nullish(),
				createDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				modifiedByUser: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'emails.send': custom,
	'emailLists.search': z.looseObject({
		list: z.array(
			z.looseObject({
				emailListId: identifier.nullish(),
				name: text.nullish(),
				total: z.union([z.number(), text]).nullish(),
				totalUnsubscribes: z.union([z.number(), text]).nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'emailLists.addIndividuals': custom,
	'search.all': z.looseObject({
		contacts: z
			.looseObject({
				hits: z
					.array(
						z.looseObject({
							document: z
								.looseObject({
									contactId: identifier.nullish(),
									contactType: text.nullish(),
									contactSubtype: text.nullish(),
									contactName: text.nullish(),
									informalName: text.nullish(),
									formalName: text.nullish(),
									alternateName: text.nullish(),
									individualId: identifier.nullish(),
									individualName: text.nullish(),
									isPrimary: flag.nullish(),
									address: text.nullish(),
									email: text.nullish(),
									phoneNumber: text.nullish(),
									isArchived: flag.nullish(),
								})
								.nullish(),
							highlights: z
								.array(
									z.looseObject({
										field: text.nullish(),
										snippet: text.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				total: z.union([z.number(), text]).nullish(),
			})
			.nullish(),
		individuals: z
			.looseObject({
				hits: z
					.array(
						z.looseObject({
							document: z
								.looseObject({
									contactId: identifier.nullish(),
									contactType: text.nullish(),
									contactSubtype: text.nullish(),
									contactName: text.nullish(),
									informalName: text.nullish(),
									formalName: text.nullish(),
									alternateName: text.nullish(),
									individualId: identifier.nullish(),
									individualName: text.nullish(),
									isPrimary: flag.nullish(),
									address: text.nullish(),
									email: text.nullish(),
									phoneNumber: text.nullish(),
									isArchived: flag.nullish(),
								})
								.nullish(),
							highlights: z
								.array(
									z.looseObject({
										field: text.nullish(),
										snippet: text.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				total: z.union([z.number(), text]).nullish(),
			})
			.nullish(),
		entities: z
			.looseObject({
				hits: z
					.array(
						z.looseObject({
							document: z
								.looseObject({
									entityId: identifier.nullish(),
									entityType: text.nullish(),
									title: text.nullish(),
									code: text.nullish(),
									description: text.nullish(),
									metadata: text.nullish(),
									total: z.union([z.number(), text]).nullish(),
								})
								.nullish(),
							highlights: z
								.array(
									z.looseObject({
										field: text.nullish(),
										snippet: text.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				total: z.union([z.number(), text]).nullish(),
			})
			.nullish(),
	}),
	'tasks.create': z.looseObject({
		id: identifier,
		taskType: text.nullish(),
		task: text.nullish(),
		description: text.nullish(),
		dueDateTime: text.nullish(),
		dueDateTimeUtc: text.nullish(),
		taskStatus: text.nullish(),
		taskStatusDisplayName: text.nullish(),
		resolutionDateTimeUtc: z.json().nullish(),
		isResolved: flag.nullish(),
		isPastDue: flag.nullish(),
		taskKind: text.nullish(),
		taskKindDisplayName: text.nullish(),
		contactId: identifier.nullish(),
		contactIndividualId: z.json().nullish(),
		contact: text.nullish(),
		contactUrl: text.nullish(),
	}),
	'tasks.get': z.looseObject({
		id: identifier,
		taskType: text.nullish(),
		task: text.nullish(),
		description: text.nullish(),
		dueDateTime: text.nullish(),
		dueDateTimeUtc: text.nullish(),
		taskStatus: text.nullish(),
		taskStatusDisplayName: text.nullish(),
		resolutionDateTimeUtc: z.json().nullish(),
		isResolved: flag.nullish(),
		isPastDue: flag.nullish(),
		contactId: identifier.nullish(),
		contact: text.nullish(),
		contactUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		createdByAvatarUrl: z.json().nullish(),
		modifiedByUser: text.nullish(),
		taskKind: text.nullish(),
		taskKindDisplayName: text.nullish(),
		contactIndividualId: identifier.nullish(),
	}),
	'tasks.replace': z.looseObject({
		id: identifier,
		taskType: text.nullish(),
		task: text.nullish(),
		description: text.nullish(),
		dueDateTime: text.nullish(),
		dueDateTimeUtc: text.nullish(),
		taskStatus: text.nullish(),
		taskStatusDisplayName: text.nullish(),
		taskKind: text.nullish(),
		taskKindDisplayName: text.nullish(),
		resolutionDateTimeUtc: z.json().nullish(),
		isResolved: flag.nullish(),
		isPastDue: flag.nullish(),
		contactId: identifier.nullish(),
		contactIndividualId: identifier.nullish(),
		contact: text.nullish(),
		contactUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		createdByAvatarUrl: z.json().nullish(),
		modifiedByUser: text.nullish(),
	}),
	'tasks.setStatus': z.looseObject({
		id: identifier,
		taskType: text.nullish(),
		task: text.nullish(),
		description: text.nullish(),
		dueDateTime: text.nullish(),
		dueDateTimeUtc: text.nullish(),
		taskStatus: text.nullish(),
		taskStatusDisplayName: text.nullish(),
		resolutionDateTimeUtc: text.nullish(),
		isResolved: flag.nullish(),
		isPastDue: flag.nullish(),
		contactId: identifier.nullish(),
		contact: text.nullish(),
		contactUrl: text.nullish(),
		createDateTimeUtc: text.nullish(),
		modifiedDateTimeUtc: text.nullish(),
		createdByUser: text.nullish(),
		createdByAvatarUrl: z.json().nullish(),
		modifiedByUser: text.nullish(),
		taskKind: text.nullish(),
		taskKindDisplayName: text.nullish(),
		contactIndividualId: identifier.nullish(),
	}),
	'tasks.listTypes': z.array(text.nullable()),
	'tasks.query': z.looseObject({
		list: z.array(
			z.looseObject({
				id: identifier.nullish(),
				taskType: text.nullish(),
				task: text.nullish(),
				description: text.nullish(),
				dueDateTime: text.nullish(),
				dueDateTimeUtc: text.nullish(),
				taskStatus: text.nullish(),
				taskStatusDisplayName: text.nullish(),
				taskKind: text.nullish(),
				taskKindDisplayName: text.nullish(),
				resolutionDateTimeUtc: text.nullish(),
				isResolved: flag.nullish(),
				isPastDue: flag.nullish(),
				contactId: identifier.nullish(),
				contactIndividualId: identifier.nullish(),
				contact: text.nullish(),
				contactUrl: text.nullish(),
				createDateTimeUtc: text.nullish(),
				modifiedDateTimeUtc: text.nullish(),
				createdByUser: text.nullish(),
				createdByAvatarUrl: text.nullish(),
				modifiedByUser: text.nullish(),
			}),
		),
		total: z.union([z.number(), text]).nullish(),
	}),
	'tasks.getQueryOptions': z.looseObject({
		options: z
			.array(
				z.looseObject({
					parameter: text.nullish(),
					type: text.nullish(),
					operatorOptions: z
						.array(
							z.looseObject({
								operator: text.nullish(),
								multipleValuesAllowed: flag.nullish(),
								valueRequired: flag.nullish(),
							}),
						)
						.nullish(),
					valueOptions: z.array(text.nullable()).nullish(),
				}),
			)
			.nullish(),
		operatorOptions: z
			.array(
				z.looseObject({
					operator: text.nullish(),
					multipleValuesAllowed: flag.nullish(),
					valueRequired: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'webhooks.get': z.looseObject({
		id: identifier,
		payloadUrl: text.nullish(),
		contactCreate: flag.nullish(),
		contactUpdate: flag.nullish(),
		giftCreate: flag.nullish(),
		giftUpdate: flag.nullish(),
		giftDelete: flag.nullish(),
		projectCreate: flag.nullish(),
		projectUpdate: flag.nullish(),
		projectDelete: flag.nullish(),
		formSubmission: flag.nullish(),
		contactNoteCreate: flag.nullish(),
		contactNoteUpdate: flag.nullish(),
		contactNoteDelete: flag.nullish(),
		eventCreate: flag.nullish(),
		eventUpdate: flag.nullish(),
		eventDelete: flag.nullish(),
		active: flag.nullish(),
	}),
	'webhooks.replace': z.looseObject({
		id: identifier,
		payloadUrl: text.nullish(),
		contactCreate: flag.nullish(),
		contactUpdate: flag.nullish(),
		giftCreate: flag.nullish(),
		giftUpdate: flag.nullish(),
		giftDelete: flag.nullish(),
		projectCreate: flag.nullish(),
		projectUpdate: flag.nullish(),
		projectDelete: flag.nullish(),
		formSubmission: flag.nullish(),
		contactNoteCreate: flag.nullish(),
		contactNoteUpdate: flag.nullish(),
		contactNoteDelete: flag.nullish(),
		eventCreate: flag.nullish(),
		eventUpdate: flag.nullish(),
		eventDelete: flag.nullish(),
		active: flag.nullish(),
	}),
	'webhooks.remove': custom,
	'webhooks.create': z.looseObject({
		id: identifier,
		payloadUrl: text.nullish(),
		contactCreate: flag.nullish(),
		contactUpdate: flag.nullish(),
		giftCreate: flag.nullish(),
		giftUpdate: flag.nullish(),
		giftDelete: flag.nullish(),
		projectCreate: flag.nullish(),
		projectUpdate: flag.nullish(),
		projectDelete: flag.nullish(),
		formSubmission: flag.nullish(),
		contactNoteCreate: flag.nullish(),
		contactNoteUpdate: flag.nullish(),
		contactNoteDelete: flag.nullish(),
		eventCreate: flag.nullish(),
		eventUpdate: flag.nullish(),
		eventDelete: flag.nullish(),
		active: flag.nullish(),
	}),
	'webhooks.setActive': z.looseObject({
		id: identifier,
		payloadUrl: text.nullish(),
		contactCreate: flag.nullish(),
		contactUpdate: flag.nullish(),
		giftCreate: flag.nullish(),
		giftUpdate: flag.nullish(),
		giftDelete: flag.nullish(),
		projectCreate: flag.nullish(),
		projectUpdate: flag.nullish(),
		projectDelete: flag.nullish(),
		formSubmission: flag.nullish(),
		contactNoteCreate: flag.nullish(),
		contactNoteUpdate: flag.nullish(),
		contactNoteDelete: flag.nullish(),
		eventCreate: flag.nullish(),
		eventUpdate: flag.nullish(),
		eventDelete: flag.nullish(),
		active: flag.nullish(),
	}),
};
