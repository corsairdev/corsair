import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
export const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
export const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)?$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// The reference shows the deleted record. A blank answer or a sentence is fine too.
const deleted = z.json();
const time = z
	.union([day, moment])
	.describe('A day, or a time such as 2027-01-04T12:00:00Z.');
const text = z.string().min(1);
const paid = z.number().positive().multipleOf(0.01);
// EPAY is left out: those are payments that DoorLoop itself moves.
const method = z.enum([
	'CASH',
	'CHECK',
	'CREDIT_CARD',
	'CASHIERS_CHECK',
	'MONEY_ORDER',
	'EFT',
	'DEBIT_CARD',
	'OTHER',
]);
const leaseLines = z
	.array(
		z.strictObject({
			id: identifier
				.optional()
				.describe('The saved line to keep. Leave it out for a new one.'),
			amount: paid,
			account: identifier.describe('Account of this line, from accounts.list.'),
			memo: z.string().optional(),
		}),
	)
	.min(1);
const propertyLines = z
	.array(
		z.strictObject({
			id: identifier
				.optional()
				.describe('The saved line to keep. Leave it out for a new one.'),
			amount: z.number().multipleOf(0.01),
			account: identifier.describe('Account of this line, from accounts.list.'),
			memo: z.string().optional(),
			linkedToResourceType: z.literal('property'),
			linkedToResourceId: identifier.describe('Property of this line.'),
		}),
	)
	.min(1);
const people = z
	.array(
		z.strictObject({
			displayName: z.string().optional(),
			address: text.describe('Email address or phone number.'),
			linkedToType: z.enum([
				'USER',
				'TENANT',
				'OWNER',
				'VENDOR',
				'SYSTEM',
				'PROSPECT',
			]),
			linkedToId: identifier.optional(),
		}),
	)
	.min(1);
const named = (v: {
	firstName?: string | null;
	lastName?: string | null;
	companyName?: string | null;
}) => Boolean(v.companyName || (v.firstName && v.lastName));
const dated = (v: { dueDate?: unknown; dateType?: unknown }) =>
	!v.dueDate || v.dateType !== undefined;
const taxInfo = z
	.strictObject({
		taxpayerName: text,
		taxpayerId: z
			.string()
			.regex(/^[0-9-]{4,}$/)
			.describe(
				'The full number. DoorLoop shows only its last 4 digits later.',
			),
		taxpayerIdType: z.enum(['SSN', 'EIN', 'ITIN', 'ATIN']),
		addressFor1099SameAsPrimaryAddress: z
			.boolean()
			.describe('false needs addressFor1099.'),
		addressFor1099: z
			.strictObject({
				street1: text.optional(),
				street2: z.string().optional(),
				city: text.optional(),
				state: text.optional(),
				zip: text.optional(),
				country: text.optional(),
			})
			.optional(),
	})
	.refine(
		(v) =>
			v.addressFor1099SameAsPrimaryAddress || v.addressFor1099 !== undefined,
		{
			path: ['addressFor1099'],
			message: 'Give the address for the 1099 form',
		},
	);
// The reference shows one row and not how several come back.
const rentRow = z.looseObject({
	active: z.boolean().nullish(),
	unitId: reference.nullish(),
	unitName: z.string().nullish(),
	unitAmenities: z.array(z.string()).nullish(),
	beds: numeric.nullish(),
	baths: numeric.nullish(),
	size: numeric.nullish(),
	bedsAndBaths: z.string().nullish(),
	marketRent: numeric.nullish(),
	property: z.string().nullish(),
	pictures: z
		.array(
			z.looseObject({ rank: numeric.nullish(), url: z.string().nullish() }),
		)
		.nullish(),
	occupied: z.boolean().nullish(),
	leaseId: reference.nullish(),
	leaseName: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	term: z.string().nullish(),
	totalRecurringRent: numeric.nullish(),
	rentPerSize: numeric.nullish(),
	totalBalanceDue: numeric.nullish(),
	leaseStatus: z.string().nullish(),
	totalDepositsHeld: numeric.nullish(),
	renewalStage: z.string().nullish(),
	totalRecurringCharges: numeric.nullish(),
	totalRecurringCredits: numeric.nullish(),
	totalRecurringPayments: numeric.nullish(),
	lastPaymentDate: z.string().nullish(),
	lastPaymentAmount: numeric.nullish(),
	lastReturnedPaymentDate: z.string().nullish(),
	lastReturnedPaymentAmount: numeric.nullish(),
	nextLeaseId: reference.nullish(),
	nextLeaseName: z.string().nullish(),
	nextLeaseStart: z.string().nullish(),
	rolloverToAtWill: z.boolean().nullish(),
});
const outAccount = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	active: z.boolean().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
});
const outLease = z.looseObject({
	id: reference.nullish(),
	property: z.string().nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	reference: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	term: z.string().nullish(),
	rolloverToAtWill: z.boolean().nullish(),
	units: z.array(z.string()).nullish(),
	status: z.string().nullish(),
	evictionPending: z.boolean().nullish(),
	proofOfInsuranceRequired: z.boolean().nullish(),
	totalBalanceDue: numeric.nullish(),
	totalDepositsHeld: numeric.nullish(),
	totalRecurringRent: numeric.nullish(),
	totalRecurringPayments: numeric.nullish(),
	totalRecurringCredits: numeric.nullish(),
	totalRecurringCharges: numeric.nullish(),
	outstandingBalance: numeric.nullish(),
	currentBalance: numeric.nullish(),
	overdueBalance: numeric.nullish(),
	pastDueBalance: numeric.nullish(),
	upcomingBalance: numeric.nullish(),
	recurringRentFrequency: z.string().nullish(),
	calculatedStatus: z.string().nullish(),
	calculatedCollectionStatus: z.string().nullish(),
	expiresInDays: numeric.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	updatedBy: z.string().nullish(),
});

