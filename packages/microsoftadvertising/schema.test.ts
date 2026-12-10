import { microsoftadvertisingEndpointMeta } from './endpoints/catalog';
import {
	MicrosoftAdvertisingManifestSchema,
	microsoftadvertisingDefinitions,
	microsoftadvertisingManifest,
	microsoftadvertisingOperations,
} from './endpoints/manifest';
import {
	getMicrosoftAdvertisingInputSchema,
	getMicrosoftAdvertisingOutputSchema,
} from './endpoints/openapi-schema';
import { MICROSOFTADVERTISING_OPERATION_IDS } from './endpoints/operation-types';

const ids = microsoftadvertisingOperations.map((operation) => operation.id);
const OPERATION_COUNT = 280;

describe('microsoftadvertising-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			MicrosoftAdvertisingManifestSchema.safeParse(microsoftadvertisingManifest)
				.error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...MICROSOFTADVERTISING_OPERATION_IDS].sort()).toEqual(
			[...ids].sort(),
		);
		const routes = new Set(
			microsoftadvertisingOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in microsoftadvertisingDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(microsoftadvertisingManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of microsoftadvertisingOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !required.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const wire = match[1];
				const declared = Object.entries(properties).some(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-name'] ?? name) === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getMicrosoftAdvertisingInputSchema(id);
				getMicrosoftAdvertisingOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of microsoftadvertisingOperations) {
			if (operation.request !== 'none') continue;
			const schema = getMicrosoftAdvertisingInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of microsoftadvertisingOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (microsoftadvertisingDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getMicrosoftAdvertisingOutputSchema(
				operation.id,
			).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = microsoftadvertisingOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					microsoftadvertisingEndpointMeta[
						o.id as keyof typeof microsoftadvertisingEndpointMeta
					].riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = microsoftadvertisingOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					microsoftadvertisingEndpointMeta[
						o.id as keyof typeof microsoftadvertisingEndpointMeta
					].riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every other method write or destructive, except reads sent as POST', () => {
		const postReads = new Set<string>([
			'account.getAnnotationOptOut',
			'account.getGeoLocationsFileUrl',
			'account.getHealthCheck',
			'account.getProfileDataFileUrl',
			'account.listBmcStores',
			'account.listBscCountries',
			'account.listDiagnostics',
			'account.listMigrationStatuses',
			'account.listProperties',
			'adExtensions.listAssociations',
			'adExtensions.listByIds',
			'adExtensions.listEditorialReasons',
			'adExtensions.listIdsByAccountId',
			'adGroupCriterions.listByIds',
			'adGroups.listByCampaignId',
			'adGroups.listByIds',
			'adInsight.getAuctionInsightData',
			'adInsight.getAudienceBreakdown',
			'adInsight.getAudienceFullEstimation',
			'adInsight.getAutoApplyOptInStatus',
			'adInsight.getHistoricalKeywordPerformance',
			'adInsight.getHistoricalSearchCount',
			'adInsight.getPerformanceInsightsDetailDataByAccountId',
			'adInsight.listBidLandscapeByAdGroupIds',
			'adInsight.listBidLandscapeByCampaignIds',
			'adInsight.listBidLandscapeByKeywordIds',
			'adInsight.listBidOpportunities',
			'adInsight.listBudgetOpportunities',
			'adInsight.listDomainCategories',
			'adInsight.listEstimatedBidByKeywordIds',
			'adInsight.listEstimatedBidByKeywords',
			'adInsight.listEstimatedPositionByKeywordIds',
			'adInsight.listEstimatedPositionByKeywords',
			'adInsight.listKeywordCategories',
			'adInsight.listKeywordDemographics',
			'adInsight.listKeywordIdeaCategories',
			'adInsight.listKeywordIdeas',
			'adInsight.listKeywordLocations',
			'adInsight.listKeywordOpportunities',
			'adInsight.listKeywordTrafficEstimates',
			'adInsight.listRecommendations',
			'adInsight.listTextAssetSuggestionsByFinalUrls',
			'adInsight.retrieveRecommendations',
			'adInsight.suggestKeywordsForUrl',
			'adInsight.suggestKeywordsFromExistingKeywords',
			'adRecommendations.createResponsive',
			'adRecommendations.createResponsiveSearch',
			'adRecommendations.getResponsiveJob',
			'adRecommendations.refineResponsive',
			'adRecommendations.refineResponsiveSearch',
			'ads.listByAdGroupId',
			'ads.listByEditorialStatus',
			'ads.listByIds',
			'assetGroups.createRecommendation',
			'assetGroups.listByCampaignId',
			'assetGroups.listByIds',
			'assetGroups.listEditorialReasons',
			'assetGroups.listListingGroupsByIds',
			'assetGroups.refineRecommendation',
			'audienceGroups.listAssetGroupAssociationsByAssetGroupIds',
			'audienceGroups.listAssetGroupAssociationsByAudienceGroupIds',
			'audienceGroups.listByIds',
			'audiences.listByIds',
			'audiences.listCompanyListDetails',
			'audiences.listLinkedInSegments',
			'audiences.searchCompanies',
			'bidStrategies.listByIds',
			'billing.checkFeatureAdoptionCouponEligibility',
			'billing.getAccountMonthlySpend',
			'billing.getCouponInfo',
			'billing.getDocumentsInfo',
			'billing.listDocuments',
			'billing.listGroups',
			'billing.listUngroupedAccounts',
			'billing.searchCoupons',
			'billing.searchInsertionOrders',
			'brandKits.createRecommendation',
			'brandKits.listByAccountId',
			'brandKits.listByIds',
			'budgets.listByIds',
			'bulk.downloadCampaignsByAccountIds',
			'bulk.downloadCampaignsByCampaignIds',
			'bulk.getDownloadStatus',
			'bulk.getUploadStatus',
			'campaignCriterions.listByIds',
			'campaigns.listByAccountId',
			'campaigns.listByIds',
			'campaigns.listIdsByBidStrategyIds',
			'campaigns.listIdsByBudgetIds',
			'conversionGoals.listByIds',
			'conversionGoals.listByTagIds',
			'conversionGoals.listNewCustomerAcquisitionGoals',
			'conversionValueRules.listByAccountId',
			'conversionValueRules.listByIds',
			'conversions.listOfflineConversionReportByGoalIds',
			'conversions.listOfflineConversionReports',
			'customerManagement.findAccounts',
			'customerManagement.findAccountsOrCustomersInfo',
			'customerManagement.getAccount',
			'customerManagement.getAccountsInfo',
			'customerManagement.getCustomer',
			'customerManagement.getCustomersInfo',
			'customerManagement.getLinkedAccountsAndCustomersInfo',
			'customerManagement.getUser',
			'customerManagement.getUserMfaStatus',
			'customerManagement.getUsersInfo',
			'customerManagement.listAccountPilotFeatures',
			'customerManagement.listCustomerPilotFeatures',
			'customerManagement.listNotifications',
			'customerManagement.searchAccounts',
			'customerManagement.searchClientLinks',
			'customerManagement.searchCustomers',
			'customerManagement.searchUserInvitations',
			'customerManagement.validateAddress',
			'dataExclusions.listByAccountId',
			'dataExclusions.listByIds',
			'editorial.listReasonsByIds',
			'experiments.listByIds',
			'imports.getEntityIdsMapping',
			'imports.listJobsByIds',
			'imports.listResults',
			'keywords.listByAdGroupId',
			'keywords.listByAssetGroupId',
			'keywords.listByEditorialStatus',
			'keywords.listByIds',
			'labels.listAssociationsByEntityIds',
			'labels.listAssociationsByLabelIds',
			'labels.listByIds',
			'media.getSupportedClipchampAudio',
			'media.listAssociations',
			'media.listClipchampTemplates',
			'media.listHtml5ByIds',
			'media.listMetaDataByAccountId',
			'media.listMetaDataByIds',
			'media.listSupportedFonts',
			'media.listVideosByIds',
			'negativeKeywords.listByEntityIds',
			'negativeSites.listByAdGroupIds',
			'negativeSites.listByCampaignIds',
			'reports.poll',
			'reports.submit',
			'seasonalityAdjustments.listByAccountId',
			'seasonalityAdjustments.listByIds',
			'sharedEntities.list',
			'sharedEntities.listAssociationsByEntityIds',
			'sharedEntities.listAssociationsBySharedEntityIds',
			'sharedEntities.listByAccountId',
			'sharedEntities.listListItems',
			'uetTags.listByIds',
		]);
		const risk = (id: string) =>
			microsoftadvertisingEndpointMeta[
				id as keyof typeof microsoftadvertisingEndpointMeta
			].riskLevel;
		const wrong = microsoftadvertisingOperations
			.filter((o) => o.method !== 'GET' && !postReads.has(o.id))
			.filter((o) => risk(o.id) === 'read')
			.map((o) => o.id);
		expect(wrong).toEqual([]);
		for (const id of postReads) expect(risk(id)).toBe('read');
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					microsoftadvertisingEndpointMeta[
						id as keyof typeof microsoftadvertisingEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
