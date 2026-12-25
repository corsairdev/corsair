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
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// freee books whole yen. 0 would book nothing.
const yen = z.number().int().min(1).describe('In yen, more than 0.');
const signed = z
	.number()
	.int()
	.refine((v) => v !== 0, 'The amount cannot be 0');
const label = z.number().int().min(1).optional();
const labels = {
	item_id: label,
	section_id: label,
	tag_ids: z.array(z.number().int()).optional(),
	segment_1_tag_id: label,
	segment_2_tag_id: label,
	segment_3_tag_id: label,
};
const dealLine = z.strictObject({
	account_item_id: z.number().int().min(1),
	amount: signed.describe(
		'In yen, tax included. The sign and the side of the bank line decide debit or credit.',
	),
	tax_code: z.number().int().optional(),
	vat: z.number().int().optional(),
	description: z.string().optional(),
	partner_id: label,
	...labels,
});

const accountGetInput = z.strictObject({
	companies: z.literal(true).optional(),
});
const accountGetCapabilitiesInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
});
const usersListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(3000)
		.optional()
		.describe('How many to return, at most 3000. The default is 50.'),
});
const companiesListInput = z.strictObject({});
const companiesGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	details: z.literal(true).optional(),
});
const taxesListInput = z.strictObject({
	company_id: segment.describe('The company, from companies.list.'),
	display_category: z
		.enum([
			'tax_5',
			'tax_8',
			'tax_r8',
			'tax_10',
			'tax_5_e80',
			'tax_5_e70',
			'tax_5_e50',
			'tax_5_e30',
			'tax_8_e80',
			'tax_8_e70',
			'tax_8_e50',
			'tax_8_e30',
			'tax_r8_e80',
			'tax_r8_e70',
			'tax_r8_e50',
			'tax_r8_e30',
			'tax_10_e80',
			'tax_10_e70',
			'tax_10_e50',
			'tax_10_e30',
		])
		.optional()
		.describe('Only the taxes of this rate.'),
	available: z
		.boolean()
		.optional()
		.describe('false hides it from the suggestions in freee.'),
});
const formOptionsGetInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	includes: z
		.literal('account_item')
		.describe('freee returns nothing without it.'),
});
const partnersListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	start_update_date: day.optional().describe('Changed on or after this day.'),
	end_update_date: day.optional().describe('Changed on or before this day.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(3000)
		.optional()
		.describe('How many to return, at most 3000. The default is 50.'),
	keyword: z
		.string()
		.optional()
		.describe('Part of the name, the shortcut or the code.'),
});
const partnersGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const partnersCreateInput = z.strictObject({
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		name: z.string().min(1).max(255).describe('Must be unique in the company.'),
		code: z
			.string()
			.optional()
			.describe(
				'Only if the company has codes turned on for this list in freee. Letters, digits, hyphens and underscores.',
			),
		shortcut1: z.string().max(255).optional().describe('A search word.'),
		shortcut2: z.string().max(255).optional().describe('A second search word.'),
		org_code: z
			.union([z.literal(1), z.literal(2)])
			.nullable()
			.optional()
			.describe('1 is a corporation, 2 is a person.'),
		country_code: z
			.enum(['JP', 'ZZ'])
			.optional()
			.describe('JP or ZZ for abroad. JP if you leave it out.'),
		long_name: z
			.string()
			.max(255)
			.optional()
			.describe('The official name, printed on documents.'),
		name_kana: z
			.string()
			.max(255)
			.optional()
			.describe('The name in full-width katakana.'),
		default_title: z
			.string()
			.optional()
			.describe('The title after the name on documents: 御中, 様 or a space.'),
		phone: z.string().optional(),
		contact_name: z
			.string()
			.max(255)
			.optional()
			.describe('The contact person.'),
		email: email.optional(),
		payer_walletable_id: identifier
			.nullable()
			.optional()
			.describe('The bank account that pays them, for bulk transfer files.'),
		transfer_fee_handling_side: z
			.enum(['payer', 'payee'])
			.optional()
			.describe(
				'Who pays the transfer fee: payer is you, payee is them. payer if you leave it out.',
			),
		qualified_invoice_issuer: z
			.boolean()
			.optional()
			.describe(
				'Whether they are a qualified invoice issuer. The default is false.',
			),
		invoice_registration_number: z
			.string()
			.min(13)
			.max(14)
			.nullable()
			.optional()
			.describe(
				'The registration number of a qualified invoice issuer: T and 13 digits.',
			),
		address_attributes: z
			.strictObject({
				zipcode: z.string().max(8).optional().describe('Such as 100-0005.'),
				prefecture_code: z
					.number()
					.int()
					.min(-1)
					.max(46)
					.optional()
					.describe(
						'0 is Hokkaido, then 1 to 46 in the official order. -1 means none.',
					),
				street_name1: z
					.string()
					.max(255)
					.optional()
					.describe('City, street and number.'),
				street_name2: z
					.string()
					.max(255)
					.optional()
					.describe('Building and room.'),
			})
			.optional(),
		partner_doc_setting_attributes: z
			.strictObject({
				sending_method: z
					.enum([
						'email',
						'posting',
						'email_and_posting',
						'pdf_delivery',
						'pdf_delivery_and_posting',
					])
					.nullable()
					.optional()
					.describe('How invoices go to them. null means none.'),
			})
			.optional(),
		payment_term_attributes: z
			.strictObject({
				cutoff_day: z
					.number()
					.int()
					.min(1)
					.max(32)
					.optional()
					.describe('Closing day, 1 to 31. 32 is the last day of the month.'),
				additional_months: z
					.number()
					.int()
					.min(0)
					.max(6)
					.optional()
					.describe('Months after the closing day. 0 is the same month.'),
				fixed_day: z
					.number()
					.int()
					.min(1)
					.max(32)
					.optional()
					.describe('Payment day, 1 to 31. 32 is the last day of the month.'),
			})
			.optional()
			.describe(
				'When you pay them. Send cutoff_day, additional_months and fixed_day together.',
			),
		invoice_payment_term_attributes: z
			.strictObject({
				cutoff_day: z
					.number()
					.int()
					.min(1)
					.max(32)
					.optional()
					.describe('Closing day, 1 to 31. 32 is the last day of the month.'),
				additional_months: z
					.number()
					.int()
					.min(0)
					.max(6)
					.optional()
					.describe('Months after the closing day. 0 is the same month.'),
				fixed_day: z
					.number()
					.int()
					.min(1)
					.max(32)
					.optional()
					.describe('Payment day, 1 to 31. 32 is the last day of the month.'),
			})
			.optional()
			.describe(
				'When they pay you. Send cutoff_day, additional_months and fixed_day together.',
			),
	}),
});
const partnersUpdateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		name: z.string().min(1).max(255).describe('Must be unique in the company.'),
		available: z
			.boolean()
			.optional()
			.describe('false hides it from the suggestions in freee.'),
		shortcut1: z.string().max(255).optional().describe('A search word.'),
		shortcut2: z.string().max(255).optional().describe('A second search word.'),
		org_code: z
			.union([z.literal(1), z.literal(2)])
			.nullable()
			.optional()
			.describe('1 is a corporation, 2 is a person.'),
		country_code: z
			.enum(['JP', 'ZZ'])
			.describe('JP or ZZ for abroad. JP if you leave it out.'),
		long_name: z
			.string()
			.max(255)
			.optional()
			.describe('The official name, printed on documents.'),
		name_kana: z
			.string()
			.max(255)
			.optional()
			.describe('The name in full-width katakana.'),
		default_title: z
			.string()
			.optional()
			.describe('The title after the name on documents: 御中, 様 or a space.'),
		phone: z.string().optional(),
		contact_name: z
			.string()
			.max(255)
			.optional()
			.describe('The contact person.'),
		email: email.optional(),
		payer_walletable_id: identifier
			.nullable()
			.optional()
			.describe('The bank account that pays them, for bulk transfer files.'),
		transfer_fee_handling_side: z
			.enum(['payer', 'payee'])
			.describe(
				'Who pays the transfer fee: payer is you, payee is them. payer if you leave it out.',
			),
		qualified_invoice_issuer: z
			.boolean()
			.optional()
			.describe('Whether they are a qualified invoice issuer.'),
		invoice_registration_number: z
			.string()
			.min(13)
			.max(14)
			.nullable()
			.optional()
			.describe(
				'The registration number of a qualified invoice issuer: T and 13 digits.',
			),
		address_attributes: z
			.strictObject({
				zipcode: z.string().max(8).optional().describe('Such as 100-0005.'),
				prefecture_code: z
					.number()
					.int()
					.min(-1)
					.max(46)
					.optional()
					.describe(
						'0 is Hokkaido, then 1 to 46 in the official order. -1 means none.',
					),
				street_name1: z
					.string()
					.max(255)
					.optional()
					.describe('City, street and number.'),
				street_name2: z
					.string()
					.max(255)
					.optional()
					.describe('Building and room.'),
			})
			.optional(),
		partner_doc_setting_attributes: z
			.strictObject({
				sending_method: z
					.enum([
						'email',
						'posting',
						'email_and_posting',
						'pdf_delivery',
						'pdf_delivery_and_posting',
					])
					.nullable()
					.optional()
					.describe('How invoices go to them. null means none.'),
			})
			.optional(),
		payment_term_attributes: z
			.strictObject({
				cutoff_day: z
					.number()
					.int()
					.min(1)
					.max(32)
					.optional()
					.describe('Closing day, 1 to 31. 32 is the last day of the month.'),
				additional_months: z
					.number()
					.int()
					.min(0)
					.max(6)
					.optional()
					.describe('Months after the closing day. 0 is the same month.'),
				fixed_day: z
					.number()
					.int()
					.min(1)
					.max(32)
					.optional()
					.describe('Payment day, 1 to 31. 32 is the last day of the month.'),
			})
			.nullable()
			.optional()
			.describe(
				'When you pay them. Send cutoff_day, additional_months and fixed_day together.',
			),
		invoice_payment_term_attributes: z
			.strictObject({
				cutoff_day: z
					.number()
					.int()
					.min(1)
					.max(32)
					.optional()
					.describe('Closing day, 1 to 31. 32 is the last day of the month.'),
				additional_months: z
					.number()
					.int()
					.min(0)
					.max(6)
					.optional()
					.describe('Months after the closing day. 0 is the same month.'),
				fixed_day: z
					.number()
					.int()
					.min(1)
					.max(32)
					.optional()
					.describe('Payment day, 1 to 31. 32 is the last day of the month.'),
			})
			.nullable()
			.optional()
			.describe(
				'When they pay you. Send cutoff_day, additional_months and fixed_day together.',
			),
	}),
});
const partnersDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const accountItemsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	base_date: day.optional().describe('Take the tax rates of this day.'),
	start_update_date: day.optional().describe('Changed on or after this day.'),
	end_update_date: day.optional().describe('Changed on or before this day.'),
	keyword: z
		.string()
		.max(255)
		.optional()
		.describe('Part of the name, the shortcut or the code.'),
});
const accountItemsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const accountItemsCreateInput = z.strictObject({
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		account_item: z.strictObject({
			name: z
				.string()
				.min(1)
				.max(30)
				.describe('Must be unique in the company.'),
			shortcut: z.string().max(20).optional(),
			shortcut_num: z.string().max(20).optional(),
			code: z
				.string()
				.max(20)
				.optional()
				.describe(
					'Only if the company has codes turned on for this list in freee. Letters, digits, hyphens and underscores.',
				),
			tax_code: z.number().int().min(0).describe('From taxes.list.'),
			group_name: z.string().min(1),
			account_category_id: identifier,
			corresponding_income_id: identifier,
			corresponding_expense_id: identifier,
			accumulated_dep_account_item_id: identifier.optional(),
			searchable: z.number().int().min(2).max(3).optional(),
			items: z
				.array(
					z.strictObject({
						id: identifier
							.optional()
							.describe(
								'The ID of a line that exists. A line without it is new.',
							),
					}),
				)
				.optional(),
			partners: z
				.array(
					z.strictObject({
						id: identifier
							.optional()
							.describe(
								'The ID of a line that exists. A line without it is new.',
							),
					}),
				)
				.optional(),
		}),
	}),
});
const itemsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	start_update_date: day.optional().describe('Changed on or after this day.'),
	end_update_date: day.optional().describe('Changed on or before this day.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(3000)
		.optional()
		.describe('How many to return, at most 3000. The default is 50.'),
});
const itemsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const itemsCreateInput = z.strictObject({
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		name: z.string().min(1).max(30).describe('Must be unique in the company.'),
		shortcut1: z.string().max(20).optional().describe('A search word.'),
		shortcut2: z.string().max(20).optional().describe('A second search word.'),
		code: z
			.string()
			.max(20)
			.optional()
			.describe(
				'Only if the company has codes turned on for this list in freee. Letters, digits, hyphens and underscores.',
			),
	}),
});
const sectionsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	start_update_date: day.optional().describe('Changed on or after this day.'),
	end_update_date: day.optional().describe('Changed on or before this day.'),
});
const sectionsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const sectionsCreateInput = z.strictObject({
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		name: z.string().min(1).max(30).describe('Must be unique in the company.'),
		long_name: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The official name, printed on documents.'),
		shortcut1: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('A search word.'),
		shortcut2: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('A second search word.'),
		code: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe(
				'Only if the company has codes turned on for this list in freee. Letters, digits, hyphens and underscores.',
			),
		parent_id: identifier.nullable().optional(),
	}),
});
const tagsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	start_update_date: day.optional().describe('Changed on or after this day.'),
	end_update_date: day.optional().describe('Changed on or before this day.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(3000)
		.optional()
		.describe('How many to return, at most 3000. The default is 50.'),
});
const tagsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const tagsCreateInput = z.strictObject({
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		name: z.string().min(1).max(30).describe('Must be unique in the company.'),
		shortcut1: z.string().max(20).optional().describe('A search word.'),
		shortcut2: z.string().max(20).optional().describe('A second search word.'),
	}),
});
const itemsUpdateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: z.number().int().min(1),
		name: z.string().min(1),
		shortcut1: z.string().max(20).nullable(),
		shortcut2: z.string().max(20).nullable(),
		code: z.string().max(20).nullable(),
	}),
});
const sectionsUpdateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: z.number().int().min(1),
		name: z.string().min(1),
		shortcut1: z.string().max(20).nullable(),
		shortcut2: z.string().max(20).nullable(),
		code: z.string().max(20).nullable(),
		long_name: z.string().nullable().optional(),
		parent_id: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The section above. null means none.'),
	}),
});
const tagsUpdateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: z.number().int().min(1),
		name: z.string().min(1),
		shortcut1: z.string().max(20).nullable(),
		shortcut2: z.string().max(20).nullable(),
	}),
});
const itemsDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const sectionsDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const tagsDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const segmentTagsListInput = z.strictObject({
	segment_id: z
		.union([z.literal(1), z.literal(2), z.literal(3)])
		.describe('Which of the three segments. Not every plan has them.'),
	company_id: identifier.describe('The company, from companies.list.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('How many to return, at most 500. The default is 20.'),
	start_update_date: day.optional().describe('Changed on or after this day.'),
	end_update_date: day.optional().describe('Changed on or before this day.'),
});
const segmentTagsCreateInput = z.strictObject({
	segment_id: z
		.union([z.literal(1), z.literal(2), z.literal(3)])
		.describe('Which of the three segments. Not every plan has them.'),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		name: z.string().min(1).max(100).describe('Must be unique in the company.'),
		description: z.string().max(30).nullable().optional().describe('A note.'),
		shortcut1: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('A search word.'),
		shortcut2: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('A second search word.'),
		code: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe(
				'Only if the company has codes turned on for this list in freee. Letters, digits, hyphens and underscores.',
			),
	}),
});
const dealsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	partner_id: identifier.optional().describe('From partners.list.'),
	account_item_id: identifier.optional().describe('From accountItems.list.'),
	partner_code: z
		.string()
		.optional()
		.describe('Instead of partner_id, if the company uses codes.'),
	status: z
		.enum(['unsettled', 'settled'])
		.optional()
		.describe('Only this status.'),
	type: z
		.enum(['income', 'expense'])
		.optional()
		.describe('income is money in, expense is money out.'),
	start_issue_date: day.optional().describe('From this day.'),
	end_issue_date: day.optional().describe('Until this day.'),
	start_due_date: day.optional().describe('Due from this day.'),
	end_due_date: day.optional().describe('Due until this day.'),
	start_renew_date: day.optional().describe('Changed from this day.'),
	end_renew_date: day.optional().describe('Changed until this day.'),
	min_due_amount: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('At least this much is still open, in yen.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many to return, at most 100. The default is 20.'),
	accruals: z
		.enum(['without', 'with'])
		.optional()
		.describe('with also returns receivable and payable lines.'),
});
const dealsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
	accruals: z
		.enum(['without', 'with'])
		.optional()
		.describe('with also returns receivable and payable lines.'),
});
const dealsCreateInput = z.strictObject({
	body: z.strictObject({
		issue_date: day.describe('Date of the entry, such as 2027-01-15.'),
		type: z
			.enum(['income', 'expense'])
			.describe('income is money in, expense is money out.'),
		company_id: identifier.describe('The company, from companies.list.'),
		due_date: day.optional().describe('When it has to be paid.'),
		partner_id: identifier.optional().describe('From partners.list.'),
		ref_number: z.string().optional().describe('Your own reference number.'),
		details: z
			.array(
				z.strictObject({
					tax_code: z.number().int().min(0).describe('From taxes.list.'),
					account_item_id: identifier.describe('From accountItems.list.'),
					amount: z
						.number()
						.int()
						.describe(
							'In yen, tax included. A negative amount makes a deduction line.',
						),
					item_id: identifier.optional().describe('From items.list.'),
					section_id: identifier.optional().describe('From sections.list.'),
					partner_id: identifier
						.nullable()
						.optional()
						.describe('From partners.list.'),
					tag_ids: z.array(identifier).optional().describe('From tags.list.'),
					segment_1_tag_id: identifier
						.optional()
						.describe(
							'From segmentTags.list with segment 1. Not in every plan.',
						),
					segment_2_tag_id: identifier
						.optional()
						.describe(
							'From segmentTags.list with segment 2. Not in every plan.',
						),
					segment_3_tag_id: identifier
						.optional()
						.describe(
							'From segmentTags.list with segment 3. Not in every plan.',
						),
					description: z.string().optional().describe('A note.'),
					vat: z
						.number()
						.int()
						.optional()
						.describe(
							'Consumption tax in yen. freee calculates it if you leave it out.',
						),
				}),
			)
			.min(1)
			.max(100),
		payments: z
			.array(
				z.strictObject({
					amount: yen.describe(
						'In yen, tax included. A negative amount makes a deduction line.',
					),
					from_walletable_id: identifier.describe(
						'The account the money comes from or goes to, from walletables.list. For private_account_item it is an account item ID.',
					),
					from_walletable_type: z
						.enum([
							'bank_account',
							'credit_card',
							'wallet',
							'private_account_item',
						])
						.describe(
							'bank_account, credit_card, wallet for cash and others, or private_account_item for private funds.',
						),
					date: day.describe('Such as 2027-01-15.'),
				}),
			)
			.optional(),
		receipt_ids: z
			.array(identifier)
			.optional()
			.describe('Files from receipts.list.'),
		parent_id: identifier.optional(),
	}),
});
const dealsUpdateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		issue_date: day.describe('Date of the entry, such as 2027-01-15.'),
		type: z
			.enum(['income', 'expense'])
			.describe('income is money in, expense is money out.'),
		company_id: identifier.describe('The company, from companies.list.'),
		due_date: day.optional().describe('When it has to be paid.'),
		partner_id: identifier.optional().describe('From partners.list.'),
		ref_number: z.string().optional().describe('Your own reference number.'),
		details: z
			.array(
				z.strictObject({
					id: identifier
						.optional()
						.describe(
							'The ID of a line that exists. A line without it is new.',
						),
					tax_code: z.number().int().min(0).describe('From taxes.list.'),
					account_item_id: identifier.describe('From accountItems.list.'),
					amount: z
						.number()
						.int()
						.describe(
							'In yen, tax included. A negative amount makes a deduction line.',
						),
					item_id: identifier.optional().describe('From items.list.'),
					section_id: identifier.optional().describe('From sections.list.'),
					partner_id: identifier
						.nullable()
						.optional()
						.describe('From partners.list.'),
					tag_ids: z.array(identifier).optional().describe('From tags.list.'),
					segment_1_tag_id: identifier
						.optional()
						.describe(
							'From segmentTags.list with segment 1. Not in every plan.',
						),
					segment_2_tag_id: identifier
						.optional()
						.describe(
							'From segmentTags.list with segment 2. Not in every plan.',
						),
					segment_3_tag_id: identifier
						.optional()
						.describe(
							'From segmentTags.list with segment 3. Not in every plan.',
						),
					description: z.string().optional().describe('A note.'),
					vat: z
						.number()
						.int()
						.optional()
						.describe(
							'Consumption tax in yen. freee calculates it if you leave it out.',
						),
				}),
			)
			.min(1)
			.max(100),
		receipt_ids: z
			.array(identifier)
			.nullable()
			.optional()
			.describe('Files from receipts.list.'),
	}),
});
const dealsDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const dealPaymentsCreateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		date: day.describe('Such as 2027-01-15.'),
		from_walletable_type: z
			.enum(['bank_account', 'credit_card', 'wallet', 'private_account_item'])
			.describe(
				'bank_account, credit_card, wallet for cash and others, or private_account_item for private funds.',
			),
		from_walletable_id: identifier.describe(
			'The account the money comes from or goes to, from walletables.list. For private_account_item it is an account item ID.',
		),
		amount: yen.describe(
			'In yen, tax included. A negative amount makes a deduction line.',
		),
	}),
});
const dealPaymentsUpdateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	payment_id: segment,
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		date: day.describe('Such as 2027-01-15.'),
		from_walletable_type: z
			.enum(['bank_account', 'credit_card', 'wallet', 'private_account_item'])
			.describe(
				'bank_account, credit_card, wallet for cash and others, or private_account_item for private funds.',
			),
		from_walletable_id: identifier.describe(
			'The account the money comes from or goes to, from walletables.list. For private_account_item it is an account item ID.',
		),
		amount: yen.describe(
			'In yen, tax included. A negative amount makes a deduction line.',
		),
	}),
});
const dealPaymentsDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	payment_id: segment,
	company_id: identifier.describe('The company, from companies.list.'),
});
const dealChangesCreateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		update_date: day.describe('Date of the change.'),
		renew_target_id: identifier.describe(
			'The ID of the line to change: from details, accruals or the details of an earlier change.',
		),
		details: z
			.array(
				z.strictObject({
					account_item_id: identifier.describe('From accountItems.list.'),
					tax_code: z.number().int().min(0).describe('From taxes.list.'),
					amount: z
						.number()
						.int()
						.describe(
							'In yen, tax included. A negative amount makes a deduction line.',
						),
					vat: z
						.number()
						.int()
						.optional()
						.describe(
							'Consumption tax in yen. freee calculates it if you leave it out.',
						),
					item_id: identifier.optional().describe('From items.list.'),
					section_id: identifier.optional().describe('From sections.list.'),
					partner_id: identifier
						.nullable()
						.optional()
						.describe('From partners.list.'),
					tag_ids: z.array(identifier).optional().describe('From tags.list.'),
					segment_1_tag_id: identifier
						.optional()
						.describe(
							'From segmentTags.list with segment 1. Not in every plan.',
						),
					segment_2_tag_id: identifier
						.optional()
						.describe(
							'From segmentTags.list with segment 2. Not in every plan.',
						),
					segment_3_tag_id: identifier
						.optional()
						.describe(
							'From segmentTags.list with segment 3. Not in every plan.',
						),
					description: z.string().optional().describe('A note.'),
				}),
			)
			.min(1)
			.max(100),
	}),
});
const dealChangesDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	renew_id: segment,
	company_id: identifier.describe('The company, from companies.list.'),
});
const manualJournalsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	start_issue_date: day.optional().describe('From this day.'),
	end_issue_date: day.optional().describe('Until this day.'),
	entry_side: z
		.enum(['credit', 'debit'])
		.optional()
		.describe(
			'debit or credit. For bank lines: income is money in, expense is money out.',
		),
	account_item_id: identifier.optional().describe('From accountItems.list.'),
	min_amount: z.number().int().optional().describe('In yen.'),
	max_amount: z.number().int().optional().describe('In yen.'),
	partner_id: identifier.optional().describe('From partners.list.'),
	item_id: identifier.optional().describe('From items.list.'),
	section_id: identifier.optional().describe('From sections.list.'),
	segment_1_tag_id: identifier
		.optional()
		.describe('From segmentTags.list with segment 1. Not in every plan.'),
	segment_2_tag_id: identifier
		.optional()
		.describe('From segmentTags.list with segment 2. Not in every plan.'),
	segment_3_tag_id: identifier
		.optional()
		.describe('From segmentTags.list with segment 3. Not in every plan.'),
	comment_status: z
		.enum([
			'posted_with_mention',
			'raised_with_mention',
			'resolved_with_mention',
			'posted',
			'raised',
			'resolved',
			'none',
		])
		.optional(),
	comment_important: z
		.boolean()
		.optional()
		.describe('Only with important comments.'),
	adjustment: z
		.enum(['only', 'without'])
		.optional()
		.describe('true makes it a closing entry.'),
	txn_number: z
		.string()
		.optional()
		.describe('The number of the journal entry.'),
	ref_number: z.string().optional().describe('Your own reference number.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('How many to return, at most 500. The default is 20.'),
});
const manualJournalsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const manualJournalsCreateInput = z.strictObject({
	body: z
		.strictObject({
			company_id: identifier.describe('The company, from companies.list.'),
			issue_date: day.describe('Date of the entry, such as 2027-01-15.'),
			adjustment: z
				.boolean()
				.optional()
				.describe('true makes it a closing entry.'),
			ref_number: z
				.string()
				.max(20)
				.optional()
				.describe('Your own reference number.'),
			details: z
				.array(
					z.strictObject({
						entry_side: z
							.enum(['debit', 'credit'])
							.describe(
								'debit or credit. For bank lines: income is money in, expense is money out.',
							),
						tax_code: z.number().int().min(0).describe('From taxes.list.'),
						account_item_id: identifier.describe('From accountItems.list.'),
						amount: yen.describe(
							'In yen, tax included. A negative amount makes a deduction line.',
						),
						vat: z
							.number()
							.int()
							.optional()
							.describe(
								'Consumption tax in yen. freee calculates it if you leave it out.',
							),
						partner_id: identifier.optional().describe('From partners.list.'),
						item_id: identifier.optional().describe('From items.list.'),
						section_id: identifier.optional().describe('From sections.list.'),
						tag_ids: z.array(identifier).optional().describe('From tags.list.'),
						segment_1_tag_id: identifier
							.optional()
							.describe(
								'From segmentTags.list with segment 1. Not in every plan.',
							),
						segment_2_tag_id: identifier
							.optional()
							.describe(
								'From segmentTags.list with segment 2. Not in every plan.',
							),
						segment_3_tag_id: identifier
							.optional()
							.describe(
								'From segmentTags.list with segment 3. Not in every plan.',
							),
						description: z.string().optional().describe('A note.'),
					}),
				)
				.min(2)
				.max(100),
			receipt_ids: z
				.array(identifier)
				.optional()
				.describe('Files from receipts.list.'),
			parent_id: identifier.optional(),
		})
		.refine(
			(v) =>
				v.details.reduce(
					(sum, d) => sum + (d.entry_side === 'debit' ? d.amount : -d.amount),
					0,
				) === 0,
			{ path: ['details'], message: 'Debit and credit have to be the same' },
		),
});
const manualJournalsUpdateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z
		.strictObject({
			company_id: identifier.describe('The company, from companies.list.'),
			issue_date: day.describe('Date of the entry, such as 2027-01-15.'),
			adjustment: z.boolean().describe('true makes it a closing entry.'),
			ref_number: z
				.string()
				.max(20)
				.optional()
				.describe('Your own reference number.'),
			details: z
				.array(
					z.strictObject({
						id: identifier
							.optional()
							.describe(
								'The ID of a line that exists. A line without it is new.',
							),
						entry_side: z
							.enum(['debit', 'credit'])
							.describe(
								'debit or credit. For bank lines: income is money in, expense is money out.',
							),
						tax_code: z.number().int().min(0).describe('From taxes.list.'),
						account_item_id: identifier.describe('From accountItems.list.'),
						amount: yen.describe(
							'In yen, tax included. A negative amount makes a deduction line.',
						),
						vat: z
							.number()
							.int()
							.optional()
							.describe(
								'Consumption tax in yen. freee calculates it if you leave it out.',
							),
						partner_id: identifier.optional().describe('From partners.list.'),
						item_id: identifier.optional().describe('From items.list.'),
						section_id: identifier.optional().describe('From sections.list.'),
						tag_ids: z.array(identifier).optional().describe('From tags.list.'),
						segment_1_tag_id: identifier
							.optional()
							.describe(
								'From segmentTags.list with segment 1. Not in every plan.',
							),
						segment_2_tag_id: identifier
							.optional()
							.describe(
								'From segmentTags.list with segment 2. Not in every plan.',
							),
						segment_3_tag_id: identifier
							.optional()
							.describe(
								'From segmentTags.list with segment 3. Not in every plan.',
							),
						description: z.string().optional().describe('A note.'),
					}),
				)
				.min(2)
				.max(100),
			receipt_ids: z
				.array(identifier)
				.optional()
				.describe('Files from receipts.list.'),
		})
		.refine(
			(v) =>
				v.details.reduce(
					(sum, d) => sum + (d.entry_side === 'debit' ? d.amount : -d.amount),
					0,
				) === 0,
			{ path: ['details'], message: 'Debit and credit have to be the same' },
		),
});
const manualJournalsDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const journalsSearchInput = z.strictObject({
	body: z
		.strictObject({
			company_id: identifier.describe('The company, from companies.list.'),
			start_issue_date: day.optional().describe('From this day.'),
			end_issue_date: day.optional().describe('Until this day.'),
			deal_ids: z
				.array(identifier)
				.optional()
				.describe('Up to 500 deals from deals.list.'),
			start_created_date: day.optional(),
			end_created_date: day.optional(),
			account_item_id: identifier
				.optional()
				.describe('From accountItems.list.'),
			partner_id: identifier.optional().describe('From partners.list.'),
			item_id: identifier.optional().describe('From items.list.'),
			section_id: identifier.optional().describe('From sections.list.'),
			memo_tag_id: identifier.optional().describe('From tags.list.'),
			segment_tag_1_id: identifier.optional(),
			segment_tag_2_id: identifier.optional(),
			segment_tag_3_id: identifier.optional(),
			tax_code: z.number().int().optional().describe('From taxes.list.'),
			detail_amount_min: z.number().int().optional().describe('In yen.'),
			detail_amount_max: z.number().int().optional().describe('In yen.'),
			detail_amount_basis: z.enum(['auto', 'tax_included']).optional(),
			adjustment: z
				.enum(['only', 'without'])
				.optional()
				.describe('true makes it a closing entry.'),
			approval_status: z.enum(['none', 'in_progress', 'approved']).optional(),
			receipts: z.enum(['only', 'without']).optional(),
			cost_allocation: z
				.enum(['only', 'without'])
				.optional()
				.describe('only or without allocated costs.'),
			reverse_journal: z
				.enum(['reverse', 'not_reverse', 'base', 'not_base', 'both', 'neither'])
				.optional(),
			create_user_id: identifier.optional(),
			current_approver_user_id: identifier.optional(),
			last_approver_user_id: identifier.optional(),
			comment_status: z.enum(['posted', 'raised', 'resolved']).optional(),
			comment_important: z
				.boolean()
				.optional()
				.describe('Only with important comments.'),
			comment_details: z.string().optional(),
			comment_poster_user_id: identifier.optional(),
			comment_recipient_user_id: identifier.optional(),
			receipt_partner_name: z.string().optional(),
			ref_number: z.string().optional().describe('Your own reference number.'),
			txn_number: z
				.string()
				.optional()
				.describe('The number of the journal entry.'),
			description: z.string().optional().describe('A note.'),
			wallet_txn_description: z.string().optional(),
			order_by: z.enum(['txn_date', 'created_at']).optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('How many to return, 1 to 1000. The default is 100.'),
			page_token: z
				.string()
				.optional()
				.describe('next_page_token of the page before.'),
		})
		.refine(
			(v) =>
				v.deal_ids !== undefined ||
				(v.start_issue_date !== undefined && v.end_issue_date !== undefined),
			{ path: ['start_issue_date'], message: 'Send a period or deal_ids' },
		),
});
const transfersListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	start_date: day.optional().describe('From this day.'),
	end_date: day.optional().describe('Until this day.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many to return, at most 100. The default is 20.'),
});
const transfersGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const transfersCreateInput = z.strictObject({
	body: z.strictObject({
		company_id: z.number().int().min(1),
		date: day,
		from_walletable_type: z.enum(['bank_account', 'credit_card', 'wallet']),
		from_walletable_id: z.number().int().min(1),
		to_walletables: z
			.array(
				z.strictObject({
					to_walletable_type: z.enum(['bank_account', 'credit_card', 'wallet']),
					to_walletable_id: z.number().int().min(1),
					amount: yen,
					description: z.string().optional(),
				}),
			)
			.min(1)
			.max(50),
	}),
});
const transfersDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const walletablesListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	type: z
		.enum(['bank_account', 'credit_card', 'wallet'])
		.optional()
		.describe('income is money in, expense is money out.'),
	with_balance: z
		.boolean()
		.optional()
		.describe('Also return the balance. The default is false.'),
	with_last_synced_at: z.boolean().optional().describe('The default is false.'),
	with_sync_status: z.boolean().optional().describe('The default is false.'),
	start_update_date: day.optional().describe('Changed on or after this day.'),
	end_update_date: day.optional().describe('Changed on or before this day.'),
});
const walletablesGetInput = z.strictObject({
	type: z
		.enum(['bank_account', 'credit_card', 'wallet'])
		.describe('income is money in, expense is money out.'),
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
	with_last_synced_at: z.boolean().optional().describe('The default is false.'),
	with_sync_status: z.boolean().optional().describe('The default is false.'),
});
const bankLinesListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	walletable_type: z
		.enum(['bank_account', 'credit_card', 'wallet'])
		.optional()
		.describe('bank_account, credit_card or wallet for cash and others.'),
	walletable_id: identifier.optional().describe('From walletables.list.'),
	start_date: day.optional().describe('From this day.'),
	end_date: day.optional().describe('Until this day.'),
	entry_side: z
		.enum(['income', 'expense'])
		.optional()
		.describe(
			'debit or credit. For bank lines: income is money in, expense is money out.',
		),
	sort_type: z.string().optional().describe('How to sort.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many to return, at most 100. The default is 20.'),
});
const bankLinesGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const bankLinesCreateInput = z.strictObject({
	body: z.strictObject({
		entry_side: z
			.enum(['income', 'expense'])
			.describe(
				'debit or credit. For bank lines: income is money in, expense is money out.',
			),
		description: z.string().optional().describe('A note.'),
		amount: yen.describe(
			'In yen, tax included. A negative amount makes a deduction line.',
		),
		walletable_id: identifier.describe('From walletables.list.'),
		walletable_type: z
			.enum(['bank_account', 'credit_card', 'wallet'])
			.describe('bank_account, credit_card or wallet for cash and others.'),
		date: day.describe('Such as 2027-01-15.'),
		company_id: identifier.describe('The company, from companies.list.'),
		balance: z
			.number()
			.int()
			.optional()
			.describe('Balance of the account after this line, in yen.'),
	}),
});
const bankLinesSettleInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: z.number().int().min(1),
		deals: z
			.array(z.strictObject({ deal_id: z.number().int().min(1), amount: yen }))
			.min(1),
		adjustment_deal: z
			.strictObject({
				issue_date: day.optional(),
				ref: z.string().optional(),
				partner_id: label,
				deal_lines: z.array(dealLine).min(1),
			})
			.optional()
			.describe('A new deal for the difference.'),
	}),
});
const bankLinesCreateDealInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: z.number().int().min(1),
		issue_date: day
			.optional()
			.describe('Not after the date of the line. Left out, it is that date.'),
		ref: z.string().optional(),
		partner_id: label,
		deal_lines: z.array(dealLine).min(1),
	}),
});
const bankLinesBookAsPrivateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
	}),
});
const bankLinesIgnoreInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
	}),
});
const bankLinesReopenInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
	}),
});
const bankLinesDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const reportsGetBalanceSheetInput = z
	.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		fiscal_year: z
			.number()
			.int()
			.optional()
			.describe('The year in which the fiscal year starts.'),
		start_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('First month, 1 to 12.'),
		end_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('Last month, 1 to 12.'),
		start_date: day.optional().describe('From this day.'),
		end_date: day.optional().describe('Until this day.'),
		account_item_display_type: z
			.enum(['account_item', 'group'])
			.optional()
			.describe(
				'account_item for each account, group for the lines of the financial statement. The default is account_item.',
			),
		breakdown_display_type: z
			.enum([
				'default',
				'account_item',
				'partner',
				'item',
				'section',
				'segment_tag_1',
				'segment_tag_2',
				'segment_tag_3',
				'sub_account_item_priority_tag',
			])
			.optional()
			.describe(
				'Split each account by partner, item, section or tag. The default is default.',
			),
		partner_ids: z.array(identifier).min(1).max(10).optional(),
		item_ids: z.array(identifier).min(1).max(10).optional(),
		section_ids: z.array(identifier).min(1).max(10).optional(),
		adjustment: z
			.enum(['all', 'only', 'without'])
			.optional()
			.describe('true makes it a closing entry. The default is all.'),
		approval_flow_status: z
			.enum(['all', 'without_in_progress'])
			.optional()
			.describe(
				'all counts entries that wait for approval. without_in_progress leaves them out. The default is without_in_progress.',
			),
	})
	.refine((v) => (v.start_date === undefined) === (v.end_date === undefined), {
		path: ['start_date'],
		message: 'Send both days',
	})
	.refine(
		(v) =>
			v.start_date === undefined ||
			(v.start_month === undefined && v.end_month === undefined),
		{ path: ['start_month'], message: 'Send months or days, not both' },
	);