const usersGetCurrentInput = z.strictObject({});
const usersListInput = z.strictObject({
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const usersGetInput = z.strictObject({ user_id: segment });
const accountsListInput = z.strictObject({
	filter_type: z
		.enum([
			'ASSET_ACCOUNTS_RECEIVABLE',
			'ASSET_OTHER_CURRENT_ASSETS',
			'ASSET_BANK',
			'ASSET_FIXED_ASSETS',
			'ASSET_OTHER_ASSETS',
			'LIABILITY_ACCOUNTS_PAYABLE',
			'LIABILITY_CREDIT_CARD',
			'LIABILITY_OTHER_CURRENT_LIABILIY',
			'LIABILITY_LONG_TERM_LIABILITY',
			'EQUITY_EQUITY',
			'REVENUE_INCOME',
			'REVENUE_OTHER_INCOME',
			'EXPENSE_EXPENSE',
			'EXPENSE_OTHER_EXPENSE',
			'EXPENSE_COGS',
		])
		.optional()
		.describe('Filter by account type'),
	filter_DefaultAccountFor: z
		.enum([
			'ACCOUNTS_RECEIVABLE',
			'ACCOUNTS_PAYABLE',
			'UNAPPLIED_LEASE_PAYMENTS_INCOME',
			'UNDEPOSITED_FUNDS',
			'LATE_FEES',
			'MANAGEMENT_FEES',
			'RENTAL_INCOME',
			'SECURITY_DEPOSIT',
			'APPLICATION_FEE',
			'OPERATING_ACCOUNT',
			'TRUST_ACCOUNT',
			'OWNER_CONTRIBUTION',
			'OWNER_DISTRIBUTION',
			'OPENING_BALANCE',
			'CONVENIENCE_FEE',
			'CLEARING_ACCOUNT',
			'EQUITY_RETAINED_EARNINGS',
		])
		.optional()
		.describe(
			'Returns the account this company has designated for a given purpose. The chart of accounts is per-company, so account ids differ between companies - resolve these once per company and cache the ids rather than matching on account names.',
		),
	filter_leaseChargeItem: z
		.boolean()
		.optional()
		.describe(
			'Return only lease charge items - the catalog of things a tenant can be charged for',
		),
	filter_parentAccount: z
		.string()
		.optional()
		.describe('Return only the direct children of this account'),
	filter_ancestorAccount: z
		.string()
		.optional()
		.describe(
			'Return every account beneath this one at any depth. Use this to resolve a charge to its top-level category when a company files charges under sub-accounts - sub-accounts do not carry a filter_DefaultAccountFor value, only the top-level anchor does.',
		),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const accountsGetInput = z.strictObject({
	account_id: segment.describe('The account Id'),
});
const accountsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(1000),
		active: z.boolean(),
		type: z.enum([
			'ASSET_ACCOUNTS_RECEIVABLE',
			'ASSET_OTHER_CURRENT_ASSETS',
			'ASSET_BANK',
			'ASSET_FIXED_ASSETS',
			'ASSET_OTHER_ASSETS',
			'LIABILITY_ACCOUNTS_PAYABLE',
			'LIABILITY_CREDIT_CARD',
			'LIABILITY_OTHER_CURRENT_LIABILIY',
			'LIABILITY_LONG_TERM_LIABILITY',
			'EQUITY_EQUITY',
			'REVENUE_INCOME',
			'REVENUE_OTHER_INCOME',
			'EXPENSE_EXPENSE',
			'EXPENSE_OTHER_EXPENSE',
			'EXPENSE_COGS',
		]),
		description: z.string().optional(),
	}),
});
const accountsUpdateInput = z.strictObject({
	account_id: segment.describe('The account Id'),
	body: some(
		z.strictObject({
			name: z.string().max(1000).optional(),
			active: z.boolean().optional(),
			type: z
				.enum([
					'ASSET_ACCOUNTS_RECEIVABLE',
					'ASSET_OTHER_CURRENT_ASSETS',
					'ASSET_BANK',
					'ASSET_FIXED_ASSETS',
					'ASSET_OTHER_ASSETS',
					'LIABILITY_ACCOUNTS_PAYABLE',
					'LIABILITY_CREDIT_CARD',
					'LIABILITY_OTHER_CURRENT_LIABILIY',
					'LIABILITY_LONG_TERM_LIABILITY',
					'EQUITY_EQUITY',
					'REVENUE_INCOME',
					'REVENUE_OTHER_INCOME',
					'EXPENSE_EXPENSE',
					'EXPENSE_OTHER_EXPENSE',
					'EXPENSE_COGS',
				])
				.optional(),
			description: z.string().nullable().optional().describe('null clears it.'),
		}),
	),
});
const accountsDeleteInput = z.strictObject({
	account_id: segment.describe('The account Id'),
});
const portfoliosListInput = z.strictObject({});
const portfoliosGetInput = z.strictObject({ portfolio_id: segment });
const propertiesListInput = z.strictObject({
	filter_text: text.optional().describe('Search text.'),
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_class: z
		.enum(['RESIDENTIAL', 'COMMERCIAL'])
		.optional()
		.describe('Filter by Property Class'),
	filter_owner: z.string().optional().describe('Filter by Property Owner'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const propertiesGetInput = z.strictObject({
	property_id: segment.describe('The Property Id'),
});
const propertiesOrderPicturesInput = z.strictObject({
	property_id: segment.describe('The Property Id'),
	body: z.strictObject({
		fileIds: z
			.array(identifier)
			.min(1)
			.describe('From pictures of the property.'),
	}),
});
const propertiesRemovePictureInput = z.strictObject({
	property_id: segment.describe('The Property Id'),
	file_id: segment.describe(
		'The picture\'s "fileId", from the Property\'s "pictures"',
	),
});
const unitsListInput = z.strictObject({
	filter_group: z.string().optional().describe('Filters by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_owner: z.string().optional().describe('Filter by Owner Id'),
	filter_text: text.optional().describe('Search text.'),
	filter_active: z
		.enum(['true', 'false', 'all'])
		.optional()
		.describe(
			'Which units to return by status. Without this parameter only active units are returned. Use all for active and inactive units together, or false for only the inactive ones.',
		),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const unitsGetInput = z.strictObject({
	unit_id: segment.describe('The Unit Id'),
});
const unitsUpdateInput = z.strictObject({
	unit_id: segment.describe('The Unit Id'),
	body: some(
		z
			.strictObject({
				address: z
					.strictObject({
						street1: z.string().optional(),
						street2: z.string().optional(),
						city: z.string().optional(),
						zip: z.string().optional(),
						country: z.string().optional(),
						state: z.string().optional(),
						timezone: z
							.string()
							.optional()
							.describe('IANA time zone name, for example America/New_York'),
						lat: z.number().optional(),
						lng: z.number().optional(),
					})
					.optional(),
				addressSameAsProperty: z
					.boolean()
					.nullable()
					.optional()
					.describe(
						'If set to true, the address of this unit will be the same as the property it is linked to and the value in the "address" property will be ignored. null clears it.',
					),
				name: z.string().max(255).optional(),
				beds: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe('null clears it.'),
				baths: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe(
						'The number of bathrooms. Fractions are allowed, for example 2.5. null clears it.',
					),
				size: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe('The size of the unit in square feet. null clears it.'),
				marketRent: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe(
						'The internal market rent of the unit, used in reports such as the rent roll. The rent advertised in a listing is listing.rent. null clears it.',
					),
				description: z
					.string()
					.max(1000)
					.nullable()
					.optional()
					.describe('null clears it.'),
				amenities: z
					.array(z.string())
					.nullable()
					.optional()
					.describe(
						'Please refer to the MITS standard for a list of possible values. null clears it.',
					),
			})
			.refine((v) => !v.address || v.addressSameAsProperty === false, {
				path: ['addressSameAsProperty'],
				message: 'Send false with an address of its own',
			}),
	),
});
const unitsSetListingInput = z.strictObject({
	unit_id: segment.describe('The Unit Id'),
	body: some(
		z.strictObject({
			listing: z
				.strictObject({
					activeListing: z.boolean().optional(),
					dateAvailable: day.optional(),
					rent: z.number().optional(),
					deposit: z.number().optional(),
					contact: z
						.string()
						.optional()
						.describe(
							"Reference to the User Id who is the listing contact person. The user's contact information (Phone number, Email address) will be posted",
						),
					leaseLength: z.string().max(100).optional(),
					companySiteListingOnly: z
						.boolean()
						.optional()
						.describe(
							'When true the Unit is published only to your company site and not to the syndicated listing partners. It still counts as listed, so it keeps rental applications open.',
						),
				})
				.optional()
				.describe(
					'The advertised listing of the unit: whether it is published to listing partners or the company site, with the advertised rent, deposit, date available and contact. It is separate from rentalApplicationListing, which controls whether the unit accepts rental applications.',
				),
			rentalApplicationListing: z
				.strictObject({
					activeListing: z.boolean().optional(),
					dateAvailable: day.optional(),
					rent: z.number().optional(),
				})
				.optional()
				.describe(
					'Controls whether the Unit accepts rental applications. Forced active while "listing.activeListing" or "listing.companySiteListingOnly" is true.',
				),
		}),
	),
});
const unitsSetActiveInput = z.strictObject({
	unit_id: segment.describe('The Unit Id'),
	body: z.strictObject({ active: z.boolean() }),
});
const unitsOrderPicturesInput = z.strictObject({
	unit_id: segment.describe('The Unit Id'),
	body: z.strictObject({
		fileIds: z.array(identifier).min(1).describe('From pictures of the unit.'),
	}),
});
const unitsRemovePictureInput = z.strictObject({
	unit_id: segment.describe('The Unit Id'),
	file_id: segment.describe(
		'The picture\'s "fileId", from the Unit\'s "pictures"',
	),
});
const leasesListInput = z.strictObject({
	filter_group: z.string().optional().describe('Filters by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_owner: z.string().optional().describe('Filter by Owner Id'),
	filter_text: text.optional().describe('Search text.'),
	filter_start_date_from: time
		.optional()
		.describe('Filter by Start Date (YYYY-MM-DD)'),
	filter_start_date_to: time
		.optional()
		.describe('Filter by Start Date (YYYY-MM-DD)'),
	filter_end_date_from: time
		.optional()
		.describe('Filter by End Date (YYYY-MM-DD)'),
	filter_end_date_to: time
		.optional()
		.describe('Filter by End Date (YYYY-MM-DD)'),
	filter_propertyClass: z
		.enum(['RESIDENTIAL', 'COMMERCIAL'])
		.optional()
		.describe('Filter by Property Class'),
	filter_unit: z.string().optional().describe('Filter by Unit Id'),
	filter_tenant: z.string().optional().describe('Filter by Tenant Id'),
	filter_outstandingBalanceGreaterThan: z
		.number()
		.optional()
		.describe('Filter by Min Outstanding Balance'),
	filter_status: z
		.enum(['ACTIVE', 'INACTIVE', 'COLLECTING_FEES'])
		.optional()
		.describe('Filter by Status'),
	filter_term: z
		.enum(['Fixed', 'AtWill'])
		.optional()
		.describe('Filter by Term'),
	filter_calculatedStatus: z
		.enum([
			'ENDED',
			'ON_NOTICE',
			'IN_EVICTION',
			'PAY_OR_QUIT_EXPIRED',
			'PAY_OR_QUIT_SENT',
			'EXPIRED',
			'PRE_MOVE_IN',
			'ACTIVE',
		])
		.optional()
		.describe(
			'Collections stage, resolved by priority. NOTE: ACTIVE means active AND not in any collections state - it excludes pay-or-quit, holdover, on-notice and eviction leases, all of which are still occupied and paying. To list current occupants use leases.listTenants instead.',
		),
	filter_situation: z
		.enum([
			'BALANCE_DUE',
			'CREDIT_AVAILABLE',
			'ZERO_BALANCE',
			'EXPIRED',
			'EVICTION',
		])
		.optional()
		.describe('Filter by lease situation, derived from balance and lifecycle'),
	filter_evictionPending: z
		.boolean()
		.optional()
		.describe('Return only leases with a pending eviction'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const leasesGetInput = z.strictObject({ lease_id: segment });
const leasesListTenantsInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_lease: z.string().optional().describe('Filter by Lease Id'),
	filter_status: z
		.enum(['PAST', 'CURRENT', 'FUTURE'])
		.optional()
		.describe(
			'Occupancy status, derived from move-in and move-out dates rather than lease status - so CURRENT includes tenants in eviction, on notice, holdover and pay-or-quit. This is the recommended way to list current occupants.',
		),
	filter_text: text.optional().describe('Search text.'),
	filter_movedInAt_from: time
		.optional()
		.describe('Filter by Move In Date (YYYY-MM-DD)'),
	filter_movedInAt_to: time
		.optional()
		.describe('Filter by Move In Date (YYYY-MM-DD)'),
	filter_movedOutAt_from: time
		.optional()
		.describe('Filter by Move Out Date (YYYY-MM-DD)'),
	filter_movedOutAt_to: time
		.optional()
		.describe('Filter by Move Out Date (YYYY-MM-DD)'),
});
const leasesCreateInput = z.strictObject({
	body: z
		.strictObject({
			name: z
				.string()
				.max(1000)
				.optional()
				.describe('Defaults to the tenant names when omitted.'),
			property: z.string().min(1),
			units: z
				.array(identifier)
				.min(1)
				.describe('One or more units on the property.'),
			term: z.enum(['Fixed', 'AtWill']),
			start: day,
			end: day
				.optional()
				.describe('Required when term is Fixed; ignored when term is AtWill.'),
			rolloverToAtWill: z.boolean().optional(),
			tenants: z
				.array(
					z.union([
						identifier,
						z.strictObject({
							firstName: text,
							lastName: text,
							email: email.optional(),
							phone: text.optional(),
						}),
					]),
				)
				.min(1)
				.describe('IDs of tenants, or new ones.'),
			rent: z
				.strictObject({
					frequency: z.enum([
						'Daily',
						'Weekly',
						'Every2Weeks',
						'Monthly',
						'Every2Months',
						'Quarterly',
						'Every6Months',
						'Annually',
					]),
					start: day
						.optional()
						.describe('Defaults to the lease start date when omitted.'),
					end: day.optional(),
					lines: z
						.array(
							z.strictObject({
								account: identifier.describe(
									'Account of this line, from accounts.list.',
								),
								amount: paid,
								memo: z.string().optional(),
							}),
						)
						.min(1),
				})
				.optional(),
			securityDeposits: z
				.array(
					z.strictObject({
						date: day,
						chargeTiming: z.enum(['byDate', 'uponSigning']).optional(),
						lines: z
							.array(
								z.strictObject({
									account: identifier.describe(
										'Account of this line, from accounts.list.',
									),
									amount: paid,
									memo: z.string().optional(),
								}),
							)
							.min(1),
					}),
				)
				.min(1)
				.max(50)
				.optional(),
			oneTimeCharges: z
				.array(
					z.strictObject({
						date: day,
						lines: z
							.array(
								z.strictObject({
									account: identifier.describe(
										'Account of this line, from accounts.list.',
									),
									amount: paid,
									memo: z.string().optional(),
								}),
							)
							.min(1),
					}),
				)
				.min(1)
				.max(50)
				.optional(),
			oneTimeCredits: z
				.array(
					z.strictObject({
						date: day,
						chargeTiming: z.enum(['byDate', 'uponSigning']).optional(),
						lines: z
							.array(
								z.strictObject({
									account: identifier.describe(
										'Account of this line, from accounts.list.',
									),
									amount: paid,
									memo: z.string().optional(),
								}),
							)
							.min(1),
					}),
				)
				.min(1)
				.max(50)
				.optional(),
			recurringCharges: z
				.array(
					z.strictObject({
						frequency: z.enum([
							'Daily',
							'Weekly',
							'Every2Weeks',
							'Monthly',
							'Every2Months',
							'Quarterly',
							'Every6Months',
							'Annually',
						]),
						start: day,
						end: day.optional().describe('Omit for an open-ended schedule.'),
						lines: z
							.array(
								z.strictObject({
									account: identifier.describe(
										'Account of this line, from accounts.list.',
									),
									amount: paid,
									memo: z.string().optional(),
								}),
							)
							.min(1),
					}),
				)
				.min(1)
				.max(50)
				.optional(),
			recurringCredits: z
				.array(
					z.strictObject({
						frequency: z.enum([
							'Daily',
							'Weekly',
							'Every2Weeks',
							'Monthly',
							'Every2Months',
							'Quarterly',
							'Every6Months',
							'Annually',
						]),
						start: day,
						end: day.optional().describe('Omit for an open-ended schedule.'),
						lines: z
							.array(
								z.strictObject({
									account: identifier.describe(
										'Account of this line, from accounts.list.',
									),
									amount: paid,
									memo: z.string().optional(),
								}),
							)
							.min(1),
					}),
				)
				.min(1)
				.max(50)
				.optional(),
			residentPortalAccess: z
				.boolean()
				.describe('true lets the tenants into the tenant portal.'),
			requireRentersInsurance: z
				.boolean()
				.optional()
				.describe('The default is false.'),
			automaticLateFees: z
				.boolean()
				.optional()
				.describe('The default is false.'),
			sendWelcomeSms: z
				.boolean()
				.describe('true sends each tenant a text message.'),
		})
		.refine(
			(v) => v.term !== 'Fixed' || (v.end !== undefined && v.end > v.start),
			{ path: ['end'], message: 'A Fixed lease needs an end after its start' },
		),
});
const leasesMoveInInput = z.strictObject({
	body: z.strictObject({
		leaseId: identifier,
		movedInAt: day,
		tenants: z
			.array(
				z.strictObject({
					tenant: identifier,
					tenantPortalAccess: z.boolean().optional(),
					email: email.optional(),
					phone: text.optional(),
				}),
			)
			.min(1)
			.describe('The tenants to move in'),
		portalEnabled: z
			.boolean()
			.describe(
				'Whether the tenants being moved in get access to the tenant portal',
			),
		sendWelcomeSms: z
			.boolean()
			.describe('true sends each tenant a text message.'),
	}),
});
const leasesMoveOutInput = z.strictObject({
	body: z.strictObject({
		leaseId: identifier,
		movedOutAt: day,
		tenants: z.array(identifier).min(1).describe('Tenants who move out.'),
		moveOutNoticeAt: day.optional(),
		moveOutReason: z.string().max(100).optional(),
	}),
});
const leaseChargesListInput = z.strictObject({
	filter_lease: z.string().optional().describe('Filter by Lease Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_owner: z.string().optional().describe('Filter by Owner Id'),
	filter_date_from: time.optional().describe('Filter by Date (YYYY-MM-DD)'),
	filter_date_to: time.optional().describe('Filter by Date (YYYY-MM-DD)'),
	filter_totalBalanceGreaterThan: z
		.number()
		.optional()
		.describe(
			'Return only charges whose remaining balance exceeds this value. Use 0 to get all open (unpaid) charges.',
		),
	filter_lateFeeCharges: z
		.boolean()
		.optional()
		.describe('Return only late-fee charges'),
	filter_excludeAutomaticLateFeeCharges: z
		.boolean()
		.optional()
		.describe(
			'Exclude late fees that were generated automatically by DoorLoop',
		),
	filter_accounts: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Return only charges whose lines reference one of these account ids. Array parameter - send as filter_accounts[]=<id>. A bare scalar value is rejected with a 400.',
		),
	filter_unit: z
		.string()
		.optional()
		.describe('Return only charges on leases for this unit'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const leaseChargesGetInput = z.strictObject({ lease_charge_id: segment });
const leaseChargesCreateInput = z.strictObject({
	body: z.strictObject({
		lease: z.string().min(1),
		lines: leaseLines,
		memo: z.string().max(1000).optional(),
		reference: z
			.string()
			.max(50)
			.optional()
			.describe('If not provided one will be generated by the server'),
		date: day,
		batch: z.string().optional(),
	}),
});
const leaseChargesUpdateInput = z.strictObject({
	lease_charge_id: segment,
	body: some(
		z.strictObject({
			lease: z.string().optional(),
			lines: leaseLines.optional(),
			memo: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('null clears it.'),
			reference: z
				.string()
				.max(50)
				.nullable()
				.optional()
				.describe(
					'If not provided one will be generated by the server. null clears it.',
				),
			date: day.optional(),
			batch: z.string().nullable().optional().describe('null clears it.'),
		}),
	),
});
const leaseChargesDeleteInput = z.strictObject({ lease_charge_id: segment });
const leaseCreditsListInput = z.strictObject({
	filter_lease: z.string().optional().describe('Filter by Lease Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_owner: z.string().optional().describe('Filter by Owner Id'),
	filter_date_from: time.optional().describe('Filter by Date (YYYY-MM-DD)'),
	filter_date_to: time.optional().describe('Filter by Date (YYYY-MM-DD)'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const leaseCreditsGetInput = z.strictObject({ lease_credit_id: segment });
const leaseCreditsCreateInput = z.strictObject({
	body: z.strictObject({
		lease: z.string().min(1),
		lines: leaseLines,
		memo: z.string().max(1000).optional(),
		reference: z
			.string()
			.max(50)
			.optional()
			.describe('If not provided one will be generated by the server'),
		date: day,
		batch: z.string().optional(),
	}),
});
const leaseCreditsUpdateInput = z.strictObject({
	lease_credit_id: segment,
	body: some(
		z.strictObject({
			lease: z.string().optional(),
			lines: leaseLines.optional(),
			memo: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('null clears it.'),
			reference: z
				.string()
				.max(50)
				.nullable()
				.optional()
				.describe(
					'If not provided one will be generated by the server. null clears it.',
				),
			date: day.optional(),
			batch: z.string().nullable().optional().describe('null clears it.'),
		}),
	),
});
const leaseCreditsDeleteInput = z.strictObject({ lease_credit_id: segment });
const leasePaymentsListInput = z.strictObject({
	filter_lease: z.string().optional().describe('Filter by Lease Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_paymentMethod: z
		.enum([
			'CASH',
			'CHECK',
			'CREDIT_CARD',
			'CASHIERS_CHECK',
			'MONEY_ORDER',
			'EFT',
			'DEBIT_CARD',
			'OTHER',
			'EPAY',
		])
		.optional()
		.describe('Filter by Payment Method'),
	filter_owner: z.string().optional().describe('Filter by Owner Id'),
	filter_date_from: time.optional().describe('Filter by Date (YYYY-MM-DD)'),
	filter_date_to: time.optional().describe('Filter by Date (YYYY-MM-DD)'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const leasePaymentsGetInput = z.strictObject({
	lease_payment_id: segment.describe('The Lease Payment Id'),
});
const leasePaymentsCreateInput = z.strictObject({
	body: z.strictObject({
		reference: z.string().optional(),
		amountReceived: paid,
		paymentMethod: method.describe(
			'EFT is a bank transfer that arrived outside of DoorLoop.',
		),
		lease: z.string().min(1),
		receivedFromTenant: z.string().optional(),
		depositToAccount: identifier.describe(
			'Bank account in the books. For a property it is settings.defaultAccounts.bank_operating from properties.get.',
		),
		autoApplyPaymentOnCharges: z.boolean(),
		autoDeposit: z.boolean().optional(),
		date: day.optional().describe('Transaction date (YYYY-MM-DD)'),
	}),
});
const leasePaymentsUpdateInput = z.strictObject({
	lease_payment_id: segment.describe('The Lease Payment Id'),
	body: some(
		z.strictObject({
			reference: z.string().nullable().optional().describe('null clears it.'),
			amountReceived: paid.optional(),
			paymentMethod: method
				.describe('EFT is a bank transfer that arrived outside of DoorLoop.')
				.optional(),
			lease: z.string().optional(),
			receivedFromTenant: z
				.string()
				.nullable()
				.optional()
				.describe('null clears it.'),
			depositToAccount: identifier
				.describe(
					'Bank account in the books. For a property it is settings.defaultAccounts.bank_operating from properties.get.',
				)
				.optional(),
			autoApplyPaymentOnCharges: z.boolean().optional(),
			autoDeposit: z
				.boolean()
				.nullable()
				.optional()
				.describe('null clears it.'),
			date: day
				.nullable()
				.optional()
				.describe('Transaction date (YYYY-MM-DD). null clears it.'),
		}),
	),
});
const leasePaymentsDeleteInput = z.strictObject({
	lease_payment_id: segment.describe('The Lease Payment Id'),
});
const returnedPaymentsListInput = z.strictObject({
	filter_lease: z.string().optional().describe('Filter by Lease Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_paymentMethod: z
		.enum([
			'CASH',
			'CHECK',
			'CREDIT_CARD',
			'CASHIERS_CHECK',
			'MONEY_ORDER',
			'EFT',
			'DEBIT_CARD',
			'OTHER',
			'EPAY',
		])
		.optional()
		.describe('Filter by Payment Method'),
	filter_owner: z.string().optional().describe('Filter by Owner Id'),
	filter_date_from: time.optional().describe('Filter by Date (YYYY-MM-DD)'),
	filter_date_to: time.optional().describe('Filter by Date (YYYY-MM-DD)'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const returnedPaymentsGetInput = z.strictObject({
	lease_reversed_payment_id: segment,
});
const returnedPaymentsCreateInput = z.strictObject({
	body: z.strictObject({
		leasePayment: z
			.string()
			.min(1)
			.describe('Referenced the original Lease Payment Id that was returned'),
		lease: z.string().min(1),
		lines: leaseLines,
		memo: z.string().max(1000).optional(),
		reference: z
			.string()
			.max(50)
			.optional()
			.describe('If not provided one will be generated by the server'),
		date: day,
		batch: z.string().optional(),
	}),
});
const returnedPaymentsDeleteInput = z.strictObject({
	lease_reversed_payment_id: segment,
});
const expensesListInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_vendor: z.string().optional().describe('Filter by Vendor Id'),
	filter_tenant: z.string().optional().describe('Filter by Tenant Id'),
	filter_owner: z.string().optional().describe('Filter by Owner Id'),
	filter_payFromAccount: z
		.string()
		.optional()
		.describe('Filter by Pay From Account Id'),
	filter_date_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_date_to: time.optional().describe('Format: YYYY-MM-DD'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const expensesGetInput = z.strictObject({ expense_id: segment });
const expensesCreateInput = z.strictObject({
	body: z.strictObject({
		payFromAccount: z.string().min(1),
		paymentMethod: method.describe(
			"Lists all possible payment methods that can be used in payable and receivable transactions. Use EFT to record an electronic funds transfer that was collected outside DoorLoop. EPAY is reserved for payments processed through DoorLoop's own merchant account and requires a nested ePayInfo object.",
		),
		payToResourceType: z.string().optional(),
		payToResourceId: identifier.optional(),
		lines: propertyLines,
		memo: z.string().max(1000).optional(),
		reference: z
			.string()
			.max(255)
			.optional()
			.describe(
				'If not provided will be generated automatically by the server.',
			),
		date: day,
		batch: z.string().optional(),
	}),
});
const expensesUpdateInput = z.strictObject({
	expense_id: segment,
	body: some(
		z.strictObject({
			payFromAccount: z.string().optional(),
			paymentMethod: method
				.optional()
				.describe(
					"Lists all possible payment methods that can be used in payable and receivable transactions. Use EFT to record an electronic funds transfer that was collected outside DoorLoop. EPAY is reserved for payments processed through DoorLoop's own merchant account and requires a nested ePayInfo object.",
				),
			payToResourceType: z
				.string()
				.nullable()
				.optional()
				.describe('null clears it.'),
			payToResourceId: identifier
				.nullable()
				.optional()
				.describe('null clears it.'),
			lines: propertyLines.optional(),
			memo: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('null clears it.'),
			reference: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'If not provided will be generated automatically by the server. null clears it.',
				),
			date: day.optional(),
			batch: z.string().nullable().optional().describe('null clears it.'),
		}),
	),
});
const expensesDeleteInput = z.strictObject({ expense_id: segment });
const vendorBillsListInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_vendor: z.string().optional().describe('Filter by Vendor Id'),
	filter_date_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_date_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_due_date_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_due_date_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_openBills: z
		.boolean()
		.optional()
		.describe('If set to true will return only bills with an open balance'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const vendorBillsGetInput = z.strictObject({ vendor_bill_id: segment });
const vendorBillsCreateInput = z.strictObject({
	body: z.strictObject({
		vendor: z.string().min(1),
		lines: propertyLines,
		date: day,
		dueDate: day,
		memo: z.string().max(1000).optional(),
		reference: z
			.string()
			.max(255)
			.optional()
			.describe('If not provided wil be generated by the server.'),
		batch: z.string().optional(),
	}),
});
const vendorBillsUpdateInput = z.strictObject({
	vendor_bill_id: segment,
	body: some(
		z.strictObject({
			vendor: z.string().optional(),
			lines: propertyLines.optional(),
			date: day.optional(),
			dueDate: day.optional(),
			memo: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('null clears it.'),
			reference: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'If not provided wil be generated by the server. null clears it.',
				),
			batch: z.string().nullable().optional().describe('null clears it.'),
		}),
	),
});
const vendorBillsDeleteInput = z.strictObject({ vendor_bill_id: segment });
const vendorCreditsListInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_vendor: z.string().optional().describe('Filter by Vendor Id'),
	filter_date_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_date_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_due_date_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_due_date_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_openBills: z
		.boolean()
		.optional()
		.describe('If set to true will return only bills with an open balance'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const vendorCreditsGetInput = z.strictObject({ vendor_credit_id: segment });
const vendorCreditsCreateInput = z.strictObject({
	body: z.strictObject({
		vendor: z.string().min(1),
		lines: propertyLines,
		date: day,
		dueDate: day,
		memo: z.string().max(1000).optional(),
		reference: z
			.string()
			.max(255)
			.optional()
			.describe('If not provided wil be generated by the server.'),
		batch: z.string().optional(),
	}),
});
const vendorCreditsUpdateInput = z.strictObject({
	vendor_credit_id: segment,
	body: some(
		z.strictObject({
			vendor: z.string().optional(),
			lines: propertyLines.optional(),
			date: day.optional(),
			dueDate: day.optional(),
			memo: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('null clears it.'),
			reference: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'If not provided wil be generated by the server. null clears it.',
				),
			batch: z.string().nullable().optional().describe('null clears it.'),
		}),
	),
});
const vendorCreditsDeleteInput = z.strictObject({ vendor_credit_id: segment });
const tenantsListInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_lease: z.string().optional().describe('Filter by Lease Id'),
	filter_text: text.optional().describe('Search text.'),
	filter_unit: z.string().optional().describe('Filter by Unit Id'),
	filter_type: z
		.enum(['LEASE_TENANT', 'PROSPECT_TENANT'])
		.optional()
		.describe('Filter by Tenant Type'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const tenantsGetInput = z.strictObject({ tenant_id: segment });
const tenantsCreateInput = z.strictObject({
	body: z
		.strictObject({
			dependants: z
				.array(
					z.strictObject({
						firstName: z.string().optional(),
						middleName: z.string().optional(),
						lastName: z.string().optional(),
						dateOfBirth: z.string().optional(),
						relationship: z.string().optional(),
					}),
				)
				.optional(),
			pets: z
				.array(
					z.strictObject({
						petType: z.string().optional(),
						weight: z.number().optional(),
						age: z.number().int().optional(),
						color: z.string().max(100).optional(),
						breed: z.string().max(100).optional(),
						name: z.string().max(100).optional(),
						gender: z.string().max(100).optional(),
						isSpayedOrNeutered: z.boolean().optional(),
						isServiceAnimal: z.boolean().optional(),
						notes: z.string().max(1000).optional(),
					}),
				)
				.optional(),
			vehicles: z
				.array(
					z.strictObject({
						make: z.string().max(100).optional(),
						model: z.string().max(100).optional(),
						year: z.number().int().min(1950).max(2050).optional(),
						color: z.string().max(50).optional(),
						licensePlate: z.string().max(20).optional(),
						state: z.string().max(20).optional(),
						notes: z.string().max(1000).optional(),
					}),
				)
				.optional(),
			emergencyContacts: z
				.array(
					z.strictObject({
						name: z.string().max(255).optional(),
						relationship: z.string().max(100).optional(),
						email: z.string().max(100).optional(),
						phone: z.string().max(100).optional(),
					}),
				)
				.optional(),
			prospectInfo: z
				.strictObject({
					assignedToUser: z
						.string()
						.optional()
						.describe('The User Id this Prospect is assigned to'),
					status: z
						.enum([
							'NEW',
							'CONTACT_ATTEMPTED',
							'CONTACT_MADE',
							'SHOWING_INVITED',
							'SHOWING_SCHEDULED',
							'SHOWING_COMPLETED',
							'APPLICATION_SENT',
							'APPLICATION_IN_PROGRESS',
							'APPLICATION_SUBMITTED',
							'LEASE_OFFER_MADE',
							'LEASE_OFFER_ACCEPTED',
							'LEASE_SENT',
							'CLOSED_MOVED_IN',
							'CLOSED_LOST',
						])
						.optional(),
					interests: z
						.array(
							z.strictObject({
								property: z
									.string()
									.optional()
									.describe('Reference the Property Id'),
								unit: z.string().optional().describe('Reference the Unit Id'),
							}),
						)
						.optional()
						.describe(
							'Represents all the properties and/or units this prospect is interested moving into',
						),
					leadSource: z
						.string()
						.optional()
						.describe('References to the Tag Id'),
					minBathrooms: z.number().min(0).optional(),
					minBedrooms: z.number().min(0).optional(),
					maxRent: z.number().min(0).optional(),
					expectedMoveInDate: day.optional(),
					creditScore: z.number().int().optional(),
					monthlyIncome: z.number().optional(),
					campaignSource: z.string().optional(),
					campaignMedium: z.string().optional(),
					campaignName: z.string().optional(),
					campaignContent: z.string().optional(),
					campaignTerm: z.string().optional(),
				})
				.optional(),
			firstName: z
				.string()
				.optional()
				.describe(
					'Required, together with lastName, unless companyName is given',
				),
			middleName: z.string().optional(),
			lastName: z.string().optional(),
			gender: z.enum(['MALE', 'FEMALE', 'PREFER_NOT_TO_SAY']).optional(),
			dateOfBirth: day.optional(),
			timezone: z.string().optional(),
			company: z.boolean().optional(),
			companyName: z
				.string()
				.optional()
				.describe('Required when firstName and lastName are not given'),
			jobTitle: z.string().optional(),
			notes: z.string().optional(),
			phones: z
				.array(
					z.strictObject({
						type: z.enum(['Home', 'Work', 'Mobile', 'Fax', 'Other']),
						number: text,
					}),
				)
				.min(1)
				.optional()
				.optional(),
			emails: z
				.array(
					z.strictObject({
						type: z
							.enum(['Primary', 'Secondary', 'Personal', 'Work', 'Other'])
							.optional(),
						address: email,
					}),
				)
				.min(1)
				.optional()
				.optional(),
			primaryAddress: z
				.strictObject({
					street1: z.string().optional(),
					street2: z.string().optional(),
					city: z.string().optional(),
					zip: z.string().optional(),
					country: z.string().optional(),
					state: z.string().optional(),
					timezone: z
						.string()
						.optional()
						.describe('IANA time zone name, for example America/New_York'),
					lat: z.number().optional(),
					lng: z.number().optional(),
				})
				.optional(),
			pictureUrl: z.string().optional(),
		})
		.refine(named, {
			path: ['firstName'],
			message: 'Give firstName and lastName, or companyName',
		}),
});
const tenantsUpdateInput = z.strictObject({
	tenant_id: segment,
	body: some(
		z.strictObject({
			dependants: z
				.array(
					z.strictObject({
						firstName: z.string().optional(),
						middleName: z.string().optional(),
						lastName: z.string().optional(),
						dateOfBirth: z.string().optional(),
						relationship: z.string().optional(),
					}),
				)
				.nullable()
				.optional()
				.describe('null clears it.'),
			pets: z
				.array(
					z.strictObject({
						petType: z.string().optional(),
						weight: z.number().optional(),
						age: z.number().int().optional(),
						color: z.string().max(100).optional(),
						breed: z.string().max(100).optional(),
						name: z.string().max(100).optional(),
						gender: z.string().max(100).optional(),
						isSpayedOrNeutered: z.boolean().optional(),
						isServiceAnimal: z.boolean().optional(),
						notes: z.string().max(1000).optional(),
					}),
				)
				.nullable()
				.optional()
				.describe('null clears it.'),
			vehicles: z
				.array(
					z.strictObject({
						make: z.string().max(100).optional(),
						model: z.string().max(100).optional(),
						year: z.number().int().min(1950).max(2050).optional(),
						color: z.string().max(50).optional(),
						licensePlate: z.string().max(20).optional(),
						state: z.string().max(20).optional(),
						notes: z.string().max(1000).optional(),
					}),
				)
				.nullable()
				.optional()
				.describe('null clears it.'),
			emergencyContacts: z
				.array(
					z.strictObject({
						name: z.string().max(255).optional(),
						relationship: z.string().max(100).optional(),
						email: z.string().max(100).optional(),
						phone: z.string().max(100).optional(),
					}),
				)
				.nullable()
				.optional()
				.describe('null clears it.'),
			prospectInfo: z
				.strictObject({
					assignedToUser: z
						.string()
						.optional()
						.describe('The User Id this Prospect is assigned to'),
					status: z
						.enum([
							'NEW',
							'CONTACT_ATTEMPTED',
							'CONTACT_MADE',
							'SHOWING_INVITED',
							'SHOWING_SCHEDULED',
							'SHOWING_COMPLETED',
							'APPLICATION_SENT',
							'APPLICATION_IN_PROGRESS',
							'APPLICATION_SUBMITTED',
							'LEASE_OFFER_MADE',
							'LEASE_OFFER_ACCEPTED',
							'LEASE_SENT',
							'CLOSED_MOVED_IN',
							'CLOSED_LOST',
						])
						.optional(),
					interests: z
						.array(
							z.strictObject({
								property: z
									.string()
									.optional()
									.describe('Reference the Property Id'),
								unit: z.string().optional().describe('Reference the Unit Id'),
							}),
						)
						.optional()
						.describe(
							'Represents all the properties and/or units this prospect is interested moving into',
						),
					leadSource: z
						.string()
						.optional()
						.describe('References to the Tag Id'),
					minBathrooms: z.number().min(0).optional(),
					minBedrooms: z.number().min(0).optional(),
					maxRent: z.number().min(0).optional(),
					expectedMoveInDate: day.optional(),
					creditScore: z.number().int().optional(),
					monthlyIncome: z.number().optional(),
					campaignSource: z.string().optional(),
					campaignMedium: z.string().optional(),
					campaignName: z.string().optional(),
					campaignContent: z.string().optional(),
					campaignTerm: z.string().optional(),
				})
				.optional(),
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required, together with lastName, unless companyName is given. null clears it.',
				),
			middleName: z.string().nullable().optional().describe('null clears it.'),
			lastName: z.string().nullable().optional().describe('null clears it.'),
			gender: z
				.enum(['MALE', 'FEMALE', 'PREFER_NOT_TO_SAY'])
				.nullable()
				.optional()
				.describe('null clears it.'),
			dateOfBirth: day.nullable().optional().describe('null clears it.'),
			timezone: z.string().nullable().optional().describe('null clears it.'),
			company: z.boolean().nullable().optional().describe('null clears it.'),
			companyName: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when firstName and lastName are not given. null clears it.',
				),
			jobTitle: z.string().nullable().optional().describe('null clears it.'),
			notes: z.string().nullable().optional().describe('null clears it.'),
			phones: z
				.array(
					z.strictObject({
						type: z.enum(['Home', 'Work', 'Mobile', 'Fax', 'Other']),
						number: text,
					}),
				)
				.nullish()
				.describe('null clears it.')
				.optional(),
			emails: z
				.array(
					z.strictObject({
						type: z
							.enum(['Primary', 'Secondary', 'Personal', 'Work', 'Other'])
							.optional(),
						address: email,
					}),
				)
				.nullish()
				.describe('null clears it.')
				.optional(),
			primaryAddress: z
				.strictObject({
					street1: z.string().optional(),
					street2: z.string().optional(),
					city: z.string().optional(),
					zip: z.string().optional(),
					country: z.string().optional(),
					state: z.string().optional(),
					timezone: z
						.string()
						.optional()
						.describe('IANA time zone name, for example America/New_York'),
					lat: z.number().optional(),
					lng: z.number().optional(),
				})
				.optional(),
			pictureUrl: z.string().nullable().optional().describe('null clears it.'),
		}),
	),
});
const tenantsSetPortalAccessInput = z.strictObject({
	tenant_id: segment,
	body: z.strictObject({
		portalInfo: z.strictObject({
			allowAccess: z.boolean(),
			loginEmail: email.optional(),
		}),
	}),
});
const tenantsDeleteInput = z.strictObject({ tenant_id: segment });
const ownersListInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_active: z.boolean().optional().describe('Filter by Active/Inactive'),
	filter_text: text.optional().describe('Search text.'),
	filter_management_ends_before: time.optional().describe('Format: YYYY-MM-DD'),
	filter_createdAt_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_createdAt_to: time.optional().describe('Format: YYYY-MM-DD'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const ownersGetInput = z.strictObject({ owner_id: segment });
const ownersCreateInput = z.strictObject({
	body: z
		.strictObject({
			active: z.boolean().describe('true unless the record is an old one.'),
			managementStartDate: day.optional(),
			managementEndDate: day.optional(),
			firstName: z
				.string()
				.optional()
				.describe(
					'Required, together with lastName, unless companyName is given',
				),
			middleName: z.string().optional(),
			lastName: z.string().optional(),
			gender: z.enum(['MALE', 'FEMALE', 'PREFER_NOT_TO_SAY']).optional(),
			dateOfBirth: day.optional(),
			timezone: z.string().optional(),
			company: z.boolean().optional(),
			companyName: z
				.string()
				.optional()
				.describe('Required when firstName and lastName are not given'),
			jobTitle: z.string().optional(),
			notes: z.string().optional(),
			phones: z
				.array(
					z.strictObject({
						type: z.enum(['Home', 'Work', 'Mobile', 'Fax', 'Other']),
						number: text,
					}),
				)
				.min(1)
				.optional()
				.optional(),
			emails: z
				.array(
					z.strictObject({
						type: z
							.enum(['Primary', 'Secondary', 'Personal', 'Work', 'Other'])
							.optional(),
						address: email,
					}),
				)
				.min(1)
				.optional()
				.optional(),
			primaryAddress: z
				.strictObject({
					street1: z.string().optional(),
					street2: z.string().optional(),
					city: z.string().optional(),
					zip: z.string().optional(),
					country: z.string().optional(),
					state: z.string().optional(),
					timezone: z
						.string()
						.optional()
						.describe('IANA time zone name, for example America/New_York'),
					lat: z.number().optional(),
					lng: z.number().optional(),
				})
				.optional(),
			pictureUrl: z.string().optional(),
		})
		.refine(named, {
			path: ['firstName'],
			message: 'Give firstName and lastName, or companyName',
		}),
});
const ownersUpdateInput = z.strictObject({
	owner_id: segment,
	body: some(
		z.strictObject({
			managementStartDate: day
				.nullable()
				.optional()
				.describe('null clears it.'),
			managementEndDate: day.nullable().optional().describe('null clears it.'),
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required, together with lastName, unless companyName is given. null clears it.',
				),
			middleName: z.string().nullable().optional().describe('null clears it.'),
			lastName: z.string().nullable().optional().describe('null clears it.'),
			gender: z
				.enum(['MALE', 'FEMALE', 'PREFER_NOT_TO_SAY'])
				.nullable()
				.optional()
				.describe('null clears it.'),
			dateOfBirth: day.nullable().optional().describe('null clears it.'),
			timezone: z.string().nullable().optional().describe('null clears it.'),
			company: z.boolean().nullable().optional().describe('null clears it.'),
			companyName: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when firstName and lastName are not given. null clears it.',
				),
			jobTitle: z.string().nullable().optional().describe('null clears it.'),
			notes: z.string().nullable().optional().describe('null clears it.'),
			phones: z
				.array(
					z.strictObject({
						type: z.enum(['Home', 'Work', 'Mobile', 'Fax', 'Other']),
						number: text,
					}),
				)
				.nullish()
				.describe('null clears it.')
				.optional(),
			emails: z
				.array(
					z.strictObject({
						type: z
							.enum(['Primary', 'Secondary', 'Personal', 'Work', 'Other'])
							.optional(),
						address: email,
					}),
				)
				.nullish()
				.describe('null clears it.')
				.optional(),
			primaryAddress: z
				.strictObject({
					street1: z.string().optional(),
					street2: z.string().optional(),
					city: z.string().optional(),
					zip: z.string().optional(),
					country: z.string().optional(),
					state: z.string().optional(),
					timezone: z
						.string()
						.optional()
						.describe('IANA time zone name, for example America/New_York'),
					lat: z.number().optional(),
					lng: z.number().optional(),
				})
				.optional(),
			pictureUrl: z.string().nullable().optional().describe('null clears it.'),
		}),
	),
});
const ownersSetActiveInput = z.strictObject({
	owner_id: segment,
	body: z.strictObject({ active: z.boolean() }),
});
const ownersSetTaxInfoInput = z.strictObject({
	owner_id: segment,
	body: z.strictObject({
		federalTaxInfo: taxInfo.nullable().describe('null clears it.'),
	}),
});
const ownersDeleteInput = z.strictObject({ owner_id: segment });
const vendorsListInput = z.strictObject({
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_active: z.boolean().optional().describe('Filter by Active/Inactive'),
	filter_insurance_expires_before: time
		.optional()
		.describe('Format: YYYY-MM-DD'),
	filter_openBalance: z
		.boolean()
		.optional()
		.describe('If true, will return only vendors with an open balance'),
	filter_createdAt_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_createdAt_to: time.optional().describe('Format: YYYY-MM-DD'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const vendorsGetInput = z.strictObject({ vendor_id: segment });
const vendorsCreateInput = z.strictObject({
	body: z
		.strictObject({
			active: z.boolean().describe('true unless the record is an old one.'),
			properties: z
				.array(z.string())
				.optional()
				.describe('References the properties served by this vendor'),
			insuranceInfo: z
				.strictObject({
					provider: z.string().min(1).max(200),
					policyNumber: z.string().min(1).max(200),
					coverage: z.number().min(0).optional(),
					effectiveDate: day.describe('Must be before expirationDate.'),
					expirationDate: day.describe('Must be after effectiveDate.'),
				})
				.optional(),
			firstName: z
				.string()
				.optional()
				.describe(
					'Required, together with lastName, unless companyName is given',
				),
			middleName: z.string().optional(),
			lastName: z.string().optional(),
			gender: z.enum(['MALE', 'FEMALE', 'PREFER_NOT_TO_SAY']).optional(),
			dateOfBirth: day.optional(),
			timezone: z.string().optional(),
			company: z.boolean().optional(),
			companyName: z
				.string()
				.optional()
				.describe('Required when firstName and lastName are not given'),
			jobTitle: z.string().optional(),
			notes: z.string().optional(),
			phones: z
				.array(
					z.strictObject({
						type: z.enum(['Home', 'Work', 'Mobile', 'Fax', 'Other']),
						number: text,
					}),
				)
				.min(1)
				.optional()
				.optional(),
			emails: z
				.array(
					z.strictObject({
						type: z
							.enum(['Primary', 'Secondary', 'Personal', 'Work', 'Other'])
							.optional(),
						address: email,
					}),
				)
				.min(1)
				.optional()
				.optional(),
			primaryAddress: z
				.strictObject({
					street1: z.string().optional(),
					street2: z.string().optional(),
					city: z.string().optional(),
					zip: z.string().optional(),
					country: z.string().optional(),
					state: z.string().optional(),
					timezone: z
						.string()
						.optional()
						.describe('IANA time zone name, for example America/New_York'),
					lat: z.number().optional(),
					lng: z.number().optional(),
				})
				.optional(),
			pictureUrl: z.string().optional(),
		})
		.refine(named, {
			path: ['firstName'],
			message: 'Give firstName and lastName, or companyName',
		}),
});
const vendorsUpdateInput = z.strictObject({
	vendor_id: segment,
	body: some(
		z.strictObject({
			properties: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'References the properties served by this vendor. null clears it.',
				),
			insuranceInfo: z
				.strictObject({
					provider: z.string().min(1).max(200),
					policyNumber: z.string().min(1).max(200),
					coverage: z.number().min(0).optional(),
					effectiveDate: day.describe('Must be before expirationDate.'),
					expirationDate: day.describe('Must be after effectiveDate.'),
				})
				.nullable()
				.optional()
				.describe('null clears it.'),
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required, together with lastName, unless companyName is given. null clears it.',
				),
			middleName: z.string().nullable().optional().describe('null clears it.'),
			lastName: z.string().nullable().optional().describe('null clears it.'),
			gender: z
				.enum(['MALE', 'FEMALE', 'PREFER_NOT_TO_SAY'])
				.nullable()
				.optional()
				.describe('null clears it.'),
			dateOfBirth: day.nullable().optional().describe('null clears it.'),
			timezone: z.string().nullable().optional().describe('null clears it.'),
			company: z.boolean().nullable().optional().describe('null clears it.'),
			companyName: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when firstName and lastName are not given. null clears it.',
				),
			jobTitle: z.string().nullable().optional().describe('null clears it.'),
			notes: z.string().nullable().optional().describe('null clears it.'),
			phones: z
				.array(
					z.strictObject({
						type: z.enum(['Home', 'Work', 'Mobile', 'Fax', 'Other']),
						number: text,
					}),
				)
				.nullish()
				.describe('null clears it.')
				.optional(),
			emails: z
				.array(
					z.strictObject({
						type: z
							.enum(['Primary', 'Secondary', 'Personal', 'Work', 'Other'])
							.optional(),
						address: email,
					}),
				)
				.nullish()
				.describe('null clears it.')
				.optional(),
			primaryAddress: z
				.strictObject({
					street1: z.string().optional(),
					street2: z.string().optional(),
					city: z.string().optional(),
					zip: z.string().optional(),
					country: z.string().optional(),
					state: z.string().optional(),
					timezone: z
						.string()
						.optional()
						.describe('IANA time zone name, for example America/New_York'),
					lat: z.number().optional(),
					lng: z.number().optional(),
				})
				.optional(),
			pictureUrl: z.string().nullable().optional().describe('null clears it.'),
		}),
	),
});
const vendorsSetActiveInput = z.strictObject({
	vendor_id: segment,
	body: z.strictObject({ active: z.boolean() }),
});
const vendorsSetTaxInfoInput = z.strictObject({
	vendor_id: segment,
	body: z.strictObject({
		federalTaxInfo: taxInfo.nullable().describe('null clears it.'),
	}),
});
const vendorsDeleteInput = z.strictObject({ vendor_id: segment });
const tasksListInput = z.strictObject({
	filter_propertyGroup: z
		.string()
		.optional()
		.describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_unit: z.string().optional().describe('Filter by Unit Id'),
	filter_type: z
		.enum(['INTERNAL_TASK', 'WORK_ORDER', 'TENANT_REQUEST', 'OWNER_REQUEST'])
		.optional()
		.describe('Filter by Task Type'),
	filter_status: z
		.enum([
			'NOT_STARTED',
			'IN_PROGRESS',
			'COMPLETED',
			'NOT_COMPLETED',
			'RECEIVED',
			'ARCHIVED',
		])
		.optional()
		.describe('Filter by Task Status'),
	filter_createdAt_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_createdAt_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_dueDate_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_dueDate_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_completedAt_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_completedAt_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_assignedToUser: z
		.string()
		.optional()
		.describe('Filter by User Id or "unassigned"'),
	filter_text: text.optional().describe('Search text.'),
	filter_requestedById: identifier
		.optional()
		.describe('Filter by Requested by User, Tenant or Owner Id'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const tasksGetInput = z.strictObject({ task_id: segment });
const tasksCreateInput = z.strictObject({
	body: z
		.strictObject({
			type: z.enum([
				'INTERNAL_TASK',
				'TENANT_REQUEST',
				'OWNER_REQUEST',
				'SHOWING',
			]),
			reference: z.string().optional(),
			subject: z.string().min(1).max(255),
			description: z.string().max(10000).optional(),
			dueDate: day
				.optional()
				.describe(
					'Stored only when dateType is sent as DATE in the same request.',
				),
			dateType: z
				.enum(['DATE'])
				.optional()
				.describe(
					'Send DATE together with dueDate, otherwise dueDate is not stored. Always returned as DATE.',
				),
			status: z.enum([
				'NOT_STARTED',
				'RECEIVED',
				'IN_PROGRESS',
				'COMPLETED',
				'ARCHIVED',
			]),
			priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
			requestedByUser: z
				.string()
				.optional()
				.describe(
					'The User Id who requested this task. Defaults to the calling user when the task is not a tenant or owner request.',
				),
			requestedByTenant: z
				.string()
				.optional()
				.describe(
					'The Tenant Id who requested this task. Required if type == TENANT_REQUEST.',
				),
			requestedByOwner: z
				.string()
				.optional()
				.describe(
					'The Owner Id who requested this task. Required if type == OWNER_REQUEST.',
				),
			assignedToUsers: z.array(z.string()).optional(),
			property: z.string().optional(),
			unit: z.string().optional(),
			entryNotes: z.string().max(10000).optional(),
			entryPermission: z.enum(['NOT_APPLICABLE', 'YES', 'NO']).optional(),
		})
		.refine(dated, {
			path: ['dateType'],
			message: 'dueDate needs dateType DATE',
		})
		.refine(
			(v) => v.type !== 'TENANT_REQUEST' || v.requestedByTenant !== undefined,
			{
				path: ['requestedByTenant'],
				message: 'A TENANT_REQUEST needs the tenant',
			},
		)
		.refine(
			(v) => v.type !== 'OWNER_REQUEST' || v.requestedByOwner !== undefined,
			{
				path: ['requestedByOwner'],
				message: 'An OWNER_REQUEST needs the owner',
			},
		),
});
const tasksCreateAndNotifyInput = z.strictObject({
	body: z
		.strictObject({
			type: z.enum([
				'INTERNAL_TASK',
				'TENANT_REQUEST',
				'OWNER_REQUEST',
				'WORK_ORDER',
				'SHOWING',
			]),
			reference: z.string().optional(),
			subject: z.string().min(1).max(255),
			description: z.string().max(10000).optional(),
			dueDate: day
				.optional()
				.describe(
					'Stored only when dateType is sent as DATE in the same request.',
				),
			dateType: z
				.enum(['DATE'])
				.optional()
				.describe(
					'Send DATE together with dueDate, otherwise dueDate is not stored. Always returned as DATE.',
				),
			status: z.enum([
				'NOT_STARTED',
				'RECEIVED',
				'IN_PROGRESS',
				'COMPLETED',
				'ARCHIVED',
			]),
			priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
			requestedByUser: z
				.string()
				.optional()
				.describe(
					'The User Id who requested this task. Defaults to the calling user when the task is not a tenant or owner request.',
				),
			requestedByTenant: z
				.string()
				.optional()
				.describe(
					'The Tenant Id who requested this task. Required if type == TENANT_REQUEST.',
				),
			requestedByOwner: z
				.string()
				.optional()
				.describe(
					'The Owner Id who requested this task. Required if type == OWNER_REQUEST.',
				),
			assignedToUsers: z.array(z.string()).optional(),
			property: z.string().optional(),
			unit: z.string().optional(),
			notifyTenants: z
				.boolean()
				.describe(
					'true tells the tenants. It works for tenant requests and work orders made from one.',
				),
			notifyAssignees: z
				.boolean()
				.describe('true tells the users who get the task.'),
			entryNotes: z.string().max(10000).optional(),
			workOrder: z
				.strictObject({
					assignedToVendor: z.string().min(1),
					instructionsToVendor: z.string().max(10000).optional(),
					approvedByOwner: z.boolean().optional(),
					vendorBill: z.string().optional(),
				})
				.optional()
				.describe('Required if type == WORK_ORDER'),
			entryPermission: z.enum(['NOT_APPLICABLE', 'YES', 'NO']).optional(),
		})
		.refine(dated, {
			path: ['dateType'],
			message: 'dueDate needs dateType DATE',
		})
		.refine(
			(v) => v.type !== 'TENANT_REQUEST' || v.requestedByTenant !== undefined,
			{
				path: ['requestedByTenant'],
				message: 'A TENANT_REQUEST needs the tenant',
			},
		)
		.refine(
			(v) => v.type !== 'OWNER_REQUEST' || v.requestedByOwner !== undefined,
			{
				path: ['requestedByOwner'],
				message: 'An OWNER_REQUEST needs the owner',
			},
		)
		.refine((v) => v.type !== 'WORK_ORDER' || v.workOrder !== undefined, {
			path: ['workOrder'],
			message: 'A WORK_ORDER needs the vendor',
		}),
});
const tasksUpdateInput = z.strictObject({
	task_id: segment,
	body: some(
		z
			.strictObject({
				subject: z.string().max(255).optional(),
				description: z
					.string()
					.max(10000)
					.nullable()
					.optional()
					.describe('null clears it.'),
				dueDate: day
					.nullable()
					.optional()
					.describe(
						'Stored only when dateType is sent as DATE in the same request. null clears it.',
					),
				dateType: z
					.enum(['DATE'])
					.nullable()
					.optional()
					.describe(
						'Send DATE together with dueDate, otherwise dueDate is not stored. Always returned as DATE. null clears it.',
					),
				status: z
					.enum([
						'NOT_STARTED',
						'RECEIVED',
						'IN_PROGRESS',
						'COMPLETED',
						'ARCHIVED',
					])
					.optional(),
				priority: z
					.enum(['LOW', 'MEDIUM', 'HIGH'])
					.nullable()
					.optional()
					.describe('null clears it.'),
				assignedToUsers: z
					.array(z.string())
					.nullable()
					.optional()
					.describe('null clears it.'),
				property: z.string().nullable().optional().describe('null clears it.'),
				unit: z.string().nullable().optional().describe('null clears it.'),
				entryNotes: z
					.string()
					.max(10000)
					.nullable()
					.optional()
					.describe('null clears it.'),
				entryPermission: z
					.enum(['NOT_APPLICABLE', 'YES', 'NO'])
					.nullable()
					.optional()
					.describe('null clears it.'),
			})
			.refine(dated, {
				path: ['dateType'],
				message: 'dueDate needs dateType DATE',
			}),
	),
});
const tasksUpdateAndNotifyInput = z.strictObject({
	task_id: segment,
	body: z
		.strictObject({
			type: z
				.enum([
					'INTERNAL_TASK',
					'TENANT_REQUEST',
					'OWNER_REQUEST',
					'WORK_ORDER',
					'SHOWING',
				])
				.optional(),
			subject: z.string().max(255).optional(),
			description: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('null clears it.'),
			dueDate: day
				.nullable()
				.optional()
				.describe(
					'Stored only when dateType is sent as DATE in the same request. null clears it.',
				),
			dateType: z
				.enum(['DATE'])
				.nullable()
				.optional()
				.describe(
					'Send DATE together with dueDate, otherwise dueDate is not stored. Always returned as DATE. null clears it.',
				),
			status: z
				.enum([
					'NOT_STARTED',
					'RECEIVED',
					'IN_PROGRESS',
					'COMPLETED',
					'ARCHIVED',
				])
				.optional(),
			priority: z
				.enum(['LOW', 'MEDIUM', 'HIGH'])
				.nullable()
				.optional()
				.describe('null clears it.'),
			requestedByUser: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The User Id who requested this task. Defaults to the calling user when the task is not a tenant or owner request. null clears it.',
				),
			requestedByTenant: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The Tenant Id who requested this task. Required if type == TENANT_REQUEST. null clears it.',
				),
			requestedByOwner: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The Owner Id who requested this task. Required if type == OWNER_REQUEST. null clears it.',
				),
			assignedToUsers: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('null clears it.'),
			property: z.string().nullable().optional().describe('null clears it.'),
			unit: z.string().nullable().optional().describe('null clears it.'),
			notifyTenants: z
				.boolean()
				.describe(
					'true tells the tenants. It works for tenant requests and work orders made from one.',
				),
			notifyAssignees: z
				.boolean()
				.describe('true tells the users who get the task.'),
			entryNotes: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('null clears it.'),
			workOrder: z
				.strictObject({
					assignedToVendor: z.string().min(1),
					instructionsToVendor: z.string().max(10000).optional(),
					approvedByOwner: z.boolean().optional(),
					vendorBill: z.string().optional(),
				})
				.optional()
				.describe('Required if type == WORK_ORDER'),
			entryPermission: z
				.enum(['NOT_APPLICABLE', 'YES', 'NO'])
				.nullable()
				.optional()
				.describe('null clears it.'),
		})
		.refine(dated, {
			path: ['dateType'],
			message: 'dueDate needs dateType DATE',
		}),
});
const tasksPostUpdateInput = z.strictObject({
	body: z
		.strictObject({
			taskId: identifier,
			message: z.string().max(10000).optional(),
			dueDate: day.optional().describe('Requires dateType.'),
			dateType: z
				.enum(['DATE'])
				.optional()
				.describe('Required when dueDate is sent'),
			priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
			status: z.enum([
				'NOT_STARTED',
				'RECEIVED',
				'IN_PROGRESS',
				'COMPLETED',
				'ARCHIVED',
			]),
			assignedToUsers: z.array(z.string()).optional(),
		})
		.refine(dated, {
			path: ['dateType'],
			message: 'dueDate needs dateType DATE',
		}),
});
const tasksPostUpdateAndNotifyInput = z.strictObject({
	body: z
		.strictObject({
			taskId: identifier,
			message: z.string().max(10000).optional(),
			dueDate: day.optional().describe('Requires dateType.'),
			dateType: z
				.enum(['DATE'])
				.optional()
				.describe('Required when dueDate is sent'),
			priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
			status: z.enum([
				'NOT_STARTED',
				'RECEIVED',
				'IN_PROGRESS',
				'COMPLETED',
				'ARCHIVED',
			]),
			assignedToUsers: z.array(z.string()).optional(),
			notifyTenants: z
				.boolean()
				.describe(
					'true tells the tenants. It works for tenant requests and work orders made from one.',
				),
			notifyAssignees: z
				.boolean()
				.describe('true tells the users who get the task.'),
		})
		.refine(dated, {
			path: ['dateType'],
			message: 'dueDate needs dateType DATE',
		}),
});
const tasksDeleteInput = z.strictObject({ task_id: segment });
const notesListInput = z.strictObject({
	filter_createdAt_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_createdAt_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_resourceId: identifier.optional(),
	filter_createdBy: z.string().optional(),
	filter_tags: z.string().optional(),
	filter_text: text.optional().describe('Search text.'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const notesGetInput = z.strictObject({ note_id: segment });
const notesCreateInput = z.strictObject({
	body: z.strictObject({
		title: z.string().min(1).max(255),
		body: z.string().max(10000).optional(),
		tags: z.array(z.string()).optional(),
		linkedResource: z.strictObject({
			resourceId: identifier,
			resourceType: z.enum([
				'TENANT',
				'OWNER',
				'VENDOR',
				'PROPERTY',
				'UNIT',
				'LEASE',
				'LEASE_DRAFT',
				'TASK',
				'RENTAL_APPLICATION',
			]),
		}),
	}),
});
const notesUpdateInput = z.strictObject({
	note_id: segment,
	body: some(
		z.strictObject({
			title: z.string().max(255).optional(),
			body: z
				.string()
				.max(10000)
				.nullable()
				.optional()
				.describe('null clears it.'),
			tags: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('null clears it.'),
			linkedResource: z
				.strictObject({
					resourceId: identifier,
					resourceType: z.enum([
						'TENANT',
						'OWNER',
						'VENDOR',
						'PROPERTY',
						'UNIT',
						'LEASE',
						'LEASE_DRAFT',
						'TASK',
						'RENTAL_APPLICATION',
					]),
				})
				.optional(),
		}),
	),
});
const notesDeleteInput = z.strictObject({ note_id: segment });
const filesListInput = z.strictObject({
	filter_resourceId: identifier.optional(),
	filter_createdAt_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_createdAt_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_createdBy: z.string().optional(),
	filter_tags: z.string().optional(),
	filter_text: text.optional().describe('Search text.'),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const filesGetInput = z.strictObject({ file_id: segment });
const filesDownloadInput = z.strictObject({ file_id: segment });
const filesDeleteInput = z.strictObject({ file_id: segment });
const communicationsListInput = z.strictObject({
	filter_sentAt_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_sentAt_to: time.optional().describe('Format: YYYY-MM-DD'),
	filter_participantLinkedToType: z
		.enum(['TENANT', 'OWNER', 'VENDOR', 'USER', 'SYSTEM'])
		.optional(),
	filter_participantLinkedToId: identifier.optional(),
	filter_threadId: identifier.optional(),
	filter_status: z
		.enum([
			'DRAFT',
			'FAILED',
			'BOUNCED',
			'COMPLAINT',
			'SENT',
			'DELIVERED',
			'OPENED',
			'CLICKED',
		])
		.optional(),
	filter_type: z.enum(['EMAIL', 'PHONE', 'TEXT']).optional(),
	page_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Which page, from 1.'),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'How many on a page, up to 1000. DoorLoop takes 50 when you leave it out.',
		),
	sort_by: text
		.optional()
		.describe('Name of a field in the reply, such as createdAt.'),
	sort_descending: z.boolean().optional(),
});
const communicationsGetInput = z.strictObject({ communication_id: segment });
const communicationsCreateInput = z.strictObject({
	body: z.strictObject({
		subject: z.string().min(1).max(255),
		bodyHtml: z
			.string()
			.optional()
			.describe(
				'For performance reasons, bodyHtml will only be returned when retrieving a single communication',
			),
		bodyPreview: z.string().max(255).optional(),
		from: z.strictObject({
			displayName: z.string().optional(),
			address: text.describe('Email address or phone number.'),
			linkedToType: z.enum([
				'USER',
				'TENANT',
				'OWNER',
				'VENDOR',
				'SYSTEM',
				'PROSPECT',
			]),
			linkedToId: identifier.optional(),
		}),
		to: people.optional().optional(),
		cc: people.optional().optional(),
		bcc: people.optional().optional(),
		sentAt: moment.optional(),
		type: z.enum(['EMAIL', 'PHONE', 'TEXT']),
		threadId: identifier.optional(),
		externalId: identifier.optional(),
		openedAt: z.array(moment).optional(),
		clickedAt: z.array(moment).optional(),
		bouncedAt: moment.optional(),
		status: z.enum([
			'FAILED',
			'BOUNCED',
			'COMPLAINT',
			'SENT',
			'DELIVERED',
			'OPENED',
			'CLICKED',
		]),
	}),
});
const communicationsUpdateInput = z.strictObject({
	communication_id: segment,
	body: some(
		z.strictObject({
			subject: z.string().max(255).optional(),
			bodyHtml: z
				.string()
				.nullable()
				.optional()
				.describe(
					'For performance reasons, bodyHtml will only be returned when retrieving a single communication. null clears it.',
				),
			bodyPreview: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('null clears it.'),
			from: z
				.strictObject({
					displayName: z.string().optional(),
					address: text.describe('Email address or phone number.'),
					linkedToType: z.enum([
						'USER',
						'TENANT',
						'OWNER',
						'VENDOR',
						'SYSTEM',
						'PROSPECT',
					]),
					linkedToId: identifier.optional(),
				})
				.optional(),
			to: people.nullish().describe('null clears it.').optional(),
			cc: people.nullish().describe('null clears it.').optional(),
			bcc: people.nullish().describe('null clears it.').optional(),
			sentAt: moment.nullable().optional().describe('null clears it.'),
			type: z.enum(['EMAIL', 'PHONE', 'TEXT']).optional(),
			threadId: identifier.nullable().optional().describe('null clears it.'),
			externalId: identifier.nullable().optional().describe('null clears it.'),
			openedAt: z
				.array(moment)
				.nullable()
				.optional()
				.describe('null clears it.'),
			clickedAt: z
				.array(moment)
				.nullable()
				.optional()
				.describe('null clears it.'),
			bouncedAt: moment.nullable().optional().describe('null clears it.'),
			status: z
				.enum([
					'FAILED',
					'BOUNCED',
					'COMPLAINT',
					'SENT',
					'DELIVERED',
					'OPENED',
					'CLICKED',
				])
				.optional(),
		}),
	),
});
const communicationsDeleteInput = z.strictObject({ communication_id: segment });
const reportsBalanceSheetInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_propertyOwner: z.string().optional().describe('Filter by Owner Id'),
	filter_accountingMethod: z
		.enum(['CASH', 'ACCRUAL'])
		.describe('Cash / Accrual'),
	filter_date_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_date_to: time.optional().describe('Format: YYYY-MM-DD'),
});
const reportsCashFlowInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_propertyOwner: z.string().optional().describe('Filter by Owner Id'),
	filter_accountingMethod: z
		.enum(['CASH', 'ACCRUAL'])
		.describe('Cash / Accrual'),
	filter_date_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_date_to: time.optional().describe('Format: YYYY-MM-DD'),
});
const reportsProfitAndLossInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_propertyOwner: z.string().optional().describe('Filter by Owner Id'),
	filter_accountingMethod: z
		.enum(['CASH', 'ACCRUAL'])
		.describe('Cash / Accrual'),
	filter_date_from: time.optional().describe('Format: YYYY-MM-DD'),
	filter_date_to: time.optional().describe('Format: YYYY-MM-DD'),
});
const reportsRentRollInput = z.strictObject({
	filter_group: z.string().optional().describe('Filter by Portfolio Id'),
	filter_property: z.string().optional().describe('Filter by Property Id'),
	filter_owner: z.string().optional().describe('Filter by Owner Id'),
	filter_asOfDate: time.optional().describe('Format: YYYY-MM-DD'),
});
export const doorloopEndpointInputSchemas: {
	'users.getCurrent': typeof usersGetCurrentInput;
	'users.list': typeof usersListInput;
	'users.get': typeof usersGetInput;
	'accounts.list': typeof accountsListInput;
	'accounts.get': typeof accountsGetInput;
	'accounts.create': typeof accountsCreateInput;
	'accounts.update': typeof accountsUpdateInput;
	'accounts.delete': typeof accountsDeleteInput;
	'portfolios.list': typeof portfoliosListInput;
	'portfolios.get': typeof portfoliosGetInput;
	'properties.list': typeof propertiesListInput;
	'properties.get': typeof propertiesGetInput;
	'properties.orderPictures': typeof propertiesOrderPicturesInput;
	'properties.removePicture': typeof propertiesRemovePictureInput;
	'units.list': typeof unitsListInput;
	'units.get': typeof unitsGetInput;
	'units.update': typeof unitsUpdateInput;
	'units.setListing': typeof unitsSetListingInput;
	'units.setActive': typeof unitsSetActiveInput;
	'units.orderPictures': typeof unitsOrderPicturesInput;
	'units.removePicture': typeof unitsRemovePictureInput;
	'leases.list': typeof leasesListInput;
	'leases.get': typeof leasesGetInput;
	'leases.listTenants': typeof leasesListTenantsInput;
	'leases.create': typeof leasesCreateInput;
	'leases.moveIn': typeof leasesMoveInInput;
	'leases.moveOut': typeof leasesMoveOutInput;
	'leaseCharges.list': typeof leaseChargesListInput;
	'leaseCharges.get': typeof leaseChargesGetInput;
	'leaseCharges.create': typeof leaseChargesCreateInput;
	'leaseCharges.update': typeof leaseChargesUpdateInput;
	'leaseCharges.delete': typeof leaseChargesDeleteInput;
	'leaseCredits.list': typeof leaseCreditsListInput;
	'leaseCredits.get': typeof leaseCreditsGetInput;
	'leaseCredits.create': typeof leaseCreditsCreateInput;
	'leaseCredits.update': typeof leaseCreditsUpdateInput;
	'leaseCredits.delete': typeof leaseCreditsDeleteInput;
	'leasePayments.list': typeof leasePaymentsListInput;
	'leasePayments.get': typeof leasePaymentsGetInput;
	'leasePayments.create': typeof leasePaymentsCreateInput;
	'leasePayments.update': typeof leasePaymentsUpdateInput;
	'leasePayments.delete': typeof leasePaymentsDeleteInput;
	'returnedPayments.list': typeof returnedPaymentsListInput;
	'returnedPayments.get': typeof returnedPaymentsGetInput;
	'returnedPayments.create': typeof returnedPaymentsCreateInput;
	'returnedPayments.delete': typeof returnedPaymentsDeleteInput;
	'expenses.list': typeof expensesListInput;
	'expenses.get': typeof expensesGetInput;
	'expenses.create': typeof expensesCreateInput;
	'expenses.update': typeof expensesUpdateInput;
	'expenses.delete': typeof expensesDeleteInput;
	'vendorBills.list': typeof vendorBillsListInput;
	'vendorBills.get': typeof vendorBillsGetInput;
	'vendorBills.create': typeof vendorBillsCreateInput;
	'vendorBills.update': typeof vendorBillsUpdateInput;
	'vendorBills.delete': typeof vendorBillsDeleteInput;
	'vendorCredits.list': typeof vendorCreditsListInput;
	'vendorCredits.get': typeof vendorCreditsGetInput;
	'vendorCredits.create': typeof vendorCreditsCreateInput;
	'vendorCredits.update': typeof vendorCreditsUpdateInput;
	'vendorCredits.delete': typeof vendorCreditsDeleteInput;
	'tenants.list': typeof tenantsListInput;
	'tenants.get': typeof tenantsGetInput;
	'tenants.create': typeof tenantsCreateInput;
	'tenants.update': typeof tenantsUpdateInput;
	'tenants.setPortalAccess': typeof tenantsSetPortalAccessInput;
	'tenants.delete': typeof tenantsDeleteInput;
	'owners.list': typeof ownersListInput;
	'owners.get': typeof ownersGetInput;
	'owners.create': typeof ownersCreateInput;
	'owners.update': typeof ownersUpdateInput;
	'owners.setActive': typeof ownersSetActiveInput;
	'owners.setTaxInfo': typeof ownersSetTaxInfoInput;
	'owners.delete': typeof ownersDeleteInput;
	'vendors.list': typeof vendorsListInput;
	'vendors.get': typeof vendorsGetInput;
	'vendors.create': typeof vendorsCreateInput;
	'vendors.update': typeof vendorsUpdateInput;
	'vendors.setActive': typeof vendorsSetActiveInput;
	'vendors.setTaxInfo': typeof vendorsSetTaxInfoInput;
	'vendors.delete': typeof vendorsDeleteInput;
	'tasks.list': typeof tasksListInput;
	'tasks.get': typeof tasksGetInput;
	'tasks.create': typeof tasksCreateInput;
	'tasks.createAndNotify': typeof tasksCreateAndNotifyInput;
	'tasks.update': typeof tasksUpdateInput;
	'tasks.updateAndNotify': typeof tasksUpdateAndNotifyInput;
	'tasks.postUpdate': typeof tasksPostUpdateInput;
	'tasks.postUpdateAndNotify': typeof tasksPostUpdateAndNotifyInput;
	'tasks.delete': typeof tasksDeleteInput;
	'notes.list': typeof notesListInput;
	'notes.get': typeof notesGetInput;
	'notes.create': typeof notesCreateInput;
	'notes.update': typeof notesUpdateInput;
	'notes.delete': typeof notesDeleteInput;
	'files.list': typeof filesListInput;
	'files.get': typeof filesGetInput;
	'files.download': typeof filesDownloadInput;
	'files.delete': typeof filesDeleteInput;
	'communications.list': typeof communicationsListInput;
	'communications.get': typeof communicationsGetInput;
	'communications.create': typeof communicationsCreateInput;
	'communications.update': typeof communicationsUpdateInput;
	'communications.delete': typeof communicationsDeleteInput;
	'reports.balanceSheet': typeof reportsBalanceSheetInput;
	'reports.cashFlow': typeof reportsCashFlowInput;
	'reports.profitAndLoss': typeof reportsProfitAndLossInput;
	'reports.rentRoll': typeof reportsRentRollInput;
} = {
	'users.getCurrent': usersGetCurrentInput,
	'users.list': usersListInput,
	'users.get': usersGetInput,
	'accounts.list': accountsListInput,
	'accounts.get': accountsGetInput,
	'accounts.create': accountsCreateInput,
	'accounts.update': accountsUpdateInput,
	'accounts.delete': accountsDeleteInput,
	'portfolios.list': portfoliosListInput,
	'portfolios.get': portfoliosGetInput,
	'properties.list': propertiesListInput,
	'properties.get': propertiesGetInput,
	'properties.orderPictures': propertiesOrderPicturesInput,
	'properties.removePicture': propertiesRemovePictureInput,
	'units.list': unitsListInput,
	'units.get': unitsGetInput,
	'units.update': unitsUpdateInput,
	'units.setListing': unitsSetListingInput,
	'units.setActive': unitsSetActiveInput,
	'units.orderPictures': unitsOrderPicturesInput,
	'units.removePicture': unitsRemovePictureInput,
	'leases.list': leasesListInput,
	'leases.get': leasesGetInput,
	'leases.listTenants': leasesListTenantsInput,
	'leases.create': leasesCreateInput,
	'leases.moveIn': leasesMoveInInput,
	'leases.moveOut': leasesMoveOutInput,
	'leaseCharges.list': leaseChargesListInput,
	'leaseCharges.get': leaseChargesGetInput,
	'leaseCharges.create': leaseChargesCreateInput,
	'leaseCharges.update': leaseChargesUpdateInput,
	'leaseCharges.delete': leaseChargesDeleteInput,
	'leaseCredits.list': leaseCreditsListInput,
	'leaseCredits.get': leaseCreditsGetInput,
	'leaseCredits.create': leaseCreditsCreateInput,
	'leaseCredits.update': leaseCreditsUpdateInput,
	'leaseCredits.delete': leaseCreditsDeleteInput,
	'leasePayments.list': leasePaymentsListInput,
	'leasePayments.get': leasePaymentsGetInput,
	'leasePayments.create': leasePaymentsCreateInput,
	'leasePayments.update': leasePaymentsUpdateInput,
	'leasePayments.delete': leasePaymentsDeleteInput,
	'returnedPayments.list': returnedPaymentsListInput,
	'returnedPayments.get': returnedPaymentsGetInput,
	'returnedPayments.create': returnedPaymentsCreateInput,
	'returnedPayments.delete': returnedPaymentsDeleteInput,
	'expenses.list': expensesListInput,
	'expenses.get': expensesGetInput,
	'expenses.create': expensesCreateInput,
	'expenses.update': expensesUpdateInput,
	'expenses.delete': expensesDeleteInput,
	'vendorBills.list': vendorBillsListInput,
	'vendorBills.get': vendorBillsGetInput,
	'vendorBills.create': vendorBillsCreateInput,
	'vendorBills.update': vendorBillsUpdateInput,
	'vendorBills.delete': vendorBillsDeleteInput,
	'vendorCredits.list': vendorCreditsListInput,
	'vendorCredits.get': vendorCreditsGetInput,
	'vendorCredits.create': vendorCreditsCreateInput,
	'vendorCredits.update': vendorCreditsUpdateInput,
	'vendorCredits.delete': vendorCreditsDeleteInput,
	'tenants.list': tenantsListInput,
	'tenants.get': tenantsGetInput,
	'tenants.create': tenantsCreateInput,
	'tenants.update': tenantsUpdateInput,
	'tenants.setPortalAccess': tenantsSetPortalAccessInput,
	'tenants.delete': tenantsDeleteInput,
	'owners.list': ownersListInput,
	'owners.get': ownersGetInput,
	'owners.create': ownersCreateInput,
	'owners.update': ownersUpdateInput,
	'owners.setActive': ownersSetActiveInput,
	'owners.setTaxInfo': ownersSetTaxInfoInput,
	'owners.delete': ownersDeleteInput,
	'vendors.list': vendorsListInput,
	'vendors.get': vendorsGetInput,
	'vendors.create': vendorsCreateInput,
	'vendors.update': vendorsUpdateInput,
	'vendors.setActive': vendorsSetActiveInput,
	'vendors.setTaxInfo': vendorsSetTaxInfoInput,
	'vendors.delete': vendorsDeleteInput,
	'tasks.list': tasksListInput,
	'tasks.get': tasksGetInput,
	'tasks.create': tasksCreateInput,
	'tasks.createAndNotify': tasksCreateAndNotifyInput,
	'tasks.update': tasksUpdateInput,
	'tasks.updateAndNotify': tasksUpdateAndNotifyInput,
	'tasks.postUpdate': tasksPostUpdateInput,
	'tasks.postUpdateAndNotify': tasksPostUpdateAndNotifyInput,
	'tasks.delete': tasksDeleteInput,
	'notes.list': notesListInput,
	'notes.get': notesGetInput,
	'notes.create': notesCreateInput,
	'notes.update': notesUpdateInput,
	'notes.delete': notesDeleteInput,
	'files.list': filesListInput,
	'files.get': filesGetInput,
	'files.download': filesDownloadInput,
	'files.delete': filesDeleteInput,
	'communications.list': communicationsListInput,
	'communications.get': communicationsGetInput,
	'communications.create': communicationsCreateInput,
	'communications.update': communicationsUpdateInput,
	'communications.delete': communicationsDeleteInput,
	'reports.balanceSheet': reportsBalanceSheetInput,
	'reports.cashFlow': reportsCashFlowInput,
	'reports.profitAndLoss': reportsProfitAndLossInput,
	'reports.rentRoll': reportsRentRollInput,
};
const usersGetCurrentOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	loginEmail: z.string().nullish(),
	role: z.string().nullish(),
	properties: z.array(z.string()).nullish(),
	lastSeenAt: z.string().nullish(),
	status: z.string().nullish(),
});
const usersListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				lastName: z.string().nullish(),
				gender: z.string().nullish(),
				fullName: z.string().nullish(),
				dateOfBirth: z.string().nullish(),
				timezone: z.string().nullish(),
				company: z.boolean().nullish(),
				companyName: z.string().nullish(),
				jobTitle: z.string().nullish(),
				notes: z.string().nullish(),
				phones: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							number: z.string().nullish(),
						}),
					)
					.nullish(),
				emails: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							address: z.string().nullish(),
						}),
					)
					.nullish(),
				primaryAddress: z
					.looseObject({
						street1: z.string().nullish(),
						street2: z.string().nullish(),
						city: z.string().nullish(),
						zip: z.string().nullish(),
						country: z.string().nullish(),
						state: z.string().nullish(),
						timezone: z.string().nullish(),
						lat: numeric.nullish(),
						lng: numeric.nullish(),
					})
					.nullish(),
				pictureUrl: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				active: z.boolean().nullish(),
				loginEmail: z.string().nullish(),
				role: z.string().nullish(),
				properties: z.array(z.string()).nullish(),
				lastSeenAt: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
});
const usersGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	loginEmail: z.string().nullish(),
	role: z.string().nullish(),
	properties: z.array(z.string()).nullish(),
	lastSeenAt: z.string().nullish(),
	status: z.string().nullish(),
});
const accountsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				active: z.boolean().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const accountsGetOutput = outAccount;
const accountsCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	active: z.boolean().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
});
const accountsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	active: z.boolean().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
});
const accountsDeleteOutput = deleted;
const portfoliosListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				properties: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const portfoliosGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	properties: z.array(z.string()),
});
const propertiesListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				address: z
					.looseObject({
						street1: z.string().nullish(),
						street2: z.string().nullish(),
						city: z.string().nullish(),
						zip: z.string().nullish(),
						country: z.string().nullish(),
						state: z.string().nullish(),
						timezone: z.string().nullish(),
						lat: numeric.nullish(),
						lng: numeric.nullish(),
					})
					.nullish(),
				description: z.string().nullish(),
				class: z.string().nullish(),
				active: z.boolean().nullish(),
				numActiveUnits: numeric.nullish(),
				settings: z
					.looseObject({
						defaultAccounts: z
							.looseObject({ bank_operating: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				owners: z
					.array(
						z.looseObject({
							owner: z.string().nullish(),
							ownershipPercentage: numeric.nullish(),
						}),
					)
					.nullish(),
				pictures: z
					.array(
						z.looseObject({
							fileId: reference.nullish(),
							rank: numeric.nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
				amenities: z.array(z.string()).nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const propertiesGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	address: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	description: z.string().nullish(),
	class: z.string().nullish(),
	active: z.boolean().nullish(),
	numActiveUnits: numeric.nullish(),
	settings: z
		.looseObject({
			defaultAccounts: z
				.looseObject({ bank_operating: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	owners: z
		.array(
			z.looseObject({
				owner: z.string().nullish(),
				ownershipPercentage: numeric.nullish(),
			}),
		)
		.nullish(),
	pictures: z
		.array(
			z.looseObject({
				fileId: reference.nullish(),
				rank: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	amenities: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const propertiesOrderPicturesOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	address: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	description: z.string().nullish(),
	class: z.string().nullish(),
	active: z.boolean().nullish(),
	numActiveUnits: numeric.nullish(),
	settings: z
		.looseObject({
			defaultAccounts: z
				.looseObject({ bank_operating: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	owners: z
		.array(
			z.looseObject({
				owner: z.string().nullish(),
				ownershipPercentage: numeric.nullish(),
			}),
		)
		.nullish(),
	pictures: z
		.array(
			z.looseObject({
				fileId: reference.nullish(),
				rank: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	amenities: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const propertiesRemovePictureOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	address: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	description: z.string().nullish(),
	class: z.string().nullish(),
	active: z.boolean().nullish(),
	numActiveUnits: numeric.nullish(),
	settings: z
		.looseObject({
			defaultAccounts: z
				.looseObject({ bank_operating: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	owners: z
		.array(
			z.looseObject({
				owner: z.string().nullish(),
				ownershipPercentage: numeric.nullish(),
			}),
		)
		.nullish(),
	pictures: z
		.array(
			z.looseObject({
				fileId: reference.nullish(),
				rank: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	amenities: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const unitsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				active: z.boolean().nullish(),
				address: z
					.looseObject({
						street1: z.string().nullish(),
						street2: z.string().nullish(),
						city: z.string().nullish(),
						zip: z.string().nullish(),
						country: z.string().nullish(),
						state: z.string().nullish(),
						timezone: z.string().nullish(),
						lat: numeric.nullish(),
						lng: numeric.nullish(),
					})
					.nullish(),
				addressSameAsProperty: z.boolean().nullish(),
				name: z.string().nullish(),
				beds: numeric.nullish(),
				baths: numeric.nullish(),
				size: numeric.nullish(),
				marketRent: numeric.nullish(),
				property: z.string().nullish(),
				pictures: z
					.array(
						z.looseObject({
							fileId: reference.nullish(),
							rank: numeric.nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
				description: z.string().nullish(),
				listing: z
					.looseObject({
						activeListing: z.boolean().nullish(),
						dateAvailable: z.string().nullish(),
						rent: numeric.nullish(),
						deposit: numeric.nullish(),
						contact: z.string().nullish(),
						leaseLength: z.string().nullish(),
						companySiteListingOnly: z.boolean().nullish(),
					})
					.nullish(),
				rentalApplicationListing: z
					.looseObject({
						activeListing: z.boolean().nullish(),
						dateAvailable: z.string().nullish(),
						rent: numeric.nullish(),
					})
					.nullish(),
				amenities: z.array(z.string()).nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const unitsGetOutput = z.looseObject({
	id: reference.nullish(),
	active: z.boolean().nullish(),
	address: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	addressSameAsProperty: z.boolean().nullish(),
	name: z.string().nullish(),
	beds: numeric.nullish(),
	baths: numeric.nullish(),
	size: numeric.nullish(),
	marketRent: numeric.nullish(),
	property: z.string().nullish(),
	pictures: z
		.array(
			z.looseObject({
				fileId: reference.nullish(),
				rank: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	description: z.string().nullish(),
	listing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
			deposit: numeric.nullish(),
			contact: z.string().nullish(),
			leaseLength: z.string().nullish(),
			companySiteListingOnly: z.boolean().nullish(),
		})
		.nullish(),
	rentalApplicationListing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
		})
		.nullish(),
	amenities: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const unitsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	active: z.boolean().nullish(),
	address: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	addressSameAsProperty: z.boolean().nullish(),
	name: z.string().nullish(),
	beds: numeric.nullish(),
	baths: numeric.nullish(),
	size: numeric.nullish(),
	marketRent: numeric.nullish(),
	property: z.string().nullish(),
	pictures: z
		.array(
			z.looseObject({
				fileId: reference.nullish(),
				rank: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	description: z.string().nullish(),
	listing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
			deposit: numeric.nullish(),
			contact: z.string().nullish(),
			leaseLength: z.string().nullish(),
			companySiteListingOnly: z.boolean().nullish(),
		})
		.nullish(),
	rentalApplicationListing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
		})
		.nullish(),
	amenities: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const unitsSetListingOutput = z.looseObject({
	id: reference.nullish(),
	active: z.boolean().nullish(),
	address: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	addressSameAsProperty: z.boolean().nullish(),
	name: z.string().nullish(),
	beds: numeric.nullish(),
	baths: numeric.nullish(),
	size: numeric.nullish(),
	marketRent: numeric.nullish(),
	property: z.string().nullish(),
	pictures: z
		.array(
			z.looseObject({
				fileId: reference.nullish(),
				rank: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	description: z.string().nullish(),
	listing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
			deposit: numeric.nullish(),
			contact: z.string().nullish(),
			leaseLength: z.string().nullish(),
			companySiteListingOnly: z.boolean().nullish(),
		})
		.nullish(),
	rentalApplicationListing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
		})
		.nullish(),
	amenities: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const unitsSetActiveOutput = z.looseObject({
	id: reference.nullish(),
	active: z.boolean().nullish(),
	address: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	addressSameAsProperty: z.boolean().nullish(),
	name: z.string().nullish(),
	beds: numeric.nullish(),
	baths: numeric.nullish(),
	size: numeric.nullish(),
	marketRent: numeric.nullish(),
	property: z.string().nullish(),
	pictures: z
		.array(
			z.looseObject({
				fileId: reference.nullish(),
				rank: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	description: z.string().nullish(),
	listing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
			deposit: numeric.nullish(),
			contact: z.string().nullish(),
			leaseLength: z.string().nullish(),
			companySiteListingOnly: z.boolean().nullish(),
		})
		.nullish(),
	rentalApplicationListing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
		})
		.nullish(),
	amenities: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const unitsOrderPicturesOutput = z.looseObject({
	id: reference.nullish(),
	active: z.boolean().nullish(),
	address: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	addressSameAsProperty: z.boolean().nullish(),
	name: z.string().nullish(),
	beds: numeric.nullish(),
	baths: numeric.nullish(),
	size: numeric.nullish(),
	marketRent: numeric.nullish(),
	property: z.string().nullish(),
	pictures: z
		.array(
			z.looseObject({
				fileId: reference.nullish(),
				rank: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	description: z.string().nullish(),
	listing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
			deposit: numeric.nullish(),
			contact: z.string().nullish(),
			leaseLength: z.string().nullish(),
			companySiteListingOnly: z.boolean().nullish(),
		})
		.nullish(),
	rentalApplicationListing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
		})
		.nullish(),
	amenities: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const unitsRemovePictureOutput = z.looseObject({
	id: reference.nullish(),
	active: z.boolean().nullish(),
	address: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	addressSameAsProperty: z.boolean().nullish(),
	name: z.string().nullish(),
	beds: numeric.nullish(),
	baths: numeric.nullish(),
	size: numeric.nullish(),
	marketRent: numeric.nullish(),
	property: z.string().nullish(),
	pictures: z
		.array(
			z.looseObject({
				fileId: reference.nullish(),
				rank: numeric.nullish(),
				url: z.string().nullish(),
			}),
		)
		.nullish(),
	description: z.string().nullish(),
	listing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
			deposit: numeric.nullish(),
			contact: z.string().nullish(),
			leaseLength: z.string().nullish(),
			companySiteListingOnly: z.boolean().nullish(),
		})
		.nullish(),
	rentalApplicationListing: z
		.looseObject({
			activeListing: z.boolean().nullish(),
			dateAvailable: z.string().nullish(),
			rent: numeric.nullish(),
		})
		.nullish(),
	amenities: z.array(z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const leasesListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				property: z.string().nullish(),
				name: z.string().nullish(),
				notes: z.string().nullish(),
				reference: z.string().nullish(),
				start: z.string().nullish(),
				end: z.string().nullish(),
				term: z.string().nullish(),
				rolloverToAtWill: z.boolean().nullish(),
				units: z.array(z.string()).nullish(),
				status: z.string().nullish(),
				evictionPending: z.boolean().nullish(),
				proofOfInsuranceRequired: z.boolean().nullish(),
				totalBalanceDue: numeric.nullish(),
				totalDepositsHeld: numeric.nullish(),
				totalRecurringRent: numeric.nullish(),
				totalRecurringPayments: numeric.nullish(),
				totalRecurringCredits: numeric.nullish(),
				totalRecurringCharges: numeric.nullish(),
				outstandingBalance: numeric.nullish(),
				currentBalance: numeric.nullish(),
				overdueBalance: numeric.nullish(),
				pastDueBalance: numeric.nullish(),
				upcomingBalance: numeric.nullish(),
				recurringRentFrequency: z.string().nullish(),
				calculatedStatus: z.string().nullish(),
				calculatedCollectionStatus: z.string().nullish(),
				expiresInDays: numeric.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				createdBy: z.string().nullish(),
				updatedBy: z.string().nullish(),
			}),
		)
		.nullish(),
});
const leasesGetOutput = z.looseObject({
	id: reference.nullish(),
	property: z.string().nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	reference: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	term: z.string().nullish(),
	rolloverToAtWill: z.boolean().nullish(),
	units: z.array(z.string()),
	status: z.string().nullish(),
	evictionPending: z.boolean().nullish(),
	proofOfInsuranceRequired: z.boolean().nullish(),
	totalBalanceDue: numeric.nullish(),
	totalDepositsHeld: numeric.nullish(),
	totalRecurringRent: numeric.nullish(),
	totalRecurringPayments: numeric.nullish(),
	totalRecurringCredits: numeric.nullish(),
	totalRecurringCharges: numeric.nullish(),
	outstandingBalance: numeric.nullish(),
	currentBalance: numeric.nullish(),
	overdueBalance: numeric.nullish(),
	pastDueBalance: numeric.nullish(),
	upcomingBalance: numeric.nullish(),
	recurringRentFrequency: z.string().nullish(),
	calculatedStatus: z.string().nullish(),
	calculatedCollectionStatus: z.string().nullish(),
	expiresInDays: numeric.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	updatedBy: z.string().nullish(),
});
const leasesListTenantsOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				lease: z.string().nullish(),
				property: z.string().nullish(),
				units: z.array(z.string()).nullish(),
				status: z.string().nullish(),
				moveInAt: z.string().nullish(),
				moveOutAt: z.string().nullish(),
				moveOutNoticeAt: z.string().nullish(),
				portalEnabled: z.boolean().nullish(),
				tenant: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						firstName: z.string().nullish(),
						middleName: z.string().nullish(),
						lastName: z.string().nullish(),
						gender: z.string().nullish(),
						fullName: z.string().nullish(),
						dateOfBirth: z.string().nullish(),
						timezone: z.string().nullish(),
						company: z.boolean().nullish(),
						companyName: z.string().nullish(),
						jobTitle: z.string().nullish(),
						notes: z.string().nullish(),
						phones: z
							.array(
								z.looseObject({
									type: z.string().nullish(),
									number: z.string().nullish(),
								}),
							)
							.nullish(),
						emails: z
							.array(
								z.looseObject({
									type: z.string().nullish(),
									address: z.string().nullish(),
								}),
							)
							.nullish(),
						primaryAddress: z
							.looseObject({
								street1: z.string().nullish(),
								street2: z.string().nullish(),
								city: z.string().nullish(),
								zip: z.string().nullish(),
								country: z.string().nullish(),
								state: z.string().nullish(),
								timezone: z.string().nullish(),
								lat: numeric.nullish(),
								lng: numeric.nullish(),
							})
							.nullish(),
						pictureUrl: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						dependants: z
							.array(
								z.looseObject({
									firstName: z.string().nullish(),
									middleName: z.string().nullish(),
									lastName: z.string().nullish(),
									dateOfBirth: z.string().nullish(),
									relationship: z.string().nullish(),
								}),
							)
							.nullish(),
						pets: z
							.array(
								z.looseObject({
									petType: z.string().nullish(),
									weight: numeric.nullish(),
									age: numeric.nullish(),
									color: z.string().nullish(),
									breed: z.string().nullish(),
									name: z.string().nullish(),
									gender: z.string().nullish(),
									isSpayedOrNeutered: z.boolean().nullish(),
									isServiceAnimal: z.boolean().nullish(),
									notes: z.string().nullish(),
								}),
							)
							.nullish(),
						vehicles: z
							.array(
								z.looseObject({
									make: z.string().nullish(),
									model: z.string().nullish(),
									year: numeric.nullish(),
									color: z.string().nullish(),
									licensePlate: z.string().nullish(),
									state: z.string().nullish(),
									notes: z.string().nullish(),
								}),
							)
							.nullish(),
						emergencyContacts: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									relationship: z.string().nullish(),
									email: z.string().nullish(),
									phone: z.string().nullish(),
								}),
							)
							.nullish(),
						prospectInfo: z
							.looseObject({
								assignedToUser: z.string().nullish(),
								status: z.string().nullish(),
								interests: z
									.array(
										z.looseObject({
											property: z.string().nullish(),
											unit: z.string().nullish(),
										}),
									)
									.nullish(),
								leadSource: z.string().nullish(),
								minBathrooms: numeric.nullish(),
								minBedrooms: numeric.nullish(),
								maxRent: numeric.nullish(),
								expectedMoveInDate: z.string().nullish(),
								creditScore: numeric.nullish(),
								monthlyIncome: numeric.nullish(),
								campaignSource: z.string().nullish(),
								campaignMedium: z.string().nullish(),
								campaignName: z.string().nullish(),
								campaignContent: z.string().nullish(),
								campaignTerm: z.string().nullish(),
								nextTaskDate: z.string().nullish(),
							})
							.nullish(),
						portalInfo: z
							.looseObject({
								allowAccess: z.boolean().nullish(),
								lastSeenAt: z.string().nullish(),
								loginEmail: z.string().nullish(),
								status: z.string().nullish(),
								invitationLastSentAt: z.string().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const leasesCreateOutput = z.looseObject({
	lease: z
		.looseObject({
			id: reference.nullish(),
			property: z.string().nullish(),
			name: z.string().nullish(),
			notes: z.string().nullish(),
			reference: z.string().nullish(),
			start: z.string().nullish(),
			end: z.string().nullish(),
			term: z.string().nullish(),
			rolloverToAtWill: z.boolean().nullish(),
			units: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			evictionPending: z.boolean().nullish(),
			proofOfInsuranceRequired: z.boolean().nullish(),
			totalBalanceDue: numeric.nullish(),
			totalDepositsHeld: numeric.nullish(),
			totalRecurringRent: numeric.nullish(),
			totalRecurringPayments: numeric.nullish(),
			totalRecurringCredits: numeric.nullish(),
			totalRecurringCharges: numeric.nullish(),
			outstandingBalance: numeric.nullish(),
			currentBalance: numeric.nullish(),
			overdueBalance: numeric.nullish(),
			pastDueBalance: numeric.nullish(),
			upcomingBalance: numeric.nullish(),
			recurringRentFrequency: z.string().nullish(),
			calculatedStatus: z.string().nullish(),
			calculatedCollectionStatus: z.string().nullish(),
			expiresInDays: numeric.nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			createdBy: z.string().nullish(),
			updatedBy: z.string().nullish(),
		})
		.nullish(),
	createdTenantIds: z.array(z.string()).nullish(),
	createdChargeIds: z.array(z.string()).nullish(),
	createdCreditIds: z.array(z.string()).nullish(),
	createdRecurringTransactionIds: z.array(z.string()).nullish(),
});
const leasesMoveInOutput = z.looseObject({
	id: reference.nullish(),
	property: z.string().nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	reference: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	term: z.string().nullish(),
	rolloverToAtWill: z.boolean().nullish(),
	units: z.array(z.string()),
	status: z.string().nullish(),
	evictionPending: z.boolean().nullish(),
	proofOfInsuranceRequired: z.boolean().nullish(),
	totalBalanceDue: numeric.nullish(),
	totalDepositsHeld: numeric.nullish(),
	totalRecurringRent: numeric.nullish(),
	totalRecurringPayments: numeric.nullish(),
	totalRecurringCredits: numeric.nullish(),
	totalRecurringCharges: numeric.nullish(),
	outstandingBalance: numeric.nullish(),
	currentBalance: numeric.nullish(),
	overdueBalance: numeric.nullish(),
	pastDueBalance: numeric.nullish(),
	upcomingBalance: numeric.nullish(),
	recurringRentFrequency: z.string().nullish(),
	calculatedStatus: z.string().nullish(),
	calculatedCollectionStatus: z.string().nullish(),
	expiresInDays: numeric.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	updatedBy: z.string().nullish(),
});
const leasesMoveOutOutput = outLease.nullable();
const leaseChargesListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				lease: z.string().nullish(),
				lines: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							amount: numeric.nullish(),
							account: z.string().nullish(),
							memo: z.string().nullish(),
							balance: numeric.nullish(),
						}),
					)
					.nullish(),
				memo: z.string().nullish(),
				reference: z.string().nullish(),
				date: z.string().nullish(),
				batch: z.string().nullish(),
			}),
		)
		.nullish(),
});
const leaseChargesGetOutput = z.looseObject({
	lease: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
});
const leaseChargesCreateOutput = z.looseObject({
	lease: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
});
const leaseChargesUpdateOutput = z.looseObject({
	lease: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
});
const leaseChargesDeleteOutput = deleted;
const leaseCreditsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				lease: z.string().nullish(),
				lines: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							amount: numeric.nullish(),
							account: z.string().nullish(),
							memo: z.string().nullish(),
							balance: numeric.nullish(),
						}),
					)
					.nullish(),
				memo: z.string().nullish(),
				reference: z.string().nullish(),
				date: z.string().nullish(),
				batch: z.string().nullish(),
			}),
		)
		.nullish(),
});
const leaseCreditsGetOutput = z.looseObject({
	lease: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
});
const leaseCreditsCreateOutput = z.looseObject({
	lease: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
});
const leaseCreditsUpdateOutput = z.looseObject({
	lease: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
});
const leaseCreditsDeleteOutput = deleted;
const leasePaymentsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				reference: z.string().nullish(),
				amountReceived: numeric.nullish(),
				paymentMethod: z.string().nullish(),
				lease: z.string().nullish(),
				receivedFromTenant: z.string().nullish(),
				depositToAccount: z.string().nullish(),
				autoApplyPaymentOnCharges: z.boolean().nullish(),
				autoDeposit: z.boolean().nullish(),
				depositStatus: z.string().nullish(),
				reversedPayment: z.string().nullish(),
				date: z.string().nullish(),
				linkedCharges: z
					.array(
						z.looseObject({
							linkedTransaction: z.string().nullish(),
							amount: numeric.nullish(),
						}),
					)
					.nullish(),
				linkedCredits: z
					.array(
						z.looseObject({
							linkedTransaction: z.string().nullish(),
							amount: numeric.nullish(),
						}),
					)
					.nullish(),
				amountAppliedToCharges: numeric.nullish(),
				amountAppliedToCredits: numeric.nullish(),
				amountNotAppliedToCharges: numeric.nullish(),
				ePayInfo: z
					.looseObject({
						method: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				paymentOrigin: z.string().nullish(),
				depositEntry: z.string().nullish(),
				isDepositPayment: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const leasePaymentsGetOutput = z.looseObject({
	id: reference.nullish(),
	reference: z.string().nullish(),
	amountReceived: numeric.nullish(),
	paymentMethod: z.string().nullish(),
	lease: z.string().nullish(),
	receivedFromTenant: z.string().nullish(),
	depositToAccount: z.string().nullish(),
	autoApplyPaymentOnCharges: z.boolean().nullish(),
	autoDeposit: z.boolean().nullish(),
	depositStatus: z.string().nullish(),
	reversedPayment: z.string().nullish(),
	date: z.string().nullish(),
	linkedCharges: z
		.array(
			z.looseObject({
				linkedTransaction: z.string().nullish(),
				amount: numeric.nullish(),
			}),
		)
		.nullish(),
	linkedCredits: z
		.array(
			z.looseObject({
				linkedTransaction: z.string().nullish(),
				amount: numeric.nullish(),
			}),
		)
		.nullish(),
	amountAppliedToCharges: numeric.nullish(),
	amountAppliedToCredits: numeric.nullish(),
	amountNotAppliedToCharges: numeric.nullish(),
	ePayInfo: z
		.looseObject({ method: z.string().nullish(), status: z.string().nullish() })
		.nullish(),
	paymentOrigin: z.string().nullish(),
	depositEntry: z.string().nullish(),
	isDepositPayment: z.boolean().nullish(),
});
const leasePaymentsCreateOutput = z.looseObject({
	id: reference.nullish(),
	reference: z.string().nullish(),
	amountReceived: numeric.nullish(),
	paymentMethod: z.string().nullish(),
	lease: z.string().nullish(),
	receivedFromTenant: z.string().nullish(),
	depositToAccount: z.string().nullish(),
	autoApplyPaymentOnCharges: z.boolean().nullish(),
	autoDeposit: z.boolean().nullish(),
	depositStatus: z.string().nullish(),
	reversedPayment: z.string().nullish(),
	date: z.string().nullish(),
	linkedCharges: z
		.array(
			z.looseObject({
				linkedTransaction: z.string().nullish(),
				amount: numeric.nullish(),
			}),
		)
		.nullish(),
	linkedCredits: z
		.array(
			z.looseObject({
				linkedTransaction: z.string().nullish(),
				amount: numeric.nullish(),
			}),
		)
		.nullish(),
	amountAppliedToCharges: numeric.nullish(),
	amountAppliedToCredits: numeric.nullish(),
	amountNotAppliedToCharges: numeric.nullish(),
	ePayInfo: z
		.looseObject({ method: z.string().nullish(), status: z.string().nullish() })
		.nullish(),
	paymentOrigin: z.string().nullish(),
	depositEntry: z.string().nullish(),
	isDepositPayment: z.boolean().nullish(),
});
const leasePaymentsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	reference: z.string().nullish(),
	amountReceived: numeric.nullish(),
	paymentMethod: z.string().nullish(),
	lease: z.string().nullish(),
	receivedFromTenant: z.string().nullish(),
	depositToAccount: z.string().nullish(),
	autoApplyPaymentOnCharges: z.boolean().nullish(),
	autoDeposit: z.boolean().nullish(),
	depositStatus: z.string().nullish(),
	reversedPayment: z.string().nullish(),
	date: z.string().nullish(),
	linkedCharges: z
		.array(
			z.looseObject({
				linkedTransaction: z.string().nullish(),
				amount: numeric.nullish(),
			}),
		)
		.nullish(),
	linkedCredits: z
		.array(
			z.looseObject({
				linkedTransaction: z.string().nullish(),
				amount: numeric.nullish(),
			}),
		)
		.nullish(),
	amountAppliedToCharges: numeric.nullish(),
	amountAppliedToCredits: numeric.nullish(),
	amountNotAppliedToCharges: numeric.nullish(),
	ePayInfo: z
		.looseObject({ method: z.string().nullish(), status: z.string().nullish() })
		.nullish(),
	paymentOrigin: z.string().nullish(),
	depositEntry: z.string().nullish(),
	isDepositPayment: z.boolean().nullish(),
});
const leasePaymentsDeleteOutput = deleted;
const returnedPaymentsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				lease: z.string().nullish(),
				lines: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							amount: numeric.nullish(),
							account: z.string().nullish(),
							memo: z.string().nullish(),
							balance: numeric.nullish(),
						}),
					)
					.nullish(),
				memo: z.string().nullish(),
				reference: z.string().nullish(),
				date: z.string().nullish(),
				batch: z.string().nullish(),
				leasePayment: z.string().nullish(),
			}),
		)
		.nullish(),
});
const returnedPaymentsGetOutput = z.looseObject({
	lease: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
	leasePayment: z.string().nullish(),
});
const returnedPaymentsCreateOutput = z.looseObject({
	lease: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
	leasePayment: z.string().nullish(),
});
const returnedPaymentsDeleteOutput = deleted;
const expensesListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				payFromAccount: z.string().nullish(),
				paymentMethod: z.string().nullish(),
				payToResourceType: z.string().nullish(),
				payToResourceId: reference.nullish(),
				lines: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							amount: numeric.nullish(),
							account: z.string().nullish(),
							memo: z.string().nullish(),
							linkedToResourceType: z.string().nullish(),
							linkedToResourceId: reference.nullish(),
							balance: numeric.nullish(),
						}),
					)
					.nullish(),
				memo: z.string().nullish(),
				reference: z.string().nullish(),
				date: z.string().nullish(),
				batch: z.string().nullish(),
				totalAmount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const expensesGetOutput = z.looseObject({
	id: reference.nullish(),
	payFromAccount: z.string().nullish(),
	paymentMethod: z.string().nullish(),
	payToResourceType: z.string().nullish(),
	payToResourceId: reference.nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			linkedToResourceType: z.string().nullish(),
			linkedToResourceId: reference.nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
	totalAmount: numeric.nullish(),
});
const expensesCreateOutput = z.looseObject({
	id: reference.nullish(),
	payFromAccount: z.string().nullish(),
	paymentMethod: z.string().nullish(),
	payToResourceType: z.string().nullish(),
	payToResourceId: reference.nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			linkedToResourceType: z.string().nullish(),
			linkedToResourceId: reference.nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
	totalAmount: numeric.nullish(),
});
const expensesUpdateOutput = z.looseObject({
	id: reference.nullish(),
	payFromAccount: z.string().nullish(),
	paymentMethod: z.string().nullish(),
	payToResourceType: z.string().nullish(),
	payToResourceId: reference.nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			linkedToResourceType: z.string().nullish(),
			linkedToResourceId: reference.nullish(),
			balance: numeric.nullish(),
		}),
	),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	date: z.string().nullish(),
	batch: z.string().nullish(),
	totalAmount: numeric.nullish(),
});
const expensesDeleteOutput = deleted;
const vendorBillsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				vendor: z.string().nullish(),
				lines: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							amount: numeric.nullish(),
							account: z.string().nullish(),
							memo: z.string().nullish(),
							linkedToResourceType: z.string().nullish(),
							linkedToResourceId: reference.nullish(),
							balance: numeric.nullish(),
						}),
					)
					.nullish(),
				date: z.string().nullish(),
				dueDate: z.string().nullish(),
				memo: z.string().nullish(),
				reference: z.string().nullish(),
				batch: z.string().nullish(),
				totalAmount: numeric.nullish(),
				totalBalance: numeric.nullish(),
			}),
		)
		.nullish(),
});
const vendorBillsGetOutput = z.looseObject({
	id: reference.nullish(),
	vendor: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			linkedToResourceType: z.string().nullish(),
			linkedToResourceId: reference.nullish(),
			balance: numeric.nullish(),
		}),
	),
	date: z.string().nullish(),
	dueDate: z.string().nullish(),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	batch: z.string().nullish(),
	totalAmount: numeric.nullish(),
	totalBalance: numeric.nullish(),
});
const vendorBillsCreateOutput = z.looseObject({
	id: reference.nullish(),
	vendor: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			linkedToResourceType: z.string().nullish(),
			linkedToResourceId: reference.nullish(),
			balance: numeric.nullish(),
		}),
	),
	date: z.string().nullish(),
	dueDate: z.string().nullish(),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	batch: z.string().nullish(),
	totalAmount: numeric.nullish(),
	totalBalance: numeric.nullish(),
});
const vendorBillsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	vendor: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			linkedToResourceType: z.string().nullish(),
			linkedToResourceId: reference.nullish(),
			balance: numeric.nullish(),
		}),
	),
	date: z.string().nullish(),
	dueDate: z.string().nullish(),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	batch: z.string().nullish(),
	totalAmount: numeric.nullish(),
	totalBalance: numeric.nullish(),
});
const vendorBillsDeleteOutput = deleted;
const vendorCreditsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				vendor: z.string().nullish(),
				lines: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							amount: numeric.nullish(),
							account: z.string().nullish(),
							memo: z.string().nullish(),
							linkedToResourceType: z.string().nullish(),
							linkedToResourceId: reference.nullish(),
							balance: numeric.nullish(),
						}),
					)
					.nullish(),
				date: z.string().nullish(),
				dueDate: z.string().nullish(),
				memo: z.string().nullish(),
				reference: z.string().nullish(),
				batch: z.string().nullish(),
				totalAmount: numeric.nullish(),
				totalBalance: numeric.nullish(),
			}),
		)
		.nullish(),
});
const vendorCreditsGetOutput = z.looseObject({
	id: reference.nullish(),
	vendor: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			linkedToResourceType: z.string().nullish(),
			linkedToResourceId: reference.nullish(),
			balance: numeric.nullish(),
		}),
	),
	date: z.string().nullish(),
	dueDate: z.string().nullish(),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	batch: z.string().nullish(),
	totalAmount: numeric.nullish(),
	totalBalance: numeric.nullish(),
});
const vendorCreditsCreateOutput = z.looseObject({
	id: reference.nullish(),
	vendor: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			linkedToResourceType: z.string().nullish(),
			linkedToResourceId: reference.nullish(),
			balance: numeric.nullish(),
		}),
	),
	date: z.string().nullish(),
	dueDate: z.string().nullish(),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	batch: z.string().nullish(),
	totalAmount: numeric.nullish(),
	totalBalance: numeric.nullish(),
});
const vendorCreditsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	vendor: z.string().nullish(),
	lines: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			account: z.string().nullish(),
			memo: z.string().nullish(),
			linkedToResourceType: z.string().nullish(),
			linkedToResourceId: reference.nullish(),
			balance: numeric.nullish(),
		}),
	),
	date: z.string().nullish(),
	dueDate: z.string().nullish(),
	memo: z.string().nullish(),
	reference: z.string().nullish(),
	batch: z.string().nullish(),
	totalAmount: numeric.nullish(),
	totalBalance: numeric.nullish(),
});
const vendorCreditsDeleteOutput = deleted;
const tenantsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				lastName: z.string().nullish(),
				gender: z.string().nullish(),
				fullName: z.string().nullish(),
				dateOfBirth: z.string().nullish(),
				timezone: z.string().nullish(),
				company: z.boolean().nullish(),
				companyName: z.string().nullish(),
				jobTitle: z.string().nullish(),
				notes: z.string().nullish(),
				phones: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							number: z.string().nullish(),
						}),
					)
					.nullish(),
				emails: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							address: z.string().nullish(),
						}),
					)
					.nullish(),
				primaryAddress: z
					.looseObject({
						street1: z.string().nullish(),
						street2: z.string().nullish(),
						city: z.string().nullish(),
						zip: z.string().nullish(),
						country: z.string().nullish(),
						state: z.string().nullish(),
						timezone: z.string().nullish(),
						lat: numeric.nullish(),
						lng: numeric.nullish(),
					})
					.nullish(),
				pictureUrl: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				dependants: z
					.array(
						z.looseObject({
							firstName: z.string().nullish(),
							middleName: z.string().nullish(),
							lastName: z.string().nullish(),
							dateOfBirth: z.string().nullish(),
							relationship: z.string().nullish(),
						}),
					)
					.nullish(),
				pets: z
					.array(
						z.looseObject({
							petType: z.string().nullish(),
							weight: numeric.nullish(),
							age: numeric.nullish(),
							color: z.string().nullish(),
							breed: z.string().nullish(),
							name: z.string().nullish(),
							gender: z.string().nullish(),
							isSpayedOrNeutered: z.boolean().nullish(),
							isServiceAnimal: z.boolean().nullish(),
							notes: z.string().nullish(),
						}),
					)
					.nullish(),
				vehicles: z
					.array(
						z.looseObject({
							make: z.string().nullish(),
							model: z.string().nullish(),
							year: numeric.nullish(),
							color: z.string().nullish(),
							licensePlate: z.string().nullish(),
							state: z.string().nullish(),
							notes: z.string().nullish(),
						}),
					)
					.nullish(),
				emergencyContacts: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							relationship: z.string().nullish(),
							email: z.string().nullish(),
							phone: z.string().nullish(),
						}),
					)
					.nullish(),
				prospectInfo: z
					.looseObject({
						assignedToUser: z.string().nullish(),
						status: z.string().nullish(),
						interests: z
							.array(
								z.looseObject({
									property: z.string().nullish(),
									unit: z.string().nullish(),
								}),
							)
							.nullish(),
						leadSource: z.string().nullish(),
						minBathrooms: numeric.nullish(),
						minBedrooms: numeric.nullish(),
						maxRent: numeric.nullish(),
						expectedMoveInDate: z.string().nullish(),
						creditScore: numeric.nullish(),
						monthlyIncome: numeric.nullish(),
						campaignSource: z.string().nullish(),
						campaignMedium: z.string().nullish(),
						campaignName: z.string().nullish(),
						campaignContent: z.string().nullish(),
						campaignTerm: z.string().nullish(),
						nextTaskDate: z.string().nullish(),
					})
					.nullish(),
				portalInfo: z
					.looseObject({
						allowAccess: z.boolean().nullish(),
						lastSeenAt: z.string().nullish(),
						loginEmail: z.string().nullish(),
						status: z.string().nullish(),
						invitationLastSentAt: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const tenantsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	dependants: z
		.array(
			z.looseObject({
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				lastName: z.string().nullish(),
				dateOfBirth: z.string().nullish(),
				relationship: z.string().nullish(),
			}),
		)
		.nullish(),
	pets: z
		.array(
			z.looseObject({
				petType: z.string().nullish(),
				weight: numeric.nullish(),
				age: numeric.nullish(),
				color: z.string().nullish(),
				breed: z.string().nullish(),
				name: z.string().nullish(),
				gender: z.string().nullish(),
				isSpayedOrNeutered: z.boolean().nullish(),
				isServiceAnimal: z.boolean().nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
	vehicles: z
		.array(
			z.looseObject({
				make: z.string().nullish(),
				model: z.string().nullish(),
				year: numeric.nullish(),
				color: z.string().nullish(),
				licensePlate: z.string().nullish(),
				state: z.string().nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
	emergencyContacts: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				relationship: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
			}),
		)
		.nullish(),
	prospectInfo: z
		.looseObject({
			assignedToUser: z.string().nullish(),
			status: z.string().nullish(),
			interests: z
				.array(
					z.looseObject({
						property: z.string().nullish(),
						unit: z.string().nullish(),
					}),
				)
				.nullish(),
			leadSource: z.string().nullish(),
			minBathrooms: numeric.nullish(),
			minBedrooms: numeric.nullish(),
			maxRent: numeric.nullish(),
			expectedMoveInDate: z.string().nullish(),
			creditScore: numeric.nullish(),
			monthlyIncome: numeric.nullish(),
			campaignSource: z.string().nullish(),
			campaignMedium: z.string().nullish(),
			campaignName: z.string().nullish(),
			campaignContent: z.string().nullish(),
			campaignTerm: z.string().nullish(),
			nextTaskDate: z.string().nullish(),
		})
		.nullish(),
	portalInfo: z
		.looseObject({
			allowAccess: z.boolean().nullish(),
			lastSeenAt: z.string().nullish(),
			loginEmail: z.string().nullish(),
			status: z.string().nullish(),
			invitationLastSentAt: z.string().nullish(),
		})
		.nullish(),
	type: z.string().nullish(),
});
const tenantsCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	dependants: z
		.array(
			z.looseObject({
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				lastName: z.string().nullish(),
				dateOfBirth: z.string().nullish(),
				relationship: z.string().nullish(),
			}),
		)
		.nullish(),
	pets: z
		.array(
			z.looseObject({
				petType: z.string().nullish(),
				weight: numeric.nullish(),
				age: numeric.nullish(),
				color: z.string().nullish(),
				breed: z.string().nullish(),
				name: z.string().nullish(),
				gender: z.string().nullish(),
				isSpayedOrNeutered: z.boolean().nullish(),
				isServiceAnimal: z.boolean().nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
	vehicles: z
		.array(
			z.looseObject({
				make: z.string().nullish(),
				model: z.string().nullish(),
				year: numeric.nullish(),
				color: z.string().nullish(),
				licensePlate: z.string().nullish(),
				state: z.string().nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
	emergencyContacts: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				relationship: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
			}),
		)
		.nullish(),
	prospectInfo: z
		.looseObject({
			assignedToUser: z.string().nullish(),
			status: z.string().nullish(),
			interests: z
				.array(
					z.looseObject({
						property: z.string().nullish(),
						unit: z.string().nullish(),
					}),
				)
				.nullish(),
			leadSource: z.string().nullish(),
			minBathrooms: numeric.nullish(),
			minBedrooms: numeric.nullish(),
			maxRent: numeric.nullish(),
			expectedMoveInDate: z.string().nullish(),
			creditScore: numeric.nullish(),
			monthlyIncome: numeric.nullish(),
			campaignSource: z.string().nullish(),
			campaignMedium: z.string().nullish(),
			campaignName: z.string().nullish(),
			campaignContent: z.string().nullish(),
			campaignTerm: z.string().nullish(),
			nextTaskDate: z.string().nullish(),
		})
		.nullish(),
	portalInfo: z
		.looseObject({
			allowAccess: z.boolean().nullish(),
			lastSeenAt: z.string().nullish(),
			loginEmail: z.string().nullish(),
			status: z.string().nullish(),
			invitationLastSentAt: z.string().nullish(),
		})
		.nullish(),
	type: z.string().nullish(),
});
const tenantsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	dependants: z
		.array(
			z.looseObject({
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				lastName: z.string().nullish(),
				dateOfBirth: z.string().nullish(),
				relationship: z.string().nullish(),
			}),
		)
		.nullish(),
	pets: z
		.array(
			z.looseObject({
				petType: z.string().nullish(),
				weight: numeric.nullish(),
				age: numeric.nullish(),
				color: z.string().nullish(),
				breed: z.string().nullish(),
				name: z.string().nullish(),
				gender: z.string().nullish(),
				isSpayedOrNeutered: z.boolean().nullish(),
				isServiceAnimal: z.boolean().nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
	vehicles: z
		.array(
			z.looseObject({
				make: z.string().nullish(),
				model: z.string().nullish(),
				year: numeric.nullish(),
				color: z.string().nullish(),
				licensePlate: z.string().nullish(),
				state: z.string().nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
	emergencyContacts: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				relationship: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
			}),
		)
		.nullish(),
	prospectInfo: z
		.looseObject({
			assignedToUser: z.string().nullish(),
			status: z.string().nullish(),
			interests: z
				.array(
					z.looseObject({
						property: z.string().nullish(),
						unit: z.string().nullish(),
					}),
				)
				.nullish(),
			leadSource: z.string().nullish(),
			minBathrooms: numeric.nullish(),
			minBedrooms: numeric.nullish(),
			maxRent: numeric.nullish(),
			expectedMoveInDate: z.string().nullish(),
			creditScore: numeric.nullish(),
			monthlyIncome: numeric.nullish(),
			campaignSource: z.string().nullish(),
			campaignMedium: z.string().nullish(),
			campaignName: z.string().nullish(),
			campaignContent: z.string().nullish(),
			campaignTerm: z.string().nullish(),
			nextTaskDate: z.string().nullish(),
		})
		.nullish(),
	portalInfo: z
		.looseObject({
			allowAccess: z.boolean().nullish(),
			lastSeenAt: z.string().nullish(),
			loginEmail: z.string().nullish(),
			status: z.string().nullish(),
			invitationLastSentAt: z.string().nullish(),
		})
		.nullish(),
	type: z.string().nullish(),
});
const tenantsSetPortalAccessOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	dependants: z
		.array(
			z.looseObject({
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				lastName: z.string().nullish(),
				dateOfBirth: z.string().nullish(),
				relationship: z.string().nullish(),
			}),
		)
		.nullish(),
	pets: z
		.array(
			z.looseObject({
				petType: z.string().nullish(),
				weight: numeric.nullish(),
				age: numeric.nullish(),
				color: z.string().nullish(),
				breed: z.string().nullish(),
				name: z.string().nullish(),
				gender: z.string().nullish(),
				isSpayedOrNeutered: z.boolean().nullish(),
				isServiceAnimal: z.boolean().nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
	vehicles: z
		.array(
			z.looseObject({
				make: z.string().nullish(),
				model: z.string().nullish(),
				year: numeric.nullish(),
				color: z.string().nullish(),
				licensePlate: z.string().nullish(),
				state: z.string().nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
	emergencyContacts: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				relationship: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
			}),
		)
		.nullish(),
	prospectInfo: z
		.looseObject({
			assignedToUser: z.string().nullish(),
			status: z.string().nullish(),
			interests: z
				.array(
					z.looseObject({
						property: z.string().nullish(),
						unit: z.string().nullish(),
					}),
				)
				.nullish(),
			leadSource: z.string().nullish(),
			minBathrooms: numeric.nullish(),
			minBedrooms: numeric.nullish(),
			maxRent: numeric.nullish(),
			expectedMoveInDate: z.string().nullish(),
			creditScore: numeric.nullish(),
			monthlyIncome: numeric.nullish(),
			campaignSource: z.string().nullish(),
			campaignMedium: z.string().nullish(),
			campaignName: z.string().nullish(),
			campaignContent: z.string().nullish(),
			campaignTerm: z.string().nullish(),
			nextTaskDate: z.string().nullish(),
		})
		.nullish(),
	portalInfo: z
		.looseObject({
			allowAccess: z.boolean().nullish(),
			lastSeenAt: z.string().nullish(),
			loginEmail: z.string().nullish(),
			status: z.string().nullish(),
			invitationLastSentAt: z.string().nullish(),
		})
		.nullish(),
	type: z.string().nullish(),
});
const tenantsDeleteOutput = deleted;
const ownersListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				lastName: z.string().nullish(),
				gender: z.string().nullish(),
				fullName: z.string().nullish(),
				dateOfBirth: z.string().nullish(),
				timezone: z.string().nullish(),
				company: z.boolean().nullish(),
				companyName: z.string().nullish(),
				jobTitle: z.string().nullish(),
				notes: z.string().nullish(),
				phones: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							number: z.string().nullish(),
						}),
					)
					.nullish(),
				emails: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							address: z.string().nullish(),
						}),
					)
					.nullish(),
				primaryAddress: z
					.looseObject({
						street1: z.string().nullish(),
						street2: z.string().nullish(),
						city: z.string().nullish(),
						zip: z.string().nullish(),
						country: z.string().nullish(),
						state: z.string().nullish(),
						timezone: z.string().nullish(),
						lat: numeric.nullish(),
						lng: numeric.nullish(),
					})
					.nullish(),
				pictureUrl: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				active: z.boolean().nullish(),
				managementStartDate: z.string().nullish(),
				managementEndDate: z.string().nullish(),
				federalTaxInfo: z
					.looseObject({
						addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
						addressFor1099: z
							.looseObject({
								street1: z.string().nullish(),
								street2: z.string().nullish(),
								city: z.string().nullish(),
								zip: z.string().nullish(),
								country: z.string().nullish(),
								state: z.string().nullish(),
								timezone: z.string().nullish(),
								lat: numeric.nullish(),
								lng: numeric.nullish(),
							})
							.nullish(),
						taxpayerName: z.string().nullish(),
						taxpayerId: reference.nullish(),
						taxpayerIdType: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const ownersGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	managementStartDate: z.string().nullish(),
	managementEndDate: z.string().nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const ownersCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	managementStartDate: z.string().nullish(),
	managementEndDate: z.string().nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const ownersUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	managementStartDate: z.string().nullish(),
	managementEndDate: z.string().nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const ownersSetActiveOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	managementStartDate: z.string().nullish(),
	managementEndDate: z.string().nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const ownersSetTaxInfoOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	managementStartDate: z.string().nullish(),
	managementEndDate: z.string().nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const ownersDeleteOutput = deleted;
const vendorsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				firstName: z.string().nullish(),
				middleName: z.string().nullish(),
				lastName: z.string().nullish(),
				gender: z.string().nullish(),
				fullName: z.string().nullish(),
				dateOfBirth: z.string().nullish(),
				timezone: z.string().nullish(),
				company: z.boolean().nullish(),
				companyName: z.string().nullish(),
				jobTitle: z.string().nullish(),
				notes: z.string().nullish(),
				phones: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							number: z.string().nullish(),
						}),
					)
					.nullish(),
				emails: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							address: z.string().nullish(),
						}),
					)
					.nullish(),
				primaryAddress: z
					.looseObject({
						street1: z.string().nullish(),
						street2: z.string().nullish(),
						city: z.string().nullish(),
						zip: z.string().nullish(),
						country: z.string().nullish(),
						state: z.string().nullish(),
						timezone: z.string().nullish(),
						lat: numeric.nullish(),
						lng: numeric.nullish(),
					})
					.nullish(),
				pictureUrl: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				active: z.boolean().nullish(),
				balance: numeric.nullish(),
				properties: z.array(z.string()).nullish(),
				insuranceInfo: z
					.looseObject({
						provider: z.string().nullish(),
						policyNumber: z.string().nullish(),
						coverage: numeric.nullish(),
						effectiveDate: z.string().nullish(),
						expirationDate: z.string().nullish(),
					})
					.nullish(),
				federalTaxInfo: z
					.looseObject({
						addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
						addressFor1099: z
							.looseObject({
								street1: z.string().nullish(),
								street2: z.string().nullish(),
								city: z.string().nullish(),
								zip: z.string().nullish(),
								country: z.string().nullish(),
								state: z.string().nullish(),
								timezone: z.string().nullish(),
								lat: numeric.nullish(),
								lng: numeric.nullish(),
							})
							.nullish(),
						taxpayerName: z.string().nullish(),
						taxpayerId: reference.nullish(),
						taxpayerIdType: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const vendorsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	balance: numeric.nullish(),
	properties: z.array(z.string()).nullish(),
	insuranceInfo: z
		.looseObject({
			provider: z.string().nullish(),
			policyNumber: z.string().nullish(),
			coverage: numeric.nullish(),
			effectiveDate: z.string().nullish(),
			expirationDate: z.string().nullish(),
		})
		.nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const vendorsCreateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	balance: numeric.nullish(),
	properties: z.array(z.string()).nullish(),
	insuranceInfo: z
		.looseObject({
			provider: z.string().nullish(),
			policyNumber: z.string().nullish(),
			coverage: numeric.nullish(),
			effectiveDate: z.string().nullish(),
			expirationDate: z.string().nullish(),
		})
		.nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const vendorsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	balance: numeric.nullish(),
	properties: z.array(z.string()).nullish(),
	insuranceInfo: z
		.looseObject({
			provider: z.string().nullish(),
			policyNumber: z.string().nullish(),
			coverage: numeric.nullish(),
			effectiveDate: z.string().nullish(),
			expirationDate: z.string().nullish(),
		})
		.nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const vendorsSetActiveOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	balance: numeric.nullish(),
	properties: z.array(z.string()).nullish(),
	insuranceInfo: z
		.looseObject({
			provider: z.string().nullish(),
			policyNumber: z.string().nullish(),
			coverage: numeric.nullish(),
			effectiveDate: z.string().nullish(),
			expirationDate: z.string().nullish(),
		})
		.nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const vendorsSetTaxInfoOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	middleName: z.string().nullish(),
	lastName: z.string().nullish(),
	gender: z.string().nullish(),
	fullName: z.string().nullish(),
	dateOfBirth: z.string().nullish(),
	timezone: z.string().nullish(),
	company: z.boolean().nullish(),
	companyName: z.string().nullish(),
	jobTitle: z.string().nullish(),
	notes: z.string().nullish(),
	phones: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				number: z.string().nullish(),
			}),
		)
		.nullish(),
	emails: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				address: z.string().nullish(),
			}),
		)
		.nullish(),
	primaryAddress: z
		.looseObject({
			street1: z.string().nullish(),
			street2: z.string().nullish(),
			city: z.string().nullish(),
			zip: z.string().nullish(),
			country: z.string().nullish(),
			state: z.string().nullish(),
			timezone: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	pictureUrl: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	active: z.boolean().nullish(),
	balance: numeric.nullish(),
	properties: z.array(z.string()).nullish(),
	insuranceInfo: z
		.looseObject({
			provider: z.string().nullish(),
			policyNumber: z.string().nullish(),
			coverage: numeric.nullish(),
			effectiveDate: z.string().nullish(),
			expirationDate: z.string().nullish(),
		})
		.nullish(),
	federalTaxInfo: z
		.looseObject({
			addressFor1099SameAsPrimaryAddress: z.boolean().nullish(),
			addressFor1099: z
				.looseObject({
					street1: z.string().nullish(),
					street2: z.string().nullish(),
					city: z.string().nullish(),
					zip: z.string().nullish(),
					country: z.string().nullish(),
					state: z.string().nullish(),
					timezone: z.string().nullish(),
					lat: numeric.nullish(),
					lng: numeric.nullish(),
				})
				.nullish(),
			taxpayerName: z.string().nullish(),
			taxpayerId: reference.nullish(),
			taxpayerIdType: z.string().nullish(),
		})
		.nullish(),
});
const vendorsDeleteOutput = deleted;
const tasksListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				reference: z.string().nullish(),
				subject: z.string().nullish(),
				description: z.string().nullish(),
				dueDate: z.string().nullish(),
				dateType: z.string().nullish(),
				status: z.string().nullish(),
				priority: z.string().nullish(),
				requestedByUser: z.string().nullish(),
				requestedByTenant: z.string().nullish(),
				requestedByOwner: z.string().nullish(),
				assignedToUsers: z.array(z.string()).nullish(),
				property: z.string().nullish(),
				unit: z.string().nullish(),
				notifyTenants: z.boolean().nullish(),
				notifyAssignees: z.boolean().nullish(),
				entryNotes: z.string().nullish(),
				workOrder: z
					.looseObject({
						assignedToVendor: z.string().nullish(),
						instructionsToVendor: z.string().nullish(),
						approvedByOwner: z.boolean().nullish(),
						billed: z.boolean().nullish(),
						vendorBill: z.string().nullish(),
					})
					.nullish(),
				entryPermission: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const tasksGetOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	reference: z.string().nullish(),
	subject: z.string().nullish(),
	description: z.string().nullish(),
	dueDate: z.string().nullish(),
	dateType: z.string().nullish(),
	status: z.string().nullish(),
	priority: z.string().nullish(),
	requestedByUser: z.string().nullish(),
	requestedByTenant: z.string().nullish(),
	requestedByOwner: z.string().nullish(),
	assignedToUsers: z.array(z.string()).nullish(),
	property: z.string().nullish(),
	unit: z.string().nullish(),
	notifyTenants: z.boolean().nullish(),
	notifyAssignees: z.boolean().nullish(),
	entryNotes: z.string().nullish(),
	workOrder: z
		.looseObject({
			assignedToVendor: z.string().nullish(),
			instructionsToVendor: z.string().nullish(),
			approvedByOwner: z.boolean().nullish(),
			billed: z.boolean().nullish(),
			vendorBill: z.string().nullish(),
		})
		.nullish(),
	entryPermission: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const tasksCreateOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	reference: z.string().nullish(),
	subject: z.string().nullish(),
	description: z.string().nullish(),
	dueDate: z.string().nullish(),
	dateType: z.string().nullish(),
	status: z.string().nullish(),
	priority: z.string().nullish(),
	requestedByUser: z.string().nullish(),
	requestedByTenant: z.string().nullish(),
	requestedByOwner: z.string().nullish(),
	assignedToUsers: z.array(z.string()).nullish(),
	property: z.string().nullish(),
	unit: z.string().nullish(),
	notifyTenants: z.boolean().nullish(),
	notifyAssignees: z.boolean().nullish(),
	entryNotes: z.string().nullish(),
	workOrder: z
		.looseObject({
			assignedToVendor: z.string().nullish(),
			instructionsToVendor: z.string().nullish(),
			approvedByOwner: z.boolean().nullish(),
			billed: z.boolean().nullish(),
			vendorBill: z.string().nullish(),
		})
		.nullish(),
	entryPermission: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const tasksCreateAndNotifyOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	reference: z.string().nullish(),
	subject: z.string().nullish(),
	description: z.string().nullish(),
	dueDate: z.string().nullish(),
	dateType: z.string().nullish(),
	status: z.string().nullish(),
	priority: z.string().nullish(),
	requestedByUser: z.string().nullish(),
	requestedByTenant: z.string().nullish(),
	requestedByOwner: z.string().nullish(),
	assignedToUsers: z.array(z.string()).nullish(),
	property: z.string().nullish(),
	unit: z.string().nullish(),
	notifyTenants: z.boolean().nullish(),
	notifyAssignees: z.boolean().nullish(),
	entryNotes: z.string().nullish(),
	workOrder: z
		.looseObject({
			assignedToVendor: z.string().nullish(),
			instructionsToVendor: z.string().nullish(),
			approvedByOwner: z.boolean().nullish(),
			billed: z.boolean().nullish(),
			vendorBill: z.string().nullish(),
		})
		.nullish(),
	entryPermission: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const tasksUpdateOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	reference: z.string().nullish(),
	subject: z.string().nullish(),
	description: z.string().nullish(),
	dueDate: z.string().nullish(),
	dateType: z.string().nullish(),
	status: z.string().nullish(),
	priority: z.string().nullish(),
	requestedByUser: z.string().nullish(),
	requestedByTenant: z.string().nullish(),
	requestedByOwner: z.string().nullish(),
	assignedToUsers: z.array(z.string()).nullish(),
	property: z.string().nullish(),
	unit: z.string().nullish(),
	notifyTenants: z.boolean().nullish(),
	notifyAssignees: z.boolean().nullish(),
	entryNotes: z.string().nullish(),
	workOrder: z
		.looseObject({
			assignedToVendor: z.string().nullish(),
			instructionsToVendor: z.string().nullish(),
			approvedByOwner: z.boolean().nullish(),
			billed: z.boolean().nullish(),
			vendorBill: z.string().nullish(),
		})
		.nullish(),
	entryPermission: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const tasksUpdateAndNotifyOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	reference: z.string().nullish(),
	subject: z.string().nullish(),
	description: z.string().nullish(),
	dueDate: z.string().nullish(),
	dateType: z.string().nullish(),
	status: z.string().nullish(),
	priority: z.string().nullish(),
	requestedByUser: z.string().nullish(),
	requestedByTenant: z.string().nullish(),
	requestedByOwner: z.string().nullish(),
	assignedToUsers: z.array(z.string()).nullish(),
	property: z.string().nullish(),
	unit: z.string().nullish(),
	notifyTenants: z.boolean().nullish(),
	notifyAssignees: z.boolean().nullish(),
	entryNotes: z.string().nullish(),
	workOrder: z
		.looseObject({
			assignedToVendor: z.string().nullish(),
			instructionsToVendor: z.string().nullish(),
			approvedByOwner: z.boolean().nullish(),
			billed: z.boolean().nullish(),
			vendorBill: z.string().nullish(),
		})
		.nullish(),
	entryPermission: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const tasksPostUpdateOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	reference: z.string().nullish(),
	subject: z.string().nullish(),
	description: z.string().nullish(),
	dueDate: z.string().nullish(),
	dateType: z.string().nullish(),
	status: z.string().nullish(),
	priority: z.string().nullish(),
	requestedByUser: z.string().nullish(),
	requestedByTenant: z.string().nullish(),
	requestedByOwner: z.string().nullish(),
	assignedToUsers: z.array(z.string()).nullish(),
	property: z.string().nullish(),
	unit: z.string().nullish(),
	notifyTenants: z.boolean().nullish(),
	notifyAssignees: z.boolean().nullish(),
	entryNotes: z.string().nullish(),
	workOrder: z
		.looseObject({
			assignedToVendor: z.string().nullish(),
			instructionsToVendor: z.string().nullish(),
			approvedByOwner: z.boolean().nullish(),
			billed: z.boolean().nullish(),
			vendorBill: z.string().nullish(),
		})
		.nullish(),
	entryPermission: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const tasksPostUpdateAndNotifyOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	reference: z.string().nullish(),
	subject: z.string().nullish(),
	description: z.string().nullish(),
	dueDate: z.string().nullish(),
	dateType: z.string().nullish(),
	status: z.string().nullish(),
	priority: z.string().nullish(),
	requestedByUser: z.string().nullish(),
	requestedByTenant: z.string().nullish(),
	requestedByOwner: z.string().nullish(),
	assignedToUsers: z.array(z.string()).nullish(),
	property: z.string().nullish(),
	unit: z.string().nullish(),
	notifyTenants: z.boolean().nullish(),
	notifyAssignees: z.boolean().nullish(),
	entryNotes: z.string().nullish(),
	workOrder: z
		.looseObject({
			assignedToVendor: z.string().nullish(),
			instructionsToVendor: z.string().nullish(),
			approvedByOwner: z.boolean().nullish(),
			billed: z.boolean().nullish(),
			vendorBill: z.string().nullish(),
		})
		.nullish(),
	entryPermission: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const tasksDeleteOutput = deleted;
const notesListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				title: z.string().nullish(),
				body: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				linkedResource: z
					.looseObject({
						resourceId: reference.nullish(),
						resourceType: z.string().nullish(),
					})
					.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				createdBy: z.string().nullish(),
			}),
		)
		.nullish(),
});
const notesGetOutput = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	body: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	linkedResource: z
		.looseObject({
			resourceId: reference.nullish(),
			resourceType: z.string().nullish(),
		})
		.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdBy: z.string().nullish(),
});
const notesCreateOutput = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	body: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	linkedResource: z
		.looseObject({
			resourceId: reference.nullish(),
			resourceType: z.string().nullish(),
		})
		.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdBy: z.string().nullish(),
});
const notesUpdateOutput = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	body: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	linkedResource: z
		.looseObject({
			resourceId: reference.nullish(),
			resourceType: z.string().nullish(),
		})
		.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	createdBy: z.string().nullish(),
});
const notesDeleteOutput = deleted;
const filesListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				notes: z.string().nullish(),
				linkedResource: z
					.looseObject({
						resourceId: reference.nullish(),
						resourceType: z.string().nullish(),
					})
					.nullish(),
				tags: z.array(z.string()).nullish(),
				size: numeric.nullish(),
				mimeType: z.string().nullish(),
				createdBy: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				downloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
});
const filesGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	notes: z.string().nullish(),
	linkedResource: z
		.looseObject({
			resourceId: reference.nullish(),
			resourceType: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(z.string()).nullish(),
	size: numeric.nullish(),
	mimeType: z.string().nullish(),
	createdBy: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	downloadUrl: z.string().nullish(),
});
const filesDownloadOutput = z.looseObject({
	contentType: z.string(),
	size: z.number(),
	base64: z.string(),
});
const filesDeleteOutput = deleted;
const communicationsListOutput = z.looseObject({
	total: numeric.nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				subject: z.string().nullish(),
				bodyHtml: z.string().nullish(),
				bodyPreview: z.string().nullish(),
				from: z
					.looseObject({
						displayName: z.string().nullish(),
						address: z.string().nullish(),
						linkedToType: z.string().nullish(),
						linkedToId: reference.nullish(),
					})
					.nullish(),
				to: z
					.array(
						z.looseObject({
							displayName: z.string().nullish(),
							address: z.string().nullish(),
							linkedToType: z.string().nullish(),
							linkedToId: reference.nullish(),
						}),
					)
					.nullish(),
				cc: z
					.array(
						z.looseObject({
							displayName: z.string().nullish(),
							address: z.string().nullish(),
							linkedToType: z.string().nullish(),
							linkedToId: reference.nullish(),
						}),
					)
					.nullish(),
				bcc: z
					.array(
						z.looseObject({
							displayName: z.string().nullish(),
							address: z.string().nullish(),
							linkedToType: z.string().nullish(),
							linkedToId: reference.nullish(),
						}),
					)
					.nullish(),
				sentAt: z.string().nullish(),
				type: z.string().nullish(),
				threadId: reference.nullish(),
				externalId: reference.nullish(),
				openedAt: z.array(z.string()).nullish(),
				clickedAt: z.array(z.string()).nullish(),
				bouncedAt: z.string().nullish(),
				status: z.string().nullish(),
				announcement: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		)
		.nullish(),
});
const communicationsGetOutput = z.looseObject({
	id: reference.nullish(),
	subject: z.string().nullish(),
	bodyHtml: z.string().nullish(),
	bodyPreview: z.string().nullish(),
	from: z
		.looseObject({
			displayName: z.string().nullish(),
			address: z.string().nullish(),
			linkedToType: z.string().nullish(),
			linkedToId: reference.nullish(),
		})
		.nullish(),
	to: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				address: z.string().nullish(),
				linkedToType: z.string().nullish(),
				linkedToId: reference.nullish(),
			}),
		)
		.nullish(),
	cc: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				address: z.string().nullish(),
				linkedToType: z.string().nullish(),
				linkedToId: reference.nullish(),
			}),
		)
		.nullish(),
	bcc: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				address: z.string().nullish(),
				linkedToType: z.string().nullish(),
				linkedToId: reference.nullish(),
			}),
		)
		.nullish(),
	sentAt: z.string().nullish(),
	type: z.string().nullish(),
	threadId: reference.nullish(),
	externalId: reference.nullish(),
	openedAt: z.array(z.string()).nullish(),
	clickedAt: z.array(z.string()).nullish(),
	bouncedAt: z.string().nullish(),
	status: z.string().nullish(),
	announcement: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const communicationsCreateOutput = z.looseObject({
	id: reference.nullish(),
	subject: z.string().nullish(),
	bodyHtml: z.string().nullish(),
	bodyPreview: z.string().nullish(),
	from: z
		.looseObject({
			displayName: z.string().nullish(),
			address: z.string().nullish(),
			linkedToType: z.string().nullish(),
			linkedToId: reference.nullish(),
		})
		.nullish(),
	to: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				address: z.string().nullish(),
				linkedToType: z.string().nullish(),
				linkedToId: reference.nullish(),
			}),
		)
		.nullish(),
	cc: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				address: z.string().nullish(),
				linkedToType: z.string().nullish(),
				linkedToId: reference.nullish(),
			}),
		)
		.nullish(),
	bcc: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				address: z.string().nullish(),
				linkedToType: z.string().nullish(),
				linkedToId: reference.nullish(),
			}),
		)
		.nullish(),
	sentAt: z.string().nullish(),
	type: z.string().nullish(),
	threadId: reference.nullish(),
	externalId: reference.nullish(),
	openedAt: z.array(z.string()).nullish(),
	clickedAt: z.array(z.string()).nullish(),
	bouncedAt: z.string().nullish(),
	status: z.string().nullish(),
	announcement: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const communicationsUpdateOutput = z.looseObject({
	id: reference.nullish(),
	subject: z.string().nullish(),
	bodyHtml: z.string().nullish(),
	bodyPreview: z.string().nullish(),
	from: z
		.looseObject({
			displayName: z.string().nullish(),
			address: z.string().nullish(),
			linkedToType: z.string().nullish(),
			linkedToId: reference.nullish(),
		})
		.nullish(),
	to: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				address: z.string().nullish(),
				linkedToType: z.string().nullish(),
				linkedToId: reference.nullish(),
			}),
		)
		.nullish(),
	cc: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				address: z.string().nullish(),
				linkedToType: z.string().nullish(),
				linkedToId: reference.nullish(),
			}),
		)
		.nullish(),
	bcc: z
		.array(
			z.looseObject({
				displayName: z.string().nullish(),
				address: z.string().nullish(),
				linkedToType: z.string().nullish(),
				linkedToId: reference.nullish(),
			}),
		)
		.nullish(),
	sentAt: z.string().nullish(),
	type: z.string().nullish(),
	threadId: reference.nullish(),
	externalId: reference.nullish(),
	openedAt: z.array(z.string()).nullish(),
	clickedAt: z.array(z.string()).nullish(),
	bouncedAt: z.string().nullish(),
	status: z.string().nullish(),
	announcement: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const communicationsDeleteOutput = deleted;
