import type {
	MezmoEndpointInputs,
	MezmoEndpointOutputs,
} from './endpoints/types';

export const validInputs: {
	[K in keyof MezmoEndpointInputs]: MezmoEndpointInputs[K];
} = {
	'accessToken.list': {},
	'accessToken.create': {
		body: {
			name: 'xxx',
		},
	},
	'accessToken.update': {
		path: {
			token_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
		body: {
			name: 'xxx',
		},
	},
	'accessToken.delete': {
		path: {
			token_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
	},
	'account.list': {},
	'account.get': {
		path: {
			account_id: 'xxx',
		},
	},
	'archiving.get': {},
	'archiving.create': {
		body: {},
	},
	'archiving.update': {
		body: {},
	},
	'archiving.delete': {},
	'board.list': {},
	'enterprise.get': {},
	'enterprise.accounts.create': {},
	'enterprise.accounts.get': {
		path: {
			account_id: 'xxx',
		},
	},
	'enterprise.accounts.attach': {
		path: {
			account_id: 'xxx',
		},
	},
	'enterprise.accounts.detach': {
		path: {
			account_id: 'xxx',
		},
	},
	'enterprise.pipelines.list': {},
	'enterprise.pipelines.usageMetrics': {
		query: {
			from: '2024-01-01T00:00:00.000Z',
			to: '2024-01-01T00:00:00.000Z',
			bucket: 1,
		},
	},
	'enterprise.pipelines.listNodes': {},
	'exclusions.list': {},
	'exclusions.create': {
		body: {
			title: 'xxx',
		},
	},
	'exclusions.get': {
		path: {
			id: 'xxx',
		},
	},
	'exclusions.update': {
		path: {
			id: 'xxx',
		},
		body: {
			title: 'xxx',
		},
	},
	'exclusions.delete': {
		path: {
			id: 'xxx',
		},
	},
	'export.v2': {
		query: {
			from: '1704067200',
			to: '1704070800',
		},
	},
	'indexRateAlert.get': {},
	'indexRateAlert.update': {
		body: {},
	},
	'investigations.list': {},
	'investigations.get': {
		path: {
			investigation_id: 'xxxxxxxxxxxxxxxxxxxxxxxx',
		},
	},
	'keys.list': {},
	'keys.create': {
		query: {
			type: 'ingestion',
		},
	},
	'keys.get': {
		path: {
			id: 'xxx',
		},
	},
	'keys.update': {
		path: {
			id: 'xxx',
		},
		body: {},
	},
	'keys.delete': {
		path: {
			id: 'xxx',
		},
	},
	'members.list': {},
	'members.create': {
		body: {
			email: 'operator@invalid.test',
			role: 'admin',
		},
	},
	'members.get': {
		path: {
			email: 'xxx',
		},
	},
	'members.update': {
		path: {
			email: 'xxx',
		},
		body: {},
	},
	'members.delete': {
		path: {
			email: 'xxx',
		},
	},
	'parsingTemplates.list': {},
	'parsingTemplates.get': {
		path: {
			templateId: 'xxx',
		},
	},
	'roles.permissions': {},
	'roles.list': {},
	'roles.create': {
		body: {
			name: 'xxx',
			roles: [],
		},
	},
	'roles.get': {
		path: {
			role_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
	},
	'roles.update': {
		path: {
			role_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
		body: {
			name: 'xxx',
			roles: [],
		},
	},
	'roles.delete': {
		path: {
			role_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
	},
	'roles.users': {
		path: {
			role_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
	},
	'screens.list': {},
	'screens.create': {
		body: {
			title: 'xxx',
			ratio: '3:2',
			rotate90Degrees: false,
			background: 'dark',
		},
	},
	'screens.get': {
		path: {
			id: 'xxx',
		},
	},
	'screens.delete': {
		path: {
			id: 'xxx',
		},
	},
	'serviceAccounts.list': {},
	'serviceAccounts.create': {
		body: {
			name: 'Synthetic_Resource-1',
		},
	},
	'serviceAccounts.get': {
		path: {
			service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
	},
	'serviceAccounts.update': {
		path: {
			service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
		body: {
			name: 'Synthetic_Resource-1',
		},
	},
	'serviceAccounts.delete': {
		path: {
			service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
	},
	'serviceAccounts.roles': {
		path: {
			service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
	},
	'serviceAccounts.rotateKey': {
		path: {
			service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
	},
	'suspensions.getStatus': {},
	'suspensions.begin': {},
	'suspensions.confirm': {
		body: {
			token: '00000000-0000-4000-8000-000000000001',
		},
	},
	'suspensions.resume': {},
	'usage.totals': {
		query: {
			from: '2024-01-01T00:00:00.000Z',
			to: '2024-01-01T00:00:00.000Z',
		},
	},
	'usage.apps.list': {
		query: {
			from: '2024-01-01T00:00:00.000Z',
			to: '2024-01-01T00:00:00.000Z',
		},
	},
	'usage.apps.get': {
		path: {
			name: 'xxx',
		},
		query: {
			from: '2024-01-01T00:00:00.000Z',
			to: '2024-01-01T00:00:00.000Z',
		},
	},
	'usage.hosts.list': {
		query: {
			from: '2024-01-01T00:00:00.000Z',
			to: '2024-01-01T00:00:00.000Z',
		},
	},
	'usage.hosts.get': {
		path: {
			name: 'xxx',
		},
		query: {
			from: '2024-01-01T00:00:00.000Z',
			to: '2024-01-01T00:00:00.000Z',
		},
	},
	'usage.tags.list': {
		query: {
			from: '2024-01-01T00:00:00.000Z',
			to: '2024-01-01T00:00:00.000Z',
		},
	},
	'usage.tags.get': {
		path: {
			name: 'xxx',
		},
		query: {
			from: '2024-01-01T00:00:00.000Z',
			to: '2024-01-01T00:00:00.000Z',
		},
	},
	'users.list': {},
	'users.create': {
		body: {
			email: 'operator@invalid.test',
		},
	},
	'users.get': {
		path: {
			user_id: 'xxx',
		},
	},
	'users.update': {
		path: {
			user_id: 'xxx',
		},
		body: {},
	},
	'users.delete': {
		path: {
			user_id: 'xxx',
		},
	},
	'users.replaceRoles': {
		path: {
			user_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
		},
		body: {
			roles: [],
		},
	},
};

export const validOutputs: {
	[K in keyof MezmoEndpointOutputs]: MezmoEndpointOutputs[K];
} = {
	'accessToken.list': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'accessToken.create': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			access_key: 'xxx',
			name: 'xxx',
			trailer: 'xxxx',
			token_id: 'xxx',
			created_at: '2024-01-01T00:00:00.000Z',
			modified_at: '2024-01-01T00:00:00.000Z',
			last_used_at: '2024-01-01T00:00:00.000Z',
		},
	},
	'accessToken.update': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			name: 'xxx',
			trailer: 'xxxx',
			token_id: 'xxx',
			created_at: '2024-01-01T00:00:00.000Z',
			modified_at: '2024-01-01T00:00:00.000Z',
			last_used_at: '2024-01-01T00:00:00.000Z',
		},
	},
	'accessToken.delete': undefined,
	'account.list': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'account.get': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {},
	},
	'archiving.get': {},
	'archiving.create': {},
	'archiving.update': {},
	'archiving.delete': undefined,
	'board.list': [],
	'enterprise.get': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			enterprise_id: 'xxx',
			name: 'xxx',
			status: 'xxx',
		},
	},
	'enterprise.accounts.create': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			account_id: 'xxx',
			enterprise_id: 'xxx',
		},
	},
	'enterprise.accounts.get': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			account_id: 'xxx',
			enterprise_id: 'xxx',
		},
	},
	'enterprise.accounts.attach': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			account_id: 'xxx',
			enterprise_id: 'xxx',
		},
	},
	'enterprise.accounts.detach': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			account_id: 'xxx',
			enterprise_id: 'xxx',
		},
	},
	'enterprise.pipelines.list': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'enterprise.pipelines.usageMetrics': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'enterprise.pipelines.listNodes': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {},
	},
	'exclusions.list': [],
	'exclusions.create': {
		title: 'xxx',
	},
	'exclusions.get': [],
	'exclusions.update': {
		title: 'xxx',
	},
	'exclusions.delete': undefined,
	'export.v2': {
		lines: [],
		pagination_id: 'xxx',
	},
	'indexRateAlert.get': {},
	'indexRateAlert.update': {},
	'investigations.list': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'investigations.get': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {},
	},
	'keys.list': [],
	'keys.create': {},
	'keys.get': {},
	'keys.update': {},
	'keys.delete': {},
	'members.list': [],
	'members.create': {},
	'members.get': {},
	'members.update': {},
	'members.delete': {},
	'parsingTemplates.list': [],
	'parsingTemplates.get': {},
	'roles.permissions': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {},
	},
	'roles.list': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'roles.create': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			role_id: 'xxx',
			name: 'xxx',
			slug: 'xxx',
			roles: [],
			created_at: '2024-01-01T00:00:00.000Z',
			modified_at: '2024-01-01T00:00:00.000Z',
		},
	},
	'roles.get': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			role_id: 'xxx',
			name: 'xxx',
			slug: 'xxx',
			roles: [],
			created_at: '2024-01-01T00:00:00.000Z',
			modified_at: '2024-01-01T00:00:00.000Z',
		},
	},
	'roles.update': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			role_id: 'xxx',
			name: 'xxx',
			slug: 'xxx',
			roles: [],
			created_at: '2024-01-01T00:00:00.000Z',
			modified_at: '2024-01-01T00:00:00.000Z',
		},
	},
	'roles.delete': undefined,
	'roles.users': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'screens.list': [],
	'screens.create': {
		id: 'xxx',
		title: 'xxx',
		ratio: '3:2',
		rotate90Degrees: false,
		background: 'dark',
	},
	'screens.get': {
		id: 'xxx',
		title: 'xxx',
		ratio: '3:2',
		rotate90Degrees: false,
		background: 'dark',
	},
	'screens.delete': {},
	'serviceAccounts.list': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'serviceAccounts.create': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			access_key: 'xxx',
			service_account_id: 'xxx',
			token_id: 'xxx',
			name: 'Synthetic_Resource-1',
			access_token: {
				name: 'xxx',
				trailer: 'xxxx',
				token_id: 'xxx',
				created_at: '2024-01-01T00:00:00.000Z',
				modified_at: '2024-01-01T00:00:00.000Z',
				last_used_at: '2024-01-01T00:00:00.000Z',
			},
			created_at: '2024-01-01T00:00:00.000Z',
			modified_at: '2024-01-01T00:00:00.000Z',
		},
	},
	'serviceAccounts.get': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			service_account_id: 'xxx',
			token_id: 'xxx',
			name: 'Synthetic_Resource-1',
			access_token: {
				name: 'xxx',
				trailer: 'xxxx',
				token_id: 'xxx',
				created_at: '2024-01-01T00:00:00.000Z',
				modified_at: '2024-01-01T00:00:00.000Z',
				last_used_at: '2024-01-01T00:00:00.000Z',
			},
			created_at: '2024-01-01T00:00:00.000Z',
			modified_at: '2024-01-01T00:00:00.000Z',
		},
	},
	'serviceAccounts.update': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			service_account_id: 'xxx',
			token_id: 'xxx',
			name: 'Synthetic_Resource-1',
			access_token: {
				name: 'xxx',
				trailer: 'xxxx',
				token_id: 'xxx',
				created_at: '2024-01-01T00:00:00.000Z',
				modified_at: '2024-01-01T00:00:00.000Z',
				last_used_at: '2024-01-01T00:00:00.000Z',
			},
			created_at: '2024-01-01T00:00:00.000Z',
			modified_at: '2024-01-01T00:00:00.000Z',
		},
	},
	'serviceAccounts.delete': undefined,
	'serviceAccounts.roles': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'serviceAccounts.rotateKey': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {
			access_key: 'xxx',
			service_account_id: 'xxx',
			token_id: 'xxx',
			name: 'Synthetic_Resource-1',
			access_token: {
				name: 'xxx',
				trailer: 'xxxx',
				token_id: 'xxx',
				created_at: '2024-01-01T00:00:00.000Z',
				modified_at: '2024-01-01T00:00:00.000Z',
				last_used_at: '2024-01-01T00:00:00.000Z',
			},
			created_at: '2024-01-01T00:00:00.000Z',
			modified_at: '2024-01-01T00:00:00.000Z',
		},
	},
	'suspensions.getStatus': {},
	'suspensions.begin': {},
	'suspensions.confirm': {},
	'suspensions.resume': {},
	'usage.totals': {},
	'usage.apps.list': {},
	'usage.apps.get': {},
	'usage.hosts.list': {},
	'usage.hosts.get': {},
	'usage.tags.list': {},
	'usage.tags.get': {},
	'users.list': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: [],
	},
	'users.create': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {},
	},
	'users.get': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {},
	},
	'users.update': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {},
	},
	'users.delete': undefined,
	'users.replaceRoles': {
		meta: {
			type: 'xxx',
			page: {},
			pk: 'xxx',
			links: {
				self: {},
			},
		},
		data: {},
	},
};
