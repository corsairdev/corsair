import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Ids come as text and are whole numbers. */
const uid = z.union([
	z.string().regex(/^[1-9]\d*$/, 'Give an id, a whole number'),
	z.number().int().min(1),
]);
const code = z
	.string()
	.regex(/^[A-Za-z0-9]{3,32}$/, 'Give a currency code such as EUR');
const amount = z
	.string()
	.regex(
		/^(?=.*[1-9])\d{1,20}(\.\d{1,12})?$/,
		'Give an amount above 0 as text, such as 12.50',
	);
const zeroOrMore = z
	.string()
	.regex(/^\d{1,20}(\.\d{1,12})?$/, 'Give an amount as text, such as 12.50');
const balance = z
	.string()
	.regex(/^-?\d{1,20}(\.\d{1,12})?$/, 'Give an amount as text, such as -12.50');
const rate = z
	.string()
	.regex(
		/^(?=.*[1-9])\d{1,12}(\.\d{1,12})?$/,
		'Give a rate as text, such as 1.085',
	);
const when = z.union([z.iso.date(), z.iso.datetime({ offset: true })]);
/** The server reads an amount that is no number as none at all, and then every transaction matches. */
const oddAmount = (query: string) => {
	// Read sign by sign as the server does it.
	let [field, value, depth] = ['', '', 0];
	let [quoted, turned] = [false, false];
	/** Ends one part of the query, and says whether it is an amount without a number. */
	const odd = () => {
		const is =
			/amount/i.test(field) && (turned || !/^-?\d+(\.\d+)?$/.test(value));
		[field, value, quoted, turned] = ['', '', false, false];
		return is;
	};
	for (let at = 0; at < query.length; at++) {
		const sign = query[at]!;
		let ends = false;
		if (quoted) {
			if (sign === '\\' && query[at + 1] === '"' && query[at - 1] !== '\\') {
				value += '\\"';
				at++;
			} else if (sign === '"') ends = true;
			else value += sign;
		} else if (sign === ')' && depth) {
			// Outside brackets a closing one belongs to the value.
			depth--;
			ends = true;
		} else if (value) {
			if (sign === ' ') ends = true;
			else if (sign === ':') {
				if (/amount/i.test(field)) return true;
				[field, value] = [value, ''];
			} else value += sign;
		} else if (sign === '(') {
			depth++;
			ends = true;
		} else if (sign === '-') turned = field !== '';
		else if (sign === '"') quoted = true;
		else if (sign !== ' ') value = sign;
		if (ends && odd()) return true;
	}
	return odd();
};
const search = z
	.string()
	.min(1)
	.max(2000)
	.refine(
		(value) => value.length > 2000 || !oddAmount(value),
		'Give a number after an amount operator, such as amount_more:50',
	);

