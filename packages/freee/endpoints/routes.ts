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
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/api/1/users/me',
		query: ['companies'],
		riskLevel: 'read',
		description: 'Read the user who signed in, with their companies.',
	},
	'account.getCapabilities': {
		method: 'GET',
		path: '/api/1/users/capabilities',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read what the user may do in a company.',
	},
	'users.list': {
		method: 'GET',
		path: '/api/1/users',
		query: ['company_id', 'limit'],
		riskLevel: 'read',
		description: 'List the users of a company.',
	},
	'companies.list': {
		method: 'GET',
		path: '/api/1/companies',
		query: [],
		riskLevel: 'read',
		description:
			'List the companies this connection can see. Almost every other operation needs an ID from here.',
	},
	'companies.get': {
		method: 'GET',
		path: '/api/1/companies/{id}',
		query: ['details'],
		riskLevel: 'read',
		description: 'Read one company with its fiscal years.',
	},
	'taxes.list': {
		method: 'GET',
		path: '/api/1/taxes/companies/{company_id}',
		query: ['display_category', 'available'],
		riskLevel: 'read',
		description: 'List the tax codes a company can use.',
	},
	'formOptions.get': {
		method: 'GET',
		path: '/api/1/forms/selectables',
		query: ['company_id', 'includes'],
		riskLevel: 'read',
		description:
			'List the account categories and groups that accountItems.create asks for.',
	},
	'partners.list': {
		method: 'GET',
		path: '/api/1/partners',
		query: [
			'company_id',
			'start_update_date',
			'end_update_date',
			'offset',
			'limit',
			'keyword',
		],
		riskLevel: 'read',
		description:
			'List partners: customers and suppliers. Archived ones and bank accounts are left out.',
		hide: ['partners.*.partner_bank_account_attributes'],
	},
	'partners.get': {
		method: 'GET',
		path: '/api/1/partners/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read one partner. Their bank account is left out.',
		hide: ['partner.partner_bank_account_attributes'],
	},
	'partners.create': {
		method: 'POST',
		path: '/api/1/partners',
		query: [],
		riskLevel: 'write',
		description:
			'Create a partner. Their bank account has to be added in freee.',
		hide: ['partner.partner_bank_account_attributes'],
	},
	'partners.update': {
		method: 'PUT',
		path: '/api/1/partners/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a partner. Fields you leave out stay. Send the country and who pays the transfer fee all the same: the reference says in one place that they stay and in another that they go back to JP and payer.',
		hide: ['partner.partner_bank_account_attributes'],
	},
	'partners.delete': {
		method: 'DELETE',
		path: '/api/1/partners/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description:
			'Delete a partner for good. partners.update with available false only hides them.',
		empty: true,
	},
	'accountItems.list': {
		method: 'GET',
		path: '/api/1/account_items',
		query: [
			'company_id',
			'base_date',
			'start_update_date',
			'end_update_date',
			'keyword',
		],
		riskLevel: 'read',
		description:
			'List the accounts of the books, such as sales or travel costs.',
	},
	'accountItems.get': {
		method: 'GET',
		path: '/api/1/account_items/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read one account.',
	},
	'accountItems.create': {
		method: 'POST',
		path: '/api/1/account_items',
		query: [],
		riskLevel: 'write',
		description:
			'Create an account. formOptions.get has the category and the group. tax_code has to be one of the 5 percent codes that taxes.list shows as available, also when another rate applies later.',
	},
	'items.list': {
		method: 'GET',
		path: '/api/1/items',
		query: [
			'company_id',
			'start_update_date',
			'end_update_date',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description: 'List the items of a company.',
	},
	'items.get': {
		method: 'GET',
		path: '/api/1/items/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read an item, such as a product or a kind of cost.',
	},
	'items.create': {
		method: 'POST',
		path: '/api/1/items',
		query: [],
		riskLevel: 'write',
		description: 'Create an item, such as a product or a kind of cost.',
	},
	'sections.list': {
		method: 'GET',
		path: '/api/1/sections',
		query: ['company_id', 'start_update_date', 'end_update_date'],
		riskLevel: 'read',
		description: 'List the sections of a company.',
	},
	'sections.get': {
		method: 'GET',
		path: '/api/1/sections/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read a section, such as a department.',
	},
	'sections.create': {
		method: 'POST',
		path: '/api/1/sections',
		query: [],
		riskLevel: 'write',
		description: 'Create a section, such as a department.',
	},
	'tags.list': {
		method: 'GET',
		path: '/api/1/tags',
		query: [
			'company_id',
			'start_update_date',
			'end_update_date',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description: 'List the tags of a company.',
	},
	'tags.get': {
		method: 'GET',
		path: '/api/1/tags/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read a memo tag.',
	},
	'tags.create': {
		method: 'POST',
		path: '/api/1/tags',
		query: [],
		riskLevel: 'write',
		description: 'Create a memo tag.',
	},
	'items.update': {
		method: 'PUT',
		path: '/api/1/items/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change an item. freee clears shortcuts and code when they are left out, so send them as they are, or null.',
	},
	'sections.update': {
		method: 'PUT',
		path: '/api/1/sections/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a section. freee clears shortcuts and code when they are left out, so send them as they are, or null. long_name and parent_id stay when they are left out.',
	},
	'tags.update': {
		method: 'PUT',
		path: '/api/1/tags/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a memo tag. freee clears shortcuts when they are left out, so send them as they are, or null.',
	},
	'items.delete': {
		method: 'DELETE',
		path: '/api/1/items/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description:
			'Delete the item. freee refuses while something in the books uses it.',
		empty: true,
	},
	'sections.delete': {
		method: 'DELETE',
		path: '/api/1/sections/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description:
			'Delete the section. freee refuses while something in the books uses it.',
		empty: true,
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/api/1/tags/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description:
			'Delete the memo tag. freee refuses while something in the books uses it.',
		empty: true,
	},
	'segmentTags.list': {
		method: 'GET',
		path: '/api/1/segments/{segment_id}/tags',
		query: [
			'company_id',
			'offset',
			'limit',
			'start_update_date',
			'end_update_date',
		],
		riskLevel: 'read',
		description: 'List the tags of a segment.',
	},
	'segmentTags.create': {
		method: 'POST',
		path: '/api/1/segments/{segment_id}/tags',
		query: [],
		riskLevel: 'write',
		description: 'Create a tag in a segment.',
	},
	'deals.list': {
		method: 'GET',
		path: '/api/1/deals',
		query: [
			'company_id',
			'partner_id',
			'account_item_id',
			'partner_code',
			'status',
			'type',
			'start_issue_date',
			'end_issue_date',
			'start_due_date',
			'end_due_date',
			'start_renew_date',
			'end_renew_date',
			'min_due_amount',
			'offset',
			'limit',
			'accruals',
		],
		riskLevel: 'read',
		description:
			'List deals: income and expenses with what is still to be paid. Amounts are in yen.',
	},
	'deals.get': {
		method: 'GET',
		path: '/api/1/deals/{id}',
		query: ['company_id', 'accruals'],
		riskLevel: 'read',
		description: 'Read one deal with its lines, payments and changes.',
	},
	'deals.create': {
		method: 'POST',
		path: '/api/1/deals',
		query: [],
		riskLevel: 'destructive',
		description:
			'Book income or an expense. Without payments it stays open as a receivable or payable. With payments freee books it as paid. It changes the books, and with them the reports and the tax return.',
	},
	'deals.update': {
		method: 'PUT',
		path: '/api/1/deals/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a deal. Lines that you leave out of details are deleted, so send every line you want to keep with its id. receipt_ids replaces the files. The type cannot change, and freee books the tax as included. It changes the books, and with them the reports and the tax return.',
	},
	'deals.delete': {
		method: 'DELETE',
		path: '/api/1/deals/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description: 'Delete a deal from the books.',
		empty: true,
	},
	'dealPayments.create': {
		method: 'POST',
		path: '/api/1/deals/{id}/payments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Book that a deal was paid. No money moves. It changes the books, and with them the reports and the tax return.',
	},
	'dealPayments.update': {
		method: 'PUT',
		path: '/api/1/deals/{id}/payments/{payment_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a booked payment. It changes the books, and with them the reports and the tax return.',
	},
	'dealPayments.delete': {
		method: 'DELETE',
		path: '/api/1/deals/{id}/payments/{payment_id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description: 'Delete a booked payment. The deal is open again.',
		empty: true,
	},
	'dealChanges.create': {
		method: 'POST',
		path: '/api/1/deals/{id}/renews',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a change to a line of a deal, such as a discount or a fee, on its own date. freee calls this +更新 (renew). It changes the books, and with them the reports and the tax return.',
	},
	'dealChanges.delete': {
		method: 'DELETE',
		path: '/api/1/deals/{id}/renews/{renew_id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description: 'Delete a change of a deal.',
	},
	'manualJournals.list': {
		method: 'GET',
		path: '/api/1/manual_journals',
		query: [
			'company_id',
			'start_issue_date',
			'end_issue_date',
			'entry_side',
			'account_item_id',
			'min_amount',
			'max_amount',
			'partner_id',
			'item_id',
			'section_id',
			'segment_1_tag_id',
			'segment_2_tag_id',
			'segment_3_tag_id',
			'comment_status',
			'comment_important',
			'adjustment',
			'txn_number',
			'ref_number',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description: 'List manual journal entries.',
	},
	'manualJournals.get': {
		method: 'GET',
		path: '/api/1/manual_journals/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read one manual journal entry.',
	},
	'manualJournals.create': {
		method: 'POST',
		path: '/api/1/manual_journals',
		query: [],
		riskLevel: 'destructive',
		description:
			'Book a manual journal entry. Debit and credit have to be equal. It does not show in the receivable and payable reports: use deals.create for those. It changes the books, and with them the reports and the tax return.',
	},
	'manualJournals.update': {
		method: 'PUT',
		path: '/api/1/manual_journals/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a manual journal entry. Lines that you leave out of details are deleted, so send every line you want to keep with its id. Say whether it is a closing entry: freee makes it a normal one when adjustment is left out. It changes the books, and with them the reports and the tax return.',
	},
	'manualJournals.delete': {
		method: 'DELETE',
		path: '/api/1/manual_journals/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description: 'Delete a manual journal entry from the books.',
		empty: true,
	},
	'journals.search': {
		method: 'POST',
		path: '/api/1/journals/search',
		query: [],
		riskLevel: 'read',
		description:
			'Search the journal, every entry behind the reports. Give a period or deal_ids. New entries can take a while to show. The lines have IDs: names come from accountItems.list and the other lists.',
	},
	'transfers.list': {
		method: 'GET',
		path: '/api/1/transfers',
		query: ['company_id', 'start_date', 'end_date', 'offset', 'limit'],
		riskLevel: 'read',
		description: 'List transfers between the own accounts of a company.',
	},
	'transfers.get': {
		method: 'GET',
		path: '/api/1/transfers/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read one transfer.',
	},
	'transfers.create': {
		method: 'POST',
		path: '/api/1/transfers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Book a transfer between own accounts, such as cash taken out of the bank. No money moves. It changes the books, and with them the reports and the tax return.',
	},
	'transfers.delete': {
		method: 'DELETE',
		path: '/api/1/transfers/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description: 'Delete a transfer from the books.',
		empty: true,
	},
	'walletables.list': {
		method: 'GET',
		path: '/api/1/walletables',
		query: [
			'company_id',
			'type',
			'with_balance',
			'with_last_synced_at',
			'with_sync_status',
			'start_update_date',
			'end_update_date',
		],
		riskLevel: 'read',
		description:
			'List bank accounts, credit cards and cash accounts, with their balance in yen if you ask for it.',
	},
	'walletables.get': {
		method: 'GET',
		path: '/api/1/walletables/{type}/{id}',
		query: ['company_id', 'with_last_synced_at', 'with_sync_status'],
		riskLevel: 'read',
		description: 'Read one bank account, card or cash account.',
	},
	'bankLines.list': {
		method: 'GET',
		path: '/api/1/wallet_txns',
		query: [
			'company_id',
			'walletable_type',
			'walletable_id',
			'start_date',
			'end_date',
			'entry_side',
			'sort_type',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List the lines of bank accounts and cards. An OAuth app that is used by many companies needs a permission from freee to read bank lines.',
	},
	'bankLines.get': {
		method: 'GET',
		path: '/api/1/wallet_txns/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read one line of an account.',
	},
	'bankLines.create': {
		method: 'POST',
		path: '/api/1/wallet_txns',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a line to an account by hand. If one of the automatic rules of the company fits, freee books it at once, and rule_matched is true.',
	},
	'bankLines.settle': {
		method: 'POST',
		path: '/api/1/wallet_txns/{id}/reconcile',
		query: [],
		riskLevel: 'destructive',
		description:
			'Match a line with open deals. The amounts have to add up to the line. The same request twice changes nothing more. It changes the books, and with them the reports and the tax return.',
	},
	'bankLines.createDeal': {
		method: 'POST',
		path: '/api/1/wallet_txns/{id}/create_deal',
		query: [],
		riskLevel: 'destructive',
		description:
			'Book a line as a new deal. The amounts have to add up to the line. It changes the books, and with them the reports and the tax return.',
	},
	'bankLines.bookAsPrivate': {
		method: 'POST',
		path: '/api/1/wallet_txns/{id}/create_private_deal',
		query: [],
		riskLevel: 'destructive',
		description:
			'Book a line as a private payment of the owner, or of a director in a corporation. It changes the books, and with them the reports and the tax return.',
	},
	'bankLines.ignore': {
		method: 'POST',
		path: '/api/1/wallet_txns/{id}/ignore',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ignore a line, so it is not booked. bankLines.reopen takes that back.',
		empty: true,
	},
	'bankLines.reopen': {
		method: 'POST',
		path: '/api/1/wallet_txns/{id}/reset',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take back that a line was ignored or matched. It is open again, and what was booked from it changes.',
		empty: true,
	},
	'bankLines.delete': {
		method: 'DELETE',
		path: '/api/1/wallet_txns/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description:
			'Delete a line. One that came from the bank cannot be fetched again.',
		empty: true,
	},
	'reports.getBalanceSheet': {
		method: 'GET',
		path: '/api/1/reports/balance_sheet/trial',
		query: [
			'company_id',
			'fiscal_year',
			'start_month',
			'end_month',
			'start_date',
			'end_date',
			'account_item_display_type',
			'breakdown_display_type',
			'partner_ids',
			'item_ids',
			'section_ids',
			'adjustment',
			'approval_flow_status',
		],
		riskLevel: 'read',
		description:
			'Read the balance sheet for a period of a fiscal year. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen.',
		lists: 'brackets',
	},
	'reports.compareBalanceSheet': {
		method: 'GET',
		path: '/api/1/reports/balance_sheet/trial/two_years',
		query: [
			'company_id',
			'fiscal_year',
			'start_month',
			'end_month',
			'start_date',
			'end_date',
			'account_item_display_type',
			'breakdown_display_type',
			'partner_ids',
			'item_ids',
			'section_ids',
			'adjustment',
			'approval_flow_status',
		],
		riskLevel: 'read',
		description:
			'Read the balance sheet beside the year before. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen.',
		lists: 'brackets',
	},
	'reports.getBalanceSheetByMonth': {
		method: 'GET',
		path: '/api/1/reports/balance_sheet/transition',
		query: [
			'company_id',
			'fiscal_year',
			'start_month',
			'end_month',
			'account_item_display_type',
			'breakdown_display_type',
			'partner_ids',
			'item_ids',
			'section_ids',
			'adjustment',
			'approval_flow_status',
		],
		riskLevel: 'read',
		description:
			'Read the balance sheet month by month. A month can start on another day than the 1st, as the company closes its books. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen.',
		lists: 'brackets',
	},
	'reports.getProfitAndLoss': {
		method: 'GET',
		path: '/api/1/reports/profit_and_loss/trial',
		query: [
			'company_id',
			'fiscal_year',
			'start_month',
			'end_month',
			'start_date',
			'end_date',
			'account_item_display_type',
			'breakdown_display_type',
			'partner_ids',
			'item_ids',
			'section_ids',
			'adjustment',
			'cost_allocation',
			'approval_flow_status',
			'tax_inclusion_mode',
		],
		riskLevel: 'read',
		description:
			'Read the profit and loss statement for a period of a fiscal year. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen.',
		lists: 'brackets',
	},
	'reports.compareProfitAndLoss': {
		method: 'GET',
		path: '/api/1/reports/profit_and_loss/trial/two_years',
		query: [
			'company_id',
			'fiscal_year',
			'start_month',
			'end_month',
			'start_date',
			'end_date',
			'account_item_display_type',
			'breakdown_display_type',
			'partner_ids',
			'item_ids',
			'section_ids',
			'adjustment',
			'cost_allocation',
			'approval_flow_status',
			'tax_inclusion_mode',
		],
		riskLevel: 'read',
		description:
			'Read the profit and loss statement beside the year before. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen.',
		lists: 'brackets',
	},
	'reports.getProfitAndLossByMonth': {
		method: 'GET',
		path: '/api/1/reports/profit_and_loss/transition',
		query: [
			'company_id',
			'start_year_month',
			'end_year_month',
			'account_item_display_type',
			'breakdown_display_type',
			'partner_ids',
			'item_ids',
			'section_ids',
			'adjustment',
			'cost_allocation',
			'approval_flow_status',
			'tax_inclusion_mode',
		],
		riskLevel: 'read',
		description:
			'Read the profit and loss statement month by month. A month can start on another day than the 1st, as the company closes its books. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen.',
		lists: 'brackets',
	},
	'reports.getProfitAndLossBySection': {
		method: 'GET',
		path: '/api/1/reports/profit_and_loss/trial/sections',
		query: [
			'company_id',
			'fiscal_year',
			'start_month',
			'end_month',
			'start_date',
			'end_date',
			'account_item_display_type',
			'breakdown_display_type',
			'partner_ids',
			'item_ids',
			'section_ids',
			'adjustment',
			'cost_allocation',
			'approval_flow_status',
			'tax_inclusion_mode',
		],
		riskLevel: 'read',
		description:
			'Read the profit and loss statement for each section. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen.',
		lists: 'brackets',
	},
	'receipts.list': {
		method: 'GET',
		path: '/api/1/receipts',
		query: [
			'company_id',
			'start_date',
			'end_date',
			'user_name',
			'number',
			'comment_type',
			'comment_important',
			'category',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List the receipts and invoices in the file box, by the day they were uploaded.',
	},
	'receipts.get': {
		method: 'GET',
		path: '/api/1/receipts/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read the details of one file, not the file itself.',
	},
	'receipts.download': {
		method: 'GET',
		path: '/api/1/receipts/{id}/download',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Download a file from the file box as base64.',
		binary: true,
	},
	'receipts.update': {
		method: 'PUT',
		path: '/api/1/receipts/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Change the details of a file. Fields you leave out stay.',
	},
	'receipts.delete': {
		method: 'DELETE',
		path: '/api/1/receipts/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description:
			'Delete a file from the file box. Japanese law asks companies to keep receipts for years.',
		empty: true,
	},
	'expenses.list': {
		method: 'GET',
		path: '/api/1/expense_applications',
		query: [
			'company_id',
			'status',
			'payroll_attached',
			'start_transaction_date',
			'end_transaction_date',
			'application_number',
			'title',
			'start_issue_date',
			'end_issue_date',
			'applicant_id',
			'approver_id',
			'min_amount',
			'max_amount',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description: 'List expense claims.',
	},
	'expenses.get': {
		method: 'GET',
		path: '/api/1/expense_applications/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read one expense claim with its lines and approvals.',
	},
	'expenseTemplates.list': {
		method: 'GET',
		path: '/api/1/expense_application_line_templates',
		query: ['company_id', 'offset', 'limit', 'section_ids'],
		riskLevel: 'read',
		description: 'List the kinds of expenses people can claim.',
		lists: 'brackets',
	},
	'expenses.createDraft': {
		method: 'POST',
		path: '/api/1/expense_applications',
		query: [],
		riskLevel: 'write',
		description:
			'Save an expense claim as a draft. The person sends it off in freee.',
	},
	'expenses.delete': {
		method: 'DELETE',
		path: '/api/1/expense_applications/{id}',
		query: ['company_id'],
		riskLevel: 'destructive',
		description: 'Delete an expense claim that is a draft or was sent back.',
		empty: true,
	},
	'expenses.decide': {
		method: 'POST',
		path: '/api/1/expense_applications/{id}/actions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve or reject an expense claim, send it back to the applicant, or withdraw it. An approved one can be paid. target_step_id and target_round are current_step_id and current_round of the request.',
	},
	'paymentRequests.list': {
		method: 'GET',
		path: '/api/1/payment_requests',
		query: [
			'company_id',
			'status',
			'start_application_date',
			'end_application_date',
			'start_last_approval_date',
			'end_last_approval_date',
			'start_issue_date',
			'end_issue_date',
			'application_number',
			'title',
			'applicant_id',
			'approver_id',
			'min_amount',
			'max_amount',
			'partner_id',
			'partner_code',
			'payment_method',
			'start_payment_date',
			'end_payment_date',
			'document_code',
			'section_id',
			'partner_name',
			'approval_flow_route_id',
			'observing',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List payment requests. approved means approved and not booked yet, unsettled and settled are the ones with a deal. A page can hold fewer than limit although more follow: read on until one is empty.',
	},
	'paymentRequests.get': {
		method: 'GET',
		path: '/api/1/payment_requests/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read a payment request with its approvals.',
	},
	'paymentRequests.decide': {
		method: 'POST',
		path: '/api/1/payment_requests/{id}/actions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve or reject a payment request, send it back to the applicant, or withdraw it. An approved one can be paid. target_step_id and target_round are current_step_id and current_round of the request.',
	},
	'approvalRequests.list': {
		method: 'GET',
		path: '/api/1/approval_requests',
		query: [
			'company_id',
			'status',
			'application_number',
			'title',
			'form_id',
			'start_application_date',
			'end_application_date',
			'applicant_id',
			'min_amount',
			'max_amount',
			'approver_id',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description: 'List requests for approval.',
	},
	'approvalRequests.get': {
		method: 'GET',
		path: '/api/1/approval_requests/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read a request for approval with its approvals.',
	},
	'approvalRequests.decide': {
		method: 'POST',
		path: '/api/1/approval_requests/{id}/actions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve or reject a request for approval, send it back to the applicant, or withdraw it. An approved one can be paid. target_step_id and target_round are current_step_id and current_round of the request.',
	},
	'purchaseRequests.list': {
		method: 'GET',
		path: '/api/1/purchase_requests',
		query: ['company_id', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List purchase requests.',
	},
	'purchaseRequests.get': {
		method: 'GET',
		path: '/api/1/purchase_requests/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read a purchase request with its approvals.',
	},
	'purchaseRequests.decide': {
		method: 'POST',
		path: '/api/1/purchase_requests/{id}/actions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send in, approve or reject a purchase request, or send it back to the applicant.',
	},
	'approvalRequests.listForms': {
		method: 'GET',
		path: '/api/1/approval_requests/forms',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'List the forms for requests for approval.',
	},
	'approvalRoutes.list': {
		method: 'GET',
		path: '/api/1/approval_flow_routes',
		query: ['company_id', 'included_user_id', 'usage', 'request_form_id'],
		riskLevel: 'read',
		description:
			'List the approval routes. approvalRoutes.get shows who has to approve.',
	},
	'approvalRoutes.get': {
		method: 'GET',
		path: '/api/1/approval_flow_routes/{id}',
		query: ['company_id'],
		riskLevel: 'read',
		description: 'Read one approval route with its steps.',
	},
} as const satisfies Record<string, Route>;
