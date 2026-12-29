import { createHash } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	MICROSOFTADVERTISING_SANDBOX_DEVELOPER_TOKEN,
	microsoftAdvertisingAccountHeaders,
	microsoftAdvertisingSandbox,
} from './account';
import { microsoftadvertisingErrorMessage, withoutRequestData } from './client';
import type { MicrosoftAdvertisingImpressionBasedRemarketingList } from './endpoints/operation-types';
import { errorHandlers } from './error-handlers';
import {
	MICROSOFTADVERTISING_DEFAULT_SCOPES,
	microsoftadvertising,
} from './index';

// Literal requests and responses from the Bing Ads API v13 reference
// (learn.microsoft.com/advertising: AddCampaigns, GetUser, SubmitGenerateReport,
// DownloadCampaignsByAccountIds and GetKeywordIdeas REST templates, the Request
// Header Elements, the AdApiFaultDetail / ApiFaultDetail fault objects and the
// operation error codes), independent of the generated route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const token = 'fixture-access-token';
const developerToken = 'fixture-developer-token';
const customerId = '251873421';
const accountId = '180512345';

type Call = { url: string; method?: string; headers: Headers; body?: string };
function record(response: (call: Call) => Response) {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input, init) => {
		const call = {
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: init?.body === undefined ? undefined : String(init.body),
		};
		calls.push(call);
		return response(call);
	});
	return calls;
}

const api = (options: Parameters<typeof microsoftadvertising>[0] = {}) =>
	createCorsair({
		plugins: [
			microsoftadvertising({
				key: token,
				developerToken,
				customerId,
				accountId,
				...options,
			}),
		],
	}).microsoftadvertising.api;