const reportsBalanceSheetOutput = z.looseObject({
	columns: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				field: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				accountType: z.string().nullish(),
				accountName: z.string().nullish(),
				accountId: reference.nullish(),
				rootAccount: z.boolean().nullish(),
				parentAccountId: z.json().nullish(),
				total: numeric.nullish(),
				totalWithSubAccounts: numeric.nullish(),
				groupBy: z.looseObject({ '': z.string().nullish() }).nullish(),
			}),
		)
		.nullish(),
});
const reportsCashFlowOutput = z.looseObject({
	columns: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				field: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				accountType: z.string().nullish(),
				accountName: z.string().nullish(),
				accountId: reference.nullish(),
				rootAccount: z.boolean().nullish(),
				parentAccountId: z.json().nullish(),
				total: numeric.nullish(),
				totalWithSubAccounts: numeric.nullish(),
				groupBy: z.looseObject({ '': z.string().nullish() }).nullish(),
			}),
		)
		.nullish(),
});
const reportsProfitAndLossOutput = z.looseObject({
	columns: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				field: z.string().nullish(),
			}),
		)
		.nullish(),
	data: z
		.array(
			z.looseObject({
				accountType: z.string().nullish(),
				accountName: z.string().nullish(),
				accountId: reference.nullish(),
				rootAccount: z.boolean().nullish(),
				parentAccountId: z.json().nullish(),
				total: numeric.nullish(),
				totalWithSubAccounts: numeric.nullish(),
				groupBy: z.looseObject({ '': z.string().nullish() }).nullish(),
			}),
		)
		.nullish(),
});
const reportsRentRollOutput = z.union([z.array(rentRow), rentRow]);
export const doorloopEndpointOutputSchemas: {
	'users.getCurrent': typeof usersGetCurrentOutput;
	'users.list': typeof usersListOutput;
	'users.get': typeof usersGetOutput;
	'accounts.list': typeof accountsListOutput;
	'accounts.get': typeof accountsGetOutput;
	'accounts.create': typeof accountsCreateOutput;
	'accounts.update': typeof accountsUpdateOutput;
	'accounts.delete': typeof accountsDeleteOutput;
	'portfolios.list': typeof portfoliosListOutput;
	'portfolios.get': typeof portfoliosGetOutput;
	'properties.list': typeof propertiesListOutput;
	'properties.get': typeof propertiesGetOutput;
	'properties.orderPictures': typeof propertiesOrderPicturesOutput;
	'properties.removePicture': typeof propertiesRemovePictureOutput;
	'units.list': typeof unitsListOutput;
	'units.get': typeof unitsGetOutput;
	'units.update': typeof unitsUpdateOutput;
	'units.setListing': typeof unitsSetListingOutput;
	'units.setActive': typeof unitsSetActiveOutput;
	'units.orderPictures': typeof unitsOrderPicturesOutput;
	'units.removePicture': typeof unitsRemovePictureOutput;
	'leases.list': typeof leasesListOutput;
	'leases.get': typeof leasesGetOutput;
	'leases.listTenants': typeof leasesListTenantsOutput;
	'leases.create': typeof leasesCreateOutput;
	'leases.moveIn': typeof leasesMoveInOutput;
	'leases.moveOut': typeof leasesMoveOutOutput;
	'leaseCharges.list': typeof leaseChargesListOutput;
	'leaseCharges.get': typeof leaseChargesGetOutput;
	'leaseCharges.create': typeof leaseChargesCreateOutput;
	'leaseCharges.update': typeof leaseChargesUpdateOutput;
	'leaseCharges.delete': typeof leaseChargesDeleteOutput;
	'leaseCredits.list': typeof leaseCreditsListOutput;
	'leaseCredits.get': typeof leaseCreditsGetOutput;
	'leaseCredits.create': typeof leaseCreditsCreateOutput;
	'leaseCredits.update': typeof leaseCreditsUpdateOutput;
	'leaseCredits.delete': typeof leaseCreditsDeleteOutput;
	'leasePayments.list': typeof leasePaymentsListOutput;
	'leasePayments.get': typeof leasePaymentsGetOutput;
	'leasePayments.create': typeof leasePaymentsCreateOutput;
	'leasePayments.update': typeof leasePaymentsUpdateOutput;
	'leasePayments.delete': typeof leasePaymentsDeleteOutput;
	'returnedPayments.list': typeof returnedPaymentsListOutput;
	'returnedPayments.get': typeof returnedPaymentsGetOutput;
	'returnedPayments.create': typeof returnedPaymentsCreateOutput;
	'returnedPayments.delete': typeof returnedPaymentsDeleteOutput;
	'expenses.list': typeof expensesListOutput;
	'expenses.get': typeof expensesGetOutput;
	'expenses.create': typeof expensesCreateOutput;
	'expenses.update': typeof expensesUpdateOutput;
	'expenses.delete': typeof expensesDeleteOutput;
	'vendorBills.list': typeof vendorBillsListOutput;
	'vendorBills.get': typeof vendorBillsGetOutput;
	'vendorBills.create': typeof vendorBillsCreateOutput;
	'vendorBills.update': typeof vendorBillsUpdateOutput;
	'vendorBills.delete': typeof vendorBillsDeleteOutput;
	'vendorCredits.list': typeof vendorCreditsListOutput;
	'vendorCredits.get': typeof vendorCreditsGetOutput;
	'vendorCredits.create': typeof vendorCreditsCreateOutput;
	'vendorCredits.update': typeof vendorCreditsUpdateOutput;
	'vendorCredits.delete': typeof vendorCreditsDeleteOutput;
	'tenants.list': typeof tenantsListOutput;
	'tenants.get': typeof tenantsGetOutput;
	'tenants.create': typeof tenantsCreateOutput;
	'tenants.update': typeof tenantsUpdateOutput;
	'tenants.setPortalAccess': typeof tenantsSetPortalAccessOutput;
	'tenants.delete': typeof tenantsDeleteOutput;
	'owners.list': typeof ownersListOutput;
	'owners.get': typeof ownersGetOutput;
	'owners.create': typeof ownersCreateOutput;
	'owners.update': typeof ownersUpdateOutput;
	'owners.setActive': typeof ownersSetActiveOutput;
	'owners.setTaxInfo': typeof ownersSetTaxInfoOutput;
	'owners.delete': typeof ownersDeleteOutput;
	'vendors.list': typeof vendorsListOutput;
	'vendors.get': typeof vendorsGetOutput;
	'vendors.create': typeof vendorsCreateOutput;
	'vendors.update': typeof vendorsUpdateOutput;
	'vendors.setActive': typeof vendorsSetActiveOutput;
	'vendors.setTaxInfo': typeof vendorsSetTaxInfoOutput;
	'vendors.delete': typeof vendorsDeleteOutput;
	'tasks.list': typeof tasksListOutput;
	'tasks.get': typeof tasksGetOutput;
	'tasks.create': typeof tasksCreateOutput;
	'tasks.createAndNotify': typeof tasksCreateAndNotifyOutput;
	'tasks.update': typeof tasksUpdateOutput;
	'tasks.updateAndNotify': typeof tasksUpdateAndNotifyOutput;
	'tasks.postUpdate': typeof tasksPostUpdateOutput;
	'tasks.postUpdateAndNotify': typeof tasksPostUpdateAndNotifyOutput;
	'tasks.delete': typeof tasksDeleteOutput;
	'notes.list': typeof notesListOutput;
	'notes.get': typeof notesGetOutput;
	'notes.create': typeof notesCreateOutput;
	'notes.update': typeof notesUpdateOutput;
	'notes.delete': typeof notesDeleteOutput;
	'files.list': typeof filesListOutput;
	'files.get': typeof filesGetOutput;
	'files.download': typeof filesDownloadOutput;
	'files.delete': typeof filesDeleteOutput;
	'communications.list': typeof communicationsListOutput;
	'communications.get': typeof communicationsGetOutput;
	'communications.create': typeof communicationsCreateOutput;
	'communications.update': typeof communicationsUpdateOutput;
	'communications.delete': typeof communicationsDeleteOutput;
	'reports.balanceSheet': typeof reportsBalanceSheetOutput;
	'reports.cashFlow': typeof reportsCashFlowOutput;
	'reports.profitAndLoss': typeof reportsProfitAndLossOutput;
	'reports.rentRoll': typeof reportsRentRollOutput;
} = {
	'users.getCurrent': usersGetCurrentOutput,
	'users.list': usersListOutput,
	'users.get': usersGetOutput,
	'accounts.list': accountsListOutput,
	'accounts.get': accountsGetOutput,
	'accounts.create': accountsCreateOutput,
	'accounts.update': accountsUpdateOutput,
	'accounts.delete': accountsDeleteOutput,
	'portfolios.list': portfoliosListOutput,
	'portfolios.get': portfoliosGetOutput,
	'properties.list': propertiesListOutput,
	'properties.get': propertiesGetOutput,
	'properties.orderPictures': propertiesOrderPicturesOutput,
	'properties.removePicture': propertiesRemovePictureOutput,
	'units.list': unitsListOutput,
	'units.get': unitsGetOutput,
	'units.update': unitsUpdateOutput,
	'units.setListing': unitsSetListingOutput,
	'units.setActive': unitsSetActiveOutput,
	'units.orderPictures': unitsOrderPicturesOutput,
	'units.removePicture': unitsRemovePictureOutput,
	'leases.list': leasesListOutput,
	'leases.get': leasesGetOutput,
	'leases.listTenants': leasesListTenantsOutput,
	'leases.create': leasesCreateOutput,
	'leases.moveIn': leasesMoveInOutput,
	'leases.moveOut': leasesMoveOutOutput,
	'leaseCharges.list': leaseChargesListOutput,
	'leaseCharges.get': leaseChargesGetOutput,
	'leaseCharges.create': leaseChargesCreateOutput,
	'leaseCharges.update': leaseChargesUpdateOutput,
	'leaseCharges.delete': leaseChargesDeleteOutput,
	'leaseCredits.list': leaseCreditsListOutput,
	'leaseCredits.get': leaseCreditsGetOutput,
	'leaseCredits.create': leaseCreditsCreateOutput,
	'leaseCredits.update': leaseCreditsUpdateOutput,
	'leaseCredits.delete': leaseCreditsDeleteOutput,
	'leasePayments.list': leasePaymentsListOutput,
	'leasePayments.get': leasePaymentsGetOutput,
	'leasePayments.create': leasePaymentsCreateOutput,
	'leasePayments.update': leasePaymentsUpdateOutput,
	'leasePayments.delete': leasePaymentsDeleteOutput,
	'returnedPayments.list': returnedPaymentsListOutput,
	'returnedPayments.get': returnedPaymentsGetOutput,
	'returnedPayments.create': returnedPaymentsCreateOutput,
	'returnedPayments.delete': returnedPaymentsDeleteOutput,
	'expenses.list': expensesListOutput,
	'expenses.get': expensesGetOutput,
	'expenses.create': expensesCreateOutput,
	'expenses.update': expensesUpdateOutput,
	'expenses.delete': expensesDeleteOutput,
	'vendorBills.list': vendorBillsListOutput,
	'vendorBills.get': vendorBillsGetOutput,
	'vendorBills.create': vendorBillsCreateOutput,
	'vendorBills.update': vendorBillsUpdateOutput,
	'vendorBills.delete': vendorBillsDeleteOutput,
	'vendorCredits.list': vendorCreditsListOutput,
	'vendorCredits.get': vendorCreditsGetOutput,
	'vendorCredits.create': vendorCreditsCreateOutput,
	'vendorCredits.update': vendorCreditsUpdateOutput,
	'vendorCredits.delete': vendorCreditsDeleteOutput,
	'tenants.list': tenantsListOutput,
	'tenants.get': tenantsGetOutput,
	'tenants.create': tenantsCreateOutput,
	'tenants.update': tenantsUpdateOutput,
	'tenants.setPortalAccess': tenantsSetPortalAccessOutput,
	'tenants.delete': tenantsDeleteOutput,
	'owners.list': ownersListOutput,
	'owners.get': ownersGetOutput,
	'owners.create': ownersCreateOutput,
	'owners.update': ownersUpdateOutput,
	'owners.setActive': ownersSetActiveOutput,
	'owners.setTaxInfo': ownersSetTaxInfoOutput,
	'owners.delete': ownersDeleteOutput,
	'vendors.list': vendorsListOutput,
	'vendors.get': vendorsGetOutput,
	'vendors.create': vendorsCreateOutput,
	'vendors.update': vendorsUpdateOutput,
	'vendors.setActive': vendorsSetActiveOutput,
	'vendors.setTaxInfo': vendorsSetTaxInfoOutput,
	'vendors.delete': vendorsDeleteOutput,
	'tasks.list': tasksListOutput,
	'tasks.get': tasksGetOutput,
	'tasks.create': tasksCreateOutput,
	'tasks.createAndNotify': tasksCreateAndNotifyOutput,
	'tasks.update': tasksUpdateOutput,
	'tasks.updateAndNotify': tasksUpdateAndNotifyOutput,
	'tasks.postUpdate': tasksPostUpdateOutput,
	'tasks.postUpdateAndNotify': tasksPostUpdateAndNotifyOutput,
	'tasks.delete': tasksDeleteOutput,
	'notes.list': notesListOutput,
	'notes.get': notesGetOutput,
	'notes.create': notesCreateOutput,
	'notes.update': notesUpdateOutput,
	'notes.delete': notesDeleteOutput,
	'files.list': filesListOutput,
	'files.get': filesGetOutput,
	'files.download': filesDownloadOutput,
	'files.delete': filesDeleteOutput,
	'communications.list': communicationsListOutput,
	'communications.get': communicationsGetOutput,
	'communications.create': communicationsCreateOutput,
	'communications.update': communicationsUpdateOutput,
	'communications.delete': communicationsDeleteOutput,
	'reports.balanceSheet': reportsBalanceSheetOutput,
	'reports.cashFlow': reportsCashFlowOutput,
	'reports.profitAndLoss': reportsProfitAndLossOutput,
	'reports.rentRoll': reportsRentRollOutput,
};
