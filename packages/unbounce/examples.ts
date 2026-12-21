// Unbounce v0.4 API reference success examples with contact fields replaced.
export const examples = {
	'accounts.list': {
		accounts: [
			{
				created_at: '2015-12-16T00:34:47.000Z',
				id: '1456243',
				name: 'example',
				state: 'active',
				uuid: 'f888109f-7851-4252-ad51-c432e0f37056',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_accounts__account_id_',
					location: 'https://api.unbounce.com/accounts/1456243',
					related: {
						accounts: 'https://api.unbounce.com/accounts',
						pages: 'https://api.unbounce.com/accounts/1456243/pages',
						sub_accounts:
							'https://api.unbounce.com/accounts/1456243/sub_accounts',
					},
				},
			},
		],
		metadata: {
			count: 1,
			documentation:
				'https://developer.unbounce.com/api_reference/#id_accounts__account_id_',
			location: 'https://api.unbounce.com/accounts',
			related: {
				root: 'https://api.unbounce.com/',
			},
		},
	},
	'accounts.get': {
		created_at: '2015-12-16T00:34:47.000Z',
		id: '1456243',
		name: 'example',
		state: 'active',
		uuid: 'f888109f-7851-4252-ad51-c432e0f37056',
		metadata: {
			documentation:
				'https://developer.unbounce.com/api_reference/#id_accounts__account_id_',
			location: 'https://api.unbounce.com/accounts/1456243',
			related: {
				accounts: 'https://api.unbounce.com/accounts',
				pages: 'https://api.unbounce.com/accounts/1456243/pages',
				sub_accounts: 'https://api.unbounce.com/accounts/1456243/sub_accounts',
			},
		},
	},
	'subAccounts.list': {
		metadata: {
			count: 2,
			documentation:
				'https://developer.unbounce.com/api_reference/#id_sub_accounts__sub_account_id_',
			location: 'https://api.unbounce.com/accounts/1456243/sub_accounts',
		},
		sub_accounts: [
			{
				account_id: '1456243',
				created_at: '2015-12-16T00:34:47.000Z',
				domains_count: 1,
				id: '1552433',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_sub_accounts__sub_account_id_',
					location: 'https://api.unbounce.com/sub_accounts/1552433',
					related: {
						domains: 'https://api.unbounce.com/sub_accounts/1552433/domains',
						page_groups:
							'https://api.unbounce.com/sub_accounts/1552433/page_groups',
						pages: 'https://api.unbounce.com/sub_accounts/1552433/pages',
					},
				},
				name: 'example',
			},
			{
				account_id: '1456243',
				created_at: '2015-12-16T00:55:54.000Z',
				domains_count: 1,
				id: '1552463',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_sub_accounts__sub_account_id_',
					location: 'https://api.unbounce.com/sub_accounts/1552463',
					related: {
						domains: 'https://api.unbounce.com/sub_accounts/1552463/domains',
						page_groups:
							'https://api.unbounce.com/sub_accounts/1552463/page_groups',
						pages: 'https://api.unbounce.com/sub_accounts/1552463/pages',
					},
				},
				name: 'example',
			},
		],
	},
	'pages.listForAccount': {
		metadata: {
			count: 3,
			documentation: 'https://developer.unbounce.com/api_reference/#id_pages',
			location: 'https://api.unbounce.com/accounts/1456243/pages',
		},
		pages: [
			{
				created_at: '2015-12-16T00:59:29.000Z',
				domain: 'unbouncepages.com',
				id: 'a0a3ffdf-5965-4ef2-8414-8afcded91f70',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				last_published_at: '2015-12-16T01:02:23.000Z',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/form_fields',
						leads:
							'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
				state: 'published',
				sub_account_id: '1552433',
				url: 'http://unbouncepages.com/forward-marketing-solutions/',
				variants_count: 0,
			},
			{
				created_at: '2015-12-16T01:01:28.000Z',
				domain: 'forward.corporatecole.com',
				id: '26d2a10b-4b00-495d-b915-978dc5b3565f',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/form_fields',
						leads:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
				state: 'unpublished',
				sub_account_id: '1552433',
				url: 'http://forward.corporatecole.com/mastering-leather-e-book/',
				variants_count: 0,
			},
			{
				created_at: '2015-12-16T01:00:12.000Z',
				domain: 'ubacademy.wpengine.com',
				id: '1db1f6cf-0ab1-4dc9-a2a9-57dc5c37f55d',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/1db1f6cf-0ab1-4dc9-a2a9-57dc5c37f55d',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/1db1f6cf-0ab1-4dc9-a2a9-57dc5c37f55d/form_fields',
						leads:
							'https://api.unbounce.com/pages/1db1f6cf-0ab1-4dc9-a2a9-57dc5c37f55d/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552463',
					},
				},
				name: 'example',
				state: 'unpublished',
				sub_account_id: '1552463',
				url: 'http://ubacademy.wpengine.com/lumber-james-e-book/',
				variants_count: 0,
			},
		],
	},
	'subAccounts.get': {
		account_id: '1456243',
		created_at: '2015-12-16T00:34:47.000Z',
		domains_count: 1,
		id: '1552433',
		metadata: {
			documentation:
				'https://developer.unbounce.com/api_reference/#id_sub_accounts__sub_account_id_',
			location: 'https://api.unbounce.com/sub_accounts/1552433',
			related: {
				domains: 'https://api.unbounce.com/sub_accounts/1552433/domains',
				page_groups:
					'https://api.unbounce.com/sub_accounts/1552433/page_groups',
				pages: 'https://api.unbounce.com/sub_accounts/1552433/pages',
			},
		},
		name: 'example',
	},
	'domains.list': {
		domains: [
			{
				id: '1225953',
				uuid: '9216b2e8-a57b-4b13-817b-24e53b55ac21',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_domains__domain_id_',
					location: 'https://api.unbounce.com/domains/1225953',
					related: {
						account: 'https://api.unbounce.com/accounts/1456243',
						pages: 'https://api.unbounce.com/domains/1225953/pages',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
			},
		],
		metadata: {
			count: 1,
			documentation:
				'https://developer.unbounce.com/api_reference/#id_domains__domain_id_',
			location: 'https://api.unbounce.com/sub_accounts/1552433/domains',
			related: {
				sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
			},
		},
	},
	'pageGroups.list': {
		metadata: {
			count: 1,
			documentation:
				'https://developer.unbounce.com/api_reference/#id_page_groups__page_group_id__pages',
			location: 'https://api.unbounce.com/sub_accounts/1552433/page_groups',
			related: {
				sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
			},
		},
		page_groups: [
			{
				id: '849893',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_page_groups__page_group_id__pages',
					related: {
						pages: 'https://api.unbounce.com/page_groups/849893/pages',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
			},
		],
	},
	'pages.listForSubAccount': {
		metadata: {
			count: 2,
			documentation: 'https://developer.unbounce.com/api_reference/#id_pages',
			location: 'https://api.unbounce.com/sub_accounts/1552433/pages',
			related: {
				sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
			},
		},
		pages: [
			{
				created_at: '2015-12-16T00:59:29.000Z',
				domain: 'unbouncepages.com',
				id: 'a0a3ffdf-5965-4ef2-8414-8afcded91f70',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				last_published_at: '2015-12-16T01:02:23.000Z',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/form_fields',
						leads:
							'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
				state: 'published',
				sub_account_id: '1552433',
				url: 'http://unbouncepages.com/forward-marketing-solutions/',
				variants_count: 0,
			},
			{
				created_at: '2015-12-16T01:01:28.000Z',
				domain: 'forward.corporatecole.com',
				id: '26d2a10b-4b00-495d-b915-978dc5b3565f',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/form_fields',
						leads:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
				state: 'unpublished',
				sub_account_id: '1552433',
				url: 'http://forward.corporatecole.com/mastering-leather-e-book/',
				variants_count: 0,
			},
		],
	},
	'domains.get': {
		id: '1225953',
		uuid: '9216b2e8-a57b-4b13-817b-24e53b55ac21',
		metadata: {
			documentation:
				'https://developer.unbounce.com/api_reference/#id_domains__domain_id_',
			location: 'https://api.unbounce.com/domains/1225953',
			related: {
				account: 'https://api.unbounce.com/accounts/1456243',
				pages: 'https://api.unbounce.com/domains/1225953/pages',
				sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
			},
		},
		name: 'example',
	},
	'pages.listForDomain': {
		metadata: {
			count: 1,
			documentation: 'https://developer.unbounce.com/api_reference/#id_pages',
			location: 'https://api.unbounce.com/domains/1225953/pages',
			related: {
				domain: 'https://api.unbounce.com/domains/1225953',
			},
		},
		pages: [
			{
				created_at: '2015-12-16T01:01:28.000Z',
				domain: 'forward.corporatecole.com',
				id: '26d2a10b-4b00-495d-b915-978dc5b3565f',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/form_fields',
						leads:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
				state: 'unpublished',
				sub_account_id: '1552433',
				url: 'http://forward.corporatecole.com/mastering-leather-e-book/',
				variants_count: 0,
			},
		],
	},
	'pages.list': {
		metadata: {
			count: 3,
			documentation: 'https://developer.unbounce.com/api_reference/#id_pages',
			location: 'https://api.unbounce.com/pages',
		},
		pages: [
			{
				created_at: '2015-12-16T00:59:29.000Z',
				domain: 'unbouncepages.com',
				id: 'a0a3ffdf-5965-4ef2-8414-8afcded91f70',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				last_published_at: '2015-12-16T01:02:23.000Z',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/form_fields',
						leads:
							'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
				state: 'published',
				sub_account_id: '1552433',
				url: 'http://unbouncepages.com/forward-marketing-solutions/',
				variants_count: 0,
			},
			{
				created_at: '2015-12-16T01:01:28.000Z',
				domain: 'forward.corporatecole.com',
				id: '26d2a10b-4b00-495d-b915-978dc5b3565f',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/form_fields',
						leads:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
				state: 'unpublished',
				sub_account_id: '1552433',
				url: 'http://forward.corporatecole.com/mastering-leather-e-book/',
				variants_count: 0,
			},
			{
				created_at: '2015-12-16T01:00:12.000Z',
				domain: 'ubacademy.wpengine.com',
				id: '1db1f6cf-0ab1-4dc9-a2a9-57dc5c37f55d',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/1db1f6cf-0ab1-4dc9-a2a9-57dc5c37f55d',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/1db1f6cf-0ab1-4dc9-a2a9-57dc5c37f55d/form_fields',
						leads:
							'https://api.unbounce.com/pages/1db1f6cf-0ab1-4dc9-a2a9-57dc5c37f55d/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552463',
					},
				},
				name: 'example',
				state: 'unpublished',
				sub_account_id: '1552463',
				url: 'http://ubacademy.wpengine.com/lumber-james-e-book/',
				variants_count: 0,
			},
		],
	},
	'pages.get': {
		created_at: '2015-12-16T00:59:29.000Z',
		domain: 'unbouncepages.com',
		id: 'a0a3ffdf-5965-4ef2-8414-8afcded91f70',
		integrations: [],
		integrations_count: 0,
		integrations_errors_count: 0,
		last_published_at: '2015-12-16T01:02:23.000Z',
		metadata: {
			documentation: 'https://developer.unbounce.com/api_reference/#id_pages',
			location:
				'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
			related: {
				form_fields:
					'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/form_fields',
				leads:
					'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/leads',
				sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
			},
		},
		name: 'example',
		state: 'published',
		sub_account_id: '1552433',
		tests: {
			current: {
				champion: 'a',
				clicks: 0,
				conversion_rate: 33.33,
				conversion_rate_delta: 0.0,
				conversions: 1,
				form_submits: 2,
				has_results: false,
				id: 'a0a3ffdf-5965-4ef2-8414-8afcded91f70',
				losers: '',
				visitors: 3,
				visits: 3,
				winner: '',
			},
		},
		url: 'http://unbouncepages.com/forward-marketing-solutions/',
		variants_count: 0,
	},
	'pages.listFormFields': {
		form_fields: [
			{
				id: 'name',
				name: 'example',
				type: 'text',
				validations: {
					required: false,
				},
			},
			{
				id: 'email',
				name: 'example',
				type: 'text',
				validations: {
					email: true,
					required: false,
				},
			},
			{
				id: 'phone_number',
				name: 'example',
				type: 'text',
				validations: {
					phone: true,
					required: false,
				},
			},
			{
				id: 'company',
				name: 'example',
				type: 'text',
				validations: {
					required: false,
				},
			},
		],
		metadata: {
			count: 4,
			documentation:
				'https://developer.unbounce.com/api_reference/#id_pages__page_id__form_fields',
			location:
				'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/form_fields',
			related: {
				page: 'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
			},
		},
	},
	'leads.list': {
		leads: [
			{
				created_at: '2015-12-16T01:03:52.000Z',
				extra_data: {
					request_id: 'd7fa4e57-753d-4811-abc8-ad2f0dc742e1',
				},
				form_data: {
					company: ['example'],
					email: ['example'],
					name: ['example'],
					phone_number: ['example'],
				},
				id: 'deadbeef-dead-beef-dead-beef00000075',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_leads__lead_id_',
					location:
						'https://api.unbounce.com/leads/deadbeef-dead-beef-dead-beef00000075',
					related: {
						page: 'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				page_id: 'a0a3ffdf-5965-4ef2-8414-8afcded91f70',
				submitter_ip: 'example',
				variant_id: 'a',
			},
			{
				created_at: '2015-12-16T01:04:55.000Z',
				extra_data: {
					request_id: 'a2d1a185-7216-4749-b2f9-ca35c531cae4',
				},
				form_data: {
					company: ['example'],
					email: ['example'],
					name: ['example'],
					phone_number: ['example'],
				},
				id: 'deadbeef-dead-beef-dead-beef00000076',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_leads__lead_id_',
					location:
						'https://api.unbounce.com/leads/deadbeef-dead-beef-dead-beef00000076',
					related: {
						page: 'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				page_id: 'a0a3ffdf-5965-4ef2-8414-8afcded91f70',
				submitter_ip: 'example',
				variant_id: 'a',
			},
		],
		metadata: {
			count: 2,
			documentation:
				'https://developer.unbounce.com/api_reference/#id_leads__lead_id_',
			location:
				'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/leads',
			related: {
				page: 'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
			},
		},
	},
	'deletions.create': {
		id: '97f0351b-2744-4155-9349-552fca447650',
		page_id: '9f01a369-642e-45ce-b342-b2d86746e7c4',
		created_by: '23fe757a-65bf-4506-9b41-5eb11c620d4f',
		created_at: '2018-10-11T21:36:14.433Z',
		total_leads_deleted: 0,
		status: 'pending',
		query: {
			lead_ids: ['d07de003-6b3d-4603-bea2-3fc84075fc57'],
		},
		completed_at: null,
		metadata: {
			location:
				'https://api.unbounce.com/pages/9f01a369-642e-45ce-b342-b2d86746e7c4/lead_deletion_request/97f0351b-2744-4155-9349-552fca447650',
		},
	},
	'deletions.get': {
		id: '97f0351b-2744-4155-9349-552fca447650',
		page_id: '9f01a369-642e-45ce-b342-b2d86746e7c4',
		created_by: '23fe757a-65bf-4506-9b41-5eb11c620d4f',
		created_at: '2018-10-11T21:36:14.433Z',
		total_leads_deleted: 0,
		status: 'pending',
		query: {
			lead_ids: ['d07de003-6b3d-4603-bea2-3fc84075fc57'],
		},
		completed_at: null,
		metadata: {
			location:
				'https://api.unbounce.com/pages/9f01a369-642e-45ce-b342-b2d86746e7c4/lead_deletion_request/97f0351b-2744-4155-9349-552fca447650',
		},
	},
	'pages.listForGroup': {
		metadata: {
			count: 2,
			documentation: 'https://developer.unbounce.com/api_reference/#id_pages',
			location: 'https://api.unbounce.com/page_groups/849893/pages',
			related: {
				page_group: 'https://api.unbounce.com/sub_accounts/1552433/page_groups',
			},
		},
		pages: [
			{
				created_at: '2015-12-16T00:59:29.000Z',
				domain: 'unbouncepages.com',
				id: 'a0a3ffdf-5965-4ef2-8414-8afcded91f70',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				last_published_at: '2015-12-16T01:02:23.000Z',
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/form_fields',
						leads:
							'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
				state: 'published',
				sub_account_id: '1552433',
				url: 'http://unbouncepages.com/forward-marketing-solutions/',
				variants_count: 0,
			},
			{
				created_at: '2015-12-16T01:01:28.000Z',
				domain: 'forward.corporatecole.com',
				id: '26d2a10b-4b00-495d-b915-978dc5b3565f',
				integrations: [],
				integrations_count: 0,
				integrations_errors_count: 0,
				metadata: {
					documentation:
						'https://developer.unbounce.com/api_reference/#id_pages',
					location:
						'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f',
					related: {
						form_fields:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/form_fields',
						leads:
							'https://api.unbounce.com/pages/26d2a10b-4b00-495d-b915-978dc5b3565f/leads',
						sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
					},
				},
				name: 'example',
				state: 'unpublished',
				sub_account_id: '1552433',
				url: 'http://forward.corporatecole.com/mastering-leather-e-book/',
				variants_count: 0,
			},
		],
	},
	'leads.get': {
		created_at: '2015-12-16T01:03:52.000Z',
		extra_data: {},
		form_data: {
			company: ['example'],
			email: ['example'],
			name: ['example'],
			phone_number: ['example'],
		},
		id: 'deadbeef-dead-beef-dead-beef00000075',
		metadata: {
			documentation:
				'https://developer.unbounce.com/api_reference/#id_leads__lead_id_',
			location:
				'https://api.unbounce.com/leads/deadbeef-dead-beef-dead-beef00000075',
			related: {
				page: 'https://api.unbounce.com/pages/a0a3ffdf-5965-4ef2-8414-8afcded91f70',
				sub_account: 'https://api.unbounce.com/sub_accounts/1552433',
			},
		},
		page_id: 'a0a3ffdf-5965-4ef2-8414-8afcded91f70',
		submitter_ip: 'example',
		variant_id: 'a',
	},
	'users.me': {
		metadata: {
			documentation: 'https://developer.unbounce.com/api_reference/#id_users',
			location: 'https://api.unbounce.com/users/1460053',
			related: {
				sub_accounts: [
					'https://api.unbounce.com/sub_accounts/1552433',
					'https://api.unbounce.com/sub_accounts/1552463',
				],
				accounts: ['https://api.unbounce.com/accounts/1456243'],
			},
		},
		email: 'example',
		first_name: 'example',
		id: '1460053',
		last_name: 'example',
	},
	'users.get': {
		metadata: {
			documentation: 'https://developer.unbounce.com/api_reference/#id_users',
			location: 'https://api.unbounce.com/users/1460053',
			related: {
				sub_accounts: [
					'https://api.unbounce.com/sub_accounts/1552433',
					'https://api.unbounce.com/sub_accounts/1552463',
				],
				accounts: ['https://api.unbounce.com/accounts/1456243'],
			},
		},
		email: 'example',
		first_name: 'example',
		id: '1460053',
		last_name: 'example',
	},
};