describe('Microsoft Advertising services', () => {
	it('adds a campaign on the Campaign Management host with every header', async () => {
		const calls = record(() =>
			Response.json({ CampaignIds: ['804003141'], PartialErrors: [] }),
		);
		const result = await api().campaigns.add({
			AccountId: accountId,
			Campaigns: [
				{
					Name: 'Trail running - Search US',
					BudgetType: 'DailyBudgetStandard',
					DailyBudget: 50,
					TimeZone: 'PacificTimeUSCanadaTijuana',
					Languages: ['All'],
				},
			],
		});
		expect(result).toMatchObject({ CampaignIds: ['804003141'] });
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.url).toBe(
			'https://campaign.api.bingads.microsoft.com/CampaignManagement/v13/Campaigns',
		);
		const headers = calls[0]?.headers;
		expect(headers?.get('authorization')).toBe(`Bearer ${token}`);
		expect(headers?.get('developertoken')).toBe(developerToken);
		expect(headers?.get('customerid')).toBe(customerId);
		expect(headers?.get('customeraccountid')).toBe(accountId);
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			AccountId: accountId,
			Campaigns: [
				{
					Name: 'Trail running - Search US',
					BudgetType: 'DailyBudgetStandard',
					DailyBudget: 50,
					TimeZone: 'PacificTimeUSCanadaTijuana',
					Languages: ['All'],
				},
			],
		});
	});

	it('returns per-item failures in PartialErrors instead of throwing', async () => {
		const partial = {
			CampaignIds: [null],
			PartialErrors: [
				{
					Code: 1118,
					ErrorCode: 'CampaignServiceCampaignNameDuplicate',
					Index: 0,
					Message: 'A campaign with the specified name already exists.',
					Type: 'BatchError',
				},
			],
		};
		record(() => Response.json(partial));
		await expect(
			api().campaigns.add({
				AccountId: accountId,
				Campaigns: [{ Name: 'Trail running - Search US' }],
			}),
		).resolves.toMatchObject(partial);
	});

	it.each([
		[
			'customerManagement.getUser',
			() => api().customerManagement.getUser({ UserId: '712345670' }),
			'https://clientcenter.api.bingads.microsoft.com/CustomerManagement/v13/User/Query',
		],
		[
			'reports.submit',
			() =>
				api().reports.submit({
					ReportRequest: {
						Type: 'CampaignPerformanceReportRequest',
						Format: 'Csv',
						Aggregation: 'Daily',
						Columns: ['TimePeriod', 'CampaignName', 'Clicks'],
						Scope: { AccountIds: [accountId] },
						Time: { PredefinedTime: 'LastSevenDays' },
					},
				}),
			'https://reporting.api.bingads.microsoft.com/Reporting/v13/GenerateReport/Submit',
		],
		[
			'bulk.downloadCampaignsByAccountIds',
			() =>
				api().bulk.downloadCampaignsByAccountIds({
					AccountIds: [accountId],
					DataScope: 'EntityData',
					DownloadEntities: ['Campaigns'],
					FormatVersion: '6.0',
				}),
			'https://bulk.api.bingads.microsoft.com/Bulk/v13/Campaigns/DownloadByAccountIds',
		],
		[
			'adInsight.listKeywordIdeas',
			() =>
				api().adInsight.listKeywordIdeas({
					ExpandIdeas: true,
					IdeaAttributes: ['Keyword', 'MonthlySearchCounts'],
					SearchParameters: [
						{ Type: 'QuerySearchParameter', Queries: ['trail running shoes'] },
					],
				}),
			'https://adinsight.api.bingads.microsoft.com/AdInsight/v13/KeywordIdeas/query',
		],
		[
			'billing.searchInsertionOrders',
			() =>
				api().billing.searchInsertionOrders({
					Predicates: [
						{ Field: 'AccountId', Operator: 'Equals', Value: accountId },
					],
				}),
			'https://clientcenter.api.bingads.microsoft.com/CustomerBilling/v13/InsertionOrders/Search',
		],
	])('sends %s to its own service host', async (_name, call, url) => {
		const calls = record(() => Response.json({}));
		await call();
		expect(calls[0]?.url).toBe(url);
	});

	it("sends the sandbox to the sandbox hosts with Microsoft's universal developer token", async () => {
		const calls = record(() => Response.json({ User: { Id: '712345670' } }));
		await createCorsair({
			plugins: [microsoftadvertising({ key: token, sandbox: true })],
		}).microsoftadvertising.api.customerManagement.getUser({});
		expect(calls[0]?.url).toBe(
			'https://clientcenter.api.sandbox.bingads.microsoft.com/CustomerManagement/v13/User/Query',
		);
		expect(calls[0]?.headers.get('developertoken')).toBe(
			MICROSOFTADVERTISING_SANDBOX_DEVELOPER_TOKEN,
		);
		expect(MICROSOFTADVERTISING_SANDBOX_DEVELOPER_TOKEN).toBe('BBD37VB98');
	});

	it('refuses a production call without a developer token before sending it', async () => {
		const calls = record(() => Response.json({}));
		await expect(
			createCorsair({
				plugins: [microsoftadvertising({ key: token })],
			}).microsoftadvertising.api.customerManagement.getUser({}),
		).rejects.toThrow(/needs a developer token/);
		expect(calls).toHaveLength(0);
	});

	it('keeps a refused customer header value out of the error', async () => {
		record(() => Response.json({ User: { Id: '712345670' } }));
		const error = await api()
			.customerManagement.getUser({ customerId: '251873421\ninvalid' })
			.then(
				() => undefined,
				(reason: Error) => reason,
			);
		expect(error).toBeDefined();
		expect(String(error?.message)).not.toContain('251873421');
	});

	it("lets a call's own customerId and customerAccountId win over the defaults", async () => {
		const calls = record(() => Response.json({ Campaigns: [] }));
		await api().campaigns.listByAccountId({
			AccountId: '180598765',
			CampaignType: 'Search',
			customerId: '251800000',
			customerAccountId: '180598765',
		});
		expect(calls[0]?.headers.get('customerid')).toBe('251800000');
		expect(calls[0]?.headers.get('customeraccountid')).toBe('180598765');
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			AccountId: '180598765',
			CampaignType: 'Search',
		});
	});
});

