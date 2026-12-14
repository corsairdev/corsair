import { logEventFromContext } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import {
	makeSkyfireRequest,
	SKYFIRE_API_BASE,
	SKYFIRE_SANDBOX_API_BASE,
	SkyfireAPIError,
} from './client';
import { SkyfireValidationError } from './endpoints/helpers';
import { errorHandlers } from './error-handlers';
import type { SkyfireContext } from './index';
import { skyfire, skyfireEndpointSchemas } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = request as jest.Mock;
const mockLogEvent = logEventFromContext as jest.Mock;

const mockCtx = {
	key: 'skyfire-test-key',
	options: {},
	$getAccountId: async () => 'test-account-id',
	database: undefined,
	endpoints: {},
} as SkyfireContext;

const UUID_1 = '350d433d-6ed4-4482-bcfc-14b7da807f9b';
const UUID_2 = '906fc259-ef0a-4736-bdcd-c1d5a78db483';
const UUID_3 = '5d084831-4a11-4970-bf62-bb6fc0b9f3a2';
const UUID_4 = 'c41d8f2b-6a3e-4b9c-8d1f-0e2a4b6c8d10';
const UUID_5 = '215f6804-cd50-4c42-9c14-98db7312718d';

const sampleDirectoryService = {
	id: UUID_1,
	name: 'Weather Data API Service',
	description: 'Real-time weather forecasts',
	tags: ['weather', 'api'],
	type: 'API' as const,
	price: '0.01',
	priceModel: 'PAY_PER_USE' as const,
	minimumTokenAmount: '0.01',
	humanIdentityRequirement: {
		identityLevels: ['INDIVIDUAL_LEVEL1'],
		organization: [],
		individual: ['birthdate'],
	},
	seller: {
		id: UUID_3,
		name: 'Seller 1',
		identityLevel: 'INDIVIDUAL_LEVEL2',
	},
	openApiSpecUrl: 'https://api.weatherservice.com/v1/openapi.json',
	acceptedTokens: ['kya', 'pay', 'kya-pay'] as const,
	createdAt: '2025-07-08T16:30:52.986Z',
	updatedAt: '2025-07-08T17:55:09.082Z',
};

const sampleSellerService = {
	...sampleDirectoryService,
	termsOfService: {
		url: 'https://weatherservice.com/terms',
		required: true,
	},
	active: true,
	approved: true,
};

const sampleOrgUser = {
	id: UUID_2,
	organizationId: '1f6c2f8e-9a45-4f7b-bd21-3c0e5a9d7412',
	email: 'ada@example.com',
	isAdmin: false,
	orgMemberRole: 'MEMBER' as const,
	isActive: true,
	agents: [
		{
			agentId: UUID_3,
			agentType: 'BUYER' as const,
			accounts: [
				{
					accountId: '8b3d1e57-24af-4c69-9f0a-6d5e7b21c834',
					network: 'base',
					active: true,
					suspended: false,
					createdAt: '2026-08-14T09:12:33.000Z',
				},
			],
		},
	],
	createdAt: '2026-08-14T09:12:33.000Z',
};

const sampleAgentGroup = {
	id: UUID_5,
	name: 'ShoppingBot',
	description: 'Shops on behalf of enrolled users',
	active: true,
	createdAt: '2026-10-01T15:21:07.000Z',
	updatedAt: '2026-10-01T15:21:07.000Z',
};

describe('Skyfire plugin metadata and shape', () => {
	it('exposes all 41 documented Skyfire API v1 operations and no webhooks', () => {
		const plugin = skyfire();
		const meta = plugin.endpointMeta;
		expect(meta).toBeDefined();
		if (!meta) throw new Error('expected endpointMeta');
		const entries = Object.entries(meta);
		const paths = entries.map(([path]) => path);

		expect(paths).toHaveLength(41);
		expect(paths).toEqual(
			expect.arrayContaining([
				'tokens.create',
				'tokens.charge',
				'tokens.introspect',
				'tokens.getCharges',
				'directory.listServices',
				'directory.listTags',
				'directory.getService',
				'directory.getServicesByAgent',
				'directory.searchServicesByTags',
				'sellerServices.list',
				'sellerServices.get',
				'sellerServices.create',
				'sellerServices.update',
				'sellerServices.activate',
				'sellerServices.deactivate',
				'agent.getBalance',
				'agent.getSourceIps',
				'agent.setSourceIps',
				'organizationUsers.list',
				'organizationUsers.get',
				'organizationUsers.getByEmail',
				'organizationUsers.create',
				'organizationUsers.activate',
				'organizationUsers.deactivate',
				'organizationUsers.setPersonalData',
				'organizationUsers.createSessionToken',
				'organizationAgents.list',
				'organizationAgents.createBuyer',
				'organizationAgents.createSeller',
				'organizationAgents.update',
				'agentApiKeys.list',
				'agentApiKeys.create',
				'agentApiKeys.activate',
				'agentApiKeys.deactivate',
				'agentGroups.list',
				'agentGroups.get',
				'agentGroups.listAgents',
				'agentGroups.create',
				'agentGroups.update',
				'agentGroups.enrollUser',
				'agentGroups.unenrollUser',
			]),
		);

		const readPaths = new Set([
			'tokens.introspect',
			'tokens.getCharges',
			'directory.listServices',
			'directory.listTags',
			'directory.getService',
			'directory.getServicesByAgent',
			'directory.searchServicesByTags',
			'sellerServices.list',
			'sellerServices.get',
			'agent.getBalance',
			'agent.getSourceIps',
			'organizationUsers.list',
			'organizationUsers.get',
			'organizationUsers.getByEmail',
			'organizationAgents.list',
			'agentApiKeys.list',
			'agentGroups.list',
			'agentGroups.get',
			'agentGroups.listAgents',
		]);
		const destructivePaths = new Set([
			'tokens.create',
			'tokens.charge',
			'agentGroups.unenrollUser',
		]);

		for (const [path, info] of entries) {
			if (destructivePaths.has(path)) {
				expect(info.riskLevel).toBe('destructive');
				// tokens.create commits funds, but an unspent token can expire
				if (path !== 'tokens.create') {
					expect(info.irreversible).toBe(true);
				}
			} else if (readPaths.has(path)) {
				expect(info.riskLevel).toBe('read');
			} else {
				expect(info.riskLevel).toBe('write');
			}
		}

		expect(plugin.webhooks).toEqual({});
		expect(plugin.pluginWebhookMatcher).toBeUndefined();
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({ api_key: {} });
	});
});

