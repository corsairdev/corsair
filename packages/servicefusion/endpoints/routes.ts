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
	/** A finished change answers with at least one of these fields, by path. */
	tells?: readonly string[];
	/** An empty list is an answer here: there was nothing to change. */
	noneIsDone?: true;
	/** A field of a 200 that says that it went wrong, when it is filled or has this value. */
	fault?: Readonly<{
		field: string;
		is?: string | boolean;
		say: string;
		status?: number;
	}>;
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
		path: '/me',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read who this connection acts for.',
		csv: ['fields'],
	},
	'customers.list': {
		method: 'GET',
		path: '/customers',
		query: [
			'page',
			'per_page',
			'fields',
			'expand',
			'sort',
			'name',
			'contact_first_name',
			'contact_last_name',
			'address',
			'city',
			'postal_code',
			'phone',
			'email',
			'tags',
			'last_serviced_date_lte',
			'last_serviced_date_gte',
			'agreement_date_effective_lte',
			'agreement_date_effective_gte',
			'agreement_date_expires_lte',
			'agreement_date_expires_gte',
		],
		riskLevel: 'read',
		description:
			'List the customers, or find them by name, address, phone, email, tag or date. More comes with it when you name it in expand.',
		csv: ['fields', 'expand', 'sort'],
		rename: {
			per_page: 'per-page',
			name: 'filters[name]',
			contact_first_name: 'filters[contact_first_name]',
			contact_last_name: 'filters[contact_last_name]',
			address: 'filters[address]',
			city: 'filters[city]',
			postal_code: 'filters[postal_code]',
			phone: 'filters[phone]',
			email: 'filters[email]',
			tags: 'filters[tags]',
			last_serviced_date_lte: 'filters[last_serviced_date][lte]',
			last_serviced_date_gte: 'filters[last_serviced_date][gte]',
			agreement_date_effective_lte: 'filters[agreement_date_effective][lte]',
			agreement_date_effective_gte: 'filters[agreement_date_effective][gte]',
			agreement_date_expires_lte: 'filters[agreement_date_expires][lte]',
			agreement_date_expires_gte: 'filters[agreement_date_expires][gte]',
		},
	},
	'customers.get': {
		method: 'GET',
		path: '/customers/{customer_id}',
		query: ['fields', 'expand'],
		riskLevel: 'read',
		description:
			'Read one customer. More comes with it when you name it in expand.',
		csv: ['fields', 'expand'],
	},
	'customers.create': {
		method: 'POST',
		path: '/customers',
		query: ['fields', 'expand'],
		riskLevel: 'write',
		description:
			'Create a customer with contacts and locations. Fields you leave out follow the company preferences or the parent customer. Service Fusion does not say that it looks for doubles, so search first. types_accepted names the emails that an address gets by itself later.',
		csv: ['fields', 'expand'],
		tells: ['id'],
	},
	'equipment.list': {
		method: 'GET',
		path: '/customers/{customer_id}/equipment',
		query: ['page', 'per_page', 'fields', 'expand', 'sort'],
		riskLevel: 'read',
		description:
			'List the equipment of a customer. More comes with it when you name it in expand.',
		csv: ['fields', 'expand', 'sort'],
		rename: { per_page: 'per-page' },
	},
	'equipment.get': {
		method: 'GET',
		path: '/customers/{customer_id}/equipment/{equipment_id}',
		query: ['fields', 'expand'],
		riskLevel: 'read',
		description:
			'Read one piece of equipment of a customer. More comes with it when you name it in expand.',
		csv: ['fields', 'expand'],
	},
	'jobs.list': {
		method: 'GET',
		path: '/jobs',
		query: [
			'page',
			'per_page',
			'fields',
			'expand',
			'sort',
			'status',
			'number',
			'po_number',
			'invoice_number',
			'customer_name',
			'parent_customer_name',
			'contact_first_name',
			'contact_last_name',
			'address',
			'city',
			'zip_code',
			'phone',
			'email',
			'category',
			'source',
			'start_date_lte',
			'start_date_gte',
			'end_date_lte',
			'end_date_gte',
			'updated_date_lte',
			'updated_date_gte',
			'closed_date_lte',
			'closed_date_gte',
		],
		riskLevel: 'read',
		description:
			'List the jobs, or find them by status, number, customer, address, category or date. More comes with it when you name it in expand. Links that open a work order or a payment page without a sign-in are left out.',
		hide: [
			'items.*.payments.*.transaction_token',
			'items.*.payments.*.authorization_code',
			'items.*.invoices.*.pay_online_url',
			'items.*.printable_work_order.*.url',
		],
		csv: ['fields', 'expand', 'sort'],
		rename: {
			per_page: 'per-page',
			status: 'filters[status]',
			number: 'filters[number]',
			po_number: 'filters[po_number]',
			invoice_number: 'filters[invoice_number]',
			customer_name: 'filters[customer_name]',
			parent_customer_name: 'filters[parent_customer_name]',
			contact_first_name: 'filters[contact_first_name]',
			contact_last_name: 'filters[contact_last_name]',
			address: 'filters[address]',
			city: 'filters[city]',
			zip_code: 'filters[zip_code]',
			phone: 'filters[phone]',
			email: 'filters[email]',
			category: 'filters[category]',
			source: 'filters[source]',
			start_date_lte: 'filters[start_date][lte]',
			start_date_gte: 'filters[start_date][gte]',
			end_date_lte: 'filters[end_date][lte]',
			end_date_gte: 'filters[end_date][gte]',
			updated_date_lte: 'filters[updated_date][lte]',
			updated_date_gte: 'filters[updated_date][gte]',
			closed_date_lte: 'filters[closed_date][lte]',
			closed_date_gte: 'filters[closed_date][gte]',
		},
	},
	'jobs.get': {
		method: 'GET',
		path: '/jobs/{job_id}',
		query: ['fields', 'expand'],
		riskLevel: 'read',
		description:
			'Read one job. Visits, notes, products, labor and the rest come with it when you name them in expand. Links that open a work order or a payment page without a sign-in are left out.',
		hide: [
			'payments.*.transaction_token',
			'payments.*.authorization_code',
			'invoices.*.pay_online_url',
			'printable_work_order.*.url',
		],
		csv: ['fields', 'expand'],
	},
	'jobs.revealWorkOrderUrls': {
		method: 'GET',
		path: '/jobs/{job_id}?expand=printable_work_order',
		query: [],
		riskLevel: 'destructive',
		description:
			'Read one job with the links to its printable work order. Anyone with a link can open it.',
		hide: [
			'payments.*.transaction_token',
			'payments.*.authorization_code',
			'invoices.*.pay_online_url',
		],
		tells: ['id'],
	},
	'jobs.create': {
		method: 'POST',
		path: '/jobs',
		query: ['fields', 'expand'],
		riskLevel: 'destructive',
		description:
			'Create a job for a customer. customer_name takes the ID or the name of a saved customer. A contact that is not saved yet is added to the customer. Other charges that are set to be added by themselves are added when you leave out other_charges. A new job can reach the customer in three ways that the company sets up itself: a confirmation email, which can go to the technicians too; a text, call or email that belongs to the status of the job; and default reminders, which count from the start date. The API cannot change or delete a job afterwards.',
		hide: [
			'payments.*.transaction_token',
			'payments.*.authorization_code',
			'invoices.*.pay_online_url',
			'printable_work_order.*.url',
		],
		csv: ['fields', 'expand'],
		tells: ['id'],
	},
	'jobCategories.list': {
		method: 'GET',
		path: '/job-categories',
		query: ['page', 'per_page', 'fields', 'sort'],
		riskLevel: 'read',
		description: 'List the job categories.',
		csv: ['fields', 'sort'],
		rename: { per_page: 'per-page' },
	},
	'jobCategories.get': {
		method: 'GET',
		path: '/job-categories/{job_category_id}',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read one job category.',
		csv: ['fields'],
	},
	'jobStatuses.list': {
		method: 'GET',
		path: '/job-statuses',
		query: ['page', 'per_page', 'fields', 'sort'],
		riskLevel: 'read',
		description: 'List the statuses a job can have.',
		csv: ['fields', 'sort'],
		rename: { per_page: 'per-page' },
	},
	'jobStatuses.get': {
		method: 'GET',
		path: '/job-statuses/{job_status_id}',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read one job status.',
		csv: ['fields'],
	},
	'estimates.list': {
		method: 'GET',
		path: '/estimates',
		query: [
			'page',
			'per_page',
			'fields',
			'expand',
			'sort',
			'status',
			'number',
			'po_number',
			'customer_name',
			'parent_customer_name',
			'contact_first_name',
			'contact_last_name',
			'address',
			'city',
			'zip_code',
			'phone',
			'email',
			'category',
			'source',
			'start_date_lte',
			'start_date_gte',
			'end_date_lte',
			'end_date_gte',
			'requested_date_lte',
			'requested_date_gte',
		],
		riskLevel: 'read',
		description:
			'List the estimates, or find them by status, number, customer, address or date. More comes with it when you name it in expand. Links that open a work order or a payment page without a sign-in are left out.',
		hide: [
			'items.*.payments.*.transaction_token',
			'items.*.payments.*.authorization_code',
			'items.*.printable_work_order.*.url',
		],
		csv: ['fields', 'expand', 'sort'],
		rename: {
			per_page: 'per-page',
			status: 'filters[status]',
			number: 'filters[number]',
			po_number: 'filters[po_number]',
			customer_name: 'filters[customer_name]',
			parent_customer_name: 'filters[parent_customer_name]',
			contact_first_name: 'filters[contact_first_name]',
			contact_last_name: 'filters[contact_last_name]',
			address: 'filters[address]',
			city: 'filters[city]',
			zip_code: 'filters[zip_code]',
			phone: 'filters[phone]',
			email: 'filters[email]',
			category: 'filters[category]',
			source: 'filters[source]',
			start_date_lte: 'filters[start_date][lte]',
			start_date_gte: 'filters[start_date][gte]',
			end_date_lte: 'filters[end_date][lte]',
			end_date_gte: 'filters[end_date][gte]',
			requested_date_lte: 'filters[requested_date][lte]',
			requested_date_gte: 'filters[requested_date][gte]',
		},
	},
	'estimates.get': {
		method: 'GET',
		path: '/estimates/{estimate_id}',
		query: ['fields', 'expand'],
		riskLevel: 'read',
		description:
			'Read one estimate. More comes with it when you name it in expand. Links that open a work order or a payment page without a sign-in are left out.',
		hide: [
			'payments.*.transaction_token',
			'payments.*.authorization_code',
			'printable_work_order.*.url',
		],
		csv: ['fields', 'expand'],
	},
	'estimates.create': {
		method: 'POST',
		path: '/estimates',
		query: ['fields', 'expand'],
		riskLevel: 'write',
		description:
			'Create an estimate for a customer. customer_name takes the ID or the name of a saved customer. A contact that is not saved yet is added to the customer. Other charges that are set to be added by themselves are added when you leave out other_charges. Default reminders that the company set up go to the customer by themselves, counted from the start date.',
		hide: [
			'payments.*.transaction_token',
			'payments.*.authorization_code',
			'printable_work_order.*.url',
		],
		csv: ['fields', 'expand'],
		tells: ['id'],
	},
	'invoices.list': {
		method: 'GET',
		path: '/invoices',
		query: ['page', 'per_page', 'fields', 'sort'],
		riskLevel: 'read',
		description:
			'List the invoices. The page where the customer pays online is left out: see invoices.revealPayUrl.',
		hide: ['items.*.pay_online_url'],
		csv: ['fields', 'sort'],
		rename: { per_page: 'per-page' },
	},
	'invoices.get': {
		method: 'GET',
		path: '/invoices/{invoice_id}',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'Read one invoice. The page where the customer pays online is left out: see invoices.revealPayUrl.',
		hide: ['pay_online_url'],
		csv: ['fields'],
	},
	'invoices.revealPayUrl': {
		method: 'GET',
		path: '/invoices/{invoice_id}',
		query: ['fields'],
		riskLevel: 'destructive',
		description:
			'Read one invoice with the link where the customer pays online. Anyone with the link can open it.',
		csv: ['fields'],
		tells: ['id'],
	},
	'paymentTypes.list': {
		method: 'GET',
		path: '/payment-types',
		query: ['page', 'per_page', 'fields', 'sort'],
		riskLevel: 'read',
		description: 'List the ways to pay.',
		csv: ['fields', 'sort'],
		rename: { per_page: 'per-page' },
	},
	'paymentTypes.get': {
		method: 'GET',
		path: '/payment-types/{payment_type_id}',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read one way to pay.',
		csv: ['fields'],
	},
	'sources.list': {
		method: 'GET',
		path: '/sources',
		query: ['page', 'per_page', 'fields', 'sort'],
		riskLevel: 'read',
		description: 'List where jobs and customers come from, such as an ad.',
		csv: ['fields', 'sort'],
		rename: { per_page: 'per-page' },
	},
	'sources.get': {
		method: 'GET',
		path: '/sources/{source_id}',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read one source.',
		csv: ['fields'],
	},
	'techs.list': {
		method: 'GET',
		path: '/techs',
		query: [
			'page',
			'per_page',
			'fields',
			'sort',
			'first_name',
			'last_name',
			'email',
			'nickname_on_workorder',
			'nickname_on_dispatch',
		],
		riskLevel: 'read',
		description:
			'List the technicians, or find them by name, nickname or email.',
		csv: ['fields', 'sort'],
		rename: {
			per_page: 'per-page',
			first_name: 'filters[first_name]',
			last_name: 'filters[last_name]',
			email: 'filters[email]',
			nickname_on_workorder: 'filters[nickname_on_workorder]',
			nickname_on_dispatch: 'filters[nickname_on_dispatch]',
		},
	},
	'techs.get': {
		method: 'GET',
		path: '/techs/{tech_id}',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Read one technician.',
		csv: ['fields'],
	},
	'techs.listDepartments': {
		method: 'GET',
		path: '/techs/departments',
		query: [],
		riskLevel: 'read',
		description: 'List the departments of the technicians.',
	},
	'crews.list': {
		method: 'GET',
		path: '/crews',
		query: ['page', 'per_page', 'fields', 'expand', 'sort'],
		riskLevel: 'read',
		description:
			'List the crews. More comes with it when you name it in expand.',
		csv: ['fields', 'expand', 'sort'],
		rename: { per_page: 'per-page' },
	},
	'crews.get': {
		method: 'GET',
		path: '/crews/{crew_id}',
		query: ['fields', 'expand'],
		riskLevel: 'read',
		description:
			'Read one crew. More comes with it when you name it in expand.',
		csv: ['fields', 'expand'],
	},
	'calendarTasks.list': {
		method: 'GET',
		path: '/calendar-tasks',
		query: [
			'page',
			'per_page',
			'fields',
			'expand',
			'sort',
			'period_start_date',
			'period_end_date',
			'user_id',
		],
		riskLevel: 'read',
		description:
			'List the tasks in the calendar, for a period or for some people. More comes with it when you name it in expand.',
		csv: ['fields', 'expand', 'sort'],
		rename: {
			per_page: 'per-page',
			period_start_date: 'filters[period][start_date]',
			period_end_date: 'filters[period][end_date]',
			user_id: 'filters[user_id]',
		},
	},
	'calendarTasks.get': {
		method: 'GET',
		path: '/calendar-tasks/{calendar_task_id}',
		query: ['fields', 'expand'],
		riskLevel: 'read',
		description:
			'Read one task in the calendar. More comes with it when you name it in expand.',
		csv: ['fields', 'expand'],
	},
	'availability.list': {
		method: 'GET',
		path: '/availability',
		query: [
			'scope',
			'period_start_date',
			'period_end_date',
			'time_window_start_time',
			'time_window_end_time',
			'tech_ids',
			'crew_ids',
			'departments',
			'experience_level',
			'min_duration',
			'max_duration',
			'ignore_work_schedule',
			'sort',
			'page',
			'per_page',
		],
		riskLevel: 'read',
		description:
			'Find free time of technicians and crews, over 7 days at most. It needs the right to see workforce or crew management.',
		lists: 'brackets',
		csv: ['sort'],
		rename: {
			scope: 'filters[scope]',
			period_start_date: 'filters[period][start_date]',
			period_end_date: 'filters[period][end_date]',
			time_window_start_time: 'filters[time_window][start_time]',
			time_window_end_time: 'filters[time_window][end_time]',
			tech_ids: 'filters[tech_ids]',
			crew_ids: 'filters[crew_ids]',
			departments: 'filters[departments]',
			experience_level: 'filters[experience_level]',
			min_duration: 'filters[min_duration]',
			max_duration: 'filters[max_duration]',
			ignore_work_schedule: 'filters[ignore_work_schedule]',
		},
	},
} as const satisfies Record<string, Route>;