describe('Microsoft Advertising account headers', () => {
	const stored = (value: string | null) => async () => value;

	it("uses the default tenant's options first", async () => {
		await expect(
			microsoftAdvertisingAccountHeaders({
				options: { developerToken, customerId, accountId },
				keys: {
					get_developer_token: stored('stored-token'),
					get_customer_id: stored('999'),
					get_account_id: stored('888'),
				},
			}),
		).resolves.toEqual({
			DeveloperToken: developerToken,
			CustomerId: customerId,
			CustomerAccountId: accountId,
		});
	});

	it("uses a named tenant's stored values over the factory options", async () => {
		await expect(
			microsoftAdvertisingAccountHeaders({
				tenantId: 'northwind',
				options: { developerToken, customerId, accountId },
				keys: {
					get_developer_token: stored('fixture-tenant-developer-token'),
					get_customer_id: stored('251899999'),
					get_account_id: stored('180599999'),
				},
			}),
		).resolves.toEqual({
			DeveloperToken: 'fixture-tenant-developer-token',
			CustomerId: '251899999',
			CustomerAccountId: '180599999',
		});
	});

	it("reads oauth_2's developer token from the integration", async () => {
		await expect(
			microsoftAdvertisingAccountHeaders({
				tenantId: 'northwind',
				options: {},
				keys: {
					get_integration_credentials: async () => ({
						client_id: '4d5e6f70-1a2b-4c3d-9e8f-0a1b2c3d4e5f',
						developer_token: 'fixture-tenant-developer-token',
					}),
					get_customer_id: stored(null),
					get_account_id: stored(null),
				},
			}),
		).resolves.toEqual({ DeveloperToken: 'fixture-tenant-developer-token' });
	});
});

describe('Microsoft Advertising sandbox per tenant', () => {
	const stored = (value: string | null) => async () => value;

	it.each([
		['the default tenant with sandbox: true', 'default', true, null, true],
		[
			'the default tenant with sandbox: false over a stored sandbox',
			'default',
			false,
			'sandbox',
			false,
		],
		[
			'the default tenant without the option, from its stored environment',
			'default',
			undefined,
			'sandbox',
			true,
		],
		[
			'a named tenant, whatever the option says',
			'northwind',
			true,
			null,
			false,
		],
		[
			'a named tenant with a stored sandbox environment',
			'northwind',
			undefined,
			'Sandbox',
			true,
		],
		[
			'a named tenant stored as production',
			'northwind',
			true,
			'production',
			false,
		],
	] as const)('%s', async (_name, tenantId, sandbox, environment, expected) => {
		await expect(
			microsoftAdvertisingSandbox({
				tenantId,
				options: { sandbox },
				keys: { get_environment: stored(environment) },
			}),
		).resolves.toBe(expected);
	});

	it('refuses a stored environment it does not know', async () => {
		await expect(
			microsoftAdvertisingSandbox({
				tenantId: 'northwind',
				options: {},
				keys: { get_environment: stored('staging') },
			}),
		).rejects.toThrow(/sandbox or production/);
	});

	it("doesn't give a named tenant the universal sandbox token from the default tenant's option", async () => {
		await expect(
			microsoftAdvertisingAccountHeaders({
				tenantId: 'northwind',
				options: { sandbox: true },
				keys: {
					get_developer_token: stored(null),
					get_environment: stored(null),
				},
			}),
		).rejects.toThrow(/needs a developer token/);
		await expect(
			microsoftAdvertisingAccountHeaders({
				tenantId: 'northwind',
				options: {},
				keys: {
					get_developer_token: stored(null),
					get_environment: stored('sandbox'),
				},
			}),
		).resolves.toEqual({
			DeveloperToken: MICROSOFTADVERTISING_SANDBOX_DEVELOPER_TOKEN,
		});
	});
});

