jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn().mockResolvedValue('evt') };
});

import {
	BASE,
	endpoints,
	installFetchMock,
	jsonResponse,
	lastCall,
	makeCtx,
	makeManagedCtx,
	mockFetch,
	restoreFetchMock,
	sentBody,
	sentHeader,
} from './test-helpers';

beforeEach(installFetchMock);
afterEach(restoreFetchMock);

const row = {
	campaign: { id: '111', name: 'Search - Brand', status: 'ENABLED' },
	metrics: { clicks: '12', costMicros: '42000000' },
};

const mutateResult = {
	results: [{ resourceName: 'customers/1234567890/campaigns/111' }],
};

describe('request headers', () => {
	it('sends the OAuth token as a bearer', async () => {
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(makeCtx(), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(sentHeader('authorization')).toBe('Bearer test-token');
	});

	it('sends a stored developer token, which Google now ignores', async () => {
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(makeCtx(), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(sentHeader('developer-token')).toBe('dev-token');
	});

	it('calls without a developer token when none is stored', async () => {
		// Google stopped requiring the developer token on 2026-09-09.
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(makeCtx({ developerToken: null }), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(sentHeader('developer-token')).toBeNull();
		expect(sentHeader('authorization')).toBe('Bearer test-token');
	});

	it("sends the connection's login customer id", async () => {
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(makeCtx(), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(sentHeader('login-customer-id')).toBe('9999999999');
	});

	it('strips hyphens from a stored login customer id', async () => {
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(
			makeCtx({ loginCustomerId: '999-999-9999' }),
			{
				customerId: '1234567890',
				query: 'SELECT campaign.id FROM campaign',
			},
		);

		expect(sentHeader('login-customer-id')).toBe('9999999999');
	});

	it('omits login-customer-id when none is stored', async () => {
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(makeCtx({ loginCustomerId: null }), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(sentHeader('login-customer-id')).toBeNull();
	});

	it('falls back to the integration-level login customer id older setups stored', async () => {
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(
			makeCtx({
				loginCustomerId: null,
				integrationLoginCustomerId: '888-888-8888',
			}),
			{
				customerId: '1234567890',
				query: 'SELECT campaign.id FROM campaign',
			},
		);

		expect(sentHeader('login-customer-id')).toBe('8888888888');
	});

	it("prefers the connection's value over the integration-level one", async () => {
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(
			makeCtx({
				loginCustomerId: '7777777777',
				integrationLoginCustomerId: '8888888888',
			}),
			{
				customerId: '1234567890',
				query: 'SELECT campaign.id FROM campaign',
			},
		);

		expect(sentHeader('login-customer-id')).toBe('7777777777');
	});

	it("lets a call's loginCustomerId override the stored one", async () => {
		mockFetch(jsonResponse(mutateResult));

		await endpoints.campaigns.update(makeCtx(), {
			customerId: '1234567890',
			loginCustomerId: '555-555-5555',
			campaignId: '111',
			campaign: { status: 'PAUSED' },
			updateMask: 'status',
		});

		expect(sentHeader('login-customer-id')).toBe('5555555555');
		// The override is a header, never part of the request body.
		expect(sentBody()).not.toHaveProperty('loginCustomerId');
	});

	it("refuses a call's loginCustomerId that is not digits before sending", async () => {
		await expect(
			endpoints.reporting.search(makeCtx(), {
				customerId: '1234567890',
				loginCustomerId: 'manager',
				query: 'SELECT campaign.id FROM campaign',
			}),
		).rejects.toThrow(/Invalid Google Ads customer ID/);
		expect(globalThis.fetch).not.toHaveBeenCalled();
	});
});

describe('managed connections', () => {
	it('calls with the managed token and no developer token', async () => {
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(makeManagedCtx(), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(sentHeader('authorization')).toBe('Bearer managed-token');
		expect(sentHeader('developer-token')).toBeNull();
		expect(sentHeader('login-customer-id')).toBeNull();
	});

	it("sends the connection's login customer id", async () => {
		mockFetch(jsonResponse({ results: [row] }));

		await endpoints.reporting.search(
			makeManagedCtx({ loginCustomerId: '999-999-9999' }),
			{
				customerId: '1234567890',
				query: 'SELECT campaign.id FROM campaign',
			},
		);

		expect(sentHeader('login-customer-id')).toBe('9999999999');
	});

	it("takes a call's loginCustomerId when the connection stores none", async () => {
		mockFetch(jsonResponse([{ results: [row] }]));

		await endpoints.reporting.searchStream(makeManagedCtx(), {
			customerId: '1234567890',
			loginCustomerId: '4444444444',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(sentHeader('login-customer-id')).toBe('4444444444');
	});
});

describe('reporting.search', () => {
	it('posts the query to googleAds:search', async () => {
		mockFetch(jsonResponse({ results: [row] }));

		const result = await endpoints.reporting.search(makeCtx(), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
			pageToken: 'next',
		});

		expect(lastCall().init.method).toBe('POST');
		expect(lastCall().url).toBe(
			`${BASE}/customers/1234567890/googleAds:search`,
		);
		// No pageSize: v26 pages at a fixed 10,000 rows.
		expect(sentBody()).toEqual({
			query: 'SELECT campaign.id FROM campaign',
			pageToken: 'next',
		});
		expect(result.results).toHaveLength(1);
	});

	it('strips hyphens from a hyphenated customer id', async () => {
		mockFetch(jsonResponse({ results: [] }));

		await endpoints.reporting.search(makeCtx(), {
			customerId: '123-456-7890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(lastCall().url).toBe(
			`${BASE}/customers/1234567890/googleAds:search`,
		);
	});

	it('returns the next page token and omits nothing it was not sent', async () => {
		mockFetch(jsonResponse({ results: [], nextPageToken: 'tok' }));

		const result = await endpoints.reporting.search(makeCtx(), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(result.nextPageToken).toBe('tok');
		expect(sentBody()).toEqual({ query: 'SELECT campaign.id FROM campaign' });
	});

	it('passes validateOnly through', async () => {
		mockFetch(jsonResponse({}));

		await endpoints.reporting.search(makeCtx(), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
			validateOnly: true,
		});

		expect(sentBody()).toEqual({
			query: 'SELECT campaign.id FROM campaign',
			validateOnly: true,
		});
	});

	it('rejects a page size, which v26 no longer accepts', async () => {
		await expect(
			endpoints.reporting.search(makeCtx(), {
				customerId: '1234567890',
				query: 'SELECT campaign.id FROM campaign',
				pageSize: 10_000,
			} as never),
		).rejects.toMatchObject({ name: 'ZodError' });
		expect(globalThis.fetch).not.toHaveBeenCalled();
	});
});

describe('reporting.searchStream', () => {
	it('flattens the array of response objects into one result list', async () => {
		mockFetch(
			jsonResponse([
				{ results: [row], fieldMask: 'campaign.id' },
				{ results: [{ campaign: { id: '222' } }] },
			]),
		);

		const result = await endpoints.reporting.searchStream(makeCtx(), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(lastCall().url).toBe(
			`${BASE}/customers/1234567890/googleAds:searchStream`,
		);
		// SearchGoogleAdsStreamRequest has no validateOnly or paging fields.
		expect(sentBody()).toEqual({ query: 'SELECT campaign.id FROM campaign' });
		expect(result.results).toHaveLength(2);
		expect(result.fieldMask).toBe('campaign.id');
	});

	it('keeps an empty stream as an empty result list', async () => {
		mockFetch(jsonResponse([]));

		const result = await endpoints.reporting.searchStream(makeCtx(), {
			customerId: '1234567890',
			query: 'SELECT campaign.id FROM campaign',
		});

		expect(result.results).toEqual([]);
	});
});

describe('campaigns', () => {
	it('creates a campaign with one create operation', async () => {
		mockFetch(jsonResponse(mutateResult));

		await endpoints.campaigns.create(makeCtx(), {
			customerId: '1234567890',
			campaign: {
				name: 'Search - Brand',
				advertisingChannelType: 'SEARCH',
				campaignBudget: 'customers/1234567890/campaignBudgets/789',
				containsEuPoliticalAdvertising:
					'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING',
				manualCpc: {},
			},
		});

		expect(lastCall().url).toBe(
			`${BASE}/customers/1234567890/campaigns:mutate`,
		);
		expect(sentBody()).toEqual({
			operations: [
				{
					create: {
						name: 'Search - Brand',
						advertisingChannelType: 'SEARCH',
						campaignBudget: 'customers/1234567890/campaignBudgets/789',
						containsEuPoliticalAdvertising:
							'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING',
						manualCpc: {},
					},
				},
			],
		});
	});

	it('refuses a campaign with no bidding strategy', async () => {
		await expect(
			endpoints.campaigns.create(makeCtx(), {
				customerId: '1234567890',
				campaign: {
					name: 'No strategy',
					advertisingChannelType: 'SEARCH',
					campaignBudget: 'customers/1234567890/campaignBudgets/789',
					containsEuPoliticalAdvertising:
						'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING',
				},
			}),
		).rejects.toMatchObject({ name: 'ZodError' });
	});

	it('refuses two bidding strategies on one campaign', async () => {
		await expect(
			endpoints.campaigns.create(makeCtx(), {
				customerId: '1234567890',
				campaign: {
					name: 'Two strategies',
					advertisingChannelType: 'SEARCH',
					campaignBudget: 'customers/1234567890/campaignBudgets/789',
					containsEuPoliticalAdvertising:
						'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING',
					manualCpc: {},
					targetSpend: {},
				},
			}),
		).rejects.toMatchObject({ name: 'ZodError' });
	});

	it('updates a campaign with a resource name and an update mask', async () => {
		mockFetch(jsonResponse(mutateResult));

		await endpoints.campaigns.update(makeCtx(), {
			customerId: '1234567890',
			campaignId: '111',
			campaign: { name: 'Renamed', status: 'PAUSED' },
			updateMask: 'name,status',
		});

		expect(sentBody()).toEqual({
			operations: [
				{
					update: {
						resourceName: 'customers/1234567890/campaigns/111',
						name: 'Renamed',
						status: 'PAUSED',
					},
					updateMask: 'name,status',
				},
			],
		});
	});

	it('accepts a full resource name as the campaign id', async () => {
		mockFetch(jsonResponse(mutateResult));

		await endpoints.campaigns.update(makeCtx(), {
			customerId: '1234567890',
			campaignId: 'customers/1234567890/campaigns/111',
			campaign: { status: 'PAUSED' },
			updateMask: 'status',
		});

		expect(sentBody()).toMatchObject({
			operations: [
				{
					update: { resourceName: 'customers/1234567890/campaigns/111' },
				},
			],
		});
	});

	it('refuses an update with no update mask', async () => {
		await expect(
			endpoints.campaigns.update(makeCtx(), {
				customerId: '1234567890',
				campaignId: '111',
				campaign: { status: 'PAUSED' },
				updateMask: '',
			}),
		).rejects.toMatchObject({ name: 'ZodError' });
	});

	it('removes a campaign by resource name only', async () => {
		mockFetch(jsonResponse(mutateResult));

		await endpoints.campaigns.remove(makeCtx(), {
			customerId: '1234567890',
			campaignId: '111',
		});

		expect(sentBody()).toEqual({
			operations: [{ remove: 'customers/1234567890/campaigns/111' }],
		});
	});

	it('rejects a badly formed campaign resource name without echoing it', async () => {
		const attempt = endpoints.campaigns.remove(makeCtx(), {
			customerId: '1234567890',
			campaignId: 'customers/1234567890/adGroups/1',
		});

		await expect(attempt).rejects.toThrow(/Invalid campaigns resource name/);
		await expect(attempt).rejects.not.toThrow(/1234567890/);
		expect(globalThis.fetch).not.toHaveBeenCalled();
	});

	it('rejects a bad campaign id without echoing it', async () => {
		const attempt = endpoints.campaigns.update(makeCtx(), {
			customerId: '1234567890',
			campaignId: 'brand-campaign',
			campaign: { status: 'PAUSED' },
			updateMask: 'status',
		});

		await expect(attempt).rejects.toThrow(/Invalid campaigns id/);
		await expect(attempt).rejects.not.toThrow(/brand-campaign/);
	});
});

describe('campaign budgets', () => {
	it('creates a budget with the amount in micros', async () => {
		mockFetch(jsonResponse({ results: [{ resourceName: 'budgets/1' }] }));

		await endpoints.campaignBudgets.create(makeCtx(), {
			customerId: '1234567890',
			campaignBudget: {
				name: 'Brand budget',
				amountMicros: '5000000',
				deliveryMethod: 'STANDARD',
			},
		});

		expect(lastCall().url).toBe(
			`${BASE}/customers/1234567890/campaignBudgets:mutate`,
		);
		expect(sentBody()).toEqual({
			operations: [
				{
					create: {
						name: 'Brand budget',
						amountMicros: '5000000',
						deliveryMethod: 'STANDARD',
					},
				},
			],
		});
	});

	it('updates the amount with a resource name and mask', async () => {
		mockFetch(jsonResponse({ results: [{ resourceName: 'budgets/1' }] }));

		await endpoints.campaignBudgets.update(makeCtx(), {
			customerId: '1234567890',
			campaignBudgetId: '789',
			campaignBudget: { amountMicros: '7500000' },
			updateMask: 'amountMicros',
		});

		expect(sentBody()).toEqual({
			operations: [
				{
					update: {
						resourceName: 'customers/1234567890/campaignBudgets/789',
						amountMicros: '7500000',
					},
					updateMask: 'amountMicros',
				},
			],
		});
	});
});

describe('ad groups', () => {
	it('creates an ad group inside a campaign', async () => {
		mockFetch(jsonResponse({ results: [{ resourceName: 'adGroups/1' }] }));

		await endpoints.adGroups.create(makeCtx(), {
			customerId: '1234567890',
			adGroup: {
				name: 'Brand keywords',
				campaign: 'customers/1234567890/campaigns/111',
				type: 'SEARCH_STANDARD',
				cpcBidMicros: '1000000',
			},
		});

		expect(lastCall().url).toBe(`${BASE}/customers/1234567890/adGroups:mutate`);
		expect(sentBody()).toEqual({
			operations: [
				{
					create: {
						name: 'Brand keywords',
						campaign: 'customers/1234567890/campaigns/111',
						type: 'SEARCH_STANDARD',
						cpcBidMicros: '1000000',
					},
				},
			],
		});
	});

	it('pauses an ad group through an update', async () => {
		mockFetch(jsonResponse({ results: [{ resourceName: 'adGroups/1' }] }));

		await endpoints.adGroups.update(makeCtx(), {
			customerId: '1234567890',
			adGroupId: '222',
			adGroup: { status: 'PAUSED' },
			updateMask: 'status',
		});

		expect(sentBody()).toEqual({
			operations: [
				{
					update: {
						resourceName: 'customers/1234567890/adGroups/222',
						status: 'PAUSED',
					},
					updateMask: 'status',
				},
			],
		});
	});
});

describe('customers', () => {
	it('lists accessible customers with a GET and no customer path', async () => {
		mockFetch(jsonResponse({ resourceNames: ['customers/1234567890'] }));

		const result = await endpoints.customers.listAccessible(makeCtx(), {});

		expect(lastCall().init.method).toBe('GET');
		expect(lastCall().url).toBe(`${BASE}/customers:listAccessibleCustomers`);
		expect(result.resourceNames).toEqual(['customers/1234567890']);
	});

	it('updates the customer record with one operation and one result', async () => {
		mockFetch(
			jsonResponse({ result: { resourceName: 'customers/1234567890' } }),
		);

		const result = await endpoints.customers.update(makeCtx(), {
			customerId: '1234567890',
			customer: { autoTaggingEnabled: true },
			updateMask: 'autoTaggingEnabled',
		});

		expect(lastCall().url).toBe(`${BASE}/customers/1234567890:mutate`);
		// customers:mutate takes `operation`, not `operations`.
		expect(sentBody()).toEqual({
			operation: {
				update: {
					resourceName: 'customers/1234567890',
					autoTaggingEnabled: true,
				},
				updateMask: 'autoTaggingEnabled',
			},
		});
		expect(result.result?.resourceName).toBe('customers/1234567890');
	});
});

describe('googleAdsFields', () => {
	it('searches the queryable fields with no customer path', async () => {
		mockFetch(jsonResponse({ results: [{ name: 'campaign.id' }] }));

		const result = await endpoints.googleAdsFields.search(makeCtx(), {
			// GoogleAdsFieldService queries take no FROM clause.
			query: "SELECT name WHERE name = 'campaign.id'",
			pageSize: 50,
		});

		expect(lastCall().url).toBe(`${BASE}/googleAdsFields:search`);
		expect(sentBody()).toEqual({
			query: "SELECT name WHERE name = 'campaign.id'",
			pageSize: 50,
		});
		expect(result.results).toHaveLength(1);
	});
});

describe('reporting.mutate', () => {
	it('passes several entity operations in one mutateOperations array', async () => {
		// MutateGoogleAdsResponse: one oneof entry per operation, keyed by entity.
		mockFetch(
			jsonResponse({
				mutateOperationResponses: [
					{ campaignResult: { resourceName: 'customers/1/campaigns/2' } },
					{ adGroupResult: { resourceName: 'customers/1/adGroups/3' } },
				],
			}),
		);

		const result = await endpoints.reporting.mutate(makeCtx(), {
			customerId: '1234567890',
			mutateOperations: [
				{ campaignOperation: { remove: 'customers/1/campaigns/2' } },
				{ adGroupOperation: { remove: 'customers/1/adGroups/3' } },
			],
			partialFailure: true,
		});

		expect(lastCall().url).toBe(
			`${BASE}/customers/1234567890/googleAds:mutate`,
		);
		expect(sentBody()).toEqual({
			mutateOperations: [
				{ campaignOperation: { remove: 'customers/1/campaigns/2' } },
				{ adGroupOperation: { remove: 'customers/1/adGroups/3' } },
			],
			partialFailure: true,
		});
		expect(result.mutateOperationResponses).toEqual([
			{ campaignResult: { resourceName: 'customers/1/campaigns/2' } },
			{ adGroupResult: { resourceName: 'customers/1/adGroups/3' } },
		]);
	});

	it('keeps the mutated resource when MUTABLE_RESOURCE is asked for', async () => {
		mockFetch(
			jsonResponse({
				mutateOperationResponses: [
					{
						campaignResult: {
							resourceName: 'customers/1/campaigns/2',
							campaign: { status: 'PAUSED' },
						},
					},
				],
			}),
		);

		const result = await endpoints.reporting.mutate(makeCtx(), {
			customerId: '1234567890',
			mutateOperations: [
				{
					campaignOperation: {
						update: {
							resourceName: 'customers/1/campaigns/2',
							status: 'PAUSED',
						},
						updateMask: 'status',
					},
				},
			],
			responseContentType: 'MUTABLE_RESOURCE',
		});

		expect(result.mutateOperationResponses?.[0]?.campaignResult).toEqual({
			resourceName: 'customers/1/campaigns/2',
			campaign: { status: 'PAUSED' },
		});
	});

	it('accepts the empty answer of a validate-only mutate', async () => {
		mockFetch(jsonResponse({}));

		const result = await endpoints.reporting.mutate(makeCtx(), {
			customerId: '1234567890',
			mutateOperations: [
				{ campaignOperation: { remove: 'customers/1/campaigns/2' } },
			],
			validateOnly: true,
		});

		expect(sentBody()).toMatchObject({ validateOnly: true });
		expect(result.mutateOperationResponses ?? []).toEqual([]);
	});

	it('refuses an empty operation list', async () => {
		await expect(
			endpoints.reporting.mutate(makeCtx(), {
				customerId: '1234567890',
				mutateOperations: [],
			}),
		).rejects.toMatchObject({ name: 'ZodError' });
	});
});
