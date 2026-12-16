// Response bodies copied from ZeroBounce's docs (https://www.zerobounce.net/docs/)
// and, where marked, from the live API on 2026-12-09.

export const credits = { Credits: '2375323' };

export const usage = {
	total: 120,
	status_valid: 17,
	status_invalid: 69,
	status_catch_all: 9,
	status_do_not_mail: 16,
	status_spamtrap: 0,
	status_unknown: 6,
	sub_status_toxic: 0,
	sub_status_disposable: 1,
	sub_status_role_based: 1,
	sub_status_possible_trap: 0,
	sub_status_global_suppression: 14,
	sub_status_greylisted: 6,
	sub_status_mailbox_not_found: 12,
	sub_status_alias_address: 2,
	start_date: '1/1/2023',
	end_date: '1/30/2024',
};

export const validResult = {
	address: 'john.doe@zerobounce.net',
	status: 'valid',
	sub_status: '',
	free_email: false,
	catchall_domain: true,
	did_you_mean: null,
	account: 'johndoe',
	domain: 'zerobounce.net',
	domain_age_days: '3431',
	active_in_days: '30',
	active_first_seen: '2026-02-25',
	smtp_provider: 'g-suite',
	mx_found: 'true',
	mx_record: 'aspmx.l.google.com',
	firstname: 'dan',
	lastname: 'cotet',
	gender: 'male',
	country: null,
	region: null,
	city: null,
	zipcode: null,
	processed_at: '2026-06-18 07:05:00.033',
};

export const invalidResult = {
	address: 'invalid@example.com',
	status: 'invalid',
	sub_status: 'mailbox_not_found',
	free_email: false,
	did_you_mean: null,
	account: null,
	domain: null,
	domain_age_days: '9692',
	active_in_days: '365',
	active_first_seen: '2026-02-25',
	smtp_provider: 'example',
	mx_found: 'true',
	mx_record: 'mx.example.com',
	catchall_domain: false,
	firstname: 'zero',
	lastname: 'bounce',
	gender: 'male',
	country: null,
	region: null,
	city: null,
	zipcode: null,
	processed_at: '2020-09-17 17:43:11.830',
};

export const batch = { email_batch: [validResult, invalidResult], errors: [] };

export const batchRefused = {
	email_batch: [],
	errors: [
		{
			error: 'Invalid API Key or your account ran out of credits',
			email_address: 'all',
		},
	],
};

export const validateRefused = {
	error: 'Invalid API Key or your account ran out of credits',
};

export const score = { email: 'mark@gmail.com', score: 10 };

export const activityFound = {
	found: true,
	active_first_seen: '2026-05-19',
	active_in_days: '30',
};

export const emailFound = {
	email: 'john.doe@example.com',
	email_confidence: 'high',
	domain: 'example.com',
	company_name: 'Example Company LLC',
	did_you_mean: '',
	failure_reason: '',
};

export const domainFormats = {
	domain: 'example.com',
	company_name: 'Example Company LLC',
	format: 'first.last',
	confidence: 'high',
	did_you_mean: '',
	failure_reason: '',
	other_domain_formats: [
		{ format: 'first', confidence: 'high' },
		{ format: 'last.first', confidence: 'high' },
		{ format: 'lastfirst', confidence: 'high' },
	],
};

export const finderRefused = {
	Message: 'Invalid API key or your account ran out of credits',
};

export const filters = [
	{ rule: 'allow', target: 'email', value: 'test@example.com' },
	{ rule: 'block', target: 'domain', value: 'example.com' },
	{ rule: 'allow', target: 'mx', value: '*example.com' },
	{ rule: 'allow', target: 'tld', value: '.com' },
];

export const fileAccepted = {
	success: true,
	message: 'File Accepted',
	file_name: 'Your file name.csv',
	file_id: 'aaaaaaaa-zzzz-xxxx-yyyy-5003727fffff',
};

export const fileStatus = {
	success: true,
	file_id: 'aaaaaaaa-zzzz-xxxx-yyyy-5003727fffff',
	file_name: 'Your file name.csv',
	upload_date: '2023-04-28T15:25:41Z',
	file_status: 'Complete',
	file_phase_2_status: 'N/A',
	complete_percentage: '100%',
	return_url: 'Your return URL if provided when calling sendfile API',
};

export const fileDeleted = {
	success: true,
	message: 'File Deleted',
	file_name: 'test2',
	file_id: 'b222a0fd-90d5-416c-8f1a-9cc3851fc823',
};

export const fileNotFound = {
	success: false,
	error_message: 'File cannot be found.',
};

// Scoring, finder and domain-search errors put the reason in `message`, which
// may be a list.
export const scoringUploadRefused = {
	success: false,
	message: ['Error messages'],
};

export const evaluation = {
	file_id: '5a08fc85-3def-4fb7-830c-672750dd1a2c',
	status: 'finished',
	progress: 100,
	invalid_percentage: 7,
	catch_all_percentage: 6,
	activity_data_percentage: 23,
	abuse: false,
	do_not_mail: true,
	spam_trap: false,
	total_risky_percentage: 14,
	error_message: '',
};

export const evaluatedSent = {
	success: true,
	message: 'File Accepted',
	file_name: 'File_New Member Email_15899.csv',
	file_id: '2ac464b0-57ea-4877-80dd-e9a56c385119',
};

export const inboxTestCreated = {
	id: '123',
	identifier: 'abc123xyz789',
	testType: 'auto_alias',
	emailAddressList: ['seed1@gmail.com', 'testid+abc123xyz789@zbtest.org'],
};

// Live API, 2026-12-09 (trimmed).
export const inboxTestTypes = {
	testTypes: [
		{
			id: 3,
			key: 'auto_alias',
			name: 'Auto Alias',
			default: true,
			createFields: [],
		},
	],
};

export const inboxProviders = {
	emailProviders: {
		total: 1,
		items: [
			{
				id: 3,
				name: 'aol.com',
				displayName: 'aol.com [30 seeds]',
				location: 'Worldwide',
				spamEngine: 'Proprietary',
				seedCount: 30,
				seedIds: [5, 61, 62],
			},
		],
	},
	gatewayProviders: { total: 0, items: [] },
};

export const inboxTestPage = {
	count: 26,
	next: 'https://bulkapi.zerobounce.net/api/ipt/tests?page=2&page_size=25',
	previous: null,
	results: [
		{
			id: '123',
			testName: 'March campaign',
			testType: 'auto_alias',
			identifier: 'abc123xyz789',
			status: 'finished',
			inboxCount: 20,
			spamCount: 3,
			otherCount: 0,
			notDeliveredCount: 1,
			pendingCount: 0,
		},
	],
};