describe('Microsoft Advertising documented shapes', () => {
	const association = {
		EntityId: '7001',
		MediaEnabledEntity: 'ImageAdExtension',
		MediaId: '5001',
	};

	// The REST JSON template lists MediaAssociation objects flat; the SOAP
	// contract and the SDKs nest one list per media id. Both are read, and the
	// null of a media with no association keeps its position.
	it.each([
		['flat (the REST template)', [association, null]],
		['nested (the SOAP contract)', [[association], null]],
	])('reads %s media associations', async (_name, MediaAssociations) => {
		record(() => Response.json({ MediaAssociations, PartialErrors: [] }));
		await expect(
			api().media.listAssociations({
				MediaEnabledEntities: 'ImageAdExtension',
				MediaIds: ['5001', '5002'],
			}),
		).resolves.toMatchObject({ MediaAssociations });
	});

	it('reads a flat PartialErrors list after a partly applied billing group change', async () => {
		const partial = {
			PartialErrors: [
				{
					Code: 3120,
					Details: '',
					ErrorCode: 'InvalidAccountId',
					Message: 'The account ID is invalid.',
				},
			],
		};
		record(() => Response.json(partial));
		await expect(
			api().billing.updateGroupAccounts({
				CustomerId: customerId,
				BillingGroupId: '9901',
				AccountsToAdd: [accountId, '180500000'],
			}),
		).resolves.toMatchObject(partial);
	});

	it('keeps the null of a campaign that was not added to an impression-based list', async () => {
		const list = {
			Type: 'ImpressionBasedRemarketingList',
			Id: '6060',
			Name: 'Saw the spring video',
			CampaignIds: ['101', null],
			AdGroupIds: null,
		};
		record(() => Response.json({ Audiences: [list], PartialErrors: [] }));
		await expect(
			api().audiences.listByIds({
				Type: 'ImpressionBasedRemarketingList',
				AudienceIds: ['6060'],
			}),
		).resolves.toMatchObject({ Audiences: [list] });
		// Fails type-checking unless the documented positional nulls are typed.
		const position: NonNullable<
			MicrosoftAdvertisingImpressionBasedRemarketingList['CampaignIds']
		>[number] = null;
		expect(position).toBeNull();
	});

	it('reads audience estimates by ad type as objects', async () => {
		const range = {
			High: { Value: 12, Unit: 'Thousand' },
			Low: { Value: 9, Unit: 'Thousand' },
		};
		const estimate = {
			EstImpressionByType: [{ AdType: 1, RangeResult: range }],
			EstCTRByType: [{ AdType: 1, RangeResult: { High: 0.021, Low: 0.012 } }],
			EstReachImpressionByType: [
				{ AdType: 1, Result: { Value: 4, Unit: 'Thousand' } },
			],
			EstClickByType: [],
		};
		record(() => Response.json(estimate));
		await expect(
			api().adInsight.getAudienceFullEstimation({ DailyBudget: 50, Bid: 1.5 }),
		).resolves.toMatchObject(estimate);
	});

	it('submits a bid strategy report with the documented empty Filter and refuses an unknown field', async () => {
		type ReportRequest = NonNullable<
			NonNullable<
				Parameters<ReturnType<typeof api>['reports']['submit']>[0]
			>['ReportRequest']
		>;
		const request: ReportRequest = {
			Type: 'BidStrategyReportRequest',
			Format: 'Csv',
			Aggregation: 'Daily',
			Columns: ['TimePeriod', 'CampaignName', 'Clicks'],
			Scope: { AccountIds: [accountId] },
			Time: { PredefinedTime: 'LastSevenDays' },
			Filter: {},
		};
		const calls = record(() => Response.json({ ReportRequestId: '30000001' }));
		await api().reports.submit({ ReportRequest: request });
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			ReportRequest: request,
		});
		await expect(
			api().reports.submit({
				ReportRequest: {
					...request,
					Filter: { AccountStatus: 'Active' },
				} as unknown as typeof request,
			}),
		).rejects.toThrow();
		expect(calls).toHaveLength(1);
	});

	it('refuses to delete an account without its TimeStamp before sending', async () => {
		const calls = record(() => Response.json({}));
		await expect(
			api().customerManagement.deleteAccount({
				AccountId: accountId,
			} as unknown as Parameters<
				ReturnType<typeof api>['customerManagement']['deleteAccount']
			>[0]),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
		await api().customerManagement.deleteAccount({
			AccountId: accountId,
			TimeStamp: 'AAAAAE+ZCHo=',
		});
		expect(calls[0]?.method).toBe('DELETE');
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			AccountId: accountId,
			TimeStamp: 'AAAAAE+ZCHo=',
		});
	});

	it('sends Customer Match emails only as SHA-256 hashes', async () => {
		const address = 'corsair-tests@inkboxmail.com';
		const calls = record(() => Response.json({ PartialErrors: [] }));
		const apply = (CustomerListItemSubType: 'Email' | 'CRM', item: string) =>
			api().audiences.applyCustomerListUserData({
				CustomerListUserData: {
					ActionType: 'Add',
					AudienceId: '6070',
					CustomerListItemSubType,
					CustomerListItems: [item],
				},
			});
		const error = await apply('Email', address).then(
			() => undefined,
			(reason: Error) => reason,
		);
		expect(error?.message).toMatch(/SHA-256/);
		expect(error?.message).not.toContain(address);
		expect(calls).toHaveLength(0);
		const hashed = createHash('sha256').update(address).digest('hex');
		await apply('Email', hashed);
		await apply('CRM', 'crm-1001');
		expect(calls).toHaveLength(2);
		expect(
			JSON.parse(calls[0]?.body ?? '{}').CustomerListUserData.CustomerListItems,
		).toEqual([hashed]);
	});

	it('refuses Customer Match items without a subtype or over 1,000 a call before sending', async () => {
		const address = 'corsair-tests@inkboxmail.com';
		const calls = record(() => Response.json({ PartialErrors: [] }));
		type UserData = NonNullable<
			NonNullable<
				Parameters<
					ReturnType<typeof api>['audiences']['applyCustomerListUserData']
				>[0]
			>['CustomerListUserData']
		>;
		const apply = (data: Partial<UserData>) =>
			api().audiences.applyCustomerListUserData({
				CustomerListUserData: {
					ActionType: 'Add',
					AudienceId: '6070',
					...data,
				} as UserData,
			});
		const crm = (count: number) =>
			Array.from({ length: count }, (_, index) => `crm-${index}`);
		const unsorted = await apply({ CustomerListItems: [address] }).then(
			() => undefined,
			(reason: Error) => reason,
		);
		expect(unsorted?.message).toMatch(/CustomerListItemSubType/);
		expect(unsorted?.message).not.toContain(address);
		await expect(
			apply({ CustomerListItemSubType: 'CRM', CustomerListItems: crm(1001) }),
		).rejects.toThrow(/at most 1,000/);
		expect(calls).toHaveLength(0);
		await apply({
			CustomerListItemSubType: 'CRM',
			CustomerListItems: crm(1000),
		});
		expect(calls).toHaveLength(1);
	});
});