export const fireflyiiiEndpointInputSchemas = {
	'charts.accounts': z
		.strictObject({
			start: z.iso.date().describe('First day'),
			end: z.iso.date().describe('Last day'),
			period: z
				.enum(['1D', '1W', '1M', '3M', '6M', '1Y'])
				.optional()
				.describe(
					'Step between two points: a day, week, month, quarter, half year or year',
				),
			preselected: z
				.enum(['all', 'assets', 'liabilities'])
				.optional()
				.describe(
					'Which accounts. If left out, those on the dashboard of the user',
				),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'charts.budgets': z
		.strictObject({
			start: z.iso.date().describe('First day'),
			end: z.iso.date().describe('Last day'),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'charts.categories': z
		.strictObject({
			start: z.iso.date().describe('First day'),
			end: z.iso.date().describe('Last day'),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'accounts.listTransactions': z
		.strictObject({
			accountId: uid.describe('Id of the account, from accounts.list'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			type: z
				.enum([
					'withdrawal',
					'deposit',
					'transfer',
					'opening_balance',
					'reconciliation',
				])
				.optional()
				.describe('Only this kind'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'accounts.listAttachments': z.strictObject({
		accountId: uid.describe('Id of the account, from accounts.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'accounts.listPiggyBanks': z.strictObject({
		accountId: uid.describe('Id of the account, from accounts.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'accounts.list': z.strictObject({
		type: z
			.enum(['asset', 'expense', 'revenue', 'liabilities', 'cash'])
			.optional()
			.describe('Only this kind'),
		date: z.iso
			.date()
			.optional()
			.describe('Day of the balance, today if left out'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'accounts.create': z
		.strictObject({
			name: z.string().min(1).describe('Name'),
			iban: z.string().max(255).optional().describe('IBAN'),
			bic: z.string().max(255).optional().describe('BIC of the bank'),
			account_number: z.string().max(255).optional().describe('Account number'),
			opening_balance: balance
				.optional()
				.describe(
					'What was on it when you began, or what was owed. Needs opening_balance_date',
				),
			opening_balance_date: z.iso
				.date()
				.optional()
				.describe('Day of opening_balance'),
			virtual_balance: zeroOrMore
				.optional()
				.describe(
					'An amount that is added to the balance that is shown, such as an overdraft you can use',
				),
			currency_code: code
				.optional()
				.describe(
					'Currency of the account. If left out, a new account gets the primary one',
				),
			active: z
				.boolean()
				.optional()
				.describe(
					'false hides it from forms and lists of active accounts, and keeps everything',
				),
			include_net_worth: z
				.boolean()
				.optional()
				.describe('false leaves it out of the net worth'),
			account_role: z
				.enum([
					'defaultAsset',
					'sharedAsset',
					'savingAsset',
					'ccAsset',
					'cashWalletAsset',
				])
				.optional()
				.describe('What an asset account is for. Needed for type asset'),
			credit_card_type: z
				.enum(['monthlyFull'])
				.optional()
				.describe(
					'Needed for the role ccAsset. The balance is paid in full each month',
				),
			monthly_payment_date: z.iso
				.date()
				.optional()
				.describe(
					'Day of the month the credit card is paid. Only the day counts. Needed for the role ccAsset',
				),
			interest: zeroOrMore
				.optional()
				.describe('Interest of a liability in percent'),
			interest_period: z
				.enum(['daily', 'monthly', 'yearly'])
				.optional()
				.describe('Period that interest is for'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			order: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Place in the list, 1 is the first'),
			type: z
				.enum(['asset', 'expense', 'revenue', 'liability'])
				.describe(
					'Kind of account: asset is your own, expense is where you spend, revenue is where money comes from, liability is a loan, debt or mortgage',
				),
			liability_type: z
				.enum(['loan', 'debt', 'mortgage'])
				.optional()
				.describe('Kind of liability. Needed for type liability'),
			liability_direction: z
				.enum(['credit', 'debit'])
				.optional()
				.describe(
					'credit if they owe you, debit if you owe them. Needed for type liability',
				),
		})
		.refine(
			(v) =>
				(v.opening_balance === undefined) ===
				(v.opening_balance_date === undefined),
			'Give opening_balance and opening_balance_date together',
		)
		.refine(
			(v) => v.type !== 'asset' || v.account_role !== undefined,
			'An asset account needs an account_role',
		)
		.refine(
			(v) =>
				v.account_role !== 'ccAsset' ||
				(v.credit_card_type !== undefined &&
					v.monthly_payment_date !== undefined),
			'A credit card needs credit_card_type and monthly_payment_date',
		)
		.refine(
			(v) =>
				v.type !== 'liability' ||
				(v.liability_type !== undefined &&
					v.liability_direction !== undefined &&
					v.interest !== undefined &&
					v.interest_period !== undefined),
			'A liability needs liability_type, liability_direction, interest and interest_period',
		),
	'accounts.get': z.strictObject({
		accountId: uid.describe('Id of the account, from accounts.list'),
		date: z.iso
			.date()
			.optional()
			.describe('Day of the balance, today if left out'),
	}),
	'accounts.update': z
		.strictObject({
			accountId: uid.describe('Id of the account, from accounts.list'),
			name: z.string().min(1).optional().describe('Name'),
			iban: z.string().max(255).optional().describe('IBAN'),
			bic: z.string().max(255).optional().describe('BIC of the bank'),
			account_number: z.string().max(255).optional().describe('Account number'),
			opening_balance: balance
				.optional()
				.describe(
					'What was on it when you began, or what was owed. For a loan only the number counts: whether you owe it or are owed it stays. Not 0, which the server ignores. Needs opening_balance_date',
				),
			opening_balance_date: z.iso
				.date()
				.optional()
				.describe('Day of opening_balance'),
			virtual_balance: zeroOrMore
				.optional()
				.describe(
					'An amount that is added to the balance that is shown, such as an overdraft you can use',
				),
			currency_code: code
				.optional()
				.describe(
					'New currency. Transactions that are there keep the old one, so the balance starts again without them',
				),
			active: z
				.boolean()
				.optional()
				.describe(
					'false hides it from forms and lists of active accounts, and keeps everything',
				),
			include_net_worth: z
				.boolean()
				.optional()
				.describe('false leaves it out of the net worth'),
			account_role: z
				.enum([
					'defaultAsset',
					'sharedAsset',
					'savingAsset',
					'ccAsset',
					'cashWalletAsset',
				])
				.optional()
				.describe('What an asset account is for. Needed for type asset'),
			monthly_payment_date: z.iso
				.date()
				.optional()
				.describe(
					'Day of the month the credit card is paid. Only the day counts. Needed for the role ccAsset',
				),
			interest: zeroOrMore
				.optional()
				.describe('Interest of a liability in percent'),
			interest_period: z
				.enum(['daily', 'monthly', 'yearly'])
				.optional()
				.describe('Period that interest is for'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			order: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Place in the list, 1 is the first'),
		})
		.refine(
			({ accountId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) => v.opening_balance === undefined || Number(v.opening_balance) !== 0,
			'The server ignores an opening balance of 0. Correct the balance with a transaction instead',
		)
		.refine(
			(v) =>
				(v.opening_balance === undefined) ===
				(v.opening_balance_date === undefined),
			'Give opening_balance and opening_balance_date together',
		),
	'accounts.delete': z.strictObject({
		accountId: uid.describe('Id of the account, from accounts.list'),
	}),
	'attachments.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'attachments.upload': z.strictObject({
		attachable_type: z
			.enum([
				'TransactionJournal',
				'Account',
				'Bill',
				'Budget',
				'Category',
				'PiggyBank',
				'Tag',
				'Recurrence',
			])
			.describe('Kind of record it belongs to. TransactionJournal is a split'),
		attachable_id: uid.describe(
			'Id of that record. For a split, its transaction_journal_id',
		),
		filename: z
			.string()
			.max(255)
			.optional()
			.describe('Name of the file. If left out, its own'),
		title: z.string().max(255).optional().describe('Title'),
		notes: z.string().max(32768).optional().describe('Notes. Markdown works'),
		file: FileInputSchema.describe('The file, such as a PDF or a picture'),
	}),
	'attachments.get': z.strictObject({
		attachmentId: uid.describe('Id of the file, from attachments.list'),
	}),
	'attachments.update': z
		.strictObject({
			attachmentId: uid.describe('Id of the file, from attachments.list'),
			filename: z.string().min(1).optional().describe('New name of the file'),
			title: z.string().max(255).optional().describe('New title'),
			notes: z
				.string()
				.max(32768)
				.optional()
				.describe('New notes. Markdown works'),
		})
		.refine(
			({ attachmentId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'attachments.delete': z.strictObject({
		attachmentId: uid.describe('Id of the file, from attachments.list'),
	}),
	'attachments.download': z.strictObject({
		attachmentId: uid.describe('Id of the file, from attachments.list'),
	}),
	'availableBudgets.list': z
		.strictObject({
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'bills.listRules': z.strictObject({
		billId: uid.describe('Id of the bill, from bills.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'bills.listTransactions': z
		.strictObject({
			billId: uid.describe('Id of the bill, from bills.list'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			type: z
				.enum([
					'withdrawal',
					'deposit',
					'transfer',
					'opening_balance',
					'reconciliation',
				])
				.optional()
				.describe('Only this kind'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'bills.list': z
		.strictObject({
			start: z.iso
				.date()
				.optional()
				.describe('First day to work out when they are due and paid'),
			end: z.iso
				.date()
				.optional()
				.describe('Last day to work out when they are due and paid'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'bills.create': z
		.strictObject({
			name: z.string().min(1).describe('Name'),
			amount_min: amount.describe('Least it costs'),
			amount_max: amount.describe('Most it costs'),
			currency_code: code
				.optional()
				.describe(
					'Currency of both amounts. If left out, a new bill gets the primary one and an old one keeps its own',
				),
			date: z.iso.date().describe('Day of the first payment'),
			repeat_freq: z
				.enum(['weekly', 'monthly', 'quarterly', 'half-year', 'yearly'])
				.describe('How often it comes'),
			skip: z
				.number()
				.int()
				.min(0)
				.max(31)
				.optional()
				.describe(
					'Periods to skip between two payments: 1 with monthly is every other month',
				),
			end_date: z.iso.date().optional().describe('Day it ends'),
			extension_date: z.iso
				.date()
				.optional()
				.describe('Day it has to be renewed or cancelled'),
			active: z.boolean().optional().describe('false stops expecting it'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			object_group_title: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Name of the group to sort it into. An unknown name makes a new group. An empty text takes it out of its group',
				),
		})
		.refine(
			(v) =>
				v.amount_min === undefined ||
				v.amount_max === undefined ||
				Number(v.amount_max) >= Number(v.amount_min),
			'amount_max is below amount_min',
		),
	'bills.get': z
		.strictObject({
			billId: uid.describe('Id of the bill, from bills.list'),
			start: z.iso
				.date()
				.optional()
				.describe('First day to work out when it is due and paid'),
			end: z.iso
				.date()
				.optional()
				.describe('Last day to work out when it is due and paid'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'bills.update': z
		.strictObject({
			billId: uid.describe('Id of the bill, from bills.list'),
			name: z.string().min(1).optional().describe('Name'),
			amount_min: amount.optional().describe('Least it costs'),
			amount_max: amount.optional().describe('Most it costs'),
			currency_code: code
				.optional()
				.describe(
					'Currency of both amounts. If left out, a new bill gets the primary one and an old one keeps its own',
				),
			date: z.iso.date().optional().describe('Day of the first payment'),
			repeat_freq: z
				.enum(['weekly', 'monthly', 'quarterly', 'half-year', 'yearly'])
				.optional()
				.describe('How often it comes'),
			skip: z
				.number()
				.int()
				.min(0)
				.max(31)
				.optional()
				.describe(
					'Periods to skip between two payments: 1 with monthly is every other month',
				),
			end_date: z.iso.date().optional().describe('Day it ends'),
			extension_date: z.iso
				.date()
				.optional()
				.describe('Day it has to be renewed or cancelled'),
			active: z.boolean().optional().describe('false stops expecting it'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			object_group_title: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Name of the group to sort it into. An unknown name makes a new group. An empty text takes it out of its group',
				),
		})
		.refine(
			({ billId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				v.amount_min === undefined ||
				v.amount_max === undefined ||
				Number(v.amount_max) >= Number(v.amount_min),
			'amount_max is below amount_min',
		),
	'bills.delete': z.strictObject({
		billId: uid.describe('Id of the bill, from bills.list'),
	}),
	'budgetLimits.listTransactions': z.strictObject({
		budgetId: uid.describe('Id of the budget, from budgets.list'),
		limitId: uid.describe('Id of the limit, from budgetLimits.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
		type: z
			.enum([
				'withdrawal',
				'deposit',
				'transfer',
				'opening_balance',
				'reconciliation',
			])
			.optional()
			.describe('Only this kind'),
	}),
	'budgetLimits.listForBudget': z
		.strictObject({
			budgetId: uid.describe('Id of the budget, from budgets.list'),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'budgetLimits.create': z
		.strictObject({
			budgetId: uid.describe('Id of the budget, from budgets.list'),
			start: z.iso.date().describe('First day'),
			end: z.iso.date().describe('Last day'),
			amount: amount.describe('Amount set aside'),
			currency_code: code
				.optional()
				.describe(
					'Currency of the amount. If left out, a new limit gets the primary one and an old one keeps its own',
				),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			fire_webhooks: z
				.boolean()
				.optional()
				.describe('false sends no webhooks. true is the default'),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'budgetLimits.get': z.strictObject({
		budgetId: uid.describe('Id of the budget, from budgets.list'),
		limitId: uid.describe('Id of the limit, from budgetLimits.list'),
	}),
	'budgetLimits.update': z
		.strictObject({
			budgetId: uid.describe('Id of the budget, from budgets.list'),
			limitId: uid.describe('Id of the limit, from budgetLimits.list'),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			amount: amount.optional().describe('Amount set aside'),
			currency_code: code
				.optional()
				.describe(
					'Currency of the amount. If left out, a new limit gets the primary one and an old one keeps its own',
				),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			fire_webhooks: z
				.boolean()
				.optional()
				.describe('false sends no webhooks. true is the default'),
		})
		.refine(
			({ budgetId: _0, limitId: _1, fire_webhooks: _2, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'budgetLimits.delete': z.strictObject({
		budgetId: uid.describe('Id of the budget, from budgets.list'),
		limitId: uid.describe('Id of the limit, from budgetLimits.list'),
	}),
	'budgetLimits.list': z
		.strictObject({
			start: z.iso.date().describe('First day'),
			end: z.iso.date().describe('Last day'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'budgets.listTransactions': z
		.strictObject({
			budgetId: uid.describe('Id of the budget, from budgets.list'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			type: z
				.enum([
					'withdrawal',
					'deposit',
					'transfer',
					'opening_balance',
					'reconciliation',
				])
				.optional()
				.describe('Only this kind'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'budgets.listTransactionsWithout': z
		.strictObject({
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'budgets.list': z
		.strictObject({
			start: z.iso
				.date()
				.optional()
				.describe('First day to add up what was spent'),
			end: z.iso
				.date()
				.optional()
				.describe('Last day to add up what was spent'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'budgets.create': z
		.strictObject({
			name: z.string().min(1).describe('Name'),
			active: z.boolean().optional().describe('false hides it from forms'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			auto_budget_type: z
				.enum(['reset', 'rollover', 'adjusted', 'none'])
				.optional()
				.describe(
					'How the budget fills itself: reset sets the amount each period, rollover adds what was left, adjusted also takes off what was overspent, none switches it off',
				),
			auto_budget_amount: amount
				.optional()
				.describe('Amount for each period. Needed for every type but none'),
			auto_budget_currency_code: code
				.optional()
				.describe(
					'Currency of auto_budget_amount. If left out, it stays as it is, and is the primary one at first',
				),
			auto_budget_period: z
				.enum([
					'daily',
					'weekly',
					'monthly',
					'quarterly',
					'half_year',
					'yearly',
				])
				.optional()
				.describe('Period the amount is for. Needed for every type but none'),
		})
		.refine(
			(v) =>
				v.auto_budget_type !== undefined ||
				(v.auto_budget_amount === undefined &&
					v.auto_budget_period === undefined &&
					v.auto_budget_currency_code === undefined),
			'Give auto_budget_type too, or the server drops the change',
		)
		.refine(
			(v) =>
				v.auto_budget_type === undefined ||
				v.auto_budget_type === 'none' ||
				(v.auto_budget_amount !== undefined &&
					v.auto_budget_period !== undefined),
			'Give auto_budget_amount and auto_budget_period too',
		),
	'budgets.get': z
		.strictObject({
			budgetId: uid.describe('Id of the budget, from budgets.list'),
			start: z.iso
				.date()
				.optional()
				.describe('First day to add up what was spent'),
			end: z.iso
				.date()
				.optional()
				.describe('Last day to add up what was spent'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'budgets.update': z
		.strictObject({
			budgetId: uid.describe('Id of the budget, from budgets.list'),
			name: z.string().min(1).optional().describe('Name'),
			active: z.boolean().optional().describe('false hides it from forms'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			auto_budget_type: z
				.enum(['reset', 'rollover', 'adjusted', 'none'])
				.optional()
				.describe(
					'How the budget fills itself: reset sets the amount each period, rollover adds what was left, adjusted also takes off what was overspent, none switches it off',
				),
			auto_budget_amount: amount
				.optional()
				.describe('Amount for each period. Needed for every type but none'),
			auto_budget_currency_code: code
				.optional()
				.describe(
					'Currency of auto_budget_amount. If left out, it stays as it is, and is the primary one at first',
				),
			auto_budget_period: z
				.enum([
					'daily',
					'weekly',
					'monthly',
					'quarterly',
					'half_year',
					'yearly',
				])
				.optional()
				.describe('Period the amount is for. Needed for every type but none'),
		})
		.refine(
			({ budgetId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				v.auto_budget_type !== undefined ||
				(v.auto_budget_amount === undefined &&
					v.auto_budget_period === undefined &&
					v.auto_budget_currency_code === undefined),
			'Give auto_budget_type too, or the server drops the change',
		)
		.refine(
			(v) =>
				v.auto_budget_type === undefined ||
				v.auto_budget_type === 'none' ||
				(v.auto_budget_amount !== undefined &&
					v.auto_budget_period !== undefined),
			'Give auto_budget_amount and auto_budget_period too',
		),
	'budgets.delete': z.strictObject({
		budgetId: uid.describe('Id of the budget, from budgets.list'),
	}),
	'categories.listTransactions': z
		.strictObject({
			categoryId: uid.describe('Id of the category, from categories.list'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			type: z
				.enum([
					'withdrawal',
					'deposit',
					'transfer',
					'opening_balance',
					'reconciliation',
				])
				.optional()
				.describe('Only this kind'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'categories.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'categories.create': z.strictObject({
		name: z.string().max(100).describe('Name'),
		notes: z
			.string()
			.max(32768)
			.nullable()
			.optional()
			.describe('Notes. Markdown works. null takes it away'),
		color: z
			.string()
			.regex(/^[0-9A-Fa-f]{6}$/, 'Give a colour such as 7B9E3F')
			.optional()
			.describe('Colour, as six digits without #'),
	}),
	'categories.get': z
		.strictObject({
			categoryId: uid.describe('Id of the category, from categories.list'),
			start: z.iso
				.date()
				.optional()
				.describe('First day to add up what was spent and earned'),
			end: z.iso
				.date()
				.optional()
				.describe('Last day to add up what was spent and earned'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'categories.update': z
		.strictObject({
			categoryId: uid.describe('Id of the category, from categories.list'),
			name: z.string().max(100).optional().describe('Name'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			color: z
				.string()
				.regex(/^[0-9A-Fa-f]{6}$/, 'Give a colour such as 7B9E3F')
				.optional()
				.describe('Colour, as six digits without #'),
		})
		.refine(
			({ categoryId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'categories.delete': z.strictObject({
		categoryId: uid.describe('Id of the category, from categories.list'),
	}),
	'exchangeRates.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'exchangeRates.get': z.strictObject({
		rateId: uid.describe('Id of the rate, from exchangeRates.listForPair'),
	}),
	'exchangeRates.delete': z.strictObject({
		rateId: uid.describe('Id of the rate, from exchangeRates.listForPair'),
	}),
	'exchangeRates.listForPair': z
		.strictObject({
			from: code.describe('Code of the currency to convert from'),
			to: code.describe('Code of the currency to convert to'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
		})
		.refine((v) => v.from !== v.to, 'Give two different currencies'),
	'exchangeRates.deleteForPair': z.strictObject({
		from: code.describe('Code of the currency to convert from'),
		to: code.describe('Code of the currency to convert to'),
	}),
	'exchangeRates.setForDate': z.strictObject({
		date: z.iso.date().describe('Day'),
		rates: z
			.array(
				z.strictObject({
					to: code.describe('Currency code'),
					rate: rate.describe('What one unit of from is worth in it'),
				}),
			)
			.min(1)
			.max(50)
			.describe('Rates, one for each currency'),
		from: code.describe('Currency code the rates are from'),
	}),
	'exchangeRates.setForPair': z
		.strictObject({
			from: code.describe('Code of the currency to convert from'),
			to: code.describe('Code of the currency to convert to'),
			rates: z
				.array(
					z.strictObject({
						date: z.iso.date().describe('Day'),
						rate: rate.describe('What one unit of from is worth in to'),
					}),
				)
				.min(1)
				.max(100)
				.describe('Rates, one for each day'),
		})
		.refine((v) => v.from !== v.to, 'Give two different currencies'),
	'linkTypes.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'linkTypes.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		inward: z
			.string()
			.min(1)
			.describe('How the link reads from the second split'),
		outward: z
			.string()
			.min(1)
			.describe('How the link reads from the first split'),
	}),
	'linkTypes.get': z.strictObject({
		linkTypeId: uid.describe('Id of the kind of link, from linkTypes.list'),
	}),
	'linkTypes.update': z
		.strictObject({
			linkTypeId: uid.describe('Id of the kind of link, from linkTypes.list'),
			name: z.string().min(1).optional().describe('Name'),
			inward: z
				.string()
				.min(1)
				.optional()
				.describe('How the link reads from the second split'),
			outward: z
				.string()
				.min(1)
				.optional()
				.describe('How the link reads from the first split'),
		})
		.refine(
			({ linkTypeId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'linkTypes.delete': z.strictObject({
		linkTypeId: uid.describe('Id of the kind of link, from linkTypes.list'),
	}),
	'transactionLinks.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'transactionLinks.create': z
		.strictObject({
			link_type_id: uid.describe('Kind of link, from linkTypes.list'),
			inward_id: uid.describe(
				'First split, by its transaction_journal_id. With the kind Refund, this is the refund',
			),
			outward_id: uid.describe('Second split, by its transaction_journal_id'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
		})
		.refine(
			(v) =>
				v.inward_id === undefined ||
				String(v.inward_id) !== String(v.outward_id),
			'Give two different splits',
		),
	'transactionLinks.get': z.strictObject({
		linkId: uid.describe('Id of the link, from transactions.listLinks'),
	}),
	'transactionLinks.update': z
		.strictObject({
			linkId: uid.describe('Id of the link, from transactions.listLinks'),
			link_type_id: uid
				.optional()
				.describe('Kind of link, from linkTypes.list'),
			inward_id: uid
				.optional()
				.describe(
					'First split, by its transaction_journal_id. With the kind Refund, this is the refund',
				),
			outward_id: uid
				.optional()
				.describe('Second split, by its transaction_journal_id'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
		})
		.refine(
			({ linkId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				v.inward_id === undefined ||
				String(v.inward_id) !== String(v.outward_id),
			'Give two different splits',
		),
	'transactionLinks.delete': z.strictObject({
		linkId: uid.describe('Id of the link, from transactions.listLinks'),
	}),
	'groups.listPiggyBanks': z.strictObject({
		groupId: uid.describe('Id of the group, from groups.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'groups.listBills': z.strictObject({
		groupId: uid.describe('Id of the group, from groups.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'groups.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'groups.get': z.strictObject({
		groupId: uid.describe('Id of the group, from groups.list'),
	}),
	'groups.update': z
		.strictObject({
			groupId: uid.describe('Id of the group, from groups.list'),
			title: z.string().min(1).optional().describe('New name'),
			order: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Place in the list, 1 is the first'),
		})
		.refine(
			({ groupId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'groups.delete': z.strictObject({
		groupId: uid.describe('Id of the group, from groups.list'),
	}),
	'piggyBanks.listEvents': z.strictObject({
		piggyBankId: uid.describe('Id of the piggy bank, from piggyBanks.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'piggyBanks.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'piggyBanks.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		target_amount: zeroOrMore.describe('Goal. 0 is no goal'),
		start_date: z.iso.date().describe('Day you begin'),
		target_date: z.iso
			.date()
			.nullable()
			.optional()
			.describe('Day you want to have it. null takes it away'),
		notes: z
			.string()
			.max(32768)
			.nullable()
			.optional()
			.describe('Notes. Markdown works. null takes it away'),
		object_group_title: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Name of the group to sort it into. An unknown name makes a new group. An empty text takes it out of its group',
			),
		currency_code: code
			.optional()
			.describe(
				'Currency. If left out, the primary one. The accounts have to use the same',
			),
		accounts: z
			.array(
				z.strictObject({
					account_id: uid.describe('Account, from accounts.list'),
					current_amount: zeroOrMore
						.optional()
						.describe('What is saved in it already'),
				}),
			)
			.min(1)
			.max(20)
			.describe('Asset or liability accounts the money is in'),
	}),
	'piggyBanks.get': z.strictObject({
		piggyBankId: uid.describe('Id of the piggy bank, from piggyBanks.list'),
	}),
	'piggyBanks.update': z
		.strictObject({
			piggyBankId: uid.describe('Id of the piggy bank, from piggyBanks.list'),
			name: z.string().min(1).optional().describe('Name'),
			target_amount: zeroOrMore.optional().describe('Goal. 0 is no goal'),
			start_date: z.iso.date().optional().describe('Day you begin'),
			target_date: z.iso
				.date()
				.nullable()
				.optional()
				.describe('Day you want to have it. null takes it away'),
			notes: z
				.string()
				.max(32768)
				.nullable()
				.optional()
				.describe('Notes. Markdown works. null takes it away'),
			object_group_title: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Name of the group to sort it into. An unknown name makes a new group. An empty text takes it out of its group',
				),
		})
		.refine(
			({ piggyBankId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'piggyBanks.setSaved': z.strictObject({
		piggyBankId: uid.describe('Id of the piggy bank, from piggyBanks.list'),
		accountId: uid.describe('Account the money is in, from accounts.list'),
		current_amount: zeroOrMore.describe(
			'What is saved from this account from now on, not what is added',
		),
	}),
	'piggyBanks.removeAccount': z.strictObject({
		piggyBankId: uid.describe('Id of the piggy bank, from piggyBanks.list'),
		accountId: uid.describe('Account to unlink, from piggyBanks.get'),
	}),
	'piggyBanks.delete': z.strictObject({
		piggyBankId: uid.describe('Id of the piggy bank, from piggyBanks.list'),
	}),
	'recurrences.listTransactions': z
		.strictObject({
			recurrenceId: uid.describe(
				'Id of the recurring transaction, from recurrences.list',
			),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			type: z
				.enum([
					'withdrawal',
					'deposit',
					'transfer',
					'opening_balance',
					'reconciliation',
				])
				.optional()
				.describe('Only this kind'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'recurrences.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'recurrences.create': z
		.strictObject({
			title: z.string().max(255).describe('Name'),
			description: z.string().max(32768).optional().describe('What it is for'),
			first_date: z.iso
				.date()
				.describe('Day of the first one. For a new one, a day after today'),
			repeat_until: z.iso
				.date()
				.nullable()
				.optional()
				.describe(
					'Last day. Not together with nr_of_repetitions, one of the two is needed for a new one. null takes it away',
				),
			nr_of_repetitions: z
				.number()
				.int()
				.min(1)
				.max(255)
				.optional()
				.describe('How many times. Not together with repeat_until'),
			apply_rules: z
				.boolean()
				.optional()
				.describe('false keeps your rules from running on what it records'),
			active: z.boolean().describe('false pauses it'),
			notes: z
				.string()
				.max(32768)
				.optional()
				.describe('Notes. Markdown works. An empty text takes them away'),
			type: z
				.enum(['withdrawal', 'deposit', 'transfer'])
				.describe('Kind of transaction'),
			repetition: z
				.strictObject({
					type: z
						.enum(['daily', 'weekly', 'monthly', 'ndom', 'yearly'])
						.describe('How it repeats'),
					moment: z
						.string()
						.max(10)
						.optional()
						.describe(
							'Which day: for weekly 1 (Monday) to 7, for monthly the day 1 to 31, for ndom the week and the day such as 2,3 (second Wednesday), for yearly a date such as 2027-05-20. Empty for daily',
						),
					skip: z
						.number()
						.int()
						.min(0)
						.max(31)
						.optional()
						.describe(
							'Occasions to skip in between: 1 with monthly is every other month',
						),
					weekend: z
						.number()
						.int()
						.min(1)
						.max(4)
						.optional()
						.describe(
							'On a weekend: 1 does nothing, 2 skips it, 3 records it on the Friday before, 4 on the Monday after',
						),
				})
				.describe('Schedule'),
			transaction: z
				.strictObject({
					description: z.string().max(255).describe('What it is for'),
					amount: amount.describe(
						'Amount, always above 0, in the currency of your own account: the one it leaves for a withdrawal or transfer, the one it reaches for a deposit. For a deposit from a loan in another currency, the amount is in the currency of the loan',
					),
					foreign_amount: amount
						.optional()
						.describe(
							'The same amount in another currency. For a transfer or a loan between two currencies, what arrives in the other account. Needs foreign_currency_code',
						),
					foreign_currency_code: code
						.optional()
						.describe('Currency of foreign_amount, which it needs'),
					source_id: uid.describe(
						'Account the money comes from, from accounts.list',
					),
					destination_id: uid.describe(
						'Account the money goes to, from accounts.list',
					),
					budget_id: uid.optional().describe('Budget, from budgets.list'),
					category_id: uid
						.optional()
						.describe('Category, from categories.list'),
					bill_id: uid.optional().describe('Bill it pays, from bills.list'),
					tags: z
						.array(z.string())
						.min(0)
						.max(50)
						.optional()
						.describe('Tags by name'),
				})
				.describe('What it records each time'),
		})
		.refine(
			(v) =>
				[v.transaction].every(
					(one) =>
						(one.foreign_amount === undefined) ===
						(one.foreign_currency_code === undefined),
				),
			'Give foreign_amount and foreign_currency_code together',
		)
		.refine(
			(v) =>
				(({ type, moment = '' }: { type: string; moment?: string }) =>
					({
						daily: /^$/,
						weekly: /^[1-7]$/,
						monthly: /^([1-9]|[12]\d|3[01])$/,
						ndom: /^[1-5],[1-7]$/,
						yearly: /^\d{4}-\d{2}-\d{2}$/,
					})[type]?.test(moment) ?? false)(v.repetition),
			'moment does not fit the type',
		)
		.refine(
			(v) =>
				typeof v.repeat_until === 'string' || v.nr_of_repetitions !== undefined,
			'Give repeat_until or nr_of_repetitions',
		)
		.refine(
			(v) =>
				typeof v.repeat_until !== 'string' || v.nr_of_repetitions === undefined,
			'Give repeat_until or nr_of_repetitions, not both',
		),
	'recurrences.get': z.strictObject({
		recurrenceId: uid.describe(
			'Id of the recurring transaction, from recurrences.list',
		),
	}),
	'recurrences.update': z
		.strictObject({
			recurrenceId: uid.describe(
				'Id of the recurring transaction, from recurrences.list',
			),
			title: z.string().max(255).optional().describe('Name'),
			description: z.string().max(32768).optional().describe('What it is for'),
			first_date: z.iso
				.date()
				.optional()
				.describe('Day of the first one. For a new one, a day after today'),
			repeat_until: z.iso
				.date()
				.nullable()
				.optional()
				.describe(
					'Last day. Not together with nr_of_repetitions. null lets it go on without an end',
				),
			nr_of_repetitions: z
				.number()
				.int()
				.min(1)
				.max(255)
				.optional()
				.describe('How many times. Not together with repeat_until'),
			apply_rules: z
				.boolean()
				.optional()
				.describe('false keeps your rules from running on what it records'),
			active: z.boolean().optional().describe('false pauses it'),
			notes: z
				.string()
				.max(32768)
				.optional()
				.describe('Notes. Markdown works. An empty text takes them away'),
		})
		.refine(
			({ recurrenceId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				typeof v.repeat_until !== 'string' || v.nr_of_repetitions === undefined,
			'Give repeat_until or nr_of_repetitions, not both',
		),
	'recurrences.setSchedule': z
		.strictObject({
			recurrenceId: uid.describe(
				'Id of the recurring transaction, from recurrences.list',
			),
			type: z
				.enum(['daily', 'weekly', 'monthly', 'ndom', 'yearly'])
				.describe('How it repeats'),
			moment: z
				.string()
				.max(10)
				.optional()
				.describe(
					'Which day: for weekly 1 (Monday) to 7, for monthly the day 1 to 31, for ndom the week and the day such as 2,3 (second Wednesday), for yearly a date such as 2027-05-20. Empty for daily',
				),
			skip: z
				.number()
				.int()
				.min(0)
				.max(31)
				.optional()
				.describe(
					'Occasions to skip in between: 1 with monthly is every other month',
				),
			weekend: z
				.number()
				.int()
				.min(1)
				.max(4)
				.optional()
				.describe(
					'On a weekend: 1 does nothing, 2 skips it, 3 records it on the Friday before, 4 on the Monday after',
				),
		})
		.refine(
			(v) =>
				(({ type, moment = '' }: { type: string; moment?: string }) =>
					({
						daily: /^$/,
						weekly: /^[1-7]$/,
						monthly: /^([1-9]|[12]\d|3[01])$/,
						ndom: /^[1-5],[1-7]$/,
						yearly: /^\d{4}-\d{2}-\d{2}$/,
					})[type]?.test(moment) ?? false)(v),
			'moment does not fit the type',
		),
	'recurrences.updateTransaction': z
		.strictObject({
			recurrenceId: uid.describe(
				'Id of the recurring transaction, from recurrences.list',
			),
			transaction_id: uid
				.optional()
				.describe(
					'Which of its transactions, from recurrences.get. Needed if it has more than one',
				),
			description: z.string().max(255).optional().describe('What it is for'),
			amount: amount
				.optional()
				.describe(
					'Amount, always above 0, in the currency of your own account: the one it leaves for a withdrawal or transfer, the one it reaches for a deposit. For a deposit from a loan in another currency, the amount is in the currency of the loan',
				),
			foreign_amount: amount
				.optional()
				.describe(
					'The same amount in another currency. For a transfer or a loan between two currencies, what arrives in the other account. Needs foreign_currency_code',
				),
			foreign_currency_code: code
				.optional()
				.describe('Currency of foreign_amount, which it needs'),
			source_id: uid
				.optional()
				.describe('Account the money comes from, from accounts.list'),
			destination_id: uid
				.optional()
				.describe('Account the money goes to, from accounts.list'),
			budget_id: uid
				.nullable()
				.optional()
				.describe('Budget, from budgets.list. null takes it away'),
			category_id: uid
				.nullable()
				.optional()
				.describe('Category, from categories.list. null takes it away'),
			bill_id: uid
				.nullable()
				.optional()
				.describe('Bill it pays, from bills.list. null takes it away'),
			tags: z
				.array(z.string())
				.min(0)
				.max(50)
				.optional()
				.describe('All tags by name; the list replaces the old one'),
		})
		.refine(
			({ recurrenceId: _0, transaction_id: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(one) =>
				(one.foreign_amount === undefined) ===
				(one.foreign_currency_code === undefined),
			'Give foreign_amount and foreign_currency_code together',
		),
	'recurrences.delete': z.strictObject({
		recurrenceId: uid.describe(
			'Id of the recurring transaction, from recurrences.list',
		),
	}),
	'recurrences.trigger': z.strictObject({
		recurrenceId: uid.describe(
			'Id of the recurring transaction, from recurrences.list',
		),
		date: z.iso.date().describe('One of its dates, from recurrences.get'),
	}),
	'ruleGroups.listRules': z.strictObject({
		ruleGroupId: uid.describe('Id of the rule group, from ruleGroups.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'ruleGroups.test': z
		.strictObject({
			ruleGroupId: uid.describe('Id of the rule group, from ruleGroups.list'),
			start: z.iso.date().describe('First day of the transactions it looks at'),
			end: z.iso.date().describe('Last day of the transactions it looks at'),
			accounts: z
				.array(uid)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only transactions of these asset accounts, from accounts.list',
				),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'ruleGroups.trigger': z
		.strictObject({
			ruleGroupId: uid.describe('Id of the rule group, from ruleGroups.list'),
			start: z.iso.date().describe('First day of the transactions it looks at'),
			end: z.iso.date().describe('Last day of the transactions it looks at'),
			accounts: z
				.array(uid)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only transactions of these asset accounts, from accounts.list',
				),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'ruleGroups.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'ruleGroups.create': z.strictObject({
		title: z.string().max(100).describe('Name'),
		description: z.string().max(32768).optional().describe('What it is for'),
		order: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Place in the list, 1 is the first'),
		active: z.boolean().optional().describe('false stops all its rules'),
	}),
	'ruleGroups.get': z.strictObject({
		ruleGroupId: uid.describe('Id of the rule group, from ruleGroups.list'),
	}),
	'ruleGroups.update': z
		.strictObject({
			ruleGroupId: uid.describe('Id of the rule group, from ruleGroups.list'),
			title: z.string().max(100).optional().describe('Name'),
			description: z.string().max(32768).optional().describe('What it is for'),
			order: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Place in the list, 1 is the first'),
			active: z.boolean().optional().describe('false stops all its rules'),
		})
		.refine(
			({ ruleGroupId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'ruleGroups.delete': z.strictObject({
		ruleGroupId: uid.describe('Id of the rule group, from ruleGroups.list'),
	}),
	'rules.test': z
		.strictObject({
			ruleId: uid.describe('Id of the rule, from rules.list'),
			start: z.iso.date().describe('First day of the transactions it looks at'),
			end: z.iso.date().describe('Last day of the transactions it looks at'),
			accounts: z
				.array(uid)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only transactions of these asset accounts, from accounts.list',
				),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'rules.trigger': z
		.strictObject({
			ruleId: uid.describe('Id of the rule, from rules.list'),
			start: z.iso.date().describe('First day of the transactions it looks at'),
			end: z.iso.date().describe('Last day of the transactions it looks at'),
			accounts: z
				.array(uid)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'Only transactions of these asset accounts, from accounts.list',
				),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'rules.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'rules.create': z
		.strictObject({
			title: z.string().max(100).describe('Name'),
			description: z.string().max(32768).optional().describe('What it is for'),
			rule_group_id: uid.describe('Group it is in, from ruleGroups.list'),
			trigger: z
				.enum(['store-journal', 'update-journal', 'manual-activation'])
				.describe(
					'When it runs by itself: when a transaction is made, when one is changed, or only by hand',
				),
			order: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Place in the list, 1 is the first'),
			active: z.boolean().describe('false stops it'),
			strict: z
				.boolean()
				.optional()
				.describe(
					'false lets one matching trigger be enough. With true, the default, all must match',
				),
			stop_processing: z
				.boolean()
				.optional()
				.describe('true runs no rule of the group after it, once it matches'),
			triggers: z
				.array(
					z.strictObject({
						type: z
							.string()
							.regex(
								/^[a-z_]+$/,
								'Give an operator such as description_contains, without a sign',
							)
							.describe(
								'Operator, the same as in transactions.search, such as description_contains, source_account_is, category_is, amount_more, has_no_category or tag_is',
							),
						value: z
							.string()
							.max(1024)
							.optional()
							.describe(
								'What it is compared with. Operators such as has_no_category need none',
							),
						prohibited: z
							.boolean()
							.optional()
							.describe(
								'true turns it around: the transaction must not match it. A category, tag or account that it names has to exist, written exactly like that, because the server drops the condition otherwise',
							),
						active: z.boolean().optional().describe('false skips it'),
						stop_processing: z
							.boolean()
							.optional()
							.describe('true looks at no trigger after it once it matches'),
					}),
				)
				.min(1)
				.max(50)
				.describe('What a transaction must match'),
			actions: z
				.array(
					z.strictObject({
						type: z
							.enum([
								'set_category',
								'clear_category',
								'set_budget',
								'clear_budget',
								'add_tag',
								'remove_tag',
								'remove_all_tags',
								'set_description',
								'set_source_account',
								'set_destination_account',
								'set_notes',
								'clear_notes',
								'link_to_bill',
								'convert_withdrawal',
								'convert_deposit',
								'convert_transfer',
								'switch_accounts',
								'update_piggy',
								'delete_transaction',
								'set_source_to_cash',
								'set_destination_to_cash',
								'set_amount',
								'set_transaction_date',
							])
							.describe(
								'What it does. delete_transaction deletes what matches, without a way back',
							),
						value: z
							.string()
							.max(1024)
							.optional()
							.describe(
								'Name of the category, budget, tag, account, bill or piggy bank, or the new text. Actions such as clear_category need none',
							),
						active: z.boolean().optional().describe('false skips it'),
						stop_processing: z
							.boolean()
							.optional()
							.describe('true runs no action after it'),
					}),
				)
				.min(1)
				.max(50)
				.describe('What happens to a transaction that matches'),
		})
		.refine(
			(v) =>
				(v.triggers ?? []).every(
					(one) =>
						!/amount|balance/.test(one.type) ||
						/^has_/.test(one.type) ||
						/^-?\d+(\.\d+)?$/.test(one.value ?? ''),
				),
			'A trigger on an amount needs a number, or it matches everything',
		)
		.refine(
			(v) =>
				(v.triggers ?? []).every(
					(one) =>
						Boolean(one.value) ||
						/^(reconciled|exists|(has|any|no)_\w+|\w+_is_cash)$/.test(one.type),
				),
			'This trigger needs a value',
		)
		.refine(
			(v) => !v.triggers || v.triggers.some((one) => one.active !== false),
			'Give at least one trigger that is active',
		)
		.refine(
			(v) =>
				(v.actions ?? []).every(
					(one) =>
						!/^(set_(?!source_to|destination_to)|add_tag|remove_tag|link_to|convert_(deposit|withdrawal|transfer)|update_piggy)/.test(
							one.type,
						) || Boolean(one.value),
				),
			'This action needs a value',
		),
	'rules.get': z.strictObject({
		ruleId: uid.describe('Id of the rule, from rules.list'),
	}),
	'rules.update': z
		.strictObject({
			ruleId: uid.describe('Id of the rule, from rules.list'),
			title: z.string().max(100).optional().describe('Name'),
			description: z.string().max(32768).optional().describe('What it is for'),
			rule_group_id: uid
				.optional()
				.describe('Group it is in, from ruleGroups.list'),
			trigger: z
				.enum(['store-journal', 'update-journal', 'manual-activation'])
				.optional()
				.describe(
					'When it runs by itself: when a transaction is made, when one is changed, or only by hand',
				),
			order: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Place in the list, 1 is the first'),
			active: z.boolean().optional().describe('false stops it'),
			strict: z
				.boolean()
				.optional()
				.describe(
					'false lets one matching trigger be enough. With true, the default, all must match',
				),
			stop_processing: z
				.boolean()
				.optional()
				.describe('true runs no rule of the group after it, once it matches'),
		})
		.refine(
			({ ruleId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'rules.setTriggers': z
		.strictObject({
			ruleId: uid.describe('Id of the rule, from rules.list'),
			triggers: z
				.array(
					z.strictObject({
						type: z
							.string()
							.regex(
								/^[a-z_]+$/,
								'Give an operator such as description_contains, without a sign',
							)
							.describe(
								'Operator, the same as in transactions.search, such as description_contains, source_account_is, category_is, amount_more, has_no_category or tag_is',
							),
						value: z
							.string()
							.max(1024)
							.optional()
							.describe(
								'What it is compared with. Operators such as has_no_category need none',
							),
						prohibited: z
							.boolean()
							.optional()
							.describe(
								'true turns it around: the transaction must not match it. A category, tag or account that it names has to exist, written exactly like that, because the server drops the condition otherwise',
							),
						active: z.boolean().optional().describe('false skips it'),
						stop_processing: z
							.boolean()
							.optional()
							.describe('true looks at no trigger after it once it matches'),
					}),
				)
				.min(1)
				.max(50)
				.describe('What a transaction must match'),
			strict: z
				.boolean()
				.optional()
				.describe(
					'false lets one matching trigger be enough. If left out, it stays as it is',
				),
		})
		.refine(
			(v) =>
				(v.triggers ?? []).every(
					(one) =>
						!/amount|balance/.test(one.type) ||
						/^has_/.test(one.type) ||
						/^-?\d+(\.\d+)?$/.test(one.value ?? ''),
				),
			'A trigger on an amount needs a number, or it matches everything',
		)
		.refine(
			(v) =>
				(v.triggers ?? []).every(
					(one) =>
						Boolean(one.value) ||
						/^(reconciled|exists|(has|any|no)_\w+|\w+_is_cash)$/.test(one.type),
				),
			'This trigger needs a value',
		)
		.refine(
			(v) => !v.triggers || v.triggers.some((one) => one.active !== false),
			'Give at least one trigger that is active',
		),
	'rules.setActions': z
		.strictObject({
			ruleId: uid.describe('Id of the rule, from rules.list'),
			actions: z
				.array(
					z.strictObject({
						type: z
							.enum([
								'set_category',
								'clear_category',
								'set_budget',
								'clear_budget',
								'add_tag',
								'remove_tag',
								'remove_all_tags',
								'set_description',
								'set_source_account',
								'set_destination_account',
								'set_notes',
								'clear_notes',
								'link_to_bill',
								'convert_withdrawal',
								'convert_deposit',
								'convert_transfer',
								'switch_accounts',
								'update_piggy',
								'delete_transaction',
								'set_source_to_cash',
								'set_destination_to_cash',
								'set_amount',
								'set_transaction_date',
							])
							.describe(
								'What it does. delete_transaction deletes what matches, without a way back',
							),
						value: z
							.string()
							.max(1024)
							.optional()
							.describe(
								'Name of the category, budget, tag, account, bill or piggy bank, or the new text. Actions such as clear_category need none',
							),
						active: z.boolean().optional().describe('false skips it'),
						stop_processing: z
							.boolean()
							.optional()
							.describe('true runs no action after it'),
					}),
				)
				.min(1)
				.max(50)
				.describe('What happens to a transaction that matches'),
		})
		.refine(
			(v) =>
				(v.actions ?? []).every(
					(one) =>
						!/^(set_(?!source_to|destination_to)|add_tag|remove_tag|link_to|convert_(deposit|withdrawal|transfer)|update_piggy)/.test(
							one.type,
						) || Boolean(one.value),
				),
			'This action needs a value',
		),
	'rules.delete': z.strictObject({
		ruleId: uid.describe('Id of the rule, from rules.list'),
	}),
	'tags.listTransactions': z
		.strictObject({
			tagId: uid.describe('Id of the tag, from tags.list'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			type: z
				.enum([
					'withdrawal',
					'deposit',
					'transfer',
					'opening_balance',
					'reconciliation',
				])
				.optional()
				.describe('Only this kind'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'tags.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'tags.create': z.strictObject({
		tag: z.string().max(1024).describe('Name'),
		date: z.iso.date().optional().describe('Day it belongs to'),
		description: z.string().max(32768).optional().describe('What it is for'),
	}),
	'tags.get': z.strictObject({
		tagId: uid.describe('Id of the tag, from tags.list'),
	}),
	'tags.update': z
		.strictObject({
			tagId: uid.describe('Id of the tag, from tags.list'),
			tag: z.string().max(1024).optional().describe('Name'),
			date: z.iso.date().optional().describe('Day it belongs to'),
			description: z.string().max(32768).optional().describe('What it is for'),
		})
		.refine(
			({ tagId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'tags.delete': z.strictObject({
		tagId: uid.describe('Id of the tag, from tags.list'),
	}),
	'currencies.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'currencies.create': z.strictObject({
		name: z.string().max(255).describe('Name'),
		code: code.describe('Code'),
		symbol: z.string().max(32).describe('Symbol'),
		decimal_places: z
			.number()
			.int()
			.min(0)
			.max(12)
			.optional()
			.describe('Digits after the point'),
	}),
	'currencies.enable': z.strictObject({
		code: code.describe('Code of the currency, from currencies.list'),
	}),
	'currencies.disable': z.strictObject({
		code: code.describe('Code of the currency, from currencies.list'),
	}),
	'currencies.setPrimary': z.strictObject({
		code: code.describe('Code of the currency, from currencies.list'),
	}),
	'currencies.get': z.strictObject({
		code: code.describe('Code of the currency, from currencies.list'),
	}),
	'currencies.update': z
		.strictObject({
			code: code.describe('Code of the currency, from currencies.list'),
			name: z.string().max(255).optional().describe('New name'),
			newCode: code.optional().describe('New code'),
			symbol: z.string().max(32).optional().describe('New symbol'),
			decimal_places: z
				.number()
				.int()
				.min(0)
				.max(12)
				.optional()
				.describe('Digits after the point'),
		})
		.refine(
			({ code: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'currencies.delete': z.strictObject({
		code: code.describe('Code of the currency, from currencies.list'),
	}),
	'currencies.getPrimary': z.strictObject({}),
	'transactions.listLinks': z.strictObject({
		splitId: uid.describe(
			'transaction_journal_id of the split, from transactions.get. Not the id of the transaction',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'transactions.getBySplit': z.strictObject({
		splitId: uid.describe(
			'transaction_journal_id of the split, from transactions.get. Not the id of the transaction',
		),
	}),
	'transactions.deleteSplit': z.strictObject({
		splitId: uid.describe(
			'transaction_journal_id of the split, from transactions.get. Not the id of the transaction',
		),
	}),
	'transactions.listAttachments': z.strictObject({
		transactionId: uid.describe(
			'Id of the transaction, from transactions.list. Not a transaction_journal_id',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'transactions.listPiggyBankEvents': z.strictObject({
		transactionId: uid.describe(
			'Id of the transaction, from transactions.list. Not a transaction_journal_id',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'transactions.list': z
		.strictObject({
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe(
					'Records per page. If left out, the number in the preferences of the user, 50 at first',
				),
			start: z.iso.date().optional().describe('First day'),
			end: z.iso.date().optional().describe('Last day'),
			type: z
				.enum([
					'withdrawal',
					'deposit',
					'transfer',
					'opening_balance',
					'reconciliation',
				])
				.optional()
				.describe('Only this kind'),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'transactions.create': z
		.strictObject({
			transactions: z
				.array(
					z.strictObject({
						type: z
							.enum(['withdrawal', 'deposit', 'transfer'])
							.describe('Kind. All splits of a transaction have the same one'),
						date: when.describe(
							'Day, or day and time. The server turns a time into its own time zone, so late in the evening it can become the next day',
						),
						amount: amount.describe(
							'Amount, always above 0, in the currency of your own account: the one it leaves for a withdrawal or transfer, the one it reaches for a deposit. The kind says which way it goes. For a deposit from a loan in another currency, the amount is in the currency of the loan',
						),
						description: z.string().min(1).describe('What it was for'),
						source_id: uid
							.optional()
							.describe(
								'Account the money comes from, from accounts.list: your own for a withdrawal or transfer, a revenue account for a deposit',
							),
						source_name: z
							.string()
							.max(255)
							.optional()
							.describe(
								'Name of that account, in the place of source_id. For a deposit an unknown name makes a new revenue account',
							),
						destination_id: uid
							.optional()
							.describe(
								'Account the money goes to, from accounts.list: your own for a deposit or transfer, an expense account for a withdrawal',
							),
						destination_name: z
							.string()
							.max(255)
							.optional()
							.describe(
								'Name of that account, in the place of destination_id. For a withdrawal an unknown name makes a new expense account',
							),
						foreign_amount: amount
							.optional()
							.describe(
								'The same amount in the currency that was paid in, for a payment abroad. For a transfer or a loan between two currencies, what arrives in the other account. Needs foreign_currency_code',
							),
						foreign_currency_code: code
							.optional()
							.describe(
								'Currency of foreign_amount, which it needs. For a transfer or a loan, the currency of the account it arrives in',
							),
						category_id: uid
							.optional()
							.describe('Category, from categories.list'),
						category_name: z
							.string()
							.max(255)
							.optional()
							.describe(
								'Name of the category, in the place of category_id. An unknown name makes a new category',
							),
						budget_id: uid
							.optional()
							.describe('Budget, from budgets.list. Only for withdrawals'),
						bill_id: uid
							.optional()
							.describe('Bill it pays, from bills.list. Only for withdrawals'),
						tags: z
							.array(z.string())
							.min(0)
							.max(50)
							.optional()
							.describe('Tags by name. Unknown ones are made'),
						notes: z
							.string()
							.max(32768)
							.optional()
							.describe('Notes. Markdown works'),
						reconciled: z
							.boolean()
							.optional()
							.describe(
								'true marks it as checked against the bank. Its amount and accounts are then locked',
							),
						internal_reference: z
							.string()
							.max(255)
							.optional()
							.describe('Your own reference'),
						external_id: z
							.string()
							.max(255)
							.optional()
							.describe('Id it has in another system'),
						external_url: z
							.url({ protocol: /^https$/ })
							.optional()
							.describe('Page about it in another system'),
						book_date: z.iso
							.date()
							.optional()
							.describe('Day the bank booked it'),
						process_date: z.iso
							.date()
							.optional()
							.describe('Day the bank processed it'),
						interest_date: z.iso
							.date()
							.optional()
							.describe('Day from which it counts for interest'),
						due_date: z.iso.date().optional().describe('Day it is due'),
						payment_date: z.iso.date().optional().describe('Day it is paid'),
						invoice_date: z.iso
							.date()
							.optional()
							.describe('Date of the invoice'),
						piggy_bank_id: uid
							.optional()
							.describe(
								'Piggy bank that a transfer fills or empties, from piggyBanks.list',
							),
					}),
				)
				.min(1)
				.max(100)
				.describe('One entry for each split. Most transactions have one'),
			group_title: z
				.string()
				.max(1000)
				.optional()
				.describe('Title of the whole. Needed with more than one split'),
			error_if_duplicate_hash: z
				.boolean()
				.optional()
				.describe(
					'true refuses it if the very same transaction was recorded before, also one that is deleted by now',
				),
			apply_rules: z
				.boolean()
				.optional()
				.describe(
					'false keeps your rules from running on it. true is the default',
				),
			fire_webhooks: z
				.boolean()
				.optional()
				.describe('false sends no webhooks. true is the default'),
		})
		.refine(
			(v) => v.transactions.length < 2 || Boolean(v.group_title),
			'Several splits need a group_title',
		)
		.refine(
			(v) => new Set(v.transactions.map((one) => one.type)).size === 1,
			'All splits need the same type',
		)
		.refine(
			(v) =>
				v.transactions.every(
					(one) =>
						(one.source_id !== undefined || Boolean(one.source_name)) &&
						(one.destination_id !== undefined || Boolean(one.destination_name)),
				),
			'Give the account the money comes from and the one it goes to',
		)
		.refine(
			(v) =>
				v.transactions.every(
					(one) =>
						(one.source_id === undefined || one.source_name === undefined) &&
						(one.destination_id === undefined ||
							one.destination_name === undefined) &&
						(one.category_id === undefined || one.category_name === undefined),
				),
			'Give an id or a name, not both',
		)
		.refine(
			(v) =>
				v.transactions.every(
					(one) =>
						(one.foreign_amount === undefined) ===
						(one.foreign_currency_code === undefined),
				),
			'Give foreign_amount and foreign_currency_code together',
		),
	'transactions.get': z.strictObject({
		transactionId: uid.describe(
			'Id of the transaction, from transactions.list. Not a transaction_journal_id',
		),
	}),
	'transactions.update': z
		.strictObject({
			transactionId: uid.describe(
				'Id of the transaction, from transactions.list. Not a transaction_journal_id',
			),
			splits: z
				.array(
					z.strictObject({
						transaction_journal_id: uid.describe(
							'Split to change, from transactions.get',
						),
						date: when
							.optional()
							.describe(
								'Day, or day and time. The server turns a time into its own time zone, so late in the evening it can become the next day',
							),
						amount: amount
							.optional()
							.describe(
								'New amount, always above 0, in the currency_code of the split. Between two of your accounts in different currencies, foreign_amount has to come with it',
							),
						description: z
							.string()
							.min(1)
							.optional()
							.describe('What it was for'),
						source_id: uid
							.optional()
							.describe(
								'Account the money comes from, from accounts.list. For a withdrawal or transfer, every split needs the same one',
							),
						source_name: z
							.string()
							.max(255)
							.optional()
							.describe(
								'Name of that account, in the place of source_id. For a deposit an unknown name makes a new revenue account',
							),
						destination_id: uid
							.optional()
							.describe(
								'Account the money goes to, from accounts.list. For a deposit or transfer, every split needs the same one',
							),
						destination_name: z
							.string()
							.max(255)
							.optional()
							.describe(
								'Name of that account, in the place of destination_id. For a withdrawal an unknown name makes a new expense account',
							),
						foreign_amount: zeroOrMore
							.optional()
							.describe(
								'The same amount in the other currency, with foreign_currency_code. Between two of your accounts in different currencies, what arrives there, together with amount. 0 takes it away from any other split',
							),
						foreign_currency_code: code
							.optional()
							.describe(
								'Currency of foreign_amount, which it needs. For a transfer or a loan, the currency of the account it arrives in',
							),
						category_id: uid
							.nullable()
							.optional()
							.describe('Category, from categories.list. null takes it away'),
						category_name: z
							.string()
							.max(255)
							.optional()
							.describe(
								'Name of the category, in the place of category_id. An unknown name makes a new category',
							),
						budget_id: uid
							.nullable()
							.optional()
							.describe(
								'Budget, from budgets.list. Only for withdrawals. null takes it away',
							),
						bill_id: uid
							.nullable()
							.optional()
							.describe(
								'Bill it pays, from bills.list. Only for withdrawals. null takes it away',
							),
						tags: z
							.array(z.string())
							.min(0)
							.max(50)
							.optional()
							.describe(
								'All tags by name; the list replaces the old one. Unknown ones are made',
							),
						notes: z
							.string()
							.max(32768)
							.nullable()
							.optional()
							.describe('Notes. Markdown works. null takes it away'),
						reconciled: z
							.boolean()
							.optional()
							.describe(
								'true marks it as checked against the bank. false unlocks it, and is needed to change the amount or the accounts of a checked one',
							),
						internal_reference: z
							.string()
							.max(255)
							.nullable()
							.optional()
							.describe('Your own reference. null takes it away'),
						external_id: z
							.string()
							.max(255)
							.nullable()
							.optional()
							.describe('Id it has in another system. null takes it away'),
						external_url: z
							.url({ protocol: /^https$/ })
							.optional()
							.describe('Page about it in another system'),
						book_date: z.iso
							.date()
							.nullable()
							.optional()
							.describe('Day the bank booked it. null takes it away'),
						process_date: z.iso
							.date()
							.nullable()
							.optional()
							.describe('Day the bank processed it. null takes it away'),
						interest_date: z.iso
							.date()
							.nullable()
							.optional()
							.describe(
								'Day from which it counts for interest. null takes it away',
							),
						due_date: z.iso
							.date()
							.nullable()
							.optional()
							.describe('Day it is due. null takes it away'),
						payment_date: z.iso
							.date()
							.nullable()
							.optional()
							.describe('Day it is paid. null takes it away'),
						invoice_date: z.iso
							.date()
							.nullable()
							.optional()
							.describe('Date of the invoice. null takes it away'),
					}),
				)
				.min(1)
				.max(100)
				.optional()
				.describe('Splits to change, each with only what changes'),
			group_title: z
				.string()
				.max(1000)
				.optional()
				.describe('New title of the whole'),
			apply_rules: z
				.boolean()
				.optional()
				.describe(
					'false keeps your rules from running on it. true is the default',
				),
			fire_webhooks: z
				.boolean()
				.optional()
				.describe('false sends no webhooks. true is the default'),
		})
		.refine(
			({ transactionId: _0, apply_rules: _1, fire_webhooks: _2, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) =>
				(v.splits ?? []).every(
					(one) =>
						(one.source_id === undefined || one.source_name === undefined) &&
						(one.destination_id === undefined ||
							one.destination_name === undefined) &&
						(one.category_id === undefined || one.category_name === undefined),
				),
			'Give an id or a name, not both',
		)
		.refine(
			(v) =>
				(v.splits ?? []).every(
					(one) =>
						Object.values(one).filter((value) => value !== undefined).length >
						1,
				),
			'Give what changes in each split',
		)
		.refine(
			(v) =>
				new Set(
					(v.splits ?? []).map((one) => String(one.transaction_journal_id)),
				).size === (v.splits ?? []).length,
			'Name each split once',
		)
		.refine(
			(v) =>
				(v.splits ?? []).every(
					(one) =>
						(one.foreign_amount === undefined) ===
						(one.foreign_currency_code === undefined),
				),
			'Give foreign_amount and foreign_currency_code together',
		),
	'transactions.addSplit': z
		.strictObject({
			transactionId: uid.describe(
				'Id of the transaction, from transactions.list. Not a transaction_journal_id',
			),
			split: z
				.strictObject({
					date: when.describe(
						'Day, or day and time. The server turns a time into its own time zone, so late in the evening it can become the next day',
					),
					amount: amount.describe(
						'Amount, always above 0, in the currency of your own account: the one it leaves for a withdrawal or transfer, the one it reaches for a deposit. The kind says which way it goes. For a deposit from a loan in another currency, the amount is in the currency of the loan',
					),
					description: z.string().min(1).describe('What it was for'),
					source_id: uid
						.optional()
						.describe(
							'Account the money comes from, from accounts.list: your own for a withdrawal or transfer, a revenue account for a deposit',
						),
					source_name: z
						.string()
						.max(255)
						.optional()
						.describe(
							'Name of that account, in the place of source_id. For a deposit an unknown name makes a new revenue account',
						),
					destination_id: uid
						.optional()
						.describe(
							'Account the money goes to, from accounts.list: your own for a deposit or transfer, an expense account for a withdrawal',
						),
					destination_name: z
						.string()
						.max(255)
						.optional()
						.describe(
							'Name of that account, in the place of destination_id. For a withdrawal an unknown name makes a new expense account',
						),
					foreign_amount: amount
						.optional()
						.describe(
							'The same amount in the currency that was paid in, for a payment abroad. For a transfer or a loan between two currencies, what arrives in the other account. Needs foreign_currency_code',
						),
					foreign_currency_code: code
						.optional()
						.describe(
							'Currency of foreign_amount, which it needs. For a transfer or a loan, the currency of the account it arrives in',
						),
					category_id: uid
						.optional()
						.describe('Category, from categories.list'),
					category_name: z
						.string()
						.max(255)
						.optional()
						.describe(
							'Name of the category, in the place of category_id. An unknown name makes a new category',
						),
					budget_id: uid
						.optional()
						.describe('Budget, from budgets.list. Only for withdrawals'),
					bill_id: uid
						.optional()
						.describe('Bill it pays, from bills.list. Only for withdrawals'),
					tags: z
						.array(z.string())
						.min(0)
						.max(50)
						.optional()
						.describe('Tags by name. Unknown ones are made'),
					notes: z
						.string()
						.max(32768)
						.optional()
						.describe('Notes. Markdown works'),
					reconciled: z
						.boolean()
						.optional()
						.describe(
							'true marks it as checked against the bank. Its amount and accounts are then locked',
						),
					internal_reference: z
						.string()
						.max(255)
						.optional()
						.describe('Your own reference'),
					external_id: z
						.string()
						.max(255)
						.optional()
						.describe('Id it has in another system'),
					external_url: z
						.url({ protocol: /^https$/ })
						.optional()
						.describe('Page about it in another system'),
					book_date: z.iso.date().optional().describe('Day the bank booked it'),
					process_date: z.iso
						.date()
						.optional()
						.describe('Day the bank processed it'),
					interest_date: z.iso
						.date()
						.optional()
						.describe('Day from which it counts for interest'),
					due_date: z.iso.date().optional().describe('Day it is due'),
					payment_date: z.iso.date().optional().describe('Day it is paid'),
					invoice_date: z.iso.date().optional().describe('Date of the invoice'),
				})
				.describe('The new split. It gets the kind of the others'),
			group_title: z
				.string()
				.max(1000)
				.optional()
				.describe('Title of the whole. Needed if it has none yet'),
			apply_rules: z
				.boolean()
				.optional()
				.describe(
					'false keeps your rules from running on it. true is the default',
				),
			fire_webhooks: z
				.boolean()
				.optional()
				.describe('false sends no webhooks. true is the default'),
		})
		.refine(
			(v) =>
				[v.split].every(
					(one) =>
						(one.source_id !== undefined || Boolean(one.source_name)) &&
						(one.destination_id !== undefined || Boolean(one.destination_name)),
				),
			'Give the account the money comes from and the one it goes to',
		)
		.refine(
			(v) =>
				[v.split].every(
					(one) =>
						(one.source_id === undefined || one.source_name === undefined) &&
						(one.destination_id === undefined ||
							one.destination_name === undefined) &&
						(one.category_id === undefined || one.category_name === undefined),
				),
			'Give an id or a name, not both',
		)
		.refine(
			(v) =>
				[v.split].every(
					(one) =>
						(one.foreign_amount === undefined) ===
						(one.foreign_currency_code === undefined),
				),
			'Give foreign_amount and foreign_currency_code together',
		),
	'transactions.delete': z.strictObject({
		transactionId: uid.describe(
			'Id of the transaction, from transactions.list. Not a transaction_journal_id',
		),
	}),
	'accounts.search': z.strictObject({
		query: z.string().min(1).describe('Words to look for'),
		field: z.enum(['all', 'name', 'iban', 'number']).describe('Where to look'),
		type: z
			.enum(['asset', 'expense', 'revenue', 'liabilities', 'cash'])
			.optional()
			.describe('Only this kind, all kinds if left out'),
	}),
	'transactions.search': z.strictObject({
		query: search.describe(
			'Words and operators, all of which must match. A word is looked for in the description. Operators: category_is, budget_is, bill_is, tag_is, account_is, source_account_is, destination_account_contains, description_contains, amount_more, amount_less, amount_is, date_after, date_before, date_on, transaction_type, currency_is, notes_contains, external_id_is, has_no_category:true, reconciled:true and more. Put a value with spaces in quotes. - in front turns one around',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'transactions.count': z
		.strictObject({
			external_identifier: z.string().min(1).optional().describe('External id'),
			internal_reference: z
				.string()
				.min(1)
				.optional()
				.describe('Internal reference'),
			notes: z.string().min(1).optional().describe('Notes, the whole text'),
			description: z
				.string()
				.min(1)
				.optional()
				.describe('Description, the whole text'),
			include_deleted: z
				.boolean()
				.optional()
				.describe('true also counts deleted transactions'),
		})
		.refine(
			(v) =>
				Boolean(
					v.external_identifier ??
						v.internal_reference ??
						v.notes ??
						v.description,
				),
			'Give something to count',
		),
	'summary.get': z
		.strictObject({
			start: z.iso.date().describe('First day'),
			end: z.iso.date().describe('Last day'),
			currency_code: code.optional().describe('Only this currency'),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'server.getInfo': z.strictObject({}),
	'server.getUser': z.strictObject({}),
	'webhooks.listMessages': z.strictObject({
		webhookId: uid.describe('Id of the webhook, from webhooks.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'webhooks.listAttempts': z.strictObject({
		webhookId: uid.describe('Id of the webhook, from webhooks.list'),
		messageId: uid.describe('Id of the message, from webhooks.listMessages'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'webhooks.submit': z.strictObject({
		webhookId: uid.describe('Id of the webhook, from webhooks.list'),
	}),
	'webhooks.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'Records per page. If left out, the number in the preferences of the user, 50 at first',
			),
	}),
	'webhooks.create': z
		.strictObject({
			title: z.string().min(1).describe('Name'),
			url: z.url({ protocol: /^https$/ }).describe('Address it sends to'),
			triggers: z
				.array(
					z.enum([
						'ANY',
						'STORE_TRANSACTION',
						'UPDATE_TRANSACTION',
						'DESTROY_TRANSACTION',
						'STORE_BUDGET',
						'UPDATE_BUDGET',
						'DESTROY_BUDGET',
						'STORE_UPDATE_BUDGET_LIMIT',
					]),
				)
				.min(1)
				.max(7)
				.describe('What it tells about. ANY is everything, and stands alone'),
			response: z
				.enum(['TRANSACTIONS', 'ACCOUNTS', 'BUDGET', 'RELEVANT', 'NONE'])
				.describe(
					'What it sends along: the transactions, the accounts of the transaction, the budget, whatever fits the event, or nothing',
				),
			active: z.boolean().describe('false stops it'),
		})
		.refine(
			(v) => !v.triggers?.includes('ANY') || v.triggers.length === 1,
			'ANY stands alone',
		),
	'webhooks.get': z.strictObject({
		webhookId: uid.describe('Id of the webhook, from webhooks.list'),
	}),
	'webhooks.update': z
		.strictObject({
			webhookId: uid.describe('Id of the webhook, from webhooks.list'),
			title: z.string().min(1).optional().describe('Name'),
			url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('Address it sends to'),
			triggers: z
				.array(
					z.enum([
						'ANY',
						'STORE_TRANSACTION',
						'UPDATE_TRANSACTION',
						'DESTROY_TRANSACTION',
						'STORE_BUDGET',
						'UPDATE_BUDGET',
						'DESTROY_BUDGET',
						'STORE_UPDATE_BUDGET_LIMIT',
					]),
				)
				.min(1)
				.max(7)
				.optional()
				.describe('What it tells about. ANY is everything, and stands alone'),
			response: z
				.enum(['TRANSACTIONS', 'ACCOUNTS', 'BUDGET', 'RELEVANT', 'NONE'])
				.optional()
				.describe(
					'What it sends along: the transactions, the accounts of the transaction, the budget, whatever fits the event, or nothing',
				),
			active: z.boolean().optional().describe('false stops it'),
		})
		.refine(
			({ webhookId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) => !v.triggers?.includes('ANY') || v.triggers.length === 1,
			'ANY stands alone',
		),
	'webhooks.delete': z.strictObject({
		webhookId: uid.describe('Id of the webhook, from webhooks.list'),
	}),
	'insights.expenses': z
		.strictObject({
			by: z
				.enum([
					'asset',
					'expense',
					'bill',
					'no-bill',
					'budget',
					'no-budget',
					'category',
					'no-category',
					'tag',
					'no-tag',
					'total',
				])
				.describe(
					'How to split the total. no-budget, no-category, no-bill and no-tag give what has none',
				),
			start: z.iso.date().describe('First day'),
			end: z.iso.date().describe('Last day'),
			accounts: z
				.array(uid)
				.min(1)
				.max(50)
				.optional()
				.describe('Only these asset accounts, from accounts.list'),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'insights.income': z
		.strictObject({
			by: z
				.enum([
					'revenue',
					'asset',
					'category',
					'no-category',
					'tag',
					'no-tag',
					'total',
				])
				.describe(
					'How to split the total. no-category and no-tag give what has none',
				),
			start: z.iso.date().describe('First day'),
			end: z.iso.date().describe('Last day'),
			accounts: z
				.array(uid)
				.min(1)
				.max(50)
				.optional()
				.describe('Only these asset accounts, from accounts.list'),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'insights.transfers': z
		.strictObject({
			by: z
				.enum(['asset', 'category', 'no-category', 'tag', 'no-tag', 'total'])
				.describe(
					'How to split the total. no-category and no-tag give what has none',
				),
			start: z.iso.date().describe('First day'),
			end: z.iso.date().describe('Last day'),
			accounts: z
				.array(uid)
				.min(1)
				.max(50)
				.optional()
				.describe('Only these asset accounts, from accounts.list'),
		})
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		),
	'exports.get': z
		.strictObject({
			kind: z
				.enum([
					'transactions',
					'accounts',
					'bills',
					'budgets',
					'categories',
					'recurring',
					'rules',
					'tags',
				])
				.describe('What to export'),
			start: z.iso
				.date()
				.optional()
				.describe(
					'First day of the transactions. Needed for the kind transactions',
				),
			end: z.iso
				.date()
				.optional()
				.describe(
					'Last day of the transactions. Needed for the kind transactions',
				),
		})
		.refine(
			(v) => (v.start === undefined) === (v.end === undefined),
			'Give start and end together',
		)
		.refine(
			(v) => v.start === undefined || v.end === undefined || v.end >= v.start,
			'end is before start',
		)
		.refine(
			(v) => v.kind !== 'transactions' || v.start !== undefined,
			'The kind transactions needs start and end',
		),
};

export const fireflyiiiEndpointOutputSchemas = {
	'charts.accounts': z.looseObject({
		data: z.array(
			z.looseObject({
				label: text.nullish(),
				currency_code: text.nullish(),
				date: text.nullish(),
				start_date: text.nullish(),
				end_date: text.nullish(),
				type: text.nullish(),
				period: text.nullish(),
				entries: map.nullish(),
			}),
		),
	}),
	'charts.budgets': z.looseObject({
		data: z.array(
			z.looseObject({
				label: text.nullish(),
				currency_code: text.nullish(),
				date: text.nullish(),
				start_date: text.nullish(),
				end_date: text.nullish(),
				type: text.nullish(),
				entries: map.nullish(),
			}),
		),
	}),
	'charts.categories': z.looseObject({
		data: z.array(
			z.looseObject({
				label: text.nullish(),
				currency_code: text.nullish(),
				start_date: text.nullish(),
				end_date: text.nullish(),
				type: text.nullish(),
				entries: map.nullish(),
			}),
		),
	}),
	'accounts.listTransactions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(text).nullish(),
							has_attachments: flag.nullish(),
							foreign_currency_code: text.nullish(),
							foreign_amount: text.nullish(),
							category_id: text.nullish(),
							category_name: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							bill_id: text.nullish(),
							bill_name: text.nullish(),
							subscription_id: text.nullish(),
							subscription_name: text.nullish(),
							internal_reference: text.nullish(),
							external_url: text.nullish(),
						}),
					)
					.nullish(),
				group_title: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'accounts.listAttachments': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				attachable_id: text.nullish(),
				attachable_type: text.nullish(),
				hash: text.nullish(),
				filename: text.nullish(),
				mime: text.nullish(),
				size: count.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'accounts.listPiggyBanks': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				name: text.nullish(),
				percentage: count.nullish(),
				start_date: text.nullish(),
				order: count.nullish(),
				active: flag.nullish(),
				notes: text.nullish(),
				object_group_id: text.nullish(),
				object_group_order: count.nullish(),
				object_group_title: text.nullish(),
				accounts: z
					.array(
						z.looseObject({
							account_id: text.nullish(),
							name: text.nullish(),
							current_amount: text.nullish(),
						}),
					)
					.nullish(),
				currency_code: text.nullish(),
				target_amount: text.nullish(),
				current_amount: text.nullish(),
				left_to_save: text.nullish(),
				save_per_month: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'accounts.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				active: flag.nullish(),
				order: count.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				currency_code: text.nullish(),
				current_balance: text.nullish(),
				virtual_balance: text.nullish(),
				current_balance_date: text.nullish(),
				is_payment_processor: flag.nullish(),
				include_net_worth: flag.nullish(),
				last_activity: text.nullish(),
				opening_balance: text.nullish(),
				opening_balance_date: text.nullish(),
				account_role: text.nullish(),
				bic: text.nullish(),
				debt_amount: text.nullish(),
				notes: text.nullish(),
				liability_type: text.nullish(),
				liability_direction: text.nullish(),
				interest: text.nullish(),
				interest_period: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'accounts.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		active: flag.nullish(),
		order: count.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		account_role: text.nullish(),
		currency_code: text.nullish(),
		current_balance: text.nullish(),
		opening_balance: text.nullish(),
		virtual_balance: text.nullish(),
		current_balance_date: text.nullish(),
		notes: text.nullish(),
		is_payment_processor: flag.nullish(),
		iban: text.nullish(),
		bic: text.nullish(),
		opening_balance_date: text.nullish(),
		include_net_worth: flag.nullish(),
		last_activity: text.nullish(),
		monthly_payment_date: text.nullish(),
		credit_card_type: text.nullish(),
		debt_amount: text.nullish(),
		liability_type: text.nullish(),
		liability_direction: text.nullish(),
		interest: text.nullish(),
		interest_period: text.nullish(),
		primary_currency_code: text.nullish(),
	}),
	'accounts.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		active: flag.nullish(),
		order: count.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		account_role: text.nullish(),
		currency_code: text.nullish(),
		current_balance: text.nullish(),
		opening_balance: text.nullish(),
		virtual_balance: text.nullish(),
		current_balance_date: text.nullish(),
		notes: text.nullish(),
		is_payment_processor: flag.nullish(),
		iban: text.nullish(),
		bic: text.nullish(),
		opening_balance_date: text.nullish(),
		include_net_worth: flag.nullish(),
		last_activity: text.nullish(),
		primary_currency_code: text.nullish(),
	}),
	'accounts.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		active: flag.nullish(),
		order: count.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		account_role: text.nullish(),
		currency_code: text.nullish(),
		current_balance: text.nullish(),
		opening_balance: text.nullish(),
		virtual_balance: text.nullish(),
		current_balance_date: text.nullish(),
		notes: text.nullish(),
		is_payment_processor: flag.nullish(),
		iban: text.nullish(),
		bic: text.nullish(),
		opening_balance_date: text.nullish(),
		include_net_worth: flag.nullish(),
		last_activity: text.nullish(),
		debt_amount: text.nullish(),
		liability_type: text.nullish(),
		liability_direction: text.nullish(),
		interest: text.nullish(),
		interest_period: text.nullish(),
		monthly_payment_date: text.nullish(),
		credit_card_type: text.nullish(),
	}),
	'accounts.delete': z.null(),
	'attachments.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				attachable_id: text.nullish(),
				attachable_type: text.nullish(),
				hash: text.nullish(),
				filename: text.nullish(),
				mime: text.nullish(),
				size: count.nullish(),
				title: text.nullish(),
				notes: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'attachments.upload': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		attachable_id: text.nullish(),
		attachable_type: text.nullish(),
		hash: text.nullish(),
		filename: text.nullish(),
		title: text.nullish(),
		notes: text.nullish(),
		mime: text.nullish(),
		size: count.nullish(),
	}),
	'attachments.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		attachable_id: text.nullish(),
		attachable_type: text.nullish(),
		hash: text.nullish(),
		filename: text.nullish(),
		title: text.nullish(),
		notes: text.nullish(),
		mime: text.nullish(),
		size: count.nullish(),
	}),
	'attachments.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		attachable_id: text.nullish(),
		attachable_type: text.nullish(),
		hash: text.nullish(),
		filename: text.nullish(),
		title: text.nullish(),
		notes: text.nullish(),
		mime: text.nullish(),
		size: count.nullish(),
	}),
	'attachments.delete': z.null(),
	'attachments.download': FileOutputSchema,
	'availableBudgets.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				currency_code: text.nullish(),
				amount: text.nullish(),
				start: text.nullish(),
				end: text.nullish(),
				spent_in_budgets: z
					.array(
						z.looseObject({
							sum: text.nullish(),
							currency_code: text.nullish(),
						}),
					)
					.nullish(),
				spent_outside_budgets: z
					.array(
						z.looseObject({
							sum: text.nullish(),
							currency_code: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'bills.listRules': z.looseObject({
		data: z.array(open),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'bills.listTransactions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				group_title: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							category_id: text.nullish(),
							category_name: text.nullish(),
							bill_id: text.nullish(),
							bill_name: text.nullish(),
							subscription_id: text.nullish(),
							subscription_name: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(text).nullish(),
							internal_reference: text.nullish(),
							external_url: text.nullish(),
							has_attachments: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'bills.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				name: text.nullish(),
				currency_code: text.nullish(),
				amount_min: text.nullish(),
				amount_max: text.nullish(),
				amount_avg: text.nullish(),
				date: text.nullish(),
				end_date: text.nullish(),
				repeat_freq: text.nullish(),
				skip: count.nullish(),
				active: flag.nullish(),
				order: count.nullish(),
				notes: text.nullish(),
				object_group_id: text.nullish(),
				object_group_order: count.nullish(),
				object_group_title: text.nullish(),
				paid_dates: z
					.array(
						z.looseObject({
							transaction_group_id: text.nullish(),
							transaction_journal_id: text.nullish(),
							date: text.nullish(),
							subscription_id: text.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
						}),
					)
					.nullish(),
				pay_dates: z.array(text).nullish(),
				next_expected_match_diff: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'bills.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		currency_code: text.nullish(),
		amount_min: text.nullish(),
		amount_max: text.nullish(),
		amount_avg: text.nullish(),
		date: text.nullish(),
		repeat_freq: text.nullish(),
		skip: count.nullish(),
		active: flag.nullish(),
		order: count.nullish(),
		notes: text.nullish(),
		object_group_id: text.nullish(),
		object_group_order: count.nullish(),
		object_group_title: text.nullish(),
		paid_dates: z.array(open).nullish(),
		pay_dates: z.array(open).nullish(),
		next_expected_match_diff: text.nullish(),
	}),
	'bills.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		currency_code: text.nullish(),
		amount_min: text.nullish(),
		amount_max: text.nullish(),
		amount_avg: text.nullish(),
		date: text.nullish(),
		end_date: text.nullish(),
		repeat_freq: text.nullish(),
		skip: count.nullish(),
		active: flag.nullish(),
		order: count.nullish(),
		notes: text.nullish(),
		object_group_id: text.nullish(),
		object_group_order: count.nullish(),
		object_group_title: text.nullish(),
		paid_dates: z
			.array(
				z.looseObject({
					transaction_group_id: text.nullish(),
					transaction_journal_id: text.nullish(),
					date: text.nullish(),
					subscription_id: text.nullish(),
					currency_code: text.nullish(),
					amount: text.nullish(),
				}),
			)
			.nullish(),
		pay_dates: z.array(text).nullish(),
		next_expected_match_diff: text.nullish(),
	}),
	'bills.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		currency_code: text.nullish(),
		amount_min: text.nullish(),
		amount_max: text.nullish(),
		amount_avg: text.nullish(),
		date: text.nullish(),
		end_date: text.nullish(),
		repeat_freq: text.nullish(),
		skip: count.nullish(),
		active: flag.nullish(),
		order: count.nullish(),
		notes: text.nullish(),
		object_group_id: text.nullish(),
		object_group_order: count.nullish(),
		object_group_title: text.nullish(),
		paid_dates: z.array(open).nullish(),
		pay_dates: z.array(open).nullish(),
		next_expected_match_diff: text.nullish(),
		extension_date: text.nullish(),
	}),
	'bills.delete': z.null(),
	'budgetLimits.listTransactions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				group_title: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							category_id: text.nullish(),
							category_name: text.nullish(),
							bill_id: text.nullish(),
							bill_name: text.nullish(),
							subscription_id: text.nullish(),
							subscription_name: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(text).nullish(),
							internal_reference: text.nullish(),
							external_url: text.nullish(),
							has_attachments: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'budgetLimits.listForBudget': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				start: text.nullish(),
				end: text.nullish(),
				budget_id: text.nullish(),
				currency_code: text.nullish(),
				amount: text.nullish(),
				spent: z
					.array(
						z.looseObject({
							sum: text.nullish(),
							currency_code: text.nullish(),
						}),
					)
					.nullish(),
				notes: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'budgetLimits.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		budget_id: text.nullish(),
		currency_code: text.nullish(),
		amount: text.nullish(),
		spent: z.array(open).nullish(),
		notes: text.nullish(),
	}),
	'budgetLimits.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		budget_id: text.nullish(),
		currency_code: text.nullish(),
		amount: text.nullish(),
		spent: z
			.array(
				z.looseObject({ sum: text.nullish(), currency_code: text.nullish() }),
			)
			.nullish(),
		notes: text.nullish(),
	}),
	'budgetLimits.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		budget_id: text.nullish(),
		currency_code: text.nullish(),
		amount: text.nullish(),
		spent: z.array(open).nullish(),
		notes: text.nullish(),
	}),
	'budgetLimits.delete': z.null(),
	'budgetLimits.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				start: text.nullish(),
				end: text.nullish(),
				budget_id: text.nullish(),
				currency_code: text.nullish(),
				amount: text.nullish(),
				spent: z
					.array(
						z.looseObject({
							sum: text.nullish(),
							currency_code: text.nullish(),
						}),
					)
					.nullish(),
				notes: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'budgets.listTransactions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				group_title: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							category_id: text.nullish(),
							category_name: text.nullish(),
							bill_id: text.nullish(),
							bill_name: text.nullish(),
							subscription_id: text.nullish(),
							subscription_name: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(text).nullish(),
							internal_reference: text.nullish(),
							external_url: text.nullish(),
							has_attachments: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'budgets.listTransactionsWithout': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							foreign_currency_code: text.nullish(),
							amount: text.nullish(),
							foreign_amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(open).nullish(),
							has_attachments: flag.nullish(),
							category_id: text.nullish(),
							category_name: text.nullish(),
						}),
					)
					.nullish(),
				group_title: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'budgets.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				active: flag.nullish(),
				name: text.nullish(),
				order: count.nullish(),
				spent: z
					.array(
						z.looseObject({
							sum: text.nullish(),
							currency_code: text.nullish(),
						}),
					)
					.nullish(),
				primary_currency_code: text.nullish(),
				pc_spent: z
					.array(
						z.looseObject({
							sum: text.nullish(),
							currency_code: text.nullish(),
						}),
					)
					.nullish(),
				notes: text.nullish(),
				auto_budget_type: text.nullish(),
				auto_budget_period: text.nullish(),
				currency_code: text.nullish(),
				auto_budget_amount: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'budgets.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		active: flag.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		notes: text.nullish(),
		auto_budget_type: text.nullish(),
		auto_budget_period: text.nullish(),
		currency_code: text.nullish(),
		auto_budget_amount: text.nullish(),
	}),
	'budgets.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		active: flag.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		notes: text.nullish(),
		primary_currency_code: text.nullish(),
		spent: z
			.array(
				z.looseObject({ sum: text.nullish(), currency_code: text.nullish() }),
			)
			.nullish(),
		pc_spent: z
			.array(
				z.looseObject({ sum: text.nullish(), currency_code: text.nullish() }),
			)
			.nullish(),
	}),
	'budgets.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		active: flag.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		notes: text.nullish(),
		auto_budget_type: text.nullish(),
		auto_budget_period: text.nullish(),
		currency_code: text.nullish(),
		auto_budget_amount: text.nullish(),
		primary_currency_code: text.nullish(),
	}),
	'budgets.delete': z.null(),
	'categories.listTransactions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				group_title: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							category_id: text.nullish(),
							category_name: text.nullish(),
							bill_id: text.nullish(),
							bill_name: text.nullish(),
							subscription_id: text.nullish(),
							subscription_name: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(text).nullish(),
							internal_reference: text.nullish(),
							external_url: text.nullish(),
							has_attachments: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'categories.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				name: text.nullish(),
				primary_currency_code: text.nullish(),
				last_activity: text.nullish(),
				color: text.nullish(),
				notes: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'categories.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		notes: text.nullish(),
		primary_currency_code: text.nullish(),
	}),
	'categories.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		notes: text.nullish(),
		last_activity: text.nullish(),
		primary_currency_code: text.nullish(),
		spent: z
			.array(
				z.looseObject({ sum: text.nullish(), currency_code: text.nullish() }),
			)
			.nullish(),
		pc_spent: z
			.array(
				z.looseObject({ sum: text.nullish(), currency_code: text.nullish() }),
			)
			.nullish(),
		earned: z.array(open).nullish(),
		pc_earned: z.array(open).nullish(),
		transferred: z.array(open).nullish(),
		pc_transferred: z.array(open).nullish(),
	}),
	'categories.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		notes: text.nullish(),
		primary_currency_code: text.nullish(),
	}),
	'categories.delete': z.null(),
	'exchangeRates.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				from_currency_code: text.nullish(),
				to_currency_code: text.nullish(),
				rate: text.nullish(),
				date: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'exchangeRates.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		from_currency_code: text.nullish(),
		to_currency_code: text.nullish(),
		rate: text.nullish(),
		date: text.nullish(),
	}),
	'exchangeRates.delete': z.null(),
	'exchangeRates.listForPair': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				from_currency_code: text.nullish(),
				to_currency_code: text.nullish(),
				rate: text.nullish(),
				date: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'exchangeRates.deleteForPair': z.null(),
	'exchangeRates.setForDate': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				from_currency_code: text.nullish(),
				to_currency_code: text.nullish(),
				rate: text.nullish(),
				date: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'exchangeRates.setForPair': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				from_currency_code: text.nullish(),
				to_currency_code: text.nullish(),
				rate: text.nullish(),
				date: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'linkTypes.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				name: text.nullish(),
				inward: text.nullish(),
				outward: text.nullish(),
				editable: flag.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'linkTypes.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		inward: text.nullish(),
		outward: text.nullish(),
		editable: flag.nullish(),
	}),
	'linkTypes.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		inward: text.nullish(),
		outward: text.nullish(),
		editable: flag.nullish(),
	}),
	'linkTypes.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		inward: text.nullish(),
		outward: text.nullish(),
		editable: flag.nullish(),
	}),
	'linkTypes.delete': z.null(),
	'transactionLinks.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				inward_id: text.nullish(),
				outward_id: text.nullish(),
				link_type_id: text.nullish(),
				notes: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'transactionLinks.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		inward_id: text.nullish(),
		outward_id: text.nullish(),
		link_type_id: text.nullish(),
		notes: text.nullish(),
	}),
	'transactionLinks.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		inward_id: text.nullish(),
		outward_id: text.nullish(),
		link_type_id: text.nullish(),
		notes: text.nullish(),
	}),
	'transactionLinks.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		inward_id: text.nullish(),
		outward_id: text.nullish(),
		link_type_id: text.nullish(),
		notes: text.nullish(),
	}),
	'transactionLinks.delete': z.null(),
	'groups.listPiggyBanks': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				name: text.nullish(),
				percentage: count.nullish(),
				start_date: text.nullish(),
				order: count.nullish(),
				active: flag.nullish(),
				notes: text.nullish(),
				object_group_id: text.nullish(),
				object_group_order: count.nullish(),
				object_group_title: text.nullish(),
				accounts: z
					.array(
						z.looseObject({
							account_id: text.nullish(),
							name: text.nullish(),
							current_amount: text.nullish(),
						}),
					)
					.nullish(),
				currency_code: text.nullish(),
				target_amount: text.nullish(),
				current_amount: text.nullish(),
				left_to_save: text.nullish(),
				save_per_month: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'groups.listBills': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				name: text.nullish(),
				currency_code: text.nullish(),
				amount_min: text.nullish(),
				amount_max: text.nullish(),
				amount_avg: text.nullish(),
				date: text.nullish(),
				end_date: text.nullish(),
				repeat_freq: text.nullish(),
				skip: count.nullish(),
				active: flag.nullish(),
				order: count.nullish(),
				notes: text.nullish(),
				object_group_id: text.nullish(),
				object_group_order: count.nullish(),
				object_group_title: text.nullish(),
				paid_dates: z.array(open).nullish(),
				pay_dates: z.array(open).nullish(),
				next_expected_match_diff: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'groups.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				title: text.nullish(),
				order: count.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'groups.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		title: text.nullish(),
		order: count.nullish(),
	}),
	'groups.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		title: text.nullish(),
		order: count.nullish(),
	}),
	'groups.delete': z.null(),
	'piggyBanks.listEvents': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				amount: text.nullish(),
				has_currency_setting: flag.nullish(),
				currency_code: text.nullish(),
				transaction_journal_id: text.nullish(),
				transaction_group_id: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'piggyBanks.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				name: text.nullish(),
				percentage: count.nullish(),
				start_date: text.nullish(),
				order: count.nullish(),
				active: flag.nullish(),
				notes: text.nullish(),
				object_group_id: text.nullish(),
				object_group_order: count.nullish(),
				object_group_title: text.nullish(),
				accounts: z
					.array(
						z.looseObject({
							account_id: text.nullish(),
							name: text.nullish(),
							current_amount: text.nullish(),
						}),
					)
					.nullish(),
				currency_code: text.nullish(),
				target_amount: text.nullish(),
				current_amount: text.nullish(),
				left_to_save: text.nullish(),
				save_per_month: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'piggyBanks.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		percentage: count.nullish(),
		start_date: text.nullish(),
		target_date: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		notes: text.nullish(),
		object_group_id: text.nullish(),
		object_group_order: count.nullish(),
		object_group_title: text.nullish(),
		accounts: z
			.array(
				z.looseObject({
					account_id: text.nullish(),
					name: text.nullish(),
					current_amount: text.nullish(),
				}),
			)
			.nullish(),
		currency_code: text.nullish(),
		target_amount: text.nullish(),
		current_amount: text.nullish(),
		left_to_save: text.nullish(),
		save_per_month: text.nullish(),
	}),
	'piggyBanks.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		percentage: count.nullish(),
		start_date: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		notes: text.nullish(),
		object_group_id: text.nullish(),
		object_group_order: count.nullish(),
		object_group_title: text.nullish(),
		accounts: z
			.array(
				z.looseObject({
					account_id: text.nullish(),
					name: text.nullish(),
					current_amount: text.nullish(),
				}),
			)
			.nullish(),
		currency_code: text.nullish(),
		target_amount: text.nullish(),
		current_amount: text.nullish(),
		left_to_save: text.nullish(),
		save_per_month: text.nullish(),
	}),
	'piggyBanks.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		percentage: count.nullish(),
		start_date: text.nullish(),
		target_date: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		notes: text.nullish(),
		object_group_id: text.nullish(),
		object_group_order: count.nullish(),
		object_group_title: text.nullish(),
		accounts: z
			.array(
				z.looseObject({
					account_id: text.nullish(),
					name: text.nullish(),
					current_amount: text.nullish(),
				}),
			)
			.nullish(),
		currency_code: text.nullish(),
		target_amount: text.nullish(),
		current_amount: text.nullish(),
		left_to_save: text.nullish(),
		save_per_month: text.nullish(),
	}),
	'piggyBanks.setSaved': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		percentage: count.nullish(),
		start_date: text.nullish(),
		target_date: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		notes: text.nullish(),
		object_group_id: text.nullish(),
		object_group_order: count.nullish(),
		object_group_title: text.nullish(),
		accounts: z
			.array(
				z.looseObject({
					account_id: text.nullish(),
					name: text.nullish(),
					current_amount: text.nullish(),
				}),
			)
			.nullish(),
		currency_code: text.nullish(),
		target_amount: text.nullish(),
		current_amount: text.nullish(),
		left_to_save: text.nullish(),
		save_per_month: text.nullish(),
	}),
	'piggyBanks.removeAccount': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		name: text.nullish(),
		percentage: count.nullish(),
		start_date: text.nullish(),
		target_date: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		notes: text.nullish(),
		object_group_id: text.nullish(),
		object_group_order: count.nullish(),
		object_group_title: text.nullish(),
		accounts: z
			.array(
				z.looseObject({
					account_id: text.nullish(),
					name: text.nullish(),
					current_amount: text.nullish(),
				}),
			)
			.nullish(),
		currency_code: text.nullish(),
		target_amount: text.nullish(),
		current_amount: text.nullish(),
		left_to_save: text.nullish(),
		save_per_month: text.nullish(),
	}),
	'piggyBanks.delete': z.null(),
	'recurrences.listTransactions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(text).nullish(),
							has_attachments: flag.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							notes: text.nullish(),
							recurrence_id: text.nullish(),
							recurrence_total: count.nullish(),
							recurrence_count: count.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'recurrences.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				type: text.nullish(),
				title: text.nullish(),
				first_date: text.nullish(),
				apply_rules: flag.nullish(),
				active: flag.nullish(),
				repetitions: z
					.array(
						z.looseObject({
							id: text.nullish(),
							created_at: text.nullish(),
							updated_at: text.nullish(),
							type: text.nullish(),
							moment: text.nullish(),
							skip: count.nullish(),
							weekend: count.nullish(),
							description: text.nullish(),
							occurrences: z.array(text).nullish(),
						}),
					)
					.nullish(),
				transactions: z
					.array(
						z.looseObject({
							id: text.nullish(),
							source_id: text.nullish(),
							destination_id: text.nullish(),
							amount: text.nullish(),
							description: text.nullish(),
							tags: z.array(text).nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							currency_code: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
						}),
					)
					.nullish(),
				repeat_until: text.nullish(),
				description: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'recurrences.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		type: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		first_date: text.nullish(),
		apply_rules: flag.nullish(),
		active: flag.nullish(),
		nr_of_repetitions: count.nullish(),
		notes: text.nullish(),
		repetitions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					moment: text.nullish(),
					skip: count.nullish(),
					weekend: count.nullish(),
					description: text.nullish(),
					occurrences: z.array(text).nullish(),
				}),
			)
			.nullish(),
		transactions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					source_id: text.nullish(),
					destination_id: text.nullish(),
					amount: text.nullish(),
					description: text.nullish(),
					tags: z.array(text).nullish(),
					category_id: text.nullish(),
					category_name: text.nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					currency_code: text.nullish(),
				}),
			)
			.nullish(),
		repeat_until: text.nullish(),
	}),
	'recurrences.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		type: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		first_date: text.nullish(),
		apply_rules: flag.nullish(),
		active: flag.nullish(),
		repetitions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					moment: text.nullish(),
					skip: count.nullish(),
					weekend: count.nullish(),
					description: text.nullish(),
					occurrences: z.array(text).nullish(),
				}),
			)
			.nullish(),
		transactions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					source_id: text.nullish(),
					destination_id: text.nullish(),
					amount: text.nullish(),
					description: text.nullish(),
					tags: z.array(text).nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					currency_code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'recurrences.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		type: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		first_date: text.nullish(),
		repeat_until: text.nullish(),
		apply_rules: flag.nullish(),
		active: flag.nullish(),
		notes: text.nullish(),
		repetitions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					moment: text.nullish(),
					skip: count.nullish(),
					weekend: count.nullish(),
					description: text.nullish(),
					occurrences: z.array(text).nullish(),
				}),
			)
			.nullish(),
		transactions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					source_id: text.nullish(),
					destination_id: text.nullish(),
					amount: text.nullish(),
					description: text.nullish(),
					tags: z.array(text).nullish(),
					category_id: text.nullish(),
					category_name: text.nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					currency_code: text.nullish(),
				}),
			)
			.nullish(),
		nr_of_repetitions: count.nullish(),
	}),
	'recurrences.setSchedule': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		type: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		first_date: text.nullish(),
		apply_rules: flag.nullish(),
		active: flag.nullish(),
		repetitions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					moment: text.nullish(),
					skip: count.nullish(),
					weekend: count.nullish(),
					description: text.nullish(),
					occurrences: z.array(text).nullish(),
				}),
			)
			.nullish(),
		transactions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					source_id: text.nullish(),
					destination_id: text.nullish(),
					amount: text.nullish(),
					description: text.nullish(),
					tags: z.array(text).nullish(),
					category_id: text.nullish(),
					category_name: text.nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					currency_code: text.nullish(),
				}),
			)
			.nullish(),
		nr_of_repetitions: count.nullish(),
		notes: text.nullish(),
	}),
	'recurrences.updateTransaction': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		type: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		first_date: text.nullish(),
		apply_rules: flag.nullish(),
		active: flag.nullish(),
		repetitions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					moment: text.nullish(),
					skip: count.nullish(),
					weekend: count.nullish(),
					description: text.nullish(),
					occurrences: z.array(text).nullish(),
				}),
			)
			.nullish(),
		transactions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					source_id: text.nullish(),
					destination_id: text.nullish(),
					amount: text.nullish(),
					description: text.nullish(),
					tags: z.array(text).nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					currency_code: text.nullish(),
				}),
			)
			.nullish(),
		nr_of_repetitions: count.nullish(),
		notes: text.nullish(),
	}),
	'recurrences.delete': z.null(),
	'recurrences.trigger': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							reconciled: flag.nullish(),
							notes: text.nullish(),
							tags: z.array(text).nullish(),
							recurrence_id: text.nullish(),
							recurrence_total: count.nullish(),
							recurrence_count: count.nullish(),
							has_attachments: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'ruleGroups.listRules': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				rule_group_id: text.nullish(),
				rule_group_title: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				order: count.nullish(),
				active: flag.nullish(),
				strict: flag.nullish(),
				stop_processing: flag.nullish(),
				trigger: text.nullish(),
				triggers: z
					.array(
						z.looseObject({
							id: text.nullish(),
							created_at: text.nullish(),
							updated_at: text.nullish(),
							type: text.nullish(),
							value: text.nullish(),
							prohibited: flag.nullish(),
							order: count.nullish(),
							active: flag.nullish(),
							stop_processing: flag.nullish(),
						}),
					)
					.nullish(),
				actions: z
					.array(
						z.looseObject({
							id: text.nullish(),
							created_at: text.nullish(),
							updated_at: text.nullish(),
							type: text.nullish(),
							value: text.nullish(),
							order: count.nullish(),
							active: flag.nullish(),
							stop_processing: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'ruleGroups.test': z.looseObject({
		data: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					group_title: text.nullish(),
					transactions: z
						.array(
							z.looseObject({
								transaction_journal_id: text.nullish(),
								type: text.nullish(),
								date: text.nullish(),
								order: count.nullish(),
								currency_code: text.nullish(),
								amount: text.nullish(),
								source_balance_after: text.nullish(),
								destination_balance_after: text.nullish(),
								description: text.nullish(),
								source_id: text.nullish(),
								source_name: text.nullish(),
								source_type: text.nullish(),
								destination_id: text.nullish(),
								destination_name: text.nullish(),
								destination_type: text.nullish(),
								reconciled: flag.nullish(),
								tags: z.array(text).nullish(),
								has_attachments: flag.nullish(),
								category_id: text.nullish(),
								category_name: text.nullish(),
								internal_reference: text.nullish(),
								notes: text.nullish(),
								bill_id: text.nullish(),
								bill_name: text.nullish(),
								subscription_id: text.nullish(),
								subscription_name: text.nullish(),
								external_url: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'ruleGroups.trigger': z.null(),
	'ruleGroups.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				order: count.nullish(),
				active: flag.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'ruleGroups.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
	}),
	'ruleGroups.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
	}),
	'ruleGroups.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
	}),
	'ruleGroups.delete': z.null(),
	'rules.test': z.looseObject({
		data: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					group_title: text.nullish(),
					transactions: z
						.array(
							z.looseObject({
								transaction_journal_id: text.nullish(),
								type: text.nullish(),
								date: text.nullish(),
								order: count.nullish(),
								currency_code: text.nullish(),
								amount: text.nullish(),
								source_balance_after: text.nullish(),
								destination_balance_after: text.nullish(),
								description: text.nullish(),
								source_id: text.nullish(),
								source_name: text.nullish(),
								source_type: text.nullish(),
								destination_id: text.nullish(),
								destination_name: text.nullish(),
								destination_type: text.nullish(),
								budget_id: text.nullish(),
								budget_name: text.nullish(),
								category_id: text.nullish(),
								category_name: text.nullish(),
								bill_id: text.nullish(),
								bill_name: text.nullish(),
								subscription_id: text.nullish(),
								subscription_name: text.nullish(),
								reconciled: flag.nullish(),
								tags: z.array(text).nullish(),
								internal_reference: text.nullish(),
								external_url: text.nullish(),
								has_attachments: flag.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'rules.trigger': z.null(),
	'rules.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				rule_group_id: text.nullish(),
				rule_group_title: text.nullish(),
				title: text.nullish(),
				description: text.nullish(),
				order: count.nullish(),
				active: flag.nullish(),
				strict: flag.nullish(),
				stop_processing: flag.nullish(),
				trigger: text.nullish(),
				triggers: z
					.array(
						z.looseObject({
							id: text.nullish(),
							created_at: text.nullish(),
							updated_at: text.nullish(),
							type: text.nullish(),
							value: text.nullish(),
							prohibited: flag.nullish(),
							order: count.nullish(),
							active: flag.nullish(),
							stop_processing: flag.nullish(),
						}),
					)
					.nullish(),
				actions: z
					.array(
						z.looseObject({
							id: text.nullish(),
							created_at: text.nullish(),
							updated_at: text.nullish(),
							type: text.nullish(),
							value: text.nullish(),
							order: count.nullish(),
							active: flag.nullish(),
							stop_processing: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'rules.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		rule_group_id: text.nullish(),
		rule_group_title: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		strict: flag.nullish(),
		stop_processing: flag.nullish(),
		trigger: text.nullish(),
		triggers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					prohibited: flag.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
		actions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'rules.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		rule_group_id: text.nullish(),
		rule_group_title: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		strict: flag.nullish(),
		stop_processing: flag.nullish(),
		trigger: text.nullish(),
		triggers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					prohibited: flag.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
		actions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'rules.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		rule_group_id: text.nullish(),
		rule_group_title: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		strict: flag.nullish(),
		stop_processing: flag.nullish(),
		trigger: text.nullish(),
		triggers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					prohibited: flag.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
		actions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'rules.setTriggers': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		rule_group_id: text.nullish(),
		rule_group_title: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		strict: flag.nullish(),
		stop_processing: flag.nullish(),
		trigger: text.nullish(),
		triggers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					prohibited: flag.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
		actions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'rules.setActions': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		rule_group_id: text.nullish(),
		rule_group_title: text.nullish(),
		title: text.nullish(),
		description: text.nullish(),
		order: count.nullish(),
		active: flag.nullish(),
		strict: flag.nullish(),
		stop_processing: flag.nullish(),
		trigger: text.nullish(),
		triggers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					prohibited: flag.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
		actions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
					order: count.nullish(),
					active: flag.nullish(),
					stop_processing: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'rules.delete': z.null(),
	'tags.listTransactions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				group_title: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							category_id: text.nullish(),
							category_name: text.nullish(),
							bill_id: text.nullish(),
							bill_name: text.nullish(),
							subscription_id: text.nullish(),
							subscription_name: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(text).nullish(),
							internal_reference: text.nullish(),
							external_url: text.nullish(),
							has_attachments: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'tags.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				tag: text.nullish(),
				date: text.nullish(),
				description: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'tags.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		tag: text.nullish(),
		date: text.nullish(),
		description: text.nullish(),
	}),
	'tags.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		tag: text.nullish(),
		date: text.nullish(),
		description: text.nullish(),
	}),
	'tags.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		tag: text.nullish(),
		date: text.nullish(),
		description: text.nullish(),
	}),
	'tags.delete': z.null(),
	'currencies.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				primary: flag.nullish(),
				enabled: flag.nullish(),
				name: text.nullish(),
				code: text.nullish(),
				symbol: text.nullish(),
				decimal_places: count.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'currencies.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		primary: flag.nullish(),
		enabled: flag.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		symbol: text.nullish(),
		decimal_places: count.nullish(),
	}),
	'currencies.enable': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		primary: flag.nullish(),
		enabled: flag.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		symbol: text.nullish(),
		decimal_places: count.nullish(),
	}),
	'currencies.disable': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		primary: flag.nullish(),
		enabled: flag.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		symbol: text.nullish(),
		decimal_places: count.nullish(),
	}),
	'currencies.setPrimary': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		primary: flag.nullish(),
		enabled: flag.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		symbol: text.nullish(),
		decimal_places: count.nullish(),
	}),
	'currencies.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		primary: flag.nullish(),
		enabled: flag.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		symbol: text.nullish(),
		decimal_places: count.nullish(),
	}),
	'currencies.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		primary: flag.nullish(),
		enabled: flag.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		symbol: text.nullish(),
		decimal_places: count.nullish(),
	}),
	'currencies.delete': z.null(),
	'currencies.getPrimary': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		primary: flag.nullish(),
		enabled: flag.nullish(),
		name: text.nullish(),
		code: text.nullish(),
		symbol: text.nullish(),
		decimal_places: count.nullish(),
	}),
	'transactions.listLinks': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				inward_id: text.nullish(),
				outward_id: text.nullish(),
				link_type_id: text.nullish(),
				notes: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'transactions.getBySplit': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_title: text.nullish(),
		transactions: z
			.array(
				z.looseObject({
					transaction_journal_id: text.nullish(),
					type: text.nullish(),
					date: text.nullish(),
					order: count.nullish(),
					currency_code: text.nullish(),
					amount: text.nullish(),
					source_balance_after: text.nullish(),
					destination_balance_after: text.nullish(),
					description: text.nullish(),
					source_id: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_id: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					reconciled: flag.nullish(),
					tags: z.array(text).nullish(),
					has_attachments: flag.nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					category_id: text.nullish(),
					category_name: text.nullish(),
					bill_id: text.nullish(),
					bill_name: text.nullish(),
					subscription_id: text.nullish(),
					subscription_name: text.nullish(),
					internal_reference: text.nullish(),
					external_url: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'transactions.deleteSplit': z.null(),
	'transactions.listAttachments': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				attachable_id: text.nullish(),
				attachable_type: text.nullish(),
				hash: text.nullish(),
				filename: text.nullish(),
				title: text.nullish(),
				notes: text.nullish(),
				mime: text.nullish(),
				size: count.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'transactions.listPiggyBankEvents': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				amount: text.nullish(),
				has_currency_setting: flag.nullish(),
				currency_code: text.nullish(),
				transaction_journal_id: text.nullish(),
				transaction_group_id: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'transactions.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(text).nullish(),
							has_attachments: flag.nullish(),
							foreign_currency_code: text.nullish(),
							foreign_amount: text.nullish(),
							category_id: text.nullish(),
							category_name: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							bill_id: text.nullish(),
							bill_name: text.nullish(),
							subscription_id: text.nullish(),
							subscription_name: text.nullish(),
							internal_reference: text.nullish(),
							external_url: text.nullish(),
						}),
					)
					.nullish(),
				group_title: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'transactions.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_title: text.nullish(),
		transactions: z
			.array(
				z.looseObject({
					transaction_journal_id: text.nullish(),
					type: text.nullish(),
					date: text.nullish(),
					order: count.nullish(),
					currency_code: text.nullish(),
					amount: text.nullish(),
					source_balance_after: text.nullish(),
					destination_balance_after: text.nullish(),
					description: text.nullish(),
					source_id: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_id: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					reconciled: flag.nullish(),
					tags: z.array(text).nullish(),
					has_attachments: flag.nullish(),
					category_id: text.nullish(),
					category_name: text.nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					notes: text.nullish(),
					internal_reference: text.nullish(),
					external_id: text.nullish(),
					external_url: text.nullish(),
					book_date: text.nullish(),
					foreign_currency_code: text.nullish(),
					foreign_amount: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'transactions.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_title: text.nullish(),
		transactions: z
			.array(
				z.looseObject({
					transaction_journal_id: text.nullish(),
					type: text.nullish(),
					date: text.nullish(),
					order: count.nullish(),
					currency_code: text.nullish(),
					amount: text.nullish(),
					source_balance_after: text.nullish(),
					destination_balance_after: text.nullish(),
					description: text.nullish(),
					source_id: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_id: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					reconciled: flag.nullish(),
					tags: z.array(text).nullish(),
					has_attachments: flag.nullish(),
					category_id: text.nullish(),
					category_name: text.nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					bill_id: text.nullish(),
					bill_name: text.nullish(),
					subscription_id: text.nullish(),
					subscription_name: text.nullish(),
					internal_reference: text.nullish(),
					external_url: text.nullish(),
					notes: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'transactions.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_title: text.nullish(),
		transactions: z
			.array(
				z.looseObject({
					transaction_journal_id: text.nullish(),
					type: text.nullish(),
					date: text.nullish(),
					order: count.nullish(),
					currency_code: text.nullish(),
					amount: text.nullish(),
					source_balance_after: text.nullish(),
					destination_balance_after: text.nullish(),
					description: text.nullish(),
					source_id: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_id: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					reconciled: flag.nullish(),
					tags: z.array(text).nullish(),
					has_attachments: flag.nullish(),
					category_id: text.nullish(),
					category_name: text.nullish(),
					bill_id: text.nullish(),
					bill_name: text.nullish(),
					subscription_id: text.nullish(),
					subscription_name: text.nullish(),
					internal_reference: text.nullish(),
					external_url: text.nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					foreign_currency_code: text.nullish(),
					foreign_amount: text.nullish(),
					notes: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'transactions.addSplit': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		group_title: text.nullish(),
		transactions: z
			.array(
				z.looseObject({
					transaction_journal_id: text.nullish(),
					type: text.nullish(),
					date: text.nullish(),
					order: count.nullish(),
					currency_code: text.nullish(),
					amount: text.nullish(),
					source_balance_after: text.nullish(),
					destination_balance_after: text.nullish(),
					description: text.nullish(),
					source_id: text.nullish(),
					source_name: text.nullish(),
					source_type: text.nullish(),
					destination_id: text.nullish(),
					destination_name: text.nullish(),
					destination_type: text.nullish(),
					reconciled: flag.nullish(),
					tags: z.array(text).nullish(),
					has_attachments: flag.nullish(),
					category_id: text.nullish(),
					category_name: text.nullish(),
					budget_id: text.nullish(),
					budget_name: text.nullish(),
					notes: text.nullish(),
					internal_reference: text.nullish(),
					external_id: text.nullish(),
					external_url: text.nullish(),
					book_date: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'transactions.delete': z.null(),
	'accounts.search': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				active: flag.nullish(),
				order: count.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				account_role: text.nullish(),
				currency_code: text.nullish(),
				current_balance: text.nullish(),
				opening_balance: text.nullish(),
				virtual_balance: text.nullish(),
				current_balance_date: text.nullish(),
				is_payment_processor: flag.nullish(),
				bic: text.nullish(),
				opening_balance_date: text.nullish(),
				include_net_worth: flag.nullish(),
				last_activity: text.nullish(),
				monthly_payment_date: text.nullish(),
				credit_card_type: text.nullish(),
				debt_amount: text.nullish(),
				notes: text.nullish(),
				liability_type: text.nullish(),
				liability_direction: text.nullish(),
				interest: text.nullish(),
				interest_period: text.nullish(),
				primary_currency_code: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'transactions.search': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				group_title: text.nullish(),
				transactions: z
					.array(
						z.looseObject({
							transaction_journal_id: text.nullish(),
							type: text.nullish(),
							date: text.nullish(),
							order: count.nullish(),
							currency_code: text.nullish(),
							amount: text.nullish(),
							source_balance_after: text.nullish(),
							destination_balance_after: text.nullish(),
							description: text.nullish(),
							source_id: text.nullish(),
							source_name: text.nullish(),
							source_type: text.nullish(),
							destination_id: text.nullish(),
							destination_name: text.nullish(),
							destination_type: text.nullish(),
							budget_id: text.nullish(),
							budget_name: text.nullish(),
							category_id: text.nullish(),
							category_name: text.nullish(),
							bill_id: text.nullish(),
							bill_name: text.nullish(),
							subscription_id: text.nullish(),
							subscription_name: text.nullish(),
							reconciled: flag.nullish(),
							tags: z.array(text).nullish(),
							internal_reference: text.nullish(),
							external_url: text.nullish(),
							has_attachments: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'transactions.count': z.looseObject({ count: count }),
	'summary.get': z.looseObject({
		data: z.array(
			z.looseObject({
				key: text.nullish(),
				title: text.nullish(),
				monetary_value: text.nullish(),
				currency_code: text.nullish(),
				sub_title: text.nullish(),
				no_available_budgets: flag.nullish(),
			}),
		),
	}),
	'server.getInfo': z.looseObject({
		version: text.nullish(),
		api_version: text.nullish(),
		php_version: text.nullish(),
		os: text.nullish(),
		driver: text.nullish(),
	}),
	'server.getUser': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		email: text.nullish(),
		blocked: flag.nullish(),
		role: text.nullish(),
	}),
	'webhooks.listMessages': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				sent: flag.nullish(),
				errored: flag.nullish(),
				webhook_id: text.nullish(),
				uuid: text.nullish(),
				trigger: text.nullish(),
				response: text.nullish(),
				content: z
					.looseObject({
						id: count.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
						transactions: z
							.array(
								z.looseObject({
									transaction_journal_id: text.nullish(),
									type: text.nullish(),
									date: text.nullish(),
									order: count.nullish(),
									currency_code: text.nullish(),
									amount: text.nullish(),
									description: text.nullish(),
									source_id: text.nullish(),
									source_name: text.nullish(),
									source_type: text.nullish(),
									destination_id: text.nullish(),
									destination_name: text.nullish(),
									destination_type: text.nullish(),
									reconciled: flag.nullish(),
									notes: text.nullish(),
									tags: z.array(open).nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'webhooks.listAttempts': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				webhook_message_id: text.nullish(),
				status_code: count.nullish(),
				logs: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'webhooks.submit': z.looseObject({ sending: flag }),
	'webhooks.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				active: flag.nullish(),
				title: text.nullish(),
				triggers: z.array(text).nullish(),
				response: text.nullish(),
				url: text.nullish(),
			}),
		),
		total: count.nullish(),
		per_page: count.nullish(),
		current_page: count.nullish(),
		total_pages: count.nullish(),
	}),
	'webhooks.create': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		active: flag.nullish(),
		title: text.nullish(),
		triggers: z.array(text).nullish(),
		response: text.nullish(),
		url: text.nullish(),
	}),
	'webhooks.get': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		active: flag.nullish(),
		title: text.nullish(),
		triggers: z.array(text).nullish(),
		response: text.nullish(),
		url: text.nullish(),
	}),
	'webhooks.update': z.looseObject({
		id: text,
		created_at: text.nullish(),
		updated_at: text.nullish(),
		active: flag.nullish(),
		title: text.nullish(),
		triggers: z.array(text).nullish(),
		response: text.nullish(),
		url: text.nullish(),
	}),
	'webhooks.delete': z.null(),
	'insights.expenses': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				difference: text.nullish(),
				currency_code: text.nullish(),
			}),
		),
	}),
	'insights.income': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				difference: text.nullish(),
				currency_code: text.nullish(),
			}),
		),
	}),
	'insights.transfers': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				difference: text.nullish(),
				in: text.nullish(),
				in_float: count.nullish(),
				out: text.nullish(),
				out_float: count.nullish(),
				currency_code: text.nullish(),
			}),
		),
	}),
	'exports.get': FileOutputSchema,
};
