// Fixtures shaped like the providers' documented examples:
// https://haveibeenransom.com/howapi (metadata search) and
// https://breach.house/docs (listings and cross-source search). Names are
// example values from those pages, not live records.

export const hibrMetadataPage = {
	success: true,
	dataset: 'ransomware',
	results: [
		{
			id: '11111',
			id_source: '11111',
			group_name: 'play',
			post_title: 'Example Company Breached',
			post_url:
				'http://example3wh7hnmaiokchk7qoebupfgoik6rhaexample.onion/id=1234',
			website: 'example.com',
			country: 'US',
			description: 'United States',
			discovered: '2024-12-16 21:07:57.040833',
			indexed: '2025-07-11T00:33:13.072665',
			'Identities Found': 1872,
		},
		{
			id: '22222',
			id_source: '22222',
			group_name: 'lockbit3',
			post_title: 'Another Example Leak',
			// A Telegram post this plan may not see: null link, locked flag.
			post_url: null,
			post_url_locked: true,
			website: 'example.com',
			country: 'DE',
			description: 'Germany',
			discovered: '2025-01-05 09:12:00.000000',
			indexed: null,
			'Identities Found': 42,
		},
	],
	pagination: {
		current_page: 1,
		total_pages: 3,
		total_sources: 45,
		has_next: true,
		has_previous: false,
	},
};

export const breachhouseSearch = {
	ransomware: {
		total: 1,
		results: [
			{
				id: 12345,
				victim_id: 'fThjSoJ6g4oJ',
				post_title: 'Example Company Breached',
				group_name: 'play',
				country: 'US',
				website: 'example.com',
				discovered: '2024-12-16 21:07:57.040833',
				t2_time: '2024-12-17 08:00:00.000000',
				hibr_indexed: true,
				is_indexed: true,
				indexed: '2025-07-11T00:33:13.072665',
				leak_status: 'leaked',
				download_available: true,
				download_locked: true,
				post_url: null,
				post_url_locked: true,
			},
		],
	},
	breaches: {
		total: 1,
		results: [
			{
				id: '4567e617dcc4',
				post_title: 'Example Database Leak',
				group_name: 'Database World ROC',
				country: 'US',
				website: 'example.com',
				discovered: '2025-02-01 00:00:00.000000',
				post_url: null,
				post_url_locked: true,
				hibr_indexed: false,
				is_indexed: false,
				indexed: null,
			},
		],
	},
	leads: {
		total: 0,
		results: [],
	},
	stealers: {
		total: 2,
		results: [
			{
				id: 321,
				post_title: 'Example stealer log bundle',
				group_name: 'example-logs',
				country: 'ES',
				post_url: 'https://t.me/example/321',
			},
		],
	},
};

export const hibrDatasetInvalid = {
	error: 'Invalid dataset',
	error_code: 'dataset_invalid',
	valid: ['ransomware', 'breach'],
};

export const breachhouseMissingQuery = {
	error: 'missing_q',
	message: 'The q parameter is required.',
};

export const breachhouseInvalidToken = {
	error: 'invalid_token',
	message: 'Token unknown or revoked.',
};