describe('Microsoft Advertising risk levels', () => {
	it.each([
		// Account-wide settings on every live ad: AutoApplyRecommendations, the
		// tracking template and final URL suffix.
		'account.setProperties',
		// Changes extensions already associated with live ads.
		'adExtensions.update',
		// Goals and value rules re-aim conversion-based bidding, like
		// conversionGoals.addToCampaigns; updateStatus also accepts Deleted.
		'conversionGoals.add',
		'conversionGoals.update',
		'conversionValueRules.add',
		'conversionValueRules.update',
		'conversionValueRules.updateStatus',
		'conversionGoals.addToCampaigns',
		// An AdvertiserAILabel set on an image or a video can't be cleared.
		'media.update',
		'media.updateVideos',
	])('%s is destructive', (path) => {
		const meta = microsoftadvertising().endpointMeta as unknown as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta[path]?.riskLevel).toBe('destructive');
	});
});

describe('Microsoft Advertising faults', () => {
	it('keeps each ErrorCode, message and the TrackingId of an AdApiFaultDetail', () => {
		const message = microsoftadvertisingErrorMessage(401, 'Unauthorized', {
			TrackingId: '0a7b1c2d-3e4f-4a5b-8c6d-7e8f9a0b1c2d',
			Errors: [
				{
					Code: 105,
					ErrorCode: 'InvalidCredentials',
					Message:
						'Authentication failed. Either supplied credentials are invalid or the account is inactive.',
				},
			],
			Type: 'AdApiFaultDetail',
		});
		expect(message).toBe(
			'MicrosoftAdvertising 401: InvalidCredentials: Authentication failed. Either supplied credentials are invalid or the account is inactive. (TrackingId 0a7b1c2d-3e4f-4a5b-8c6d-7e8f9a0b1c2d)',
		);
	});

	it('reads OperationErrors and BatchErrors of an ApiFaultDetail', () => {
		const message = microsoftadvertisingErrorMessage(400, 'Bad Request', {
			TrackingId: '5f6a7b8c-9d0e-4f1a-8b2c-3d4e5f6a7b8c',
			OperationErrors: [
				{
					Code: 1100,
					ErrorCode: 'CampaignServiceInvalidAccountId',
					Message: 'The account ID is invalid.',
				},
			],
			BatchErrors: [
				{
					Code: 1118,
					ErrorCode: 'CampaignServiceCampaignNameDuplicate',
					Index: 0,
					Message: 'A campaign with the specified name already exists.',
				},
			],
			Type: 'ApiFaultDetail',
		});
		expect(message).toBe(
			'MicrosoftAdvertising 400: CampaignServiceInvalidAccountId: The account ID is invalid.; CampaignServiceCampaignNameDuplicate: A campaign with the specified name already exists. (TrackingId 5f6a7b8c-9d0e-4f1a-8b2c-3d4e5f6a7b8c)',
		);
	});

	it.each([
		[117, 'CallRateExceeded', 'The number of calls exceeds the allowed rate.'],
		[
			4204,
			'BulkServiceNoMoreCallsPermittedForTheTimePeriod',
			'No more bulk upload or download calls are permitted for this account for the current time period.',
		],
	])(
		'treats fault %s %s as a rate limit, whatever the status',
		async (code, errorCode, text) => {
			record(() =>
				Response.json(
					{
						TrackingId: '9e8d7c6b-5a4f-4e3d-8c2b-1a0f9e8d7c6b',
						Errors: [{ Code: code, ErrorCode: errorCode, Message: text }],
						Type: 'AdApiFaultDetail',
					},
					{ status: 400 },
				),
			);
			const error = await api()
				.customerManagement.getUser({})
				.then(
					() => undefined,
					(reason: Error) => reason,
				);
			expect(error).toBeInstanceOf(Error);
			expect(error?.message).toContain(`${errorCode}: ${text}`);
			expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
		},
	);

	it('does not take a plain 400 for a rate limit', () => {
		const error = new ApiError(
			{ method: 'POST', url: '/CampaignManagement/v13/Campaigns' },
			{
				url: 'https://campaign.api.bingads.microsoft.com/CampaignManagement/v13/Campaigns',
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {},
			},
			'MicrosoftAdvertising 400: CampaignServiceInvalidAccountId: The account ID is invalid.',
		);
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(false);
	});

	it('scrubs the sent CustomerId, CustomerAccountId and the reason phrase from an error', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/CampaignManagement/v13/Campaigns/QueryByAccountId',
					headers: {
						Authorization: `Bearer ${token}`,
						CustomerId: customerId,
						CustomerAccountId: accountId,
					},
				},
				{
					url: 'https://campaign.api.bingads.microsoft.com/CampaignManagement/v13/Campaigns/QueryByAccountId',
					ok: false,
					status: 502,
					statusText: `Bad Gateway for customer ${customerId} (corsair-tests@inkboxmail.com)`,
					body: {
						Message: `Account ${accountId} under customer ${customerId} is unreachable`,
					},
				},
				'MicrosoftAdvertising 502',
			),
			token,
		);
		const kept = JSON.stringify({
			message: error.message,
			statusText: error.statusText,
			body: error.body,
		});
		expect(kept).not.toContain(customerId);
		expect(kept).not.toContain(accountId);
		expect(kept).not.toContain('inkboxmail');
		expect(error.status).toBe(502);
		expect(error.message).toContain('is unreachable');
	});

	it('scrubs a CustomerId sent with spaces around it and an id echoed back as a number', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/CampaignManagement/v13/Campaigns/QueryByAccountId',
					headers: {
						CustomerId: ` ${customerId} `,
						CustomerAccountId: accountId,
					},
				},
				{
					url: 'https://campaign.api.bingads.microsoft.com/CampaignManagement/v13/Campaigns/QueryByAccountId',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						TrackingId: '5f6a7b8c-9d0e-4f1a-8b2c-3d4e5f6a7b8c',
						OperationErrors: [
							{
								Code: 1100,
								ErrorCode: 'CampaignServiceInvalidAccountId',
								Message: `Customer ${customerId} has no such account`,
								FieldPath: Number(accountId),
								Index: 250000,
							},
						],
						Type: 'ApiFaultDetail',
					},
				},
				'MicrosoftAdvertising 400',
			),
			token,
		);
		const kept = JSON.stringify({ message: error.message, body: error.body });
		expect(kept).not.toContain(customerId);
		expect(kept).not.toContain(accountId);
		const [fault] = (
			error.body as { OperationErrors: Record<string, unknown>[] }
		).OperationErrors;
		// A fault code and a number the call never sent are kept.
		expect(fault).toMatchObject({ Code: 1100, Index: 250000 });
		expect(fault?.FieldPath).toBe('[REDACTED]');
	});

	it('keeps literal [email]#0 and [REDACTED]#0 keys when it renames a key', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/CustomerManagement/v13/User/Query',
					headers: { CustomerId: customerId },
				},
				{
					url: 'https://clientcenter.api.bingads.microsoft.com/CustomerManagement/v13/User/Query',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						'[email]#0': 'first email slot',
						'[REDACTED]#0': 'first redacted slot',
						'corsair-tests@inkboxmail.com': 'keyed by an address',
						[customerId]: 'keyed by the sent customer',
					},
				},
				'MicrosoftAdvertising 400',
			),
			token,
		);
		const body = error.body as Record<string, unknown>;
		expect(body['[email]#0']).toBe('first email slot');
		expect(body['[REDACTED]#0']).toBe('first redacted slot');
		expect(Object.values(body).sort()).toEqual(
			[
				'first email slot',
				'first redacted slot',
				'keyed by an address',
				'keyed by the sent customer',
			].sort(),
		);
		expect(JSON.stringify(body)).not.toMatch(/inkboxmail|251873421/);
	});

	it('falls back to the scrubbed reason phrase when the error has no body', () => {
		const error = withoutRequestData(
			new ApiError(
				{
					method: 'POST',
					url: '/CustomerManagement/v13/User/Query',
					headers: { CustomerId: customerId },
				},
				{
					url: 'https://clientcenter.api.bingads.microsoft.com/CustomerManagement/v13/User/Query',
					ok: false,
					status: 503,
					statusText: `Upstream refused customer ${customerId}`,
					body: undefined,
				},
				'MicrosoftAdvertising 503',
			),
			token,
		);
		expect(error.message).toBe(
			'MicrosoftAdvertising 503: Upstream refused customer [REDACTED]',
		);
		expect(error.statusText).toBe('Upstream refused customer [REDACTED]');
	});

	it.each([
		['/Reporting/v13/GenerateReport/Submit', 0],
		['/Bulk/v13/Campaigns/DownloadByAccountIds', 0],
		['/Bulk/v13/Campaigns/DownloadByCampaignIds', 0],
		['/CampaignManagement/v13/ResponsiveAdRecommendation/Create', 0],
		['/Reporting/v13/GenerateReport/Poll', 2],
		['/CustomerManagement/v13/User/Query', 2],
	])('after a 5xx, POST %s is retried %i times', async (url, retries) => {
		const error = new ApiError(
			{ method: 'POST', url },
			{
				url: `https://reporting.api.bingads.microsoft.com${url}`,
				ok: false,
				status: 503,
				statusText: 'Service Unavailable',
				body: {},
			},
			'MicrosoftAdvertising 503: Service Unavailable',
		);
		expect(errorHandlers.SERVER_ERROR.match(error)).toBe(true);
		await expect(
			errorHandlers.SERVER_ERROR.handler(error),
		).resolves.toMatchObject({ maxRetries: retries });
	});
});

