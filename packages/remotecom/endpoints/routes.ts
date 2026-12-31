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
		path: '/v1/identity/current',
		query: [],
		riskLevel: 'read',
		description: 'Read which company and user this token belongs to.',
	},
	'companies.list': {
		method: 'GET',
		path: '/v1/companies',
		query: ['external_id'],
		riskLevel: 'read',
		description: 'List the companies the token can see.',
		hide: [
			'data.companies.*.bank_account_details',
			'companies.*.bank_account_details',
		],
	},
	'companies.get': {
		method: 'GET',
		path: '/v1/companies/{company_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read the company. Its bank details are left out.',
		hide: ['data.company.bank_account_details', 'company.bank_account_details'],
	},
	'companies.listLegalEntities': {
		method: 'GET',
		path: '/v1/companies/{company_id}/legal-entities',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the legal entities of the company.',
	},
	'companies.listActions': {
		method: 'GET',
		path: '/v1/companies/{company_id}/actions',
		query: [],
		riskLevel: 'read',
		description: 'List what waits for the company to act on.',
	},
	'companies.getComplianceProfile': {
		method: 'GET',
		path: '/v1/companies/{company_id}/compliance-profile',
		query: [],
		riskLevel: 'read',
		description: 'Read the compliance state of the company.',
	},
	'companies.listPayCodes': {
		method: 'GET',
		path: '/v1/companies/{company_id}/legal-entities/{legal_entity_id}/pay-codes',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the pay codes of a legal entity, for payItems.createMany.',
	},
	'departments.list': {
		method: 'GET',
		path: '/v1/company-departments',
		query: ['company_id', 'paginate', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'List the departments of the company.',
	},
	'departments.create': {
		method: 'POST',
		path: '/v1/company-departments',
		query: [],
		riskLevel: 'write',
		description: 'Create a department.',
	},
	'managers.list': {
		method: 'GET',
		path: '/v1/company-managers',
		query: ['company_id', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the people who manage the company in Remote, with their roles. Their user IDs are what approver_id takes.',
	},
	'managers.get': {
		method: 'GET',
		path: '/v1/company-managers/{user_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one company manager.',
	},
	'managers.invite': {
		method: 'POST',
		path: '/v1/company-managers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a person a manager of the company and email them an invitation. They get the rights of the role, and an admin has full access.',
	},
	'managers.delete': {
		method: 'DELETE',
		path: '/v1/company-managers/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove a company manager. They lose their access to Remote.',
	},
	'employments.list': {
		method: 'GET',
		path: '/v1/employments',
		query: [
			'company_id',
			'email',
			'name',
			'status',
			'employment_type',
			'employment_model',
			'short_id',
			'partner_external_id',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List the people who work for the company, as employees or contractors. Personal and login email addresses are left out. The email filter looks at the login address.',
		hide: [
			'data.employments.*.login_email',
			'data.employments.*.personal_email',
			'data.employments.*.work_address_details',
			'employments.*.login_email',
			'employments.*.personal_email',
			'employments.*.work_address_details',
		],
	},
	'employments.get': {
		method: 'GET',
		path: '/v1/employments/{employment_id}',
		query: ['exclude_files'],
		riskLevel: 'read',
		description:
			'Read one person: job, status, department, manager, dates and onboarding tasks. Personal and login email, salary, contract, bank details, home address, national IDs and emergency contact are left out: employments.reveal reads them.',
		hide: [
			'data.employment.login_email',
			'data.employment.personal_email',
			'data.employment.personal_details',
			'data.employment.bank_account_details',
			'data.employment.billing_address_details',
			'data.employment.address_details',
			'data.employment.emergency_contact_details',
			'data.employment.administrative_details',
			'data.employment.contract_details',
			'data.employment.contractor_rate',
			'data.employment.basic_information',
			'employment.login_email',
			'employment.personal_email',
			'employment.personal_details',
			'employment.bank_account_details',
			'employment.billing_address_details',
			'employment.address_details',
			'employment.emergency_contact_details',
			'employment.administrative_details',
			'employment.contract_details',
			'employment.contractor_rate',
			'employment.basic_information',
		],
	},
	'employments.reveal': {
		method: 'GET',
		path: '/v1/employments/{employment_id}',
		query: ['exclude_files'],
		riskLevel: 'destructive',
		description:
			'Read the whole record of one person, with salary, contract, bank account, home address, national and tax IDs and emergency contact. This is sensitive personal data: use it only when the task needs it.',
	},
	'employments.create': {
		method: 'POST',
		path: '/v1/employments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create an employment for a new hire. Remote starts the onboarding when you invite the person with employments.invite. The fields differ by country: read them with countries.getForm.',
		hide: [
			'data.employment.login_email',
			'data.employment.personal_email',
			'data.employment.personal_details',
			'data.employment.bank_account_details',
			'data.employment.billing_address_details',
			'data.employment.address_details',
			'data.employment.emergency_contact_details',
			'data.employment.administrative_details',
			'data.employment.contract_details',
			'data.employment.contractor_rate',
			'data.employment.basic_information',
			'employment.login_email',
			'employment.personal_email',
			'employment.personal_details',
			'employment.bank_account_details',
			'employment.billing_address_details',
			'employment.address_details',
			'employment.emergency_contact_details',
			'employment.administrative_details',
			'employment.contract_details',
			'employment.contractor_rate',
			'employment.basic_information',
		],
	},
	'employments.update': {
		method: 'PATCH',
		path: '/v1/employments/{employment_id}',
		query: ['skip_benefits'],
		riskLevel: 'destructive',
		description:
			'Change an employment. For an active person only the manager, home address, emergency contact, work email and reference codes can change. The salary of an active person changes with contractAmendments.create. The fields differ by country: read them with countries.getForm.',
		hide: [
			'data.employment.login_email',
			'data.employment.personal_email',
			'data.employment.personal_details',
			'data.employment.bank_account_details',
			'data.employment.billing_address_details',
			'data.employment.address_details',
			'data.employment.emergency_contact_details',
			'data.employment.administrative_details',
			'data.employment.contract_details',
			'data.employment.contractor_rate',
			'data.employment.basic_information',
			'employment.login_email',
			'employment.personal_email',
			'employment.personal_details',
			'employment.bank_account_details',
			'employment.billing_address_details',
			'employment.address_details',
			'employment.emergency_contact_details',
			'employment.administrative_details',
			'employment.contract_details',
			'employment.contractor_rate',
			'employment.basic_information',
		],
	},
	'employments.invite': {
		method: 'POST',
		path: '/v1/employments/{employment_id}/invite',
		query: [],
		riskLevel: 'destructive',
		description:
			'Email a new hire the invitation to sign up with Remote. Their contract and pricing plan have to be filled in first.',
	},
	'employments.cancelOnboarding': {
		method: 'POST',
		path: '/v1/cancel-onboarding/{employment_id}',
		query: ['async'],
		riskLevel: 'destructive',
		description:
			'Cancel the onboarding of a person who has not signed the contract yet.',
	},
	'employments.listOnboardingSteps': {
		method: 'GET',
		path: '/v1/employments/{employment_id}/onboarding-steps',
		query: [],
		riskLevel: 'read',
		description:
			'List the onboarding steps of a person and how far each one is.',
	},
	'employments.getJob': {
		method: 'GET',
		path: '/v1/employments/{employment_id}/job',
		query: [],
		riskLevel: 'read',
		description: 'Read the job of a person.',
	},
	'employments.listContractDocuments': {
		method: 'GET',
		path: '/v1/employments/{employment_id}/contract-documents',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the contract documents of a contractor and their signature status.',
	},
	'employments.listFiles': {
		method: 'GET',
		path: '/v1/employments/{employment_id}/files',
		query: ['type', 'sub_type', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'List the files of a person. files.download reads one.',
	},
	'employments.listContracts': {
		method: 'GET',
		path: '/v1/employment-contracts',
		query: ['employment_id', 'only_active'],
		riskLevel: 'read',
		description:
			'List the contracts of a person with their salary. Salaries are personal data: show them only to people who may see them.',
	},
	'employments.listCustomFields': {
		method: 'GET',
		path: '/v1/employments/{employment_id}/custom-fields',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the custom fields of a person with their values.',
	},
	'files.download': {
		method: 'GET',
		path: '/v1/files/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Download a file of a person as base64. It can hold personal data, such as an ID card.',
	},
	'customFields.list': {
		method: 'GET',
		path: '/v1/custom-fields',
		query: ['company_id', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'List the custom fields of the company.',
	},
	'customFields.setValue': {
		method: 'PATCH',
		path: '/v1/custom-fields/{custom_field_id}/values/{employment_id}',
		query: [],
		riskLevel: 'write',
		description: 'Set the value of a custom field for a person.',
	},
	'countries.list': {
		method: 'GET',
		path: '/v1/countries',
		query: [],
		riskLevel: 'read',
		description:
			'List the countries Remote supports, with the names of their forms.',
	},
	'countries.getForm': {
		method: 'GET',
		path: '/v1/countries/{country_code}/{form}',
		query: ['employment_id'],
		riskLevel: 'read',
		description:
			'Read which fields a form needs in a country, as a JSON Schema. form is a name such as employment_basic_information, contract_details or contract_amendment.',
	},
	'countries.listHolidays': {
		method: 'GET',
		path: '/v1/countries/{country_code}/holidays/{year}',
		query: ['country_subdivision_code'],
		riskLevel: 'read',
		description: 'List the public holidays of a country in a year.',
	},
	'helpArticles.get': {
		method: 'GET',
		path: '/v1/help-center-articles/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read an article of the Remote help center.',
	},
	'timeOff.list': {
		method: 'GET',
		path: '/v1/timeoff',
		query: [
			'employment_id',
			'timeoff_type',
			'status',
			'start_date',
			'end_date',
			'order',
			'sort_by',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List time off requests. The kind of leave can say something about health.',
	},
	'timeOff.get': {
		method: 'GET',
		path: '/v1/timeoff/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one time off request.',
	},
	'timeOff.listTypes': {
		method: 'GET',
		path: '/v1/timeoff/types',
		query: ['type'],
		riskLevel: 'read',
		description: 'List the kinds of time off.',
	},
	'timeOff.getPolicies': {
		method: 'GET',
		path: '/v1/leave-policies/details/{employment_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read the leave policies of a person.',
	},
	'timeOff.getBalances': {
		method: 'GET',
		path: '/v1/leave-policies/summary/{employment_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read how much leave a person has left.',
	},
	'timeOff.create': {
		method: 'POST',
		path: '/v1/timeoff',
		query: [],
		riskLevel: 'destructive',
		description:
			'Book time off for a person. It is approved at once, so nobody reviews it.',
	},
	'timeOff.update': {
		method: 'PATCH',
		path: '/v1/timeoff/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the dates or notes of a time off request. The person is off on other days then.',
	},
	'timeOff.approve': {
		method: 'POST',
		path: '/v1/timeoff/{timeoff_id}/approve',
		query: [],
		riskLevel: 'destructive',
		description: 'Approve a time off request.',
	},
	'timeOff.decline': {
		method: 'POST',
		path: '/v1/timeoff/{timeoff_id}/decline',
		query: [],
		riskLevel: 'destructive',
		description: 'Decline a time off request. The person can read the reason.',
	},
	'timeOff.cancel': {
		method: 'POST',
		path: '/v1/timeoff/{timeoff_id}/cancel',
		query: [],
		riskLevel: 'destructive',
		description: 'Cancel time off that was approved.',
	},
	'timeOff.approveCancellation': {
		method: 'POST',
		path: '/v1/timeoff/{timeoff_id}/cancel-request/approve',
		query: [],
		riskLevel: 'destructive',
		description: 'Agree that a person takes back their approved time off.',
	},
	'timeOff.declineCancellation': {
		method: 'POST',
		path: '/v1/timeoff/{timeoff_id}/cancel-request/decline',
		query: [],
		riskLevel: 'destructive',
		description: 'Refuse that a person takes back their approved time off.',
	},
	'timesheets.list': {
		method: 'GET',
		path: '/v1/timesheets',
		query: ['status', 'order', 'sort_by', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'List timesheets.',
	},
	'timesheets.get': {
		method: 'GET',
		path: '/v1/timesheets/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one timesheet. can_approve says whether it can be approved.',
	},
	'timesheets.approve': {
		method: 'POST',
		path: '/v1/timesheets/{timesheet_id}/approve',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve a timesheet. The hours go into the pay of the person.',
	},
	'timesheets.sendBack': {
		method: 'POST',
		path: '/v1/timesheets/{timesheet_id}/send-back',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send a timesheet back to the person to change it. They can read the reason.',
	},
	'expenses.list': {
		method: 'GET',
		path: '/v1/expenses',
		query: ['status', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'List expenses. Amounts are in cents.',
		csv: ['status'],
	},
	'expenses.get': {
		method: 'GET',
		path: '/v1/expenses/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one expense. Amounts are in cents.',
	},
	'expenses.listCategories': {
		method: 'GET',
		path: '/v1/expense-categories',
		query: ['employment_id', 'expense_id', 'include_parents', 'country_code'],
		riskLevel: 'read',
		description:
			'List the categories for expenses. Give an employment_id or a country_code.',
	},
	'expenses.downloadReceipt': {
		method: 'GET',
		path: '/v1/expenses/{expense_id}/receipts/{receipt_id}',
		query: [],
		riskLevel: 'read',
		description: 'Download a receipt of an expense as base64.',
		binary: true,
	},
	'expenses.create': {
		method: 'POST',
		path: '/v1/expenses',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record an expense for a person. It is approved at once, and Remote pays it back with the salary. Receipts have to be added in Remote. Amounts are in cents.',
	},
	'expenses.approve': {
		method: 'PATCH',
		path: '/v1/expenses/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Approve an expense. Remote pays it back to the person.',
	},
	'expenses.decline': {
		method: 'PATCH',
		path: '/v1/expenses/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Decline an expense. The person can read the reason.',
	},
	'incentives.list': {
		method: 'GET',
		path: '/v1/incentives',
		query: [
			'employment_id',
			'status',
			'recurring_incentive_id',
			'type',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List bonuses and other one-time payments. Amounts are in cents. Salaries are personal data: show them only to people who may see them.',
	},
	'incentives.get': {
		method: 'GET',
		path: '/v1/incentives/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one incentive. Amounts are in cents.',
	},
	'incentives.create': {
		method: 'POST',
		path: '/v1/incentives',
		query: [],
		riskLevel: 'destructive',
		description:
			'Pay a person a bonus, commission or other one-time amount. It is paid in the currency of the employment, in cents, with the next payroll after the effective date.',
	},
	'incentives.update': {
		method: 'PATCH',
		path: '/v1/incentives/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an incentive that is not paid yet. It is paid in the currency of the employment, in cents, with the next payroll after the effective date.',
	},
	'incentives.delete': {
		method: 'DELETE',
		path: '/v1/incentives/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an incentive that is not in payment or paid.',
	},
	'recurringIncentives.list': {
		method: 'GET',
		path: '/v1/incentives/recurring',
		query: ['status', 'type', 'note', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List allowances that are paid every month. Amounts are in cents. Salaries are personal data: show them only to people who may see them.',
	},
	'recurringIncentives.create': {
		method: 'POST',
		path: '/v1/incentives/recurring',
		query: [],
		riskLevel: 'destructive',
		description:
			'Pay a person an allowance every month. With duration_in_months null it has no end. It is paid in the currency of the employment, in cents, with the next payroll after the effective date.',
	},
	'recurringIncentives.delete': {
		method: 'DELETE',
		path: '/v1/incentives/recurring/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop a monthly allowance. Only payments that are still pending are deleted. The reply names the ones that go out anyway.',
	},
	'payItems.list': {
		method: 'GET',
		path: '/v1/pay-items',
		query: [
			'employment_slug',
			'legal_entity_id',
			'effective_from',
			'effective_to',
			'partner_external_id',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List pay items, the amounts that go into Global Payroll. What amount means depends on the pay code: cents, basis points, a count, hours or seconds. companies.listPayCodes says which. Salaries are personal data: show them only to people who may see them.',
	},
	'payItems.createMany': {
		method: 'POST',
		path: '/v1/pay-items/bulk',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add up to 500 pay items to Global Payroll. They change what people are paid. An item with a partner_external_id that exists already changes that item. A negative amount is a deduction. What amount means depends on the pay code: cents, basis points, a count, hours or seconds. companies.listPayCodes says which. The reply names the items that failed.',
	},
	'payItems.update': {
		method: 'PATCH',
		path: '/v1/pay-items/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a pay item, and so what a person is paid. A new amount or date gives it a new ID. What amount means depends on the pay code: cents, basis points, a count, hours or seconds. companies.listPayCodes says which.',
	},
	'payItems.delete': {
		method: 'DELETE',
		path: '/v1/pay-items/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a pay item, so it is not paid. Items in a payroll that is past its preparation stay.',
	},
	'payrollRuns.list': {
		method: 'GET',
		path: '/v1/payroll-runs',
		query: ['payroll_period', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the payroll runs of the company with their total cost in cents.',
	},
	'payrollRuns.get': {
		method: 'GET',
		path: '/v1/payroll-runs/{payroll_run_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one payroll run. Amounts are in cents.',
	},
	'payrollRuns.listEmployeeDetails': {
		method: 'GET',
		path: '/v1/payroll-runs/{payroll_run_id}/employee-details',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List salary, taxes, deductions and costs of each person in a payroll run. Amounts are in cents. Salaries are personal data: show them only to people who may see them.',
	},
	'payrollRuns.listCalendars': {
		method: 'GET',
		path: '/v1/payroll-calendars/{cycle}',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the payroll dates of a month, such as the last day for changes.',
	},
	'payslips.list': {
		method: 'GET',
		path: '/v1/payslips',
		query: [
			'employment_id',
			'start_date',
			'end_date',
			'expected_payout_start_date',
			'expected_payout_end_date',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List payslips with the net pay in cents. Salaries are personal data: show them only to people who may see them.',
	},
	'payslips.download': {
		method: 'GET',
		path: '/v1/payslips/{payslip_id}/download',
		query: [],
		riskLevel: 'read',
		description:
			'Download a payslip as base64. It shows salary, taxes and often a national ID or bank account. Salaries are personal data: show them only to people who may see them.',
		binary: true,
	},
	'billing.list': {
		method: 'GET',
		path: '/v1/billing-documents',
		query: ['period', 'type', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the invoices and credit notes from Remote to the company. Amounts are in cents.',
	},
	'billing.get': {
		method: 'GET',
		path: '/v1/billing-documents/{billing_document_id}',
		query: ['include_unrecognized_types'],
		riskLevel: 'read',
		description:
			'Read one invoice or credit note from Remote with its lines. Amounts are in cents.',
	},
	'billing.getBreakdown': {
		method: 'GET',
		path: '/v1/billing-documents/{billing_document_id}/breakdown',
		query: ['type'],
		riskLevel: 'read',
		description:
			'Read what an invoice from Remote is made of, person by person. Amounts are in cents. Salaries are personal data: show them only to people who may see them.',
	},
	'billing.download': {
		method: 'GET',
		path: '/v1/billing-documents/{billing_document_id}/pdf',
		query: [],
		riskLevel: 'read',
		description: 'Download an invoice from Remote as a PDF in base64.',
		binary: true,
	},
	'contractorInvoices.list': {
		method: 'GET',
		path: '/v1/contractor-invoices',
		query: [
			'status',
			'contractor_invoice_schedule_id',
			'employment_id',
			'date_from',
			'date_to',
			'due_date_from',
			'due_date_to',
			'approved_date_from',
			'approved_date_to',
			'paid_out_date_from',
			'paid_out_date_to',
			'sort_by',
			'order',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description: 'List the invoices of contractors. Amounts are in cents.',
	},
	'contractorInvoices.get': {
		method: 'GET',
		path: '/v1/contractor-invoices/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one invoice of a contractor. Amounts are in cents.',
	},
	'invoiceSchedules.list': {
		method: 'GET',
		path: '/v1/contractor-invoice-schedules',
		query: [
			'start_date_from',
			'start_date_to',
			'next_invoice_date_from',
			'next_invoice_date_to',
			'status',
			'employment_id',
			'periodicity',
			'currency',
			'sort_by',
			'order',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description:
			'List the schedules that make invoices for contractors. Amounts are in cents.',
	},
	'invoiceSchedules.get': {
		method: 'GET',
		path: '/v1/contractor-invoice-schedules/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one invoice schedule. Amounts are in cents.',
	},
	'invoiceSchedules.create': {
		method: 'POST',
		path: '/v1/contractor-invoice-schedules',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make invoices for contractors on a schedule, by itself, as often as nr_occurrences says. A schedule without an end has to be made in Remote. Amounts are in cents. The reply names the schedules that failed.',
	},
	'invoiceSchedules.update': {
		method: 'PATCH',
		path: '/v1/contractor-invoice-schedules/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an invoice schedule, or stop it with the status inactive. items replaces the lines. Amounts are in cents.',
	},
	'contractors.listRates': {
		method: 'GET',
		path: '/v1/contractors/employments/{employment_id}/rates',
		query: [],
		riskLevel: 'read',
		description:
			'Read the pay rate of a contractor. Salaries are personal data: show them only to people who may see them.',
	},
	'contractors.listCurrencies': {
		method: 'GET',
		path: '/v1/contractors/employments/{employment_id}/contractor-currencies',
		query: ['restrict_to_guaranteed_pay_out_currencies'],
		riskLevel: 'read',
		description: 'List the currencies a contractor can be paid in.',
	},
	'contractors.deactivate': {
		method: 'POST',
		path: '/v1/contractors/employments/{employment_id}/deactivate',
		query: [],
		riskLevel: 'destructive',
		description: 'Archive a contractor and turn off their account.',
	},
	'contractors.activate': {
		method: 'POST',
		path: '/v1/contractors/employments/{employment_id}/activate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Bring back a contractor who was deactivated, with their account and last contract.',
	},
	'contractorTerminations.list': {
		method: 'GET',
		path: '/v1/contractors/cor-termination-requests',
		query: ['employment_id', 'status', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'List the requests to end work with Contractors of Record.',
	},
	'contractorTerminations.create': {
		method: 'POST',
		path: '/v1/contractors/employments/{employment_id}/cor-termination-requests',
		query: [],
		riskLevel: 'destructive',
		description:
			'End the work of a Contractor of Record. The contractor gets a stop work order on the termination date, today if it is today.',
	},
	'projects.list': {
		method: 'GET',
		path: '/v1/projects',
		query: ['status', 'page', 'page_size'],
		riskLevel: 'read',
		description: 'List the projects of contractors.',
	},
	'projects.get': {
		method: 'GET',
		path: '/v1/projects/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one project with its team.',
	},
	'projects.create': {
		method: 'POST',
		path: '/v1/projects',
		query: [],
		riskLevel: 'write',
		description: 'Create a project for contractors.',
	},
	'projects.update': {
		method: 'PATCH',
		path: '/v1/projects/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a project. Fields you leave out stay, but lead_ids and team_member_ids replace the whole list, and an empty list removes everyone. Leads are user IDs, team members are employment IDs.',
	},
	'offboardings.list': {
		method: 'GET',
		path: '/v1/offboardings',
		query: ['employment_id', 'type', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the people who leave the company. Reasons that touch on health, family or union membership are left out.',
		hide: [
			'data.offboardings.*.risk_assessment_reasons',
			'data.offboardings.*.will_challenge_termination',
			'data.offboardings.*.will_challenge_termination_description',
			'offboardings.*.risk_assessment_reasons',
			'offboardings.*.will_challenge_termination',
			'offboardings.*.will_challenge_termination_description',
		],
	},
	'offboardings.get': {
		method: 'GET',
		path: '/v1/offboardings/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one offboarding. Reasons that touch on health, family or union membership are left out.',
		hide: [
			'data.offboarding.risk_assessment_reasons',
			'data.offboarding.will_challenge_termination',
			'data.offboarding.will_challenge_termination_description',
			'offboarding.risk_assessment_reasons',
			'offboarding.will_challenge_termination',
			'offboarding.will_challenge_termination_description',
		],
	},
	'offboardings.create': {
		method: 'POST',
		path: '/v1/offboardings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask Remote to end the employment of a person. Remote reviews the legal risk first, and advises not to tell the person before that. A person has to have made this decision, not an agent.',
		hide: [
			'data.offboarding.risk_assessment_reasons',
			'data.offboarding.will_challenge_termination',
			'data.offboarding.will_challenge_termination_description',
			'offboarding.risk_assessment_reasons',
			'offboarding.will_challenge_termination',
			'offboarding.will_challenge_termination_description',
		],
	},
	'resignations.get': {
		method: 'GET',
		path: '/v1/resignations/{offboarding_request_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read a resignation, with the notice period and whether a service charge is due.',
	},
	'resignations.answer': {
		method: 'PUT',
		path: '/v1/resignations/{offboarding_request_id}/validate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Answer the resignation of a person who already works for you. If resignations.get says that a service charge is due, accepting it can put that charge on the invoice.',
	},
	'resignations.answerBeforeStart': {
		method: 'PUT',
		path: '/v1/resignations/{offboarding_request_id}/validate',
		query: [],
		riskLevel: 'destructive',
		description: 'Answer the resignation of a person who has not started yet.',
	},
	'contractAmendments.list': {
		method: 'GET',
		path: '/v1/contract-amendments',
		query: ['employment_id', 'status', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the requests to change a contract. Salaries are personal data: show them only to people who may see them.',
	},
	'contractAmendments.get': {
		method: 'GET',
		path: '/v1/contract-amendments/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one request to change a contract. Salaries are personal data: show them only to people who may see them.',
	},
	'contractAmendments.getForm': {
		method: 'GET',
		path: '/v1/contract-amendments/schema',
		query: ['employment_id', 'country_code'],
		riskLevel: 'read',
		description:
			'Read which fields of a contract can change, as a JSON Schema.',
	},
	'contractAmendments.check': {
		method: 'POST',
		path: '/v1/contract-amendments/automatable',
		query: [],
		riskLevel: 'read',
		description:
			'Check whether a contract change would apply at once, without a review by Remote.',
	},
	'contractAmendments.create': {
		method: 'POST',
		path: '/v1/contract-amendments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the contract of a person, such as salary, hours or job title. Remote reviews it for employees of record. For Global Payroll nobody at Remote does, and it applies on its effective date, at once if that is today or earlier.',
	},
	'probation.extend': {
		method: 'POST',
		path: '/v1/probation-extensions',
		query: [],
		riskLevel: 'destructive',
		description: 'Ask for a longer probation period for a person.',
	},
	'probation.complete': {
		method: 'POST',
		path: '/v1/probation-completion-letter',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask Remote for the letter that says a person passed probation.',
	},
	'workAuthorizations.list': {
		method: 'GET',
		path: '/v1/work-authorization-requests',
		query: [
			'status',
			'employment_id',
			'employee_name',
			'order',
			'sort_by',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description: 'List the requests for a work authorization.',
	},
	'workAuthorizations.get': {
		method: 'GET',
		path: '/v1/work-authorization-requests/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one request for a work authorization.',
	},
	'travelLetters.list': {
		method: 'GET',
		path: '/v1/travel-letter-requests',
		query: [
			'status',
			'employment_id',
			'employee_name',
			'order',
			'sort_by',
			'page',
			'page_size',
		],
		riskLevel: 'read',
		description: 'List the requests for a travel letter.',
	},
	'travelLetters.get': {
		method: 'GET',
		path: '/v1/travel-letter-requests/{id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one request for a travel letter.',
	},
	'workAuthorizations.approve': {
		method: 'PATCH',
		path: '/v1/work-authorization-requests/{id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Approve a request for work authorization. Remote then works on it, which can cost money.',
	},
	'travelLetters.approve': {
		method: 'PATCH',
		path: '/v1/travel-letter-requests/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Approve a request for a travel letter and say who pays.',
	},
	'workAuthorizations.decline': {
		method: 'PATCH',
		path: '/v1/work-authorization-requests/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Decline a request for a work authorization.',
	},
	'travelLetters.decline': {
		method: 'PATCH',
		path: '/v1/travel-letter-requests/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Decline a request for a travel letter.',
	},
	'benefits.list': {
		method: 'GET',
		path: '/v1/benefit-offers',
		query: [],
		riskLevel: 'read',
		description:
			'List the benefits each person was offered or has, with their cost in cents.',
	},
	'benefits.listByCountry': {
		method: 'GET',
		path: '/v1/benefit-offers/country-summaries',
		query: [],
		riskLevel: 'read',
		description: 'List the benefits by country.',
	},
	'benefits.listRenewals': {
		method: 'GET',
		path: '/v1/benefit-renewal-requests',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the benefit plans that have to be renewed.',
	},
	'costCalculator.listCountries': {
		method: 'GET',
		path: '/v1/cost-calculator/countries',
		query: ['include_premium_benefits'],
		riskLevel: 'read',
		description:
			'List the countries and regions of the cost calculator with their region_slug.',
	},
	'costCalculator.estimate': {
		method: 'POST',
		path: '/v1/cost-calculator/estimation',
		query: [],
		riskLevel: 'read',
		description:
			'Calculate what it costs to employ someone in a country. Nothing is saved. Amounts are in cents.',
	},
	'currencies.convert': {
		method: 'POST',
		path: '/v1/currency-converter/effective',
		query: [],
		riskLevel: 'read',
		description: 'Convert an amount in cents with the rate Remote uses today.',
	},
	'webhookEndpoints.list': {
		method: 'GET',
		path: '/v1/companies/{company_id}/webhook-callbacks',
		query: [],
		riskLevel: 'read',
		description:
			'List the webhooks of the company. Signing keys are left out, and only the host of each address shows.',
		hide: ['data.*.signing_key'],
		maskUrls: ['data.*.url'],
	},
	'webhookEndpoints.create': {
		method: 'POST',
		path: '/v1/webhook-callbacks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send events to an address of yours. They say who is hired, off, paid or leaving. The reply shows the signing key.',
		maskUrls: ['data.webhook_callback.url'],
	},
	'webhookEndpoints.delete': {
		method: 'DELETE',
		path: '/v1/webhook-callbacks/{id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook. Events stop at once.',
	},
} as const satisfies Record<string, Route>;