type SeamCase = {
	name: string;
	operation: string;
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	call: (
		endpoints: NonNullable<ReturnType<typeof skyfire>['endpoints']>,
	) => Promise<unknown>;
	expectedQuery: Record<string, string | number | boolean> | undefined;
	expectedBody: unknown;
	response: unknown;
};

const SKYFIRE_SEAM_CASES: readonly SeamCase[] = [
	// Tokens (4)
	{
		name: 'tokens.create',
		operation: 'skyfire.tokens.create',
		method: 'POST',
		path: '/api/v1/tokens',
		call: (e) =>
			e.tokens.create(mockCtx, {
				type: 'kya-pay',
				sellerServiceId: UUID_1,
				tokenAmount: '0.01',
				buyerTag: 'agent-1',
				identityPermissions: ['given_name'],
			}),
		expectedQuery: undefined,
		expectedBody: {
			type: 'kya-pay',
			sellerServiceId: UUID_1,
			tokenAmount: '0.01',
			buyerTag: 'agent-1',
			identityPermissions: ['given_name'],
		},
		response: { token: 'eyJhbGciOiJFUzI1NiJ9.payload.sig' },
	},
	{
		name: 'tokens.charge',
		operation: 'skyfire.tokens.charge',
		method: 'POST',
		path: '/api/v1/tokens/charge',
		call: (e) =>
			e.tokens.charge(mockCtx, {
				token: 'jwt-token-value',
				chargeAmount: '0.005',
			}),
		expectedQuery: undefined,
		expectedBody: {
			token: 'jwt-token-value',
			chargeAmount: '0.005',
		},
		response: { amountCharged: '0.005', remainingBalance: '0.005' },
	},
	{
		name: 'tokens.introspect',
		operation: 'skyfire.tokens.introspect',
		method: 'POST',
		path: '/api/v1/tokens/introspect',
		call: (e) =>
			e.tokens.introspect(mockCtx, {
				token: 'jwt-token-value',
			}),
		expectedQuery: undefined,
		expectedBody: { token: 'jwt-token-value' },
		response: {
			isValid: true,
			expiresAt: 1773949797.827,
			chargeableUntil: 1774036197.827,
			remainingBalance: '0.001',
		},
	},
	{
		name: 'tokens.getCharges',
		operation: 'skyfire.tokens.getCharges',
		method: 'GET',
		path: `/api/v1/tokens/${UUID_1}/charges`,
		call: (e) =>
			e.tokens.getCharges(mockCtx, {
				tokenId: UUID_1,
				size: 50,
				pageCursor: 'cursor-page-2',
			}),
		expectedQuery: { size: 50, pageCursor: 'cursor-page-2' },
		expectedBody: undefined,
		response: {
			data: [
				{
					tokenId: UUID_1,
					chargeId: UUID_4,
					claimId: UUID_1,
					value: '0.015',
					chargedAt: '2026-05-19T17:33:19.000Z',
					settledAt: null,
					network: 'coinbase_mainnet',
					tokenType: 'pay',
					audience: UUID_3,
					subject: UUID_2,
					sellerServiceId: UUID_1,
				},
			],
			nextPageCursor: 'cursor-page-3',
		},
	},

	// Directory (5)
	{
		name: 'directory.listServices',
		operation: 'skyfire.directory.listServices',
		method: 'GET',
		path: '/api/v1/directory/services',
		call: (e) => e.directory.listServices(mockCtx, {}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: { data: [sampleDirectoryService] },
	},
	{
		name: 'directory.listTags',
		operation: 'skyfire.directory.listTags',
		method: 'GET',
		path: '/api/v1/directory/tags',
		call: (e) => e.directory.listTags(mockCtx, {}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: { data: ['weather', 'api', 'ai'] },
	},
	{
		name: 'directory.getService',
		operation: 'skyfire.directory.getService',
		method: 'GET',
		path: `/api/v1/directory/services/${UUID_1}`,
		call: (e) => e.directory.getService(mockCtx, { serviceId: UUID_1 }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: sampleDirectoryService,
	},
	{
		name: 'directory.getServicesByAgent',
		operation: 'skyfire.directory.getServicesByAgent',
		method: 'GET',
		path: `/api/v1/directory/agents/${UUID_3}/services`,
		call: (e) => e.directory.getServicesByAgent(mockCtx, { agentId: UUID_3 }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: { data: [sampleDirectoryService] },
	},
	{
		name: 'directory.searchServicesByTags',
		operation: 'skyfire.directory.searchServicesByTags',
		method: 'GET',
		path: '/api/v1/directory/services/search',
		call: (e) =>
			e.directory.searchServicesByTags(mockCtx, {
				commaDelimitedTags: ['weather', 'api'],
			}),
		expectedQuery: { commaDelimitedTags: 'weather,api' },
		expectedBody: undefined,
		response: { data: [sampleDirectoryService] },
	},

	// Seller Services (6)
	{
		name: 'sellerServices.list',
		operation: 'skyfire.sellerServices.list',
		method: 'GET',
		path: '/api/v1/agents/seller-services',
		call: (e) => e.sellerServices.list(mockCtx, {}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: { data: [sampleSellerService] },
	},
	{
		name: 'sellerServices.get',
		operation: 'skyfire.sellerServices.get',
		method: 'GET',
		path: `/api/v1/agents/seller-services/${UUID_1}`,
		call: (e) => e.sellerServices.get(mockCtx, { sellerServiceId: UUID_1 }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: sampleSellerService,
	},
	{
		name: 'sellerServices.create',
		operation: 'skyfire.sellerServices.create',
		method: 'POST',
		path: '/api/v1/agents/seller-services',
		call: (e) =>
			e.sellerServices.create(mockCtx, {
				name: 'Weather Data API Service',
				description: 'Real-time weather forecasts',
				tags: ['weather', 'api'],
				type: 'API',
				price: '0.01',
				priceModel: 'PAY_PER_USE',
				minimumTokenAmount: '0.01',
				openApiSpecUrl: 'https://api.weatherservice.com/v1/openapi.json',
				humanIdentityRequirement: {
					individual: ['birthdate'],
					organization: [],
				},
				acceptedTokens: ['pay', 'kya-pay'],
			}),
		expectedQuery: undefined,
		expectedBody: {
			name: 'Weather Data API Service',
			description: 'Real-time weather forecasts',
			tags: ['weather', 'api'],
			type: 'API',
			price: '0.01',
			priceModel: 'PAY_PER_USE',
			minimumTokenAmount: '0.01',
			openApiSpecUrl: 'https://api.weatherservice.com/v1/openapi.json',
			humanIdentityRequirement: {
				individual: ['birthdate'],
				organization: [],
			},
			acceptedTokens: ['pay', 'kya-pay'],
		},
		response: sampleSellerService,
	},
	{
		name: 'sellerServices.update',
		operation: 'skyfire.sellerServices.update',
		method: 'PATCH',
		path: `/api/v1/agents/seller-services/${UUID_1}`,
		call: (e) =>
			e.sellerServices.update(mockCtx, {
				sellerServiceId: UUID_1,
				price: '0.02',
				acceptedTokens: ['kya-pay'],
			}),
		expectedQuery: undefined,
		expectedBody: {
			price: '0.02',
			acceptedTokens: ['kya-pay'],
		},
		response: undefined,
	},
	{
		name: 'sellerServices.activate',
		operation: 'skyfire.sellerServices.activate',
		method: 'POST',
		path: `/api/v1/agents/seller-services/${UUID_1}/activate`,
		call: (e) =>
			e.sellerServices.activate(mockCtx, { sellerServiceId: UUID_1 }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: undefined,
	},
	{
		name: 'sellerServices.deactivate',
		operation: 'skyfire.sellerServices.deactivate',
		method: 'POST',
		path: `/api/v1/agents/seller-services/${UUID_1}/deactivate`,
		call: (e) =>
			e.sellerServices.deactivate(mockCtx, { sellerServiceId: UUID_1 }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: undefined,
	},

	// Agent (3)
	{
		name: 'agent.getBalance',
		operation: 'skyfire.agent.getBalance',
		method: 'GET',
		path: '/api/v1/agents/balance',
		call: (e) => e.agent.getBalance(mockCtx, {}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: {
			available: '0.316285',
			heldAmount: '0',
			pendingCharges: '0',
			pendingDeposits: '0.013001',
		},
	},
	{
		name: 'agent.getSourceIps',
		operation: 'skyfire.agent.getSourceIps',
		method: 'GET',
		path: '/api/v1/agents/source-ips',
		call: (e) => e.agent.getSourceIps(mockCtx, {}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: ['2.2.2.2', '1.1.1.1'],
	},
	{
		name: 'agent.setSourceIps',
		operation: 'skyfire.agent.setSourceIps',
		method: 'PUT',
		path: '/api/v1/agents/source-ips',
		call: (e) =>
			e.agent.setSourceIps(mockCtx, {
				sourceIps: ['1.1.1.1', '2.2.2.2'],
			}),
		expectedQuery: undefined,
		expectedBody: ['1.1.1.1', '2.2.2.2'],
		response: undefined,
	},

	// Organization Users (8)
	{
		name: 'organizationUsers.list',
		operation: 'skyfire.organizationUsers.list',
		method: 'GET',
		path: '/api/v1/organizations/users',
		call: (e) =>
			e.organizationUsers.list(mockCtx, {
				pageSize: 50,
				pageCursor: 'aaron@example.com',
				filter: { orgMemberRole: 'REPRESENTATIVE', active: true },
			}),
		expectedQuery: {
			pageSize: 50,
			pageCursor: 'aaron@example.com',
			filter: '{"active":true,"orgMemberRole":"REPRESENTATIVE"}',
		},
		expectedBody: undefined,
		response: {
			data: [sampleOrgUser],
			nextPageCursor: 'ada@example.com',
		},
	},
	{
		name: 'organizationUsers.get',
		operation: 'skyfire.organizationUsers.get',
		method: 'GET',
		path: `/api/v1/organizations/users/${UUID_2}`,
		call: (e) => e.organizationUsers.get(mockCtx, { userId: UUID_2 }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: sampleOrgUser,
	},
	{
		name: 'organizationUsers.getByEmail',
		operation: 'skyfire.organizationUsers.getByEmail',
		method: 'GET',
		path: '/api/v1/organizations/users/email/ada%40example.com',
		call: (e) =>
			e.organizationUsers.getByEmail(mockCtx, { email: 'ada@example.com' }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: sampleOrgUser,
	},
	{
		name: 'organizationUsers.create',
		operation: 'skyfire.organizationUsers.create',
		method: 'POST',
		path: '/api/v1/organizations/users',
		call: (e) =>
			e.organizationUsers.create(mockCtx, {
				email: 'chloe@gmail.com',
				role: 'ADMIN',
				agentGroupId: UUID_5,
			}),
		expectedQuery: undefined,
		expectedBody: {
			email: 'chloe@gmail.com',
			role: 'ADMIN',
			agentGroupId: UUID_5,
		},
		response: {
			userId: UUID_2,
			buyerAgent: { id: UUID_3, apiKey: 'buyer-key-once' },
			userApiKey: 'admin-key-once',
		},
	},
	{
		name: 'organizationUsers.activate',
		operation: 'skyfire.organizationUsers.activate',
		method: 'PATCH',
		path: `/api/v1/organizations/users/${UUID_2}/activate`,
		call: (e) => e.organizationUsers.activate(mockCtx, { userId: UUID_2 }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: undefined,
	},
	{
		name: 'organizationUsers.deactivate',
		operation: 'skyfire.organizationUsers.deactivate',
		method: 'PATCH',
		path: `/api/v1/organizations/users/${UUID_2}/deactivate`,
		call: (e) => e.organizationUsers.deactivate(mockCtx, { userId: UUID_2 }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: undefined,
	},
	{
		name: 'organizationUsers.setPersonalData',
		operation: 'skyfire.organizationUsers.setPersonalData',
		method: 'POST',
		path: `/api/v1/organizations/users/${UUID_2}/personal-data`,
		call: (e) =>
			e.organizationUsers.setPersonalData(mockCtx, {
				userId: UUID_2,
				data: {
					person: {
						firstName: 'John',
						lastName: 'Doe',
						birthdate: '1990-01-01',
					},
					emailAddresses: [{ type: 'Personal', address: 'john@example.com' }],
				},
			}),
		expectedQuery: undefined,
		expectedBody: {
			data: {
				person: {
					firstName: 'John',
					lastName: 'Doe',
					birthdate: '1990-01-01',
				},
				emailAddresses: [{ type: 'Personal', address: 'john@example.com' }],
			},
		},
		response: undefined,
	},
	{
		name: 'organizationUsers.createSessionToken',
		operation: 'skyfire.organizationUsers.createSessionToken',
		method: 'POST',
		path: '/api/v1/auth/skyfire-session-token',
		call: (e) =>
			e.organizationUsers.createSessionToken(mockCtx, { userId: UUID_2 }),
		expectedQuery: undefined,
		expectedBody: { userId: UUID_2 },
		response: 'rADl8Cfi5AkaZXXlkMUuWdBKsvn3_uOMPN1tbladyZSz',
	},

	// Organization Agents (4)
	{
		name: 'organizationAgents.list',
		operation: 'skyfire.organizationAgents.list',
		method: 'GET',
		path: `/api/v1/organizations/users/${UUID_2}/agents`,
		call: (e) =>
			e.organizationAgents.list(mockCtx, {
				userId: UUID_2,
				agentGroupId: UUID_5,
			}),
		expectedQuery: { agentGroupId: UUID_5 },
		expectedBody: undefined,
		response: [
			{
				agentId: UUID_3,
				displayName: 'ShoppingBot',
				agentType: 'BUYER',
				active: true,
				status: 'group_inactive',
				agentGroupId: UUID_5,
				cards: [],
				preferredCardId: null,
			},
		],
	},
	{
		name: 'organizationAgents.createBuyer',
		operation: 'skyfire.organizationAgents.createBuyer',
		method: 'POST',
		path: `/api/v1/organizations/users/${UUID_2}/agents/buyer`,
		call: (e) =>
			e.organizationAgents.createBuyer(mockCtx, {
				userId: UUID_2,
				displayName: 'Procurement Agent',
			}),
		expectedQuery: undefined,
		expectedBody: { displayName: 'Procurement Agent' },
		response: { id: UUID_3, apiKey: 'buyer-agent-api-key' },
	},
	{
		name: 'organizationAgents.createSeller',
		operation: 'skyfire.organizationAgents.createSeller',
		method: 'POST',
		path: `/api/v1/organizations/users/${UUID_2}/agents/seller`,
		call: (e) =>
			e.organizationAgents.createSeller(mockCtx, {
				userId: UUID_2,
				displayName: 'Chloe Cupcakes',
			}),
		expectedQuery: undefined,
		expectedBody: { displayName: 'Chloe Cupcakes' },
		response: { id: UUID_3, apiKey: 'seller-agent-api-key' },
	},
	{
		name: 'organizationAgents.update',
		operation: 'skyfire.organizationAgents.update',
		method: 'PATCH',
		path: `/api/v1/organizations/users/${UUID_2}/agents/${UUID_3}`,
		call: (e) =>
			e.organizationAgents.update(mockCtx, {
				userId: UUID_2,
				agentId: UUID_3,
				displayName: 'Renamed Agent',
				active: true,
			}),
		expectedQuery: undefined,
		expectedBody: { displayName: 'Renamed Agent', active: true },
		response: undefined,
	},

	// Agent API Keys (4)
	{
		name: 'agentApiKeys.list',
		operation: 'skyfire.agentApiKeys.list',
		method: 'GET',
		path: `/api/v1/organizations/users/${UUID_2}/agents/${UUID_3}/api-keys`,
		call: (e) =>
			e.agentApiKeys.list(mockCtx, {
				userId: UUID_2,
				agentId: UUID_3,
				pageSize: 20,
				pageCursor: UUID_4,
			}),
		expectedQuery: { pageSize: 20, pageCursor: UUID_4 },
		expectedBody: undefined,
		response: {
			data: [
				{
					id: UUID_4,
					lastFour: '9f2c',
					active: true,
					notes: 'Q3 rotation',
					createdAt: '2026-08-28T17:04:11.000Z',
				},
			],
			nextPageCursor: UUID_4,
		},
	},
	{
		name: 'agentApiKeys.create',
		operation: 'skyfire.agentApiKeys.create',
		method: 'POST',
		path: `/api/v1/organizations/users/${UUID_2}/agents/${UUID_3}/api-keys`,
		call: (e) =>
			e.agentApiKeys.create(mockCtx, {
				userId: UUID_2,
				agentId: UUID_3,
				notes: 'Q3 rotation',
			}),
		expectedQuery: undefined,
		expectedBody: { notes: 'Q3 rotation' },
		response: {
			id: UUID_4,
			apiKey: 'b7e9d2c4-8f13-4a6e-9c05-1d2b8e4a9f2c',
			lastFour: '9f2c',
			active: true,
			notes: 'Q3 rotation',
			createdAt: '2026-08-28T17:04:11.000Z',
		},
	},
	{
		name: 'agentApiKeys.activate',
		operation: 'skyfire.agentApiKeys.activate',
		method: 'PATCH',
		path: `/api/v1/organizations/users/${UUID_2}/agents/${UUID_3}/api-keys/${UUID_4}/activate`,
		call: (e) =>
			e.agentApiKeys.activate(mockCtx, {
				userId: UUID_2,
				agentId: UUID_3,
				apiKeyId: UUID_4,
			}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: undefined,
	},
	{
		name: 'agentApiKeys.deactivate',
		operation: 'skyfire.agentApiKeys.deactivate',
		method: 'PATCH',
		path: `/api/v1/organizations/users/${UUID_2}/agents/${UUID_3}/api-keys/${UUID_4}/deactivate`,
		call: (e) =>
			e.agentApiKeys.deactivate(mockCtx, {
				userId: UUID_2,
				agentId: UUID_3,
				apiKeyId: UUID_4,
			}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: undefined,
	},

	// Agent Groups (7)
	{
		name: 'agentGroups.list',
		operation: 'skyfire.agentGroups.list',
		method: 'GET',
		path: '/api/v1/agent-groups',
		call: (e) =>
			e.agentGroups.list(mockCtx, {
				includeInactive: true,
				pageSize: 10,
				pageCursor: UUID_5,
			}),
		expectedQuery: {
			includeInactive: true,
			pageSize: 10,
			pageCursor: UUID_5,
		},
		expectedBody: undefined,
		response: [sampleAgentGroup, { ...sampleAgentGroup, description: null }],
	},
	{
		name: 'agentGroups.get',
		operation: 'skyfire.agentGroups.get',
		method: 'GET',
		path: `/api/v1/agent-groups/${UUID_5}`,
		call: (e) => e.agentGroups.get(mockCtx, { agentGroupId: UUID_5 }),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: sampleAgentGroup,
	},
	{
		name: 'agentGroups.listAgents',
		operation: 'skyfire.agentGroups.listAgents',
		method: 'GET',
		path: `/api/v1/agent-groups/${UUID_5}/agents`,
		call: (e) =>
			e.agentGroups.listAgents(mockCtx, {
				agentGroupId: UUID_5,
				includeUnenrolled: true,
				pageSize: 25,
				pageCursor: 'cursor-page-2',
			}),
		expectedQuery: {
			includeUnenrolled: true,
			pageSize: 25,
			pageCursor: 'cursor-page-2',
		},
		expectedBody: undefined,
		response: [
			{
				userId: UUID_2,
				agentId: UUID_3,
				displayName: 'ShoppingBot',
				agentActive: true,
				status: 'active',
				enrolled: true,
				enrolledAt: '2026-10-01T15:30:12.000Z',
				unenrolledAt: null,
			},
		],
	},
	{
		name: 'agentGroups.create',
		operation: 'skyfire.agentGroups.create',
		method: 'POST',
		path: '/api/v1/agent-groups',
		call: (e) =>
			e.agentGroups.create(mockCtx, {
				name: 'ShoppingBot',
				description: 'Shops on behalf of enrolled users',
			}),
		expectedQuery: undefined,
		expectedBody: {
			name: 'ShoppingBot',
			description: 'Shops on behalf of enrolled users',
		},
		response: sampleAgentGroup,
	},
	{
		name: 'agentGroups.update',
		operation: 'skyfire.agentGroups.update',
		method: 'PATCH',
		path: `/api/v1/agent-groups/${UUID_5}`,
		call: (e) =>
			e.agentGroups.update(mockCtx, {
				agentGroupId: UUID_5,
				name: 'Shopping Assistant',
				active: true,
			}),
		expectedQuery: undefined,
		expectedBody: {
			name: 'Shopping Assistant',
			active: true,
		},
		response: { ...sampleAgentGroup, name: 'Shopping Assistant' },
	},
	{
		name: 'agentGroups.enrollUser',
		operation: 'skyfire.agentGroups.enrollUser',
		method: 'PUT',
		path: `/api/v1/agent-groups/${UUID_5}/enrollments/${UUID_2}`,
		call: (e) =>
			e.agentGroups.enrollUser(mockCtx, {
				agentGroupId: UUID_5,
				userId: UUID_2,
			}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: {
			userId: UUID_2,
			agentId: UUID_3,
			agentGroupId: UUID_5,
			displayName: 'ShoppingBot',
			apiKey: 'enrolled-api-key',
		},
	},
	{
		name: 'agentGroups.unenrollUser',
		operation: 'skyfire.agentGroups.unenrollUser',
		method: 'DELETE',
		path: `/api/v1/agent-groups/${UUID_5}/enrollments/${UUID_2}`,
		call: (e) =>
			e.agentGroups.unenrollUser(mockCtx, {
				agentGroupId: UUID_5,
				userId: UUID_2,
			}),
		expectedQuery: undefined,
		expectedBody: undefined,
		response: undefined,
	},
];

describe('Skyfire public endpoints at the HTTP request seam', () => {
	const plugin = skyfire();
	const endpoints = plugin.endpoints;
	if (!endpoints) throw new Error('expected endpoints');

	beforeEach(() => {
		mockRequest.mockReset();
		mockLogEvent.mockReset();
	});

	it.each(SKYFIRE_SEAM_CASES)(
		'$name executes $method $path with skyfire-api-key header, expected query/body, retry config, and event log',
		async (tc) => {
			mockRequest.mockResolvedValueOnce(tc.response);

			const result = await tc.call(endpoints);

			expect(result).toEqual(tc.response);
			expect(mockRequest).toHaveBeenCalledTimes(1);
			const [cfg, reqOpts, extra] = mockRequest.mock.calls[0];
			expect(cfg.BASE).toBe(SKYFIRE_API_BASE);
			expect(cfg.TOKEN).toBeUndefined();
			expect(cfg.HEADERS).toEqual({
				Accept: 'application/json',
				'skyfire-api-key': 'skyfire-test-key',
			});
			expect(reqOpts.method).toBe(tc.method);
			expect(reqOpts.url).toBe(tc.path);
			expect(reqOpts.query).toEqual(tc.expectedQuery);
			expect(reqOpts.body).toEqual(tc.expectedBody);
			expect(reqOpts.mediaType).toBe(
				tc.expectedBody !== undefined
					? 'application/json; charset=utf-8'
					: undefined,
			);
			expect(extra.rateLimitConfig.maxRetries).toBe(
				tc.method === 'GET' ? 3 : 0,
			);
			expect(mockLogEvent).toHaveBeenCalledWith(
				mockCtx,
				tc.operation,
				{},
				'completed',
			);
		},
	);

	it('covers 100% of all 41 operations in the seam table', () => {
		expect(SKYFIRE_SEAM_CASES).toHaveLength(41);
		const names = new Set(SKYFIRE_SEAM_CASES.map((c) => c.name));
		expect(names.size).toBe(41);
		expect([...names].sort()).toEqual(
			Object.keys(skyfireEndpointSchemas).sort(),
		);
	});

	it('routes sandbox: true context calls to SKYFIRE_SANDBOX_API_BASE and handles optional/omitted bodies', async () => {
		const sandboxCtx: SkyfireContext = {
			...mockCtx,
			options: { sandbox: true },
		};
		mockRequest.mockResolvedValueOnce({
			available: '1',
			heldAmount: '0',
			pendingCharges: '0',
			pendingDeposits: '0',
		});
		await endpoints.agent.getBalance(sandboxCtx, {});
		expect(mockRequest.mock.calls[0][0].BASE).toBe(SKYFIRE_SANDBOX_API_BASE);

		mockRequest.mockResolvedValueOnce({
			id: UUID_4,
			apiKey: 'new-key',
			lastFour: '1234',
			active: true,
			createdAt: '2026-08-28T17:04:11.000Z',
		});
		await endpoints.agentApiKeys.create(mockCtx, {
			userId: UUID_2,
			agentId: UUID_3,
		});
		expect(mockRequest.mock.calls[1][1].body).toBeUndefined();
		expect(mockRequest.mock.calls[1][1].mediaType).toBeUndefined();
	});

	it('accepts documented empty, nullable, and variant responses', async () => {
		const emptyCharges = { data: [] };
		mockRequest.mockResolvedValueOnce(emptyCharges);
		await expect(
			endpoints.tokens.getCharges(mockCtx, { tokenId: UUID_1 }),
		).resolves.toEqual(emptyCharges);

		const invalidIntrospect = {
			isValid: false,
			validationError: 'invalid or expired jwt',
		};
		mockRequest.mockResolvedValueOnce(invalidIntrospect);
		await expect(
			endpoints.tokens.introspect(mockCtx, { token: 'bad-jwt' }),
		).resolves.toEqual(invalidIntrospect);

		const ungroupedAgentList = [
			{
				agentId: UUID_3,
				displayName: 'Buyer 1',
				agentType: 'BUYER' as const,
				active: true,
				status: 'active' as const,
				agentGroupId: null,
				cards: [],
				preferredCardId: null,
			},
		];
		mockRequest.mockResolvedValueOnce(ungroupedAgentList);
		await expect(
			endpoints.organizationAgents.list(mockCtx, { userId: UUID_2 }),
		).resolves.toEqual(ungroupedAgentList);

		const idempotentEnroll = {
			userId: UUID_2,
			agentId: UUID_3,
			agentGroupId: UUID_5,
			displayName: 'ShoppingBot',
		};
		mockRequest.mockResolvedValueOnce(idempotentEnroll);
		await expect(
			endpoints.agentGroups.enrollUser(mockCtx, {
				agentGroupId: UUID_5,
				userId: UUID_2,
			}),
		).resolves.toEqual(idempotentEnroll);
	});
});

describe('Skyfire schema boundary and validation regressions', () => {
	const plugin = skyfire();
	const endpoints = plugin.endpoints;
	if (!endpoints) throw new Error('expected endpoints');

	beforeEach(() => {
		mockRequest.mockReset();
	});

	it.each(['', '.', '..', 'a/b', 'a\\b', 'a"b', "a'b", 'a?b', 'not-a-uuid'])(
		'rejects unsafe or invalid route parameter %p before HTTP call',
		async (badId) => {
			await expect(
				endpoints.tokens.getCharges(mockCtx, { tokenId: badId }),
			).rejects.toBeInstanceOf(SkyfireValidationError);
			await expect(
				endpoints.directory.getService(mockCtx, { serviceId: badId }),
			).rejects.toBeInstanceOf(SkyfireValidationError);
			await expect(
				endpoints.sellerServices.get(mockCtx, { sellerServiceId: badId }),
			).rejects.toBeInstanceOf(SkyfireValidationError);
			await expect(
				endpoints.organizationUsers.get(mockCtx, { userId: badId }),
			).rejects.toBeInstanceOf(SkyfireValidationError);
			await expect(
				endpoints.organizationUsers.getByEmail(mockCtx, {
					email:
						badId === 'not-a-uuid' ||
						badId === '' ||
						badId === '.' ||
						badId === '..'
							? badId
							: `${badId}@example.com`,
				}),
			).rejects.toBeInstanceOf(SkyfireValidationError);
			await expect(
				endpoints.agentGroups.unenrollUser(mockCtx, {
					agentGroupId: badId,
					userId: UUID_2,
				}),
			).rejects.toBeInstanceOf(SkyfireValidationError);
			expect(mockRequest).not.toHaveBeenCalled();
		},
	);

	it('enforces tokens.create seller exclusivity, tokenAmount, identityPermissions, and card rules', async () => {
		await expect(
			endpoints.tokens.create(mockCtx, {
				type: 'kya',
				sellerServiceId: UUID_1,
				sellerDomainOrUrl: 'https://example.com',
			}),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		await expect(
			endpoints.tokens.create(mockCtx, { type: 'kya' }),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		await expect(
			endpoints.tokens.create(mockCtx, {
				type: 'kya',
				sellerServiceId: UUID_1,
				tokenAmount: '0.01',
			}),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		await expect(
			endpoints.tokens.create(mockCtx, {
				type: 'pay',
				sellerServiceId: UUID_1,
			}),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		await expect(
			endpoints.tokens.create(mockCtx, {
				type: 'pay',
				sellerServiceId: UUID_1,
				tokenAmount: '0.01',
				identityPermissions: ['given_name'],
			}),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		await expect(
			endpoints.tokens.create(mockCtx, {
				type: 'pay',
				sellerDomainOrUrl: 'https://example.com',
				tokenAmount: '19.99',
				additionalInfo: {
					card: {
						transaction: {},
						iframeData: { assuranceData: {} },
					},
				},
			}),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('enforces sellerServices.create type-specific URLs and organizationUsers/agentGroups bounds', async () => {
		await expect(
			endpoints.sellerServices.create(mockCtx, {
				name: 'API Service',
				description: 'Missing spec URL',
				tags: [],
				type: 'API',
				price: '0.01',
				priceModel: 'PAY_PER_USE',
				minimumTokenAmount: '0.01',
				humanIdentityRequirement: { individual: [], organization: [] },
			}),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		await expect(
			endpoints.organizationUsers.list(mockCtx, {
				pageSize: 1001,
			}),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		await expect(
			endpoints.organizationUsers.list(mockCtx, {
				filter: '{invalid-json',
			}),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		await expect(
			endpoints.agentGroups.create(mockCtx, {
				name: '   ',
				description: 'Valid description',
			}),
		).rejects.toBeInstanceOf(SkyfireValidationError);

		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rejects malformed responses with kind=output while preserving extra provider fields', async () => {
		mockRequest.mockResolvedValueOnce({
			...sampleDirectoryService,
			extra_provider_field: 'kept',
		});
		const parsed = await endpoints.directory.getService(mockCtx, {
			serviceId: UUID_1,
		});
		expect(parsed).toMatchObject({ extra_provider_field: 'kept' });

		mockRequest.mockResolvedValueOnce({ unexpected: true });
		const caught = await endpoints.directory
			.getService(mockCtx, { serviceId: UUID_1 })
			.catch((e: unknown) => e);
		expect(caught).toBeInstanceOf(SkyfireValidationError);
		if (!(caught instanceof SkyfireValidationError)) throw caught;
		expect(caught.kind).toBe('output');
	});

	it('preserves literal option inference on skyfire() overloads', () => {
		const defaultPlugin = skyfire();
		expect(defaultPlugin.options?.key).toBeUndefined();
		expect(defaultPlugin.options?.sandbox).toBeUndefined();

		const configuredKey = 'literal-skyfire-key';
		const configuredPlugin = skyfire({ key: configuredKey, sandbox: true });
		expect(configuredPlugin.options?.key).toBe(configuredKey);
		expect(configuredPlugin.options?.sandbox).toBe(true);
	});
});

describe('Skyfire error handlers and transport error sanitization', () => {
	beforeEach(() => {
		mockRequest.mockReset();
	});

	it('routes 429 ApiError through RATE_LIMIT_ERROR with Retry-After and maxRetries 0', async () => {
		const apiErr = new ApiError(
			{ method: 'GET', url: '/api/v1/agents/balance' },
			{
				url: `${SKYFIRE_API_BASE}/api/v1/agents/balance`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { code: 'RATE_LIMITED', message: 'Too Many Requests' },
			},
			'Too Many Requests',
			{ retryAfter: 3000 },
		);

		expect(errorHandlers.RATE_LIMIT_ERROR.match(apiErr)).toBe(true);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR.handler(apiErr),
		).resolves.toEqual({
			maxRetries: 0,
			headersRetryAfterMs: 3000,
		});
	});

	it('routes 401 and 403 ApiError through AUTH_ERROR and DEFAULT with maxRetries 0', async () => {
		for (const status of [401, 403]) {
			const apiErr = new ApiError(
				{ method: 'GET', url: '/api/v1/agents/balance' },
				{
					url: `${SKYFIRE_API_BASE}/api/v1/agents/balance`,
					ok: false,
					status,
					statusText: status === 401 ? 'Unauthorized' : 'Forbidden',
					body: {
						code: status === 401 ? 'NOT_AUTHORIZED' : 'FORBIDDEN',
						message: 'Auth failed',
					},
				},
				'Auth failed',
			);
			expect(errorHandlers.AUTH_ERROR.match(apiErr)).toBe(true);
			await expect(errorHandlers.AUTH_ERROR.handler()).resolves.toEqual({
				maxRetries: 0,
			});
		}

		expect(errorHandlers.DEFAULT.match(new Error('boom'))).toBe(true);
		await expect(errorHandlers.DEFAULT.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('strips headers, query, and request body from rethrown ApiError while preserving status, body, message, and retryAfter', async () => {
		const providerBody = { code: 'BAD_REQUEST', message: 'Invalid token' };
		mockRequest.mockRejectedValueOnce(
			new ApiError(
				{
					method: 'POST',
					url: '/api/v1/tokens/charge?secret_filter=foo',
					headers: { 'skyfire-api-key': 'super-secret-key' },
					body: { token: 'private-jwt-token', chargeAmount: '1.00' },
					query: { secret_filter: 'foo' },
				},
				{
					url: `${SKYFIRE_API_BASE}/api/v1/tokens/charge?secret_filter=foo`,
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: providerBody,
				},
				'Bad Request',
				{ retryAfter: 1500 },
			),
		);

		const caught = await makeSkyfireRequest(
			'/api/v1/tokens/charge',
			'test-key',
			{
				method: 'POST',
				body: { token: 'private-jwt-token', chargeAmount: '1.00' },
			},
		).catch((e: unknown) => e);

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError)) throw caught;
		expect(caught.status).toBe(400);
		expect(caught.message).toBe('Bad Request');
		expect(caught.body).toEqual(providerBody);
		expect(caught.retryAfter).toBe(1500);
		expect(caught.url).toBe(`${SKYFIRE_API_BASE}/api/v1/tokens/charge`);
		expect(caught.request.headers).toBeUndefined();
		expect(caught.request.body).toBeUndefined();
		expect(caught.request.query).toBeUndefined();
		expect(caught.request.url).toBe('/api/v1/tokens/charge');
	});

	it('rejects empty API key before making a network call', async () => {
		await expect(
			makeSkyfireRequest('/api/v1/agents/balance', '   '),
		).rejects.toBeInstanceOf(SkyfireAPIError);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