describe('Microsoft Advertising sign-in', () => {
	type KeyBuilder = (ctx: unknown, source: 'endpoint') => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof microsoftadvertising>) =>
		plugin.keyBuilder as unknown as KeyBuilder;

	it("uses Microsoft's identity platform with the Bing Ads scope and offline_access", () => {
		expect(microsoftadvertising().oauthConfig).toMatchObject({
			authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
			tokenUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
			tokenAuthMethod: 'body',
			scopes: ['https://ads.microsoft.com/msads.manage', 'offline_access'],
		});
		expect([...MICROSOFTADVERTISING_DEFAULT_SCOPES]).toEqual([
			'https://ads.microsoft.com/msads.manage',
			'offline_access',
		]);
	});

	it('sends the scope Microsoft requires on a refresh', async () => {
		const fresh = 'fixture-fresh-access-token';
		const refresh = 'fixture-refresh-token';
		const values = new Map<string, string | null>([
			['access_token', 'fixture-expired-access-token'],
			['expires_at', '1'],
			['refresh_token', refresh],
		]);
		const get = (name: string) => async () => values.get(name) ?? null;
		const set = (name: string) => async (value: string) =>
			void values.set(name, value);
		const calls = record(() =>
			Response.json({
				token_type: 'Bearer',
				scope: 'https://ads.microsoft.com/msads.manage',
				expires_in: 3600,
				access_token: fresh,
				refresh_token: refresh,
			}),
		);
		await expect(
			keyBuilderOf(microsoftadvertising())(
				{
					authType: 'oauth_2',
					tenantId: 'default',
					keys: {
						get_integration_credentials: async () => ({
							client_id: '4d5e6f70-1a2b-4c3d-9e8f-0a1b2c3d4e5f',
							client_secret: 'fixture-client-secret',
							developer_token: developerToken,
						}),
						get_access_token: get('access_token'),
						get_expires_at: get('expires_at'),
						get_refresh_token: get('refresh_token'),
						set_access_token: set('access_token'),
						set_expires_at: set('expires_at'),
						set_refresh_token: set('refresh_token'),
						set_scope: set('scope'),
					},
				},
				'endpoint',
			),
		).resolves.toBe(fresh);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe(
			'https://login.microsoftonline.com/common/oauth2/v2.0/token',
		);
		const form = new URLSearchParams(calls[0]?.body);
		expect(form.get('grant_type')).toBe('refresh_token');
		expect(form.get('refresh_token')).toBe(refresh);
		expect(form.get('client_id')).toBe('4d5e6f70-1a2b-4c3d-9e8f-0a1b2c3d4e5f');
		expect(form.get('scope')).toBe(
			'https://ads.microsoft.com/msads.manage offline_access',
		);
	});
});
