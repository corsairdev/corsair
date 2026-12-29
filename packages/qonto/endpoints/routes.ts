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
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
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
	/** Qonto may ask the person to confirm this first. The reply then says so. */
	sca?: true;
	/** A scope this needs and the sign-in does not ask for by itself. */
	scope?: string;
	/** A finished change answers with at least one of these fields, by path. */
	tells?: readonly string[];
	/** An empty list is an answer here: there was nothing to change. */
	noneIsDone?: true;
	/** A field of a 200 that says that it went wrong, when it is filled or has this value. */
	fault?: Readonly<{ field: string; is?: string | boolean; say: string }>;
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
	'organization.get': {
		method: 'GET',
		path: '/v2/organization',
		query: ['include_external_accounts'],
		riskLevel: 'read',
		description:
			'Read the company with its bank accounts and their balances. An IBAN with X in place of its digits is hidden until Qonto has verified the company.',
	},
	'organization.listMine': {
		method: 'GET',
		path: '/v2/user_organizations',
		query: [],
		riskLevel: 'read',
		description: 'List the companies the signed-in person belongs to.',
	},
	'organization.getSubscription': {
		method: 'GET',
		path: '/v2/subscription',
		query: [],
		riskLevel: 'read',
		description: 'Read the Qonto price plan of the company.',
	},
	'memberships.getMine': {
		method: 'GET',
		path: '/v2/membership',
		query: [],
		riskLevel: 'read',
		description: 'Read who is signed in and their role.',
	},
	'memberships.list': {
		method: 'GET',
		path: '/v2/memberships',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the members of the company with their role and team.',
	},
	'memberships.invite': {
		method: 'POST',
		path: '/v2/memberships/invite_employee_or_accountant',
		query: [],
		riskLevel: 'destructive',
		description:
			'Invite someone to the company account. Qonto emails them, and they get access when they accept.',
		scope: 'membership.write',
		tells: ['membership.id'],
	},
	'teams.list': {
		method: 'GET',
		path: '/v2/teams',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the teams.',
	},
	'teams.create': {
		method: 'POST',
		path: '/v2/teams',
		query: [],
		riskLevel: 'write',
		description: 'Create a team.',
		scope: 'team.write',
		tells: ['team.id'],
	},
	'teams.rename': {
		method: 'PATCH',
		path: '/v2/teams/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a team.',
		scope: 'team.write',
		tells: ['team.id'],
	},
	'labels.list': {
		method: 'GET',
		path: '/v2/labels',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the labels that sort transactions.',
	},
	'labels.get': {
		method: 'GET',
		path: '/v2/labels/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one label.',
	},
	'bankAccounts.list': {
		method: 'GET',
		path: '/v2/bank_accounts',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the business accounts with their balances. People who are not owner or admin may see only some fields.',
	},
	'bankAccounts.get': {
		method: 'GET',
		path: '/v2/bank_accounts/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one business account with its balance.',
	},
	'bankAccounts.create': {
		method: 'POST',
		path: '/v2/bank_accounts',
		query: [],
		riskLevel: 'destructive',
		description:
			'Open another business account with its own IBAN. The price plan decides how many are possible. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at bankAccounts.list first. The plugin compares what that reply shows with your request.',
		headers: { 'X-Qonto-Idempotency-Key': 'idempotency_key' },
		scope: 'bank_account.write',
		tells: ['bank_account.id'],
	},
	'bankAccounts.rename': {
		method: 'PATCH',
		path: '/v2/bank_accounts/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a business account.',
		scope: 'bank_account.write',
		tells: ['bank_account.id'],
	},
	'bankAccounts.close': {
		method: 'POST',
		path: '/v2/bank_accounts/{id}/close',
		query: [],
		riskLevel: 'destructive',
		description:
			'Close a business account for good. Its balance has to be zero and nothing may be pending. The main account cannot be closed. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. The reply can still show the old state: read it again.',
		headers: {
			'X-Qonto-Sca-Session-Token': 'sca_session_token',
			'X-Qonto-2fa-Preference': 'sca_method',
		},
		sca: true,
		tells: ['bank_account.id'],
		scope: 'bank_account.write',
	},
	'scaSessions.get': {
		method: 'GET',
		path: '/v2/sca_sessions/{sca_session_token}',
		query: [],
		riskLevel: 'read',
		description:
			'Read whether the person has confirmed a payment or change in the Qonto app: waiting, allow or deny. deny can also mean that the 15 minutes of the token are over. Ask once a second at most.',
	},
	'transactions.list': {
		method: 'GET',
		path: '/v2/transactions',
		query: [
			'bank_account_id',
			'iban',
			'includes',
			'status',
			'updated_at_from',
			'updated_at_to',
			'created_at_from',
			'created_at_to',
			'emitted_at_from',
			'emitted_at_to',
			'settled_at_from',
			'settled_at_to',
			'side',
			'operation_type',
			'with_attachments',
			'sort_by',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List the transactions of one business account, newest settled first. Give bank_account_id or iban.',
		lists: 'brackets',
	},
	'transactions.get': {
		method: 'GET',
		path: '/v2/transactions/{id}',
		query: ['includes'],
		riskLevel: 'read',
		description:
			'Read one transaction. Its labels, attachments and VAT come with it when you ask for them in includes.',
		lists: 'brackets',
	},
	'transactions.listChildren': {
		method: 'GET',
		path: '/v2/transactions/{id}/child_transaction_links',
		query: ['link_types', 'page', 'per_page'],
		riskLevel: 'read',
		description: 'List the fees and instalments that belong to a transaction.',
		lists: 'brackets',
	},
	'transactions.listAttachments': {
		method: 'GET',
		path: '/v2/transactions/{id}/attachments',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the receipts and invoices attached to a transaction. Each link opens the file for anyone for 30 minutes, so pass it on with care.',
	},
	'transactions.removeAttachment': {
		method: 'DELETE',
		path: '/v2/transactions/{transaction_id}/attachments/{attachment_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove one attachment from a transaction.',
		empty: true,
	},
	'transactions.removeAllAttachments': {
		method: 'DELETE',
		path: '/v2/transactions/{id}/attachments',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove every attachment from a transaction.',
		empty: true,
	},
	'attachments.get': {
		method: 'GET',
		path: '/v2/attachments/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read an attachment with a link to its file. Each link opens the file for anyone for 30 minutes, so pass it on with care.',
	},
	'statements.list': {
		method: 'GET',
		path: '/v2/statements',
		query: [
			'bank_account_ids',
			'ibans',
			'period_from',
			'period_to',
			'page',
			'per_page',
			'sort_by',
		],
		riskLevel: 'read',
		description:
			'List the monthly statements. Each link opens the file for anyone for 30 minutes, so pass it on with care.',
		lists: 'brackets',
	},
	'statements.get': {
		method: 'GET',
		path: '/v2/statements/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one statement with a link to its file. Each link opens the file for anyone for 30 minutes, so pass it on with care.',
	},
	'cashFlowCategories.list': {
		method: 'GET',
		path: '/v2/cash_flow_categories',
		query: [],
		riskLevel: 'read',
		description: 'List the cash flow categories with their subcategories.',
	},
	'cashFlowCategories.create': {
		method: 'POST',
		path: '/v2/cash_flow_categories',
		query: [],
		riskLevel: 'write',
		description: 'Create a cash flow category.',
		tells: ['cash_flow_category.id'],
	},
	'cashFlowCategories.createSubcategory': {
		method: 'POST',
		path: '/v2/cash_flow_categories/{category_id}/subcategories',
		query: [],
		riskLevel: 'write',
		description: 'Create a subcategory.',
		tells: ['cash_flow_subcategory.id'],
	},
	'cashFlowCategories.update': {
		method: 'PATCH',
		path: '/v2/cash_flow_categories/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Rename a cash flow category, or change its direction. Default categories cannot be changed.',
		tells: ['cash_flow_category', 'cash_flow_subcategory'],
	},
	'cashFlowCategories.delete': {
		method: 'DELETE',
		path: '/v2/cash_flow_categories/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a cash flow category with its subcategories. It is refused while transactions use it.',
		empty: true,
	},
	'cashFlowCategories.assign': {
		method: 'POST',
		path: '/v2/cash_flow_categories/assignments',
		query: [],
		riskLevel: 'write',
		description:
			'Put up to 100 transactions in a cash flow category. It replaces the category they have. A category with subcategories needs one of those.',
		tells: ['transaction_ids', 'category_id'],
	},
	'cashFlowCategories.unassign': {
		method: 'POST',
		path: '/v2/cash_flow_categories/unassignments',
		query: [],
		riskLevel: 'write',
		description: 'Take up to 100 transactions out of their cash flow category.',
		tells: ['transaction_ids'],
	},
	'cashFlowScenarios.list': {
		method: 'GET',
		path: '/v2/cash_flow_scenarios',
		query: [],
		riskLevel: 'read',
		description: 'List the cash flow scenarios.',
	},
	'cashFlowScenarios.create': {
		method: 'POST',
		path: '/v2/cash_flow_scenarios',
		query: [],
		riskLevel: 'write',
		description:
			'Create a cash flow scenario. It starts with a copy of the targets of its parent.',
		tells: ['cash_flow_scenario.id'],
	},
	'cashFlowScenarios.update': {
		method: 'PATCH',
		path: '/v2/cash_flow_scenarios/{id}',
		query: [],
		riskLevel: 'write',
		description: 'Change the name or color of a cash flow scenario.',
		tells: ['cash_flow_scenario.id'],
	},
	'cashFlowScenarios.delete': {
		method: 'DELETE',
		path: '/v2/cash_flow_scenarios/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a cash flow scenario with all of its targets.',
		empty: true,
	},
	'cashFlowTargets.list': {
		method: 'GET',
		path: '/v2/cash_flow_targets',
		query: [
			'scenario_id',
			'category_id',
			'from_year',
			'from_month',
			'to_year',
			'to_month',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description: 'List the amounts planned for each category and month.',
	},
	'cashFlowTargets.set': {
		method: 'PUT',
		path: '/v2/cash_flow_targets',
		query: [],
		riskLevel: 'write',
		description:
			'Save planned amounts by category and month. An amount that is there already for that month is replaced. If one entry is wrong, none is saved.',
		tells: ['cash_flow_targets'],
	},
	'cashFlowTargets.delete': {
		method: 'DELETE',
		path: '/v2/cash_flow_targets',
		query: ['scenario_id', 'category_id', 'year', 'month'],
		riskLevel: 'destructive',
		description:
			'Delete the planned amount of one category in one month. Without scenario_id it is the one of the main scenario.',
		empty: true,
	},
	'payees.verify': {
		method: 'POST',
		path: '/v2/sepa/verify_payee',
		query: [],
		riskLevel: 'read',
		description:
			'Check whether a name belongs to an IBAN, before a transfer. The reply has the proof_token that sepaTransfers.create needs, valid for 23 hours, also when the name does not match. When the bank of the payee does not answer, the match_result is NAME_NOT_CHECKED: the token works, but nobody checked the name. Qonto limits checks without a transfer after them.',
		scope: 'payment.write',
	},
	'payees.verifyMany': {
		method: 'POST',
		path: '/v2/sepa/bulk_verify_payee',
		query: [],
		riskLevel: 'read',
		description:
			'Check up to 400 names and IBANs before a bulk transfer. The proof_token works only for exactly these IBANs. Read the result of each one: with an error_code the name was not checked.',
		scope: 'payment.write',
	},
	'sepaTransfers.list': {
		method: 'GET',
		path: '/v2/sepa/transfers',
		query: [
			'page',
			'per_page',
			'status',
			'updated_at_from',
			'updated_at_to',
			'scheduled_date_from',
			'scheduled_date_to',
			'beneficiary_ids',
			'sort_by',
			'ids',
			'recurring_transfer_ids',
		],
		riskLevel: 'read',
		description: 'List the SEPA transfers with their status.',
		lists: 'brackets',
	},
	'sepaTransfers.get': {
		method: 'GET',
		path: '/v2/sepa/transfers/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one SEPA transfer with its status.',
	},
	'sepaTransfers.create': {
		method: 'POST',
		path: '/v2/sepa/transfers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send money by SEPA transfer. Run payees.verify first. It goes out at once as an instant transfer unless you set scheduled_date. Above EUR 5,000, or 10,000 to a trusted payee, and above the limits of 24 hours it goes as a normal one. A transfer of more than EUR 30,000 needs attachment_ids. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. When the beneficiary is trusted, Qonto asks nobody, and this approval is the only check. Only settled means paid. Read it again with sepaTransfers.get. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at sepaTransfers.list first. The plugin compares what that reply shows with your request, but not the attachments, which it does not show.',
		headers: {
			'X-Qonto-Idempotency-Key': 'idempotency_key',
			'X-Qonto-Sca-Session-Token': 'sca_session_token',
			'X-Qonto-2fa-Preference': 'sca_method',
		},
		sca: true,
		tells: ['transfer.id'],
		scope: 'payment.write',
	},
	'sepaTransfers.cancel': {
		method: 'POST',
		path: '/v2/sepa/transfers/{id}/cancel',
		query: [],
		riskLevel: 'destructive',
		description: 'Cancel a SEPA transfer that has not been processed yet.',
		empty: true,
		scope: 'payment.write',
	},
	'recurringTransfers.list': {
		method: 'GET',
		path: '/v2/sepa/recurring_transfers',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the SEPA transfers that repeat.',
	},
	'recurringTransfers.get': {
		method: 'GET',
		path: '/v2/sepa/recurring_transfers/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one SEPA transfer that repeats.',
	},
	'recurringTransfers.create': {
		method: 'POST',
		path: '/v2/sepa/recurring_transfers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set up a SEPA transfer that repeats. Run payees.verify first. A transfer of more than EUR 30,000 needs attachment_ids. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. When the beneficiary is trusted, Qonto asks nobody, and this approval is the only check. Only settled means paid: read each payment with sepaTransfers.list. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at recurringTransfers.list first. The plugin compares what that reply shows with your request, but not the attachments, which it does not show.',
		headers: {
			'X-Qonto-Idempotency-Key': 'idempotency_key',
			'X-Qonto-Sca-Session-Token': 'sca_session_token',
			'X-Qonto-2fa-Preference': 'sca_method',
		},
		sca: true,
		tells: ['recurring_transfer.id'],
		scope: 'payment.write',
	},
	'recurringTransfers.cancel': {
		method: 'POST',
		path: '/v2/sepa/recurring_transfers/{id}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop a SEPA transfer that repeats. No more payments are made.',
		empty: true,
		scope: 'payment.write',
	},
	'bulkTransfers.list': {
		method: 'GET',
		path: '/v2/sepa/bulk_transfers',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the bulk transfers.',
	},
	'bulkTransfers.get': {
		method: 'GET',
		path: '/v2/sepa/bulk_transfers/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read how far a bulk transfer is, with the result of each transfer in it.',
	},
	'bulkTransfers.create': {
		method: 'POST',
		path: '/v2/sepa/bulk_transfers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send up to 400 SEPA transfers in one go. Run payees.verifyMany first. Qonto works on them afterwards: read the outcome with bulkTransfers.get, since single transfers can fail. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. When all beneficiaries are trusted, Qonto asks nobody, and this approval is the only check. Only settled means paid: read each one with sepaTransfers.get. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at bulkTransfers.list first. The plugin compares what that reply shows with your request, but not the account, the payees, the amounts and the days, which it does not show. For a new batch give each transfer a new client_transfer_id: an earlier reply shows by it. To repeat the same batch, or to go on after a confirmation, keep the ids and the key as they were.',
		headers: {
			'X-Qonto-Idempotency-Key': 'idempotency_key',
			'X-Qonto-Sca-Session-Token': 'sca_session_token',
			'X-Qonto-2fa-Preference': 'sca_method',
		},
		sca: true,
		tells: ['bulk_transfer.id'],
		scope: 'payment.write',
	},
	'internalTransfers.create': {
		method: 'POST',
		path: '/v2/internal_transfers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move money between two business accounts of the company. The reply always says pending. Only a transaction with the status completed means that it went through: look for it with transactions.list. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at transactions.list first. The plugin compares what that reply shows with your request, but not the two accounts, which it does not show.',
		headers: { 'X-Qonto-Idempotency-Key': 'idempotency_key' },
		scope: 'internal_transfer.write',
		tells: ['internal_transfer.id'],
	},
	'beneficiaries.list': {
		method: 'GET',
		path: '/v2/sepa/beneficiaries',
		query: ['iban', 'status', 'trusted', 'page', 'per_page', 'sort_by'],
		riskLevel: 'read',
		description: 'List the saved SEPA beneficiaries.',
		lists: 'brackets',
	},
	'beneficiaries.get': {
		method: 'GET',
		path: '/v2/sepa/beneficiaries/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one SEPA beneficiary.',
	},
	'beneficiaries.create': {
		method: 'POST',
		path: '/v2/sepa/beneficiaries',
		query: [],
		riskLevel: 'destructive',
		description:
			'Save someone who can receive SEPA transfers. They are not trusted, so a transfer to them has to be confirmed. Only a person can trust someone, in the Qonto app. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at beneficiaries.list first. The plugin compares what that reply shows with your request.',
		headers: { 'X-Qonto-Idempotency-Key': 'idempotency_key' },
		scope: 'payment.write',
		tells: ['beneficiary.id'],
	},
	'beneficiaries.update': {
		method: 'PATCH',
		path: '/v2/sepa/beneficiaries/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name, email or tag of a SEPA beneficiary. The IBAN stays.',
		scope: 'payment.write',
		tells: ['beneficiary.id'],
	},
	'beneficiaries.untrust': {
		method: 'PATCH',
		path: '/v2/sepa/beneficiaries/untrust',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop trusting up to 400 beneficiaries. Transfers to them have to be confirmed again.',
		scope: 'payment.write',
		tells: ['beneficiaries'],
	},
	'beneficiaries.delete': {
		method: 'DELETE',
		path: '/v2/sepa/beneficiaries/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a SEPA beneficiary.',
		empty: true,
		scope: 'payment.write',
	},
	'international.getEligibility': {
		method: 'GET',
		path: '/v2/international/eligibility',
		query: [],
		riskLevel: 'read',
		description: 'Read whether the company can send money outside SEPA.',
	},
	'international.listCurrencies': {
		method: 'GET',
		path: '/v2/international/currencies',
		query: ['source'],
		riskLevel: 'read',
		description: 'List the currencies you can send to from a currency.',
	},
	'international.listBeneficiaries': {
		method: 'GET',
		path: '/v2/international/beneficiaries',
		query: ['currency', 'page', 'per_page'],
		riskLevel: 'read',
		description: 'List the saved beneficiaries outside SEPA for a currency.',
	},
	'international.listTransfers': {
		method: 'GET',
		path: '/v2/international/transfers',
		query: [
			'bank_account_id',
			'status',
			'updated_at_from',
			'updated_at_to',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description: 'List the transfers outside SEPA with their status.',
	},
	'international.getTransfer': {
		method: 'GET',
		path: '/v2/international/transfers/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one transfer outside SEPA with its status.',
	},
	'international.createQuote': {
		method: 'POST',
		path: '/v2/international/quotes',
		query: [],
		riskLevel: 'write',
		description:
			'Get the rate and the fees for a transfer outside SEPA. No money moves. Qonto calls this a beta.',
		scope: 'international_transfer.write',
		tells: ['quote.id'],
	},
	'international.getBeneficiaryRequirements': {
		method: 'POST',
		path: '/v2/international/beneficiaries/requirements',
		query: [],
		riskLevel: 'read',
		description:
			'Read which details a beneficiary outside SEPA needs for a quote. Call it again after you fill in some, since more can follow. Qonto calls this a beta.',
		scope: 'international_transfer.write',
	},
	'international.createBeneficiary': {
		method: 'POST',
		path: '/v2/international/beneficiaries',
		query: [],
		riskLevel: 'destructive',
		description:
			'Save someone outside SEPA who can receive money. Get the fields from international.getBeneficiaryRequirements. The reply can bring a new quote: use that one for the transfer. Qonto calls this a beta.',
		scope: 'international_transfer.write',
		tells: ['target_account_id', 'beneficiary', 'quote'],
	},
	'international.updateBeneficiary': {
		method: 'PUT',
		path: '/v2/international/beneficiaries/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the account details of a beneficiary outside SEPA. Send all of them. The reply can bring a new quote: use that one for the transfer. Qonto calls this a beta.',
		scope: 'international_transfer.write',
		tells: ['target_account_id', 'beneficiary', 'quote'],
	},
	'international.deleteBeneficiary': {
		method: 'DELETE',
		path: '/v2/international/beneficiaries/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a beneficiary outside SEPA.',
		empty: true,
		scope: 'international_transfer.write',
	},
	'international.getTransferRequirements': {
		method: 'POST',
		path: '/v2/international/transfers/requirements',
		query: [],
		riskLevel: 'read',
		description:
			'Read which details a transfer outside SEPA needs. Nothing is sent. Qonto calls this a beta.',
		scope: 'international_transfer.write',
	},
	'international.createTransfer': {
		method: 'POST',
		path: '/v2/international/transfers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send money outside SEPA with a quote. When the quote has run out, Qonto takes a new one by itself, and the rate and the fees may differ. So look at expired_at in the reply of international.createQuote, and make a new quote when it is over or close: the confirmation can take 15 minutes. When the company needs a second person for this amount, it is refused and has to be sent in the Qonto app. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. Only settled means paid. Read it again with international.getTransfer. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at international.listTransfers first. The plugin compares what that reply shows with your request, but not the quote, the account of the payee, the details and the attachments, which it does not show. One of the two amounts may differ, because a new quote can change it. Qonto calls this a beta.',
		headers: {
			'X-Qonto-Idempotency-Key': 'idempotency_key',
			'X-Qonto-Sca-Session-Token': 'sca_session_token',
			'X-Qonto-2fa-Preference': 'sca_method',
		},
		sca: true,
		tells: ['transfer.id'],
		scope: 'international_transfer.write',
	},
	'requests.list': {
		method: 'GET',
		path: '/v2/requests',
		query: [
			'status',
			'request_type',
			'created_at_from',
			'processed_at_from',
			'sort_by',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'List the requests for transfers and cards that wait for an approval or had one. A person approves them in the Qonto app.',
		lists: 'brackets',
	},
	'requests.decline': {
		method: 'POST',
		path: '/v2/requests/{request_type}/{id}/decline',
		query: [],
		riskLevel: 'destructive',
		description:
			'Decline a request, with a note that says why. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at requests.list first. The plugin compares what that reply shows with your request.',
		headers: { 'X-Qonto-Idempotency-Key': 'idempotency_key' },
		scope: 'request_review.write',
		tells: ['request_virtual_card'],
	},
	'requests.createTransfer': {
		method: 'POST',
		path: '/v2/requests/transfers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask a colleague to approve a transfer. The money goes out once they do, in the Qonto app. This is also the way when sepaTransfers.create says a second person has to approve. Only settled means paid: read it with sepaTransfers.list. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at requests.list first. The plugin compares what that reply shows with your request, but not the two IBANs, which it does not show.',
		headers: { 'X-Qonto-Idempotency-Key': 'idempotency_key' },
		tells: ['request_transfer.id'],
	},
	'requests.createTransfers': {
		method: 'POST',
		path: '/v2/requests/multi_transfers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask a colleague to approve up to 400 transfers in one request. Each one of EUR 30,000 or more needs attachment_ids. Only settled means paid: read each one with sepaTransfers.list. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at requests.list first. The plugin compares what that reply shows with your request, but not the IBANs and the attachments, which it does not show.',
		headers: { 'X-Qonto-Idempotency-Key': 'idempotency_key' },
		tells: ['request_multi_transfer.id'],
	},
	'requests.createFlashCard': {
		method: 'POST',
		path: '/v2/requests/flash_cards',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask a colleague for a flash card: a card with a budget in EUR and a last day. Qonto calls this a beta.',
		scope: 'request_cards.write',
		tells: ['request_flash_card.id'],
	},
	'requests.createVirtualCard': {
		method: 'POST',
		path: '/v2/requests/virtual_cards',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask a colleague for a virtual card with a monthly limit in EUR. Qonto calls this a beta.',
		scope: 'request_cards.write',
		tells: ['request_virtual_card.id'],
	},
	'cards.list': {
		method: 'GET',
		path: '/v2/cards',
		query: [
			'query',
			'page',
			'per_page',
			'sort_by',
			'holder_ids',
			'statuses',
			'bank_account_ids',
			'card_levels',
			'ids',
		],
		riskLevel: 'read',
		description:
			'List the cards the signed-in person may see, with their limits and what was spent. Only the last digits show. Qonto calls this a beta.',
		lists: 'brackets',
	},
	'cards.listAppearances': {
		method: 'GET',
		path: '/v2/cards/appearances',
		query: [],
		riskLevel: 'read',
		description: 'List the card designs. Qonto calls this a beta.',
	},
	'cards.create': {
		method: 'POST',
		path: '/v2/cards',
		query: [],
		riskLevel: 'destructive',
		description:
			'Order a card. Limits are in whole EUR. card_level says which kind: standard, plus or metal are plastic or metal cards that are shipped and can cost money. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at cards.list first. The plugin compares what that reply shows with your request, but not the address and the switch of the monthly limit, which it does not show. Qonto calls this a beta.',
		headers: {
			'X-Qonto-Idempotency-Key': 'idempotency_key',
			'X-Qonto-Sca-Session-Token': 'sca_session_token',
			'X-Qonto-2fa-Preference': 'sca_method',
		},
		sca: true,
		tells: ['card.id'],
		scope: 'card.write',
	},
	'cards.createMany': {
		method: 'POST',
		path: '/v2/cards_bulk',
		query: [],
		riskLevel: 'destructive',
		description:
			'Order up to 50 cards in one go. The reply has a card or an error for each, in the same order. There is no idempotency_key here: sending it again orders every card again, so look at cards.list first. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. Qonto calls this a beta.',
		headers: {
			'X-Qonto-Sca-Session-Token': 'sca_session_token',
			'X-Qonto-2fa-Preference': 'sca_method',
		},
		sca: true,
		tells: ['cards'],
		scope: 'card.write',
	},
	'cards.lock': {
		method: 'PUT',
		path: '/v2/cards/{id}/lock',
		query: [],
		riskLevel: 'destructive',
		description: 'Lock a card. It stops working until cards.unlock.',
		scope: 'card.write',
		tells: ['card.id'],
	},
	'cards.unlock': {
		method: 'PUT',
		path: '/v2/cards/{id}/unlock',
		query: [],
		riskLevel: 'destructive',
		description:
			'Unlock a card, so it works again. Only for owners and admins.',
		scope: 'card.write',
		tells: ['card.id'],
	},
	'cards.discard': {
		method: 'PUT',
		path: '/v2/cards/{id}/discard',
		query: [],
		riskLevel: 'destructive',
		description: 'Block a card for good.',
		scope: 'card.write',
		tells: ['card.id'],
	},
	'cards.reportLost': {
		method: 'PUT',
		path: '/v2/cards/{id}/lost',
		query: [],
		riskLevel: 'destructive',
		description:
			'Report a plastic or metal card as lost. It is blocked for good.',
		scope: 'card.write',
		tells: ['card.id'],
	},
	'cards.reportStolen': {
		method: 'PUT',
		path: '/v2/cards/{id}/stolen',
		query: [],
		riskLevel: 'destructive',
		description:
			'Report a plastic or metal card as stolen. It is blocked for good.',
		scope: 'card.write',
		tells: ['card.id'],
	},
	'cards.rename': {
		method: 'PATCH',
		path: '/v2/cards/{id}/nickname',
		query: [],
		riskLevel: 'write',
		description: 'Change the nickname of a card. Only for owners and admins.',
		scope: 'card.write',
		tells: ['card.id'],
	},
	'cards.updateLimits': {
		method: 'PATCH',
		path: '/v2/cards/{id}/limits',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change how much a card can spend, in whole EUR. The card changes at once. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next.',
		headers: {
			'X-Qonto-Sca-Session-Token': 'sca_session_token',
			'X-Qonto-2fa-Preference': 'sca_method',
		},
		sca: true,
		tells: ['card.id'],
		scope: 'card.write',
	},
	'cards.updateOptions': {
		method: 'PATCH',
		path: '/v2/cards/{id}/options',
		query: [],
		riskLevel: 'destructive',
		description:
			'Say whether a card can take out cash, pay contactless, pay online and pay outside France. Send all four. The card changes at once.',
		scope: 'card.write',
		tells: ['card.id'],
	},
	'cards.updateRestrictions': {
		method: 'PATCH',
		path: '/v2/cards/{id}/restrictions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Say on which days and in which kinds of shops a card works. An empty categories list allows every kind. The card changes at once.',
		scope: 'card.write',
		tells: ['card.id'],
	},
	'paymentLinks.list': {
		method: 'GET',
		path: '/v2/payment_links',
		query: ['page', 'per_page', 'status', 'sort_by'],
		riskLevel: 'read',
		description: 'List the payment links with their status.',
		lists: 'brackets',
	},
	'paymentLinks.get': {
		method: 'GET',
		path: '/v2/payment_links/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one payment link.',
	},
	'paymentLinks.listPayments': {
		method: 'GET',
		path: '/v2/payment_links/{id}/payments',
		query: ['page', 'per_page', 'status', 'sort_by'],
		riskLevel: 'read',
		description: 'List the payments made with a payment link.',
		lists: 'brackets',
	},
	'paymentLinks.listMethods': {
		method: 'GET',
		path: '/v2/payment_links/payment_methods',
		query: ['amount', 'currency', 'locale'],
		riskLevel: 'read',
		description:
			'List the payment methods a payment link can offer for an amount.',
	},
	'paymentLinks.getStatus': {
		method: 'GET',
		path: '/v2/payment_links/organizations/me',
		query: [],
		riskLevel: 'read',
		description: 'Read whether the company can use payment links.',
	},
	'paymentLinks.create': {
		method: 'POST',
		path: '/v2/payment_links',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a link that anyone can pay with, for items or for one invoice. Amounts are in EUR.',
		tells: ['payment_link.id'],
	},
	'paymentLinks.deactivate': {
		method: 'PATCH',
		path: '/v2/payment_links/{id}/deactivate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Switch a payment link off. Nobody can pay with it any more. The reply can still show the old state: read it again.',
		tells: ['id'],
	},
	'terminals.list': {
		method: 'GET',
		path: '/v2/terminals',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the card terminals.',
	},
	'terminals.getPayment': {
		method: 'GET',
		path: '/v2/terminal_payments/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read a payment on a card terminal.',
	},
	'terminals.createPayment': {
		method: 'POST',
		path: '/v2/terminals/{id}/payment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask for a card payment on a terminal, from EUR 0.10 to 100,000. The terminal has to be on and online. The answer comes before the payment: read it with terminals.getPayment. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again. No operation lists the payments of a terminal, and terminals.getPayment needs the ID from the reply. When the reply is lost, ask a person to look at the terminal or in the Qonto app first. The plugin compares what that reply shows with your request.',
		headers: { 'X-Qonto-Idempotency-Key': 'idempotency_key' },
		scope: 'terminal.write',
		tells: ['terminal_payment.id'],
	},
	'directDebitMandates.list': {
		method: 'GET',
		path: '/v2/sepa/direct_debit_mandates',
		query: ['page', 'per_page', 'client_id'],
		riskLevel: 'read',
		description:
			'List the SEPA direct debit mandates of the clients. Links that open without a sign-in are left out.',
		hide: ['direct_debit_mandates.*.sign_url'],
	},
	'directDebitMandates.get': {
		method: 'GET',
		path: '/v2/sepa/direct_debit_mandates/{direct_debit_mandate_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one mandate. The link to sign it is left out: see directDebitMandates.revealSignUrl.',
		hide: ['direct_debit_mandate.sign_url'],
	},
	'directDebitMandates.revealSignUrl': {
		method: 'GET',
		path: '/v2/sepa/direct_debit_mandates/{direct_debit_mandate_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Read one mandate with the link to sign it. Whoever has the link can sign for the client.',
		tells: ['direct_debit_mandate.id'],
	},
	'directDebitMandates.create': {
		method: 'POST',
		path: '/v2/sepa/direct_debit_mandates',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask a client for permission to debit their account by SEPA. The reply has the link to sign it, and send_mandate_signature_email emails it to them. It debits nothing and plans nothing: payment_info is only shown to the client when they sign. Use directDebitSubscriptions.create to collect.',
		scope: 'sepa_direct_debit.write',
		tells: ['direct_debit_mandate.id'],
	},
	'directDebitMandates.cancel': {
		method: 'POST',
		path: '/v2/sepa/direct_debit_mandates/{direct_debit_mandate_id}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancel a mandate. The client cannot be debited with it any more. The reply can still show the old state: read it again.',
		hide: ['sign_url', 'direct_debit_mandate.sign_url'],
		tells: ['direct_debit_mandate', 'id'],
		mayBeEmpty: true,
		scope: 'sepa_direct_debit.write',
	},
	'directDebitSubscriptions.list': {
		method: 'GET',
		path: '/v2/sepa/direct_debit_subscriptions',
		query: ['page', 'per_page', 'status', 'sort_by'],
		riskLevel: 'read',
		description:
			'List the planned SEPA direct debits. Links that open without a sign-in are left out.',
		hide: ['direct_debit_subscriptions.*.sign_url'],
		lists: 'brackets',
	},
	'directDebitSubscriptions.get': {
		method: 'GET',
		path: '/v2/sepa/direct_debit_subscriptions/{direct_debit_subscription_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one planned direct debit. The link to sign its mandate is left out: see directDebitMandates.revealSignUrl.',
		hide: ['direct_debit_subscription.sign_url'],
	},
	'directDebitSubscriptions.create': {
		method: 'POST',
		path: '/v2/sepa/direct_debit_subscriptions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Debit a client once or again and again by SEPA. Without direct_debit_mandate_id Qonto makes a new mandate that the client has to sign first. schedule_total_collection_count is required: null collects without an end.',
		scope: 'sepa_direct_debit.write',
		tells: ['direct_debit_subscription.id'],
	},
	'directDebitSubscriptions.cancel': {
		method: 'POST',
		path: '/v2/sepa/direct_debit_subscriptions/{direct_debit_subscription_id}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop a planned direct debit. Collections that are at the bank of the client already still go through. The reply can still show the old state: read it again.',
		hide: ['direct_debit_subscription.sign_url'],
		scope: 'sepa_direct_debit.write',
		tells: ['direct_debit_subscription.id'],
	},
	'directDebitCollections.list': {
		method: 'GET',
		path: '/v2/sepa/direct_debit_collections',
		query: ['direct_debit_subscription_id', 'page', 'per_page', 'sort_by'],
		riskLevel: 'read',
		description:
			'List the single collections of the direct debits with their status.',
	},
	'directDebitCollections.get': {
		method: 'GET',
		path: '/v2/sepa/direct_debit_collections/{direct_debit_collection_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one collection with its status.',
	},
	'clients.list': {
		method: 'GET',
		path: '/v2/clients',
		query: [
			'updated_at_from',
			'updated_at_to',
			'page',
			'per_page',
			'sort_by',
			'name',
			'email',
			'vat_number',
			'tax_identification_number',
		],
		riskLevel: 'read',
		description:
			'List the clients, or find them by name, email, VAT or tax number. The name also matches in part.',
		rename: {
			name: 'filter[name]',
			email: 'filter[email]',
			vat_number: 'filter[vat_number]',
			tax_identification_number: 'filter[tax_identification_number]',
			updated_at_from: 'filter[updated_at_from]',
			updated_at_to: 'filter[updated_at_to]',
		},
	},
	'clients.get': {
		method: 'GET',
		path: '/v2/clients/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one client.',
	},
	'clients.create': {
		method: 'POST',
		path: '/v2/clients',
		query: [],
		riskLevel: 'write',
		description:
			'Create a client. Qonto does not check for doubles, so look with clients.list first. An invoice also needs currency, locale and billing_address.',
		tells: ['client'],
	},
	'clients.update': {
		method: 'PATCH',
		path: '/v2/clients/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a client. Fields you leave out stay, also inside addresses and phone. null clears a field.',
		tells: ['client'],
	},
	'clients.delete': {
		method: 'DELETE',
		path: '/v2/clients/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a client for good. Their recurring invoices are canceled. Invoices that were issued stay.',
		empty: true,
	},
	'products.list': {
		method: 'GET',
		path: '/v2/products',
		query: ['page', 'per_page', 'sort_by', 'type'],
		riskLevel: 'read',
		description: 'List the products and services you invoice.',
		rename: { type: 'filter[type]' },
	},
	'products.get': {
		method: 'GET',
		path: '/v2/products/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one product.',
	},
	'products.create': {
		method: 'POST',
		path: '/v2/products',
		query: [],
		riskLevel: 'write',
		description: 'Create a product or service to use on invoices.',
		tells: ['product.id'],
	},
	'products.delete': {
		method: 'DELETE',
		path: '/v2/products/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a product for good.',
		empty: true,
	},
	'clientInvoices.list': {
		method: 'GET',
		path: '/v2/client_invoices',
		query: [
			'status',
			'created_at_from',
			'created_at_to',
			'updated_at_from',
			'updated_at_to',
			'due_date',
			'due_date_from',
			'due_date_to',
			'exclude_imported',
			'page',
			'per_page',
			'sort_by',
		],
		riskLevel: 'read',
		description:
			'List the client invoices. Imported ones are left out unless exclude_imported is false. Links that open without a sign-in are left out.',
		hide: ['client_invoices.*.invoice_url'],
		csv: ['status'],
		rename: {
			status: 'filter[status]',
			created_at_from: 'filter[created_at_from]',
			created_at_to: 'filter[created_at_to]',
			updated_at_from: 'filter[updated_at_from]',
			updated_at_to: 'filter[updated_at_to]',
			due_date: 'filter[due_date]',
			due_date_from: 'filter[due_date_from]',
			due_date_to: 'filter[due_date_to]',
		},
	},
	'clientInvoices.get': {
		method: 'GET',
		path: '/v2/client_invoices/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one client invoice. Links that open without a sign-in are left out. See clientInvoices.revealUrl.',
		hide: ['client_invoice.invoice_url'],
	},
	'clientInvoices.revealUrl': {
		method: 'GET',
		path: '/v2/client_invoices/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Read one client invoice with its public link. Anyone with the link can open the invoice for 180 days.',
		tells: ['client_invoice.id'],
	},
	'clientInvoices.createDraft': {
		method: 'POST',
		path: '/v2/client_invoices',
		query: [],
		riskLevel: 'write',
		description:
			'Create a client invoice as a draft. clientInvoices.finalize issues it. In manual numbering you also send the number.',
		fixed: { status: 'draft' },
		hide: ['client_invoice.invoice_url'],
		tells: ['client_invoice.id'],
	},
	'clientInvoices.issue': {
		method: 'POST',
		path: '/v2/client_invoices',
		query: [],
		riskLevel: 'destructive',
		description:
			"Create a client invoice and issue it. An issued invoice can only be canceled or credited. To email it, use clientInvoices.send. Italy: it goes to the tax exchange (SdI) unless report_einvoicing is false. payment_methods.direct_debit makes Qonto debit the client's bank account shortly after. That also needs the scope sepa_direct_debit.write. In manual numbering you also send the number.",
		fixed: { status: 'unpaid' },
		hide: ['client_invoice.invoice_url'],
		tells: ['client_invoice.id'],
	},
	'clientInvoices.updateDraft': {
		method: 'PATCH',
		path: '/v2/client_invoices/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a draft invoice. Send only what changes. items is one list: send every item you want to keep.',
		hide: ['client_invoice.invoice_url'],
		tells: ['client_invoice.id'],
	},
	'clientInvoices.finalize': {
		method: 'POST',
		path: '/v2/client_invoices/{id}/finalize',
		query: [],
		riskLevel: 'destructive',
		description:
			'Issue a draft invoice. It can only be canceled or credited afterwards. Italy: it goes to the tax exchange (SdI) unless report_einvoicing is false. With a direct debit mandate Qonto debits the client shortly after. That also needs the scope sepa_direct_debit.write.',
		hide: ['client_invoice.invoice_url'],
		tells: ['client_invoice.id'],
	},
	'clientInvoices.cancel': {
		method: 'POST',
		path: '/v2/client_invoices/{id}/mark_as_canceled',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancel an unpaid invoice that was made in Qonto. A direct debit goes on: stop it with directDebitSubscriptions.cancel. The reply can still show the old state: read it again.',
		hide: ['client_invoice.invoice_url'],
		tells: ['client_invoice.id'],
	},
	'clientInvoices.markAsPaid': {
		method: 'POST',
		path: '/v2/client_invoices/{id}/mark_as_paid',
		query: [],
		riskLevel: 'write',
		description:
			'Mark an invoice as paid, today unless you give paid_at. clientInvoices.unmarkAsPaid undoes it. A direct debit goes on: stop it with directDebitSubscriptions.cancel. The reply can still show the old state: read it again.',
		hide: ['client_invoice.invoice_url'],
		tells: ['client_invoice.id'],
	},
	'clientInvoices.unmarkAsPaid': {
		method: 'POST',
		path: '/v2/client_invoices/{id}/unmark_as_paid',
		query: [],
		riskLevel: 'write',
		description: 'Set a paid invoice back to unpaid.',
		hide: ['client_invoice.invoice_url'],
		tells: ['client_invoice.id'],
	},
	'clientInvoices.delete': {
		method: 'DELETE',
		path: '/v2/client_invoices/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a draft or an imported invoice.',
		empty: true,
	},
	'clientInvoices.send': {
		method: 'POST',
		path: '/v2/client_invoices/{id}/send',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email an invoice to the people in send_to. The signed-in person gets a copy unless copy_to_self is false.',
		empty: true,
	},
	'clientInvoices.sendByEinvoice': {
		method: 'POST',
		path: '/v2/client_invoices/{id}/send_by_einvoice',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send an invoice over the e-invoicing network. The client has to be reachable there: clients.get shows e_invoicing_reachable. Qonto accepts it first and sends it later: read einvoicing_lifecycle_events on the invoice for the outcome. Files that go with the invoice are not sent.',
		empty: true,
	},
	'clientInvoices.getUpload': {
		method: 'GET',
		path: '/v2/client_invoices/uploads/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read a file that was uploaded for an invoice or a quote.',
	},
	'eInvoicing.getSettings': {
		method: 'GET',
		path: '/v2/einvoicing/settings',
		query: [],
		riskLevel: 'read',
		description: 'Read whether the company can send and receive e-invoices.',
	},
	'invoicingSettings.get': {
		method: 'GET',
		path: '/v2/settings',
		query: [],
		riskLevel: 'read',
		description: 'Read how invoices, credit notes and quotes are numbered.',
	},
	'invoicingSettings.update': {
		method: 'PUT',
		path: '/v2/settings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change how every later invoice, credit note and quote is numbered, or whether invoices show the expected payment date. In manual mode you send each number yourself.',
		tells: ['settings'],
	},
	'creditNotes.list': {
		method: 'GET',
		path: '/v2/credit_notes',
		query: ['created_at_from', 'created_at_to', 'page', 'per_page', 'sort_by'],
		riskLevel: 'read',
		description:
			'List the credit notes. Links that open without a sign-in are left out.',
		hide: ['credit_notes.*.credit_note_url'],
		rename: {
			created_at_from: 'filter[created_at_from]',
			created_at_to: 'filter[created_at_to]',
		},
	},
	'creditNotes.get': {
		method: 'GET',
		path: '/v2/credit_notes/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one credit note. Links that open without a sign-in are left out.',
		hide: ['credit_note.credit_note_url'],
	},
	'creditNotes.create': {
		method: 'POST',
		path: '/v2/credit_notes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Issue a credit note for an invoice. Quantities are negative. When it covers the whole invoice, the invoice is canceled. In manual numbering you also send the number.',
		hide: ['credit_note.credit_note_url'],
		tells: ['credit_note.id'],
	},
	'creditNotes.send': {
		method: 'POST',
		path: '/v2/credit_notes/{id}/send',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email a credit note to the people in send_to. The signed-in person gets a copy unless copy_to_self is false.',
		empty: true,
	},
	'quotes.list': {
		method: 'GET',
		path: '/v2/quotes',
		query: [
			'status',
			'created_at_from',
			'created_at_to',
			'page',
			'per_page',
			'sort_by',
		],
		riskLevel: 'read',
		description:
			'List the quotes. Links that open without a sign-in are left out.',
		hide: ['quotes.*.quote_url', 'quotes.*.electronic_signature_url'],
		csv: ['status'],
		rename: {
			status: 'filter[status]',
			created_at_from: 'filter[created_at_from]',
			created_at_to: 'filter[created_at_to]',
		},
	},
	'quotes.get': {
		method: 'GET',
		path: '/v2/quotes/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one quote. Links that open without a sign-in are left out. See quotes.revealUrl.',
		hide: ['quote.quote_url', 'quote.electronic_signature_url'],
	},
	'quotes.revealUrl': {
		method: 'GET',
		path: '/v2/quotes/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Read one quote with its public link and the link to sign it. Whoever has the second one can sign for the client.',
		tells: ['quote.id'],
	},
	'quotes.create': {
		method: 'POST',
		path: '/v2/quotes',
		query: [],
		riskLevel: 'write',
		description:
			'Create a quote. To email it, use quotes.send. In manual numbering you also send the number.',
		hide: ['quote.quote_url', 'quote.electronic_signature_url'],
		tells: ['quote.id'],
	},
	'quotes.update': {
		method: 'PATCH',
		path: '/v2/quotes/{id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a quote. Send only what changes. items is one list: send every item you want to keep.',
		hide: ['quote.quote_url', 'quote.electronic_signature_url'],
		tells: ['quote.id'],
	},
	'quotes.delete': {
		method: 'DELETE',
		path: '/v2/quotes/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a quote.',
		empty: true,
	},
	'quotes.send': {
		method: 'POST',
		path: '/v2/quotes/{id}/send',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email a quote to the people in send_to. The signed-in person gets a copy unless copy_to_self is false.',
		empty: true,
	},
	'recurringInvoices.list': {
		method: 'GET',
		path: '/v2/recurring_invoices',
		query: [
			'status',
			'payment_method',
			'client_id',
			'next_invoice_date_from',
			'next_invoice_date_to',
			'invoice_id',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description: 'List the recurring invoices.',
		csv: ['status', 'payment_method', 'client_id', 'invoice_id'],
		rename: {
			status: 'filter[status]',
			payment_method: 'filter[payment_method]',
			client_id: 'filter[client_id]',
			next_invoice_date_from: 'filter[next_invoice_date_from]',
			next_invoice_date_to: 'filter[next_invoice_date_to]',
			invoice_id: 'filter[invoice_id]',
		},
	},
	'recurringInvoices.get': {
		method: 'GET',
		path: '/v2/recurring_invoices/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one recurring invoice.',
	},
	'recurringInvoices.create': {
		method: 'POST',
		path: '/v2/recurring_invoices',
		query: [],
		riskLevel: 'destructive',
		description:
			'Plan invoices that repeat. With invoice_status unpaid each one is issued and emailed to the client by itself. When start_date is today, the first invoice is made at once. An invoice with a direct debit also needs the scope sepa_direct_debit.write. Invoices have to be numbered automatically.',
		tells: ['recurring_invoice.id'],
	},
	'recurringInvoices.validate': {
		method: 'POST',
		path: '/v2/recurring_invoices/validate',
		query: [],
		riskLevel: 'read',
		description:
			'Check the fields of a recurring invoice. Nothing is saved, no invoice is made and no email is sent.',
		mayBeEmpty: true,
		empty: true,
	},
	'recurringInvoices.replace': {
		method: 'PUT',
		path: '/v2/recurring_invoices/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a recurring invoice. Read it first and send all of it: fields you leave out are cleared. A direct debit stays when you leave it out, and null ends it. When start_date is today, the first invoice is made at once. An invoice with a direct debit also needs the scope sepa_direct_debit.write.',
		tells: ['recurring_invoice.id'],
	},
	'recurringInvoices.suspend': {
		method: 'POST',
		path: '/v2/recurring_invoices/{id}/suspend',
		query: [],
		riskLevel: 'destructive',
		description:
			'Pause a recurring invoice. The invoices of that time are not made later. The reply can still show the old state: read it again.',
		tells: ['recurring_invoice.id'],
	},
	'recurringInvoices.reactivate': {
		method: 'POST',
		path: '/v2/recurring_invoices/{id}/reactivate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Start a paused recurring invoice again from its next date. With a mandate the direct debits start again too.',
		tells: ['recurring_invoice.id'],
	},
	'recurringInvoices.cancel': {
		method: 'POST',
		path: '/v2/recurring_invoices/{id}/cancel',
		query: [],
		riskLevel: 'destructive',
		description:
			'End a recurring invoice for good. Invoices that were made stay. The reply can still show the old state: read it again.',
		tells: ['recurring_invoice.id'],
	},
	'reminders.list': {
		method: 'GET',
		path: '/v2/reminders',
		query: ['client_id', 'page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the payment reminders that Qonto emails to clients by itself.',
		csv: ['client_id'],
		rename: { client_id: 'filter[client_id]' },
	},
	'reminders.get': {
		method: 'GET',
		path: '/v2/reminders/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read the payment reminders of one client.',
	},
	'reminders.set': {
		method: 'POST',
		path: '/v2/reminders',
		query: [],
		riskLevel: 'destructive',
		description:
			'Let Qonto email a client before, on or after the due date of each unpaid invoice. It replaces the reminders the client has.',
		tells: ['reminder.id'],
	},
	'reminders.replace': {
		method: 'PUT',
		path: '/v2/reminders/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the reminders of a client. Rules you leave out are removed.',
		tells: ['reminder.id'],
	},
	'reminders.delete': {
		method: 'DELETE',
		path: '/v2/reminders/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete the payment reminders of a client.',
		empty: true,
	},
	'supplierInvoices.list': {
		method: 'GET',
		path: '/v2/supplier_invoices',
		query: [
			'status',
			'due_date',
			'attachment_id',
			'created_at_from',
			'created_at_to',
			'updated_at_from',
			'updated_at_to',
			'payment_date',
			'issue_date',
			'missing_data',
			'matched_transactions',
			'marked_as_read',
			'document_type',
			'approver_id',
			'exclude_credit_notes',
			'payable_amount',
			'ids',
			'supplier_id',
			'source',
			'attachment_category',
			'currency',
			'query',
			'query_fields',
			'page',
			'per_page',
			'sort_by',
		],
		riskLevel: 'read',
		description: 'List the supplier invoices, or search them.',
		lists: 'brackets',
		rename: {
			status: 'filter[status]',
			due_date: 'filter[due_date]',
			attachment_id: 'filter[attachment_id]',
			created_at_from: 'filter[created_at_from]',
			created_at_to: 'filter[created_at_to]',
			updated_at_from: 'filter[updated_at_from]',
			updated_at_to: 'filter[updated_at_to]',
			payment_date: 'filter[payment_date]',
			issue_date: 'filter[issue_date]',
			missing_data: 'filter[missing_data]',
			matched_transactions: 'filter[matched_transactions]',
			marked_as_read: 'filter[marked_as_read]',
			document_type: 'filter[document_type]',
			approver_id: 'filter[approver_id]',
			exclude_credit_notes: 'filter[exclude_credit_notes]',
			payable_amount: 'filter[payable_amount]',
			ids: 'filter[ids]',
			supplier_id: 'filter[supplier_id]',
			source: 'filter[source]',
			attachment_category: 'filter[attachment_category]',
			currency: 'filter[currency]',
		},
	},
	'supplierInvoices.get': {
		method: 'GET',
		path: '/v2/supplier_invoices/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one supplier invoice with its status, amounts and approvals.',
	},
	'supplierInvoices.markAsPaid': {
		method: 'POST',
		path: '/v2/supplier_invoices/{id}/mark_as_paid',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark a supplier invoice as paid, today unless you give payment_date. No money moves. Undoing it sets it back to to_review, so approvals start again. The reply can still show the old state: read it again.',
		tells: ['id'],
	},
	'supplierInvoices.unmarkAsPaid': {
		method: 'POST',
		path: '/v2/supplier_invoices/{id}/unmark_as_paid',
		query: [],
		riskLevel: 'destructive',
		description: 'Set a paid supplier invoice back to to_review.',
		tells: ['id'],
	},
	'supplierInvoices.reject': {
		method: 'POST',
		path: '/v2/supplier_invoices/{id}/reject',
		query: [],
		riskLevel: 'destructive',
		description:
			'Reject a supplier invoice. A French e-invoice needs declined_reason_code.',
		tells: ['id'],
	},
	'suppliers.search': {
		method: 'POST',
		path: '/v2/suppliers/search',
		query: [],
		riskLevel: 'read',
		description:
			'List the suppliers, or search them by name. Archived ones only show when you ask for that status. The IBAN and tax numbers are masked for people who may not see them.',
	},
	'suppliers.get': {
		method: 'GET',
		path: '/v2/suppliers/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one supplier. The IBAN and tax numbers are masked for people who may not see them.',
	},
	'suppliers.create': {
		method: 'POST',
		path: '/v2/suppliers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a supplier. One with the same name and IBAN is returned instead of a second one. An IBAN you give here is saved, and most likely filled in when somebody pays an invoice of this supplier, so check it with the user.',
		tells: ['supplier.id'],
	},
	'suppliers.replace': {
		method: 'PUT',
		path: '/v2/suppliers/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the details of a supplier, bank account included. Read it first and send all of it: fields you leave out are cleared, and a masked value is refused.',
		tells: ['supplier.id'],
	},
	'webhookSubscriptions.list': {
		method: 'GET',
		path: '/v2/webhook_subscriptions',
		query: ['per_page', 'page'],
		riskLevel: 'read',
		description: 'List the webhooks. Only the host of each address shows.',
		maskUrls: ['subscriptions.*.callback_url'],
	},
	'webhookSubscriptions.get': {
		method: 'GET',
		path: '/v2/webhook_subscriptions/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one webhook. Only the host of its address shows.',
		maskUrls: ['callback_url'],
	},
	'webhookSubscriptions.create': {
		method: 'POST',
		path: '/v2/webhook_subscriptions',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send events of the company to an address of yours. The reply shows the secret that signs them, this once.',
		maskUrls: ['callback_url'],
		tells: ['id'],
	},
	'webhookSubscriptions.replace': {
		method: 'PUT',
		path: '/v2/webhook_subscriptions/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the address and the events of a webhook. Events you leave out stop.',
		maskUrls: ['callback_url'],
		tells: ['id'],
	},
	'webhookSubscriptions.delete': {
		method: 'DELETE',
		path: '/v2/webhook_subscriptions/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook. Its events stop at once.',
		empty: true,
	},
} as const satisfies Record<string, Route>;
