import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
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
// Remote takes the count as text, and leaves the end open when it is missing.
const months = z
	.union([z.number().int().min(1), z.string().regex(/^[1-9]\d*$/)])
	.nullable()
	.transform((v) => (v === null ? undefined : String(v)));
// An empty text clears the reference, like null.
const ownReference = z.string().max(64).nullable();
const inPayItemCustomConfiguration = z
	.strictObject({
		key: z
			.string()
			.min(1)
			.describe("The pay code's `custom_configuration.key`"),
		values: z
			.record(z.string(), z.json())
			.describe("Values matching the pay code's `custom_configuration.schema`"),
	})
	.nullable();
const inContractorInvoiceScheduleItem = z.strictObject({
	amount: z.number().int().describe('Amount, in cents.'),
	description: z.string().min(1).describe('Describes invoice item intent.'),
});
const inCostCalculatorBenefitParam = z.strictObject({
	benefit_group_slug: z
		.string()
		.min(1)
		.describe(
			'The unique identifier (slug) of the benefit group to include in the estimate.',
		),
	benefit_tier_slug: z
		.string()
		.min(1)
		.describe(
			'The unique identifier (slug) of the benefit tier within the group. Determines the level of coverage and cost.',
		),
});

const accountGetInput = z.strictObject({});
const companiesListInput = z.strictObject({
	external_id: identifier.optional().describe('External ID'),
});
const companiesGetInput = z.strictObject({
	company_id: segment.describe('Company ID'),
});
const companiesListLegalEntitiesInput = z.strictObject({
	company_id: segment.describe('Company ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const companiesListActionsInput = z.strictObject({
	company_id: segment.describe('Company ID'),
});
const companiesGetComplianceProfileInput = z.strictObject({
	company_id: segment.describe('Company ID'),
});
const companiesListPayCodesInput = z.strictObject({
	company_id: segment.describe('Company ID'),
	legal_entity_id: segment.describe('Legal entity ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const departmentsListInput = z.strictObject({
	company_id: identifier.describe('Company ID'),
	paginate: z
		.boolean()
		.optional()
		.describe(
			'Paginate option. Default: true. When true, paginates response; otherwise, does not.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const departmentsCreateInput = z.strictObject({
	body: z.strictObject({
		company_id: identifier.describe(
			'The Company ID. Required in all cases, whether the API credentials have access to multiple companies or just one.',
		),
		name: z
			.string()
			.min(1)
			.describe(
				'The name of the company department. May be non-unique and limited to 255 characters, maximum.',
			),
	}),
});
const managersListInput = z.strictObject({
	company_id: identifier
		.optional()
		.describe(
			'The company the access token belongs to. Optional: the list always holds that company\'s managers, and any other company fails with "Company not found".',
		),
	page: z
		.number()
		.int()
		.optional()
		.describe('Starts fetching records after the given page'),
	page_size: z
		.number()
		.int()
		.optional()
		.describe(
			'Change the amount of records returned per page, defaults to 20, limited to 100',
		),
});
const managersGetInput = z.strictObject({
	user_id: segment.describe('User ID'),
});
const managersInviteInput = z.strictObject({
	body: z.strictObject({
		company_id: identifier
			.optional()
			.describe(
				'The Company ID. Required if the access token can access multiple companies. Optional otherwise.',
			),
		email: email.describe('The work email of the company manager'),
		name: z.string().min(1).describe('The name of the company manager'),
		role: z
			.enum(['admin', 'onboarding_manager', 'people_manager'])
			.describe(
				'The role assigned for the new manager. The value should be one of the following: - `admin`: assigns the Super Admin role. A Super Admin has full access to the company on Remote, like the owner. - `onboarding_manager`: an Onboarding Manager can add, see and manage new hires.',
			),
	}),
});
const managersDeleteInput = z.strictObject({
	user_id: segment.describe('User ID'),
});
const employmentsListInput = z.strictObject({
	company_id: identifier.optional().describe('Company ID'),
	email: z
		.string()
		.optional()
		.describe(
			'Filters the results by employments whose login email matches the value',
		),
	name: z
		.string()
		.optional()
		.describe(
			'Filters the results by the employee\'s name. Each whitespace-separated word is matched partially, ignoring casing and accents, so `grace hop` matches "Gráce Brewster Murray Hopper".',
		),
	status: z
		.string()
		.optional()
		.describe(
			'Filters the results by employments whose status matches the value. Supports multiple values separated by commas. Also supports the value `incomplete` to get all employments that are not onboarded yet. Any other value returns a `422`. Offboarded employments have the status `archived`.',
		),
	employment_type: z
		.string()
		.optional()
		.describe(
			'Filters the results by employments whose employment product type matches the value',
		),
	employment_model: z
		.enum(['global_payroll', 'peo', 'eor'])
		.optional()
		.describe(
			'Filters the results by employments whose employment model matches the value. Possible values: `global_payroll`, `peo`, `eor`',
		),
	short_id: identifier
		.optional()
		.describe(
			"Filters the results by the employment's short ID. Returns at most one result.",
		),
	partner_external_id: identifier
		.optional()
		.describe(
			"Filters the results by the `partner_external_id` value the calling integration holds for the employment; another integration's identifiers are never matched. Matching is exact, including case. The same value may be set on several employments (for example a rehire), so several results may be returned.",
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const employmentsGetInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
	exclude_files: z
		.boolean()
		.optional()
		.describe('Whether files should be excluded'),
});
const employmentsRevealInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
	exclude_files: z
		.boolean()
		.optional()
		.describe('Whether files should be excluded'),
});
const employmentsCreateInput = z.strictObject({
	body: z.strictObject({
		basic_information: z
			.record(z.string(), z.json())
			.describe(
				'Employment basic information. As its properties may vary depending on the country, you must query countries.getForm passing the country code and `employment_basic_information` as path parameters.',
			),
		bill_to_legal_entity_id: identifier
			.optional()
			.describe(
				'Id of the legal entity that should be billed for the employment. If omitted, falls back to `engaged_by_legal_entity_id`. For EOR and Contractor employments this may differ from `engaged_by_legal_entity_id`. For Global Payroll and Direct (HRIS) employments it must match `engaged_by_legal_entity_id`.',
			),
		country_code: z
			.string()
			.min(1)
			.describe(
				'The ISO 3166-1 3-letter country code where the employee will be based (e.g., `AUS`, `GBR`, `USA`).',
			),
		engaged_by_legal_entity_id: identifier
			.optional()
			.describe(
				'Id of the legal entity that engages the employee or contractor. Required for Global Payroll employees. For EOR and Contractor employments this may differ from `bill_to_legal_entity_id`. For Global Payroll and Direct (HRIS) employments it must match `bill_to_legal_entity_id`.',
			),
		external_id: identifier
			.optional()
			.describe(
				"A unique reference code for the employment record in a non-Remote system. This optional field links to external data sources. If not provided, it defaults to `null`. While uniqueness is recommended, it is not strictly enforced within Remote's system.",
			),
		partner_external_id: ownReference
			.optional()
			.describe(
				"A reference code for the employment record in the calling integration's own system. Private to that integration — no other integration can read or overwrite it. Omit the field to leave the value unchanged; send `null` or an empty string to clear it.",
			),
		type: z
			.enum(['employee', 'contractor', 'global_payroll_employee', 'hris'])
			.describe('If not provided, it will default to `employee`.'),
	}),
});
const employmentsUpdateInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
	skip_benefits: z
		.boolean()
		.optional()
		.describe(
			'Skips the dynamic benefits part of the schema if set. To be used when benefits are set via its own API.',
		),
	body: some(
		z.strictObject({
			address_details: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Home address information. As its properties may vary depending on the country, you must query countries.getForm passing the country code and `address_details` as path parameters.',
				),
			administrative_details: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Administrative information. As its properties may vary depending on the country, you must query countries.getForm passing the country code and `administrative_details` as path parameters.',
				),
			basic_information: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Employment basic information. As its properties may vary depending on the country, you must query countries.getForm passing the country code and `employment_basic_information` as path parameters.',
				),
			contract_details: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Contract information. As its properties may vary depending on the country, you must query countries.getForm passing the country code and `contract_details` as path parameters.',
				),
			country_code: z
				.string()
				.optional()
				.describe('The ISO 3166-1 3-letter country code for this employment.'),
			department_id: identifier
				.nullable()
				.optional()
				.describe(
					'The department of the employment. The department must belong to the same company as the employment. When set to `null`, the employment will be unassigned from a department.',
				),
			emergency_contact_details: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Emergency contact information. As its properties may vary depending on the country, you must query countries.getForm passing the country code and `emergency_contact_details` as path parameters.',
				),
			external_id: identifier
				.optional()
				.describe(
					"A unique reference code for the employment record in a non-Remote system. This optional field links to external data sources. If not provided, it defaults to `null`. While uniqueness is recommended, it is not strictly enforced within Remote's system.",
				),
			manager_id: identifier
				.optional()
				.describe(
					'The user id of the manager, who should have an `admin`, `owner` or `people_manager` role. You can find these users by querying the Company Managers endpoint. **Update of this field is only available for active employments.**',
				),
			partner_external_id: ownReference
				.optional()
				.describe(
					"A reference code for the employment record in the calling integration's own system. Private to that integration — no other integration can read or overwrite it. Omit the field to leave the value unchanged; send `null` or an empty string to clear it.",
				),
			personal_details: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Personal details information. As its properties may vary depending on the country, you must query countries.getForm passing the country code and `personal_details` as path parameters.',
				),
			pricing_plan_details: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Pricing plan details information. As its properties may vary depending on the country, you must query countries.getForm passing the country code and `pricing_plan_details` as path parameters.',
				),
			type: z
				.enum(['employee', 'contractor'])
				.optional()
				.describe('If not provided, it will default to `employee`.'),
			work_email: z
				.string()
				.optional()
				.describe('The work email of the employment.'),
		}),
	),
});
const employmentsInviteInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
});
const employmentsCancelOnboardingInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
	async: z
		.boolean()
		.optional()
		.describe('Whether the request should be performed async'),
});
const employmentsListOnboardingStepsInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
});
const employmentsGetJobInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
});
const employmentsListContractDocumentsInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const employmentsListFilesInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
	type: z
		.string()
		.optional()
		.describe(
			'Filter by file type (optional). Common values: `contract`, `document`, `tax_document`, `id`.',
		),
	sub_type: z
		.string()
		.optional()
		.describe(
			'Filter by file sub_type (optional). For example `personal_id`, `w_9_form`, `w_8_ben_form` or `employer_managed_document`.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const employmentsListContractsInput = z.strictObject({
	employment_id: identifier.describe('Employment ID'),
	only_active: z.boolean().optional().describe('Only Active'),
});
const employmentsListCustomFieldsInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const filesDownloadInput = z.strictObject({ id: segment.describe('File ID') });
const customFieldsListInput = z.strictObject({
	company_id: identifier
		.optional()
		.describe(
			'The company the accessed resource belongs to. Send it whenever you know which one you mean. Requests that don\'t resolve to a company fail with "Company not found".',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const customFieldsSetValueInput = z.strictObject({
	custom_field_id: segment.describe('Custom field ID'),
	employment_id: segment.describe('Employment ID'),
	body: z.strictObject({
		value: z
			.union([z.string(), z.number(), z.boolean()])
			.describe('In the type of the field. A date is 2027-01-31.'),
	}),
});
const countriesListInput = z.strictObject({});
const countriesGetFormInput = z.strictObject({
	country_code: segment.describe(
		'Country code according to ISO 3-digit alphabetic codes',
	),
	form: segment.describe('Name of the desired form'),
	employment_id: identifier
		.optional()
		.describe(
			'Required for `contract_amendment`, `global_payroll_contract_details`, `global_payroll_offboarding_final_payment_details` and `global_payroll_state_taxes` forms.',
		),
});
const countriesListHolidaysInput = z.strictObject({
	country_code: segment.describe(
		'Country code according to ISO 3166-1 3-digit alphabetic codes',
	),
	year: segment.describe('Year for the holidays'),
	country_subdivision_code: z
		.string()
		.optional()
		.describe('Country subdivision code according to ISO 3166-2 codes'),
});
const helpArticlesGetInput = z.strictObject({
	id: segment.describe('Help Center Article Zendesk ID'),
});
const timeOffListInput = z.strictObject({
	employment_id: identifier
		.optional()
		.describe('Only show time off for a specific employment'),
	timeoff_type: z
		.enum([
			'time_off',
			'sick_leave',
			'public_holiday',
			'unpaid_leave',
			'extended_leave',
			'in_lieu_time',
			'maternity_leave',
			'paternity_leave',
			'parental_leave',
			'bereavement',
			'military_leave',
			'other',
			'paid_time_off',
			'custom_company_leave',
			'rtt',
			'casual_leave',
			'rol',
			'ex_festivita',
			'civic_duty',
			'adoption',
			'caregiver',
			'transfer',
			'exam',
			'monkhood',
			'marriage',
			'sterilization',
			'celebration',
			'blood_donation',
			'health_day',
			'special',
			'career',
			'study',
			'voluntary',
			'adv',
			'public_duties',
			'force_majeure',
			'medical_visits',
			'marriage_child',
			'breastfeeding',
			'maternity_paid',
			'maternity_unpaid',
			'paternity_paid',
			'paternity_unpaid',
			'pregnancy_leave',
			'business_trip_eu',
			'business_trip_non_eu',
			'training',
			'sustainable_employability',
			'neonatal_care_leave',
			'parental_bereavement_leave',
			'shared_parental_leave',
			'bereaved_partners_paternity_leave',
		])
		.optional()
		.describe(
			'Filter time off by its type. Accepts every value a time off record may carry.',
		),
	status: z
		.enum([
			'approved',
			'cancelled',
			'declined',
			'requested',
			'taken',
			'cancel_requested',
		])
		.optional()
		.describe('Filter time off by its status'),
	start_date: day
		.optional()
		.describe(
			'ISO 8601 date. When combined with `end_date`, returns all time off records that overlap the `[start_date, end_date]` window — including records that only partially overlap at either boundary. When used alone, returns records whose `start_date` is on or after this date.',
		),
	end_date: day
		.optional()
		.describe(
			'ISO 8601 date. When combined with `start_date`, returns all time off records that overlap the `[start_date, end_date]` window — including records that only partially overlap at either boundary. When used alone, returns records whose `end_date` is on or before this date.',
		),
	order: z.enum(['asc', 'desc']).optional().describe('Sort order'),
	sort_by: z
		.enum(['timeoff_type', 'status'])
		.optional()
		.describe('Field to sort by'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const timeOffGetInput = z.strictObject({ id: segment.describe('Timeoff ID') });
const timeOffListTypesInput = z.strictObject({
	type: z
		.enum(['contractor', 'full_time'])
		.optional()
		.describe(
			'Optional. Employment type to list time off types for: `contractor` or `full_time`. Omit for backward-compatible behavior (full-time types).',
		),
});
const timeOffGetPoliciesInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
});
const timeOffGetBalancesInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
});
const timeOffCreateInput = z.strictObject({
	body: z
		.strictObject({
			employment_id: identifier,
			timeoff_type: z
				.string()
				.min(1)
				.describe('A kind from timeOff.listTypes.')
				.optional(),
			leave_policy_variant_id: identifier
				.optional()
				.describe(
					'A policy from timeOff.getPolicies, instead of timeoff_type.',
				),
			start_date: day,
			end_date: day,
			timeoff_days: z
				.array(
					z.strictObject({
						day,
						hours: z
							.number()
							.int()
							.min(0)
							.max(24)
							.optional()
							.describe(
								'Hours off on that day. Left out, the work schedule decides.',
							),
					}),
				)
				.min(1)
				.describe('Every day of the leave.'),
			timezone: z.string().min(1).describe('Such as Europe/Lisbon.'),
			notes: z.string().optional(),
			status: z.literal('approved'),
			approver_id: identifier.describe(
				'User ID of the person who approves it, from managers.list.',
			),
			approved_at: moment,
		})
		.refine(
			(v) =>
				(v.timeoff_type === undefined) !==
				(v.leave_policy_variant_id === undefined),
			{
				path: ['timeoff_type'],
				message: 'Send one of timeoff_type and leave_policy_variant_id',
			},
		)
		.refine((v) => v.start_date <= v.end_date, {
			path: ['end_date'],
			message: 'The end is before the start',
		}),
});
const timeOffUpdateInput = z.strictObject({
	id: segment.describe('Timeoff ID'),
	body: z
		.strictObject({
			edit_reason: z.string().min(1),
			start_date: day.optional(),
			end_date: day.optional(),
			timeoff_days: z
				.array(
					z.strictObject({
						day,
						hours: z
							.number()
							.int()
							.min(0)
							.max(24)
							.optional()
							.describe(
								'Hours off on that day. Left out, the work schedule decides.',
							),
					}),
				)
				.min(1)
				.describe('Every day of the leave.')
				.optional(),
			timezone: z.string().optional(),
			notes: z.string().optional(),
		})
		.refine(
			(v) =>
				[v.start_date, v.end_date, v.timeoff_days, v.notes].some(
					(x) => x !== undefined,
				),
			'Send what changes',
		),
});
const timeOffApproveInput = z.strictObject({
	timeoff_id: segment.describe('Time Off ID'),
	body: z.strictObject({
		approver_id: identifier.describe(
			'The field matches the `id` of a user in the Remote Platform that has permission to approve time off requests. managers.list has the user IDs.',
		),
	}),
});
const timeOffDeclineInput = z.strictObject({
	timeoff_id: segment.describe('Time Off ID'),
	body: z.strictObject({ decline_reason: z.string().min(1).nullable() }),
});
const timeOffCancelInput = z.strictObject({
	timeoff_id: segment.describe('Time Off ID'),
	body: z.strictObject({ cancel_reason: z.string().min(1) }),
});
const timeOffApproveCancellationInput = z.strictObject({
	timeoff_id: segment.describe('Time Off ID'),
});
const timeOffDeclineCancellationInput = z.strictObject({
	timeoff_id: segment.describe('Time Off ID'),
	body: z.strictObject({ decline_reason: z.string().min(1) }),
});
const timesheetsListInput = z.strictObject({
	status: z
		.enum(['open', 'submitted', 'approved', 'in_calibration', 'processed'])
		.optional()
		.describe('Filter timesheets by their status'),
	order: z.enum(['asc', 'desc']).optional().describe('Sort order'),
	sort_by: z.enum(['submitted_at']).optional().describe('Field to sort by'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const timesheetsGetInput = z.strictObject({
	id: segment.describe('Timesheet ID'),
});
const timesheetsApproveInput = z.strictObject({
	timesheet_id: segment.describe('Timesheet ID'),
});
const timesheetsSendBackInput = z.strictObject({
	timesheet_id: segment.describe('Timesheet ID'),
	body: z.strictObject({
		sent_back_reason: z
			.string()
			.min(1)
			.describe(
				'A required explanation of why the timesheet is being sent back. This will be visible to the employee.',
			),
	}),
});
const expensesListInput = z.strictObject({
	status: z
		.array(
			z.enum([
				'canceled',
				'pending',
				'declined',
				'approved',
				'processing',
				'reimbursed',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Filters expenses by status. To ask for several statuses, send `status` once with comma-separated values, for example `status=approved,reimbursed`. If you repeat `status`, only the last value counts. `status[]=` or any other value returns `422`.',
		),
	page: z
		.number()
		.int()
		.optional()
		.describe('Starts fetching records after the given page'),
	page_size: z
		.number()
		.int()
		.optional()
		.describe(
			'Change the amount of records returned per page, defaults to 20, limited to 100',
		),
});
const expensesGetInput = z.strictObject({ id: segment.describe('Expense ID') });
const expensesListCategoriesInput = z.strictObject({
	employment_id: identifier
		.optional()
		.describe(
			'The employment ID for which to list categories. Required if neither expense_id nor country_code is provided.',
		),
	expense_id: identifier
		.optional()
		.describe(
			"The expense ID for which to list categories (includes the expense's category, even if it is not selectable by default). If provided without employment_id, will use the expense's employment context.",
		),
	include_parents: z
		.boolean()
		.optional()
		.describe('Include un-selectable intermediate categories in the response'),
	country_code: z
		.string()
		.optional()
		.describe(
			'Filter categories by country (ISO 3166-1 alpha-3 code, e.g. "GBR"). Only used when neither employment_id nor expense_id is provided.',
		),
});
const expensesDownloadReceiptInput = z.strictObject({
	expense_id: segment.describe('The expense ID'),
	receipt_id: segment.describe('The receipt ID'),
});
const expensesCreateInput = z.strictObject({
	body: z.strictObject({
		amount: z
			.number()
			.int()
			.min(1)
			.describe('The expense amount in the specified currency, in cents.'),
		currency: z
			.string()
			.regex(/^[A-Z]{3}$/)
			.describe(
				'The three-letter code for the expense currency.<br/> Examples: `"USD"`, `"EUR"`, `"CAD"`',
			),
		employment_id: identifier.describe(
			'The ID for the employment to which this expense relates.',
		),
		expense_category_slug: z
			.string()
			.min(1)
			.describe('From expenses.listCategories.')
			.describe(
				'Slug of the expense category from the hierarchical categories system (recommended). Takes precedence over legacy category field.',
			),
		expense_date: day.describe(
			'Date of the purchase, which must be in the past',
		),
		tax_amount: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'The tax portion of the expense amount, in cents. Use 0 if no tax applies. Cannot be greater than `amount`.',
			),
		timezone: z
			.string()
			.optional()
			.describe('[TZ identifier](https://www.iana.org/time-zones)'),
		title: z
			.string()
			.min(1)
			.describe(
				'A short description of the expense (e.g., "New keyboard", "Team dinner").',
			),
	}),
});
const expensesApproveInput = z.strictObject({
	id: segment.describe('Expense ID'),
	body: z.strictObject({ status: z.literal('approved') }),
});
const expensesDeclineInput = z.strictObject({
	id: segment.describe('Expense ID'),
	body: z.strictObject({
		status: z.literal('declined'),
		reason: z.string().min(1),
	}),
});
const incentivesListInput = z.strictObject({
	employment_id: identifier.optional().describe('Filter by Employment ID'),
	status: z.string().optional().describe('Filter by Incentive status'),
	recurring_incentive_id: identifier
		.optional()
		.describe('Filter by Recurring Incentive id'),
	type: z
		.string()
		.optional()
		.describe(
			'Filter by Incentive type. Defaults to all self-serve incentive types (the types creatable through this API) when omitted. Pass this explicitly (e.g. `severance`) to also retrieve types that are entered outside of self-serve, such as severance. Pass `all` to retrieve every incentive type, including those types.',
		),
	page: z
		.number()
		.int()
		.optional()
		.describe('Starts fetching records after the given page'),
	page_size: z
		.number()
		.int()
		.optional()
		.describe(
			'Change the amount of records returned per page, defaults to 20, limited to 100',
		),
});
const incentivesGetInput = z.strictObject({
	id: segment.describe('Incentive ID'),
});
const incentivesCreateInput = z.strictObject({
	body: z.strictObject({
		amount: z
			.number()
			.int()
			.min(1)
			.describe(
				'The amount (in the currency of the employment) to be given to the employee. This field accepts fractional amounts as well. However to avoid precision issues and errors that can arise from storing fractional amounts, the Remote API only accepts currencies and their fractional amounts as integers.',
			),
		amount_tax_type: z
			.enum(['gross', 'net'])
			.describe(
				'Whether the amount given accounts for taxes or not. `gross` indicates that the amount given is the amount to be paid before taxes are subtracted. `net` indicates that the amount given is the amount which will be paid to the employee after taxes.',
			),
		effective_date: day.describe(
			'The date at which the incentive should take effect. Note that the incentive is not paid out on the effective date, but during the next payroll cycle. The effective date determines which payroll cycle the incentive will be paid out in. The effective date needs to be today or a future date.',
		),
		note: z.string().nullable().optional(),
		employment_id: identifier,
		period_end: day.nullable().optional(),
		period_start: day.nullable().optional(),
		type: z.enum([
			'acting_up_allowance',
			'allowance',
			'car_allowance',
			'health_and_wellness_allowance',
			'internet_allowance',
			'meal_allowance',
			'on_call_allowance',
			'parenthood_allowance',
			'phone_allowance',
			'relocation_allowance',
			'travel_allowance',
			'work_from_home_allowance',
			'bonus',
			'holiday_bonus',
			'referral_bonus',
			'retention_bonus',
			'commission',
			'other',
			'overtime',
			'stipend',
			'signing_bonus',
		]),
	}),
});
const incentivesUpdateInput = z.strictObject({
	id: segment.describe('Incentive ID'),
	body: some(
		z.strictObject({
			amount: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'The amount (in the currency of the employment) to be given to the employee. This field accepts fractional amounts as well. However to avoid precision issues and errors that can arise from storing fractional amounts, the Remote API only accepts currencies and their fractional amounts as integers.',
				),
			amount_tax_type: z
				.enum(['gross', 'net'])
				.optional()
				.describe(
					'Whether the amount given accounts for taxes or not. `gross` indicates that the amount given is the amount to be paid before taxes are subtracted. `net` indicates that the amount given is the amount which will be paid to the employee after taxes.',
				),
			effective_date: day
				.optional()
				.describe(
					'The date at which the incentive should take effect. Note that the incentive is not paid out on the effective date, but during the next payroll cycle. The effective date determines which payroll cycle the incentive will be paid out in. The effective date needs to be today or a future date.',
				),
			note: z.string().nullable().optional(),
			period_end: day
				.nullable()
				.optional()
				.describe(
					'The end date of the incentive period (month, quarter, half-year or year)',
				),
			period_start: day
				.nullable()
				.optional()
				.describe(
					'The start date of the incentive period (month, quarter, half-year or year)',
				),
			type: z
				.string()
				.optional()
				.describe('A valid type according to the payment frequency'),
		}),
	),
});
const incentivesDeleteInput = z.strictObject({
	id: segment.describe('Incentive ID'),
});
const recurringIncentivesListInput = z.strictObject({
	status: z
		.string()
		.optional()
		.describe('Filter by recurring incentive status: active or deactive.'),
	type: z.string().optional().describe('Filter by recurring incentive type.'),
	note: z
		.string()
		.optional()
		.describe(
			'Filter by recurring incentives that contain the value in their notes.',
		),
	page: z
		.number()
		.int()
		.optional()
		.describe('Starts fetching records after the given page'),
	page_size: z
		.number()
		.int()
		.optional()
		.describe(
			'Change the amount of records returned per page, defaults to 20, limited to 100',
		),
});
const recurringIncentivesCreateInput = z.strictObject({
	body: z.strictObject({
		amount: z
			.number()
			.int()
			.min(1)
			.describe(
				'The amount (in the currency of the employment) to be given to the employee. This field accepts fractional amounts as well. However to avoid precision issues and errors that can arise from storing fractional amounts, the Remote API only accepts currencies and their fractional amounts as integers.',
			),
		amount_tax_type: z
			.enum(['gross', 'net'])
			.describe(
				'Whether the amount given accounts for taxes or not. `gross` indicates that the amount given is the amount to be paid before taxes are subtracted. `net` indicates that the amount given is the amount which will be paid to the employee after taxes.',
			),
		effective_date: day.describe(
			'The date at which the incentive should take effect. Note that the incentive is not paid out on the effective date, but during the next payroll cycle. The effective date determines which payroll cycle the incentive will be paid out in. The effective date needs to be today or a future date.',
		),
		note: z.string().nullable().optional(),
		duration_in_months: months
			.describe(
				'How many times it is paid. null means every month without an end.',
			)
			.describe(
				'How many times the payment will repeat. At the moment we only fully support monthly frequency. This field is only necessary if the recurring incentive has an end date.',
			),
		employment_id: identifier,
		type: z.enum([
			'acting_up_allowance',
			'allowance',
			'car_allowance',
			'health_and_wellness_allowance',
			'internet_allowance',
			'meal_allowance',
			'on_call_allowance',
			'parenthood_allowance',
			'phone_allowance',
			'relocation_allowance',
			'travel_allowance',
			'work_from_home_allowance',
			'bonus',
			'holiday_bonus',
			'referral_bonus',
			'retention_bonus',
			'commission',
			'other',
			'overtime',
			'stipend',
		]),
	}),
});
const recurringIncentivesDeleteInput = z.strictObject({
	id: segment.describe('Recurring Incentive ID'),
});
const payItemsListInput = z.strictObject({
	employment_slug: z.string().optional().describe('Filter by employment slug'),
	legal_entity_id: identifier.optional().describe('Filter by legal entity ID'),
	effective_from: day
		.optional()
		.describe(
			'Filter pay items with effective_date >= given date (YYYY-MM-DD)',
		),
	effective_to: day
		.optional()
		.describe(
			'Filter pay items with effective_date <= given date (YYYY-MM-DD)',
		),
	partner_external_id: identifier
		.optional()
		.describe(
			"Filters the results by the `partner_external_id` value the calling integration holds for the pay item; another integration's identifiers are never matched. Matching is exact, including case. A value can be held by one live pay item at a time, per integration and company; editing a pay item keeps its value on the new version.",
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const payItemsCreateManyInput = z.strictObject({
	body: z
		.strictObject({
			pay_items: z
				.array(
					z.strictObject({
						amount: z
							.number()
							.int()
							.describe(
								'Value of the pay item. Its unit depends on the `type` of the pay code (see companies.list:company_id/legal-entities/:legal_entity_id/pay-codes): `amount` in cents, `percentage` in basis points, `unit` as a raw count, `hours` as a whole number of hours, `duration` in seconds. Must not be zero. - `-3` on an hours-based code such as `working_hours` removes 3 hours reported in error.',
							),
						code: z
							.string()
							.optional()
							.describe(
								'Pay item type code. Mutually exclusive with `external_import_code` — provide exactly one.',
							),
						currency: z
							.string()
							.min(3)
							.max(3)
							.nullable()
							.optional()
							.describe(
								'Currency code in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format.',
							),
						custom_configuration: inPayItemCustomConfiguration
							.optional()
							.describe(
								"The pay item custom configuration values for pay codes that use one, such as the employee's company car. The pay code's `custom_configuration` (GET …/pay-codes) gives the `key` and the JSON Schema of the `values`. On PATCH, `values` are merged onto the stored ones: nested objects merge, and `null` removes a field at any level. Send `null` for the whole `custom_configuration` to remove the stored values.",
							),
						effective_date: day.describe(
							'Date the pay item is applied on (YYYY-MM-DD). For an original submission this is the day worked; for a correction it is the day the correction is submitted, so the pay item lands in the right payroll run. The day being corrected goes in `provider_data.correction_effective_date`.',
						),
						employment_id: identifier.describe(
							'Employment UUID. Only Global Payroll employments are supported.',
						),
						end_date: day
							.nullable()
							.optional()
							.describe(
								'Last day of a leave period, inclusive (YYYY-MM-DD). Set this only on leave-of-absence pay codes — parental, sick, maternity, unpaid leave and similar — where the pay item covers a period rather than a single day, and `effective_date` is the first day of that period.',
							),
						external_import_code: z
							.string()
							.optional()
							.describe(
								'Partner-defined pay element identifier, as configured on the legal entity pay element. Mutually exclusive with `code` — provide exactly one.',
							),
						partner_external_id: ownReference
							.optional()
							.describe(
								"A reference code for the pay item record in the calling integration's own system. Private to that integration — no other integration can read or overwrite it. When the integration already holds this value on a live pay item, the item updates that pay item; otherwise it creates a new pay item holding the value.",
							),
						provider_data: z
							.strictObject({
								correction_effective_date: day
									.optional()
									.describe(
										'Set this only on a correction: the original working day being corrected (YYYY-MM-DD). Its presence is what marks the pay item as a correction rather than an original submission.',
									),
								hourly_rate: z
									.number()
									.int()
									.optional()
									.describe('Hourly rate in cents'),
								hourly_rate_currency_code: z
									.string()
									.min(3)
									.max(3)
									.nullable()
									.optional()
									.describe(
										'Currency code in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format.',
									),
								pay_rate: z
									.number()
									.optional()
									.describe('Overtime rate multiplier (e.g. 1.5)'),
								shift_code: z
									.string()
									.optional()
									.describe('Shift identifier from partner system'),
								work_day_duration: z
									.number()
									.int()
									.optional()
									.describe('Expected work day duration in seconds'),
							})
							.optional(),
					}),
				)
				.min(1)
				.max(500),
		})
		.refine(
			(v) =>
				v.pay_items.every(
					(i) =>
						(i.code === undefined) !== (i.external_import_code === undefined) &&
						i.amount !== 0,
				),
			{
				path: ['pay_items'],
				message:
					'Give each item an amount and one of code and external_import_code',
			},
		),
});
const payItemsUpdateInput = z.strictObject({
	id: segment.describe('Pay item ID'),
	body: some(
		z
			.strictObject({
				amount: z
					.number()
					.int()
					.optional()
					.describe(
						'Value of the pay item. See PayItemParams.amount for unit details. Must not be zero. Negative values are supported: send a negative `amount` to submit a deduction or to correct an earlier submission downwards — for any pay code, including hours-based ones such as `working_hours`.',
					),
				custom_configuration: inPayItemCustomConfiguration
					.optional()
					.describe(
						"The pay item custom configuration values for pay codes that use one, such as the employee's company car. The pay code's `custom_configuration` (GET …/pay-codes) gives the `key` and the JSON Schema of the `values`. On PATCH, `values` are merged onto the stored ones: nested objects merge, and `null` removes a field at any level. Send `null` for the whole `custom_configuration` to remove the stored values.",
					),
				effective_date: day
					.optional()
					.describe(
						'Date the pay item is applied on (YYYY-MM-DD) — the day worked, the day a correction was submitted, or the first day of a leave period.',
					),
				end_date: day
					.nullable()
					.optional()
					.describe(
						'Last day of a leave period, inclusive (YYYY-MM-DD). Leave-of-absence pay codes only; send `null` to clear it.',
					),
				partner_external_id: ownReference
					.optional()
					.describe(
						"A reference code for the pay item record in the calling integration's own system. Private to that integration — no other integration can read or overwrite it. Omit the field to leave the value unchanged; send `null` or an empty string to clear it.",
					),
			})
			.refine((v) => v.amount !== 0, {
				path: ['amount'],
				message: 'The amount cannot be 0',
			}),
	),
});
const payItemsDeleteInput = z.strictObject({
	id: segment.describe('Pay item ID'),
});
const payrollRunsListInput = z.strictObject({
	payroll_period: day
		.optional()
		.describe(
			'Filters payroll runs where period_start or period_end match the given date',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const payrollRunsGetInput = z.strictObject({
	payroll_run_id: segment.describe('Payroll run ID'),
});
const payrollRunsListEmployeeDetailsInput = z.strictObject({
	payroll_run_id: segment.describe('Payroll run ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const payrollRunsListCalendarsInput = z.strictObject({
	cycle: segment.describe(
		'The cycle for which to list the payroll calendars. Format: YYYY-MM',
	),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const payslipsListInput = z.strictObject({
	employment_id: identifier.optional().describe('Employment ID'),
	start_date: z
		.string()
		.optional()
		.describe(
			'Filters by payslips `issued_at` field, after or on the same day than the given date',
		),
	end_date: z
		.string()
		.optional()
		.describe(
			'Filters by payslips `issued_at` field, before or or the same day than the given date',
		),
	expected_payout_start_date: z
		.string()
		.optional()
		.describe(
			'Filters by payslips `expected_payout_date` field, after or on the same day than the given date',
		),
	expected_payout_end_date: z
		.string()
		.optional()
		.describe(
			'Filters by payslips `expected_payout_date` field, before or or the same day than the given date',
		),
	page: z
		.number()
		.int()
		.optional()
		.describe('Starts fetching records after the given page'),
	page_size: z
		.number()
		.int()
		.optional()
		.describe(
			'Change the amount of records returned per page, defaults to 20, limited to 100',
		),
});
const payslipsDownloadInput = z.strictObject({
	payslip_id: segment.describe('Payslip ID'),
});
const billingListInput = z.strictObject({
	period: z
		.string()
		.optional()
		.describe('The month for the billing documents (in ISO-8601 format)'),
	type: z
		.enum([
			'prefunding_invoice',
			'peo_service_invoice',
			'cor_service_invoice',
			'credit_note',
			'peo_payroll_invoice',
			'supplemental_service_credit_note',
			'supplemental_service_invoice',
			'payroll_service_invoice',
			'reconciliation_credit_note',
			'contractor_management_invoice',
			'eor_reserve_credit_note',
			'reconciliation_invoice',
			'eor_reserve_invoice',
			'prefunding_credit_note',
			'remote_plan_invoice',
		])
		.optional()
		.describe(
			"Filters the results by the type of the billing document. Matches the response's `billing_document_type` field.",
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const billingGetInput = z.strictObject({
	billing_document_id: segment.describe("The billing document's ID"),
	include_unrecognized_types: z
		.boolean()
		.optional()
		.describe(
			'When true, includes billing document items whose type is not part of the standard set for the invoice type.',
		),
});
const billingGetBreakdownInput = z.strictObject({
	billing_document_id: segment.describe("The billing document's ID"),
	type: z
		.string()
		.optional()
		.describe(
			'Filters the results by the type of the billing breakdown item. Matched exactly against the `type` field of the returned items, so unrecognised values yield an empty list. Card spend is reported as `Card expenses`, separately from payroll-reimbursed `Expenses`.',
		),
});
const billingDownloadInput = z.strictObject({
	billing_document_id: segment.describe("The billing document's ID"),
});
const contractorInvoicesListInput = z.strictObject({
	status: z
		.enum([
			'issued',
			'draft',
			'approved',
			'pending_payment',
			'in_review',
			'externally_paid',
			'rejected',
			'rejected_by_remote',
			'blocked',
			'compliance_review',
			'compliance_failed',
			'pay_out_scheduled',
			'enqueued',
			'processing',
			'manual_payout',
			'paid_out',
			'pay_out_failed',
			'funds_returned',
			'refund_processing',
			'refunded',
			'refund_failed',
			'refund_returned',
		])
		.optional()
		.describe('Filters contractor invoices by status matching the value.'),
	contractor_invoice_schedule_id: identifier
		.optional()
		.describe(
			'Filters contractor invoices by invoice schedule ID matching the value.',
		),
	employment_id: identifier
		.optional()
		.describe(
			'Filters contractor invoices by the employment ID matching the value. Returns 404 when the employment does not exist or belongs to another company.',
		),
	date_from: day
		.optional()
		.describe(
			'Filters contractor invoices by date greater than or equal to the value.',
		),
	date_to: day
		.optional()
		.describe(
			'Filters contractor invoices by date less than or equal to the value.',
		),
	due_date_from: day
		.optional()
		.describe(
			'Filters contractor invoices by due date greater than or equal to the value.',
		),
	due_date_to: day
		.optional()
		.describe(
			'Filters contractor invoices by due date less than or equal to the value.',
		),
	approved_date_from: day
		.optional()
		.describe(
			'Filters contractor invoices by approved date greater than or equal to the value.',
		),
	approved_date_to: day
		.optional()
		.describe(
			'Filters contractor invoices by approved date less than or equal to the value.',
		),
	paid_out_date_from: day
		.optional()
		.describe(
			'Filters contractor invoices by paid out date greater than or equal to the value.',
		),
	paid_out_date_to: day
		.optional()
		.describe(
			'Filters contractor invoices by paid out date less than or equal to the value.',
		),
	sort_by: z
		.enum(['date', 'due_date', 'approved_at', 'paid_out_at'])
		.optional()
		.describe('Field to sort by'),
	order: z.enum(['asc', 'desc']).optional().describe('Sort order'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const contractorInvoicesGetInput = z.strictObject({
	id: segment.describe('Resource unique identifier'),
});
const invoiceSchedulesListInput = z.strictObject({
	start_date_from: day
		.optional()
		.describe(
			'Filters contractor invoice schedules by start date greater than or equal to the value.',
		),
	start_date_to: day
		.optional()
		.describe(
			'Filters contractor invoice schedules by start date less than or equal to the value.',
		),
	next_invoice_date_from: day
		.optional()
		.describe(
			'Filters contractor invoice schedules by next invoice date greater than or equal to the value.',
		),
	next_invoice_date_to: day
		.optional()
		.describe(
			'Filters contractor invoice schedules by next invoice date less than or equal to the value.',
		),
	status: z
		.enum([
			'inactive',
			'completed',
			'active',
			'processing',
			'pending_company_action',
			'pending_contractor_action',
			'generation_failed_unrelated_to_withdrawal_method',
		])
		.optional()
		.describe(
			'Filters contractor invoice schedules by status matching the value.',
		),
	employment_id: identifier
		.optional()
		.describe(
			'Filters contractor invoice schedules by employment id matching the value.',
		),
	periodicity: z
		.enum(['bi_weekly', 'monthly', 'semi_monthly', 'weekly'])
		.optional()
		.describe(
			'Filters contractor invoice schedules by periodicity matching the value.',
		),
	currency: z
		.string()
		.optional()
		.describe(
			'Filters contractor invoice schedules by currency matching the value.',
		),
	sort_by: z
		.enum([
			'number',
			'total_amount',
			'next_invoice_at',
			'start_date',
			'nr_occurrences',
		])
		.optional()
		.describe('Field to sort by'),
	order: z.enum(['asc', 'desc']).optional().describe('Sort order'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const invoiceSchedulesGetInput = z.strictObject({
	id: segment.describe('Resource unique identifier'),
});
const invoiceSchedulesCreateInput = z.strictObject({
	body: z.strictObject({
		contractor_invoice_schedules: z
			.array(
				z.strictObject({
					currency: z
						.string()
						.min(3)
						.max(3)
						.nullable()
						.describe(
							'Currency code in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format.',
						),
					custom_days: z
						.array(z.number().int().min(1).max(31))
						.min(2)
						.max(2)
						.nullable()
						.optional()
						.describe(
							'The two calendar days of the month on which invoices are generated. Only applies when `periodicity` is `semi_monthly`; must be omitted (or `null`) for every other periodicity. When omitted for a `semi_monthly` schedule, the two days are derived from `start_date`: the start day and the day 14 days apart from it.',
						),
					employment_id: identifier.describe('Employment identifier'),
					items: z
						.array(inContractorInvoiceScheduleItem)
						.min(1)
						.max(10)
						.describe(
							'List of invoice items that composes the overall invoice amount.',
						),
					note: z.string().optional().describe('Custom defined note.'),
					nr_occurrences: z
						.number()
						.int()
						.min(1)
						.describe(
							'Count of invoices that should be generated during schedule lifetime. Omit for a schedule that repeats indefinitely. A one-off invoice is expressed as `nr_occurrences: 1` — there is no `one_time` periodicity.',
						),
					number: z
						.string()
						.min(1)
						.max(10)
						.optional()
						.describe('Invoice identifier.'),
					periodicity: z
						.enum(['bi_weekly', 'monthly', 'semi_monthly', 'weekly'])
						.describe(
							'Defines how often contractor invoices will be generated. - `bi_weekly`: Invoices will be generated every other week, on the given day of the week based on the start date. - `monthly`: Invoices will be generated once a month. - `weekly`: Invoices will be generated each week.',
						),
					start_date: day.describe(
						'Date of the first contractor invoice generation.',
					),
				}),
			)
			.min(1)
			.max(200)
			.describe('List of invoice schedules payload.'),
	}),
});
const invoiceSchedulesUpdateInput = z.strictObject({
	id: segment.describe('Resource unique identifier'),
	body: some(
		z.strictObject({
			currency: z
				.string()
				.min(3)
				.max(3)
				.nullable()
				.optional()
				.describe(
					'Currency code in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format.',
				),
			custom_days: z
				.array(z.number().int().min(1).max(31))
				.min(2)
				.max(2)
				.nullable()
				.optional()
				.describe(
					'The two calendar days of the month on which invoices are generated. Only applies when `periodicity` is `semi_monthly`; must be omitted (or `null`) for every other periodicity. When omitted for a `semi_monthly` schedule, the two days are derived from `start_date`: the start day and the day 14 days apart from it.',
				),
			items: z
				.array(inContractorInvoiceScheduleItem)
				.min(1)
				.optional()
				.describe(
					'List of invoice items that composes the overall invoice amount.',
				),
			note: z.string().nullable().optional().describe('Custom defined note.'),
			nr_occurrences: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Count of remaining invoices that should be generated.'),
			number: z.string().nullable().optional().describe('Invoice identifier.'),
			periodicity: z
				.enum(['bi_weekly', 'monthly', 'semi_monthly', 'weekly'])
				.optional()
				.describe(
					'Defines how often contractor invoices will be generated. - `bi_weekly`: Invoices will be generated every other week, on the given day of the week based on the start date. - `monthly`: Invoices will be generated once a month. - `weekly`: Invoices will be generated each week.',
				),
			start_date: day
				.optional()
				.describe(
					'UTC date in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format',
				),
			status: z.enum(['inactive', 'active']).optional(),
		}),
	),
});
const contractorsListRatesInput = z.strictObject({
	employment_id: segment.describe('Contractor employment ID'),
});
const contractorsListCurrenciesInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
	restrict_to_guaranteed_pay_out_currencies: z
		.boolean()
		.optional()
		.describe(
			'Restrict to currencies which payout is guaranteed (default: true)',
		),
});
const contractorsDeactivateInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
});
const contractorsActivateInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
});
const contractorTerminationsListInput = z.strictObject({
	employment_id: identifier
		.optional()
		.describe('Filter termination requests by employment ID.'),
	status: z
		.enum(['scheduled', 'initiated', 'executed', 'cancelled'])
		.optional()
		.describe('Filter termination requests by status.'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const contractorTerminationsCreateInput = z.strictObject({
	employment_id: segment.describe('Employment ID'),
	body: z.strictObject({
		termination_date: day.describe(
			'The day the termination starts: the contractor gets a stop work order that day. The date schedules the termination: the request has status `scheduled` and nothing changes for the contractor until that day. It must be after today (in UTC) and at most 365 days from today: today or an earlier date is refused.',
		),
	}),
});
const projectsListInput = z.strictObject({
	status: z
		.enum(['active', 'archived', 'completed'])
		.optional()
		.describe('Filters projects by status.'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const projectsGetInput = z.strictObject({
	id: segment.describe('Project identifier'),
});
const projectsCreateInput = z.strictObject({
	body: z.strictObject({
		code: z
			.string()
			.min(1)
			.max(20)
			.describe(
				'Code/identifier of the project. Must be unique within the company.',
			),
		description: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('Description of the project.'),
		end_date: day.nullable().optional().describe('Date when the project ends.'),
		name: z.string().min(1).max(255).describe('Name of the project.'),
		start_date: day
			.nullable()
			.optional()
			.describe('Date when the project starts.'),
	}),
});
const projectsUpdateInput = z.strictObject({
	id: segment.describe('Project identifier'),
	body: some(
		z.strictObject({
			description: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('Description of the project.'),
			end_date: day
				.nullable()
				.optional()
				.describe('Date when the project ends.'),
			lead_ids: z
				.array(identifier)
				.optional()
				.describe(
					"User IDs of the company admins to assign as the project's leads, replacing the current set. These are user IDs, unlike `team_member_ids`, which are employment IDs.",
				),
			name: z.string().max(255).optional().describe('Name of the project.'),
			start_date: day
				.nullable()
				.optional()
				.describe('Date when the project starts.'),
			status: z.enum(['active', 'archived', 'completed']).optional(),
			team_member_ids: z
				.array(identifier)
				.optional()
				.describe(
					"Employment IDs of the contractors to assign as the project's team members, replacing the current set. These are employment IDs, unlike `lead_ids`, which are user IDs. Each ID that is not already on the project must be an active contractor of the project's company that the authenticated user has access to through a role that can update projects.",
				),
		}),
	),
});
const offboardingsListInput = z.strictObject({
	employment_id: identifier.optional().describe('Filter by Employment ID'),
	type: z.string().optional().describe('Filter by offboarding type'),
	page: z
		.number()
		.int()
		.optional()
		.describe('Starts fetching records after the given page'),
	page_size: z
		.number()
		.int()
		.optional()
		.describe(
			'Change the amount of records returned per page, defaults to 20, limited to 100',
		),
});
const offboardingsGetInput = z.strictObject({
	id: segment.describe('Offboarding request ID'),
});
const offboardingsCreateInput = z.strictObject({
	body: z.strictObject({
		employment_id: identifier.describe(
			'The unique identifier (UUID) of the employment to be terminated.',
		),
		termination_details: z.strictObject({
			acknowledge_termination_procedure: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"Whether the employer acknowledges and agrees to follow Remote's termination procedure for this jurisdiction.",
				),
			additional_comments: z
				.string()
				.nullable()
				.optional()
				.describe('Additional details regarding the termination process.'),
			agrees_to_pto_amount: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"Whether the employer agrees with the employee's current paid time off balance. If false, you may provide a timesheet file documenting any discrepancies.",
				),
			agrees_to_pto_amount_notes: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Additional notes about the PTO balance, especially if there are discrepancies.',
				),
			confidential: z
				.boolean()
				.describe(
					'Confidential requests are visible for who authorized the token or integration. Non-confidential requests are visible to all admins in the company.',
				),
			customer_informed_employee: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether the employer has already informed the employee about the termination. Remote advises not informing the employee until the request has been reviewed for legal risks.',
				),
			employee_awareness: z
				.strictObject({
					date: day
						.nullable()
						.optional()
						.describe('When the employee was told about the termination.'),
					note: z
						.string()
						.nullable()
						.optional()
						.describe(
							'Notes describing how the termination was shared with the employee. Remote advises being as specific as possible, and include details about the employee’s response, if applicable.',
						),
				})
				.optional()
				.describe(
					'Remote advises not to inform the employee of their termination until we review your request for legal risks. When we approve your request, you can inform the employee and we’ll take it from there. This field is only required if employee was informed before creating the offboarding request.',
				),
			personal_email: email
				.optional()
				.describe(
					'Remote will use this email address for post-termination communication. If it is not provided, this field will be derived from the employment record. Therefore, it is important to ensure that it is not a company email.',
				),
			proposed_termination_date: day.describe(
				'In most cases, employee needs to be notified before termination. The required notice period depends on local labor laws, the employment agreement, and other factors. Remote will use those factors to determine the required notice period.',
			),
			reason_description: z
				.string()
				.min(1)
				.describe('Description of the reason for termination'),
			risk_assessment_reasons: z
				.array(
					z.enum([
						'caring_responsibilities',
						'disabled_or_health_condition',
						'family_leave',
						'member_of_union_or_works_council',
						'none_of_these',
						'pregnant_or_breastfeeding',
						'reported_concerns_with_workplace',
						'requested_medical_or_family_leave',
						'sick_leave',
					]),
				)
				.min(1)
				.describe('Possible reasons for offboarding risk assessment'),
			termination_reason: z
				.enum([
					'cancellation_before_start_date',
					'compliance_issue',
					'conversion_to_contractor',
					'dissatisfaction_with_remote_service',
					'end_of_fixed_term_contract_compliance_issue',
					'end_of_fixed_term_contract_incapacity_to_perform_inherent_duties',
					'end_of_fixed_term_contract_local_regulations_max_term_reached',
					'end_of_fixed_term_contract_misconduct',
					'end_of_fixed_term_contract_operational_reasons',
					'end_of_fixed_term_contract_other',
					'end_of_fixed_term_contract_performance',
					'end_of_fixed_term_contract_redundancy',
					'end_of_fixed_term_contract_values',
					'gross_misconduct',
					'incapacity_to_perform_inherent_duties',
					'job_abandonment',
					'mutual_agreement',
					'other',
					'performance',
					'values',
					'workforce_reduction',
				])
				.describe(
					"Choose an accurate termination reason to avoid unfair or unlawful dismissal claims. If the termination is created before the employee's start date, this field will be set to `cancellation_before_start_date`.",
				),
			will_challenge_termination: z
				.boolean()
				.describe(
					'Whether is it likely or not that the employee will challenge their termination',
				),
			will_challenge_termination_description: z
				.string()
				.optional()
				.describe(
					'If it is likely that the employee will challenge their termination, please provide additional details explaining the risk',
				),
		}),
		type: z
			.enum(['termination'])
			.describe(
				'The type of the offboarding request. For now, only `termination` is allowed.',
			),
	}),
});
const resignationsGetInput = z.strictObject({
	offboarding_request_id: segment.describe('Offboarding request ID'),
});
const resignationsAnswerInput = z.strictObject({
	offboarding_request_id: segment.describe('Offboarding request ID'),
	body: z
		.strictObject({
			accepts_proposed_notice: z
				.boolean()
				.describe(
					'Whether the employer accepts the proposed notice period and last working day. If false, provide an alternative `proposed_last_date`.',
				),
			agrees_to_pto_amount: z
				.boolean()
				.describe(
					"Whether the employer agrees with the employee's current PTO balance. If false, provide notes explaining the discrepancy.",
				),
			agrees_to_pto_amount_notes: z
				.string()
				.optional()
				.describe('Required if `agrees_to_pto_amount` is set to false.'),
			agrees_to_resignation_reason: z
				.boolean()
				.describe(
					"Whether the employer agrees with the resignation reason stated by the employee. If false, provide notes with the employer's perspective.",
				),
			agrees_to_resignation_reason_notes: z
				.string()
				.optional()
				.describe(
					'required if `agrees_to_resignation_reason` is set to false.',
				),
			has_additional_information: z
				.boolean()
				.describe(
					'Whether the employer has additional information to share about the resignation. If true, provide notes.',
				),
			has_additional_information_notes: z
				.string()
				.optional()
				.describe('required if `has_additional_information` is set to true.'),
			has_more_salary_info: z
				.boolean()
				.describe(
					'Whether there are salary adjustments or additional salary information to communicate. If true, provide notes.',
				),
			has_more_salary_info_notes: z
				.string()
				.optional()
				.describe('required if `has_more_salary_info` is set to true.'),
			is_owed_outstanding_reimbursements: z
				.boolean()
				.describe(
					'Whether the employee is owed any outstanding expense reimbursements. If true, provide the amount and notes.',
				),
			owed_outstanding_reimbursements: z
				.strictObject({
					amount: z
						.number()
						.int()
						.optional()
						.describe(
							'The amount (in the currency of the employment) to be given to the employee. This field accepts fractional amounts as well. However to avoid precision issues and errors that can arise from storing fractional amounts, the Remote API only accepts currencies and their fractional amounts as integers.',
						),
					notes: z.string().optional(),
				})
				.optional()
				.describe(
					'required if `is_owed_outstanding_reimbursements` is set to true.',
				),
			proposed_last_date: z
				.strictObject({ date: day.optional(), notes: z.string().optional() })
				.optional()
				.describe('Required if `accepts_proposed_notice` is set to false.'),
			will_take_more_pto: z
				.boolean()
				.describe(
					'Whether the employee intends to take more PTO before their last working day. If true, provide notes with details.',
				),
			will_take_more_pto_notes: z
				.string()
				.optional()
				.describe('required if `will_take_more_pto` is set to true.'),
		})
		.refine(
			(v) =>
				v.accepts_proposed_notice === true ||
				v.proposed_last_date !== undefined,
			{ path: ['proposed_last_date'], message: 'Send another last day' },
		)
		.refine(
			(v) =>
				v.agrees_to_pto_amount === true ||
				v.agrees_to_pto_amount_notes !== undefined,
			{ path: ['agrees_to_pto_amount_notes'], message: 'Say why' },
		)
		.refine(
			(v) =>
				v.agrees_to_resignation_reason === true ||
				v.agrees_to_resignation_reason_notes !== undefined,
			{ path: ['agrees_to_resignation_reason_notes'], message: 'Say why' },
		)
		.refine(
			(v) =>
				v.has_additional_information === false ||
				v.has_additional_information_notes !== undefined,
			{
				path: ['has_additional_information_notes'],
				message: 'Send the information',
			},
		)
		.refine(
			(v) =>
				v.has_more_salary_info === false ||
				v.has_more_salary_info_notes !== undefined,
			{ path: ['has_more_salary_info_notes'], message: 'Send the information' },
		)
		.refine(
			(v) =>
				v.is_owed_outstanding_reimbursements === false ||
				v.owed_outstanding_reimbursements !== undefined,
			{ path: ['owed_outstanding_reimbursements'], message: 'Send the amount' },
		)
		.refine(
			(v) =>
				v.will_take_more_pto === false ||
				v.will_take_more_pto_notes !== undefined,
			{ path: ['will_take_more_pto_notes'], message: 'Say when' },
		),
});
const resignationsAnswerBeforeStartInput = z.strictObject({
	offboarding_request_id: segment.describe('Offboarding request ID'),
	body: z
		.strictObject({
			proposed_resignation_accepted: z
				.boolean()
				.describe(
					"Whether the employer accepts the employee's resignation. If false, notes are required explaining why.",
				),
			proposed_resignation_accepted_notes: z
				.string()
				.optional()
				.describe(
					'Required if `proposed_resignation_accepted` is set to false.',
				),
		})
		.refine(
			(v) =>
				v.proposed_resignation_accepted === true ||
				v.proposed_resignation_accepted_notes !== undefined,
			{ path: ['proposed_resignation_accepted_notes'], message: 'Say why' },
		),
});
const contractAmendmentsListInput = z.strictObject({
	employment_id: identifier.optional().describe('Employment ID'),
	status: z
		.enum(['submitted', 'in_review', 'done', 'canceled', 'deleted'])
		.optional()
		.describe('Contract Amendment status'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const contractAmendmentsGetInput = z.strictObject({
	id: segment.describe('Contract amendment request ID'),
});
const contractAmendmentsGetFormInput = z.strictObject({
	employment_id: identifier.describe(
		'The ID of the employment concerned by the contract amendment request.',
	),
	country_code: z
		.string()
		.min(1)
		.describe('Country code according to ISO 3-digit alphabetic codes.'),
});
const contractAmendmentsCheckInput = z.strictObject({
	body: z.strictObject({
		amendment_contract_id: identifier.describe(
			'The contract ID of the contract that needs to be amended.',
		),
		contract_amendment: z
			.record(z.string(), z.json())
			.describe('The fields that change, from contractAmendments.getForm.')
			.describe(
				"Contract amendment informations. As its properties may vary depending on the country and the employment's product, you must query countries.getForm passing the country code, `contract_amendment` and the employment ID as request body. Fields of this form you leave out keep the employee's current values, and a field sent as `null` is cleared.",
			),
		employment_id: identifier.describe(
			'The employment ID that is related to the contract amendment request.',
		),
	}),
});
const contractAmendmentsCreateInput = z.strictObject({
	body: z.strictObject({
		amendment_contract_id: identifier.describe(
			'The contract ID of the contract that needs to be amended.',
		),
		contract_amendment: z
			.record(z.string(), z.json())
			.describe('The fields that change, from contractAmendments.getForm.')
			.describe(
				"Contract amendment informations. As its properties may vary depending on the country and the employment's product, you must query countries.getForm passing the country code, `contract_amendment` and the employment ID as request body. Fields of this form you leave out keep the employee's current values, and a field sent as `null` is cleared.",
			),
		employment_id: identifier.describe(
			'The employment ID that is related to the contract amendment request.',
		),
	}),
});
const probationExtendInput = z.strictObject({
	body: z
		.strictObject({
			additional_details: z
				.string()
				.optional()
				.describe(
					'Any additional details that need to be considered for the probation extension.',
				),
			date_of_discussion_with_employee: day
				.optional()
				.describe(
					'The date when the discussion with the employee took place. Is required when `was_employee_informed` is `true` and should be in the past.',
				),
			duration_of_extension_in_days: z
				.number()
				.int()
				.describe(
					'The number of days to add to the existing probation end date.',
				),
			employment_id: identifier.describe(
				'The employment ID that is related to the probation extension request.',
			),
			reason_for_extension: z
				.string()
				.min(1)
				.describe('The reason for the probation extension.'),
			was_employee_informed: z
				.boolean()
				.describe(
					'Whether the employee was informed about the probation extension.',
				),
		})
		.refine(
			(v) =>
				!v.was_employee_informed ||
				v.date_of_discussion_with_employee !== undefined,
			{
				path: ['date_of_discussion_with_employee'],
				message: 'Say when you told the person',
			},
		),
});
const probationCompleteInput = z.strictObject({
	body: z.strictObject({
		employment_id: identifier.describe('The employment ID.'),
	}),
});
const workAuthorizationsListInput = z.strictObject({
	status: z
		.enum([
			'pending',
			'cancelled',
			'declined_by_manager',
			'declined_by_remote',
			'approved_by_manager',
			'approved_by_remote',
		])
		.optional()
		.describe('Filter results on the given status'),
	employment_id: identifier
		.optional()
		.describe('Filter results on the given employment slug'),
	employee_name: z
		.string()
		.optional()
		.describe('Filter results on the given employee name'),
	order: z.enum(['asc', 'desc']).optional().describe('Sort order'),
	sort_by: z.enum(['submitted_at']).optional().describe('Field to sort by'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const workAuthorizationsGetInput = z.strictObject({
	id: segment.describe('work authorization request ID'),
});
const travelLettersListInput = z.strictObject({
	status: z
		.enum([
			'pending',
			'cancelled',
			'declined_by_manager',
			'declined_by_remote',
			'approved_by_manager',
			'approved_by_remote',
		])
		.optional()
		.describe('Filter results on the given status'),
	employment_id: identifier
		.optional()
		.describe('Filter results on the given employment slug'),
	employee_name: z
		.string()
		.optional()
		.describe('Filter results on the given employee name'),
	order: z.enum(['asc', 'desc']).optional().describe('Sort order'),
	sort_by: z.enum(['submitted_at']).optional().describe('Field to sort by'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const travelLettersGetInput = z.strictObject({
	id: segment.describe('travel letter request ID'),
});
const workAuthorizationsApproveInput = z.strictObject({
	id: segment.describe('work authorization request ID'),
	body: z.strictObject({
		status: z.literal('approved_by_manager'),
		service_level: z.enum(['assessment_only', 'full_service']),
		employer_special_instructions: z.string().nullable().optional(),
	}),
});
const travelLettersApproveInput = z.strictObject({
	id: segment.describe('Travel letter Request ID'),
	body: z.strictObject({
		status: z.literal('approved_by_manager'),
		responsible_for_accommodation_cost: z.enum(['employee', 'employer']),
		responsible_for_meal_cost: z.enum(['employee', 'employer']),
		responsible_for_travel_cost: z.enum(['employee', 'employer']),
		employer_special_instructions: z.string().nullable().optional(),
	}),
});
const workAuthorizationsDeclineInput = z.strictObject({
	id: segment.describe('work authorization request ID'),
	body: z.strictObject({
		status: z.literal('declined_by_manager'),
		reason: z.string().min(1),
		employer_special_instructions: z.string().nullable().optional(),
	}),
});
const travelLettersDeclineInput = z.strictObject({
	id: segment.describe('Travel letter Request ID'),
	body: z.strictObject({
		status: z.literal('declined_by_manager'),
		reason: z.string().min(1),
		employer_special_instructions: z.string().nullable().optional(),
	}),
});
const benefitsListInput = z.strictObject({});
const benefitsListByCountryInput = z.strictObject({});
const benefitsListRenewalsInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Starts fetching records after the given page. The default is 1.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of items per page. The default is 20.'),
});
const costCalculatorListCountriesInput = z.strictObject({
	include_premium_benefits: z
		.boolean()
		.optional()
		.describe(
			'If the premium benefits should be included in the response. Defaults to false.',
		),
});
const costCalculatorEstimateInput = z.strictObject({
	body: z.strictObject({
		employer_currency_slug: z
			.string()
			.min(1)
			.describe(
				'The ISO 4217 currency code for the employer\'s preferred currency (e.g., "USD"). All costs will be converted to this currency.',
			),
		employments: z
			.array(
				z.strictObject({
					age: z
						.number()
						.int()
						.optional()
						.describe(
							"The employee's age. Used in some countries to calculate age-dependent benefits or contributions.",
						),
					annual_gross_salary: z
						.number()
						.int()
						.optional()
						.describe(
							"The annual gross salary in the region's local currency, in cents. Provide this OR `annual_total_cost`, not both.",
						),
					annual_gross_salary_in_employer_currency: z
						.number()
						.int()
						.optional()
						.describe(
							"The annual gross salary in the employer's preferred currency, in cents. Used when you want to specify salary in a different currency than the region's.",
						),
					annual_total_cost: z
						.number()
						.int()
						.optional()
						.describe(
							"The target total annual cost (salary + all employer costs) in the region's local currency, in cents. The calculator will derive the gross salary. Provide this OR `annual_gross_salary`, not both.",
						),
					annual_total_cost_in_employer_currency: z
						.number()
						.int()
						.optional()
						.describe(
							"The target total annual cost in the employer's preferred currency, in cents.",
						),
					benefits: z
						.array(inCostCalculatorBenefitParam)
						.optional()
						.describe(
							'Specific benefit selections to include in the estimate.',
						),
					employment_term: z.enum(['fixed', 'indefinite']).optional(),
					region_slug: z
						.string()
						.min(1)
						.describe(
							'The unique identifier (slug) of the region/country for this employment. Required.',
						),
					regional_to_employer_exchange_rate: z
						.string()
						.optional()
						.describe(
							'A custom exchange rate from the regional currency to the employer currency. If not provided, the current market rate is used.',
						),
					title: z
						.string()
						.optional()
						.describe(
							'An optional label for this employment in the estimate (e.g., the job title or role name).',
						),
				}),
			)
			.describe('One or more employments to estimate costs for.'),
		include_benefits: z
			.boolean()
			.optional()
			.describe(
				'Whether to include benefit costs in the estimate. Defaults to false if not provided.',
			),
		include_cost_breakdowns: z
			.boolean()
			.optional()
			.describe(
				'Whether to include detailed cost breakdowns (individual contributions, benefits, etc.) in the response.',
			),
		include_management_fee: z
			.boolean()
			.optional()
			.describe(
				"Whether to include Remote's management fee in the total cost calculation.",
			),
		include_premium_benefits: z
			.boolean()
			.optional()
			.describe('Whether to include premium benefit options in the estimate.'),
	}),
});
const currenciesConvertInput = z.strictObject({
	body: z.strictObject({
		amount: z.number().int().min(0).describe('The amount to convert in cents'),
		source_currency: z
			.string()
			.min(3)
			.max(3)
			.describe('The currency code to convert from'),
		target_currency: z
			.string()
			.min(3)
			.max(3)
			.describe('The currency code to convert to'),
	}),
});
const webhookEndpointsListInput = z.strictObject({
	company_id: segment.describe('Company ID'),
});
const webhookEndpointsCreateInput = z.strictObject({
	body: z.strictObject({
		subscribed_events: z
			.array(
				z.enum([
					'background_check.status.updated',
					'benefit_renewal_request.created',
					'billing_document.issued',
					'company.activated',
					'company.manager_created',
					'company.manager_deleted',
					'company.manager_updated',
					'company.owner_changed',
					'company.archived',
					'company.hard_deleted',
					'company.eor_hiring.additional_information_required',
					'company.eor_hiring.reserve_payment_requested',
					'company.eor_hiring.no_reserve_payment_requested',
					'company.eor_hiring.referred',
					'company.eor_hiring.verification_completed',
					'company.partner_offboarded',
					'company.pricing_plan.updated',
					'contract_amendment.canceled',
					'contract_amendment.deleted',
					'contract_amendment.done',
					'contract_amendment.review_started',
					'contract_amendment.submitted',
					'contract.termination_date_reached',
					'contract_document.status.changed',
					'contractor_invoice.employer_paid',
					'contractor_invoice.funds_returned',
					'contractor_invoice.issued',
					'contractor_invoice.paid_out',
					'contractor_invoice.pay_out_failed',
					'contractor_invoice.payment_initiated',
					'custom_field.value_updated',
					'employment.benefits.selected',
					'employment_company_structure_node.updated',
					'employment_contract.active_contract_updated',
					'employment_contract.adjusted_during_onboarding',
					'employment.account.updated',
					'employment.administrative_details.updated',
					'employment_basic_information.updated',
					'employment.contractor_management_plan.updated',
					'employment.contractor_of_record_termination.cancelled',
					'employment.contractor_of_record_termination.executed',
					'employment.contractor_of_record_termination.initiated',
					'employment.contractor_of_record_termination.scheduled',
					'employment.contractor_rates.updated',
					'employment.details.updated',
					'employment.employment_agreement.available',
					'employment.cor_hiring.invoice_created',
					'employment.eor_hiring.invoice_created',
					'employment.cor_hiring.proof_of_payment_accepted',
					'employment.cor_hiring.proof_of_payment_submitted',
					'employment.eor_hiring.proof_of_payment_accepted',
					'employment.eor_hiring.proof_of_payment_submitted',
					'employment.hard_deleted',
					'employment.job_title_review.approved',
					'employment.job_title_review.rejected',
					'employment.job_title_review.started',
					'employment.no_longer_eligible_for_onboarding_cancellation',
					'employment.onboarding_task.completed',
					'employment.onboarding.cancelled',
					'employment.onboarding.completed',
					'employment.onboarding.started',
					'employment.personal_information.updated',
					'employment.probation_completion_letter.cancelled',
					'employment.probation_completion_letter.completed',
					'employment.probation_completion_letter.submitted',
					'employment.probation.period_ending_reminder_sent',
					'employment.probation_period_extension.cancelled',
					'employment.probation_period_extension.completed',
					'employment.probation_period_extension.submitted',
					'employment.start_date.changed',
					'employment.status.updated',
					'employment.updated',
					'employment.user_status.activated',
					'employment.user_status.deactivated',
					'employment.user_status.initiated',
					'employment.user_status.invited',
					'employment.work_email.updated',
					'expense.approved',
					'expense.declined',
					'expense.deleted',
					'expense.reimbursed',
					'expense.submitted',
					'expense.updated',
					'identity_verification.verification_required',
					'incentive.created',
					'incentive.deleted',
					'incentive.paid',
					'incentive.processing_started',
					'incentive.updated',
					'offboarding.completed',
					'offboarding.deleted',
					'offboarding.done',
					'offboarding.review_started',
					'offboarding.submitted_to_payroll',
					'offboarding.submitted',
					'payslip.released',
					'sso_configuration.disabled',
					'sso_configuration.enabled',
					'sso_configuration.updated',
					'timeoff.approved',
					'timeoff.canceled',
					'timeoff.cancellation_requested',
					'timeoff.date_changed',
					'timeoff.declined',
					'timeoff.requested',
					'timeoff.started',
					'timeoff.taken',
					'timeoff.updated',
					'timesheet.submitted',
					'timesheet.in_calibration',
					'travel_letter.approved_by_manager',
					'travel_letter.approved_by_remote',
					'travel_letter.declined_by_manager',
					'travel_letter.declined_by_remote',
					'travel_letter.requested',
					'work_authorization.approved_by_manager',
					'work_authorization.approved_by_remote',
					'work_authorization.cancelled',
					'work_authorization.declined_by_manager',
					'work_authorization.declined_by_remote',
					'work_authorization.requested',
				]),
			)
			.min(1),
		url: z.url({ protocol: /^https$/ }),
	}),
});
const webhookEndpointsDeleteInput = z.strictObject({
	id: segment.describe('Webhook Callback ID'),
});
export const remotecomEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'companies.list': typeof companiesListInput;
	'companies.get': typeof companiesGetInput;
	'companies.listLegalEntities': typeof companiesListLegalEntitiesInput;
	'companies.listActions': typeof companiesListActionsInput;
	'companies.getComplianceProfile': typeof companiesGetComplianceProfileInput;
	'companies.listPayCodes': typeof companiesListPayCodesInput;
	'departments.list': typeof departmentsListInput;
	'departments.create': typeof departmentsCreateInput;
	'managers.list': typeof managersListInput;
	'managers.get': typeof managersGetInput;
	'managers.invite': typeof managersInviteInput;
	'managers.delete': typeof managersDeleteInput;
	'employments.list': typeof employmentsListInput;
	'employments.get': typeof employmentsGetInput;
	'employments.reveal': typeof employmentsRevealInput;
	'employments.create': typeof employmentsCreateInput;
	'employments.update': typeof employmentsUpdateInput;
	'employments.invite': typeof employmentsInviteInput;
	'employments.cancelOnboarding': typeof employmentsCancelOnboardingInput;
	'employments.listOnboardingSteps': typeof employmentsListOnboardingStepsInput;
	'employments.getJob': typeof employmentsGetJobInput;
	'employments.listContractDocuments': typeof employmentsListContractDocumentsInput;
	'employments.listFiles': typeof employmentsListFilesInput;
	'employments.listContracts': typeof employmentsListContractsInput;
	'employments.listCustomFields': typeof employmentsListCustomFieldsInput;
	'files.download': typeof filesDownloadInput;
	'customFields.list': typeof customFieldsListInput;
	'customFields.setValue': typeof customFieldsSetValueInput;
	'countries.list': typeof countriesListInput;
	'countries.getForm': typeof countriesGetFormInput;
	'countries.listHolidays': typeof countriesListHolidaysInput;
	'helpArticles.get': typeof helpArticlesGetInput;
	'timeOff.list': typeof timeOffListInput;
	'timeOff.get': typeof timeOffGetInput;
	'timeOff.listTypes': typeof timeOffListTypesInput;
	'timeOff.getPolicies': typeof timeOffGetPoliciesInput;
	'timeOff.getBalances': typeof timeOffGetBalancesInput;
	'timeOff.create': typeof timeOffCreateInput;
	'timeOff.update': typeof timeOffUpdateInput;
	'timeOff.approve': typeof timeOffApproveInput;
	'timeOff.decline': typeof timeOffDeclineInput;
	'timeOff.cancel': typeof timeOffCancelInput;
	'timeOff.approveCancellation': typeof timeOffApproveCancellationInput;
	'timeOff.declineCancellation': typeof timeOffDeclineCancellationInput;
	'timesheets.list': typeof timesheetsListInput;
	'timesheets.get': typeof timesheetsGetInput;
	'timesheets.approve': typeof timesheetsApproveInput;
	'timesheets.sendBack': typeof timesheetsSendBackInput;
	'expenses.list': typeof expensesListInput;
	'expenses.get': typeof expensesGetInput;
	'expenses.listCategories': typeof expensesListCategoriesInput;
	'expenses.downloadReceipt': typeof expensesDownloadReceiptInput;
	'expenses.create': typeof expensesCreateInput;
	'expenses.approve': typeof expensesApproveInput;
	'expenses.decline': typeof expensesDeclineInput;
	'incentives.list': typeof incentivesListInput;
	'incentives.get': typeof incentivesGetInput;
	'incentives.create': typeof incentivesCreateInput;
	'incentives.update': typeof incentivesUpdateInput;
	'incentives.delete': typeof incentivesDeleteInput;
	'recurringIncentives.list': typeof recurringIncentivesListInput;
	'recurringIncentives.create': typeof recurringIncentivesCreateInput;
	'recurringIncentives.delete': typeof recurringIncentivesDeleteInput;
	'payItems.list': typeof payItemsListInput;
	'payItems.createMany': typeof payItemsCreateManyInput;
	'payItems.update': typeof payItemsUpdateInput;
	'payItems.delete': typeof payItemsDeleteInput;
	'payrollRuns.list': typeof payrollRunsListInput;
	'payrollRuns.get': typeof payrollRunsGetInput;
	'payrollRuns.listEmployeeDetails': typeof payrollRunsListEmployeeDetailsInput;
	'payrollRuns.listCalendars': typeof payrollRunsListCalendarsInput;
	'payslips.list': typeof payslipsListInput;
	'payslips.download': typeof payslipsDownloadInput;
	'billing.list': typeof billingListInput;
	'billing.get': typeof billingGetInput;
	'billing.getBreakdown': typeof billingGetBreakdownInput;
	'billing.download': typeof billingDownloadInput;
	'contractorInvoices.list': typeof contractorInvoicesListInput;
	'contractorInvoices.get': typeof contractorInvoicesGetInput;
	'invoiceSchedules.list': typeof invoiceSchedulesListInput;
	'invoiceSchedules.get': typeof invoiceSchedulesGetInput;
	'invoiceSchedules.create': typeof invoiceSchedulesCreateInput;
	'invoiceSchedules.update': typeof invoiceSchedulesUpdateInput;
	'contractors.listRates': typeof contractorsListRatesInput;
	'contractors.listCurrencies': typeof contractorsListCurrenciesInput;
	'contractors.deactivate': typeof contractorsDeactivateInput;
	'contractors.activate': typeof contractorsActivateInput;
	'contractorTerminations.list': typeof contractorTerminationsListInput;
	'contractorTerminations.create': typeof contractorTerminationsCreateInput;
	'projects.list': typeof projectsListInput;
	'projects.get': typeof projectsGetInput;
	'projects.create': typeof projectsCreateInput;
	'projects.update': typeof projectsUpdateInput;
	'offboardings.list': typeof offboardingsListInput;
	'offboardings.get': typeof offboardingsGetInput;
	'offboardings.create': typeof offboardingsCreateInput;
	'resignations.get': typeof resignationsGetInput;
	'resignations.answer': typeof resignationsAnswerInput;
	'resignations.answerBeforeStart': typeof resignationsAnswerBeforeStartInput;
	'contractAmendments.list': typeof contractAmendmentsListInput;
	'contractAmendments.get': typeof contractAmendmentsGetInput;
	'contractAmendments.getForm': typeof contractAmendmentsGetFormInput;
	'contractAmendments.check': typeof contractAmendmentsCheckInput;
	'contractAmendments.create': typeof contractAmendmentsCreateInput;
	'probation.extend': typeof probationExtendInput;
	'probation.complete': typeof probationCompleteInput;
	'workAuthorizations.list': typeof workAuthorizationsListInput;
	'workAuthorizations.get': typeof workAuthorizationsGetInput;
	'travelLetters.list': typeof travelLettersListInput;
	'travelLetters.get': typeof travelLettersGetInput;
	'workAuthorizations.approve': typeof workAuthorizationsApproveInput;
	'travelLetters.approve': typeof travelLettersApproveInput;
	'workAuthorizations.decline': typeof workAuthorizationsDeclineInput;
	'travelLetters.decline': typeof travelLettersDeclineInput;
	'benefits.list': typeof benefitsListInput;
	'benefits.listByCountry': typeof benefitsListByCountryInput;
	'benefits.listRenewals': typeof benefitsListRenewalsInput;
	'costCalculator.listCountries': typeof costCalculatorListCountriesInput;
	'costCalculator.estimate': typeof costCalculatorEstimateInput;
	'currencies.convert': typeof currenciesConvertInput;
	'webhookEndpoints.list': typeof webhookEndpointsListInput;
	'webhookEndpoints.create': typeof webhookEndpointsCreateInput;
	'webhookEndpoints.delete': typeof webhookEndpointsDeleteInput;
} = {
	'account.get': accountGetInput,
	'companies.list': companiesListInput,
	'companies.get': companiesGetInput,
	'companies.listLegalEntities': companiesListLegalEntitiesInput,
	'companies.listActions': companiesListActionsInput,
	'companies.getComplianceProfile': companiesGetComplianceProfileInput,
	'companies.listPayCodes': companiesListPayCodesInput,
	'departments.list': departmentsListInput,
	'departments.create': departmentsCreateInput,
	'managers.list': managersListInput,
	'managers.get': managersGetInput,
	'managers.invite': managersInviteInput,
	'managers.delete': managersDeleteInput,
	'employments.list': employmentsListInput,
	'employments.get': employmentsGetInput,
	'employments.reveal': employmentsRevealInput,
	'employments.create': employmentsCreateInput,
	'employments.update': employmentsUpdateInput,
	'employments.invite': employmentsInviteInput,
	'employments.cancelOnboarding': employmentsCancelOnboardingInput,
	'employments.listOnboardingSteps': employmentsListOnboardingStepsInput,
	'employments.getJob': employmentsGetJobInput,
	'employments.listContractDocuments': employmentsListContractDocumentsInput,
	'employments.listFiles': employmentsListFilesInput,
	'employments.listContracts': employmentsListContractsInput,
	'employments.listCustomFields': employmentsListCustomFieldsInput,
	'files.download': filesDownloadInput,
	'customFields.list': customFieldsListInput,
	'customFields.setValue': customFieldsSetValueInput,
	'countries.list': countriesListInput,
	'countries.getForm': countriesGetFormInput,
	'countries.listHolidays': countriesListHolidaysInput,
	'helpArticles.get': helpArticlesGetInput,
	'timeOff.list': timeOffListInput,
	'timeOff.get': timeOffGetInput,
	'timeOff.listTypes': timeOffListTypesInput,
	'timeOff.getPolicies': timeOffGetPoliciesInput,
	'timeOff.getBalances': timeOffGetBalancesInput,
	'timeOff.create': timeOffCreateInput,
	'timeOff.update': timeOffUpdateInput,
	'timeOff.approve': timeOffApproveInput,
	'timeOff.decline': timeOffDeclineInput,
	'timeOff.cancel': timeOffCancelInput,
	'timeOff.approveCancellation': timeOffApproveCancellationInput,
	'timeOff.declineCancellation': timeOffDeclineCancellationInput,
	'timesheets.list': timesheetsListInput,
	'timesheets.get': timesheetsGetInput,
	'timesheets.approve': timesheetsApproveInput,
	'timesheets.sendBack': timesheetsSendBackInput,
	'expenses.list': expensesListInput,
	'expenses.get': expensesGetInput,
	'expenses.listCategories': expensesListCategoriesInput,
	'expenses.downloadReceipt': expensesDownloadReceiptInput,
	'expenses.create': expensesCreateInput,
	'expenses.approve': expensesApproveInput,
	'expenses.decline': expensesDeclineInput,
	'incentives.list': incentivesListInput,
	'incentives.get': incentivesGetInput,
	'incentives.create': incentivesCreateInput,
	'incentives.update': incentivesUpdateInput,
	'incentives.delete': incentivesDeleteInput,
	'recurringIncentives.list': recurringIncentivesListInput,
	'recurringIncentives.create': recurringIncentivesCreateInput,
	'recurringIncentives.delete': recurringIncentivesDeleteInput,
	'payItems.list': payItemsListInput,
	'payItems.createMany': payItemsCreateManyInput,
	'payItems.update': payItemsUpdateInput,
	'payItems.delete': payItemsDeleteInput,
	'payrollRuns.list': payrollRunsListInput,
	'payrollRuns.get': payrollRunsGetInput,
	'payrollRuns.listEmployeeDetails': payrollRunsListEmployeeDetailsInput,
	'payrollRuns.listCalendars': payrollRunsListCalendarsInput,
	'payslips.list': payslipsListInput,
	'payslips.download': payslipsDownloadInput,
	'billing.list': billingListInput,
	'billing.get': billingGetInput,
	'billing.getBreakdown': billingGetBreakdownInput,
	'billing.download': billingDownloadInput,
	'contractorInvoices.list': contractorInvoicesListInput,
	'contractorInvoices.get': contractorInvoicesGetInput,
	'invoiceSchedules.list': invoiceSchedulesListInput,
	'invoiceSchedules.get': invoiceSchedulesGetInput,
	'invoiceSchedules.create': invoiceSchedulesCreateInput,
	'invoiceSchedules.update': invoiceSchedulesUpdateInput,
	'contractors.listRates': contractorsListRatesInput,
	'contractors.listCurrencies': contractorsListCurrenciesInput,
	'contractors.deactivate': contractorsDeactivateInput,
	'contractors.activate': contractorsActivateInput,
	'contractorTerminations.list': contractorTerminationsListInput,
	'contractorTerminations.create': contractorTerminationsCreateInput,
	'projects.list': projectsListInput,
	'projects.get': projectsGetInput,
	'projects.create': projectsCreateInput,
	'projects.update': projectsUpdateInput,
	'offboardings.list': offboardingsListInput,
	'offboardings.get': offboardingsGetInput,
	'offboardings.create': offboardingsCreateInput,
	'resignations.get': resignationsGetInput,
	'resignations.answer': resignationsAnswerInput,
	'resignations.answerBeforeStart': resignationsAnswerBeforeStartInput,
	'contractAmendments.list': contractAmendmentsListInput,
	'contractAmendments.get': contractAmendmentsGetInput,
	'contractAmendments.getForm': contractAmendmentsGetFormInput,
	'contractAmendments.check': contractAmendmentsCheckInput,
	'contractAmendments.create': contractAmendmentsCreateInput,
	'probation.extend': probationExtendInput,
	'probation.complete': probationCompleteInput,
	'workAuthorizations.list': workAuthorizationsListInput,
	'workAuthorizations.get': workAuthorizationsGetInput,
	'travelLetters.list': travelLettersListInput,
	'travelLetters.get': travelLettersGetInput,
	'workAuthorizations.approve': workAuthorizationsApproveInput,
	'travelLetters.approve': travelLettersApproveInput,
	'workAuthorizations.decline': workAuthorizationsDeclineInput,
	'travelLetters.decline': travelLettersDeclineInput,
	'benefits.list': benefitsListInput,
	'benefits.listByCountry': benefitsListByCountryInput,
	'benefits.listRenewals': benefitsListRenewalsInput,
	'costCalculator.listCountries': costCalculatorListCountriesInput,
	'costCalculator.estimate': costCalculatorEstimateInput,
	'currencies.convert': currenciesConvertInput,
	'webhookEndpoints.list': webhookEndpointsListInput,
	'webhookEndpoints.create': webhookEndpointsCreateInput,
	'webhookEndpoints.delete': webhookEndpointsDeleteInput,
};
const accountGetOutput = z.union([
	z.looseObject({
		data: z
			.looseObject({
				client_id: reference.nullish(),
				integration: z
					.looseObject({
						contact_email: z.string().nullish(),
						display_name: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				client_id: reference.nullish(),
				company: z
					.looseObject({ id: reference.nullish(), name: z.string().nullish() })
					.nullish(),
				integration: z
					.looseObject({
						contact_email: z.string().nullish(),
						display_name: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				user: z
					.looseObject({
						email: z.string().nullish(),
						id: reference.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		data: z
			.looseObject({
				company: z
					.looseObject({ id: reference.nullish(), name: z.string().nullish() })
					.nullish(),
				user: z
					.looseObject({
						email: z.string().nullish(),
						id: reference.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
]);
const companiesListOutput = z.looseObject({
	companies: z
		.array(
			z.looseObject({
				address_details: z.json().nullish(),
				bank_account_details: z.record(z.string(), z.json()).nullish(),
				company_owner_email: z.string().nullish(),
				company_owner_name: z.string().nullish(),
				company_owner_user_id: reference.nullish(),
				country_code: z.string().nullish(),
				created_at: z.string().nullish(),
				default_legal_entity_credit_risk_status: z.string().nullish(),
				desired_currency: z.string().nullish(),
				external_id: reference.nullish(),
				id: reference.nullish(),
				name: z.string().nullish(),
				phone_number: z.string().nullish(),
				registration_number: z.string().nullish(),
				status: z.string().nullish(),
				tax_number: z.string().nullish(),
				terms_of_service_accepted_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const companiesGetOutput = z.looseObject({
	data: z
		.looseObject({
			company: z
				.looseObject({
					address_details: z.json().nullish(),
					bank_account_details: z.record(z.string(), z.json()).nullish(),
					company_owner_email: z.string().nullish(),
					company_owner_name: z.string().nullish(),
					company_owner_user_id: reference.nullish(),
					country_code: z.string().nullish(),
					created_at: z.string().nullish(),
					default_legal_entity_credit_risk_status: z.string().nullish(),
					desired_currency: z.string().nullish(),
					external_id: reference.nullish(),
					id: reference.nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					registration_number: z.string().nullish(),
					status: z.string().nullish(),
					tax_number: z.string().nullish(),
					terms_of_service_accepted_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const companiesListLegalEntitiesOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			legal_entities: z
				.array(
					z.looseObject({
						country_code: z.string().nullish(),
						global_payroll_enabled: z.boolean().nullish(),
						id: reference.nullish(),
						is_default: z.boolean().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const companiesListActionsOutput = z.looseObject({
	data: z
		.looseObject({
			actions: z
				.array(
					z.looseObject({
						legal_entity_id: reference.nullish(),
						required: z.boolean().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const companiesGetComplianceProfileOutput = z.looseObject({
	data: z
		.looseObject({
			compliance_profile: z
				.looseObject({
					credit_risk_status: z.string().nullish(),
					kyb_status: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const companiesListPayCodesOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			pay_codes: z
				.array(
					z.looseObject({
						category: z.string().nullish(),
						code: z.string().nullish(),
						custom_configuration: z
							.looseObject({
								key: z.string().nullish(),
								label: z.string().nullish(),
								required: z.boolean().nullish(),
								schema: z.record(z.string(), z.json()).nullish(),
							})
							.nullish(),
						description: z.string().nullish(),
						external_import_code: z.string().nullish(),
						incentive_types: z.array(z.string()).nullish(),
						name: z.string().nullish(),
						slug: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const departmentsListOutput = z.looseObject({
	current_page: numeric.nullish(),
	data: z
		.looseObject({
			company_departments: z
				.array(
					z.looseObject({
						company_id: reference.nullish(),
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	total_count: numeric.nullish(),
	total_pages: numeric.nullish(),
});
const departmentsCreateOutput = z.looseObject({
	company_department: z
		.looseObject({
			company_id: reference.nullish(),
			id: reference.nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
});
const managersListOutput = z.looseObject({
	data: z
		.looseObject({
			company_managers: z
				.array(
					z.looseObject({
						billing_contacts: z
							.array(
								z.looseObject({
									is_pending_primary_billing_contact: z.boolean().nullish(),
									is_primary_billing_contact: z.boolean().nullish(),
									legal_entity_slug: z.string().nullish(),
								}),
							)
							.nullish(),
						company_id: reference.nullish(),
						role: z.string().nullish(),
						user_email: z.string().nullish(),
						user_id: reference.nullish(),
						user_name: z.string().nullish(),
					}),
				)
				.nullish(),
			current_page: numeric.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const managersGetOutput = z.looseObject({
	data: z
		.looseObject({
			company_manager: z
				.looseObject({
					billing_contacts: z
						.array(
							z.looseObject({
								is_pending_primary_billing_contact: z.boolean().nullish(),
								is_primary_billing_contact: z.boolean().nullish(),
								legal_entity_slug: z.string().nullish(),
							}),
						)
						.nullish(),
					company_id: reference.nullish(),
					role: z.string().nullish(),
					user_email: z.string().nullish(),
					user_id: reference.nullish(),
					user_name: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const managersInviteOutput = z.looseObject({
	company_manager: z
		.looseObject({
			billing_contacts: z
				.array(
					z.looseObject({
						is_pending_primary_billing_contact: z.boolean().nullish(),
						is_primary_billing_contact: z.boolean().nullish(),
						legal_entity_slug: z.string().nullish(),
					}),
				)
				.nullish(),
			company_id: reference.nullish(),
			role: z.string().nullish(),
			user_email: z.string().nullish(),
			user_id: reference.nullish(),
			user_name: z.string().nullish(),
		})
		.nullish(),
});
const managersDeleteOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const employmentsListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			employments: z
				.array(
					z.looseObject({
						country: z.json().nullish(),
						department: z.string().nullish(),
						department_id: reference.nullish(),
						employment_lifecycle_stage: z.string().nullish(),
						employment_model: z.string().nullish(),
						external_id: reference.nullish(),
						full_name: z.string().nullish(),
						id: reference.nullish(),
						job_title: z.string().nullish(),
						login_email: z.string().nullish(),
						partner_external_id: reference.nullish(),
						personal_email: z.string().nullish(),
						short_id: reference.nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
						work_address_details: z.json().nullish(),
						work_email: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const employmentsGetOutput = z.looseObject({
	data: z
		.looseObject({
			employment: z
				.looseObject({
					personal_details: z.record(z.string(), z.json()).nullish(),
					short_id: reference.nullish(),
					department: z.string().nullish(),
					sow_rolled_over: z.boolean().nullish(),
					manager_email: z.string().nullish(),
					provisional_start_date: z.string().nullish(),
					address_details: z.json().nullish(),
					pricing_plan_details: z
						.looseObject({ frequency: z.string().nullish() })
						.nullish(),
					full_name: z.string().nullish(),
					partner_external_id: reference.nullish(),
					type: z.string().nullish(),
					contractor_settings: z
						.looseObject({
							charges_vat: z.boolean().nullish(),
							requires_work_confirmation: z.boolean().nullish(),
						})
						.nullish(),
					employment_lifecycle_stage: z.string().nullish(),
					eor_hiring_model: z.string().nullish(),
					administrative_details: z.record(z.string(), z.json()).nullish(),
					contractor_type: z.string().nullish(),
					contractor_rate: z
						.looseObject({
							amount: z
								.looseObject({
									amount: numeric.nullish(),
									currency: z
										.looseObject({ code: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							pay_frequency: z.string().nullish(),
							slug: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					company_id: reference.nullish(),
					expiration_date: z.string().nullish(),
					work_address_details: z.json().nullish(),
					bill_to_legal_entity_id: reference.nullish(),
					work_email: z.string().nullish(),
					status: z.string().nullish(),
					updated_at: z.string().nullish(),
					has_active_withdrawal_method: z.boolean().nullish(),
					basic_information: z
						.looseObject({
							nationality: z.string().nullish(),
							second_nationality: z.string().nullish(),
						})
						.nullish(),
					job_title: z.string().nullish(),
					id: reference.nullish(),
					probation_period_end_date: z.string().nullish(),
					department_id: reference.nullish(),
					manager: z.string().nullish(),
					requires_engagement_agreement_details: z.boolean().nullish(),
					login_email: z.string().nullish(),
					external_id: reference.nullish(),
					employment_model: z.string().nullish(),
					personal_email: z.string().nullish(),
					country: z.json().nullish(),
					user_status: z.string().nullish(),
					seniority_date: z.string().nullish(),
					bank_account_details: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					files: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								inserted_at: z.string().nullish(),
								name: z.string().nullish(),
								sub_type: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					is_offboarding_service_charge_waived: z.boolean().nullish(),
					active_contract_id: reference.nullish(),
					engaged_by_legal_entity_id: reference.nullish(),
					billing_address_details: z.record(z.string(), z.json()).nullish(),
					onboarding_tasks: z
						.looseObject({
							address_details: z.json().nullish(),
							administrative_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							bank_account_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							billing_address_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							contract_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							emergency_contact_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							employment_document_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							personal_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							pricing_plan_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					contract_details: z.record(z.string(), z.json()).nullish(),
					emergency_contact_details: z.record(z.string(), z.json()).nullish(),
					eligible_for_onboarding_cancellation: z.boolean().nullish(),
					manager_employment_id: reference.nullish(),
					created_at: z.string().nullish(),
					emails_blocked_by_integration: z.boolean().nullish(),
					termination_date: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const employmentsRevealOutput = z.looseObject({
	data: z
		.looseObject({
			employment: z
				.looseObject({
					personal_details: z.record(z.string(), z.json()).nullish(),
					short_id: reference.nullish(),
					department: z.string().nullish(),
					sow_rolled_over: z.boolean().nullish(),
					manager_email: z.string().nullish(),
					provisional_start_date: z.string().nullish(),
					address_details: z.json().nullish(),
					pricing_plan_details: z
						.looseObject({ frequency: z.string().nullish() })
						.nullish(),
					full_name: z.string().nullish(),
					partner_external_id: reference.nullish(),
					type: z.string().nullish(),
					contractor_settings: z
						.looseObject({
							charges_vat: z.boolean().nullish(),
							requires_work_confirmation: z.boolean().nullish(),
						})
						.nullish(),
					employment_lifecycle_stage: z.string().nullish(),
					eor_hiring_model: z.string().nullish(),
					administrative_details: z.record(z.string(), z.json()).nullish(),
					contractor_type: z.string().nullish(),
					contractor_rate: z
						.looseObject({
							amount: z
								.looseObject({
									amount: numeric.nullish(),
									currency: z
										.looseObject({ code: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							pay_frequency: z.string().nullish(),
							slug: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					company_id: reference.nullish(),
					expiration_date: z.string().nullish(),
					work_address_details: z.json().nullish(),
					bill_to_legal_entity_id: reference.nullish(),
					work_email: z.string().nullish(),
					status: z.string().nullish(),
					updated_at: z.string().nullish(),
					has_active_withdrawal_method: z.boolean().nullish(),
					basic_information: z
						.looseObject({
							nationality: z.string().nullish(),
							second_nationality: z.string().nullish(),
						})
						.nullish(),
					job_title: z.string().nullish(),
					id: reference.nullish(),
					probation_period_end_date: z.string().nullish(),
					department_id: reference.nullish(),
					manager: z.string().nullish(),
					requires_engagement_agreement_details: z.boolean().nullish(),
					login_email: z.string().nullish(),
					external_id: reference.nullish(),
					employment_model: z.string().nullish(),
					personal_email: z.string().nullish(),
					country: z.json().nullish(),
					user_status: z.string().nullish(),
					seniority_date: z.string().nullish(),
					bank_account_details: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					files: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								inserted_at: z.string().nullish(),
								name: z.string().nullish(),
								sub_type: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					is_offboarding_service_charge_waived: z.boolean().nullish(),
					active_contract_id: reference.nullish(),
					engaged_by_legal_entity_id: reference.nullish(),
					billing_address_details: z.record(z.string(), z.json()).nullish(),
					onboarding_tasks: z
						.looseObject({
							address_details: z.json().nullish(),
							administrative_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							bank_account_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							billing_address_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							contract_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							emergency_contact_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							employment_document_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							personal_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							pricing_plan_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					contract_details: z.record(z.string(), z.json()).nullish(),
					emergency_contact_details: z.record(z.string(), z.json()).nullish(),
					eligible_for_onboarding_cancellation: z.boolean().nullish(),
					manager_employment_id: reference.nullish(),
					created_at: z.string().nullish(),
					emails_blocked_by_integration: z.boolean().nullish(),
					termination_date: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const employmentsCreateOutput = z.looseObject({
	data: z
		.looseObject({
			employment: z
				.looseObject({
					basic_information: z
						.looseObject({
							nationality: z.string().nullish(),
							second_nationality: z.string().nullish(),
						})
						.nullish(),
					company_id: reference.nullish(),
					country_code: z.string().nullish(),
					created_at: z.string().nullish(),
					employment_lifecycle_stage: z.string().nullish(),
					eor_hiring_model: z.string().nullish(),
					full_name: z.string().nullish(),
					id: reference.nullish(),
					job_title: z.string().nullish(),
					login_email: z.string().nullish(),
					partner_external_id: reference.nullish(),
					personal_email: z.string().nullish(),
					provisional_start_date: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const employmentsUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			employment: z
				.looseObject({
					personal_details: z.record(z.string(), z.json()).nullish(),
					short_id: reference.nullish(),
					department: z.string().nullish(),
					sow_rolled_over: z.boolean().nullish(),
					manager_email: z.string().nullish(),
					provisional_start_date: z.string().nullish(),
					address_details: z.json().nullish(),
					pricing_plan_details: z
						.looseObject({ frequency: z.string().nullish() })
						.nullish(),
					full_name: z.string().nullish(),
					partner_external_id: reference.nullish(),
					type: z.string().nullish(),
					contractor_settings: z
						.looseObject({
							charges_vat: z.boolean().nullish(),
							requires_work_confirmation: z.boolean().nullish(),
						})
						.nullish(),
					employment_lifecycle_stage: z.string().nullish(),
					eor_hiring_model: z.string().nullish(),
					administrative_details: z.record(z.string(), z.json()).nullish(),
					contractor_type: z.string().nullish(),
					contractor_rate: z
						.looseObject({
							amount: z
								.looseObject({
									amount: numeric.nullish(),
									currency: z
										.looseObject({ code: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
							pay_frequency: z.string().nullish(),
							slug: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					company_id: reference.nullish(),
					expiration_date: z.string().nullish(),
					work_address_details: z.json().nullish(),
					bill_to_legal_entity_id: reference.nullish(),
					work_email: z.string().nullish(),
					status: z.string().nullish(),
					updated_at: z.string().nullish(),
					has_active_withdrawal_method: z.boolean().nullish(),
					basic_information: z
						.looseObject({
							nationality: z.string().nullish(),
							second_nationality: z.string().nullish(),
						})
						.nullish(),
					job_title: z.string().nullish(),
					id: reference.nullish(),
					probation_period_end_date: z.string().nullish(),
					department_id: reference.nullish(),
					manager: z.string().nullish(),
					requires_engagement_agreement_details: z.boolean().nullish(),
					login_email: z.string().nullish(),
					external_id: reference.nullish(),
					employment_model: z.string().nullish(),
					personal_email: z.string().nullish(),
					country: z.json().nullish(),
					user_status: z.string().nullish(),
					seniority_date: z.string().nullish(),
					bank_account_details: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					files: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								inserted_at: z.string().nullish(),
								name: z.string().nullish(),
								sub_type: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					is_offboarding_service_charge_waived: z.boolean().nullish(),
					active_contract_id: reference.nullish(),
					engaged_by_legal_entity_id: reference.nullish(),
					billing_address_details: z.record(z.string(), z.json()).nullish(),
					onboarding_tasks: z
						.looseObject({
							address_details: z.json().nullish(),
							administrative_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							bank_account_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							billing_address_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							contract_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							emergency_contact_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							employment_document_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							personal_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
							pricing_plan_details: z
								.looseObject({
									description: z.string().nullish(),
									status: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					contract_details: z.record(z.string(), z.json()).nullish(),
					emergency_contact_details: z.record(z.string(), z.json()).nullish(),
					eligible_for_onboarding_cancellation: z.boolean().nullish(),
					manager_employment_id: reference.nullish(),
					created_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const employmentsInviteOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const employmentsCancelOnboardingOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const employmentsListOnboardingStepsOutput = z.looseObject({
	data: z
		.looseObject({
			steps: z
				.array(
					z.looseObject({
						completed_at: z.string().nullish(),
						description: z.string().nullish(),
						id: reference.nullish(),
						label: z.string().nullish(),
						started_at: z.string().nullish(),
						status: z.string().nullish(),
						sub_steps: z
							.array(
								z.looseObject({
									completed_at: z.string().nullish(),
									id: reference.nullish(),
									label: z.string().nullish(),
									optional: z.boolean().nullish(),
									started_at: z.string().nullish(),
									status: z.string().nullish(),
									tag: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const employmentsGetJobOutput = z.looseObject({
	data: z
		.looseObject({
			career_track: z
				.looseObject({ id: reference.nullish(), label: z.string().nullish() })
				.nullish(),
			code: z.string().nullish(),
			custom_field_values: z
				.array(
					z.looseObject({
						definition: z
							.looseObject({
								id: reference.nullish(),
								title: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						value: z.union([z.string(), numeric, z.boolean()]).nullish(),
					}),
				)
				.nullish(),
			description: z.string().nullish(),
			id: reference.nullish(),
			identifier: z.string().nullish(),
			job_family: z
				.looseObject({ id: reference.nullish(), label: z.string().nullish() })
				.nullish(),
			job_level: z
				.looseObject({ id: reference.nullish(), label: z.string().nullish() })
				.nullish(),
			job_sub_family: z
				.looseObject({ id: reference.nullish(), label: z.string().nullish() })
				.nullish(),
			label: z.string().nullish(),
		})
		.nullish(),
});
const employmentsListContractDocumentsOutput = z.looseObject({
	data: z
		.looseObject({
			contract_documents: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						inserted_at: z.string().nullish(),
						name: z.string().nullish(),
						signatories: z
							.array(
								z.looseObject({
									email: z.string().nullish(),
									name: z.string().nullish(),
									signature_method: z.string().nullish(),
									signature_type: z.string().nullish(),
									signed_at: z.string().nullish(),
									status: z.string().nullish(),
									type: z.string().nullish(),
									user_id: reference.nullish(),
								}),
							)
							.nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			current_page: numeric.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const employmentsListFilesOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			files: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						inserted_at: z.string().nullish(),
						name: z.string().nullish(),
						sub_type: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const employmentsListContractsOutput = z.looseObject({
	data: z
		.looseObject({
			employment_contracts: z
				.array(
					z.looseObject({
						activated_at: z.string().nullish(),
						amendment_contract_id: reference.nullish(),
						compensation: z
							.looseObject({
								amount: numeric.nullish(),
								currency_code: z.string().nullish(),
								wage_type: z.string().nullish(),
							})
							.nullish(),
						contract_details: z.record(z.string(), z.json()).nullish(),
						contract_id: reference.nullish(),
						country: z.json().nullish(),
						effective_at: z.string().nullish(),
						job_title: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const employmentsListCustomFieldsOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			custom_field_values: z
				.array(
					z.looseObject({
						custom_field_id: reference.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						value: z
							.union([
								z.string(),
								numeric,
								z.boolean(),
								z.looseObject({
									selected_option: z.string().nullish(),
									selected_option_label: z.string().nullish(),
								}),
							])
							.nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const filesDownloadOutput = z.looseObject({
	data: z
		.looseObject({
			file: z
				.looseObject({
					content: z.string().nullish(),
					id: reference.nullish(),
					inserted_at: z.string().nullish(),
					name: z.string().nullish(),
					sub_type: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const customFieldsListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						data_entry_access: z.string().nullish(),
						id: reference.nullish(),
						metadata: z.record(z.string(), z.json()).nullish(),
						name: z.string().nullish(),
						required: z.boolean().nullish(),
						type: z.string().nullish(),
						visibility_scope: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const customFieldsSetValueOutput = z.looseObject({
	data: z
		.looseObject({
			custom_field_value: z
				.looseObject({
					custom_field_id: reference.nullish(),
					value: z
						.union([
							z.string(),
							numeric,
							z.boolean(),
							z.looseObject({
								selected_option: z.string().nullish(),
								selected_option_label: z.string().nullish(),
							}),
						])
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const countriesListOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				alpha_2_code: z.string().nullish(),
				code: z.string().nullish(),
				contractor_products_available: z.array(z.string()).nullish(),
				country_subdivisions: z.json().nullish(),
				employment_agreement_preview_available: z.boolean().nullish(),
				eor_onboarding: z.boolean().nullish(),
				global_payroll_supported: z.boolean().nullish(),
				locked_benefits: z.string().nullish(),
				name: z.string().nullish(),
				region: z.string().nullish(),
				subregion: z.string().nullish(),
				supported_json_schemas: z.json().nullish(),
			}),
		)
		.nullish(),
});
const countriesGetFormOutput = z.looseObject({
	data: z.record(z.string(), z.json()).nullish(),
});
const countriesListHolidaysOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				day: z.string().nullish(),
				name: z.string().nullish(),
				note: z.string().nullish(),
				observed_day: z.string().nullish(),
			}),
		)
		.nullish(),
});
const helpArticlesGetOutput = z.looseObject({
	data: z
		.looseObject({
			help_center_article: z
				.looseObject({
					body: z.string().nullish(),
					html_url: z.string().nullish(),
					title: z.string().nullish(),
					zendesk_id: reference.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const timeOffListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			timeoffs: z
				.array(
					z.looseObject({
						approved_at: z.string().nullish(),
						approver_id: reference.nullish(),
						automatic: z.boolean().nullish(),
						cancel_reason: z.string().nullish(),
						cancelled_at: z.string().nullish(),
						created_by_id: reference.nullish(),
						decline_reason: z.string().nullish(),
						document: z
							.looseObject({
								id: reference.nullish(),
								inserted_at: z.string().nullish(),
								name: z.string().nullish(),
								sub_type: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						edit_reason: z.string().nullish(),
						employment_id: reference.nullish(),
						end_date: z.string().nullish(),
						id: reference.nullish(),
						inserted_at: z.string().nullish(),
						leave_policy: z
							.looseObject({
								leave_policy_variant_slug: z.string().nullish(),
								leave_type: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						leave_policy_variant_id: reference.nullish(),
						notes: z.string().nullish(),
						start_date: z.string().nullish(),
						status: z.string().nullish(),
						timeoff_days: z
							.array(
								z.looseObject({
									day: z.string().nullish(),
									hours: numeric.nullish(),
									minutes: numeric.nullish(),
								}),
							)
							.nullish(),
						timeoff_type: z.string().nullish(),
						timezone: z.string().nullish(),
						total_minutes: numeric.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const timeOffGetOutput = z.looseObject({
	data: z
		.looseObject({
			timeoff: z
				.looseObject({
					approved_at: z.string().nullish(),
					approver_id: reference.nullish(),
					automatic: z.boolean().nullish(),
					cancel_reason: z.string().nullish(),
					cancelled_at: z.string().nullish(),
					created_by_id: reference.nullish(),
					decline_reason: z.string().nullish(),
					document: z
						.looseObject({
							id: reference.nullish(),
							inserted_at: z.string().nullish(),
							name: z.string().nullish(),
							sub_type: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					edit_reason: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					inserted_at: z.string().nullish(),
					leave_policy: z
						.looseObject({
							leave_policy_variant_slug: z.string().nullish(),
							leave_type: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					leave_policy_variant_id: reference.nullish(),
					notes: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					timeoff_days: z
						.array(
							z.looseObject({
								day: z.string().nullish(),
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						)
						.nullish(),
					timeoff_type: z.string().nullish(),
					timezone: z.string().nullish(),
					total_minutes: numeric.nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const timeOffListTypesOutput = z.looseObject({
	data: z
		.looseObject({
			timeoff_types: z
				.array(
					z.looseObject({
						description: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const timeOffGetPoliciesOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			custom: z.boolean().nullish(),
			leave_policy_variant_id: reference.nullish(),
			name: z.string().nullish(),
			uses_accrual_as_balance: z.boolean().nullish(),
		}),
	),
});
const timeOffGetBalancesOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			annual_balance: z
				.union([
					z.looseObject({ type: z.string().nullish() }),
					z.looseObject({
						breakdown: z
							.union([
								z.looseObject({ days: numeric.nullish() }),
								z.looseObject({
									hours: numeric.nullish(),
									minutes: numeric.nullish(),
								}),
							])
							.nullish(),
						days: numeric.nullish(),
						hours: numeric.nullish(),
						type: z.string().nullish(),
						unit: z.string().nullish(),
						value: numeric.nullish(),
					}),
				])
				.nullish(),
			annual_entitlement: z
				.union([
					z.looseObject({ type: z.string().nullish() }),
					z.looseObject({
						breakdown: z
							.union([
								z.looseObject({ days: numeric.nullish() }),
								z.looseObject({
									hours: numeric.nullish(),
									minutes: numeric.nullish(),
								}),
							])
							.nullish(),
						days: numeric.nullish(),
						hours: numeric.nullish(),
						type: z.string().nullish(),
						unit: z.string().nullish(),
						value: numeric.nullish(),
					}),
				])
				.nullish(),
			balance: z
				.union([
					z.looseObject({ type: z.string().nullish() }),
					z.looseObject({
						breakdown: z
							.union([
								z.looseObject({ days: numeric.nullish() }),
								z.looseObject({
									hours: numeric.nullish(),
									minutes: numeric.nullish(),
								}),
							])
							.nullish(),
						days: numeric.nullish(),
						hours: numeric.nullish(),
						type: z.string().nullish(),
						unit: z.string().nullish(),
						value: numeric.nullish(),
					}),
				])
				.nullish(),
			booked: z
				.looseObject({
					breakdown: z
						.union([
							z.looseObject({ days: numeric.nullish() }),
							z.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						])
						.nullish(),
					days: numeric.nullish(),
					hours: numeric.nullish(),
					type: z.string().nullish(),
					unit: z.string().nullish(),
					value: numeric.nullish(),
				})
				.nullish(),
			current_entitlement: z
				.union([
					z.looseObject({ type: z.string().nullish() }),
					z.looseObject({
						breakdown: z
							.union([
								z.looseObject({ days: numeric.nullish() }),
								z.looseObject({
									hours: numeric.nullish(),
									minutes: numeric.nullish(),
								}),
							])
							.nullish(),
						days: numeric.nullish(),
						hours: numeric.nullish(),
						type: z.string().nullish(),
						unit: z.string().nullish(),
						value: numeric.nullish(),
					}),
				])
				.nullish(),
			leave_policy: z
				.looseObject({
					description: z.string().nullish(),
					leave_policy_variant_id: reference.nullish(),
					leave_type: z.string().nullish(),
					name: z.string().nullish(),
					unit: z.string().nullish(),
				})
				.nullish(),
			pending_approval: z
				.looseObject({
					breakdown: z
						.union([
							z.looseObject({ days: numeric.nullish() }),
							z.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						])
						.nullish(),
					days: numeric.nullish(),
					hours: numeric.nullish(),
					type: z.string().nullish(),
					unit: z.string().nullish(),
					value: numeric.nullish(),
				})
				.nullish(),
			taken: z
				.looseObject({
					breakdown: z
						.union([
							z.looseObject({ days: numeric.nullish() }),
							z.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						])
						.nullish(),
					days: numeric.nullish(),
					hours: numeric.nullish(),
					type: z.string().nullish(),
					unit: z.string().nullish(),
					value: numeric.nullish(),
				})
				.nullish(),
			upcoming_approved: z
				.looseObject({
					breakdown: z
						.union([
							z.looseObject({ days: numeric.nullish() }),
							z.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						])
						.nullish(),
					days: numeric.nullish(),
					hours: numeric.nullish(),
					type: z.string().nullish(),
					unit: z.string().nullish(),
					value: numeric.nullish(),
				})
				.nullish(),
			upcoming_requested: z
				.looseObject({
					breakdown: z
						.union([
							z.looseObject({ days: numeric.nullish() }),
							z.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						])
						.nullish(),
					days: numeric.nullish(),
					hours: numeric.nullish(),
					type: z.string().nullish(),
					unit: z.string().nullish(),
					value: numeric.nullish(),
				})
				.nullish(),
			used: z
				.looseObject({
					breakdown: z
						.union([
							z.looseObject({ days: numeric.nullish() }),
							z.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						])
						.nullish(),
					days: numeric.nullish(),
					hours: numeric.nullish(),
					type: z.string().nullish(),
					unit: z.string().nullish(),
					value: numeric.nullish(),
				})
				.nullish(),
			working_hours_per_day: numeric.nullish(),
		}),
	),
});
const timeOffCreateOutput = z.looseObject({
	data: z
		.looseObject({
			timeoff: z
				.looseObject({
					approved_at: z.string().nullish(),
					approver_id: reference.nullish(),
					automatic: z.boolean().nullish(),
					cancel_reason: z.string().nullish(),
					cancelled_at: z.string().nullish(),
					created_by_id: reference.nullish(),
					decline_reason: z.string().nullish(),
					document: z
						.looseObject({
							id: reference.nullish(),
							inserted_at: z.string().nullish(),
							name: z.string().nullish(),
							sub_type: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					edit_reason: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					inserted_at: z.string().nullish(),
					leave_policy: z
						.looseObject({
							leave_policy_variant_slug: z.string().nullish(),
							leave_type: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					leave_policy_variant_id: reference.nullish(),
					notes: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					timeoff_days: z
						.array(
							z.looseObject({
								day: z.string().nullish(),
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						)
						.nullish(),
					timeoff_type: z.string().nullish(),
					timezone: z.string().nullish(),
					total_minutes: numeric.nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const timeOffUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			timeoff: z
				.looseObject({
					approved_at: z.string().nullish(),
					approver_id: reference.nullish(),
					automatic: z.boolean().nullish(),
					cancel_reason: z.string().nullish(),
					cancelled_at: z.string().nullish(),
					created_by_id: reference.nullish(),
					decline_reason: z.string().nullish(),
					document: z
						.looseObject({
							id: reference.nullish(),
							inserted_at: z.string().nullish(),
							name: z.string().nullish(),
							sub_type: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					edit_reason: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					inserted_at: z.string().nullish(),
					leave_policy: z
						.looseObject({
							leave_policy_variant_slug: z.string().nullish(),
							leave_type: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					leave_policy_variant_id: reference.nullish(),
					notes: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					timeoff_days: z
						.array(
							z.looseObject({
								day: z.string().nullish(),
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						)
						.nullish(),
					timeoff_type: z.string().nullish(),
					timezone: z.string().nullish(),
					total_minutes: numeric.nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const timeOffApproveOutput = z.looseObject({
	data: z
		.looseObject({
			timeoff: z
				.looseObject({
					approved_at: z.string().nullish(),
					approver_id: reference.nullish(),
					automatic: z.boolean().nullish(),
					cancel_reason: z.string().nullish(),
					cancelled_at: z.string().nullish(),
					created_by_id: reference.nullish(),
					decline_reason: z.string().nullish(),
					document: z
						.looseObject({
							id: reference.nullish(),
							inserted_at: z.string().nullish(),
							name: z.string().nullish(),
							sub_type: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					edit_reason: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					inserted_at: z.string().nullish(),
					leave_policy: z
						.looseObject({
							leave_policy_variant_slug: z.string().nullish(),
							leave_type: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					leave_policy_variant_id: reference.nullish(),
					notes: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					timeoff_days: z
						.array(
							z.looseObject({
								day: z.string().nullish(),
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						)
						.nullish(),
					timeoff_type: z.string().nullish(),
					timezone: z.string().nullish(),
					total_minutes: numeric.nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const timeOffDeclineOutput = z.looseObject({
	data: z
		.looseObject({
			timeoff: z
				.looseObject({
					approved_at: z.string().nullish(),
					approver_id: reference.nullish(),
					automatic: z.boolean().nullish(),
					cancel_reason: z.string().nullish(),
					cancelled_at: z.string().nullish(),
					created_by_id: reference.nullish(),
					decline_reason: z.string().nullish(),
					document: z
						.looseObject({
							id: reference.nullish(),
							inserted_at: z.string().nullish(),
							name: z.string().nullish(),
							sub_type: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					edit_reason: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					inserted_at: z.string().nullish(),
					leave_policy: z
						.looseObject({
							leave_policy_variant_slug: z.string().nullish(),
							leave_type: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					leave_policy_variant_id: reference.nullish(),
					notes: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					timeoff_days: z
						.array(
							z.looseObject({
								day: z.string().nullish(),
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						)
						.nullish(),
					timeoff_type: z.string().nullish(),
					timezone: z.string().nullish(),
					total_minutes: numeric.nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const timeOffCancelOutput = z.looseObject({
	data: z
		.looseObject({
			timeoff: z
				.looseObject({
					approved_at: z.string().nullish(),
					approver_id: reference.nullish(),
					automatic: z.boolean().nullish(),
					cancel_reason: z.string().nullish(),
					cancelled_at: z.string().nullish(),
					created_by_id: reference.nullish(),
					decline_reason: z.string().nullish(),
					document: z
						.looseObject({
							id: reference.nullish(),
							inserted_at: z.string().nullish(),
							name: z.string().nullish(),
							sub_type: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					edit_reason: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					inserted_at: z.string().nullish(),
					leave_policy: z
						.looseObject({
							leave_policy_variant_slug: z.string().nullish(),
							leave_type: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					leave_policy_variant_id: reference.nullish(),
					notes: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					timeoff_days: z
						.array(
							z.looseObject({
								day: z.string().nullish(),
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							}),
						)
						.nullish(),
					timeoff_type: z.string().nullish(),
					timezone: z.string().nullish(),
					total_minutes: numeric.nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const timeOffApproveCancellationOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const timeOffDeclineCancellationOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const timesheetsListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			timesheets: z
				.array(
					z.looseObject({
						approval_blocked_reason: z.string().nullish(),
						approval_required: z.boolean().nullish(),
						break_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						can_approve: z.boolean().nullish(),
						country_code: z.string().nullish(),
						employment_id: reference.nullish(),
						end_date: z.string().nullish(),
						holiday_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						id: reference.nullish(),
						night_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						notes: z.string().nullish(),
						on_call_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						overtime_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						regular_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						start_date: z.string().nullish(),
						status: z.string().nullish(),
						submitted_at: z.string().nullish(),
						time_trackings: z
							.array(
								z.looseObject({
									clock_in: z.string().nullish(),
									clock_out: z.string().nullish(),
									has_holiday_hours: z.boolean().nullish(),
									has_night_hours: z.boolean().nullish(),
									has_weekend_hours: z.boolean().nullish(),
									holiday_hours: z
										.looseObject({
											hours: numeric.nullish(),
											minutes: numeric.nullish(),
										})
										.nullish(),
									night_hours: z
										.looseObject({
											hours: numeric.nullish(),
											minutes: numeric.nullish(),
										})
										.nullish(),
									notes: z.string().nullish(),
									on_call_restriction: z.string().nullish(),
									time_breakdown: z
										.looseObject({
											day: z
												.looseObject({
													holiday: z
														.looseObject({
															hours: numeric.nullish(),
															minutes: numeric.nullish(),
														})
														.nullish(),
													regular: z
														.looseObject({
															hours: numeric.nullish(),
															minutes: numeric.nullish(),
														})
														.nullish(),
													weekend: z
														.looseObject({
															hours: numeric.nullish(),
															minutes: numeric.nullish(),
														})
														.nullish(),
												})
												.nullish(),
											night: z
												.looseObject({
													holiday: z
														.looseObject({
															hours: numeric.nullish(),
															minutes: numeric.nullish(),
														})
														.nullish(),
													regular: z
														.looseObject({
															hours: numeric.nullish(),
															minutes: numeric.nullish(),
														})
														.nullish(),
													weekend: z
														.looseObject({
															hours: numeric.nullish(),
															minutes: numeric.nullish(),
														})
														.nullish(),
												})
												.nullish(),
										})
										.nullish(),
									timezone: z.string().nullish(),
									total_hours: z
										.looseObject({
											hours: numeric.nullish(),
											minutes: numeric.nullish(),
										})
										.nullish(),
									type: z.string().nullish(),
									weekend_hours: z
										.looseObject({
											hours: numeric.nullish(),
											minutes: numeric.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						timeoff_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						top_up_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						top_up_time_trackings: z
							.array(
								z.looseObject({
									date: z.string().nullish(),
									notes: z.string().nullish(),
									reason: z.string().nullish(),
									total_hours: z
										.looseObject({
											hours: numeric.nullish(),
											minutes: numeric.nullish(),
										})
										.nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						total_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						unpaid_break_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
						weekend_hours: z
							.looseObject({
								hours: numeric.nullish(),
								minutes: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const timesheetsGetOutput = z.looseObject({
	data: z
		.looseObject({
			timesheet: z
				.looseObject({
					approval_blocked_reason: z.string().nullish(),
					approval_required: z.boolean().nullish(),
					break_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					can_approve: z.boolean().nullish(),
					country_code: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					holiday_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					id: reference.nullish(),
					night_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					notes: z.string().nullish(),
					on_call_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					overtime_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					regular_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					time_trackings: z
						.array(
							z.looseObject({
								clock_in: z.string().nullish(),
								clock_out: z.string().nullish(),
								has_holiday_hours: z.boolean().nullish(),
								has_night_hours: z.boolean().nullish(),
								has_weekend_hours: z.boolean().nullish(),
								holiday_hours: z
									.looseObject({
										hours: numeric.nullish(),
										minutes: numeric.nullish(),
									})
									.nullish(),
								night_hours: z
									.looseObject({
										hours: numeric.nullish(),
										minutes: numeric.nullish(),
									})
									.nullish(),
								notes: z.string().nullish(),
								on_call_restriction: z.string().nullish(),
								time_breakdown: z
									.looseObject({
										day: z
											.looseObject({
												holiday: z
													.looseObject({
														hours: numeric.nullish(),
														minutes: numeric.nullish(),
													})
													.nullish(),
												regular: z
													.looseObject({
														hours: numeric.nullish(),
														minutes: numeric.nullish(),
													})
													.nullish(),
												weekend: z
													.looseObject({
														hours: numeric.nullish(),
														minutes: numeric.nullish(),
													})
													.nullish(),
											})
											.nullish(),
										night: z
											.looseObject({
												holiday: z
													.looseObject({
														hours: numeric.nullish(),
														minutes: numeric.nullish(),
													})
													.nullish(),
												regular: z
													.looseObject({
														hours: numeric.nullish(),
														minutes: numeric.nullish(),
													})
													.nullish(),
												weekend: z
													.looseObject({
														hours: numeric.nullish(),
														minutes: numeric.nullish(),
													})
													.nullish(),
											})
											.nullish(),
									})
									.nullish(),
								timezone: z.string().nullish(),
								total_hours: z
									.looseObject({
										hours: numeric.nullish(),
										minutes: numeric.nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
								weekend_hours: z
									.looseObject({
										hours: numeric.nullish(),
										minutes: numeric.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					timeoff_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					top_up_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					top_up_time_trackings: z
						.array(
							z.looseObject({
								date: z.string().nullish(),
								notes: z.string().nullish(),
								reason: z.string().nullish(),
								total_hours: z
									.looseObject({
										hours: numeric.nullish(),
										minutes: numeric.nullish(),
									})
									.nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					total_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					unpaid_break_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
					weekend_hours: z
						.looseObject({
							hours: numeric.nullish(),
							minutes: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const timesheetsApproveOutput = z.looseObject({
	data: z
		.looseObject({
			timesheet: z
				.looseObject({
					approval_required: z.boolean().nullish(),
					country_code: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					notes: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const timesheetsSendBackOutput = z.looseObject({
	data: z
		.looseObject({
			timesheet: z
				.looseObject({
					id: reference.nullish(),
					sent_back: z.boolean().nullish(),
					sent_back_reason: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const expensesListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			expenses: z
				.array(
					z.looseObject({
						amount: numeric.nullish(),
						category: z.string().nullish(),
						converted_amount: numeric.nullish(),
						converted_currency: z
							.looseObject({
								code: z.string().nullish(),
								name: z.string().nullish(),
								symbol: z.string().nullish(),
							})
							.nullish(),
						converted_tax_amount: numeric.nullish(),
						currency: z
							.looseObject({
								code: z.string().nullish(),
								name: z.string().nullish(),
								symbol: z.string().nullish(),
							})
							.nullish(),
						employment_id: reference.nullish(),
						expense_category: z
							.looseObject({
								code: z.string().nullish(),
								slug: z.string().nullish(),
								title: z.string().nullish(),
							})
							.nullish(),
						expense_date: z.string().nullish(),
						id: reference.nullish(),
						invoice_period: z.string().nullish(),
						notes: z.string().nullish(),
						per_diem: z
							.looseObject({
								accommodation_name_and_address: z.string().nullish(),
								city: z
									.looseObject({
										code: z.string().nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								daily_amounts: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											claims: z.array(z.string()).nullish(),
											date: z.string().nullish(),
											limit: z
												.looseObject({
													amount: numeric.nullish(),
													currency: z.string().nullish(),
												})
												.nullish(),
										}),
									)
									.nullish(),
								date_range: z.array(z.string().nullable()).nullish(),
								destination_country: z.string().nullish(),
								end_time: z.string().nullish(),
								start_time: z.string().nullish(),
							})
							.nullish(),
						project: z
							.looseObject({
								code: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						reason: z.string().nullish(),
						receipts: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									inserted_at: z.string().nullish(),
									name: z.string().nullish(),
									sub_type: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						reviewed_at: z.string().nullish(),
						reviewer: z
							.looseObject({
								user_email: z.string().nullish(),
								user_id: reference.nullish(),
								user_name: z.string().nullish(),
							})
							.nullish(),
						status: z.string().nullish(),
						tax_amount: numeric.nullish(),
						template: z.string().nullish(),
						title: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const expensesGetOutput = z.looseObject({
	data: z
		.looseObject({
			expense: z
				.looseObject({
					amount: numeric.nullish(),
					category: z.string().nullish(),
					converted_amount: numeric.nullish(),
					converted_currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
					converted_tax_amount: numeric.nullish(),
					currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
					employment_id: reference.nullish(),
					expense_category: z
						.looseObject({
							code: z.string().nullish(),
							slug: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					expense_date: z.string().nullish(),
					id: reference.nullish(),
					invoice_period: z.string().nullish(),
					notes: z.string().nullish(),
					per_diem: z
						.looseObject({
							accommodation_name_and_address: z.string().nullish(),
							city: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							daily_amounts: z
								.array(
									z.looseObject({
										amount: numeric.nullish(),
										claims: z.array(z.string()).nullish(),
										date: z.string().nullish(),
										limit: z
											.looseObject({
												amount: numeric.nullish(),
												currency: z.string().nullish(),
											})
											.nullish(),
									}),
								)
								.nullish(),
							date_range: z.array(z.string().nullable()).nullish(),
							destination_country: z.string().nullish(),
							end_time: z.string().nullish(),
							start_time: z.string().nullish(),
						})
						.nullish(),
					project: z
						.looseObject({
							code: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					reason: z.string().nullish(),
					receipts: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								inserted_at: z.string().nullish(),
								name: z.string().nullish(),
								sub_type: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					reviewed_at: z.string().nullish(),
					reviewer: z
						.looseObject({
							user_email: z.string().nullish(),
							user_id: reference.nullish(),
							user_name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					tax_amount: numeric.nullish(),
					template: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const expensesListCategoriesOutput = z.looseObject({
	data: z
		.array(
			z.looseObject({
				code: z.string().nullish(),
				description: z.string().nullish(),
				instructions: z.string().nullish(),
				is_selectable: z.boolean().nullish(),
				parent: z
					.looseObject({
						code: z.string().nullish(),
						slug: z.string().nullish(),
						title: z.string().nullish(),
					})
					.nullish(),
				prompt: z.string().nullish(),
				scope: z.string().nullish(),
				slug: z.string().nullish(),
				status: z.string().nullish(),
				title: z.string().nullish(),
			}),
		)
		.nullish(),
});
const expensesDownloadReceiptOutput = z.looseObject({
	contentType: z.string(),
	size: z.number(),
	base64: z.string(),
});
const expensesCreateOutput = z.looseObject({
	data: z
		.looseObject({
			expense: z
				.looseObject({
					amount: numeric.nullish(),
					category: z.string().nullish(),
					converted_amount: numeric.nullish(),
					converted_currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
					converted_tax_amount: numeric.nullish(),
					currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
					employment_id: reference.nullish(),
					expense_category: z
						.looseObject({
							code: z.string().nullish(),
							slug: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					expense_date: z.string().nullish(),
					id: reference.nullish(),
					invoice_period: z.string().nullish(),
					notes: z.string().nullish(),
					per_diem: z
						.looseObject({
							accommodation_name_and_address: z.string().nullish(),
							city: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							daily_amounts: z
								.array(
									z.looseObject({
										amount: numeric.nullish(),
										claims: z.array(z.string()).nullish(),
										date: z.string().nullish(),
										limit: z
											.looseObject({
												amount: numeric.nullish(),
												currency: z.string().nullish(),
											})
											.nullish(),
									}),
								)
								.nullish(),
							date_range: z.array(z.string().nullable()).nullish(),
							destination_country: z.string().nullish(),
							end_time: z.string().nullish(),
							start_time: z.string().nullish(),
						})
						.nullish(),
					project: z
						.looseObject({
							code: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					reason: z.string().nullish(),
					receipts: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								inserted_at: z.string().nullish(),
								name: z.string().nullish(),
								sub_type: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					reviewed_at: z.string().nullish(),
					reviewer: z
						.looseObject({
							user_email: z.string().nullish(),
							user_id: reference.nullish(),
							user_name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					tax_amount: numeric.nullish(),
					template: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const expensesApproveOutput = z.looseObject({
	data: z
		.looseObject({
			expense: z
				.looseObject({
					amount: numeric.nullish(),
					category: z.string().nullish(),
					converted_amount: numeric.nullish(),
					converted_currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
					converted_tax_amount: numeric.nullish(),
					currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
					employment_id: reference.nullish(),
					expense_category: z
						.looseObject({
							code: z.string().nullish(),
							slug: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					expense_date: z.string().nullish(),
					id: reference.nullish(),
					invoice_period: z.string().nullish(),
					notes: z.string().nullish(),
					per_diem: z
						.looseObject({
							accommodation_name_and_address: z.string().nullish(),
							city: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							daily_amounts: z
								.array(
									z.looseObject({
										amount: numeric.nullish(),
										claims: z.array(z.string()).nullish(),
										date: z.string().nullish(),
										limit: z
											.looseObject({
												amount: numeric.nullish(),
												currency: z.string().nullish(),
											})
											.nullish(),
									}),
								)
								.nullish(),
							date_range: z.array(z.string().nullable()).nullish(),
							destination_country: z.string().nullish(),
							end_time: z.string().nullish(),
							start_time: z.string().nullish(),
						})
						.nullish(),
					project: z
						.looseObject({
							code: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					reason: z.string().nullish(),
					receipts: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								inserted_at: z.string().nullish(),
								name: z.string().nullish(),
								sub_type: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					reviewed_at: z.string().nullish(),
					reviewer: z
						.looseObject({
							user_email: z.string().nullish(),
							user_id: reference.nullish(),
							user_name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					tax_amount: numeric.nullish(),
					template: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const expensesDeclineOutput = z.looseObject({
	data: z
		.looseObject({
			expense: z
				.looseObject({
					amount: numeric.nullish(),
					category: z.string().nullish(),
					converted_amount: numeric.nullish(),
					converted_currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
					converted_tax_amount: numeric.nullish(),
					currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
					employment_id: reference.nullish(),
					expense_category: z
						.looseObject({
							code: z.string().nullish(),
							slug: z.string().nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					expense_date: z.string().nullish(),
					id: reference.nullish(),
					invoice_period: z.string().nullish(),
					notes: z.string().nullish(),
					per_diem: z
						.looseObject({
							accommodation_name_and_address: z.string().nullish(),
							city: z
								.looseObject({
									code: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							daily_amounts: z
								.array(
									z.looseObject({
										amount: numeric.nullish(),
										claims: z.array(z.string()).nullish(),
										date: z.string().nullish(),
										limit: z
											.looseObject({
												amount: numeric.nullish(),
												currency: z.string().nullish(),
											})
											.nullish(),
									}),
								)
								.nullish(),
							date_range: z.array(z.string().nullable()).nullish(),
							destination_country: z.string().nullish(),
							end_time: z.string().nullish(),
							start_time: z.string().nullish(),
						})
						.nullish(),
					project: z
						.looseObject({
							code: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					reason: z.string().nullish(),
					receipts: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								inserted_at: z.string().nullish(),
								name: z.string().nullish(),
								sub_type: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					reviewed_at: z.string().nullish(),
					reviewer: z
						.looseObject({
							user_email: z.string().nullish(),
							user_id: reference.nullish(),
							user_name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					tax_amount: numeric.nullish(),
					template: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const incentivesListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			incentives: z
				.array(
					z.looseObject({
						amount: numeric.nullish(),
						amount_tax_type: z.string().nullish(),
						effective_date: z.string().nullish(),
						employment_id: reference.nullish(),
						expected_payout_date: z.string().nullish(),
						id: reference.nullish(),
						note: z.string().nullish(),
						payroll_output_category: z.string().nullish(),
						period_end: z.string().nullish(),
						period_start: z.string().nullish(),
						recurring_incentive_id: reference.nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
						type_label: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const incentivesGetOutput = z.looseObject({
	data: z
		.looseObject({
			incentive: z
				.looseObject({
					amount: numeric.nullish(),
					amount_tax_type: z.string().nullish(),
					effective_date: z.string().nullish(),
					employment_id: reference.nullish(),
					expected_payout_date: z.string().nullish(),
					id: reference.nullish(),
					note: z.string().nullish(),
					payroll_output_category: z.string().nullish(),
					period_end: z.string().nullish(),
					period_start: z.string().nullish(),
					recurring_incentive_id: reference.nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					type_label: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const incentivesCreateOutput = z.looseObject({
	data: z
		.looseObject({
			incentive: z
				.looseObject({
					amount: numeric.nullish(),
					amount_tax_type: z.string().nullish(),
					effective_date: z.string().nullish(),
					employment_id: reference.nullish(),
					expected_payout_date: z.string().nullish(),
					id: reference.nullish(),
					note: z.string().nullish(),
					payroll_output_category: z.string().nullish(),
					period_end: z.string().nullish(),
					period_start: z.string().nullish(),
					recurring_incentive_id: reference.nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					type_label: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const incentivesUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			incentive: z
				.looseObject({
					amount: numeric.nullish(),
					amount_tax_type: z.string().nullish(),
					effective_date: z.string().nullish(),
					employment_id: reference.nullish(),
					expected_payout_date: z.string().nullish(),
					id: reference.nullish(),
					note: z.string().nullish(),
					payroll_output_category: z.string().nullish(),
					period_end: z.string().nullish(),
					period_start: z.string().nullish(),
					recurring_incentive_id: reference.nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					type_label: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const incentivesDeleteOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const recurringIncentivesListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			recurring_incentives: z
				.array(
					z.looseObject({
						amount: numeric.nullish(),
						amount_tax_type: z.string().nullish(),
						employment_id: reference.nullish(),
						end_date: z.string().nullish(),
						id: reference.nullish(),
						note: z.string().nullish(),
						start_date: z.string().nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const recurringIncentivesCreateOutput = z.looseObject({
	data: z
		.looseObject({
			recurring_incentive: z
				.looseObject({
					amount: numeric.nullish(),
					amount_tax_type: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					note: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const recurringIncentivesDeleteOutput = z.looseObject({
	data: z
		.looseObject({
			already_scheduled_incentives: z
				.array(
					z.looseObject({
						amount: numeric.nullish(),
						amount_tax_type: z.string().nullish(),
						effective_date: z.string().nullish(),
						employment_id: reference.nullish(),
						expected_payout_date: z.string().nullish(),
						id: reference.nullish(),
						note: z.string().nullish(),
						payroll_output_category: z.string().nullish(),
						period_end: z.string().nullish(),
						period_start: z.string().nullish(),
						recurring_incentive_id: reference.nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
						type_label: z.string().nullish(),
					}),
				)
				.nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
});
const payItemsListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			pay_items: z
				.array(
					z.looseObject({
						amount: numeric.nullish(),
						code: z.string().nullish(),
						custom_configuration: z
							.looseObject({
								key: z.string().nullish(),
								values: z.record(z.string(), z.json()).nullish(),
							})
							.nullish(),
						effective_date: z.string().nullish(),
						employment_id: reference.nullish(),
						end_date: z.string().nullish(),
						id: reference.nullish(),
						partner_external_id: reference.nullish(),
						provider_data: z
							.looseObject({
								correction_effective_date: z.string().nullish(),
								hourly_rate: numeric.nullish(),
								hourly_rate_currency_code: z.string().nullish(),
								pay_rate: numeric.nullish(),
								shift_code: z.string().nullish(),
								work_day_duration: numeric.nullish(),
							})
							.nullish(),
						replaced_ids: z.array(reference).nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const payItemsCreateManyOutput = z.looseObject({
	data: z
		.looseObject({
			failures: z
				.array(
					z.looseObject({
						error: z
							.union([
								z.string(),
								z.looseObject({
									code: z.string().nullish(),
									message: z.string().nullish(),
									param: z.string().nullish(),
								}),
								z.looseObject({
									errors: z.record(z.string(), z.json()).nullish(),
								}),
							])
							.nullish(),
						row_number: numeric.nullish(),
					}),
				)
				.nullish(),
			successes: z
				.array(
					z.looseObject({
						pay_item: z
							.looseObject({
								amount: numeric.nullish(),
								code: z.string().nullish(),
								custom_configuration: z
									.looseObject({
										key: z.string().nullish(),
										values: z.record(z.string(), z.json()).nullish(),
									})
									.nullish(),
								effective_date: z.string().nullish(),
								employment_id: reference.nullish(),
								end_date: z.string().nullish(),
								id: reference.nullish(),
								partner_external_id: reference.nullish(),
								provider_data: z
									.looseObject({
										correction_effective_date: z.string().nullish(),
										hourly_rate: numeric.nullish(),
										hourly_rate_currency_code: z.string().nullish(),
										pay_rate: numeric.nullish(),
										shift_code: z.string().nullish(),
										work_day_duration: numeric.nullish(),
									})
									.nullish(),
								replaced_ids: z.array(reference).nullish(),
							})
							.nullish(),
						row_number: numeric.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const payItemsUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			pay_item: z
				.looseObject({
					amount: numeric.nullish(),
					code: z.string().nullish(),
					custom_configuration: z
						.looseObject({
							key: z.string().nullish(),
							values: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					effective_date: z.string().nullish(),
					employment_id: reference.nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					partner_external_id: reference.nullish(),
					provider_data: z
						.looseObject({
							correction_effective_date: z.string().nullish(),
							hourly_rate: numeric.nullish(),
							hourly_rate_currency_code: z.string().nullish(),
							pay_rate: numeric.nullish(),
							shift_code: z.string().nullish(),
							work_day_duration: numeric.nullish(),
						})
						.nullish(),
					replaced_ids: z.array(reference).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const payItemsDeleteOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const payrollRunsListOutput = z.looseObject({
	payroll_runs: z
		.array(
			z.looseObject({
				approval_date: z.string().nullish(),
				country: z.json().nullish(),
				currency_code: z.string().nullish(),
				cutoff_date: z.string().nullish(),
				expected_payout_date: z.string().nullish(),
				id: reference.nullish(),
				period_end: z.string().nullish(),
				period_start: z.string().nullish(),
				status: z.string().nullish(),
				total_payroll_cost: numeric.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const payrollRunsGetOutput = z.looseObject({
	payroll_run: z
		.looseObject({
			approval_date: z.string().nullish(),
			benefits_total: numeric.nullish(),
			country: z.json().nullish(),
			currency_code: z.string().nullish(),
			cutoff_date: z.string().nullish(),
			employee_details: z
				.array(
					z.looseObject({
						base_salary: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						benefits: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						deductions: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						employer_costs: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						employment_id: reference.nullish(),
						expenses: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						full_name: z.string().nullish(),
						gross_pay: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						incentives: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						net_pay: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						other: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						payslip_id: reference.nullish(),
						total_cost: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			employer_contributions_total: numeric.nullish(),
			expected_payout_date: z.string().nullish(),
			expenses_total: numeric.nullish(),
			id: reference.nullish(),
			incentives_total: numeric.nullish(),
			other_total: numeric.nullish(),
			period_end: z.string().nullish(),
			period_start: z.string().nullish(),
			salary_total: numeric.nullish(),
			status: z.string().nullish(),
			total_payroll_cost: numeric.nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
});
const payrollRunsListEmployeeDetailsOutput = z.looseObject({
	data: z
		.looseObject({
			employee_details: z
				.array(
					z.looseObject({
						base_salary: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						benefits: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						deductions: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						employer_costs: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						employment_id: reference.nullish(),
						expenses: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						full_name: z.string().nullish(),
						gross_pay: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						incentives: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						net_pay: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						other: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						payslip_id: reference.nullish(),
						total_cost: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const payrollRunsListCalendarsOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			payroll_calendars: z
				.array(
					z.looseObject({
						country: z.json().nullish(),
						cycle_frequency: z.string().nullish(),
						cycles: z
							.array(
								z.looseObject({
									employee_inclusion_cutoff_date: z.string().nullish(),
									end_date: z.string().nullish(),
									input_cutoff_date: z.string().nullish(),
									payment_date: z.string().nullish(),
									start_date: z.string().nullish(),
								}),
							)
							.nullish(),
						owned_by_remote: z.boolean().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const payslipsListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			payslips: z
				.array(
					z.looseObject({
						employment_id: reference.nullish(),
						expected_payout_date: z.string().nullish(),
						id: reference.nullish(),
						issued_at: z.string().nullish(),
						net_pay_converted_amount: numeric.nullish(),
						net_pay_source_amount: numeric.nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const payslipsDownloadOutput = z.looseObject({
	contentType: z.string(),
	size: z.number(),
	base64: z.string(),
});
const billingListOutput = z.looseObject({
	data: z
		.looseObject({
			billing_documents: z
				.array(
					z.looseObject({
						bill_from: z.string().nullish(),
						billing_document_period: z.string().nullish(),
						billing_document_type: z.string().nullish(),
						id: reference.nullish(),
					}),
				)
				.nullish(),
			current_page: numeric.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const billingGetOutput = z.looseObject({
	data: z
		.looseObject({
			billing_document: z
				.looseObject({
					billing_document_currency: z.string().nullish(),
					billing_document_number: z.string().nullish(),
					billing_document_period: z.string().nullish(),
					billing_document_type: z.string().nullish(),
					company_id: reference.nullish(),
					id: reference.nullish(),
					issued_date: z.string().nullish(),
					items: z
						.array(
							z.looseObject({
								billing_document_amount: numeric.nullish(),
								billing_document_currency: z.string().nullish(),
								employment_id: reference.nullish(),
								source_amount: numeric.nullish(),
								source_currency: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const billingGetBreakdownOutput = z.looseObject({
	data: z
		.looseObject({
			billing_document_breakdown: z
				.array(
					z.looseObject({
						country_code: z.string().nullish(),
						description: z.string().nullish(),
						employment_id: reference.nullish(),
						fx_rate: z.string().nullish(),
						invoice_amount: numeric.nullish(),
						invoice_currency: z.string().nullish(),
						invoice_number: z.string().nullish(),
						invoice_period: z.string().nullish(),
						source_amount: numeric.nullish(),
						source_currency: z.string().nullish(),
						type: z.string().nullish(),
						variance_from_invoice: z.string().nullish(),
						variance_from_invoice_amount: numeric.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const billingDownloadOutput = z.looseObject({
	contentType: z.string(),
	size: z.number(),
	base64: z.string(),
});
const contractorInvoicesListOutput = z.looseObject({
	data: z
		.looseObject({
			contractor_invoices: z
				.array(
					z.looseObject({
						amount: numeric.nullish(),
						approved_at: z.string().nullish(),
						contractor_invoice_schedule_id: reference.nullish(),
						currency: z.string().nullish(),
						date: z.string().nullish(),
						description: z.string().nullish(),
						due_date: z.string().nullish(),
						employment_id: reference.nullish(),
						fx_rate: numeric.nullish(),
						id: reference.nullish(),
						items: z
							.array(
								z.looseObject({
									amount: numeric.nullish(),
									description: z.string().nullish(),
									type: z.string().nullish(),
								}),
							)
							.nullish(),
						number: z.string().nullish(),
						paid_out_at: z.string().nullish(),
						pay_out_method: z.string().nullish(),
						payment: z
							.looseObject({
								amount_due: numeric.nullish(),
								billing_document_id: reference.nullish(),
								currency: z.string().nullish(),
								due_date: z.string().nullish(),
								pay_in_method: z.string().nullish(),
								reference: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						processing_fee: numeric.nullish(),
						processing_fee_currency: z.string().nullish(),
						processing_fee_payer: z.string().nullish(),
						source_amount: numeric.nullish(),
						source_currency: z.string().nullish(),
						status: z.string().nullish(),
						target_amount: numeric.nullish(),
						target_currency: z.string().nullish(),
					}),
				)
				.nullish(),
			current_page: numeric.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const contractorInvoicesGetOutput = z.looseObject({
	data: z
		.looseObject({
			contractor_invoice: z
				.looseObject({
					amount: numeric.nullish(),
					approved_at: z.string().nullish(),
					contractor_invoice_schedule_id: reference.nullish(),
					currency: z.string().nullish(),
					date: z.string().nullish(),
					description: z.string().nullish(),
					due_date: z.string().nullish(),
					employment_id: reference.nullish(),
					fx_rate: numeric.nullish(),
					id: reference.nullish(),
					items: z
						.array(
							z.looseObject({
								amount: numeric.nullish(),
								description: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					number: z.string().nullish(),
					paid_out_at: z.string().nullish(),
					pay_out_method: z.string().nullish(),
					payment: z
						.looseObject({
							amount_due: numeric.nullish(),
							billing_document_id: reference.nullish(),
							currency: z.string().nullish(),
							due_date: z.string().nullish(),
							pay_in_method: z.string().nullish(),
							reference: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					processing_fee: numeric.nullish(),
					processing_fee_currency: z.string().nullish(),
					processing_fee_payer: z.string().nullish(),
					source_amount: numeric.nullish(),
					source_currency: z.string().nullish(),
					status: z.string().nullish(),
					target_amount: numeric.nullish(),
					target_currency: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const invoiceSchedulesListOutput = z.looseObject({
	data: z
		.looseObject({
			contractor_invoice_schedules: z
				.array(
					z.looseObject({
						currency: z.string().nullish(),
						custom_days: z.array(numeric).nullish(),
						employment_id: reference.nullish(),
						id: reference.nullish(),
						items: z
							.array(
								z.looseObject({
									amount: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
						next_invoice_at: z.string().nullish(),
						note: z.string().nullish(),
						nr_occurrences: numeric.nullish(),
						number: z.string().nullish(),
						periodicity: z.string().nullish(),
						start_date: z.string().nullish(),
						status: z.string().nullish(),
						total_amount: numeric.nullish(),
					}),
				)
				.nullish(),
			current_page: numeric.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const invoiceSchedulesGetOutput = z.looseObject({
	data: z
		.looseObject({
			contractor_invoice_schedule: z
				.looseObject({
					currency: z.string().nullish(),
					custom_days: z.array(numeric).nullish(),
					employment_id: reference.nullish(),
					id: reference.nullish(),
					items: z
						.array(
							z.looseObject({
								amount: numeric.nullish(),
								description: z.string().nullish(),
							}),
						)
						.nullish(),
					next_invoice_at: z.string().nullish(),
					note: z.string().nullish(),
					nr_occurrences: numeric.nullish(),
					number: z.string().nullish(),
					periodicity: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					total_amount: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const invoiceSchedulesCreateOutput = z.looseObject({
	data: z
		.looseObject({
			failures: z
				.array(
					z.looseObject({
						currency: z.string().nullish(),
						custom_days: z.array(numeric).nullish(),
						employment_id: reference.nullish(),
						errors: z
							.looseObject({
								currency: z.array(z.string()).nullish(),
								custom_days: z.array(z.string()).nullish(),
								employment_id: z.array(reference).nullish(),
								items: z
									.array(
										z.looseObject({
											amount: z.array(z.string()).nullish(),
											description: z.array(z.string()).nullish(),
										}),
									)
									.nullish(),
								note: z.array(z.string()).nullish(),
								nr_occurrences: z.array(z.string()).nullish(),
								number: z.array(z.string()).nullish(),
								periodicity: z.array(z.string()).nullish(),
								start_date: z.array(z.string()).nullish(),
							})
							.nullish(),
						items: z
							.array(
								z.looseObject({
									amount: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
						note: z.string().nullish(),
						nr_occurrences: numeric.nullish(),
						number: z.string().nullish(),
						periodicity: z.string().nullish(),
						start_date: z.string().nullish(),
					}),
				)
				.nullish(),
			successes: z
				.array(
					z.looseObject({
						currency: z.string().nullish(),
						custom_days: z.array(numeric).nullish(),
						employment_id: reference.nullish(),
						id: reference.nullish(),
						items: z
							.array(
								z.looseObject({
									amount: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
						note: z.string().nullish(),
						nr_occurrences: numeric.nullish(),
						number: z.string().nullish(),
						periodicity: z.string().nullish(),
						start_date: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const invoiceSchedulesUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			contractor_invoice_schedule: z
				.looseObject({
					currency: z.string().nullish(),
					custom_days: z.array(numeric).nullish(),
					employment_id: reference.nullish(),
					id: reference.nullish(),
					items: z
						.array(
							z.looseObject({
								amount: numeric.nullish(),
								description: z.string().nullish(),
							}),
						)
						.nullish(),
					next_invoice_at: z.string().nullish(),
					note: z.string().nullish(),
					nr_occurrences: numeric.nullish(),
					number: z.string().nullish(),
					periodicity: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					total_amount: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const contractorsListRatesOutput = z.looseObject({
	data: z
		.looseObject({
			rates: z
				.array(
					z.looseObject({
						amount: z
							.looseObject({
								amount: z.string().nullish(),
								currency: z
									.looseObject({
										code: z.string().nullish(),
										name: z.string().nullish(),
										symbol: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						contract_expiration_date: z.string().nullish(),
						contract_start_date: z.string().nullish(),
						id: reference.nullish(),
						pay_frequency: z.string().nullish(),
						service_end_date: z.string().nullish(),
						service_start_date: z.string().nullish(),
						statement_of_work: z
							.looseObject({
								contract_document_id: reference.nullish(),
								id: reference.nullish(),
								version: numeric.nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const contractorsListCurrenciesOutput = z.looseObject({
	data: z.array(
		z.looseObject({ code: z.string().nullish(), source: z.string().nullish() }),
	),
});
const contractorsDeactivateOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const contractorsActivateOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const contractorTerminationsListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			termination_requests: z
				.array(
					z.looseObject({
						cancelled_at: z.string().nullish(),
						employment_deactivation_date: z.string().nullish(),
						employment_id: reference.nullish(),
						executed_at: z.string().nullish(),
						id: reference.nullish(),
						initiated_at: z.string().nullish(),
						status: z.string().nullish(),
						termination_date: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const contractorTerminationsCreateOutput = z.looseObject({
	data: z
		.looseObject({
			employment_deactivation_date: z.string().nullish(),
			id: reference.nullish(),
			status: z.string().nullish(),
			termination_date: z.string().nullish(),
		})
		.nullish(),
});
const projectsListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			projects: z
				.array(
					z.looseObject({
						budget: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						code: z.string().nullish(),
						description: z.string().nullish(),
						end_date: z.string().nullish(),
						id: reference.nullish(),
						lead_ids: z.array(reference).nullish(),
						name: z.string().nullish(),
						start_date: z.string().nullish(),
						status: z.string().nullish(),
						team_member_ids: z.array(reference).nullish(),
					}),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const projectsGetOutput = z.looseObject({
	data: z
		.looseObject({
			project: z
				.looseObject({
					budget: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					code: z.string().nullish(),
					description: z.string().nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					lead_ids: z.array(reference).nullish(),
					name: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					team_member_ids: z.array(reference).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const projectsCreateOutput = z.looseObject({
	data: z
		.looseObject({
			project: z
				.looseObject({
					budget: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					code: z.string().nullish(),
					description: z.string().nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					lead_ids: z.array(reference).nullish(),
					name: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					team_member_ids: z.array(reference).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const projectsUpdateOutput = z.looseObject({
	data: z
		.looseObject({
			project: z
				.looseObject({
					budget: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					code: z.string().nullish(),
					description: z.string().nullish(),
					end_date: z.string().nullish(),
					id: reference.nullish(),
					lead_ids: z.array(reference).nullish(),
					name: z.string().nullish(),
					start_date: z.string().nullish(),
					status: z.string().nullish(),
					team_member_ids: z.array(reference).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const offboardingsListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			offboardings: z
				.array(
					z.union([
						z.looseObject({
							additional_comments: z.string().nullish(),
							agrees_to_pto_amount: z.boolean().nullish(),
							employer_awareness: z.string().nullish(),
							employment_id: reference.nullish(),
							id: reference.nullish(),
							offboarding_id: reference.nullish(),
							proposed_last_working_day: z.string().nullish(),
							reason_description: z.string().nullish(),
							requested_by: z.string().nullish(),
							resignation_reason: z.string().nullish(),
							status: z.string().nullish(),
							submitted_at: z.string().nullish(),
							termination_date: z.string().nullish(),
							type: z.string().nullish(),
						}),
						z.looseObject({
							additional_comments: z.string().nullish(),
							agrees_to_pto_amount: z.boolean().nullish(),
							confidential: z.boolean().nullish(),
							employee_awareness: z
								.looseObject({
									date: z.string().nullish(),
									note: z.string().nullish(),
								})
								.nullish(),
							employment_id: reference.nullish(),
							id: reference.nullish(),
							offboarding_id: reference.nullish(),
							personal_email: z.string().nullish(),
							proposed_termination_date: z.string().nullish(),
							reason_description: z.string().nullish(),
							requested_by: z.string().nullish(),
							risk_assessment_reasons: z.array(z.string()).nullish(),
							status: z.string().nullish(),
							submitted_at: z.string().nullish(),
							termination_date: z.string().nullish(),
							termination_reason: z.string().nullish(),
							type: z.string().nullish(),
							will_challenge_termination: z.boolean().nullish(),
							will_challenge_termination_description: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const offboardingsGetOutput = z.looseObject({
	data: z
		.looseObject({
			offboarding: z
				.union([
					z.looseObject({
						additional_comments: z.string().nullish(),
						agrees_to_pto_amount: z.boolean().nullish(),
						employer_awareness: z.string().nullish(),
						employment_id: reference.nullish(),
						id: reference.nullish(),
						offboarding_id: reference.nullish(),
						proposed_last_working_day: z.string().nullish(),
						reason_description: z.string().nullish(),
						requested_by: z.string().nullish(),
						resignation_reason: z.string().nullish(),
						status: z.string().nullish(),
						submitted_at: z.string().nullish(),
						termination_date: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						additional_comments: z.string().nullish(),
						agrees_to_pto_amount: z.boolean().nullish(),
						confidential: z.boolean().nullish(),
						employee_awareness: z
							.looseObject({
								date: z.string().nullish(),
								note: z.string().nullish(),
							})
							.nullish(),
						employment_id: reference.nullish(),
						id: reference.nullish(),
						offboarding_id: reference.nullish(),
						personal_email: z.string().nullish(),
						proposed_termination_date: z.string().nullish(),
						reason_description: z.string().nullish(),
						requested_by: z.string().nullish(),
						risk_assessment_reasons: z.array(z.string()).nullish(),
						status: z.string().nullish(),
						submitted_at: z.string().nullish(),
						termination_date: z.string().nullish(),
						termination_reason: z.string().nullish(),
						type: z.string().nullish(),
						will_challenge_termination: z.boolean().nullish(),
						will_challenge_termination_description: z.string().nullish(),
					}),
				])
				.nullish(),
		})
		.nullish(),
});
const offboardingsCreateOutput = z.looseObject({
	data: z
		.looseObject({
			offboarding: z
				.union([
					z.looseObject({
						additional_comments: z.string().nullish(),
						agrees_to_pto_amount: z.boolean().nullish(),
						employer_awareness: z.string().nullish(),
						employment_id: reference.nullish(),
						id: reference.nullish(),
						offboarding_id: reference.nullish(),
						proposed_last_working_day: z.string().nullish(),
						reason_description: z.string().nullish(),
						requested_by: z.string().nullish(),
						resignation_reason: z.string().nullish(),
						status: z.string().nullish(),
						submitted_at: z.string().nullish(),
						termination_date: z.string().nullish(),
						type: z.string().nullish(),
					}),
					z.looseObject({
						additional_comments: z.string().nullish(),
						agrees_to_pto_amount: z.boolean().nullish(),
						confidential: z.boolean().nullish(),
						employee_awareness: z
							.looseObject({
								date: z.string().nullish(),
								note: z.string().nullish(),
							})
							.nullish(),
						employment_id: reference.nullish(),
						id: reference.nullish(),
						offboarding_id: reference.nullish(),
						personal_email: z.string().nullish(),
						proposed_termination_date: z.string().nullish(),
						reason_description: z.string().nullish(),
						requested_by: z.string().nullish(),
						risk_assessment_reasons: z.array(z.string()).nullish(),
						status: z.string().nullish(),
						submitted_at: z.string().nullish(),
						termination_date: z.string().nullish(),
						termination_reason: z.string().nullish(),
						type: z.string().nullish(),
						will_challenge_termination: z.boolean().nullish(),
						will_challenge_termination_description: z.string().nullish(),
					}),
				])
				.nullish(),
		})
		.nullish(),
});
const resignationsGetOutput = z.looseObject({
	data: z
		.looseObject({
			resignation: z
				.union([
					z.looseObject({
						contract_job_title: z.string().nullish(),
						contract_start_date: z.string().nullish(),
						is_offboarding_service_charge_due: z.boolean().nullish(),
						resignation_date: z.string().nullish(),
						resignation_reason_label: z.string().nullish(),
					}),
					z.looseObject({
						contract_currency_code: z.string().nullish(),
						contract_job_title: z.string().nullish(),
						contract_proabtion_period_passed: z.boolean().nullish(),
						contract_probation_period_end_date: z.string().nullish(),
						contract_start_date: z.string().nullish(),
						days_of_notice: numeric.nullish(),
						is_offboarding_service_charge_due: z.boolean().nullish(),
						paid_timeoffs_breakdown_labels: z.array(z.string()).nullish(),
						proposed_last_day: z.string().nullish(),
						resignation_date: z.string().nullish(),
						resignation_reason_label: z.string().nullish(),
					}),
				])
				.nullish(),
		})
		.nullish(),
});
const resignationsAnswerOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const resignationsAnswerBeforeStartOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
const contractAmendmentsListOutput = z.looseObject({
	data: z
		.looseObject({
			contract_amendments: z
				.array(
					z.looseObject({
						employment_id: reference.nullish(),
						id: reference.nullish(),
						job_title: z.string().nullish(),
						reason_for_change: z.string().nullish(),
						requested_by: z.string().nullish(),
						requested_effective_date: z.string().nullish(),
						status: z.string().nullish(),
						submitted_at: z.string().nullish(),
					}),
				)
				.nullish(),
			current_page: numeric.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const contractAmendmentsGetOutput = z.looseObject({
	data: z
		.looseObject({
			contract_amendment: z
				.looseObject({
					amendment_contract_id: reference.nullish(),
					changes: z.record(z.string(), z.json()).nullish(),
					employment_id: reference.nullish(),
					id: reference.nullish(),
					request_details: z
						.looseObject({
							additional_comments: z.string().nullish(),
							effective_date: z.string().nullish(),
							reason_for_change: z.string().nullish(),
							reason_for_change_description: z.string().nullish(),
							salary_decrease_details: z
								.looseObject({
									salary_decrease_reason: z.string().nullish(),
									salary_decrease_reason_description: z.string().nullish(),
									was_employee_informed: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					requested_by: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					zendesk_ticket_url: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const contractAmendmentsGetFormOutput = z.looseObject({
	data: z.record(z.string(), z.json()).nullish(),
});
const contractAmendmentsCheckOutput = z.looseObject({
	data: z
		.looseObject({
			automatable: z.boolean().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
});
const contractAmendmentsCreateOutput = z.looseObject({
	data: z
		.looseObject({
			contract_amendment: z
				.looseObject({
					amendment_contract_id: reference.nullish(),
					changes: z.record(z.string(), z.json()).nullish(),
					employment_id: reference.nullish(),
					id: reference.nullish(),
					request_details: z
						.looseObject({
							additional_comments: z.string().nullish(),
							effective_date: z.string().nullish(),
							reason_for_change: z.string().nullish(),
							reason_for_change_description: z.string().nullish(),
							salary_decrease_details: z
								.looseObject({
									salary_decrease_reason: z.string().nullish(),
									salary_decrease_reason_description: z.string().nullish(),
									was_employee_informed: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					requested_by: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					zendesk_ticket_url: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const probationExtendOutput = z.looseObject({
	data: z
		.looseObject({
			probation_extension: z
				.looseObject({
					employment_id: reference.nullish(),
					id: reference.nullish(),
					requested_by: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					zendesk_ticket_url: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const probationCompleteOutput = z.looseObject({
	data: z
		.looseObject({
			probation_completion_letter: z
				.looseObject({
					employment_id: reference.nullish(),
					id: reference.nullish(),
					letter: z
						.looseObject({
							id: reference.nullish(),
							inserted_at: z.string().nullish(),
							name: z.string().nullish(),
							sub_type: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					zendesk_ticket_url: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const workAuthorizationsListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
			work_authorization_requests: z
				.array(
					z.looseObject({
						additional_information: z.string().nullish(),
						destination_country: z
							.looseObject({
								alpha_2_code: z.string().nullish(),
								code: z.string().nullish(),
								contractor_products_available: z.array(z.string()).nullish(),
								country_subdivisions: z.json().nullish(),
								employment_agreement_preview_available: z.boolean().nullish(),
								eor_onboarding: z.boolean().nullish(),
								global_payroll_supported: z.boolean().nullish(),
								locked_benefits: z.string().nullish(),
								name: z.string().nullish(),
								region: z.string().nullish(),
								subregion: z.string().nullish(),
								supported_json_schemas: z.json().nullish(),
							})
							.nullish(),
						employer_approver: z
							.looseObject({
								email: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						employer_special_instructions: z.string().nullish(),
						id: reference.nullish(),
						reason: z.string().nullish(),
						status: z.string().nullish(),
						submitted_at: z.string().nullish(),
						travel_date_end: z.string().nullish(),
						travel_date_start: z.string().nullish(),
						travel_document_number: z.string().nullish(),
						user: z
							.looseObject({
								email: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						will_negotiate_or_sign_contracts: z.boolean().nullish(),
						work_location: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const workAuthorizationsGetOutput = z.looseObject({
	data: z
		.looseObject({
			work_authorization_request: z
				.looseObject({
					additional_information: z.string().nullish(),
					destination_country: z
						.looseObject({
							alpha_2_code: z.string().nullish(),
							code: z.string().nullish(),
							contractor_products_available: z.array(z.string()).nullish(),
							country_subdivisions: z.json().nullish(),
							employment_agreement_preview_available: z.boolean().nullish(),
							eor_onboarding: z.boolean().nullish(),
							global_payroll_supported: z.boolean().nullish(),
							locked_benefits: z.string().nullish(),
							name: z.string().nullish(),
							region: z.string().nullish(),
							subregion: z.string().nullish(),
							supported_json_schemas: z.json().nullish(),
						})
						.nullish(),
					employer_approver: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					employer_special_instructions: z.string().nullish(),
					id: reference.nullish(),
					reason: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					travel_date_end: z.string().nullish(),
					travel_date_start: z.string().nullish(),
					travel_document_number: z.string().nullish(),
					user: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					will_negotiate_or_sign_contracts: z.boolean().nullish(),
					work_location: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const travelLettersListOutput = z.looseObject({
	data: z
		.looseObject({
			current_page: numeric.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
			travel_letter_requests: z
				.array(
					z.looseObject({
						additional_information: z.string().nullish(),
						destination_country: z
							.looseObject({
								alpha_2_code: z.string().nullish(),
								code: z.string().nullish(),
								contractor_products_available: z.array(z.string()).nullish(),
								country_subdivisions: z.json().nullish(),
								employment_agreement_preview_available: z.boolean().nullish(),
								eor_onboarding: z.boolean().nullish(),
								global_payroll_supported: z.boolean().nullish(),
								locked_benefits: z.string().nullish(),
								name: z.string().nullish(),
								region: z.string().nullish(),
								subregion: z.string().nullish(),
								supported_json_schemas: z.json().nullish(),
							})
							.nullish(),
						embassy_address: z.string().nullish(),
						employer_approver: z
							.looseObject({
								email: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						employer_special_instructions: z.string().nullish(),
						id: reference.nullish(),
						reason: z.string().nullish(),
						requires_travel_address: z.boolean().nullish(),
						responsible_for_accommodation_cost: z.string().nullish(),
						responsible_for_meal_cost: z.string().nullish(),
						responsible_for_travel_cost: z.string().nullish(),
						status: z.string().nullish(),
						submitted_at: z.string().nullish(),
						travel_address: z.string().nullish(),
						travel_date_end: z.string().nullish(),
						travel_date_start: z.string().nullish(),
						travel_document_number: z.string().nullish(),
						travel_reason: z.string().nullish(),
						travel_reason_details: z.string().nullish(),
						user: z
							.looseObject({
								email: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const travelLettersGetOutput = z.looseObject({
	data: z
		.looseObject({
			travel_letter_request: z
				.looseObject({
					additional_information: z.string().nullish(),
					destination_country: z
						.looseObject({
							alpha_2_code: z.string().nullish(),
							code: z.string().nullish(),
							contractor_products_available: z.array(z.string()).nullish(),
							country_subdivisions: z.json().nullish(),
							employment_agreement_preview_available: z.boolean().nullish(),
							eor_onboarding: z.boolean().nullish(),
							global_payroll_supported: z.boolean().nullish(),
							locked_benefits: z.string().nullish(),
							name: z.string().nullish(),
							region: z.string().nullish(),
							subregion: z.string().nullish(),
							supported_json_schemas: z.json().nullish(),
						})
						.nullish(),
					embassy_address: z.string().nullish(),
					employer_approver: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					employer_special_instructions: z.string().nullish(),
					id: reference.nullish(),
					reason: z.string().nullish(),
					requires_travel_address: z.boolean().nullish(),
					responsible_for_accommodation_cost: z.string().nullish(),
					responsible_for_meal_cost: z.string().nullish(),
					responsible_for_travel_cost: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					travel_address: z.string().nullish(),
					travel_date_end: z.string().nullish(),
					travel_date_start: z.string().nullish(),
					travel_document_number: z.string().nullish(),
					travel_reason: z.string().nullish(),
					travel_reason_details: z.string().nullish(),
					user: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const workAuthorizationsApproveOutput = z.looseObject({
	data: z
		.looseObject({
			work_authorization_request: z
				.looseObject({
					additional_information: z.string().nullish(),
					destination_country: z
						.looseObject({
							alpha_2_code: z.string().nullish(),
							code: z.string().nullish(),
							contractor_products_available: z.array(z.string()).nullish(),
							country_subdivisions: z.json().nullish(),
							employment_agreement_preview_available: z.boolean().nullish(),
							eor_onboarding: z.boolean().nullish(),
							global_payroll_supported: z.boolean().nullish(),
							locked_benefits: z.string().nullish(),
							name: z.string().nullish(),
							region: z.string().nullish(),
							subregion: z.string().nullish(),
							supported_json_schemas: z.json().nullish(),
						})
						.nullish(),
					employer_approver: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					employer_special_instructions: z.string().nullish(),
					id: reference.nullish(),
					reason: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					travel_date_end: z.string().nullish(),
					travel_date_start: z.string().nullish(),
					travel_document_number: z.string().nullish(),
					user: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					will_negotiate_or_sign_contracts: z.boolean().nullish(),
					work_location: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const travelLettersApproveOutput = z.looseObject({
	data: z
		.looseObject({
			travel_letter_request: z
				.looseObject({
					additional_information: z.string().nullish(),
					destination_country: z
						.looseObject({
							alpha_2_code: z.string().nullish(),
							code: z.string().nullish(),
							contractor_products_available: z.array(z.string()).nullish(),
							country_subdivisions: z.json().nullish(),
							employment_agreement_preview_available: z.boolean().nullish(),
							eor_onboarding: z.boolean().nullish(),
							global_payroll_supported: z.boolean().nullish(),
							locked_benefits: z.string().nullish(),
							name: z.string().nullish(),
							region: z.string().nullish(),
							subregion: z.string().nullish(),
							supported_json_schemas: z.json().nullish(),
						})
						.nullish(),
					embassy_address: z.string().nullish(),
					employer_approver: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					employer_special_instructions: z.string().nullish(),
					id: reference.nullish(),
					reason: z.string().nullish(),
					requires_travel_address: z.boolean().nullish(),
					responsible_for_accommodation_cost: z.string().nullish(),
					responsible_for_meal_cost: z.string().nullish(),
					responsible_for_travel_cost: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					travel_address: z.string().nullish(),
					travel_date_end: z.string().nullish(),
					travel_date_start: z.string().nullish(),
					travel_document_number: z.string().nullish(),
					travel_reason: z.string().nullish(),
					travel_reason_details: z.string().nullish(),
					user: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const workAuthorizationsDeclineOutput = z.looseObject({
	data: z
		.looseObject({
			work_authorization_request: z
				.looseObject({
					additional_information: z.string().nullish(),
					destination_country: z
						.looseObject({
							alpha_2_code: z.string().nullish(),
							code: z.string().nullish(),
							contractor_products_available: z.array(z.string()).nullish(),
							country_subdivisions: z.json().nullish(),
							employment_agreement_preview_available: z.boolean().nullish(),
							eor_onboarding: z.boolean().nullish(),
							global_payroll_supported: z.boolean().nullish(),
							locked_benefits: z.string().nullish(),
							name: z.string().nullish(),
							region: z.string().nullish(),
							subregion: z.string().nullish(),
							supported_json_schemas: z.json().nullish(),
						})
						.nullish(),
					employer_approver: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					employer_special_instructions: z.string().nullish(),
					id: reference.nullish(),
					reason: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					travel_date_end: z.string().nullish(),
					travel_date_start: z.string().nullish(),
					travel_document_number: z.string().nullish(),
					user: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					will_negotiate_or_sign_contracts: z.boolean().nullish(),
					work_location: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const travelLettersDeclineOutput = z.looseObject({
	data: z
		.looseObject({
			travel_letter_request: z
				.looseObject({
					additional_information: z.string().nullish(),
					destination_country: z
						.looseObject({
							alpha_2_code: z.string().nullish(),
							code: z.string().nullish(),
							contractor_products_available: z.array(z.string()).nullish(),
							country_subdivisions: z.json().nullish(),
							employment_agreement_preview_available: z.boolean().nullish(),
							eor_onboarding: z.boolean().nullish(),
							global_payroll_supported: z.boolean().nullish(),
							locked_benefits: z.string().nullish(),
							name: z.string().nullish(),
							region: z.string().nullish(),
							subregion: z.string().nullish(),
							supported_json_schemas: z.json().nullish(),
						})
						.nullish(),
					embassy_address: z.string().nullish(),
					employer_approver: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					employer_special_instructions: z.string().nullish(),
					id: reference.nullish(),
					reason: z.string().nullish(),
					requires_travel_address: z.boolean().nullish(),
					responsible_for_accommodation_cost: z.string().nullish(),
					responsible_for_meal_cost: z.string().nullish(),
					responsible_for_travel_cost: z.string().nullish(),
					status: z.string().nullish(),
					submitted_at: z.string().nullish(),
					travel_address: z.string().nullish(),
					travel_date_end: z.string().nullish(),
					travel_date_start: z.string().nullish(),
					travel_document_number: z.string().nullish(),
					travel_reason: z.string().nullish(),
					travel_reason_details: z.string().nullish(),
					user: z
						.looseObject({
							email: z.string().nullish(),
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const benefitsListOutput = z.looseObject({
	data: z
		.looseObject({
			benefit_offers_by_employment: z
				.array(
					z.looseObject({
						benefit_offers: z
							.array(
								z.looseObject({
									benefit_group: z
										.looseObject({
											id: reference.nullish(),
											name: z.string().nullish(),
											policy_end_date: z.string().nullish(),
											policy_start_date: z.string().nullish(),
										})
										.nullish(),
									benefit_tier: z
										.looseObject({
											description: z.string().nullish(),
											id: reference.nullish(),
											name: z.string().nullish(),
											providers: z
												.array(
													z
														.looseObject({
															id: reference.nullish(),
															name: z.string().nullish(),
														})
														.nullable(),
												)
												.nullish(),
										})
										.nullish(),
									benefits: z
										.array(
											z.looseObject({
												costs: z
													.looseObject({
														employee_cost: numeric.nullish(),
														employer_cost: numeric.nullish(),
													})
													.nullish(),
												coverage_end_date: z.string().nullish(),
												coverage_start_date: z.string().nullish(),
												id: reference.nullish(),
												name: z.string().nullish(),
												projected_costs: z
													.looseObject({
														employee_cost: numeric.nullish(),
														employer_cost: numeric.nullish(),
													})
													.nullish(),
												provider: z
													.looseObject({
														id: reference.nullish(),
														name: z.string().nullish(),
													})
													.nullish(),
												status: z.string().nullish(),
												type: z.string().nullish(),
											}),
										)
										.nullish(),
									costs: z
										.looseObject({
											employee_cost: numeric.nullish(),
											employer_cost: numeric.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						costs: z
							.looseObject({
								employee_cost: numeric.nullish(),
								employer_cost: numeric.nullish(),
							})
							.nullish(),
						employment: z
							.looseObject({
								country: z.json().nullish(),
								given_name: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
								surname: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			company_id: reference.nullish(),
			currency: z
				.looseObject({
					code: z.string().nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					symbol: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const benefitsListByCountryOutput = z.looseObject({
	data: z
		.looseObject({
			company_id: reference.nullish(),
			country_summaries: z
				.array(
					z.looseObject({
						country: z.json().nullish(),
						employee_stats: z
							.looseObject({
								number_of_employees_enrolled: numeric.nullish(),
								number_of_employees_offered: numeric.nullish(),
							})
							.nullish(),
						offered_benefit_groups: z
							.array(
								z.looseObject({
									benefit_group: z
										.looseObject({
											id: reference.nullish(),
											name: z.string().nullish(),
											policy_end_date: z.string().nullish(),
											policy_start_date: z.string().nullish(),
										})
										.nullish(),
									employee_stats: z
										.looseObject({
											number_of_employees_enrolled: numeric.nullish(),
											number_of_employees_offered: numeric.nullish(),
										})
										.nullish(),
									offered_benefit_tiers: z
										.array(
											z.looseObject({
												benefit_tier: z
													.looseObject({
														description: z.string().nullish(),
														id: reference.nullish(),
														name: z.string().nullish(),
														providers: z
															.array(
																z
																	.looseObject({
																		id: reference.nullish(),
																		name: z.string().nullish(),
																	})
																	.nullable(),
															)
															.nullish(),
													})
													.nullish(),
												employee_stats: z
													.looseObject({
														number_of_employees_enrolled: numeric.nullish(),
														number_of_employees_offered: numeric.nullish(),
													})
													.nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const benefitsListRenewalsOutput = z.looseObject({
	data: z
		.looseObject({
			benefit_renewal_requests: z
				.array(
					z.looseObject({
						benefit_group: z
							.looseObject({
								country_code: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						benefit_renewal_response: z
							.looseObject({
								benefit_tier: z
									.looseObject({
										description: z.string().nullish(),
										display_cost: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								updated_at: z.string().nullish(),
							})
							.nullish(),
						coverage_end_date: z.string().nullish(),
						coverage_start_date: z.string().nullish(),
						current_benefit_tier: z
							.looseObject({
								description: z.string().nullish(),
								display_cost: z.string().nullish(),
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						id: reference.nullish(),
						number_of_affected_employees: numeric.nullish(),
						renewal_selection_end_date: z.string().nullish(),
						renewal_selection_instructions: z.string().nullish(),
						renewal_selection_start_date: z.string().nullish(),
					}),
				)
				.nullish(),
			current_page: numeric.nullish(),
			total_count: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const costCalculatorListCountriesOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			availability: z.string().nullish(),
			child_regions: z.json().nullish(),
			code: z.string().nullish(),
			currency: z
				.looseObject({
					code: z.string().nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					symbol: z.string().nullish(),
				})
				.nullish(),
			has_additional_fields: z.boolean().nullish(),
			name: z.string().nullish(),
			original_country_slug: z.string().nullish(),
			region_slug: z.string().nullish(),
		}),
	),
});
const costCalculatorEstimateOutput = z.looseObject({
	data: z
		.looseObject({
			employments: z
				.array(
					z.looseObject({
						country: z.json().nullish(),
						country_benefits_details_url: z.string().nullish(),
						country_guide_url: z.string().nullish(),
						employer_currency_costs: z
							.looseObject({
								annual_benefits_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								annual_benefits_total: numeric.nullish(),
								annual_contributions_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								annual_contributions_total: numeric.nullish(),
								annual_gross_salary: numeric.nullish(),
								annual_indirect_tax: numeric.nullish(),
								annual_management_fee: numeric.nullish(),
								annual_total: numeric.nullish(),
								currency: z
									.looseObject({
										code: z.string().nullish(),
										name: z.string().nullish(),
										slug: z.string().nullish(),
										symbol: z.string().nullish(),
									})
									.nullish(),
								discount: z
									.looseObject({
										annual_amount: numeric.nullish(),
										monthly_amount: numeric.nullish(),
										months: numeric.nullish(),
										text: z.string().nullish(),
									})
									.nullish(),
								extra_statutory_payments_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								extra_statutory_payments_total: numeric.nullish(),
								fringe_benefits_tax_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								fringe_benefits_tax_total: numeric.nullish(),
								monthly_benefits_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								monthly_benefits_total: numeric.nullish(),
								monthly_contributions_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								monthly_contributions_total: numeric.nullish(),
								monthly_fringe_benefits_tax_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								monthly_fringe_benefits_tax_total: numeric.nullish(),
								monthly_gross_salary: numeric.nullish(),
								monthly_indirect_tax: numeric.nullish(),
								monthly_management_fee: numeric.nullish(),
								monthly_tce: numeric.nullish(),
								monthly_total: numeric.nullish(),
							})
							.nullish(),
						has_extra_statutory_payment: z.boolean().nullish(),
						has_fringe_benefits_tax: z.boolean().nullish(),
						indirect_tax_summary: z
							.looseObject({
								description: z.string().nullish(),
								estimate: z.string().nullish(),
								guide_url: z.string().nullish(),
							})
							.nullish(),
						minimum_onboarding_time: numeric.nullish(),
						region: z
							.looseObject({
								child_regions: z.json().nullish(),
								code: z.string().nullish(),
								name: z.string().nullish(),
								slug: z.string().nullish(),
								status: z.string().nullish(),
							})
							.nullish(),
						regional_currency_costs: z
							.looseObject({
								annual_benefits_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								annual_benefits_total: numeric.nullish(),
								annual_contributions_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								annual_contributions_total: numeric.nullish(),
								annual_gross_salary: numeric.nullish(),
								annual_indirect_tax: numeric.nullish(),
								annual_management_fee: numeric.nullish(),
								annual_total: numeric.nullish(),
								currency: z
									.looseObject({
										code: z.string().nullish(),
										name: z.string().nullish(),
										slug: z.string().nullish(),
										symbol: z.string().nullish(),
									})
									.nullish(),
								discount: z
									.looseObject({
										annual_amount: numeric.nullish(),
										monthly_amount: numeric.nullish(),
										months: numeric.nullish(),
										text: z.string().nullish(),
									})
									.nullish(),
								extra_statutory_payments_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								extra_statutory_payments_total: numeric.nullish(),
								fringe_benefits_tax_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								fringe_benefits_tax_total: numeric.nullish(),
								monthly_benefits_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								monthly_benefits_total: numeric.nullish(),
								monthly_contributions_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								monthly_contributions_total: numeric.nullish(),
								monthly_fringe_benefits_tax_breakdown: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											description: z.string().nullish(),
											name: z.string().nullish(),
											zendesk_article_id: reference.nullish(),
											zendesk_article_url: z.string().nullish(),
										}),
									)
									.nullish(),
								monthly_fringe_benefits_tax_total: numeric.nullish(),
								monthly_gross_salary: numeric.nullish(),
								monthly_indirect_tax: numeric.nullish(),
								monthly_management_fee: numeric.nullish(),
								monthly_tce: numeric.nullish(),
								monthly_total: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const currenciesConvertOutput = z.looseObject({
	data: z
		.looseObject({
			conversion_data: z
				.looseObject({
					exchange_rate: numeric.nullish(),
					source_amount: numeric.nullish(),
					source_currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
					target_amount: numeric.nullish(),
					target_currency: z
						.looseObject({
							code: z.string().nullish(),
							name: z.string().nullish(),
							symbol: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const webhookEndpointsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			signing_key: z.string().nullish(),
			subscribe_to_all_events: z.boolean().nullish(),
			subscribed_events: z.array(z.string()).nullish(),
			url: z.string().nullish(),
		}),
	),
});
const webhookEndpointsCreateOutput = z.looseObject({
	data: z
		.looseObject({
			webhook_callback: z
				.looseObject({
					id: reference.nullish(),
					signing_key: z.string().nullish(),
					subscribe_to_all_events: z.boolean().nullish(),
					subscribed_events: z.array(z.string()).nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const webhookEndpointsDeleteOutput = z.looseObject({
	data: z.looseObject({ status: z.string().nullish() }).nullish(),
});
export const remotecomEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'companies.list': typeof companiesListOutput;
	'companies.get': typeof companiesGetOutput;
	'companies.listLegalEntities': typeof companiesListLegalEntitiesOutput;
	'companies.listActions': typeof companiesListActionsOutput;
	'companies.getComplianceProfile': typeof companiesGetComplianceProfileOutput;
	'companies.listPayCodes': typeof companiesListPayCodesOutput;
	'departments.list': typeof departmentsListOutput;
	'departments.create': typeof departmentsCreateOutput;
	'managers.list': typeof managersListOutput;
	'managers.get': typeof managersGetOutput;
	'managers.invite': typeof managersInviteOutput;
	'managers.delete': typeof managersDeleteOutput;
	'employments.list': typeof employmentsListOutput;
	'employments.get': typeof employmentsGetOutput;
	'employments.reveal': typeof employmentsRevealOutput;
	'employments.create': typeof employmentsCreateOutput;
	'employments.update': typeof employmentsUpdateOutput;
	'employments.invite': typeof employmentsInviteOutput;
	'employments.cancelOnboarding': typeof employmentsCancelOnboardingOutput;
	'employments.listOnboardingSteps': typeof employmentsListOnboardingStepsOutput;
	'employments.getJob': typeof employmentsGetJobOutput;
	'employments.listContractDocuments': typeof employmentsListContractDocumentsOutput;
	'employments.listFiles': typeof employmentsListFilesOutput;
	'employments.listContracts': typeof employmentsListContractsOutput;
	'employments.listCustomFields': typeof employmentsListCustomFieldsOutput;
	'files.download': typeof filesDownloadOutput;
	'customFields.list': typeof customFieldsListOutput;
	'customFields.setValue': typeof customFieldsSetValueOutput;
	'countries.list': typeof countriesListOutput;
	'countries.getForm': typeof countriesGetFormOutput;
	'countries.listHolidays': typeof countriesListHolidaysOutput;
	'helpArticles.get': typeof helpArticlesGetOutput;
	'timeOff.list': typeof timeOffListOutput;
	'timeOff.get': typeof timeOffGetOutput;
	'timeOff.listTypes': typeof timeOffListTypesOutput;
	'timeOff.getPolicies': typeof timeOffGetPoliciesOutput;
	'timeOff.getBalances': typeof timeOffGetBalancesOutput;
	'timeOff.create': typeof timeOffCreateOutput;
	'timeOff.update': typeof timeOffUpdateOutput;
	'timeOff.approve': typeof timeOffApproveOutput;
	'timeOff.decline': typeof timeOffDeclineOutput;
	'timeOff.cancel': typeof timeOffCancelOutput;
	'timeOff.approveCancellation': typeof timeOffApproveCancellationOutput;
	'timeOff.declineCancellation': typeof timeOffDeclineCancellationOutput;
	'timesheets.list': typeof timesheetsListOutput;
	'timesheets.get': typeof timesheetsGetOutput;
	'timesheets.approve': typeof timesheetsApproveOutput;
	'timesheets.sendBack': typeof timesheetsSendBackOutput;
	'expenses.list': typeof expensesListOutput;
	'expenses.get': typeof expensesGetOutput;
	'expenses.listCategories': typeof expensesListCategoriesOutput;
	'expenses.downloadReceipt': typeof expensesDownloadReceiptOutput;
	'expenses.create': typeof expensesCreateOutput;
	'expenses.approve': typeof expensesApproveOutput;
	'expenses.decline': typeof expensesDeclineOutput;
	'incentives.list': typeof incentivesListOutput;
	'incentives.get': typeof incentivesGetOutput;
	'incentives.create': typeof incentivesCreateOutput;
	'incentives.update': typeof incentivesUpdateOutput;
	'incentives.delete': typeof incentivesDeleteOutput;
	'recurringIncentives.list': typeof recurringIncentivesListOutput;
	'recurringIncentives.create': typeof recurringIncentivesCreateOutput;
	'recurringIncentives.delete': typeof recurringIncentivesDeleteOutput;
	'payItems.list': typeof payItemsListOutput;
	'payItems.createMany': typeof payItemsCreateManyOutput;
	'payItems.update': typeof payItemsUpdateOutput;
	'payItems.delete': typeof payItemsDeleteOutput;
	'payrollRuns.list': typeof payrollRunsListOutput;
	'payrollRuns.get': typeof payrollRunsGetOutput;
	'payrollRuns.listEmployeeDetails': typeof payrollRunsListEmployeeDetailsOutput;
	'payrollRuns.listCalendars': typeof payrollRunsListCalendarsOutput;
	'payslips.list': typeof payslipsListOutput;
	'payslips.download': typeof payslipsDownloadOutput;
	'billing.list': typeof billingListOutput;
	'billing.get': typeof billingGetOutput;
	'billing.getBreakdown': typeof billingGetBreakdownOutput;
	'billing.download': typeof billingDownloadOutput;
	'contractorInvoices.list': typeof contractorInvoicesListOutput;
	'contractorInvoices.get': typeof contractorInvoicesGetOutput;
	'invoiceSchedules.list': typeof invoiceSchedulesListOutput;
	'invoiceSchedules.get': typeof invoiceSchedulesGetOutput;
	'invoiceSchedules.create': typeof invoiceSchedulesCreateOutput;
	'invoiceSchedules.update': typeof invoiceSchedulesUpdateOutput;
	'contractors.listRates': typeof contractorsListRatesOutput;
	'contractors.listCurrencies': typeof contractorsListCurrenciesOutput;
	'contractors.deactivate': typeof contractorsDeactivateOutput;
	'contractors.activate': typeof contractorsActivateOutput;
	'contractorTerminations.list': typeof contractorTerminationsListOutput;
	'contractorTerminations.create': typeof contractorTerminationsCreateOutput;
	'projects.list': typeof projectsListOutput;
	'projects.get': typeof projectsGetOutput;
	'projects.create': typeof projectsCreateOutput;
	'projects.update': typeof projectsUpdateOutput;
	'offboardings.list': typeof offboardingsListOutput;
	'offboardings.get': typeof offboardingsGetOutput;
	'offboardings.create': typeof offboardingsCreateOutput;
	'resignations.get': typeof resignationsGetOutput;
	'resignations.answer': typeof resignationsAnswerOutput;
	'resignations.answerBeforeStart': typeof resignationsAnswerBeforeStartOutput;
	'contractAmendments.list': typeof contractAmendmentsListOutput;
	'contractAmendments.get': typeof contractAmendmentsGetOutput;
	'contractAmendments.getForm': typeof contractAmendmentsGetFormOutput;
	'contractAmendments.check': typeof contractAmendmentsCheckOutput;
	'contractAmendments.create': typeof contractAmendmentsCreateOutput;
	'probation.extend': typeof probationExtendOutput;
	'probation.complete': typeof probationCompleteOutput;
	'workAuthorizations.list': typeof workAuthorizationsListOutput;
	'workAuthorizations.get': typeof workAuthorizationsGetOutput;
	'travelLetters.list': typeof travelLettersListOutput;
	'travelLetters.get': typeof travelLettersGetOutput;
	'workAuthorizations.approve': typeof workAuthorizationsApproveOutput;
	'travelLetters.approve': typeof travelLettersApproveOutput;
	'workAuthorizations.decline': typeof workAuthorizationsDeclineOutput;
	'travelLetters.decline': typeof travelLettersDeclineOutput;
	'benefits.list': typeof benefitsListOutput;
	'benefits.listByCountry': typeof benefitsListByCountryOutput;
	'benefits.listRenewals': typeof benefitsListRenewalsOutput;
	'costCalculator.listCountries': typeof costCalculatorListCountriesOutput;
	'costCalculator.estimate': typeof costCalculatorEstimateOutput;
	'currencies.convert': typeof currenciesConvertOutput;
	'webhookEndpoints.list': typeof webhookEndpointsListOutput;
	'webhookEndpoints.create': typeof webhookEndpointsCreateOutput;
	'webhookEndpoints.delete': typeof webhookEndpointsDeleteOutput;
} = {
	'account.get': accountGetOutput,
	'companies.list': companiesListOutput,
	'companies.get': companiesGetOutput,
	'companies.listLegalEntities': companiesListLegalEntitiesOutput,
	'companies.listActions': companiesListActionsOutput,
	'companies.getComplianceProfile': companiesGetComplianceProfileOutput,
	'companies.listPayCodes': companiesListPayCodesOutput,
	'departments.list': departmentsListOutput,
	'departments.create': departmentsCreateOutput,
	'managers.list': managersListOutput,
	'managers.get': managersGetOutput,
	'managers.invite': managersInviteOutput,
	'managers.delete': managersDeleteOutput,
	'employments.list': employmentsListOutput,
	'employments.get': employmentsGetOutput,
	'employments.reveal': employmentsRevealOutput,
	'employments.create': employmentsCreateOutput,
	'employments.update': employmentsUpdateOutput,
	'employments.invite': employmentsInviteOutput,
	'employments.cancelOnboarding': employmentsCancelOnboardingOutput,
	'employments.listOnboardingSteps': employmentsListOnboardingStepsOutput,
	'employments.getJob': employmentsGetJobOutput,
	'employments.listContractDocuments': employmentsListContractDocumentsOutput,
	'employments.listFiles': employmentsListFilesOutput,
	'employments.listContracts': employmentsListContractsOutput,
	'employments.listCustomFields': employmentsListCustomFieldsOutput,
	'files.download': filesDownloadOutput,
	'customFields.list': customFieldsListOutput,
	'customFields.setValue': customFieldsSetValueOutput,
	'countries.list': countriesListOutput,
	'countries.getForm': countriesGetFormOutput,
	'countries.listHolidays': countriesListHolidaysOutput,
	'helpArticles.get': helpArticlesGetOutput,
	'timeOff.list': timeOffListOutput,
	'timeOff.get': timeOffGetOutput,
	'timeOff.listTypes': timeOffListTypesOutput,
	'timeOff.getPolicies': timeOffGetPoliciesOutput,
	'timeOff.getBalances': timeOffGetBalancesOutput,
	'timeOff.create': timeOffCreateOutput,
	'timeOff.update': timeOffUpdateOutput,
	'timeOff.approve': timeOffApproveOutput,
	'timeOff.decline': timeOffDeclineOutput,
	'timeOff.cancel': timeOffCancelOutput,
	'timeOff.approveCancellation': timeOffApproveCancellationOutput,
	'timeOff.declineCancellation': timeOffDeclineCancellationOutput,
	'timesheets.list': timesheetsListOutput,
	'timesheets.get': timesheetsGetOutput,
	'timesheets.approve': timesheetsApproveOutput,
	'timesheets.sendBack': timesheetsSendBackOutput,
	'expenses.list': expensesListOutput,
	'expenses.get': expensesGetOutput,
	'expenses.listCategories': expensesListCategoriesOutput,
	'expenses.downloadReceipt': expensesDownloadReceiptOutput,
	'expenses.create': expensesCreateOutput,
	'expenses.approve': expensesApproveOutput,
	'expenses.decline': expensesDeclineOutput,
	'incentives.list': incentivesListOutput,
	'incentives.get': incentivesGetOutput,
	'incentives.create': incentivesCreateOutput,
	'incentives.update': incentivesUpdateOutput,
	'incentives.delete': incentivesDeleteOutput,
	'recurringIncentives.list': recurringIncentivesListOutput,
	'recurringIncentives.create': recurringIncentivesCreateOutput,
	'recurringIncentives.delete': recurringIncentivesDeleteOutput,
	'payItems.list': payItemsListOutput,
	'payItems.createMany': payItemsCreateManyOutput,
	'payItems.update': payItemsUpdateOutput,
	'payItems.delete': payItemsDeleteOutput,
	'payrollRuns.list': payrollRunsListOutput,
	'payrollRuns.get': payrollRunsGetOutput,
	'payrollRuns.listEmployeeDetails': payrollRunsListEmployeeDetailsOutput,
	'payrollRuns.listCalendars': payrollRunsListCalendarsOutput,
	'payslips.list': payslipsListOutput,
	'payslips.download': payslipsDownloadOutput,
	'billing.list': billingListOutput,
	'billing.get': billingGetOutput,
	'billing.getBreakdown': billingGetBreakdownOutput,
	'billing.download': billingDownloadOutput,
	'contractorInvoices.list': contractorInvoicesListOutput,
	'contractorInvoices.get': contractorInvoicesGetOutput,
	'invoiceSchedules.list': invoiceSchedulesListOutput,
	'invoiceSchedules.get': invoiceSchedulesGetOutput,
	'invoiceSchedules.create': invoiceSchedulesCreateOutput,
	'invoiceSchedules.update': invoiceSchedulesUpdateOutput,
	'contractors.listRates': contractorsListRatesOutput,
	'contractors.listCurrencies': contractorsListCurrenciesOutput,
	'contractors.deactivate': contractorsDeactivateOutput,
	'contractors.activate': contractorsActivateOutput,
	'contractorTerminations.list': contractorTerminationsListOutput,
	'contractorTerminations.create': contractorTerminationsCreateOutput,
	'projects.list': projectsListOutput,
	'projects.get': projectsGetOutput,
	'projects.create': projectsCreateOutput,
	'projects.update': projectsUpdateOutput,
	'offboardings.list': offboardingsListOutput,
	'offboardings.get': offboardingsGetOutput,
	'offboardings.create': offboardingsCreateOutput,
	'resignations.get': resignationsGetOutput,
	'resignations.answer': resignationsAnswerOutput,
	'resignations.answerBeforeStart': resignationsAnswerBeforeStartOutput,
	'contractAmendments.list': contractAmendmentsListOutput,
	'contractAmendments.get': contractAmendmentsGetOutput,
	'contractAmendments.getForm': contractAmendmentsGetFormOutput,
	'contractAmendments.check': contractAmendmentsCheckOutput,
	'contractAmendments.create': contractAmendmentsCreateOutput,
	'probation.extend': probationExtendOutput,
	'probation.complete': probationCompleteOutput,
	'workAuthorizations.list': workAuthorizationsListOutput,
	'workAuthorizations.get': workAuthorizationsGetOutput,
	'travelLetters.list': travelLettersListOutput,
	'travelLetters.get': travelLettersGetOutput,
	'workAuthorizations.approve': workAuthorizationsApproveOutput,
	'travelLetters.approve': travelLettersApproveOutput,
	'workAuthorizations.decline': workAuthorizationsDeclineOutput,
	'travelLetters.decline': travelLettersDeclineOutput,
	'benefits.list': benefitsListOutput,
	'benefits.listByCountry': benefitsListByCountryOutput,
	'benefits.listRenewals': benefitsListRenewalsOutput,
	'costCalculator.listCountries': costCalculatorListCountriesOutput,
	'costCalculator.estimate': costCalculatorEstimateOutput,
	'currencies.convert': currenciesConvertOutput,
	'webhookEndpoints.list': webhookEndpointsListOutput,
	'webhookEndpoints.create': webhookEndpointsCreateOutput,
	'webhookEndpoints.delete': webhookEndpointsDeleteOutput,
};