const reportsCompareBalanceSheetInput = z
	.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		fiscal_year: z
			.number()
			.int()
			.optional()
			.describe('The year in which the fiscal year starts.'),
		start_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('First month, 1 to 12.'),
		end_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('Last month, 1 to 12.'),
		start_date: day.optional().describe('From this day.'),
		end_date: day.optional().describe('Until this day.'),
		account_item_display_type: z
			.enum(['account_item', 'group'])
			.optional()
			.describe(
				'account_item for each account, group for the lines of the financial statement. The default is account_item.',
			),
		breakdown_display_type: z
			.enum([
				'default',
				'account_item',
				'partner',
				'item',
				'section',
				'segment_tag_1',
				'segment_tag_2',
				'segment_tag_3',
				'sub_account_item_priority_tag',
			])
			.optional()
			.describe(
				'Split each account by partner, item, section or tag. The default is default.',
			),
		partner_ids: z.array(identifier).min(1).max(10).optional(),
		item_ids: z.array(identifier).min(1).max(10).optional(),
		section_ids: z.array(identifier).min(1).max(10).optional(),
		adjustment: z
			.enum(['all', 'only', 'without'])
			.optional()
			.describe('true makes it a closing entry. The default is all.'),
		approval_flow_status: z
			.enum(['all', 'without_in_progress'])
			.optional()
			.describe(
				'all counts entries that wait for approval. without_in_progress leaves them out. The default is without_in_progress.',
			),
	})
	.refine((v) => (v.start_date === undefined) === (v.end_date === undefined), {
		path: ['start_date'],
		message: 'Send both days',
	})
	.refine(
		(v) =>
			v.start_date === undefined ||
			(v.start_month === undefined && v.end_month === undefined),
		{ path: ['start_month'], message: 'Send months or days, not both' },
	);
const reportsGetBalanceSheetByMonthInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	fiscal_year: z
		.number()
		.int()
		.optional()
		.describe('The year in which the fiscal year starts.'),
	start_month: z
		.number()
		.int()
		.min(1)
		.max(12)
		.optional()
		.describe('First month, 1 to 12.'),
	end_month: z
		.number()
		.int()
		.min(1)
		.max(12)
		.optional()
		.describe('Last month, 1 to 12.'),
	account_item_display_type: z
		.enum(['account_item', 'group'])
		.optional()
		.describe(
			'account_item for each account, group for the lines of the financial statement. The default is account_item.',
		),
	breakdown_display_type: z
		.enum([
			'default',
			'account_item',
			'partner',
			'item',
			'section',
			'segment_tag_1',
			'segment_tag_2',
			'segment_tag_3',
			'sub_account_item_priority_tag',
		])
		.optional()
		.describe(
			'Split each account by partner, item, section or tag. The default is default.',
		),
	partner_ids: z.array(identifier).min(1).max(10).optional(),
	item_ids: z.array(identifier).min(1).max(10).optional(),
	section_ids: z.array(identifier).min(1).max(10).optional(),
	adjustment: z
		.enum(['all', 'only', 'without'])
		.optional()
		.describe('true makes it a closing entry. The default is all.'),
	approval_flow_status: z
		.enum(['all', 'without_in_progress'])
		.optional()
		.describe(
			'all counts entries that wait for approval. without_in_progress leaves them out. The default is without_in_progress.',
		),
});
const reportsGetProfitAndLossInput = z
	.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		fiscal_year: z
			.number()
			.int()
			.optional()
			.describe('The year in which the fiscal year starts.'),
		start_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('First month, 1 to 12.'),
		end_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('Last month, 1 to 12.'),
		start_date: day.optional().describe('From this day.'),
		end_date: day.optional().describe('Until this day.'),
		account_item_display_type: z
			.enum(['account_item', 'group'])
			.optional()
			.describe(
				'account_item for each account, group for the lines of the financial statement. The default is account_item.',
			),
		breakdown_display_type: z
			.enum([
				'default',
				'account_item',
				'partner',
				'item',
				'section',
				'segment_tag_1',
				'segment_tag_2',
				'segment_tag_3',
				'sub_account_item_priority_tag',
			])
			.optional()
			.describe(
				'Split each account by partner, item, section or tag. The default is default.',
			),
		partner_ids: z.array(identifier).min(1).max(10).optional(),
		item_ids: z.array(identifier).min(1).max(10).optional(),
		section_ids: z.array(identifier).min(1).max(10).optional(),
		adjustment: z
			.enum(['all', 'only', 'without'])
			.optional()
			.describe('true makes it a closing entry. The default is all.'),
		cost_allocation: z
			.enum(['all', 'only', 'without'])
			.optional()
			.describe('only or without allocated costs. The default is all.'),
		approval_flow_status: z
			.enum(['all', 'without_in_progress'])
			.optional()
			.describe(
				'all counts entries that wait for approval. without_in_progress leaves them out. The default is without_in_progress.',
			),
		tax_inclusion_mode: z
			.enum(['tax_account_method', 'including_tax', 'excluding_tax'])
			.optional()
			.describe(
				'Whether amounts include consumption tax. The default is tax_account_method.',
			),
	})
	.refine((v) => (v.start_date === undefined) === (v.end_date === undefined), {
		path: ['start_date'],
		message: 'Send both days',
	})
	.refine(
		(v) =>
			v.start_date === undefined ||
			(v.start_month === undefined && v.end_month === undefined),
		{ path: ['start_month'], message: 'Send months or days, not both' },
	);
const reportsCompareProfitAndLossInput = z
	.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		fiscal_year: z
			.number()
			.int()
			.optional()
			.describe('The year in which the fiscal year starts.'),
		start_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('First month, 1 to 12.'),
		end_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('Last month, 1 to 12.'),
		start_date: day.optional().describe('From this day.'),
		end_date: day.optional().describe('Until this day.'),
		account_item_display_type: z
			.enum(['account_item', 'group'])
			.optional()
			.describe(
				'account_item for each account, group for the lines of the financial statement. The default is account_item.',
			),
		breakdown_display_type: z
			.enum([
				'default',
				'account_item',
				'partner',
				'item',
				'section',
				'segment_tag_1',
				'segment_tag_2',
				'segment_tag_3',
				'sub_account_item_priority_tag',
			])
			.optional()
			.describe(
				'Split each account by partner, item, section or tag. The default is default.',
			),
		partner_ids: z.array(identifier).min(1).max(10).optional(),
		item_ids: z.array(identifier).min(1).max(10).optional(),
		section_ids: z.array(identifier).min(1).max(10).optional(),
		adjustment: z
			.enum(['all', 'only', 'without'])
			.optional()
			.describe('true makes it a closing entry. The default is all.'),
		cost_allocation: z
			.enum(['all', 'only', 'without'])
			.optional()
			.describe('only or without allocated costs. The default is all.'),
		approval_flow_status: z
			.enum(['all', 'without_in_progress'])
			.optional()
			.describe(
				'all counts entries that wait for approval. without_in_progress leaves them out. The default is without_in_progress.',
			),
		tax_inclusion_mode: z
			.enum(['tax_account_method', 'including_tax', 'excluding_tax'])
			.optional()
			.describe(
				'Whether amounts include consumption tax. The default is tax_account_method.',
			),
	})
	.refine((v) => (v.start_date === undefined) === (v.end_date === undefined), {
		path: ['start_date'],
		message: 'Send both days',
	})
	.refine(
		(v) =>
			v.start_date === undefined ||
			(v.start_month === undefined && v.end_month === undefined),
		{ path: ['start_month'], message: 'Send months or days, not both' },
	);
const reportsGetProfitAndLossByMonthInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	start_year_month: z.string().optional(),
	end_year_month: z.string().optional(),
	account_item_display_type: z
		.enum(['account_item', 'group'])
		.optional()
		.describe(
			'account_item for each account, group for the lines of the financial statement. The default is account_item.',
		),
	breakdown_display_type: z
		.enum([
			'default',
			'account_item',
			'partner',
			'item',
			'section',
			'segment_tag_1',
			'segment_tag_2',
			'segment_tag_3',
			'sub_account_item_priority_tag',
		])
		.optional()
		.describe(
			'Split each account by partner, item, section or tag. The default is default.',
		),
	partner_ids: z.array(identifier).min(1).max(10).optional(),
	item_ids: z.array(identifier).min(1).max(10).optional(),
	section_ids: z.array(identifier).min(1).max(10).optional(),
	adjustment: z
		.enum(['all', 'only', 'without'])
		.optional()
		.describe('true makes it a closing entry. The default is all.'),
	cost_allocation: z
		.enum(['all', 'only', 'without'])
		.optional()
		.describe('only or without allocated costs. The default is all.'),
	approval_flow_status: z
		.enum(['all', 'without_in_progress'])
		.optional()
		.describe(
			'all counts entries that wait for approval. without_in_progress leaves them out. The default is without_in_progress.',
		),
	tax_inclusion_mode: z
		.enum(['tax_account_method', 'including_tax', 'excluding_tax'])
		.optional()
		.describe(
			'Whether amounts include consumption tax. The default is tax_account_method.',
		),
});
const reportsGetProfitAndLossBySectionInput = z
	.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		fiscal_year: z
			.number()
			.int()
			.optional()
			.describe('The year in which the fiscal year starts.'),
		start_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('First month, 1 to 12.'),
		end_month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('Last month, 1 to 12.'),
		start_date: day.optional().describe('From this day.'),
		end_date: day.optional().describe('Until this day.'),
		account_item_display_type: z
			.enum(['account_item', 'group'])
			.optional()
			.describe(
				'account_item for each account, group for the lines of the financial statement. The default is account_item.',
			),
		breakdown_display_type: z
			.enum([
				'default',
				'account_item',
				'partner',
				'item',
				'segment_tag_1',
				'segment_tag_2',
				'segment_tag_3',
				'sub_account_item_priority_tag',
			])
			.optional()
			.describe(
				'Split each account by partner, item, section or tag. The default is default.',
			),
		partner_ids: z.array(identifier).min(1).max(10).optional(),
		item_ids: z.array(identifier).min(1).max(10).optional(),
		section_ids: z.array(z.number().int()).min(1).max(50),
		adjustment: z
			.enum(['all', 'only', 'without'])
			.optional()
			.describe('true makes it a closing entry. The default is all.'),
		cost_allocation: z
			.enum(['all', 'only', 'without'])
			.optional()
			.describe('only or without allocated costs. The default is all.'),
		approval_flow_status: z
			.enum(['all', 'without_in_progress'])
			.optional()
			.describe(
				'all counts entries that wait for approval. without_in_progress leaves them out. The default is without_in_progress.',
			),
		tax_inclusion_mode: z
			.enum(['tax_account_method', 'including_tax', 'excluding_tax'])
			.optional()
			.describe(
				'Whether amounts include consumption tax. The default is tax_account_method.',
			),
	})
	.refine((v) => (v.start_date === undefined) === (v.end_date === undefined), {
		path: ['start_date'],
		message: 'Send both days',
	})
	.refine(
		(v) =>
			v.start_date === undefined ||
			(v.start_month === undefined && v.end_month === undefined),
		{ path: ['start_month'], message: 'Send months or days, not both' },
	);
const receiptsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	start_date: day.describe('From this day.'),
	end_date: day.describe('Until this day.'),
	user_name: z
		.string()
		.optional()
		.describe('Part of the name of the person who uploaded it.'),
	number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('The number of the file.'),
	comment_type: z.enum(['posted', 'raised', 'resolved']).optional(),
	comment_important: z
		.boolean()
		.optional()
		.describe('Only with important comments.'),
	category: z
		.enum([
			'all',
			'without_deal',
			'with_expense_application_line',
			'with_deal',
			'ignored',
		])
		.optional()
		.describe('Which statement or which files.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(3000)
		.optional()
		.describe('How many to return, at most 3000. The default is 50.'),
});
const receiptsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const receiptsDownloadInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const receiptsUpdateInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z
		.strictObject({
			company_id: identifier.describe('The company, from companies.list.'),
			description: z.string().max(255).optional().describe('A note.'),
			receipt_metadatum: z
				.strictObject({
					partner_name: z
						.string()
						.max(255)
						.nullable()
						.optional()
						.describe('Who issued it.'),
					issue_date: day
						.optional()
						.describe('Date of the entry, such as 2027-01-15.'),
					amount: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'In yen, tax included. A negative amount makes a deduction line.',
						),
				})
				.optional(),
			qualified_invoice: z
				.enum(['qualified', 'not_qualified', 'unselected'])
				.optional()
				.describe('Whether it is a qualified invoice.'),
			invoice_registration_number: z
				.string()
				.min(13)
				.max(14)
				.optional()
				.describe(
					'The registration number of a qualified invoice issuer: T and 13 digits.',
				),
			document_type: z
				.enum(['receipt', 'invoice', 'other'])
				.optional()
				.describe('receipt, invoice or other.'),
		})
		.refine((v) => Object.keys(v).length > 1, {
			path: ['description'],
			message: 'Send what changes',
		}),
});
const receiptsDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const expensesListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	status: z
		.enum([
			'draft',
			'in_progress',
			'approved',
			'rejected',
			'feedback',
			'unsettled',
			'settled',
		])
		.optional()
		.describe('Only this status.'),
	payroll_attached: z
		.boolean()
		.optional()
		.describe('Only expenses that are paid with the salary.'),
	start_transaction_date: day.optional(),
	end_transaction_date: day.optional(),
	application_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('The number of the request.'),
	title: z.string().max(250).optional().describe('The title of the request.'),
	start_issue_date: day.optional().describe('From this day.'),
	end_issue_date: day.optional().describe('Until this day.'),
	applicant_id: identifier.optional().describe('A user from users.list.'),
	approver_id: identifier.optional().describe('A user from users.list.'),
	min_amount: z.number().int().min(0).optional().describe('In yen.'),
	max_amount: z.number().int().min(0).optional().describe('In yen.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('How many to return, at most 500. The default is 50.'),
});
const expensesGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const expenseTemplatesListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many to return, at most 100. The default is 20.'),
	section_ids: z.array(identifier).min(1).optional(),
});
const expensesCreateDraftInput = z.strictObject({
	body: z.strictObject({
		company_id: z.number().int().min(1),
		title: z.string().min(1).max(250),
		issue_date: day.optional(),
		description: z.string().max(10000).optional(),
		section_id: label,
		tag_ids: z.array(z.number().int()).optional(),
		purchase_lines: z
			.array(
				z.strictObject({
					transaction_date: day,
					receipt_id: label,
					expense_application_lines: z
						.array(
							z.strictObject({
								description: z.string().max(250).optional(),
								amount: yen,
								expense_application_line_template_id: z.number().int().min(1),
							}),
						)
						.min(1),
				}),
			)
			.min(1),
		draft: z.literal(true),
	}),
});
const expensesDeleteInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const expensesDecideInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		approval_action: z
			.enum(['approve', 'reject', 'feedback', 'cancel'])
			.describe(
				'feedback sends it back, cancel withdraws it. Approving past the route is left to freee itself.',
			),
		target_step_id: identifier.describe('current_step_id of the request.'),
		target_round: z
			.number()
			.int()
			.min(0)
			.describe('current_round of the request.'),
		next_approver_id: identifier
			.nullable()
			.optional()
			.describe('The next approver, if the route asks for one.'),
		next_group_id: identifier.nullable().optional(),
	}),
});
const paymentRequestsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	status: z
		.enum([
			'draft',
			'in_progress',
			'approved',
			'rejected',
			'feedback',
			'unsettled',
			'settled',
		])
		.optional()
		.describe('Only this status.'),
	start_application_date: day.optional(),
	end_application_date: day.optional(),
	start_last_approval_date: day.optional(),
	end_last_approval_date: day.optional(),
	start_issue_date: day.optional().describe('From this day.'),
	end_issue_date: day.optional().describe('Until this day.'),
	application_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('The number of the request.'),
	title: z.string().max(250).optional().describe('The title of the request.'),
	applicant_id: identifier.optional().describe('A user from users.list.'),
	approver_id: identifier.optional().describe('A user from users.list.'),
	min_amount: z.number().int().min(0).optional().describe('In yen.'),
	max_amount: z.number().int().min(0).optional().describe('In yen.'),
	partner_id: identifier.optional().describe('From partners.list.'),
	partner_code: z
		.string()
		.optional()
		.describe('Instead of partner_id, if the company uses codes.'),
	payment_method: z
		.enum([
			'none',
			'domestic_bank_transfer',
			'abroad_bank_transfer',
			'account_transfer',
			'credit_card',
		])
		.optional(),
	start_payment_date: day.optional(),
	end_payment_date: day.optional(),
	document_code: z.string().optional(),
	section_id: identifier.optional().describe('From sections.list.'),
	partner_name: z.string().optional().describe('Who issued it.'),
	approval_flow_route_id: identifier
		.optional()
		.describe('From approvalRoutes.list.'),
	observing: z.enum(['ignore_observing', 'only_observing']).optional(),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('How many to return, at most 500. The default is 50.'),
});
const paymentRequestsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const paymentRequestsDecideInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		approval_action: z
			.enum(['approve', 'reject', 'feedback', 'cancel'])
			.describe(
				'feedback sends it back, cancel withdraws it. Approving past the route is left to freee itself.',
			),
		target_step_id: identifier.describe('current_step_id of the request.'),
		target_round: z
			.number()
			.int()
			.min(0)
			.describe('current_round of the request.'),
		next_approver_id: identifier
			.nullable()
			.optional()
			.describe('The next approver, if the route asks for one.'),
		next_group_id: identifier.nullable().optional(),
	}),
});
const approvalRequestsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	status: z
		.enum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'])
		.optional()
		.describe('Only this status.'),
	application_number: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('The number of the request.'),
	title: z.string().optional().describe('The title of the request.'),
	form_id: identifier.optional(),
	start_application_date: day.optional(),
	end_application_date: day.optional(),
	applicant_id: identifier.optional().describe('A user from users.list.'),
	min_amount: z.number().int().optional().describe('In yen.'),
	max_amount: z.number().int().optional().describe('In yen.'),
	approver_id: identifier.optional().describe('A user from users.list.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('How many to return, at most 500. The default is 50.'),
});
const approvalRequestsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const approvalRequestsDecideInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: identifier.describe('The company, from companies.list.'),
		approval_action: z
			.enum(['approve', 'reject', 'feedback', 'cancel'])
			.describe(
				'feedback sends it back, cancel withdraws it. Approving past the route is left to freee itself.',
			),
		target_step_id: identifier.describe('current_step_id of the request.'),
		target_round: z
			.number()
			.int()
			.min(0)
			.describe('current_round of the request.'),
		next_approver_id: identifier
			.nullable()
			.optional()
			.describe('The next approver, if the route asks for one.'),
		next_group_id: identifier.nullable().optional(),
	}),
});
const purchaseRequestsListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe('How many to return, at most 500.'),
	offset: z.number().int().min(0).optional().describe('How many to skip.'),
});
const purchaseRequestsGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
const purchaseRequestsDecideInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	body: z.strictObject({
		company_id: z.number().int().min(1),
		do_action: z
			.enum(['apply', 'approve', 'reject', 'feedback'])
			.describe('apply sends it in. feedback sends it back.'),
		next_approver_id: label,
		next_group_id: label,
	}),
});
const approvalRequestsListFormsInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
});
const approvalRoutesListInput = z.strictObject({
	company_id: identifier.describe('The company, from companies.list.'),
	included_user_id: identifier.optional(),
	usage: z
		.enum([
			'TxnApproval',
			'ExpenseApplication',
			'PaymentRequest',
			'ApprovalRequest',
			'DocApproval',
		])
		.optional(),
	request_form_id: identifier.optional(),
});
const approvalRoutesGetInput = z.strictObject({
	id: segment.describe(
		'The ID of a line that exists. A line without it is new.',
	),
	company_id: identifier.describe('The company, from companies.list.'),
});
export const freeeEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'account.getCapabilities': typeof accountGetCapabilitiesInput;
	'users.list': typeof usersListInput;
	'companies.list': typeof companiesListInput;
	'companies.get': typeof companiesGetInput;
	'taxes.list': typeof taxesListInput;
	'formOptions.get': typeof formOptionsGetInput;
	'partners.list': typeof partnersListInput;
	'partners.get': typeof partnersGetInput;
	'partners.create': typeof partnersCreateInput;
	'partners.update': typeof partnersUpdateInput;
	'partners.delete': typeof partnersDeleteInput;
	'accountItems.list': typeof accountItemsListInput;
	'accountItems.get': typeof accountItemsGetInput;
	'accountItems.create': typeof accountItemsCreateInput;
	'items.list': typeof itemsListInput;
	'items.get': typeof itemsGetInput;
	'items.create': typeof itemsCreateInput;
	'sections.list': typeof sectionsListInput;
	'sections.get': typeof sectionsGetInput;
	'sections.create': typeof sectionsCreateInput;
	'tags.list': typeof tagsListInput;
	'tags.get': typeof tagsGetInput;
	'tags.create': typeof tagsCreateInput;
	'items.update': typeof itemsUpdateInput;
	'sections.update': typeof sectionsUpdateInput;
	'tags.update': typeof tagsUpdateInput;
	'items.delete': typeof itemsDeleteInput;
	'sections.delete': typeof sectionsDeleteInput;
	'tags.delete': typeof tagsDeleteInput;
	'segmentTags.list': typeof segmentTagsListInput;
	'segmentTags.create': typeof segmentTagsCreateInput;
	'deals.list': typeof dealsListInput;
	'deals.get': typeof dealsGetInput;
	'deals.create': typeof dealsCreateInput;
	'deals.update': typeof dealsUpdateInput;
	'deals.delete': typeof dealsDeleteInput;
	'dealPayments.create': typeof dealPaymentsCreateInput;
	'dealPayments.update': typeof dealPaymentsUpdateInput;
	'dealPayments.delete': typeof dealPaymentsDeleteInput;
	'dealChanges.create': typeof dealChangesCreateInput;
	'dealChanges.delete': typeof dealChangesDeleteInput;
	'manualJournals.list': typeof manualJournalsListInput;
	'manualJournals.get': typeof manualJournalsGetInput;
	'manualJournals.create': typeof manualJournalsCreateInput;
	'manualJournals.update': typeof manualJournalsUpdateInput;
	'manualJournals.delete': typeof manualJournalsDeleteInput;
	'journals.search': typeof journalsSearchInput;
	'transfers.list': typeof transfersListInput;
	'transfers.get': typeof transfersGetInput;
	'transfers.create': typeof transfersCreateInput;
	'transfers.delete': typeof transfersDeleteInput;
	'walletables.list': typeof walletablesListInput;
	'walletables.get': typeof walletablesGetInput;
	'bankLines.list': typeof bankLinesListInput;
	'bankLines.get': typeof bankLinesGetInput;
	'bankLines.create': typeof bankLinesCreateInput;
	'bankLines.settle': typeof bankLinesSettleInput;
	'bankLines.createDeal': typeof bankLinesCreateDealInput;
	'bankLines.bookAsPrivate': typeof bankLinesBookAsPrivateInput;
	'bankLines.ignore': typeof bankLinesIgnoreInput;
	'bankLines.reopen': typeof bankLinesReopenInput;
	'bankLines.delete': typeof bankLinesDeleteInput;
	'reports.getBalanceSheet': typeof reportsGetBalanceSheetInput;
	'reports.compareBalanceSheet': typeof reportsCompareBalanceSheetInput;
	'reports.getBalanceSheetByMonth': typeof reportsGetBalanceSheetByMonthInput;
	'reports.getProfitAndLoss': typeof reportsGetProfitAndLossInput;
	'reports.compareProfitAndLoss': typeof reportsCompareProfitAndLossInput;
	'reports.getProfitAndLossByMonth': typeof reportsGetProfitAndLossByMonthInput;
	'reports.getProfitAndLossBySection': typeof reportsGetProfitAndLossBySectionInput;
	'receipts.list': typeof receiptsListInput;
	'receipts.get': typeof receiptsGetInput;
	'receipts.download': typeof receiptsDownloadInput;
	'receipts.update': typeof receiptsUpdateInput;
	'receipts.delete': typeof receiptsDeleteInput;
	'expenses.list': typeof expensesListInput;
	'expenses.get': typeof expensesGetInput;
	'expenseTemplates.list': typeof expenseTemplatesListInput;
	'expenses.createDraft': typeof expensesCreateDraftInput;
	'expenses.delete': typeof expensesDeleteInput;
	'expenses.decide': typeof expensesDecideInput;
	'paymentRequests.list': typeof paymentRequestsListInput;
	'paymentRequests.get': typeof paymentRequestsGetInput;
	'paymentRequests.decide': typeof paymentRequestsDecideInput;
	'approvalRequests.list': typeof approvalRequestsListInput;
	'approvalRequests.get': typeof approvalRequestsGetInput;
	'approvalRequests.decide': typeof approvalRequestsDecideInput;
	'purchaseRequests.list': typeof purchaseRequestsListInput;
	'purchaseRequests.get': typeof purchaseRequestsGetInput;
	'purchaseRequests.decide': typeof purchaseRequestsDecideInput;
	'approvalRequests.listForms': typeof approvalRequestsListFormsInput;
	'approvalRoutes.list': typeof approvalRoutesListInput;
	'approvalRoutes.get': typeof approvalRoutesGetInput;
} = {
	'account.get': accountGetInput,
	'account.getCapabilities': accountGetCapabilitiesInput,
	'users.list': usersListInput,
	'companies.list': companiesListInput,
	'companies.get': companiesGetInput,
	'taxes.list': taxesListInput,
	'formOptions.get': formOptionsGetInput,
	'partners.list': partnersListInput,
	'partners.get': partnersGetInput,
	'partners.create': partnersCreateInput,
	'partners.update': partnersUpdateInput,
	'partners.delete': partnersDeleteInput,
	'accountItems.list': accountItemsListInput,
	'accountItems.get': accountItemsGetInput,
	'accountItems.create': accountItemsCreateInput,
	'items.list': itemsListInput,
	'items.get': itemsGetInput,
	'items.create': itemsCreateInput,
	'sections.list': sectionsListInput,
	'sections.get': sectionsGetInput,
	'sections.create': sectionsCreateInput,
	'tags.list': tagsListInput,
	'tags.get': tagsGetInput,
	'tags.create': tagsCreateInput,
	'items.update': itemsUpdateInput,
	'sections.update': sectionsUpdateInput,
	'tags.update': tagsUpdateInput,
	'items.delete': itemsDeleteInput,
	'sections.delete': sectionsDeleteInput,
	'tags.delete': tagsDeleteInput,
	'segmentTags.list': segmentTagsListInput,
	'segmentTags.create': segmentTagsCreateInput,
	'deals.list': dealsListInput,
	'deals.get': dealsGetInput,
	'deals.create': dealsCreateInput,
	'deals.update': dealsUpdateInput,
	'deals.delete': dealsDeleteInput,
	'dealPayments.create': dealPaymentsCreateInput,
	'dealPayments.update': dealPaymentsUpdateInput,
	'dealPayments.delete': dealPaymentsDeleteInput,
	'dealChanges.create': dealChangesCreateInput,
	'dealChanges.delete': dealChangesDeleteInput,
	'manualJournals.list': manualJournalsListInput,
	'manualJournals.get': manualJournalsGetInput,
	'manualJournals.create': manualJournalsCreateInput,
	'manualJournals.update': manualJournalsUpdateInput,
	'manualJournals.delete': manualJournalsDeleteInput,
	'journals.search': journalsSearchInput,
	'transfers.list': transfersListInput,
	'transfers.get': transfersGetInput,
	'transfers.create': transfersCreateInput,
	'transfers.delete': transfersDeleteInput,
	'walletables.list': walletablesListInput,
	'walletables.get': walletablesGetInput,
	'bankLines.list': bankLinesListInput,
	'bankLines.get': bankLinesGetInput,
	'bankLines.create': bankLinesCreateInput,
	'bankLines.settle': bankLinesSettleInput,
	'bankLines.createDeal': bankLinesCreateDealInput,
	'bankLines.bookAsPrivate': bankLinesBookAsPrivateInput,
	'bankLines.ignore': bankLinesIgnoreInput,
	'bankLines.reopen': bankLinesReopenInput,
	'bankLines.delete': bankLinesDeleteInput,
	'reports.getBalanceSheet': reportsGetBalanceSheetInput,
	'reports.compareBalanceSheet': reportsCompareBalanceSheetInput,
	'reports.getBalanceSheetByMonth': reportsGetBalanceSheetByMonthInput,
	'reports.getProfitAndLoss': reportsGetProfitAndLossInput,
	'reports.compareProfitAndLoss': reportsCompareProfitAndLossInput,
	'reports.getProfitAndLossByMonth': reportsGetProfitAndLossByMonthInput,
	'reports.getProfitAndLossBySection': reportsGetProfitAndLossBySectionInput,
	'receipts.list': receiptsListInput,
	'receipts.get': receiptsGetInput,
	'receipts.download': receiptsDownloadInput,
	'receipts.update': receiptsUpdateInput,
	'receipts.delete': receiptsDeleteInput,
	'expenses.list': expensesListInput,
	'expenses.get': expensesGetInput,
	'expenseTemplates.list': expenseTemplatesListInput,
	'expenses.createDraft': expensesCreateDraftInput,
	'expenses.delete': expensesDeleteInput,
	'expenses.decide': expensesDecideInput,
	'paymentRequests.list': paymentRequestsListInput,
	'paymentRequests.get': paymentRequestsGetInput,
	'paymentRequests.decide': paymentRequestsDecideInput,
	'approvalRequests.list': approvalRequestsListInput,
	'approvalRequests.get': approvalRequestsGetInput,
	'approvalRequests.decide': approvalRequestsDecideInput,
	'purchaseRequests.list': purchaseRequestsListInput,
	'purchaseRequests.get': purchaseRequestsGetInput,
	'purchaseRequests.decide': purchaseRequestsDecideInput,
	'approvalRequests.listForms': approvalRequestsListFormsInput,
	'approvalRoutes.list': approvalRoutesListInput,
	'approvalRoutes.get': approvalRoutesGetInput,
};
const accountGetOutput = z.looseObject({
	user: z
		.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			display_name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			first_name_kana: z.string().nullish(),
			last_name_kana: z.string().nullish(),
			companies: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						display_name: z.string().nullish(),
						role: z.string().nullish(),
						use_custom_role: z.boolean().nullish(),
						advisor_id: reference.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const accountGetCapabilitiesOutput = z.looseObject({
	wallet_txns: z
		.looseObject({
			confirm: z.boolean().nullish(),
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	deals: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	deal_linkage: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	transfers: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	docs: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	receipts: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	receipt_folders: z
		.looseObject({ read: z.boolean().nullish(), write: z.boolean().nullish() })
		.nullish(),
	receipt_stream_editor: z
		.looseObject({ read: z.boolean().nullish() })
		.nullish(),
	spreadsheets: z
		.looseObject({ create: z.boolean().nullish(), read: z.boolean().nullish() })
		.nullish(),
	expense_applications: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	expense_application_sync_payroll: z
		.looseObject({ create: z.boolean().nullish() })
		.nullish(),
	manage_bulk_expense_application_approvals: z
		.looseObject({ write: z.boolean().nullish() })
		.nullish(),
	payment_requests: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	payment_request_templates: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	approval_requests: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	purchase_requests: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	suspense_payments: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	reports: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	reports_income_expense: z
		.looseObject({ read: z.boolean().nullish() })
		.nullish(),
	reports_receivables: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	reports_payables: z
		.looseObject({ read: z.boolean().nullish(), write: z.boolean().nullish() })
		.nullish(),
	reports_purchase_budgets: z
		.looseObject({ read: z.boolean().nullish(), write: z.boolean().nullish() })
		.nullish(),
	reports_cash_balance: z
		.looseObject({ read: z.boolean().nullish() })
		.nullish(),
	reports_managements_planning: z
		.looseObject({ read: z.boolean().nullish(), write: z.boolean().nullish() })
		.nullish(),
	reports_managements_navigation: z
		.looseObject({ read: z.boolean().nullish(), write: z.boolean().nullish() })
		.nullish(),
	reports_managements_introduction: z
		.looseObject({ read: z.boolean().nullish() })
		.nullish(),
	reports_custom_reports_aggregate: z
		.looseObject({ read: z.boolean().nullish() })
		.nullish(),
	reports_pl: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	reports_bs: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	reports_general_ledgers: z
		.looseObject({ read: z.boolean().nullish() })
		.nullish(),
	reports_journals: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	manual_journals: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			allowed_target: z.string().nullish(),
		})
		.nullish(),
	fixed_assets: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	inventory_refreshes: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	biz_allocations: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	payment_records: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	annual_reports: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	consolidation: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	tax_reports: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	consumption_entries: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	tax_return: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	account_item_statements: z
		.looseObject({ read: z.boolean().nullish() })
		.nullish(),
	month_end: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	year_end: z
		.looseObject({ read: z.boolean().nullish(), update: z.boolean().nullish() })
		.nullish(),
	walletables: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			sync: z.boolean().nullish(),
		})
		.nullish(),
	companies: z
		.looseObject({ read: z.boolean().nullish(), update: z.boolean().nullish() })
		.nullish(),
	invitations: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	access_controls: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
			write: z.boolean().nullish(),
		})
		.nullish(),
	sign_in_logs: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	user_attribute_logs: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	app_role_logs: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	txn_relationship_logs: z
		.looseObject({ read: z.boolean().nullish() })
		.nullish(),
	backups: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	opening_balances: z
		.looseObject({ read: z.boolean().nullish(), update: z.boolean().nullish() })
		.nullish(),
	system_conversion: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	resets: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	partners: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	items: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	sections: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	tags: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	account_items: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	taxes: z
		.looseObject({ read: z.boolean().nullish(), update: z.boolean().nullish() })
		.nullish(),
	payroll_item_sets: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	user_matchers: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	deal_templates: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	manual_journal_templates: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	cost_allocations: z
		.looseObject({ read: z.boolean().nullish(), update: z.boolean().nullish() })
		.nullish(),
	approval_flow_routes: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	expense_application_templates: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	request_forms: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	system_messages_for_admin: z
		.looseObject({ read: z.boolean().nullish() })
		.nullish(),
	company_internal_announcements: z
		.looseObject({ update: z.boolean().nullish() })
		.nullish(),
	doc_change_logs: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	workflows: z
		.looseObject({
			read: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	oauth_applications: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	oauth_authorizations: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	division_tag_1: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	division_tag_2: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	division_tag_3: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	currencies: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	entries_reviews: z.looseObject({ read: z.boolean().nullish() }).nullish(),
	freee_cards_stream: z
		.looseObject({ confirm: z.boolean().nullish() })
		.nullish(),
	proxy_application_settings: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
	bank_accountant_staff_users: z
		.looseObject({
			read: z.boolean().nullish(),
			create: z.boolean().nullish(),
			update: z.boolean().nullish(),
			destroy: z.boolean().nullish(),
		})
		.nullish(),
});
const usersListOutput = z.looseObject({
	users: z.array(
		z.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			display_name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			first_name_kana: z.string().nullish(),
			last_name_kana: z.string().nullish(),
		}),
	),
});
const companiesListOutput = z.looseObject({
	companies: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			name_kana: z.string().nullish(),
			display_name: z.string().nullish(),
			company_number: z.string().nullish(),
			role: z.string().nullish(),
		}),
	),
});
const companiesGetOutput = z.looseObject({
	company: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			name_kana: z.string().nullish(),
			display_name: z.string().nullish(),
			tax_at_source_calc_type: numeric.nullish(),
			contact_name: z.string().nullish(),
			head_count: numeric.nullish(),
			corporate_number: z.string().nullish(),
			txn_number_format: z.string().nullish(),
			default_wallet_account_id: reference.nullish(),
			private_settlement: z.boolean().nullish(),
			minus_format: numeric.nullish(),
			org_code: numeric.nullish(),
			company_number: z.string().nullish(),
			role: z.string().nullish(),
			phone1: z.string().nullish(),
			phone2: z.string().nullish(),
			fax: z.string().nullish(),
			zipcode: z.string().nullish(),
			prefecture_code: numeric.nullish(),
			street_name1: z.string().nullish(),
			street_name2: z.string().nullish(),
			invoice_layout: z.string().nullish(),
			amount_fraction: numeric.nullish(),
			use_partner_code: z.boolean().nullish(),
			industry_class: z.string().nullish(),
			industry_code: z.string().nullish(),
			workflow_setting: z.string().nullish(),
			fiscal_years: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						use_industry_template: z.boolean().nullish(),
						indirect_write_off_method: z.boolean().nullish(),
						start_date: z.string().nullish(),
						end_date: z.string().nullish(),
						depreciation_record_method: numeric.nullish(),
						tax_method: numeric.nullish(),
						sales_tax_business_code: numeric.nullish(),
						tax_fraction: numeric.nullish(),
						tax_account_method: numeric.nullish(),
						return_code: numeric.nullish(),
						is_closed: z.boolean().nullish(),
						month_end_date: z.string().nullish(),
						temp_month_end_date: z.string().nullish(),
					}),
				)
				.nullish(),
			account_items: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						shortcut: z.string().nullish(),
						categories: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			tax_codes: z
				.array(
					z.looseObject({
						code: numeric.nullish(),
						name: z.string().nullish(),
						name_ja: z.string().nullish(),
					}),
				)
				.nullish(),
			items: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						shortcut1: z.string().nullish(),
						shortcut2: z.string().nullish(),
					}),
				)
				.nullish(),
			partners: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						code: z.string().nullish(),
						name: z.string().nullish(),
						shortcut1: z.string().nullish(),
						shortcut2: z.string().nullish(),
					}),
				)
				.nullish(),
			sections: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						shortcut1: z.string().nullish(),
						shortcut2: z.string().nullish(),
						indent_count: numeric.nullish(),
						parent_id: reference.nullish(),
					}),
				)
				.nullish(),
			tags: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						shortcut1: z.string().nullish(),
						shortcut2: z.string().nullish(),
					}),
				)
				.nullish(),
			walletables: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const taxesListOutput = z.looseObject({
	taxes: z.array(
		z.looseObject({
			code: numeric.nullish(),
			name: z.string().nullish(),
			name_ja: z.string().nullish(),
			display_category: z.string().nullish(),
			available: z.boolean().nullish(),
		}),
	),
});
const formOptionsGetOutput = z.looseObject({
	account_categories: z
		.array(
			z.looseObject({
				balance: z.string().nullish(),
				org_code: z.string().nullish(),
				role: z.string().nullish(),
				title: z.string().nullish(),
				desc: z.string().nullish(),
				account_items: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							desc: z.string().nullish(),
							help: z.string().nullish(),
							shortcut: z.string().nullish(),
							default_tax: z
								.looseObject({
									tax_rate_5: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_8: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_10: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_r8: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_5_exempt_80: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_5_exempt_50: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_8_exempt_80: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_8_exempt_50: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_10_exempt_80: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_10_exempt_50: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_r8_exempt_80: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_r8_exempt_50: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_5_exempt_70: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_5_exempt_30: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_8_exempt_70: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_8_exempt_30: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_10_exempt_70: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_10_exempt_30: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_r8_exempt_70: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									tax_rate_r8_exempt_30: z
										.looseObject({
											code: numeric.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							account_item: z
								.looseObject({
									a_chart_template_id: reference.nullish(),
									cf_category_id: reference.nullish(),
									company_id: reference.nullish(),
									corresponding_type_expense: numeric.nullish(),
									corresponding_type_income: numeric.nullish(),
									created_at: z.string().nullish(),
									entry_side: numeric.nullish(),
									id: reference.nullish(),
									master_code: z.string().nullish(),
									name: z.string().nullish(),
									origin_code: numeric.nullish(),
									report_order: numeric.nullish(),
									searchable: numeric.nullish(),
									shortcut: z.string().nullish(),
									shortcut_num: z.string().nullish(),
									status: numeric.nullish(),
									sys_locked: z.boolean().nullish(),
									tax_business_code: numeric.nullish(),
									tax_calc_type_code: numeric.nullish(),
									tax_code: numeric.nullish(),
									tax_truncate_code: numeric.nullish(),
									template_code: numeric.nullish(),
									updated_at: z.string().nullish(),
									walletable_id: reference.nullish(),
									walletable_type: z.string().nullish(),
									group_id: reference.nullish(),
									group_name: z.string().nullish(),
									group_index: numeric.nullish(),
									account_category_id: reference.nullish(),
									account_item_index: numeric.nullish(),
									a_report_code: numeric.nullish(),
									a_order: numeric.nullish(),
									category_entry_side: numeric.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	account_groups: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				account_structure_id: reference.nullish(),
				account_category_id: reference.nullish(),
				company_id: reference.nullish(),
				detail_type: numeric.nullish(),
				index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const partnersListOutput = z.looseObject({
	partners: z.array(
		z.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			available: z.boolean().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			org_code: numeric.nullish(),
			country_code: z.string().nullish(),
			long_name: z.string().nullish(),
			name_kana: z.string().nullish(),
			default_title: z.string().nullish(),
			phone: z.string().nullish(),
			contact_name: z.string().nullish(),
			email: z.string().nullish(),
			payer_walletable_id: reference.nullish(),
			transfer_fee_handling_side: z.string().nullish(),
			qualified_invoice_issuer: z.boolean().nullish(),
			invoice_registration_number: z.string().nullish(),
			address_attributes: z
				.looseObject({
					zipcode: z.string().nullish(),
					prefecture_code: numeric.nullish(),
					street_name1: z.string().nullish(),
					street_name2: z.string().nullish(),
				})
				.nullish(),
			partner_doc_setting_attributes: z
				.looseObject({ sending_method: z.string().nullish() })
				.nullish(),
			partner_bank_account_attributes: z
				.looseObject({
					bank_name: z.string().nullish(),
					bank_name_kana: z.string().nullish(),
					bank_code: z.string().nullish(),
					branch_name: z.string().nullish(),
					branch_kana: z.string().nullish(),
					branch_code: z.string().nullish(),
					account_type: z.string().nullish(),
					account_number: z.string().nullish(),
					account_name: z.string().nullish(),
					long_account_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
});
const partnersGetOutput = z.looseObject({
	partner: z
		.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			available: z.boolean().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			org_code: numeric.nullish(),
			country_code: z.string().nullish(),
			long_name: z.string().nullish(),
			name_kana: z.string().nullish(),
			default_title: z.string().nullish(),
			phone: z.string().nullish(),
			contact_name: z.string().nullish(),
			email: z.string().nullish(),
			payer_walletable_id: reference.nullish(),
			transfer_fee_handling_side: z.string().nullish(),
			qualified_invoice_issuer: z.boolean().nullish(),
			invoice_registration_number: z.string().nullish(),
			address_attributes: z
				.looseObject({
					zipcode: z.string().nullish(),
					prefecture_code: numeric.nullish(),
					street_name1: z.string().nullish(),
					street_name2: z.string().nullish(),
				})
				.nullish(),
			partner_doc_setting_attributes: z
				.looseObject({ sending_method: z.string().nullish() })
				.nullish(),
			partner_bank_account_attributes: z
				.looseObject({
					bank_name: z.string().nullish(),
					bank_name_kana: z.string().nullish(),
					bank_code: z.string().nullish(),
					branch_name: z.string().nullish(),
					branch_kana: z.string().nullish(),
					branch_code: z.string().nullish(),
					account_type: z.string().nullish(),
					account_number: z.string().nullish(),
					account_name: z.string().nullish(),
					long_account_name: z.string().nullish(),
				})
				.nullish(),
			payment_term_attributes: z
				.looseObject({
					cutoff_day: numeric.nullish(),
					additional_months: numeric.nullish(),
					fixed_day: numeric.nullish(),
				})
				.nullish(),
			invoice_payment_term_attributes: z
				.looseObject({
					cutoff_day: numeric.nullish(),
					additional_months: numeric.nullish(),
					fixed_day: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const partnersCreateOutput = z.looseObject({
	partner: z
		.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			available: z.boolean().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			org_code: numeric.nullish(),
			country_code: z.string().nullish(),
			long_name: z.string().nullish(),
			name_kana: z.string().nullish(),
			default_title: z.string().nullish(),
			phone: z.string().nullish(),
			contact_name: z.string().nullish(),
			email: z.string().nullish(),
			payer_walletable_id: reference.nullish(),
			transfer_fee_handling_side: z.string().nullish(),
			qualified_invoice_issuer: z.boolean().nullish(),
			invoice_registration_number: z.string().nullish(),
			address_attributes: z
				.looseObject({
					zipcode: z.string().nullish(),
					prefecture_code: numeric.nullish(),
					street_name1: z.string().nullish(),
					street_name2: z.string().nullish(),
				})
				.nullish(),
			partner_doc_setting_attributes: z
				.looseObject({ sending_method: z.string().nullish() })
				.nullish(),
			partner_bank_account_attributes: z
				.looseObject({
					bank_name: z.string().nullish(),
					bank_name_kana: z.string().nullish(),
					bank_code: z.string().nullish(),
					branch_name: z.string().nullish(),
					branch_kana: z.string().nullish(),
					branch_code: z.string().nullish(),
					account_type: z.string().nullish(),
					account_number: z.string().nullish(),
					account_name: z.string().nullish(),
					long_account_name: z.string().nullish(),
				})
				.nullish(),
			payment_term_attributes: z
				.looseObject({
					cutoff_day: numeric.nullish(),
					additional_months: numeric.nullish(),
					fixed_day: numeric.nullish(),
				})
				.nullish(),
			invoice_payment_term_attributes: z
				.looseObject({
					cutoff_day: numeric.nullish(),
					additional_months: numeric.nullish(),
					fixed_day: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const partnersUpdateOutput = z.looseObject({
	partner: z
		.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			available: z.boolean().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			org_code: numeric.nullish(),
			country_code: z.string().nullish(),
			long_name: z.string().nullish(),
			name_kana: z.string().nullish(),
			default_title: z.string().nullish(),
			phone: z.string().nullish(),
			contact_name: z.string().nullish(),
			email: z.string().nullish(),
			payer_walletable_id: reference.nullish(),
			transfer_fee_handling_side: z.string().nullish(),
			qualified_invoice_issuer: z.boolean().nullish(),
			invoice_registration_number: z.string().nullish(),
			address_attributes: z
				.looseObject({
					zipcode: z.string().nullish(),
					prefecture_code: numeric.nullish(),
					street_name1: z.string().nullish(),
					street_name2: z.string().nullish(),
				})
				.nullish(),
			partner_doc_setting_attributes: z
				.looseObject({ sending_method: z.string().nullish() })
				.nullish(),
			partner_bank_account_attributes: z
				.looseObject({
					bank_name: z.string().nullish(),
					bank_name_kana: z.string().nullish(),
					bank_code: z.string().nullish(),
					branch_name: z.string().nullish(),
					branch_kana: z.string().nullish(),
					branch_code: z.string().nullish(),
					account_type: z.string().nullish(),
					account_number: z.string().nullish(),
					account_name: z.string().nullish(),
					long_account_name: z.string().nullish(),
				})
				.nullish(),
			payment_term_attributes: z
				.looseObject({
					cutoff_day: numeric.nullish(),
					additional_months: numeric.nullish(),
					fixed_day: numeric.nullish(),
				})
				.nullish(),
			invoice_payment_term_attributes: z
				.looseObject({
					cutoff_day: numeric.nullish(),
					additional_months: numeric.nullish(),
					fixed_day: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const partnersDeleteOutput = z.null();
const accountItemsListOutput = z.looseObject({
	account_items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			tax_code: numeric.nullish(),
			shortcut: z.string().nullish(),
			shortcut_num: z.string().nullish(),
			code: z.string().nullish(),
			default_tax_code: numeric.nullish(),
			account_category: z.string().nullish(),
			account_category_id: reference.nullish(),
			categories: z.array(z.string()).nullish(),
			available: z.boolean().nullish(),
			walletable_id: reference.nullish(),
			group_name: z.string().nullish(),
			group_id: reference.nullish(),
			corresponding_income_name: z.string().nullish(),
			corresponding_income_id: reference.nullish(),
			corresponding_expense_name: z.string().nullish(),
			corresponding_expense_id: reference.nullish(),
			update_date: z.string().nullish(),
		}),
	),
});
const accountItemsGetOutput = z.looseObject({
	account_item: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			company_id: reference.nullish(),
			tax_code: numeric.nullish(),
			account_category: z.string().nullish(),
			account_category_id: reference.nullish(),
			shortcut: z.string().nullish(),
			shortcut_num: z.string().nullish(),
			code: z.string().nullish(),
			searchable: numeric.nullish(),
			accumulated_dep_account_item_name: z.string().nullish(),
			accumulated_dep_account_item_id: reference.nullish(),
			items: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			partners: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			available: z.boolean().nullish(),
			walletable_id: reference.nullish(),
			group_name: z.string().nullish(),
			group_id: reference.nullish(),
			corresponding_income_name: z.string().nullish(),
			corresponding_income_id: reference.nullish(),
			corresponding_expense_name: z.string().nullish(),
			corresponding_expense_id: reference.nullish(),
			default_tax_code: numeric.nullish(),
			categories: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const accountItemsCreateOutput = z.looseObject({
	account_item: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			company_id: reference.nullish(),
			tax_code: numeric.nullish(),
			account_category: z.string().nullish(),
			account_category_id: reference.nullish(),
			shortcut: z.string().nullish(),
			shortcut_num: z.string().nullish(),
			code: z.string().nullish(),
			searchable: numeric.nullish(),
			accumulated_dep_account_item_name: z.string().nullish(),
			accumulated_dep_account_item_id: reference.nullish(),
			items: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			partners: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			available: z.boolean().nullish(),
			walletable_id: reference.nullish(),
			group_name: z.string().nullish(),
			group_id: reference.nullish(),
			corresponding_income_name: z.string().nullish(),
			corresponding_income_id: reference.nullish(),
			corresponding_expense_name: z.string().nullish(),
			corresponding_expense_id: reference.nullish(),
			default_tax_code: numeric.nullish(),
			categories: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const itemsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			available: z.boolean().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
		}),
	),
});
const itemsGetOutput = z.looseObject({
	item: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			available: z.boolean().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
		})
		.nullish(),
});
const itemsCreateOutput = z.looseObject({
	item: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			available: z.boolean().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
		})
		.nullish(),
});
const sectionsListOutput = z.looseObject({
	sections: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			available: z.boolean().nullish(),
			long_name: z.string().nullish(),
			company_id: reference.nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
			indent_count: numeric.nullish(),
			parent_id: reference.nullish(),
			update_date: z.string().nullish(),
		}),
	),
});
const sectionsGetOutput = z.looseObject({
	section: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			available: z.boolean().nullish(),
			long_name: z.string().nullish(),
			company_id: reference.nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
			indent_count: numeric.nullish(),
			parent_id: reference.nullish(),
			update_date: z.string().nullish(),
		})
		.nullish(),
});
const sectionsCreateOutput = z.looseObject({
	section: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			available: z.boolean().nullish(),
			long_name: z.string().nullish(),
			company_id: reference.nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
			indent_count: numeric.nullish(),
			parent_id: reference.nullish(),
			update_date: z.string().nullish(),
		})
		.nullish(),
});
const tagsListOutput = z.looseObject({
	tags: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
		}),
	),
});
const tagsGetOutput = z.looseObject({
	tag: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
		})
		.nullish(),
});
const tagsCreateOutput = z.looseObject({
	tag: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
		})
		.nullish(),
});
const itemsUpdateOutput = z.looseObject({
	item: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			available: z.boolean().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
		})
		.nullish(),
});
const sectionsUpdateOutput = z.looseObject({
	section: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			available: z.boolean().nullish(),
			long_name: z.string().nullish(),
			company_id: reference.nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
			indent_count: numeric.nullish(),
			parent_id: reference.nullish(),
			update_date: z.string().nullish(),
		})
		.nullish(),
});
const tagsUpdateOutput = z.looseObject({
	tag: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			update_date: z.string().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
		})
		.nullish(),
});
const itemsDeleteOutput = z.null();
const sectionsDeleteOutput = z.null();
const tagsDeleteOutput = z.null();
const segmentTagsListOutput = z.looseObject({
	segment_tags: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
			update_date: z.string().nullish(),
		}),
	),
});
const segmentTagsCreateOutput = z.looseObject({
	segment_tag: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			shortcut1: z.string().nullish(),
			shortcut2: z.string().nullish(),
			code: z.string().nullish(),
			update_date: z.string().nullish(),
		})
		.nullish(),
});
const dealsListOutput = z.looseObject({
	deals: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			type: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			ref_number: z.string().nullish(),
			status: z.string().nullish(),
			deal_origin_name: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						account_item_code: z.string().nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
					}),
				)
				.nullish(),
			accruals: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						tag_ids: z.array(reference).nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_3_tag_id: reference.nullish(),
					}),
				)
				.nullish(),
			renews: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						update_date: z.string().nullish(),
						renew_target_id: reference.nullish(),
						renew_target_type: z.string().nullish(),
						details: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									entry_side: z.string().nullish(),
									account_item_id: reference.nullish(),
									tax_code: numeric.nullish(),
									partner_id: reference.nullish(),
									partner_code: z.string().nullish(),
									item_id: reference.nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
									amount: numeric.nullish(),
									vat: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
						from_walletable_type: z.string().nullish(),
						from_walletable_id: reference.nullish(),
						amount: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
			receipts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						status: z.string().nullish(),
						description: z.string().nullish(),
						mime_type: z.string().nullish(),
						issue_date: z.string().nullish(),
						origin: z.string().nullish(),
						qualified_invoice: z.string().nullish(),
						invoice_registration_number: z.string().nullish(),
						document_type: z.string().nullish(),
						created_at: z.string().nullish(),
						file_src: z.string().nullish(),
						user: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								display_name: z.string().nullish(),
							})
							.nullish(),
						receipt_metadatum: z
							.looseObject({
								partner_name: z.string().nullish(),
								issue_date: z.string().nullish(),
								amount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	meta: z.looseObject({ total_count: numeric.nullish() }).nullish(),
});
const dealsGetOutput = z.looseObject({
	deal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			type: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			ref_number: z.string().nullish(),
			status: z.string().nullish(),
			deal_origin_name: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						account_item_code: z.string().nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
					}),
				)
				.nullish(),
			accruals: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						tag_ids: z.array(reference).nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_3_tag_id: reference.nullish(),
					}),
				)
				.nullish(),
			renews: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						update_date: z.string().nullish(),
						renew_target_id: reference.nullish(),
						renew_target_type: z.string().nullish(),
						details: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									entry_side: z.string().nullish(),
									account_item_id: reference.nullish(),
									tax_code: numeric.nullish(),
									partner_id: reference.nullish(),
									partner_code: z.string().nullish(),
									item_id: reference.nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
									amount: numeric.nullish(),
									vat: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
						from_walletable_type: z.string().nullish(),
						from_walletable_id: reference.nullish(),
						amount: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
			receipts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						status: z.string().nullish(),
						description: z.string().nullish(),
						mime_type: z.string().nullish(),
						issue_date: z.string().nullish(),
						origin: z.string().nullish(),
						qualified_invoice: z.string().nullish(),
						invoice_registration_number: z.string().nullish(),
						document_type: z.string().nullish(),
						created_at: z.string().nullish(),
						file_src: z.string().nullish(),
						user: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								display_name: z.string().nullish(),
							})
							.nullish(),
						receipt_metadatum: z
							.looseObject({
								partner_name: z.string().nullish(),
								issue_date: z.string().nullish(),
								amount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const dealsCreateOutput = z.looseObject({
	deal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			type: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			ref_number: z.string().nullish(),
			status: z.string().nullish(),
			deal_origin_name: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						account_item_code: z.string().nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
						from_walletable_type: z.string().nullish(),
						from_walletable_id: reference.nullish(),
						amount: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
			receipts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						status: z.string().nullish(),
						description: z.string().nullish(),
						mime_type: z.string().nullish(),
						issue_date: z.string().nullish(),
						origin: z.string().nullish(),
						qualified_invoice: z.string().nullish(),
						invoice_registration_number: z.string().nullish(),
						document_type: z.string().nullish(),
						created_at: z.string().nullish(),
						file_src: z.string().nullish(),
						user: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								display_name: z.string().nullish(),
							})
							.nullish(),
						receipt_metadatum: z
							.looseObject({
								partner_name: z.string().nullish(),
								issue_date: z.string().nullish(),
								amount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const dealsUpdateOutput = z.looseObject({
	deal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			type: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			ref_number: z.string().nullish(),
			status: z.string().nullish(),
			deal_origin_name: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						account_item_code: z.string().nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
					}),
				)
				.nullish(),
			accruals: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						tag_ids: z.array(reference).nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_3_tag_id: reference.nullish(),
					}),
				)
				.nullish(),
			renews: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						update_date: z.string().nullish(),
						renew_target_id: reference.nullish(),
						renew_target_type: z.string().nullish(),
						details: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									entry_side: z.string().nullish(),
									account_item_id: reference.nullish(),
									tax_code: numeric.nullish(),
									partner_id: reference.nullish(),
									partner_code: z.string().nullish(),
									item_id: reference.nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
									amount: numeric.nullish(),
									vat: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
						from_walletable_type: z.string().nullish(),
						from_walletable_id: reference.nullish(),
						amount: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
			receipts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						status: z.string().nullish(),
						description: z.string().nullish(),
						mime_type: z.string().nullish(),
						issue_date: z.string().nullish(),
						origin: z.string().nullish(),
						qualified_invoice: z.string().nullish(),
						invoice_registration_number: z.string().nullish(),
						document_type: z.string().nullish(),
						created_at: z.string().nullish(),
						file_src: z.string().nullish(),
						user: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								display_name: z.string().nullish(),
							})
							.nullish(),
						receipt_metadatum: z
							.looseObject({
								partner_name: z.string().nullish(),
								issue_date: z.string().nullish(),
								amount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const dealsDeleteOutput = z.null();
const dealPaymentsCreateOutput = z.looseObject({
	deal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			type: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			ref_number: z.string().nullish(),
			status: z.string().nullish(),
			deal_origin_name: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						account_item_code: z.string().nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
					}),
				)
				.nullish(),
			accruals: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						tag_ids: z.array(reference).nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_3_tag_id: reference.nullish(),
					}),
				)
				.nullish(),
			renews: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						update_date: z.string().nullish(),
						renew_target_id: reference.nullish(),
						renew_target_type: z.string().nullish(),
						details: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									entry_side: z.string().nullish(),
									account_item_id: reference.nullish(),
									tax_code: numeric.nullish(),
									partner_id: reference.nullish(),
									partner_code: z.string().nullish(),
									item_id: reference.nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
									amount: numeric.nullish(),
									vat: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
						from_walletable_type: z.string().nullish(),
						from_walletable_id: reference.nullish(),
						amount: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
			receipts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						status: z.string().nullish(),
						description: z.string().nullish(),
						mime_type: z.string().nullish(),
						issue_date: z.string().nullish(),
						origin: z.string().nullish(),
						qualified_invoice: z.string().nullish(),
						invoice_registration_number: z.string().nullish(),
						document_type: z.string().nullish(),
						created_at: z.string().nullish(),
						file_src: z.string().nullish(),
						user: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								display_name: z.string().nullish(),
							})
							.nullish(),
						receipt_metadatum: z
							.looseObject({
								partner_name: z.string().nullish(),
								issue_date: z.string().nullish(),
								amount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const dealPaymentsUpdateOutput = z.looseObject({
	deal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			type: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			ref_number: z.string().nullish(),
			status: z.string().nullish(),
			deal_origin_name: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						account_item_code: z.string().nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
					}),
				)
				.nullish(),
			accruals: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						tag_ids: z.array(reference).nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_3_tag_id: reference.nullish(),
					}),
				)
				.nullish(),
			renews: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						update_date: z.string().nullish(),
						renew_target_id: reference.nullish(),
						renew_target_type: z.string().nullish(),
						details: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									entry_side: z.string().nullish(),
									account_item_id: reference.nullish(),
									tax_code: numeric.nullish(),
									partner_id: reference.nullish(),
									partner_code: z.string().nullish(),
									item_id: reference.nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
									amount: numeric.nullish(),
									vat: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
						from_walletable_type: z.string().nullish(),
						from_walletable_id: reference.nullish(),
						amount: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
			receipts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						status: z.string().nullish(),
						description: z.string().nullish(),
						mime_type: z.string().nullish(),
						issue_date: z.string().nullish(),
						origin: z.string().nullish(),
						qualified_invoice: z.string().nullish(),
						invoice_registration_number: z.string().nullish(),
						document_type: z.string().nullish(),
						created_at: z.string().nullish(),
						file_src: z.string().nullish(),
						user: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								display_name: z.string().nullish(),
							})
							.nullish(),
						receipt_metadatum: z
							.looseObject({
								partner_name: z.string().nullish(),
								issue_date: z.string().nullish(),
								amount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const dealPaymentsDeleteOutput = z.null();
const dealChangesCreateOutput = z.looseObject({
	deal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			type: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			ref_number: z.string().nullish(),
			status: z.string().nullish(),
			deal_origin_name: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						account_item_code: z.string().nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
					}),
				)
				.nullish(),
			accruals: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						tag_ids: z.array(reference).nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_3_tag_id: reference.nullish(),
					}),
				)
				.nullish(),
			renews: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						update_date: z.string().nullish(),
						renew_target_id: reference.nullish(),
						renew_target_type: z.string().nullish(),
						details: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									entry_side: z.string().nullish(),
									account_item_id: reference.nullish(),
									tax_code: numeric.nullish(),
									partner_id: reference.nullish(),
									partner_code: z.string().nullish(),
									item_id: reference.nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
									amount: numeric.nullish(),
									vat: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
						from_walletable_type: z.string().nullish(),
						from_walletable_id: reference.nullish(),
						amount: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
			receipts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						status: z.string().nullish(),
						description: z.string().nullish(),
						mime_type: z.string().nullish(),
						issue_date: z.string().nullish(),
						origin: z.string().nullish(),
						qualified_invoice: z.string().nullish(),
						invoice_registration_number: z.string().nullish(),
						document_type: z.string().nullish(),
						created_at: z.string().nullish(),
						file_src: z.string().nullish(),
						user: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								display_name: z.string().nullish(),
							})
							.nullish(),
						receipt_metadatum: z
							.looseObject({
								partner_name: z.string().nullish(),
								issue_date: z.string().nullish(),
								amount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const dealChangesDeleteOutput = z.looseObject({
	deal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			type: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			ref_number: z.string().nullish(),
			status: z.string().nullish(),
			deal_origin_name: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						account_item_code: z.string().nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
					}),
				)
				.nullish(),
			accruals: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						tag_ids: z.array(reference).nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
						entry_side: z.string().nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_3_tag_id: reference.nullish(),
					}),
				)
				.nullish(),
			renews: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						update_date: z.string().nullish(),
						renew_target_id: reference.nullish(),
						renew_target_type: z.string().nullish(),
						details: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									entry_side: z.string().nullish(),
									account_item_id: reference.nullish(),
									tax_code: numeric.nullish(),
									partner_id: reference.nullish(),
									partner_code: z.string().nullish(),
									item_id: reference.nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
									amount: numeric.nullish(),
									vat: numeric.nullish(),
									description: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
						from_walletable_type: z.string().nullish(),
						from_walletable_id: reference.nullish(),
						amount: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
			receipts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						status: z.string().nullish(),
						description: z.string().nullish(),
						mime_type: z.string().nullish(),
						issue_date: z.string().nullish(),
						origin: z.string().nullish(),
						qualified_invoice: z.string().nullish(),
						invoice_registration_number: z.string().nullish(),
						document_type: z.string().nullish(),
						created_at: z.string().nullish(),
						file_src: z.string().nullish(),
						user: z
							.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								display_name: z.string().nullish(),
							})
							.nullish(),
						receipt_metadatum: z
							.looseObject({
								partner_name: z.string().nullish(),
								issue_date: z.string().nullish(),
								amount: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const manualJournalsListOutput = z.looseObject({
	manual_journals: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			adjustment: z.boolean().nullish(),
			txn_number: z.string().nullish(),
			ref_number: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						entry_side: z.string().nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_name: z.string().nullish(),
						partner_code: z.string().nullish(),
						partner_long_name: z.string().nullish(),
						item_id: reference.nullish(),
						item_name: z.string().nullish(),
						section_id: reference.nullish(),
						section_name: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						tag_names: z.array(z.string()).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_name: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_name: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_name: z.string().nullish(),
						account_item_code: z.string().nullish(),
						item_code: z.string().nullish(),
						section_code: z.string().nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			receipt_ids: z.array(reference).nullish(),
		}),
	),
});
const manualJournalsGetOutput = z.looseObject({
	manual_journal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			adjustment: z.boolean().nullish(),
			txn_number: z.string().nullish(),
			ref_number: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						entry_side: z.string().nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_name: z.string().nullish(),
						partner_code: z.string().nullish(),
						partner_long_name: z.string().nullish(),
						item_id: reference.nullish(),
						item_name: z.string().nullish(),
						section_id: reference.nullish(),
						section_name: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						tag_names: z.array(z.string()).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_name: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_name: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_name: z.string().nullish(),
						account_item_code: z.string().nullish(),
						item_code: z.string().nullish(),
						section_code: z.string().nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			receipt_ids: z.array(reference).nullish(),
		})
		.nullish(),
});
const manualJournalsCreateOutput = z.looseObject({
	manual_journal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			adjustment: z.boolean().nullish(),
			txn_number: z.string().nullish(),
			ref_number: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						entry_side: z.string().nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_name: z.string().nullish(),
						partner_code: z.string().nullish(),
						partner_long_name: z.string().nullish(),
						item_id: reference.nullish(),
						item_name: z.string().nullish(),
						section_id: reference.nullish(),
						section_name: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						tag_names: z.array(z.string()).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_name: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_name: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_name: z.string().nullish(),
						account_item_code: z.string().nullish(),
						item_code: z.string().nullish(),
						section_code: z.string().nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			receipt_ids: z.array(reference).nullish(),
		})
		.nullish(),
});
const manualJournalsUpdateOutput = z.looseObject({
	manual_journal: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			issue_date: z.string().nullish(),
			adjustment: z.boolean().nullish(),
			txn_number: z.string().nullish(),
			ref_number: z.string().nullish(),
			details: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						entry_side: z.string().nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						partner_name: z.string().nullish(),
						partner_code: z.string().nullish(),
						partner_long_name: z.string().nullish(),
						item_id: reference.nullish(),
						item_name: z.string().nullish(),
						section_id: reference.nullish(),
						section_name: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						tag_names: z.array(z.string()).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_name: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_name: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_name: z.string().nullish(),
						account_item_code: z.string().nullish(),
						item_code: z.string().nullish(),
						section_code: z.string().nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_code: z.string().nullish(),
						amount: numeric.nullish(),
						vat: numeric.nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			receipt_ids: z.array(reference).nullish(),
		})
		.nullish(),
});
const manualJournalsDeleteOutput = z.null();
const journalsSearchOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			deal_id: reference.nullish(),
			txn_date: z.string().nullish(),
			txn_number: z.string().nullish(),
			adjustment: z.boolean().nullish(),
			approval_status: z.string().nullish(),
			create_user_id: reference.nullish(),
			last_approver_user_id: reference.nullish(),
			current_approver_user_ids: z.array(reference).nullish(),
			ref_number: z.string().nullish(),
			deal_origin_name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			receipt_ids: z.array(reference).nullish(),
			debit: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						line_type: z.string().nullish(),
						account_item_id: reference.nullish(),
						amount: numeric.nullish(),
						net_amount: numeric.nullish(),
						vat: numeric.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						segment_tag_1_id: reference.nullish(),
						segment_tag_2_id: reference.nullish(),
						segment_tag_3_id: reference.nullish(),
						memo_tag_ids: z.array(reference).nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
			credit: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						line_type: z.string().nullish(),
						account_item_id: reference.nullish(),
						amount: numeric.nullish(),
						net_amount: numeric.nullish(),
						vat: numeric.nullish(),
						tax_code: numeric.nullish(),
						partner_id: reference.nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						segment_tag_1_id: reference.nullish(),
						segment_tag_2_id: reference.nullish(),
						segment_tag_3_id: reference.nullish(),
						memo_tag_ids: z.array(reference).nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	next_page_token: z.string().nullish(),
});
const transfersListOutput = z.looseObject({
	transfers: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			amount: numeric.nullish(),
			date: z.string().nullish(),
			from_walletable_type: z.string().nullish(),
			from_walletable_id: reference.nullish(),
			from_partner_id: reference.nullish(),
			from_partner_code: z.string().nullish(),
			from_section_id: reference.nullish(),
			from_section_code: z.string().nullish(),
			from_item_id: reference.nullish(),
			from_item_code: z.string().nullish(),
			from_tag_ids: z.array(reference).nullish(),
			from_segment_1_tag_id: reference.nullish(),
			from_segment_1_tag_code: z.string().nullish(),
			from_segment_2_tag_id: reference.nullish(),
			from_segment_2_tag_code: z.string().nullish(),
			from_segment_3_tag_id: reference.nullish(),
			from_segment_3_tag_code: z.string().nullish(),
			to_walletable_type: z.string().nullish(),
			to_walletable_id: reference.nullish(),
			description: z.string().nullish(),
			to_walletables: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						id: reference.nullish(),
						amount: numeric.nullish(),
						description: z.string().nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const transfersGetOutput = z.looseObject({
	transfer: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			amount: numeric.nullish(),
			date: z.string().nullish(),
			from_walletable_type: z.string().nullish(),
			from_walletable_id: reference.nullish(),
			from_partner_id: reference.nullish(),
			from_partner_code: z.string().nullish(),
			from_section_id: reference.nullish(),
			from_section_code: z.string().nullish(),
			from_item_id: reference.nullish(),
			from_item_code: z.string().nullish(),
			from_tag_ids: z.array(reference).nullish(),
			from_segment_1_tag_id: reference.nullish(),
			from_segment_1_tag_code: z.string().nullish(),
			from_segment_2_tag_id: reference.nullish(),
			from_segment_2_tag_code: z.string().nullish(),
			from_segment_3_tag_id: reference.nullish(),
			from_segment_3_tag_code: z.string().nullish(),
			to_walletable_type: z.string().nullish(),
			to_walletable_id: reference.nullish(),
			description: z.string().nullish(),
			to_walletables: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						id: reference.nullish(),
						amount: numeric.nullish(),
						description: z.string().nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const transfersCreateOutput = z.looseObject({
	transfer: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			amount: numeric.nullish(),
			date: z.string().nullish(),
			from_walletable_type: z.string().nullish(),
			from_walletable_id: reference.nullish(),
			from_partner_id: reference.nullish(),
			from_partner_code: z.string().nullish(),
			from_section_id: reference.nullish(),
			from_section_code: z.string().nullish(),
			from_item_id: reference.nullish(),
			from_item_code: z.string().nullish(),
			from_tag_ids: z.array(reference).nullish(),
			from_segment_1_tag_id: reference.nullish(),
			from_segment_1_tag_code: z.string().nullish(),
			from_segment_2_tag_id: reference.nullish(),
			from_segment_2_tag_code: z.string().nullish(),
			from_segment_3_tag_id: reference.nullish(),
			from_segment_3_tag_code: z.string().nullish(),
			to_walletable_type: z.string().nullish(),
			to_walletable_id: reference.nullish(),
			description: z.string().nullish(),
			to_walletables: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						id: reference.nullish(),
						amount: numeric.nullish(),
						description: z.string().nullish(),
						partner_id: reference.nullish(),
						partner_code: z.string().nullish(),
						section_id: reference.nullish(),
						section_code: z.string().nullish(),
						item_id: reference.nullish(),
						item_code: z.string().nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_1_tag_code: z.string().nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_2_tag_code: z.string().nullish(),
						segment_3_tag_id: reference.nullish(),
						segment_3_tag_code: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const transfersDeleteOutput = z.null();
const walletablesListOutput = z.looseObject({
	walletables: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			bank_id: reference.nullish(),
			type: z.string().nullish(),
			last_synced_at: z.string().nullish(),
			sync_status: z.string().nullish(),
			last_balance: numeric.nullish(),
			walletable_balance: numeric.nullish(),
			update_date: z.string().nullish(),
		}),
	),
	meta: z.looseObject({ up_to_date: z.boolean().nullish() }).nullish(),
});
const walletablesGetOutput = z.looseObject({
	walletable: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			bank_id: reference.nullish(),
			type: z.string().nullish(),
			last_synced_at: z.string().nullish(),
			sync_status: z.string().nullish(),
			last_balance: numeric.nullish(),
			walletable_balance: numeric.nullish(),
			update_date: z.string().nullish(),
		})
		.nullish(),
	meta: z.looseObject({ up_to_date: z.boolean().nullish() }).nullish(),
});
const bankLinesListOutput = z.looseObject({
	wallet_txns: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			balance: numeric.nullish(),
			entry_side: z.string().nullish(),
			walletable_type: z.string().nullish(),
			walletable_id: reference.nullish(),
			description: z.string().nullish(),
			status: numeric.nullish(),
			rule_matched: z.boolean().nullish(),
		}),
	),
});
const bankLinesGetOutput = z.looseObject({
	wallet_txn: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			balance: numeric.nullish(),
			entry_side: z.string().nullish(),
			walletable_type: z.string().nullish(),
			walletable_id: reference.nullish(),
			description: z.string().nullish(),
			status: numeric.nullish(),
			rule_matched: z.boolean().nullish(),
		})
		.nullish(),
});
const bankLinesCreateOutput = z.looseObject({
	wallet_txn: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			date: z.string().nullish(),
			amount: numeric.nullish(),
			due_amount: numeric.nullish(),
			balance: numeric.nullish(),
			entry_side: z.string().nullish(),
			walletable_type: z.string().nullish(),
			walletable_id: reference.nullish(),
			description: z.string().nullish(),
			status: numeric.nullish(),
			rule_matched: z.boolean().nullish(),
		})
		.nullish(),
});
const bankLinesSettleOutput = z.looseObject({
	wallet_txn_id: reference.nullish(),
	deal_ids: z.array(reference),
	new_deal_id: reference.nullish(),
});
const bankLinesCreateDealOutput = z.looseObject({
	deal_ids: z.array(reference),
});
const bankLinesBookAsPrivateOutput = z.looseObject({
	deal_id: reference.nullish(),
});
const bankLinesIgnoreOutput = z.null();
const bankLinesReopenOutput = z.null();
const bankLinesDeleteOutput = z.null();
const reportsGetBalanceSheetOutput = z.looseObject({
	balance_sheet_trial: z
		.looseObject({
			company_id: reference.nullish(),
			fiscal_year_id: reference.nullish(),
			fiscal_year: numeric.nullish(),
			start_month: numeric.nullish(),
			end_month: numeric.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			account_item_display_type: z.string().nullish(),
			breakdown_display_type: z.string().nullish(),
			partner_ids: z.array(reference).nullish(),
			partner_codes: z.array(z.string()).nullish(),
			item_ids: z.array(reference).nullish(),
			section_ids: z.array(reference).nullish(),
			tag_ids: z.array(reference).nullish(),
			segment_tag_1_ids: z.array(reference).nullish(),
			segment_tag_2_ids: z.array(reference).nullish(),
			segment_tag_3_ids: z.array(reference).nullish(),
			adjustment: z.string().nullish(),
			approval_flow_status: z.string().nullish(),
			tag_sort_key: z.string().nullish(),
			created_at: z.string().nullish(),
			balances: z
				.array(
					z.union([
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							total_line: z.boolean().nullish(),
							parent_account_category_name: z.string().nullish(),
							opening_balance: numeric.nullish(),
							debit_amount: numeric.nullish(),
							credit_amount: numeric.nullish(),
							closing_balance: numeric.nullish(),
							composition_ratio: numeric.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_group_name: z.string().nullish(),
							opening_balance: numeric.nullish(),
							debit_amount: numeric.nullish(),
							credit_amount: numeric.nullish(),
							closing_balance: numeric.nullish(),
							composition_ratio: numeric.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_item_id: reference.nullish(),
							account_item_name: z.string().nullish(),
							opening_balance: numeric.nullish(),
							debit_amount: numeric.nullish(),
							credit_amount: numeric.nullish(),
							closing_balance: numeric.nullish(),
							composition_ratio: numeric.nullish(),
							breakdowns: z
								.array(
									z.looseObject({
										line_type: z.string().nullish(),
										tag_type: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										opening_balance: numeric.nullish(),
										debit_amount: numeric.nullish(),
										credit_amount: numeric.nullish(),
										closing_balance: numeric.nullish(),
										composition_ratio: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
					]),
				)
				.nullish(),
		})
		.nullish(),
	up_to_date: z.boolean().nullish(),
	up_to_date_reasons: z.array(
		z.looseObject({
			code: z.string().nullish(),
			message: z.string().nullish(),
		}),
	),
});
const reportsCompareBalanceSheetOutput = z.looseObject({
	balance_sheet_trial_two_years: z
		.looseObject({
			company_id: reference.nullish(),
			fiscal_year_id: reference.nullish(),
			fiscal_year: numeric.nullish(),
			start_month: numeric.nullish(),
			end_month: numeric.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			account_item_display_type: z.string().nullish(),
			breakdown_display_type: z.string().nullish(),
			partner_ids: z.array(reference).nullish(),
			partner_codes: z.array(z.string()).nullish(),
			item_ids: z.array(reference).nullish(),
			section_ids: z.array(reference).nullish(),
			tag_ids: z.array(reference).nullish(),
			segment_tag_1_ids: z.array(reference).nullish(),
			segment_tag_2_ids: z.array(reference).nullish(),
			segment_tag_3_ids: z.array(reference).nullish(),
			adjustment: z.string().nullish(),
			approval_flow_status: z.string().nullish(),
			tag_sort_key: z.string().nullish(),
			created_at: z.string().nullish(),
			balances: z
				.array(
					z.union([
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							total_line: z.boolean().nullish(),
							parent_account_category_name: z.string().nullish(),
							last_year_closing_balance: numeric.nullish(),
							closing_balance: numeric.nullish(),
							year_on_year: numeric.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_group_name: z.string().nullish(),
							last_year_closing_balance: numeric.nullish(),
							closing_balance: numeric.nullish(),
							year_on_year: numeric.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_item_id: reference.nullish(),
							account_item_name: z.string().nullish(),
							last_year_closing_balance: numeric.nullish(),
							closing_balance: numeric.nullish(),
							year_on_year: numeric.nullish(),
							breakdowns: z
								.array(
									z.looseObject({
										line_type: z.string().nullish(),
										tag_type: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										last_year_closing_balance: numeric.nullish(),
										closing_balance: numeric.nullish(),
										year_on_year: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
					]),
				)
				.nullish(),
		})
		.nullish(),
	up_to_date: z.boolean().nullish(),
	up_to_date_reasons: z.array(
		z.looseObject({
			code: z.string().nullish(),
			message: z.string().nullish(),
		}),
	),
});
const reportsGetBalanceSheetByMonthOutput = z.looseObject({
	balance_sheet_transition: z
		.looseObject({
			company_id: reference.nullish(),
			fiscal_year_id: reference.nullish(),
			fiscal_year: numeric.nullish(),
			start_month: numeric.nullish(),
			end_month: numeric.nullish(),
			account_item_display_type: z.string().nullish(),
			breakdown_display_type: z.string().nullish(),
			partner_ids: z.array(reference).nullish(),
			partner_codes: z.array(z.string()).nullish(),
			item_ids: z.array(reference).nullish(),
			section_ids: z.array(reference).nullish(),
			tag_ids: z.array(reference).nullish(),
			segment_tag_1_ids: z.array(reference).nullish(),
			segment_tag_2_ids: z.array(reference).nullish(),
			segment_tag_3_ids: z.array(reference).nullish(),
			adjustment: z.string().nullish(),
			approval_flow_status: z.string().nullish(),
			tag_sort_key: z.string().nullish(),
			created_at: z.string().nullish(),
			balances: z
				.array(
					z.union([
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							total_line: z.boolean().nullish(),
							parent_account_category_name: z.string().nullish(),
							months: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										start_date: z.string().nullish(),
										end_date: z.string().nullish(),
										start_balance: numeric.nullish(),
										debit_amount: numeric.nullish(),
										credit_amount: numeric.nullish(),
										closing_balance: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_group_name: z.string().nullish(),
							months: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										start_date: z.string().nullish(),
										end_date: z.string().nullish(),
										start_balance: numeric.nullish(),
										debit_amount: numeric.nullish(),
										credit_amount: numeric.nullish(),
										closing_balance: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_item_id: reference.nullish(),
							account_item_name: z.string().nullish(),
							months: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										start_date: z.string().nullish(),
										end_date: z.string().nullish(),
										start_balance: numeric.nullish(),
										debit_amount: numeric.nullish(),
										credit_amount: numeric.nullish(),
										closing_balance: numeric.nullish(),
									}),
								)
								.nullish(),
							breakdowns: z
								.array(
									z.looseObject({
										line_type: z.string().nullish(),
										tag_type: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										months: z
											.array(
												z.looseObject({
													label: z.string().nullish(),
													start_date: z.string().nullish(),
													end_date: z.string().nullish(),
													start_balance: numeric.nullish(),
													debit_amount: numeric.nullish(),
													credit_amount: numeric.nullish(),
													closing_balance: numeric.nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
						}),
					]),
				)
				.nullish(),
		})
		.nullish(),
	up_to_date: z.boolean().nullish(),
	up_to_date_reasons: z.array(
		z.looseObject({
			code: z.string().nullish(),
			message: z.string().nullish(),
		}),
	),
});
const reportsGetProfitAndLossOutput = z.looseObject({
	profit_and_loss_trial: z
		.looseObject({
			company_id: reference.nullish(),
			fiscal_year_id: reference.nullish(),
			fiscal_year: numeric.nullish(),
			start_month: numeric.nullish(),
			end_month: numeric.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			account_item_display_type: z.string().nullish(),
			category: z.string().nullish(),
			breakdown_display_type: z.string().nullish(),
			partner_ids: z.array(reference).nullish(),
			partner_codes: z.array(z.string()).nullish(),
			item_ids: z.array(reference).nullish(),
			section_ids: z.array(reference).nullish(),
			tag_ids: z.array(reference).nullish(),
			segment_tag_1_ids: z.array(reference).nullish(),
			segment_tag_2_ids: z.array(reference).nullish(),
			segment_tag_3_ids: z.array(reference).nullish(),
			adjustment: z.string().nullish(),
			cost_allocation: z.string().nullish(),
			approval_flow_status: z.string().nullish(),
			tax_inclusion_mode: z.string().nullish(),
			tag_sort_key: z.string().nullish(),
			created_at: z.string().nullish(),
			balances: z
				.array(
					z.union([
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							total_line: z.boolean().nullish(),
							parent_account_category_name: z.string().nullish(),
							opening_balance: numeric.nullish(),
							debit_amount: numeric.nullish(),
							credit_amount: numeric.nullish(),
							closing_balance: numeric.nullish(),
							composition_ratio: numeric.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_group_name: z.string().nullish(),
							opening_balance: numeric.nullish(),
							debit_amount: numeric.nullish(),
							credit_amount: numeric.nullish(),
							closing_balance: numeric.nullish(),
							composition_ratio: numeric.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_item_id: reference.nullish(),
							account_item_name: z.string().nullish(),
							opening_balance: numeric.nullish(),
							debit_amount: numeric.nullish(),
							credit_amount: numeric.nullish(),
							closing_balance: numeric.nullish(),
							composition_ratio: numeric.nullish(),
							breakdowns: z
								.array(
									z.looseObject({
										line_type: z.string().nullish(),
										tag_type: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										opening_balance: numeric.nullish(),
										debit_amount: numeric.nullish(),
										credit_amount: numeric.nullish(),
										closing_balance: numeric.nullish(),
										composition_ratio: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
					]),
				)
				.nullish(),
		})
		.nullish(),
	up_to_date: z.boolean().nullish(),
	up_to_date_reasons: z.array(
		z.looseObject({
			code: z.string().nullish(),
			message: z.string().nullish(),
		}),
	),
});
const reportsCompareProfitAndLossOutput = z.looseObject({
	profit_and_loss_trial_two_years: z
		.looseObject({
			company_id: reference.nullish(),
			fiscal_year_id: reference.nullish(),
			fiscal_year: numeric.nullish(),
			start_month: numeric.nullish(),
			end_month: numeric.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			account_item_display_type: z.string().nullish(),
			category: z.string().nullish(),
			breakdown_display_type: z.string().nullish(),
			partner_ids: z.array(reference).nullish(),
			partner_codes: z.array(z.string()).nullish(),
			item_ids: z.array(reference).nullish(),
			section_ids: z.array(reference).nullish(),
			tag_ids: z.array(reference).nullish(),
			segment_tag_1_ids: z.array(reference).nullish(),
			segment_tag_2_ids: z.array(reference).nullish(),
			segment_tag_3_ids: z.array(reference).nullish(),
			adjustment: z.string().nullish(),
			cost_allocation: z.string().nullish(),
			approval_flow_status: z.string().nullish(),
			tax_inclusion_mode: z.string().nullish(),
			tag_sort_key: z.string().nullish(),
			created_at: z.string().nullish(),
			balances: z
				.array(
					z.union([
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							total_line: z.boolean().nullish(),
							parent_account_category_name: z.string().nullish(),
							last_year_closing_balance: numeric.nullish(),
							closing_balance: numeric.nullish(),
							year_on_year: numeric.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_group_name: z.string().nullish(),
							last_year_closing_balance: numeric.nullish(),
							closing_balance: numeric.nullish(),
							year_on_year: numeric.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_item_id: reference.nullish(),
							account_item_name: z.string().nullish(),
							last_year_closing_balance: numeric.nullish(),
							closing_balance: numeric.nullish(),
							year_on_year: numeric.nullish(),
							breakdowns: z
								.array(
									z.looseObject({
										line_type: z.string().nullish(),
										tag_type: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										last_year_closing_balance: numeric.nullish(),
										closing_balance: numeric.nullish(),
										year_on_year: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
					]),
				)
				.nullish(),
		})
		.nullish(),
	up_to_date: z.boolean().nullish(),
	up_to_date_reasons: z.array(
		z.looseObject({
			code: z.string().nullish(),
			message: z.string().nullish(),
		}),
	),
});
const reportsGetProfitAndLossByMonthOutput = z.looseObject({
	profit_and_loss_transition: z
		.looseObject({
			company_id: reference.nullish(),
			start_year_month: z.string().nullish(),
			end_year_month: z.string().nullish(),
			account_item_display_type: z.string().nullish(),
			category: z.string().nullish(),
			breakdown_display_type: z.string().nullish(),
			partner_ids: z.array(reference).nullish(),
			partner_codes: z.array(z.string()).nullish(),
			item_ids: z.array(reference).nullish(),
			section_ids: z.array(reference).nullish(),
			tag_ids: z.array(reference).nullish(),
			segment_tag_1_ids: z.array(reference).nullish(),
			segment_tag_2_ids: z.array(reference).nullish(),
			segment_tag_3_ids: z.array(reference).nullish(),
			adjustment: z.string().nullish(),
			cost_allocation: z.string().nullish(),
			approval_flow_status: z.string().nullish(),
			tax_inclusion_mode: z.string().nullish(),
			tag_sort_key: z.string().nullish(),
			created_at: z.string().nullish(),
			balances: z
				.array(
					z.union([
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							total_line: z.boolean().nullish(),
							parent_account_category_name: z.string().nullish(),
							months: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										start_date: z.string().nullish(),
										end_date: z.string().nullish(),
										start_balance: numeric.nullish(),
										debit_amount: numeric.nullish(),
										credit_amount: numeric.nullish(),
										closing_balance: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_group_name: z.string().nullish(),
							months: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										start_date: z.string().nullish(),
										end_date: z.string().nullish(),
										start_balance: numeric.nullish(),
										debit_amount: numeric.nullish(),
										credit_amount: numeric.nullish(),
										closing_balance: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_item_id: reference.nullish(),
							account_item_name: z.string().nullish(),
							months: z
								.array(
									z.looseObject({
										label: z.string().nullish(),
										start_date: z.string().nullish(),
										end_date: z.string().nullish(),
										start_balance: numeric.nullish(),
										debit_amount: numeric.nullish(),
										credit_amount: numeric.nullish(),
										closing_balance: numeric.nullish(),
									}),
								)
								.nullish(),
							breakdowns: z
								.array(
									z.looseObject({
										line_type: z.string().nullish(),
										tag_type: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										months: z
											.array(
												z.looseObject({
													label: z.string().nullish(),
													start_date: z.string().nullish(),
													end_date: z.string().nullish(),
													start_balance: numeric.nullish(),
													debit_amount: numeric.nullish(),
													credit_amount: numeric.nullish(),
													closing_balance: numeric.nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
						}),
					]),
				)
				.nullish(),
		})
		.nullish(),
	up_to_date: z.boolean().nullish(),
	up_to_date_reasons: z.array(
		z.looseObject({
			code: z.string().nullish(),
			message: z.string().nullish(),
		}),
	),
});
const reportsGetProfitAndLossBySectionOutput = z.looseObject({
	profit_and_loss_trial_sections: z
		.looseObject({
			company_id: reference.nullish(),
			fiscal_year_id: reference.nullish(),
			fiscal_year: numeric.nullish(),
			start_month: numeric.nullish(),
			end_month: numeric.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			account_item_display_type: z.string().nullish(),
			category: z.string().nullish(),
			breakdown_display_type: z.string().nullish(),
			partner_ids: z.array(reference).nullish(),
			partner_codes: z.array(z.string()).nullish(),
			item_ids: z.array(reference).nullish(),
			section_ids: z.array(reference).nullish(),
			tag_ids: z.array(reference).nullish(),
			segment_tag_1_ids: z.array(reference).nullish(),
			segment_tag_2_ids: z.array(reference).nullish(),
			segment_tag_3_ids: z.array(reference).nullish(),
			adjustment: z.string().nullish(),
			cost_allocation: z.string().nullish(),
			approval_flow_status: z.string().nullish(),
			tax_inclusion_mode: z.string().nullish(),
			tag_sort_key: z.string().nullish(),
			created_at: z.string().nullish(),
			balances: z
				.array(
					z.union([
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							total_line: z.boolean().nullish(),
							parent_account_category_name: z.string().nullish(),
							closing_balance: numeric.nullish(),
							sections: z
								.array(
									z.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
										closing_balance: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_group_name: z.string().nullish(),
							closing_balance: numeric.nullish(),
							sections: z
								.array(
									z.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
										closing_balance: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
						z.looseObject({
							line_type: z.string().nullish(),
							account_category_name: z.string().nullish(),
							hierarchy_level: numeric.nullish(),
							account_item_id: reference.nullish(),
							account_item_name: z.string().nullish(),
							closing_balance: numeric.nullish(),
							sections: z
								.array(
									z.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
										closing_balance: numeric.nullish(),
									}),
								)
								.nullish(),
							breakdowns: z
								.array(
									z.looseObject({
										line_type: z.string().nullish(),
										tag_type: z.string().nullish(),
										id: reference.nullish(),
										name: z.string().nullish(),
										closing_balance: numeric.nullish(),
										sections: z
											.array(
												z.looseObject({
													id: reference.nullish(),
													name: z.string().nullish(),
													closing_balance: numeric.nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
						}),
					]),
				)
				.nullish(),
		})
		.nullish(),
	up_to_date: z.boolean().nullish(),
	up_to_date_reasons: z.array(
		z.looseObject({
			code: z.string().nullish(),
			message: z.string().nullish(),
		}),
	),
});
const receiptsListOutput = z.looseObject({
	receipts: z.array(
		z.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			description: z.string().nullish(),
			mime_type: z.string().nullish(),
			origin: z.string().nullish(),
			created_at: z.string().nullish(),
			user: z
				.looseObject({
					id: reference.nullish(),
					email: z.string().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			receipt_metadatum: z
				.looseObject({
					partner_name: z.string().nullish(),
					issue_date: z.string().nullish(),
					amount: numeric.nullish(),
				})
				.nullish(),
			qualified_invoice: z.string().nullish(),
			invoice_registration_number: z.string().nullish(),
			document_type: z.string().nullish(),
		}),
	),
});
const receiptsGetOutput = z.looseObject({
	receipt: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			description: z.string().nullish(),
			mime_type: z.string().nullish(),
			origin: z.string().nullish(),
			created_at: z.string().nullish(),
			user: z
				.looseObject({
					id: reference.nullish(),
					email: z.string().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			receipt_metadatum: z
				.looseObject({
					partner_name: z.string().nullish(),
					issue_date: z.string().nullish(),
					amount: numeric.nullish(),
				})
				.nullish(),
			qualified_invoice: z.string().nullish(),
			invoice_registration_number: z.string().nullish(),
			document_type: z.string().nullish(),
		})
		.nullish(),
});
const receiptsDownloadOutput = z.looseObject({
	contentType: z.string(),
	size: z.number(),
	base64: z.string(),
});
const receiptsUpdateOutput = z.looseObject({
	receipt: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			description: z.string().nullish(),
			mime_type: z.string().nullish(),
			origin: z.string().nullish(),
			created_at: z.string().nullish(),
			user: z
				.looseObject({
					id: reference.nullish(),
					email: z.string().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			receipt_metadatum: z
				.looseObject({
					partner_name: z.string().nullish(),
					issue_date: z.string().nullish(),
					amount: numeric.nullish(),
				})
				.nullish(),
			qualified_invoice: z.string().nullish(),
			invoice_registration_number: z.string().nullish(),
			document_type: z.string().nullish(),
		})
		.nullish(),
});
const receiptsDeleteOutput = z.null();
const expensesListOutput = z.looseObject({
	expense_applications: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			title: z.string().nullish(),
			issue_date: z.string().nullish(),
			description: z.string().nullish(),
			total_amount: numeric.nullish(),
			status: z.string().nullish(),
			section_id: reference.nullish(),
			tag_ids: z.array(reference).nullish(),
			purchase_lines: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						transaction_date: z.string().nullish(),
						receipt_id: reference.nullish(),
						sub_receipt_ids: z.array(reference).nullish(),
						use_currency: z.boolean().nullish(),
						expense_application_purchase_line_currency: z
							.looseObject({
								currency_id: reference.nullish(),
								currency_code: z.string().nullish(),
								exchange_rate: z.string().nullish(),
							})
							.nullish(),
						expense_application_lines: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									description: z.string().nullish(),
									amount: numeric.nullish(),
									expense_application_line_template_id: reference.nullish(),
									expense_application_line_currency_amount: z
										.looseObject({
											currency_amount: z.string().nullish(),
											system_calc_amount: numeric.nullish(),
										})
										.nullish(),
									tag_assignment: z.string().nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			deal_id: reference.nullish(),
			deal_status: z.string().nullish(),
			applicant_id: reference.nullish(),
			proxy_applicant_id: reference.nullish(),
			application_number: z.string().nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			segment_1_tag_id: reference.nullish(),
			segment_2_tag_id: reference.nullish(),
			segment_3_tag_id: reference.nullish(),
		}),
	),
});
const expensesGetOutput = z.looseObject({
	expense_application: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			title: z.string().nullish(),
			issue_date: z.string().nullish(),
			description: z.string().nullish(),
			total_amount: numeric.nullish(),
			status: z.string().nullish(),
			section_id: reference.nullish(),
			tag_ids: z.array(reference).nullish(),
			purchase_lines: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						transaction_date: z.string().nullish(),
						receipt_id: reference.nullish(),
						sub_receipt_ids: z.array(reference).nullish(),
						use_currency: z.boolean().nullish(),
						expense_application_purchase_line_currency: z
							.looseObject({
								currency_id: reference.nullish(),
								currency_code: z.string().nullish(),
								exchange_rate: z.string().nullish(),
							})
							.nullish(),
						expense_application_lines: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									description: z.string().nullish(),
									amount: numeric.nullish(),
									expense_application_line_template_id: reference.nullish(),
									expense_application_line_currency_amount: z
										.looseObject({
											currency_amount: z.string().nullish(),
											system_calc_amount: numeric.nullish(),
										})
										.nullish(),
									custom_values: z
										.array(
											z.looseObject({
												key: z.string().nullish(),
												type: z.string().nullish(),
												value: z.json().nullish(),
											}),
										)
										.nullish(),
									amount_calculate_result: z
										.looseObject({
											calculated_amount: numeric.nullish(),
											applied_rule: z
												.looseObject({
													condition: z
														.union([
															z.looseObject({
																type: z.string().nullish(),
																match: z.string().nullish(),
																position_ids: z.array(reference).nullish(),
															}),
															z.looseObject({ type: z.string().nullish() }),
														])
														.nullish(),
													formula: z.string().nullish(),
												})
												.nullish(),
											evaluated_as: z
												.looseObject({
													group_id: reference.nullish(),
													position_id: reference.nullish(),
												})
												.nullish(),
										})
										.nullish(),
									tag_assignment: z.string().nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			deal_id: reference.nullish(),
			deal_status: z.string().nullish(),
			applicant_id: reference.nullish(),
			proxy_applicant_id: reference.nullish(),
			approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						status: z.string().nullish(),
						is_force_action: z.boolean().nullish(),
						resource_type: z.string().nullish(),
					}),
				)
				.nullish(),
			application_number: z.string().nullish(),
			approval_flow_route_id: reference.nullish(),
			comments: z
				.array(
					z.looseObject({
						comment: z.string().nullish(),
						user_id: reference.nullish(),
						posted_at: z.string().nullish(),
					}),
				)
				.nullish(),
			approval_flow_logs: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						user_id: reference.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			parent_id: reference.nullish(),
			parent_type: z.string().nullish(),
			segment_1_tag_id: reference.nullish(),
			segment_2_tag_id: reference.nullish(),
			segment_3_tag_id: reference.nullish(),
		})
		.nullish(),
});
const expenseTemplatesListOutput = z.looseObject({
	expense_application_line_templates: z.array(
		z.looseObject({
			id: reference.nullish(),
			source_line_template_id: reference.nullish(),
			name: z.string().nullish(),
			account_item_id: reference.nullish(),
			account_item_name: z.string().nullish(),
			tax_code: numeric.nullish(),
			tax_name: z.string().nullish(),
			description: z.string().nullish(),
			line_description: z.string().nullish(),
			required_receipt: z.boolean().nullish(),
			line_content_setting: z.string().nullish(),
			custom_form_parts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						required: z.boolean().nullish(),
						annotation: z.string().nullish(),
						default_value: z.union([z.string().nullable(), numeric]).nullish(),
						unit: z.string().nullish(),
						options: z
							.array(
								z.looseObject({
									value: z.string().nullish(),
									calculation_value: numeric.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			amount_calculation_setting: z.json().nullish(),
		}),
	),
});
const expensesCreateDraftOutput = z.looseObject({
	expense_application: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			title: z.string().nullish(),
			issue_date: z.string().nullish(),
			description: z.string().nullish(),
			total_amount: numeric.nullish(),
			status: z.string().nullish(),
			section_id: reference.nullish(),
			tag_ids: z.array(reference).nullish(),
			purchase_lines: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						transaction_date: z.string().nullish(),
						receipt_id: reference.nullish(),
						sub_receipt_ids: z.array(reference).nullish(),
						use_currency: z.boolean().nullish(),
						expense_application_purchase_line_currency: z
							.looseObject({
								currency_id: reference.nullish(),
								currency_code: z.string().nullish(),
								exchange_rate: z.string().nullish(),
							})
							.nullish(),
						expense_application_lines: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									description: z.string().nullish(),
									amount: numeric.nullish(),
									expense_application_line_template_id: reference.nullish(),
									expense_application_line_currency_amount: z
										.looseObject({
											currency_amount: z.string().nullish(),
											system_calc_amount: numeric.nullish(),
										})
										.nullish(),
									custom_values: z
										.array(
											z.looseObject({
												key: z.string().nullish(),
												type: z.string().nullish(),
												value: z.json().nullish(),
											}),
										)
										.nullish(),
									amount_calculate_result: z
										.looseObject({
											calculated_amount: numeric.nullish(),
											applied_rule: z
												.looseObject({
													condition: z
														.union([
															z.looseObject({
																type: z.string().nullish(),
																match: z.string().nullish(),
																position_ids: z.array(reference).nullish(),
															}),
															z.looseObject({ type: z.string().nullish() }),
														])
														.nullish(),
													formula: z.string().nullish(),
												})
												.nullish(),
											evaluated_as: z
												.looseObject({
													group_id: reference.nullish(),
													position_id: reference.nullish(),
												})
												.nullish(),
										})
										.nullish(),
									tag_assignment: z.string().nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			deal_id: reference.nullish(),
			deal_status: z.string().nullish(),
			applicant_id: reference.nullish(),
			proxy_applicant_id: reference.nullish(),
			approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						status: z.string().nullish(),
						is_force_action: z.boolean().nullish(),
						resource_type: z.string().nullish(),
					}),
				)
				.nullish(),
			application_number: z.string().nullish(),
			approval_flow_route_id: reference.nullish(),
			comments: z
				.array(
					z.looseObject({
						comment: z.string().nullish(),
						user_id: reference.nullish(),
						posted_at: z.string().nullish(),
					}),
				)
				.nullish(),
			approval_flow_logs: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						user_id: reference.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			parent_id: reference.nullish(),
			parent_type: z.string().nullish(),
			segment_1_tag_id: reference.nullish(),
			segment_2_tag_id: reference.nullish(),
			segment_3_tag_id: reference.nullish(),
		})
		.nullish(),
});
const expensesDeleteOutput = z.null();
const expensesDecideOutput = z.looseObject({
	expense_application: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			title: z.string().nullish(),
			issue_date: z.string().nullish(),
			description: z.string().nullish(),
			total_amount: numeric.nullish(),
			status: z.string().nullish(),
			section_id: reference.nullish(),
			tag_ids: z.array(reference).nullish(),
			purchase_lines: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						transaction_date: z.string().nullish(),
						receipt_id: reference.nullish(),
						sub_receipt_ids: z.array(reference).nullish(),
						use_currency: z.boolean().nullish(),
						expense_application_purchase_line_currency: z
							.looseObject({
								currency_id: reference.nullish(),
								currency_code: z.string().nullish(),
								exchange_rate: z.string().nullish(),
							})
							.nullish(),
						expense_application_lines: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									description: z.string().nullish(),
									amount: numeric.nullish(),
									expense_application_line_template_id: reference.nullish(),
									expense_application_line_currency_amount: z
										.looseObject({
											currency_amount: z.string().nullish(),
											system_calc_amount: numeric.nullish(),
										})
										.nullish(),
									custom_values: z
										.array(
											z.looseObject({
												key: z.string().nullish(),
												type: z.string().nullish(),
												value: z.json().nullish(),
											}),
										)
										.nullish(),
									amount_calculate_result: z
										.looseObject({
											calculated_amount: numeric.nullish(),
											applied_rule: z
												.looseObject({
													condition: z
														.union([
															z.looseObject({
																type: z.string().nullish(),
																match: z.string().nullish(),
																position_ids: z.array(reference).nullish(),
															}),
															z.looseObject({ type: z.string().nullish() }),
														])
														.nullish(),
													formula: z.string().nullish(),
												})
												.nullish(),
											evaluated_as: z
												.looseObject({
													group_id: reference.nullish(),
													position_id: reference.nullish(),
												})
												.nullish(),
										})
										.nullish(),
									tag_assignment: z.string().nullish(),
									section_id: reference.nullish(),
									tag_ids: z.array(reference).nullish(),
									segment_1_tag_id: reference.nullish(),
									segment_2_tag_id: reference.nullish(),
									segment_3_tag_id: reference.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			deal_id: reference.nullish(),
			deal_status: z.string().nullish(),
			applicant_id: reference.nullish(),
			proxy_applicant_id: reference.nullish(),
			approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						status: z.string().nullish(),
						is_force_action: z.boolean().nullish(),
						resource_type: z.string().nullish(),
					}),
				)
				.nullish(),
			application_number: z.string().nullish(),
			approval_flow_route_id: reference.nullish(),
			comments: z
				.array(
					z.looseObject({
						comment: z.string().nullish(),
						user_id: reference.nullish(),
						posted_at: z.string().nullish(),
					}),
				)
				.nullish(),
			approval_flow_logs: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						user_id: reference.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			parent_id: reference.nullish(),
			parent_type: z.string().nullish(),
			segment_1_tag_id: reference.nullish(),
			segment_2_tag_id: reference.nullish(),
			segment_3_tag_id: reference.nullish(),
		})
		.nullish(),
});
const paymentRequestsListOutput = z.looseObject({
	payment_requests: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			title: z.string().nullish(),
			application_date: z.string().nullish(),
			total_amount: numeric.nullish(),
			status: z.string().nullish(),
			deal_id: reference.nullish(),
			deal_status: z.string().nullish(),
			applicant_id: reference.nullish(),
			approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						status: z.string().nullish(),
						is_force_action: z.boolean().nullish(),
						resource_type: z.string().nullish(),
					}),
				)
				.nullish(),
			application_number: z.string().nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			document_code: z.string().nullish(),
			issue_date: z.string().nullish(),
			payment_date: z.string().nullish(),
			payment_method: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			partner_name: z.string().nullish(),
			qualified_invoice_status: z.string().nullish(),
			input_mode: z.string().nullish(),
		}),
	),
});
const paymentRequestsGetOutput = z.looseObject({
	payment_request: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			title: z.string().nullish(),
			application_date: z.string().nullish(),
			description: z.string().nullish(),
			total_amount: numeric.nullish(),
			status: z.string().nullish(),
			payment_request_lines: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						line_type: z.string().nullish(),
						description: z.string().nullish(),
						amount: numeric.nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_3_tag_id: reference.nullish(),
					}),
				)
				.nullish(),
			deal_id: reference.nullish(),
			deal_status: z.string().nullish(),
			applicant_id: reference.nullish(),
			approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						status: z.string().nullish(),
						is_force_action: z.boolean().nullish(),
						resource_type: z.string().nullish(),
					}),
				)
				.nullish(),
			application_number: z.string().nullish(),
			approval_flow_route_id: reference.nullish(),
			comments: z
				.array(
					z.looseObject({
						comment: z.string().nullish(),
						user_id: reference.nullish(),
						posted_at: z.string().nullish(),
					}),
				)
				.nullish(),
			approval_flow_logs: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						user_id: reference.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			parent_id: reference.nullish(),
			parent_type: z.string().nullish(),
			document_code: z.string().nullish(),
			receipt_ids: z.array(reference).nullish(),
			issue_date: z.string().nullish(),
			payment_date: z.string().nullish(),
			payment_method: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			partner_name: z.string().nullish(),
			bank_name: z.string().nullish(),
			bank_name_kana: z.string().nullish(),
			bank_code: z.string().nullish(),
			branch_name: z.string().nullish(),
			branch_kana: z.string().nullish(),
			branch_code: z.string().nullish(),
			account_type: z.string().nullish(),
			account_number: z.string().nullish(),
			account_name: z.string().nullish(),
			qualified_invoice_status: z.string().nullish(),
		})
		.nullish(),
});
const paymentRequestsDecideOutput = z.looseObject({
	payment_request: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			title: z.string().nullish(),
			application_date: z.string().nullish(),
			description: z.string().nullish(),
			total_amount: numeric.nullish(),
			status: z.string().nullish(),
			payment_request_lines: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						line_type: z.string().nullish(),
						description: z.string().nullish(),
						amount: numeric.nullish(),
						account_item_id: reference.nullish(),
						tax_code: numeric.nullish(),
						item_id: reference.nullish(),
						section_id: reference.nullish(),
						tag_ids: z.array(reference).nullish(),
						segment_1_tag_id: reference.nullish(),
						segment_2_tag_id: reference.nullish(),
						segment_3_tag_id: reference.nullish(),
					}),
				)
				.nullish(),
			deal_id: reference.nullish(),
			deal_status: z.string().nullish(),
			applicant_id: reference.nullish(),
			approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						status: z.string().nullish(),
						is_force_action: z.boolean().nullish(),
						resource_type: z.string().nullish(),
					}),
				)
				.nullish(),
			application_number: z.string().nullish(),
			approval_flow_route_id: reference.nullish(),
			comments: z
				.array(
					z.looseObject({
						comment: z.string().nullish(),
						user_id: reference.nullish(),
						posted_at: z.string().nullish(),
					}),
				)
				.nullish(),
			approval_flow_logs: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						user_id: reference.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			parent_id: reference.nullish(),
			parent_type: z.string().nullish(),
			document_code: z.string().nullish(),
			receipt_ids: z.array(reference).nullish(),
			issue_date: z.string().nullish(),
			payment_date: z.string().nullish(),
			payment_method: z.string().nullish(),
			partner_id: reference.nullish(),
			partner_code: z.string().nullish(),
			partner_name: z.string().nullish(),
			bank_name: z.string().nullish(),
			bank_name_kana: z.string().nullish(),
			bank_code: z.string().nullish(),
			branch_name: z.string().nullish(),
			branch_kana: z.string().nullish(),
			branch_code: z.string().nullish(),
			account_type: z.string().nullish(),
			account_number: z.string().nullish(),
			account_name: z.string().nullish(),
			qualified_invoice_status: z.string().nullish(),
		})
		.nullish(),
});
const approvalRequestsListOutput = z.looseObject({
	approval_requests: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			application_date: z.string().nullish(),
			title: z.string().nullish(),
			applicant_id: reference.nullish(),
			application_number: z.string().nullish(),
			status: z.string().nullish(),
			request_items: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			form_id: reference.nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			deal_id: reference.nullish(),
			manual_journal_id: reference.nullish(),
			deal_status: z.string().nullish(),
		}),
	),
});
const approvalRequestsGetOutput = z.looseObject({
	approval_request: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			application_date: z.string().nullish(),
			title: z.string().nullish(),
			applicant_id: reference.nullish(),
			approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						status: z.string().nullish(),
						is_force_action: z.boolean().nullish(),
						resource_type: z.string().nullish(),
					}),
				)
				.nullish(),
			application_number: z.string().nullish(),
			status: z.string().nullish(),
			request_items: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			form_id: reference.nullish(),
			approval_flow_route_id: reference.nullish(),
			comments: z
				.array(
					z.looseObject({
						comment: z.string().nullish(),
						user_id: reference.nullish(),
						posted_at: z.string().nullish(),
					}),
				)
				.nullish(),
			approval_flow_logs: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						user_id: reference.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			approval_request_form: z
				.looseObject({
					parts: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								order: numeric.nullish(),
								type: z.string().nullish(),
								label: z.string().nullish(),
								annotation: z.string().nullish(),
								required: z.boolean().nullish(),
								values: z
									.array(
										z.looseObject({
											name: z.string().nullish(),
											order: numeric.nullish(),
										}),
									)
									.nullish(),
								max_amount: numeric.nullish(),
								min_amount: numeric.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			deal_id: reference.nullish(),
			manual_journal_id: reference.nullish(),
			deal_status: z.string().nullish(),
		})
		.nullish(),
});
const approvalRequestsDecideOutput = z.looseObject({
	approval_request: z
		.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			application_date: z.string().nullish(),
			title: z.string().nullish(),
			applicant_id: reference.nullish(),
			approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						status: z.string().nullish(),
						is_force_action: z.boolean().nullish(),
						resource_type: z.string().nullish(),
					}),
				)
				.nullish(),
			application_number: z.string().nullish(),
			status: z.string().nullish(),
			request_items: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			form_id: reference.nullish(),
			approval_flow_route_id: reference.nullish(),
			comments: z
				.array(
					z.looseObject({
						comment: z.string().nullish(),
						user_id: reference.nullish(),
						posted_at: z.string().nullish(),
					}),
				)
				.nullish(),
			approval_flow_logs: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						user_id: reference.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			current_step_id: reference.nullish(),
			current_round: numeric.nullish(),
			approval_request_form: z
				.looseObject({
					parts: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								order: numeric.nullish(),
								type: z.string().nullish(),
								label: z.string().nullish(),
								annotation: z.string().nullish(),
								required: z.boolean().nullish(),
								values: z
									.array(
										z.looseObject({
											name: z.string().nullish(),
											order: numeric.nullish(),
										}),
									)
									.nullish(),
								max_amount: numeric.nullish(),
								min_amount: numeric.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			deal_id: reference.nullish(),
			manual_journal_id: reference.nullish(),
			deal_status: z.string().nullish(),
		})
		.nullish(),
});
const purchaseRequestsListOutput = z.looseObject({
	purchase_requests: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			application_date: z.string().nullish(),
			title: z.string().nullish(),
			applicant_id: reference.nullish(),
			application_number: z.string().nullish(),
			status: z.string().nullish(),
			form_id: reference.nullish(),
			amount: numeric.nullish(),
			budget_amount: numeric.nullish(),
			applicant: z
				.looseObject({
					id: reference.nullish(),
					user_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	total_count: numeric.nullish(),
});
const purchaseRequestsGetOutput = z.looseObject({
	purchase_request: z
		.looseObject({
			id: reference.nullish(),
			user_id: reference.nullish(),
			title: z.string().nullish(),
			application_date: z.string().nullish(),
			occurrence_start_date: z.string().nullish(),
			occurrence_end_date: z.string().nullish(),
			purchase_request_code: z.string().nullish(),
			description: z.string().nullish(),
			budget_amount: numeric.nullish(),
			current_step_id: reference.nullish(),
			status: z.string().nullish(),
			approvable: z.boolean().nullish(),
			default_route_src_id: reference.nullish(),
			from_resubmission_purchase_request_id: reference.nullish(),
			to_resubmission_purchase_request_id: reference.nullish(),
			receipt_ids: z.array(reference).nullish(),
			purchase_request_lines: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						purchase_request_id: reference.nullish(),
						line_order: numeric.nullish(),
						amount: numeric.nullish(),
						selected_payment_methods: z.array(z.string()).nullish(),
						content: z.string().nullish(),
						scheduled_purchase_date: z.string().nullish(),
						scheduled_purchase_end_date: z.string().nullish(),
						section: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						partner: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						item: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						segment_1_tag: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						segment_2_tag: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						segment_3_tag: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						tags: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									category_name: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			purchase_request_custom_values: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						purchase_request_id: reference.nullish(),
						custom_form_id: reference.nullish(),
						custom_form_part_id: reference.nullish(),
						json_value: z.json().nullish(),
					}),
				)
				.nullish(),
			approval_flow_approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						is_force_action: z.boolean().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			approval_flow_logs: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						user_id: reference.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const purchaseRequestsDecideOutput = z.looseObject({
	purchase_request: z
		.looseObject({
			id: reference.nullish(),
			user_id: reference.nullish(),
			title: z.string().nullish(),
			application_date: z.string().nullish(),
			occurrence_start_date: z.string().nullish(),
			occurrence_end_date: z.string().nullish(),
			purchase_request_code: z.string().nullish(),
			description: z.string().nullish(),
			budget_amount: numeric.nullish(),
			current_step_id: reference.nullish(),
			status: z.string().nullish(),
			approvable: z.boolean().nullish(),
			default_route_src_id: reference.nullish(),
			from_resubmission_purchase_request_id: reference.nullish(),
			to_resubmission_purchase_request_id: reference.nullish(),
			receipt_ids: z.array(reference).nullish(),
			purchase_request_lines: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						purchase_request_id: reference.nullish(),
						line_order: numeric.nullish(),
						amount: numeric.nullish(),
						selected_payment_methods: z.array(z.string()).nullish(),
						content: z.string().nullish(),
						scheduled_purchase_date: z.string().nullish(),
						scheduled_purchase_end_date: z.string().nullish(),
						section: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						partner: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						item: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						segment_1_tag: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						segment_2_tag: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						segment_3_tag: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								category_name: z.string().nullish(),
							})
							.nullish(),
						tags: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									category_name: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			purchase_request_custom_values: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						purchase_request_id: reference.nullish(),
						custom_form_id: reference.nullish(),
						custom_form_part_id: reference.nullish(),
						json_value: z.json().nullish(),
					}),
				)
				.nullish(),
			approval_flow_approvers: z
				.array(
					z.looseObject({
						step_id: reference.nullish(),
						user_id: reference.nullish(),
						is_force_action: z.boolean().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			approval_flow_logs: z
				.array(
					z.looseObject({
						action: z.string().nullish(),
						user_id: reference.nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const approvalRequestsListFormsOutput = z.looseObject({
	approval_request_forms: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			created_date: z.string().nullish(),
			form_order: numeric.nullish(),
			route_setting_count: numeric.nullish(),
		}),
	),
});
const approvalRoutesListOutput = z.looseObject({
	approval_flow_routes: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			user_id: reference.nullish(),
			definition_system: z.boolean().nullish(),
			first_step_id: reference.nullish(),
			usages: z.array(z.string()).nullish(),
			request_form_ids: z.array(reference).nullish(),
			default_route: z.boolean().nullish(),
		}),
	),
});
const approvalRoutesGetOutput = z.looseObject({
	approval_flow_route: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			user_id: reference.nullish(),
			definition_system: z.boolean().nullish(),
			first_step_id: reference.nullish(),
			usages: z.array(z.string()).nullish(),
			request_form_ids: z.array(reference).nullish(),
			steps: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						next_step_id: reference.nullish(),
						resource_type: z.string().nullish(),
						users_ids: z.array(reference).nullish(),
						approver_determination_type: z.string().nullish(),
						group: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						position_types: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
						switching_rules: z
							.array(
								z.looseObject({
									next_step_id: reference.nullish(),
									conditions: z
										.array(
											z.looseObject({
												switch_evaluation_key: z.string().nullish(),
												operator: z.string().nullish(),
												values: z.array(z.string()).nullish(),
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
export const freeeEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'account.getCapabilities': typeof accountGetCapabilitiesOutput;
	'users.list': typeof usersListOutput;
	'companies.list': typeof companiesListOutput;
	'companies.get': typeof companiesGetOutput;
	'taxes.list': typeof taxesListOutput;
	'formOptions.get': typeof formOptionsGetOutput;
	'partners.list': typeof partnersListOutput;
	'partners.get': typeof partnersGetOutput;
	'partners.create': typeof partnersCreateOutput;
	'partners.update': typeof partnersUpdateOutput;
	'partners.delete': typeof partnersDeleteOutput;
	'accountItems.list': typeof accountItemsListOutput;
	'accountItems.get': typeof accountItemsGetOutput;
	'accountItems.create': typeof accountItemsCreateOutput;
	'items.list': typeof itemsListOutput;
	'items.get': typeof itemsGetOutput;
	'items.create': typeof itemsCreateOutput;
	'sections.list': typeof sectionsListOutput;
	'sections.get': typeof sectionsGetOutput;
	'sections.create': typeof sectionsCreateOutput;
	'tags.list': typeof tagsListOutput;
	'tags.get': typeof tagsGetOutput;
	'tags.create': typeof tagsCreateOutput;
	'items.update': typeof itemsUpdateOutput;
	'sections.update': typeof sectionsUpdateOutput;
	'tags.update': typeof tagsUpdateOutput;
	'items.delete': typeof itemsDeleteOutput;
	'sections.delete': typeof sectionsDeleteOutput;
	'tags.delete': typeof tagsDeleteOutput;
	'segmentTags.list': typeof segmentTagsListOutput;
	'segmentTags.create': typeof segmentTagsCreateOutput;
	'deals.list': typeof dealsListOutput;
	'deals.get': typeof dealsGetOutput;
	'deals.create': typeof dealsCreateOutput;
	'deals.update': typeof dealsUpdateOutput;
	'deals.delete': typeof dealsDeleteOutput;
	'dealPayments.create': typeof dealPaymentsCreateOutput;
	'dealPayments.update': typeof dealPaymentsUpdateOutput;
	'dealPayments.delete': typeof dealPaymentsDeleteOutput;
	'dealChanges.create': typeof dealChangesCreateOutput;
	'dealChanges.delete': typeof dealChangesDeleteOutput;
	'manualJournals.list': typeof manualJournalsListOutput;
	'manualJournals.get': typeof manualJournalsGetOutput;
	'manualJournals.create': typeof manualJournalsCreateOutput;
	'manualJournals.update': typeof manualJournalsUpdateOutput;
	'manualJournals.delete': typeof manualJournalsDeleteOutput;
	'journals.search': typeof journalsSearchOutput;
	'transfers.list': typeof transfersListOutput;
	'transfers.get': typeof transfersGetOutput;
	'transfers.create': typeof transfersCreateOutput;
	'transfers.delete': typeof transfersDeleteOutput;
	'walletables.list': typeof walletablesListOutput;
	'walletables.get': typeof walletablesGetOutput;
	'bankLines.list': typeof bankLinesListOutput;
	'bankLines.get': typeof bankLinesGetOutput;
	'bankLines.create': typeof bankLinesCreateOutput;
	'bankLines.settle': typeof bankLinesSettleOutput;
	'bankLines.createDeal': typeof bankLinesCreateDealOutput;
	'bankLines.bookAsPrivate': typeof bankLinesBookAsPrivateOutput;
	'bankLines.ignore': typeof bankLinesIgnoreOutput;
	'bankLines.reopen': typeof bankLinesReopenOutput;
	'bankLines.delete': typeof bankLinesDeleteOutput;
	'reports.getBalanceSheet': typeof reportsGetBalanceSheetOutput;
	'reports.compareBalanceSheet': typeof reportsCompareBalanceSheetOutput;
	'reports.getBalanceSheetByMonth': typeof reportsGetBalanceSheetByMonthOutput;
	'reports.getProfitAndLoss': typeof reportsGetProfitAndLossOutput;
	'reports.compareProfitAndLoss': typeof reportsCompareProfitAndLossOutput;
	'reports.getProfitAndLossByMonth': typeof reportsGetProfitAndLossByMonthOutput;
	'reports.getProfitAndLossBySection': typeof reportsGetProfitAndLossBySectionOutput;
	'receipts.list': typeof receiptsListOutput;
	'receipts.get': typeof receiptsGetOutput;
	'receipts.download': typeof receiptsDownloadOutput;
	'receipts.update': typeof receiptsUpdateOutput;
	'receipts.delete': typeof receiptsDeleteOutput;
	'expenses.list': typeof expensesListOutput;
	'expenses.get': typeof expensesGetOutput;
	'expenseTemplates.list': typeof expenseTemplatesListOutput;
	'expenses.createDraft': typeof expensesCreateDraftOutput;
	'expenses.delete': typeof expensesDeleteOutput;
	'expenses.decide': typeof expensesDecideOutput;
	'paymentRequests.list': typeof paymentRequestsListOutput;
	'paymentRequests.get': typeof paymentRequestsGetOutput;
	'paymentRequests.decide': typeof paymentRequestsDecideOutput;
	'approvalRequests.list': typeof approvalRequestsListOutput;
	'approvalRequests.get': typeof approvalRequestsGetOutput;
	'approvalRequests.decide': typeof approvalRequestsDecideOutput;
	'purchaseRequests.list': typeof purchaseRequestsListOutput;
	'purchaseRequests.get': typeof purchaseRequestsGetOutput;
	'purchaseRequests.decide': typeof purchaseRequestsDecideOutput;
	'approvalRequests.listForms': typeof approvalRequestsListFormsOutput;
	'approvalRoutes.list': typeof approvalRoutesListOutput;
	'approvalRoutes.get': typeof approvalRoutesGetOutput;
} = {
	'account.get': accountGetOutput,
	'account.getCapabilities': accountGetCapabilitiesOutput,
	'users.list': usersListOutput,
	'companies.list': companiesListOutput,
	'companies.get': companiesGetOutput,
	'taxes.list': taxesListOutput,
	'formOptions.get': formOptionsGetOutput,
	'partners.list': partnersListOutput,
	'partners.get': partnersGetOutput,
	'partners.create': partnersCreateOutput,
	'partners.update': partnersUpdateOutput,
	'partners.delete': partnersDeleteOutput,
	'accountItems.list': accountItemsListOutput,
	'accountItems.get': accountItemsGetOutput,
	'accountItems.create': accountItemsCreateOutput,
	'items.list': itemsListOutput,
	'items.get': itemsGetOutput,
	'items.create': itemsCreateOutput,
	'sections.list': sectionsListOutput,
	'sections.get': sectionsGetOutput,
	'sections.create': sectionsCreateOutput,
	'tags.list': tagsListOutput,
	'tags.get': tagsGetOutput,
	'tags.create': tagsCreateOutput,
	'items.update': itemsUpdateOutput,
	'sections.update': sectionsUpdateOutput,
	'tags.update': tagsUpdateOutput,
	'items.delete': itemsDeleteOutput,
	'sections.delete': sectionsDeleteOutput,
	'tags.delete': tagsDeleteOutput,
	'segmentTags.list': segmentTagsListOutput,
	'segmentTags.create': segmentTagsCreateOutput,
	'deals.list': dealsListOutput,
	'deals.get': dealsGetOutput,
	'deals.create': dealsCreateOutput,
	'deals.update': dealsUpdateOutput,
	'deals.delete': dealsDeleteOutput,
	'dealPayments.create': dealPaymentsCreateOutput,
	'dealPayments.update': dealPaymentsUpdateOutput,
	'dealPayments.delete': dealPaymentsDeleteOutput,
	'dealChanges.create': dealChangesCreateOutput,
	'dealChanges.delete': dealChangesDeleteOutput,
	'manualJournals.list': manualJournalsListOutput,
	'manualJournals.get': manualJournalsGetOutput,
	'manualJournals.create': manualJournalsCreateOutput,
	'manualJournals.update': manualJournalsUpdateOutput,
	'manualJournals.delete': manualJournalsDeleteOutput,
	'journals.search': journalsSearchOutput,
	'transfers.list': transfersListOutput,
	'transfers.get': transfersGetOutput,
	'transfers.create': transfersCreateOutput,
	'transfers.delete': transfersDeleteOutput,
	'walletables.list': walletablesListOutput,
	'walletables.get': walletablesGetOutput,
	'bankLines.list': bankLinesListOutput,
	'bankLines.get': bankLinesGetOutput,
	'bankLines.create': bankLinesCreateOutput,
	'bankLines.settle': bankLinesSettleOutput,
	'bankLines.createDeal': bankLinesCreateDealOutput,
	'bankLines.bookAsPrivate': bankLinesBookAsPrivateOutput,
	'bankLines.ignore': bankLinesIgnoreOutput,
	'bankLines.reopen': bankLinesReopenOutput,
	'bankLines.delete': bankLinesDeleteOutput,
	'reports.getBalanceSheet': reportsGetBalanceSheetOutput,
	'reports.compareBalanceSheet': reportsCompareBalanceSheetOutput,
	'reports.getBalanceSheetByMonth': reportsGetBalanceSheetByMonthOutput,
	'reports.getProfitAndLoss': reportsGetProfitAndLossOutput,
	'reports.compareProfitAndLoss': reportsCompareProfitAndLossOutput,
	'reports.getProfitAndLossByMonth': reportsGetProfitAndLossByMonthOutput,
	'reports.getProfitAndLossBySection': reportsGetProfitAndLossBySectionOutput,
	'receipts.list': receiptsListOutput,
	'receipts.get': receiptsGetOutput,
	'receipts.download': receiptsDownloadOutput,
	'receipts.update': receiptsUpdateOutput,
	'receipts.delete': receiptsDeleteOutput,
	'expenses.list': expensesListOutput,
	'expenses.get': expensesGetOutput,
	'expenseTemplates.list': expenseTemplatesListOutput,
	'expenses.createDraft': expensesCreateDraftOutput,
	'expenses.delete': expensesDeleteOutput,
	'expenses.decide': expensesDecideOutput,
	'paymentRequests.list': paymentRequestsListOutput,
	'paymentRequests.get': paymentRequestsGetOutput,
	'paymentRequests.decide': paymentRequestsDecideOutput,
	'approvalRequests.list': approvalRequestsListOutput,
	'approvalRequests.get': approvalRequestsGetOutput,
	'approvalRequests.decide': approvalRequestsDecideOutput,
	'purchaseRequests.list': purchaseRequestsListOutput,
	'purchaseRequests.get': purchaseRequestsGetOutput,
	'purchaseRequests.decide': purchaseRequestsDecideOutput,
	'approvalRequests.listForms': approvalRequestsListFormsOutput,
	'approvalRoutes.list': approvalRoutesListOutput,
	'approvalRoutes.get': approvalRoutesGetOutput,
};
