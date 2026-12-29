import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { ZuoraContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<
		ZuoraContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Zuora ' + id + ' input');
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty Zuora ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

import {
	args0,
	args1,
	args2,
	args3,
	args4,
	args5,
	args6,
	args7,
	args8,
	args9,
	args11,
	args12,
	args14,
	args16,
	args18,
	args19,
	args20,
	args22,
	args23,
	args25,
	args27,
	args28,
	args29,
	args30,
	args31,
	args32,
	args33,
	args34,
	args35,
	args36,
	args37,
	args38,
	args39,
	args40,
	args41,
	args43,
	args44,
	args45,
	args46,
	args49,
	args50,
	args51,
	args52,
	args53,
	args54,
	args55,
	args56,
	args58,
	args59,
	args60,
	args62,
	args63,
	args64,
	args65,
	args66,
	args67,
	args68,
	args69,
	args70,
	args71,
	args72,
	args73,
	args74,
	args75,
	args76,
	args77,
	args78,
	responseAddProductFeatureResult228,
	responseAuthorizeEntitlementConsumptionResult257,
	responseBatchQueryAttributeMetadataForProductRatePlansResult102,
	responseBatchQueryProductRatePlanChargesWithDynamicPricingResult181,
	responseBulkGrantEntitlementsResult275,
	responseBulkRevokeEntitlementsResult280,
	responseCreateBillableMetricResult115,
	responseCreateEntitlementDefinitionResult221,
	responseCreateEntitlementGrantsResult283,
	responseCreateFeatureResult120,
	responseCreatePlanResult208,
	responseCreateProductRatePlanChargeWithDynamicPricingResult167,
	responseCreateProductResult199,
	responseDeleteCatalogGroupResult14,
	responseGetBillableMetricsResult116,
	responseGetCatalogResult7,
	responseGetEntitlementAuditEventsResult253,
	responseGetEntitlementGrantResult285,
	responseGetEntitlementGrantsResult284,
	responseGetFeaturesResult121,
	responseGetListAllCatalogGroupsResult12,
	responseGetProductByKeyResult226,
	responseGetProductRatePlanResult30,
	responseGetProductRatePlansByExternalIdResult32,
	responseGetProductRatePlansResult29,
	responseGetRetrieveProductChargeDefinitionResult93,
	responseGetRetrieveProductChargeDefinitionsResult85,
	responseGetRetrieveProductRatePlanChargeResult57,
	responseGetRetrieveProductRatePlanDefinitionResult39,
	responseGetRetrieveProductRatePlanDefinitionsResult38,
	responseObjectGetproductRatePlanChargeResult73,
	responseObjectGetproductRatePlanChargeTierResult95,
	responseObjectGetproductRatePlanResult34,
	responseObjectGetproductResult2,
	responsePostCreateCatalogGroupResult11,
	responsePostCreateProductChargeDefinitionBulkResult89,
	responsePostCreateProductChargeDefinitionResult80,
	responseProductsItem6,
	responseQueryCommercePlansListResult218,
	responseQueryLegacyProductsResult239,
	responseQueryPurchaseOptionsbyPrpidResult251,
	responseUpdateEntitlementGrantResult287,
	responseUpdateEntitlementGrantStateResult289,
	responseUpdateProductRatePlanResult211,
	responseUpdateProductResult201,
	responseUpdateTierResult240,
	responseValidateEntitlementFeaturesResult266,
	responseValidateEntitlementsByTagResult262,
	result0,
	result3,
	result36,
	result42,
} from './schemas-1';
import {
	args79,
	args80,
	args82,
	args83,
	args85,
	args87,
	args88,
	args89,
	args91,
	args92,
	args94,
	args95,
	args96,
	args98,
	args99,
	args100,
	args101,
	responseDeleteAccountResult331,
	responseGetAccountPaymentMethodCascadingResult348,
	responseGetAccountPaymentMethodsResult346,
	responseGetAccountResult342,
	responseGetAccountSummaryResult367,
	responseGetAcountDefaultPaymentMethodResult354,
	responseGetAllOrdersResult631,
	responseGetContactSnapshotResult371,
	responsePostAccountResult330,
	responsePostCreateContactResult369,
	responsePostPreviewOrderAsynchronouslyResult535,
	responsePostPreviewOrderResult534,
	responsePostSignUpResult385,
	responseScheduledOrderActivationResponse560,
	result100,
} from './schemas-2';
import {
	args102,
	args103,
	args104,
	args105,
	args106,
	args107,
	args108,
	args109,
	args110,
	args111,
	args113,
	args114,
	args115,
	args116,
	args117,
	args118,
	args119,
	args120,
	args121,
	args122,
	args123,
	args124,
	args125,
	args128,
	args129,
	args131,
	args134,
	args135,
	args136,
	args137,
	args138,
	args139,
	args140,
	args141,
	args142,
	args143,
	args144,
	args146,
	args147,
	args148,
	args149,
	args150,
	args152,
	args153,
	args154,
	args155,
	args156,
	args159,
	args160,
	args161,
	args162,
	args163,
	args164,
	args165,
	args166,
	args167,
	args168,
	args169,
	args170,
	args172,
	args173,
	args174,
	args175,
	args176,
	responseCreateAuditTrailExportJobResult989,
	responseCreateFulfillmentItemResult822,
	responseCreateFulfillmentResult817,
	responseExpirePrepaidFundsResult954,
	responseGetAuditTrailEntriesForMeterResult986,
	responseGetAuditTrailExportJobsResult988,
	responseGetCommitmentByKeyResult1015,
	responseGetCommitmentsResult1013,
	responseGetFulfillmentItemResult824,
	responseGetFulfillmentResult818,
	responseGetJobStatusAndResponseResult782,
	responseGetLatestQueryJobOfSpecificEventStoreResult994,
	responseGetMetricsBySubscriptionNumbersResult903,
	responseGetOmnichannelSubscriptionResult945,
	responseGetOrderDeltaMetricsByOrderNumberResult801,
	responseGetOrderLineItemResult806,
	responseGetOrderResult765,
	responseGetOrdersBySubscriptionOwnerResult783,
	responseGetPresignedUrlforMeterExportResult990,
	responseGetQueryResultsForEventStoreResult1002,
	responseGetRampByRampNumberResult825,
	responseGetRampMetricsByOrderNumberResult830,
	responseGetRampMetricsByRampNumberResult828,
	responseGetRampsBySubscriptionKeyResult829,
	responseGetRatePlanResult941,
	responseGetRunStatusOfSpecificMeterVersionResult983,
	responseGetSubscriptionsByAccountResult872,
	responseGetSubscriptionsByKeyAndVersionResult891,
	responseGetSubscriptionsByKeyResult880,
	responseGetUsageRateDetailByInvoiceItemResult956,
	responseListPrefetchAuditRecordsResult1004,
	responseObjectGetusageResult958,
	responsePostOmnichannelSubscriptionResult944,
	responsePostPreviewSubscriptionResult840,
	responsePostReverseRolloverResult948,
	responsePostRolloverResult950,
	responsePostSubscriptionResult851,
	responsePreviewExistingSubscriptionResult849,
	responsePutCancelSubscriptionResult895,
	responsePutOrderCancelResult797,
	responsePutOrderResult771,
	responsePutOrderTriggerDatesResult796,
	responsePutRenewSubscriptionResult893,
	responsePutResumeSubscriptionResult897,
	responsePutSubscriptionResult890,
	responsePutSuspendSubscriptionResult899,
	responseRescanCommitmentAccountAssociationsResult798,
	responseRetrieveMeterSummaryDataResult981,
	responseRunSpecificVersionOfMeterResult969,
	responseStopMeterVersionResult971,
	responseSubmitEventStoreQueryResult997,
	responseTestSpecificVersionOfMeterResult976,
	responseTruncateEventStoreResult996,
	result169,
} from './schemas-3';
import {
	args177,
	args178,
	args179,
	args180,
	args182,
	args183,
	args184,
	args185,
	args186,
	args187,
	args188,
	args189,
	args190,
	args191,
	args192,
	args193,
	args194,
	args195,
	args196,
	args198,
	args199,
	args201,
	args202,
	args204,
	args205,
	args206,
	args207,
	args208,
	args209,
	args210,
	args212,
	args213,
	args214,
	args215,
	args216,
	args217,
	args218,
	args219,
	args221,
	args222,
	args224,
	args225,
	args226,
	args227,
	args228,
	args229,
	args230,
	args232,
	args233,
	args234,
	args235,
	args237,
	args238,
	args239,
	args240,
	args242,
	args243,
	args244,
	args245,
	args246,
	args247,
	args248,
	args249,
	args250,
	args252,
	args254,
	args255,
	args256,
	args257,
	args258,
	args259,
	args261,
	args263,
	args264,
	args266,
	args269,
	args271,
	args274,
	args275,
	args279,
	args280,
	args281,
	args284,
	args285,
	args286,
	args287,
	args291,
	args292,
	args293,
	args294,
	args295,
	args296,
	args297,
	args299,
	args301,
	args304,
	args305,
	args307,
	args308,
	args309,
	args310,
	args311,
	args312,
	responseAdjustmentsItem1033,
	responseCancelInvoiceResult1078,
	responseCreateAdjustmentResult1039,
	responseCreateEinvoiceLifecycleStatusUpdateResult1271,
	responseCreateEreportingBusinessRegionResult1289,
	responseCreateEreportingTemplateResult1284,
	responseDeleteDeleteInvoiceResult1074,
	responseExpirePrepaymentResult1024,
	responseGetBillingDocumentFilesDeletionJobResult1047,
	responseGetBillingDocumentsResult1044,
	responseGetCommitmentBalancePreviewResult1021,
	responseGetCommitmentPeriodsResult1018,
	responseGetCreditMemoFilesResult1146,
	responseGetCreditMemoItemResult1153,
	responseGetCreditMemoItemsResult1151,
	responseGetCreditMemoPartResult1156,
	responseGetCreditMemoPartsResult1155,
	responseGetCreditMemoPdfStatusResult1134,
	responseGetCreditMemosResult1116,
	responseGetDebitMemoFilesResult1204,
	responseGetDebitMemoItemResult1210,
	responseGetDebitMemoItemsResult1209,
	responseGetDebitMemoPdfStatusResult1194,
	responseGetDebitMemosResult1173,
	responseGetEinvoiceFileTemplatesResult1265,
	responseGetEinvoiceLifecycleStatusUpdateResult1276,
	responseGetEinvoiceLifecycleStatusUpdatesResult1275,
	responseGetEinvoiceMandateOnInvoiceResult1262,
	responseGetEinvoiceMandatesResult1261,
	responseGetEinvoicingBusinessRegionsResult1233,
	responseGetEinvoicingServiceProvidersResult1216,
	responseGetEreportingRequestsResult1291,
	responseGetEreportingTemplatesResult1282,
	responseGetGetInvoiceResult1075,
	responseGetInvoiceApplicationPartsResult1080,
	responseGetInvoiceFilesResult1083,
	responseGetInvoiceItemsResult1088,
	responseGetInvoicePdfStatusResult1073,
	responseGetSubscriptionAdjustmentsResult1034,
	responseGetTaxationItemsOfCreditMemoItemResult1137,
	responseGetTaxationItemsOfDebitMemoItemResult1197,
	responseGetTaxationItemsOfInvoiceItemResult1089,
	responseGetUnapplyCreditMemoAsyncJobResult1168,
	responseInvoices1069,
	responseListCommitmentHistoricalChangesResult1032,
	responseListCommitmentSchedulesResult1023,
	responseListEreportingBusinessRegionsResult1286,
	responsePostBillingDocumentFilesDeletionJobResult1046,
	responsePostCreateCreditMemosResult1127,
	responsePostCreateDebitMemosResult1188,
	responsePostCreateEinvoicingBusinessRegionResult1257,
	responsePostCreateInvoiceScheduleResult1300,
	responsePostCreditMemoFromPrpcResult1119,
	responsePostDebitMemoCollectResult1203,
	responsePostDebitMemoFromPrpcResult1177,
	responsePostGenerateBillingDocumentsResult1049,
	responsePostInvTaxationItemsResult1102,
	responsePostPostInvoicesResult1070,
	responsePostRefundCreditMemoResult1163,
	responsePostStandaloneInvoiceResult1059,
	responsePostStandaloneInvoicesResult1066,
	responsePutCancelAdjustmentResult1042,
	responsePutReverseCreditMemoResult1164,
	responsePutReverseInvoiceResult1092,
	responsePutUpdateInvoiceResult1077,
	responsePutWriteOffCreditMemoResult1139,
	responsePutWriteOffInvoiceResult1108,
	responseReconcileEcomplianceResult1280,
	responseServiceProvidersItem1215,
	responseSplitInvoiceResult1096,
	responseTemplatesItem1264,
	responseUnpostInvoiceResult1110,
	responseWriteOffInvoiceAsyncResult1106,
	result278,
} from './schemas-4';
import {
	args313,
	args316,
	args318,
	args321,
	args322,
	args323,
	args326,
	args327,
	args328,
	args330,
	args331,
	args332,
	args333,
	args335,
	args336,
	args337,
	args338,
	args339,
	args340,
	args341,
	args342,
	args344,
	args345,
	args347,
	args348,
	args349,
	args350,
	args351,
	args355,
	args356,
	args357,
	args358,
	args359,
	args361,
	args362,
	args364,
	args365,
	args366,
	args367,
	args368,
	args369,
	args370,
	args371,
	args372,
	args374,
	args376,
	args377,
	args378,
	args379,
	args380,
	args381,
	args382,
	args385,
	args386,
	args387,
	args388,
	args389,
	args392,
	args393,
	args395,
	args396,
	args397,
	args398,
	args399,
	args400,
	args401,
	args402,
	args403,
	args404,
	args405,
	args406,
	args408,
	args409,
	args410,
	args414,
	args415,
	args416,
	args417,
	args418,
	args419,
	args420,
	args427,
	args431,
	args432,
	args436,
	args437,
	args438,
	args439,
	args440,
	args441,
	args443,
	args447,
	args448,
	args450,
	args455,
	args456,
	args457,
	args459,
	args461,
	args462,
	args465,
	args467,
	args468,
	args469,
	args470,
	args472,
	args473,
	args475,
	args477,
	args478,
	responseCreateBulkPdftoZipgenerationResult1331,
	responseCreateSummaryStatementRunResult1520,
	responseGetAccountingCodeResult1526,
	responseGetAccountingPeriodResult1533,
	responseGetActiveAccountCycleResult1510,
	responseGetActiveDebitMemoCycleResult1508,
	responseGetActiveInvoiceCycleResult1506,
	responseGetAllAccountingCodesResult1524,
	responseGetAllAccountingPeriodsResult1530,
	responseGetAllSummaryJournalEntriesResult1543,
	responseGetAmountRecoveredResult1513,
	responseGetBankAccountBalanceResult1376,
	responseGetBaselineMetricsResult1512,
	responseGetBillingPreviewRunResult1362,
	responseGetBulkPdftoZipgenerationResult1334,
	responseGetDocumentSuccessRateByCustomerGroupResult1514,
	responseGetEventTriggersResult1558,
	responseGetJournalRunResult1552,
	responseGetMassUpdaterResult1553,
	responseGetOperationJobResult1327,
	responseGetPaymentgatewaysResult1401,
	responseGetPaymentItemPartResult1440,
	responseGetPaymentItemPartsResult1439,
	responseGetPaymentMethodResult1371,
	responseGetPaymentMethodUpdaterInstancesResult1387,
	responseGetPaymentPartResult1437,
	responseGetPaymentPartsResult1436,
	responseGetPaymentRunDataResult1460,
	responseGetPaymentRunSummaryResult1462,
	responseGetPaymentRunsResult1452,
	responseGetPaymentScheduleItemResult1471,
	responseGetPaymentScheduleResult1485,
	responseGetPaymentScheduleStatisticResult1484,
	responseGetQueryNotificationDefinitionsResult1580,
	responseGetRefundItemPartResult1497,
	responseGetRefundItemPartsResult1496,
	responseGetRefundPartResult1494,
	responseGetRefundPartsResult1493,
	responseGetRefundsResult1489,
	responseGetRetrieveAllPaymentsResult1417,
	responseGetScheduledEventsResult1566,
	responseGetSequenceSetsResult1313,
	responseGetSummaryJournalEntryResult1544,
	responseGetTaxationItemResult1309,
	responseGetWalletDomainsResult1379,
	responseObjectGetpaymentMethodSnapshotResult1384,
	responseObjectGetpaymentMethodTransactionLogResult1385,
	responseObjectGetpaymentTransactionLogResult1449,
	responsePaymentRunsItem1451,
	responsePostBillingPreviewResult1321,
	responsePostBillingPreviewRunResult1361,
	responsePostCancelAuthorizationResult1399,
	responsePostCreateAuthorizationResult1397,
	responsePostCreateBillRunResult1351,
	responsePostCreateDraftOpenPaymentMethodTypeResult1391,
	responsePostCreateNotificationDefinitionResult1579,
	responsePostCreatePaymentResult1427,
	responsePostEventTriggerResult1557,
	responsePostExecuteInvoiceScheduleResult1305,
	responsePostJournalRunResult1549,
	responsePostPaymentMethodsDecryptionResult1366,
	responsePostPaymentMethodsResult1363,
	responsePostPaymentScheduleResult1478,
	responsePostPaymentSchedulesResult1481,
	responsePostReconcileRefundResult1412,
	responsePostRefundPaymentResult1442,
	responsePostRefundPaymentwithAutoUnapplyResult1447,
	responsePostRetryPaymentScheduleItemResult1467,
	responsePostReversePaymentResult1407,
	responsePostScheduledEventResult1565,
	responsePostSettlePaymentResult1410,
	responsePostSummaryJournalEntryResult1539,
	responsePostTransactionInvoicePaymentResult1325,
	responsePutCancelBillRunResult1358,
	responsePutCancelPaymentScheduleItemResult1469,
	responsePutPublishOpenPaymentMethodTypeResult1393,
	responsePutSkipPaymentScheduleItemResult1470,
	responsePutUpdatePaymentResult1431,
	responsePutUpdateRefundResult1491,
	responsePutVerifyPaymentMethodsResult1375,
	responseRegisterWalletDomainResult1381,
	responseSequenceSetsItem1312,
	responseTriggerPreDebitNotificationResult1403,
	result398,
	result471,
} from './schemas-5';
import {
	args479,
	args480,
	args482,
	args483,
	args485,
	args487,
	args490,
	args492,
	args493,
	args494,
	args495,
	args497,
	args499,
	args501,
	args502,
	args503,
	args504,
	args505,
	args506,
	args507,
	args508,
	args509,
	args510,
	args511,
	args512,
	args513,
	args514,
	args516,
	args517,
	args519,
	args520,
	args521,
	args522,
	args523,
	args524,
	args525,
	args526,
	args527,
	args528,
	args529,
	args530,
	args531,
	args532,
	args534,
	args535,
	args536,
	args537,
	args539,
	args540,
	args541,
	args542,
	args547,
	args548,
	args549,
	args550,
	args551,
	args552,
	args555,
	args556,
	args557,
	args558,
	args559,
	args560,
	args563,
	args564,
	args565,
	args566,
	args567,
	args568,
	args569,
	args570,
	args571,
	args572,
	args573,
	args574,
	args575,
	args576,
	args577,
	args578,
	args579,
	args580,
	args581,
	args587,
	args588,
	args589,
	args590,
	args591,
	args592,
	args593,
	args594,
	args595,
	args596,
	args597,
	args598,
	args599,
	args600,
	args601,
	args602,
	args603,
	args604,
	args607,
	args608,
	args609,
	args610,
	args611,
	args612,
	args613,
	args614,
	args615,
	args616,
	args617,
	args618,
	args619,
	args620,
	args621,
	args622,
	args623,
	args624,
	responseActiveVersion1665,
	responseBillTo1693,
	responseBillToContactSnapshot1718,
	responseCreateCalloutTemplateResult1596,
	responseCreateReusableBlockResult1603,
	responseDataItem1679,
	responseDataItem1705,
	responseDataItem1709,
	responseDataItem1711,
	responseDataItem1719,
	responseDataItem1721,
	responseDataItem1729,
	responseDataItem1731,
	responseDataItem1735,
	responseDataItem1739,
	responseDataItem1741,
	responseDataItem1743,
	responseDataItem1747,
	responseDataItem1752,
	responseDataItem1757,
	responseDataItem1763,
	responseDataItem1766,
	responseDataItem1772,
	responseDataItem1775,
	responseDataItem1777,
	responseDataItem1779,
	responseDataItem1781,
	responseDataItem1784,
	responseDataItem1786,
	responseDataItem1792,
	responseDataItem1796,
	responseDataItem1798,
	responseDataItem1803,
	responseDataItem1811,
	responseDataItem1815,
	responseDataItem1817,
	responseDataItem1819,
	responseDataItem1822,
	responseDataItem1826,
	responseDataItem1828,
	responseDataItem1831,
	responseDataItem1835,
	responseDataItem1839,
	responseDataItem1841,
	responseDefinitionsValue1623,
	responseDeleteDeleteNotificationHistoryForAccountResult1606,
	responseGetAllCustomObjectBulkJobsResult1649,
	responseGetAllRecordsForCustomObjectTypeResult1640,
	responseGetCalloutHistoryResult1608,
	responseGetCalloutTemplatesResult1597,
	responseGetEmailHistoryResult1610,
	responseGetQueryEmailTemplatesResult1589,
	responseGetReusableBlocksResult1604,
	responseGetSummaryStatementRunsResult1846,
	responseGetSummaryStatementsResult1849,
	responseGetSystemHealthApiFailureRecordsResult1653,
	responseGetSystemHealthApiPerformanceRecordsResult1655,
	responseGetSystemHealthApiVolumeSummaryResult1651,
	responseGetSystemHealthBillingDocVolumeSummaryResult1657,
	responseGetSystemHealthPaymentRecordsResult1661,
	responseGetSystemHealthPaymentVolumeSummaryResult1659,
	responseGetSystemHealthTaxRecordsResult1663,
	responseGetWorkflowResult1688,
	responseGetWorkflowRunResult1687,
	responseGetWorkflowsResult1668,
	responseGetWorkflowsTasksResult1681,
	responseGetWorkflowsUsagesResult1678,
	responseGetWorkflowVersionsResult1691,
	responseOrder1762,
	responsePaymentApplicationsItem1771,
	responsePostCreateEmailTemplateResult1588,
	responsePostCustomObjectBulkJobResult1647,
	responsePostCustomObjectDefinitionsResult1624,
	responsePostCustomObjectRecordsBatchUpdateOrDeleteResult1642,
	responsePostCustomObjectRecordsResult1639,
	responsePostRunWorkflowResult1690,
	responseQueryAccountsResult1706,
	responseQueryAmendmentsResult1710,
	responseQueryBillingRunsResult1712,
	responseQueryContactsResult1713,
	responseQueryCreditMemoApplicationsResult1722,
	responseQueryCreditMemoItemsResult1730,
	responseQueryCreditMemosResult1720,
	responseQueryDailyConsumptionSummariesResult1732,
	responseQueryDebitMemoItemsResult1740,
	responseQueryDebitMemosResult1736,
	responseQueryDeliveryAdjustmentsResult1742,
	responseQueryFulfillmentsResult1744,
	responseQueryInvoiceItemsResult1753,
	responseQueryInvoiceSchedulesResult1758,
	responseQueryInvoicesResult1748,
	responseQueryOrderActionsResult1764,
	responseQueryOrderLineItemsResult1767,
	responseQueryOrdersResult1769,
	responseQueryPaymentApplicationsResult1774,
	responseQueryPaymentMethodSnapshotsResult1778,
	responseQueryPaymentMethodsResult1776,
	responseQueryPaymentRunsResult1780,
	responseQueryPaymentScheduleItemsResult1785,
	responseQueryPaymentSchedulesResult1782,
	responseQueryPaymentsResult1773,
	responseQueryPrepaidBalanceFundsResult1793,
	responseQueryPrepaidBalancesResult1787,
	responseQueryPrepaidBalanceTransactionsResult1797,
	responseQueryProcessedUsagesResult1799,
	responseQueryProductRatePlanChargesResult1816,
	responseQueryProductRatePlanChargeTiersResult1818,
	responseQueryProductRatePlansResult1812,
	responseQueryProductsResult1804,
	responseQueryRampsResult1820,
	responseQueryRatePlanChargesResult1827,
	responseQueryRatePlanChargeTiersResult1829,
	responseQueryRatePlansResult1823,
	responseQueryRatingResultsResult1832,
	responseQueryRefundApplicationItemsResult1842,
	responseQueryRefundApplicationsResult1840,
	responseQueryRefundsResult1836,
	responseRecord1636,
	responseTaxationItemsItem1750,
	responseUpdateObjectDefinitionResult1633,
	result499,
	result523,
} from './schemas-6';
import {
	args625,
	args626,
	args631,
	args632,
	args633,
	args634,
	args639,
	args640,
	args641,
	args642,
	args643,
	args644,
	args645,
	args647,
	args649,
	args652,
	args654,
	args655,
	args656,
	args657,
	args658,
	args659,
	args660,
	args661,
	args662,
	args663,
	args666,
	args668,
	args671,
	args672,
	args673,
	args674,
	args675,
	args676,
	args679,
	args680,
	args682,
	args683,
	args684,
	responseActionPostcreateResult1916,
	responseActionPostqueryResult1918,
	responseCancelBulkJobResult1890,
	responseCreateBulkJobResult1888,
	responseDataItem1852,
	responseDataItem1855,
	responseDataItem1857,
	responseDataItem1861,
	responseDeleteBatchQueryJobResult1882,
	responseDeleteDataQueryJobResult1870,
	responseGetAttachmentsListResult1931,
	responseGetAttachmentsResult1928,
	responseGetBookingDateBackfillJobByIdResult1908,
	responseGetBulkJobSummariesResult1892,
	responseGetBulkJobSummaryResult1889,
	responseGetCustomExchangeRatesResult1927,
	responseGetDataBackfillJobByIdResult1912,
	responseGetDataLabelingJobResult1898,
	responseGetDataQueryJobsResult1866,
	responseGetFileStatusResult1924,
	responseGetLastBatchQueryJobResult1880,
	responseGetListBookingDateBackfillJobsResult1907,
	responseGetListDataBackfillJobsResult1913,
	responseGetMappingsForJobResult1894,
	responseObjectGetimportResult1925,
	responsePostBatchQueryJobResult1878,
	responsePostCreateBookingDateBackfillJobResult1904,
	responsePostDataLabelingJobResult1896,
	responsePostDataQueryJobResult1868,
	responsePostRegenerateBookingTransactionResult1900,
	responsePutFilesResult1923,
	responseQueryContactSnapshotsResult1860,
	responseQueryCustomObjectsResult1859,
	responseQueryRatingDetailsResult1862,
	responseQuerySubscriptionsResult1853,
	responseQueryTaxationItemsResult1854,
	responseQueryUsagesResult1856,
	responseQueryValidityPeriodSummarysResult1858,
	result634,
	result684,
} from './schemas-7';

const operations: {
	'products.objectPostproduct': ReturnType<
		typeof operation<typeof args0, typeof result0>
	>;
	'products.objectGetproduct': ReturnType<
		typeof operation<typeof args1, typeof responseObjectGetproductResult2>
	>;
	'products.objectPutproduct': ReturnType<
		typeof operation<typeof args2, typeof result0>
	>;
	'products.objectDeleteproduct': ReturnType<
		typeof operation<typeof args3, typeof result3>
	>;
	'catalog.getCatalog': ReturnType<
		typeof operation<typeof args4, typeof responseGetCatalogResult7>
	>;
	'catalog.getProduct': ReturnType<
		typeof operation<typeof args5, typeof responseProductsItem6>
	>;
	'catalogGroups.postCreateCatalogGroup': ReturnType<
		typeof operation<
			typeof args6,
			typeof responsePostCreateCatalogGroupResult11
		>
	>;
	'catalogGroups.getListAllCatalogGroups': ReturnType<
		typeof operation<
			typeof args7,
			typeof responseGetListAllCatalogGroupsResult12
		>
	>;
	'catalogGroups.getRetrieveCatalogGroup': ReturnType<
		typeof operation<
			typeof args8,
			typeof responsePostCreateCatalogGroupResult11
		>
	>;
	'catalogGroups.putUpdateCatalogGroup': ReturnType<
		typeof operation<
			typeof args9,
			typeof responsePostCreateCatalogGroupResult11
		>
	>;
	'catalogGroups.deleteCatalogGroup': ReturnType<
		typeof operation<typeof args8, typeof responseDeleteCatalogGroupResult14>
	>;
	'productRatePlans.getProductRatePlans': ReturnType<
		typeof operation<typeof args11, typeof responseGetProductRatePlansResult29>
	>;
	'productRatePlans.getProductRatePlan': ReturnType<
		typeof operation<typeof args12, typeof responseGetProductRatePlanResult30>
	>;
	'productRatePlans.getProductRatePlansByExternalId': ReturnType<
		typeof operation<
			typeof args12,
			typeof responseGetProductRatePlansByExternalIdResult32
		>
	>;
	'productRatePlans.objectPostproductRatePlan': ReturnType<
		typeof operation<typeof args14, typeof result0>
	>;
	'productRatePlans.objectGetproductRatePlan': ReturnType<
		typeof operation<
			typeof args1,
			typeof responseObjectGetproductRatePlanResult34
		>
	>;
	'productRatePlans.objectPutproductRatePlan': ReturnType<
		typeof operation<typeof args16, typeof result0>
	>;
	'productRatePlans.objectDeleteproductRatePlan': ReturnType<
		typeof operation<typeof args3, typeof result3>
	>;
	'productRatePlanDefinitions.postCreateProductRatePlanDefinition': ReturnType<
		typeof operation<typeof args18, typeof result3>
	>;
	'productRatePlanDefinitions.getRetrieveProductRatePlanDefinitions': ReturnType<
		typeof operation<
			typeof args19,
			typeof responseGetRetrieveProductRatePlanDefinitionsResult38
		>
	>;
	'productRatePlanDefinitions.getRetrieveProductRatePlanDefinition': ReturnType<
		typeof operation<
			typeof args20,
			typeof responseGetRetrieveProductRatePlanDefinitionResult39
		>
	>;
	'productRatePlanDefinitions.deleteProductRatePlanDefnition': ReturnType<
		typeof operation<typeof args20, typeof responseDeleteCatalogGroupResult14>
	>;
	'productRatePlanCharges.getRetrieveProductRatePlanCharge': ReturnType<
		typeof operation<
			typeof args22,
			typeof responseGetRetrieveProductRatePlanChargeResult57
		>
	>;
	'productRatePlanCharges.objectPostproductRatePlanCharge': ReturnType<
		typeof operation<typeof args23, typeof result0>
	>;
	'productRatePlanCharges.objectGetproductRatePlanCharge': ReturnType<
		typeof operation<
			typeof args1,
			typeof responseObjectGetproductRatePlanChargeResult73
		>
	>;
	'productRatePlanCharges.objectPutproductRatePlanCharge': ReturnType<
		typeof operation<typeof args25, typeof result0>
	>;
	'productRatePlanCharges.objectDeleteproductRatePlanCharge': ReturnType<
		typeof operation<typeof args3, typeof result3>
	>;
	'productChargeDefinitions.postCreateProductChargeDefinition': ReturnType<
		typeof operation<
			typeof args27,
			typeof responsePostCreateProductChargeDefinitionResult80
		>
	>;
	'productChargeDefinitions.getRetrieveProductChargeDefinitions': ReturnType<
		typeof operation<
			typeof args28,
			typeof responseGetRetrieveProductChargeDefinitionsResult85
		>
	>;
	'productChargeDefinitions.postCreateProductChargeDefinitionBulk': ReturnType<
		typeof operation<
			typeof args29,
			typeof responsePostCreateProductChargeDefinitionBulkResult89
		>
	>;
	'productChargeDefinitions.putUpdateProductChargeDefinitionBulk': ReturnType<
		typeof operation<
			typeof args30,
			typeof responseGetRetrieveProductChargeDefinitionsResult85
		>
	>;
	'productChargeDefinitions.getRetrieveProductChargeDefinition': ReturnType<
		typeof operation<
			typeof args31,
			typeof responseGetRetrieveProductChargeDefinitionResult93
		>
	>;
	'productChargeDefinitions.putUpdateProductChargeDefinition': ReturnType<
		typeof operation<
			typeof args32,
			typeof responseGetRetrieveProductChargeDefinitionResult93
		>
	>;
	'productChargeDefinitions.deleteProductChargeDefnition': ReturnType<
		typeof operation<typeof args33, typeof responseDeleteCatalogGroupResult14>
	>;
	'productRatePlanChargeTiers.objectGetproductRatePlanChargeTier': ReturnType<
		typeof operation<
			typeof args34,
			typeof responseObjectGetproductRatePlanChargeTierResult95
		>
	>;
	'productRatePlanChargeTiers.objectPutproductRatePlanChargeTier': ReturnType<
		typeof operation<typeof args35, typeof result0>
	>;
	'zuoraRevenueIntegration.putRevProAccountingCodes': ReturnType<
		typeof operation<typeof args36, typeof result36>
	>;
	'commerce.batchQueryAttributeMetadataForProductRatePlans': ReturnType<
		typeof operation<
			typeof args37,
			typeof responseBatchQueryAttributeMetadataForProductRatePlansResult102
		>
	>;
	'commerce.createBillableMetric': ReturnType<
		typeof operation<
			typeof args38,
			typeof responseCreateBillableMetricResult115
		>
	>;
	'commerce.getBillableMetrics': ReturnType<
		typeof operation<typeof args39, typeof responseGetBillableMetricsResult116>
	>;
	'commerce.getBillableMetric': ReturnType<
		typeof operation<
			typeof args40,
			typeof responseCreateBillableMetricResult115
		>
	>;
	'commerce.updateBillableMetric': ReturnType<
		typeof operation<
			typeof args41,
			typeof responseCreateBillableMetricResult115
		>
	>;
	'commerce.deleteBillableMetric': ReturnType<
		typeof operation<typeof args40, typeof result42>
	>;
	'commerce.createFeature': ReturnType<
		typeof operation<typeof args43, typeof responseCreateFeatureResult120>
	>;
	'commerce.getFeatures': ReturnType<
		typeof operation<typeof args44, typeof responseGetFeaturesResult121>
	>;
	'commerce.updateFeature': ReturnType<
		typeof operation<typeof args45, typeof responseCreateFeatureResult120>
	>;
	'commerce.searchFeatures': ReturnType<
		typeof operation<typeof args46, typeof responseGetFeaturesResult121>
	>;
	'commerce.getFeature': ReturnType<
		typeof operation<typeof args40, typeof responseCreateFeatureResult120>
	>;
	'commerce.deleteFeature': ReturnType<
		typeof operation<typeof args40, typeof result42>
	>;
	'commerce.createProductRatePlanChargeWithDynamicPricing': ReturnType<
		typeof operation<
			typeof args49,
			typeof responseCreateProductRatePlanChargeWithDynamicPricingResult167
		>
	>;
	'commerce.updateProductRatePlanChargeWithDynamicPricing': ReturnType<
		typeof operation<
			typeof args50,
			typeof responseCreateProductRatePlanChargeWithDynamicPricingResult167
		>
	>;
	'commerce.batchQueryProductRatePlanChargesWithDynamicPricing': ReturnType<
		typeof operation<
			typeof args51,
			typeof responseBatchQueryProductRatePlanChargesWithDynamicPricingResult181
		>
	>;
	'commerce.queryProductRatePlanChargeWithDynamicPricing': ReturnType<
		typeof operation<
			typeof args52,
			typeof responseCreateProductRatePlanChargeWithDynamicPricingResult167
		>
	>;
	'commerce.createProduct': ReturnType<
		typeof operation<typeof args53, typeof responseCreateProductResult199>
	>;
	'commerce.updateProduct': ReturnType<
		typeof operation<typeof args54, typeof responseUpdateProductResult201>
	>;
	'commerce.createPlan': ReturnType<
		typeof operation<typeof args55, typeof responseCreatePlanResult208>
	>;
	'commerce.updateProductRatePlan': ReturnType<
		typeof operation<
			typeof args56,
			typeof responseUpdateProductRatePlanResult211
		>
	>;
	'commerce.queryCommerceProductRatePlans': ReturnType<
		typeof operation<typeof args52, typeof responseCreatePlanResult208>
	>;
	'commerce.queryCommercePlansList': ReturnType<
		typeof operation<
			typeof args58,
			typeof responseQueryCommercePlansListResult218
		>
	>;
	'commerce.createEntitlementDefinition': ReturnType<
		typeof operation<
			typeof args59,
			typeof responseCreateEntitlementDefinitionResult221
		>
	>;
	'commerce.updateEntitlementDefinition': ReturnType<
		typeof operation<
			typeof args60,
			typeof responseCreateEntitlementDefinitionResult221
		>
	>;
	'commerce.getEntitlementDefinition': ReturnType<
		typeof operation<
			typeof args40,
			typeof responseCreateEntitlementDefinitionResult221
		>
	>;
	'commerce.getProductByKey': ReturnType<
		typeof operation<typeof args62, typeof responseGetProductByKeyResult226>
	>;
	'commerce.addProductFeature': ReturnType<
		typeof operation<typeof args63, typeof responseAddProductFeatureResult228>
	>;
	'commerce.queryLegacyProducts': ReturnType<
		typeof operation<typeof args64, typeof responseQueryLegacyProductsResult239>
	>;
	'commerce.updateTier': ReturnType<
		typeof operation<typeof args65, typeof responseUpdateTierResult240>
	>;
	'commerce.queryPurchaseOptionsbyPrpid': ReturnType<
		typeof operation<
			typeof args66,
			typeof responseQueryPurchaseOptionsbyPrpidResult251
		>
	>;
	'commerce.getEntitlementAuditEvents': ReturnType<
		typeof operation<
			typeof args67,
			typeof responseGetEntitlementAuditEventsResult253
		>
	>;
	'commerce.authorizeEntitlementConsumption': ReturnType<
		typeof operation<
			typeof args68,
			typeof responseAuthorizeEntitlementConsumptionResult257
		>
	>;
	'commerce.validateEntitlementsByTag': ReturnType<
		typeof operation<
			typeof args69,
			typeof responseValidateEntitlementsByTagResult262
		>
	>;
	'commerce.validateEntitlementFeatures': ReturnType<
		typeof operation<
			typeof args70,
			typeof responseValidateEntitlementFeaturesResult266
		>
	>;
	'commerce.bulkGrantEntitlements': ReturnType<
		typeof operation<
			typeof args71,
			typeof responseBulkGrantEntitlementsResult275
		>
	>;
	'commerce.bulkRevokeEntitlements': ReturnType<
		typeof operation<
			typeof args72,
			typeof responseBulkRevokeEntitlementsResult280
		>
	>;
	'commerce.validateEntitlementAccess': ReturnType<
		typeof operation<
			typeof args73,
			typeof responseAuthorizeEntitlementConsumptionResult257
		>
	>;
	'commerce.createEntitlementGrants': ReturnType<
		typeof operation<
			typeof args74,
			typeof responseCreateEntitlementGrantsResult283
		>
	>;
	'commerce.getEntitlementGrants': ReturnType<
		typeof operation<
			typeof args75,
			typeof responseGetEntitlementGrantsResult284
		>
	>;
	'commerce.getEntitlementGrant': ReturnType<
		typeof operation<typeof args76, typeof responseGetEntitlementGrantResult285>
	>;
	'commerce.updateEntitlementGrant': ReturnType<
		typeof operation<
			typeof args77,
			typeof responseUpdateEntitlementGrantResult287
		>
	>;
	'commerce.updateEntitlementGrantState': ReturnType<
		typeof operation<
			typeof args78,
			typeof responseUpdateEntitlementGrantStateResult289
		>
	>;
	'accounts.postAccount': ReturnType<
		typeof operation<typeof args79, typeof responsePostAccountResult330>
	>;
	'accounts.deleteAccount': ReturnType<
		typeof operation<typeof args80, typeof responseDeleteAccountResult331>
	>;
	'accounts.getAccount': ReturnType<
		typeof operation<typeof args80, typeof responseGetAccountResult342>
	>;
	'accounts.putAccount': ReturnType<
		typeof operation<typeof args82, typeof responseDeleteCatalogGroupResult14>
	>;
	'accounts.getAccountPaymentMethods': ReturnType<
		typeof operation<
			typeof args83,
			typeof responseGetAccountPaymentMethodsResult346
		>
	>;
	'accounts.getAccountPaymentMethodCascading': ReturnType<
		typeof operation<
			typeof args80,
			typeof responseGetAccountPaymentMethodCascadingResult348
		>
	>;
	'accounts.putAccountPaymentMethodCascading': ReturnType<
		typeof operation<typeof args85, typeof responseDeleteCatalogGroupResult14>
	>;
	'accounts.getAcountDefaultPaymentMethod': ReturnType<
		typeof operation<
			typeof args80,
			typeof responseGetAcountDefaultPaymentMethodResult354
		>
	>;
	'accounts.getAccountSummary': ReturnType<
		typeof operation<typeof args87, typeof responseGetAccountSummaryResult367>
	>;
	'contacts.postCreateContact': ReturnType<
		typeof operation<typeof args88, typeof responsePostCreateContactResult369>
	>;
	'contacts.deleteContact': ReturnType<
		typeof operation<typeof args89, typeof responseDeleteCatalogGroupResult14>
	>;
	'contacts.getContact': ReturnType<
		typeof operation<typeof args89, typeof responsePostCreateContactResult369>
	>;
	'contacts.putContact': ReturnType<
		typeof operation<typeof args91, typeof responsePostCreateContactResult369>
	>;
	'contacts.transferContent': ReturnType<
		typeof operation<typeof args92, typeof responseDeleteCatalogGroupResult14>
	>;
	'contacts.putScrubContact': ReturnType<
		typeof operation<typeof args89, typeof responseDeleteCatalogGroupResult14>
	>;
	'contactSnapshots.getContactSnapshot': ReturnType<
		typeof operation<typeof args94, typeof responseGetContactSnapshotResult371>
	>;
	'signUp.postSignUp': ReturnType<
		typeof operation<typeof args95, typeof responsePostSignUpResult385>
	>;
	'orders.postPreviewOrder': ReturnType<
		typeof operation<typeof args96, typeof responsePostPreviewOrderResult534>
	>;
	'orders.postPreviewOrderAsynchronously': ReturnType<
		typeof operation<
			typeof args96,
			typeof responsePostPreviewOrderAsynchronouslyResult535
		>
	>;
	'orders.getAllOrders': ReturnType<
		typeof operation<typeof args98, typeof responseGetAllOrdersResult631>
	>;
	'orders.postOrder': ReturnType<
		typeof operation<
			typeof args99,
			typeof responseScheduledOrderActivationResponse560
		>
	>;
	'orders.postCreateOrderAsynchronously': ReturnType<
		typeof operation<typeof args100, typeof result100>
	>;
	'orders.deleteOrder': ReturnType<
		typeof operation<typeof args101, typeof responseDeleteCatalogGroupResult14>
	>;
	'orders.getOrder': ReturnType<
		typeof operation<typeof args102, typeof responseGetOrderResult765>
	>;
	'orders.putOrder': ReturnType<
		typeof operation<typeof args103, typeof responsePutOrderResult771>
	>;
	'orders.deleteOrderAsynchronously': ReturnType<
		typeof operation<typeof args104, typeof result100>
	>;
	'orders.getJobStatusAndResponse': ReturnType<
		typeof operation<
			typeof args105,
			typeof responseGetJobStatusAndResponseResult782
		>
	>;
	'orders.getOrdersBySubscriptionOwner': ReturnType<
		typeof operation<
			typeof args106,
			typeof responseGetOrdersBySubscriptionOwnerResult783
		>
	>;
	'orders.getOrdersBySubscriptionNumber': ReturnType<
		typeof operation<
			typeof args107,
			typeof responseGetOrdersBySubscriptionOwnerResult783
		>
	>;
	'orders.getOrdersByInvoiceOwner': ReturnType<
		typeof operation<
			typeof args108,
			typeof responseGetOrdersBySubscriptionOwnerResult783
		>
	>;
	'orders.putUpdateOrderCustomFields': ReturnType<
		typeof operation<typeof args109, typeof responseDeleteCatalogGroupResult14>
	>;
	'orders.putUpdateSubscriptionCustomFields': ReturnType<
		typeof operation<typeof args110, typeof responseDeleteCatalogGroupResult14>
	>;
	'orders.putOrderTriggerDates': ReturnType<
		typeof operation<
			typeof args111,
			typeof responsePutOrderTriggerDatesResult796
		>
	>;
	'orders.putOrderActivate': ReturnType<
		typeof operation<
			typeof args101,
			typeof responseScheduledOrderActivationResponse560
		>
	>;
	'orders.putOrderCancel': ReturnType<
		typeof operation<typeof args113, typeof responsePutOrderCancelResult797>
	>;
	'orders.rescanCommitmentAccountAssociations': ReturnType<
		typeof operation<
			typeof args114,
			typeof responseRescanCommitmentAccountAssociationsResult798
		>
	>;
	'orders.getOrderDeltaMetricsByOrderNumber': ReturnType<
		typeof operation<
			typeof args115,
			typeof responseGetOrderDeltaMetricsByOrderNumberResult801
		>
	>;
	'orders.getPendingOrdersBySubscriptionNumber': ReturnType<
		typeof operation<typeof args116, typeof responseGetAllOrdersResult631>
	>;
	'orderActions.putOrderActions': ReturnType<
		typeof operation<typeof args117, typeof responseDeleteCatalogGroupResult14>
	>;
	'orderLineItems.getOrderLineItem': ReturnType<
		typeof operation<typeof args118, typeof responseGetOrderLineItemResult806>
	>;
	'orderLineItems.putOrderLineItem': ReturnType<
		typeof operation<typeof args119, typeof responseDeleteCatalogGroupResult14>
	>;
	'orderLineItems.postOrderLineItems': ReturnType<
		typeof operation<typeof args120, typeof responseGetOrderLineItemResult806>
	>;
	'fulfillments.createFulfillment': ReturnType<
		typeof operation<typeof args121, typeof responseCreateFulfillmentResult817>
	>;
	'fulfillments.deleteFulfillment': ReturnType<
		typeof operation<typeof args122, typeof responseDeleteCatalogGroupResult14>
	>;
	'fulfillments.getFulfillment': ReturnType<
		typeof operation<typeof args123, typeof responseGetFulfillmentResult818>
	>;
	'fulfillments.putFulfillment': ReturnType<
		typeof operation<typeof args124, typeof responseDeleteCatalogGroupResult14>
	>;
	'fulfillments.createFulfillmentItem': ReturnType<
		typeof operation<
			typeof args125,
			typeof responseCreateFulfillmentItemResult822
		>
	>;
	'fulfillments.deleteFulfillmentItem': ReturnType<
		typeof operation<typeof args12, typeof responseDeleteCatalogGroupResult14>
	>;
	'fulfillments.getFulfillmentItem': ReturnType<
		typeof operation<typeof args12, typeof responseGetFulfillmentItemResult824>
	>;
	'fulfillments.putFulfillmentItem': ReturnType<
		typeof operation<typeof args128, typeof responseDeleteCatalogGroupResult14>
	>;
	'ramps.getRampByRampNumber': ReturnType<
		typeof operation<
			typeof args129,
			typeof responseGetRampByRampNumberResult825
		>
	>;
	'ramps.getRampMetricsByRampNumber': ReturnType<
		typeof operation<
			typeof args129,
			typeof responseGetRampMetricsByRampNumberResult828
		>
	>;
	'ramps.getRampsBySubscriptionKey': ReturnType<
		typeof operation<
			typeof args131,
			typeof responseGetRampsBySubscriptionKeyResult829
		>
	>;
	'ramps.getRampMetricsBySubscriptionKey': ReturnType<
		typeof operation<
			typeof args131,
			typeof responseGetRampMetricsByRampNumberResult828
		>
	>;
	'ramps.getRampMetricsByOrderNumber': ReturnType<
		typeof operation<
			typeof args101,
			typeof responseGetRampMetricsByOrderNumberResult830
		>
	>;
	'subscriptions.postPreviewSubscription': ReturnType<
		typeof operation<
			typeof args134,
			typeof responsePostPreviewSubscriptionResult840
		>
	>;
	'subscriptions.previewExistingSubscription': ReturnType<
		typeof operation<
			typeof args135,
			typeof responsePreviewExistingSubscriptionResult849
		>
	>;
	'subscriptions.postSubscription': ReturnType<
		typeof operation<typeof args136, typeof responsePostSubscriptionResult851>
	>;
	'subscriptions.getSubscriptionsByAccount': ReturnType<
		typeof operation<
			typeof args137,
			typeof responseGetSubscriptionsByAccountResult872
		>
	>;
	'subscriptions.getSubscriptionsByKey': ReturnType<
		typeof operation<
			typeof args138,
			typeof responseGetSubscriptionsByKeyResult880
		>
	>;
	'subscriptions.putSubscription': ReturnType<
		typeof operation<typeof args139, typeof responsePutSubscriptionResult890>
	>;
	'subscriptions.getSubscriptionsByKeyAndVersion': ReturnType<
		typeof operation<
			typeof args140,
			typeof responseGetSubscriptionsByKeyAndVersionResult891
		>
	>;
	'subscriptions.putRenewSubscription': ReturnType<
		typeof operation<
			typeof args141,
			typeof responsePutRenewSubscriptionResult893
		>
	>;
	'subscriptions.putCancelSubscription': ReturnType<
		typeof operation<
			typeof args142,
			typeof responsePutCancelSubscriptionResult895
		>
	>;
	'subscriptions.putResumeSubscription': ReturnType<
		typeof operation<
			typeof args143,
			typeof responsePutResumeSubscriptionResult897
		>
	>;
	'subscriptions.putSuspendSubscription': ReturnType<
		typeof operation<
			typeof args144,
			typeof responsePutSuspendSubscriptionResult899
		>
	>;
	'subscriptions.putDeleteSubscription': ReturnType<
		typeof operation<typeof args116, typeof result36>
	>;
	'subscriptions.putUpdateSubscriptionCustomFieldsOfAspecifiedVersion': ReturnType<
		typeof operation<typeof args146, typeof responseDeleteCatalogGroupResult14>
	>;
	'subscriptions.getMetricsBySubscriptionNumbers': ReturnType<
		typeof operation<
			typeof args147,
			typeof responseGetMetricsBySubscriptionNumbersResult903
		>
	>;
	'ratePlans.getRatePlan': ReturnType<
		typeof operation<typeof args148, typeof responseGetRatePlanResult941>
	>;
	'omnichannelSubscriptions.postOmnichannelSubscription': ReturnType<
		typeof operation<
			typeof args149,
			typeof responsePostOmnichannelSubscriptionResult944
		>
	>;
	'omnichannelSubscriptions.getOmnichannelSubscription': ReturnType<
		typeof operation<
			typeof args150,
			typeof responseGetOmnichannelSubscriptionResult945
		>
	>;
	'omnichannelSubscriptions.deleteOmnichannelSubscription': ReturnType<
		typeof operation<typeof args131, typeof responseDeleteCatalogGroupResult14>
	>;
	'prepaidWithDrawdown.postReverseRollover': ReturnType<
		typeof operation<
			typeof args152,
			typeof responsePostReverseRolloverResult948
		>
	>;
	'prepaidWithDrawdown.postRollover': ReturnType<
		typeof operation<typeof args153, typeof responsePostRolloverResult950>
	>;
	'prepaidWithDrawdown.expirePrepaidFunds': ReturnType<
		typeof operation<typeof args154, typeof responseExpirePrepaidFundsResult954>
	>;
	'usage.getUsageRateDetailByInvoiceItem': ReturnType<
		typeof operation<
			typeof args155,
			typeof responseGetUsageRateDetailByInvoiceItemResult956
		>
	>;
	'usage.objectPostusage': ReturnType<
		typeof operation<typeof args156, typeof result0>
	>;
	'usage.objectDeleteusage': ReturnType<
		typeof operation<typeof args3, typeof result3>
	>;
	'usage.objectGetusage': ReturnType<
		typeof operation<typeof args34, typeof responseObjectGetusageResult958>
	>;
	'usage.objectPutusage': ReturnType<
		typeof operation<typeof args159, typeof result0>
	>;
	'meters.runSpecificVersionOfMeter': ReturnType<
		typeof operation<
			typeof args160,
			typeof responseRunSpecificVersionOfMeterResult969
		>
	>;
	'meters.stopMeterVersion': ReturnType<
		typeof operation<typeof args161, typeof responseStopMeterVersionResult971>
	>;
	'meters.testSpecificVersionOfMeter': ReturnType<
		typeof operation<
			typeof args162,
			typeof responseTestSpecificVersionOfMeterResult976
		>
	>;
	'meters.retrieveMeterSummaryData': ReturnType<
		typeof operation<
			typeof args163,
			typeof responseRetrieveMeterSummaryDataResult981
		>
	>;
	'meters.getRunStatusOfSpecificMeterVersion': ReturnType<
		typeof operation<
			typeof args164,
			typeof responseGetRunStatusOfSpecificMeterVersionResult983
		>
	>;
	'auditTrail.getAuditTrailEntriesForMeter': ReturnType<
		typeof operation<
			typeof args165,
			typeof responseGetAuditTrailEntriesForMeterResult986
		>
	>;
	'auditTrail.getAuditTrailExportJobs': ReturnType<
		typeof operation<
			typeof args166,
			typeof responseGetAuditTrailExportJobsResult988
		>
	>;
	'auditTrail.createAuditTrailExportJob': ReturnType<
		typeof operation<
			typeof args167,
			typeof responseCreateAuditTrailExportJobResult989
		>
	>;
	'auditTrail.getPresignedUrlforMeterExport': ReturnType<
		typeof operation<
			typeof args168,
			typeof responseGetPresignedUrlforMeterExportResult990
		>
	>;
	'dataIngestion.ingestUsageEvents': ReturnType<
		typeof operation<typeof args169, typeof result169>
	>;
	'eventStore.getLatestQueryJobOfSpecificEventStore': ReturnType<
		typeof operation<
			typeof args170,
			typeof responseGetLatestQueryJobOfSpecificEventStoreResult994
		>
	>;
	'eventStore.truncateEventStore': ReturnType<
		typeof operation<typeof args170, typeof responseTruncateEventStoreResult996>
	>;
	'eventStore.submitEventStoreQuery': ReturnType<
		typeof operation<
			typeof args172,
			typeof responseSubmitEventStoreQueryResult997
		>
	>;
	'eventStore.getQueryResultsForEventStore': ReturnType<
		typeof operation<
			typeof args173,
			typeof responseGetQueryResultsForEventStoreResult1002
		>
	>;
	'auditTrail.listPrefetchAuditRecords': ReturnType<
		typeof operation<
			typeof args174,
			typeof responseListPrefetchAuditRecordsResult1004
		>
	>;
	'commitments.getCommitments': ReturnType<
		typeof operation<typeof args175, typeof responseGetCommitmentsResult1013>
	>;
	'commitments.getCommitmentByKey': ReturnType<
		typeof operation<
			typeof args176,
			typeof responseGetCommitmentByKeyResult1015
		>
	>;
	'commitments.getCommitmentPeriods': ReturnType<
		typeof operation<
			typeof args177,
			typeof responseGetCommitmentPeriodsResult1018
		>
	>;
	'commitments.getCommitmentBalancePreview': ReturnType<
		typeof operation<
			typeof args178,
			typeof responseGetCommitmentBalancePreviewResult1021
		>
	>;
	'commitments.listCommitmentSchedules': ReturnType<
		typeof operation<
			typeof args179,
			typeof responseListCommitmentSchedulesResult1023
		>
	>;
	'commitments.expirePrepayment': ReturnType<
		typeof operation<typeof args180, typeof responseExpirePrepaymentResult1024>
	>;
	'commitments.listCommitmentHistoricalChanges': ReturnType<
		typeof operation<
			typeof args179,
			typeof responseListCommitmentHistoricalChangesResult1032
		>
	>;
	'deliveryAdjustments.getSubscriptionAdjustments': ReturnType<
		typeof operation<
			typeof args182,
			typeof responseGetSubscriptionAdjustmentsResult1034
		>
	>;
	'deliveryAdjustments.createAdjustment': ReturnType<
		typeof operation<typeof args183, typeof responseCreateAdjustmentResult1039>
	>;
	'deliveryAdjustments.previewAdjustment': ReturnType<
		typeof operation<typeof args184, typeof responseCreateAdjustmentResult1039>
	>;
	'deliveryAdjustments.getAdjustment': ReturnType<
		typeof operation<typeof args185, typeof responseAdjustmentsItem1033>
	>;
	'deliveryAdjustments.putCancelAdjustment': ReturnType<
		typeof operation<
			typeof args186,
			typeof responsePutCancelAdjustmentResult1042
		>
	>;
	'billingDocuments.getBillingDocuments': ReturnType<
		typeof operation<
			typeof args187,
			typeof responseGetBillingDocumentsResult1044
		>
	>;
	'billingDocuments.postBillingDocumentFilesDeletionJob': ReturnType<
		typeof operation<
			typeof args188,
			typeof responsePostBillingDocumentFilesDeletionJobResult1046
		>
	>;
	'billingDocuments.getBillingDocumentFilesDeletionJob': ReturnType<
		typeof operation<
			typeof args189,
			typeof responseGetBillingDocumentFilesDeletionJobResult1047
		>
	>;
	'billingDocuments.postGenerateBillingDocuments': ReturnType<
		typeof operation<
			typeof args190,
			typeof responsePostGenerateBillingDocumentsResult1049
		>
	>;
	'invoices.postStandaloneInvoice': ReturnType<
		typeof operation<
			typeof args191,
			typeof responsePostStandaloneInvoiceResult1059
		>
	>;
	'invoices.putBatchUpdateInvoices': ReturnType<
		typeof operation<typeof args192, typeof responseDeleteCatalogGroupResult14>
	>;
	'invoices.postStandaloneInvoices': ReturnType<
		typeof operation<
			typeof args193,
			typeof responsePostStandaloneInvoicesResult1066
		>
	>;
	'invoices.postPostInvoices': ReturnType<
		typeof operation<typeof args194, typeof responsePostPostInvoicesResult1070>
	>;
	'invoices.getInvoicePdfStatus': ReturnType<
		typeof operation<
			typeof args195,
			typeof responseGetInvoicePdfStatusResult1073
		>
	>;
	'invoices.deleteDeleteInvoice': ReturnType<
		typeof operation<
			typeof args196,
			typeof responseDeleteDeleteInvoiceResult1074
		>
	>;
	'invoices.getGetInvoice': ReturnType<
		typeof operation<typeof args196, typeof responseGetGetInvoiceResult1075>
	>;
	'invoices.putUpdateInvoice': ReturnType<
		typeof operation<typeof args198, typeof responsePutUpdateInvoiceResult1077>
	>;
	'invoices.cancelInvoice': ReturnType<
		typeof operation<typeof args199, typeof responseCancelInvoiceResult1078>
	>;
	'invoices.getInvoiceApplicationParts': ReturnType<
		typeof operation<
			typeof args196,
			typeof responseGetInvoiceApplicationPartsResult1080
		>
	>;
	'invoices.postEmailInvoice': ReturnType<
		typeof operation<typeof args201, typeof responseDeleteCatalogGroupResult14>
	>;
	'invoices.getInvoiceFiles': ReturnType<
		typeof operation<typeof args202, typeof responseGetInvoiceFilesResult1083>
	>;
	'invoices.getInvoiceItems': ReturnType<
		typeof operation<typeof args202, typeof responseGetInvoiceItemsResult1088>
	>;
	'invoices.getTaxationItemsOfInvoiceItem': ReturnType<
		typeof operation<
			typeof args204,
			typeof responseGetTaxationItemsOfInvoiceItemResult1089
		>
	>;
	'invoices.putReverseInvoice': ReturnType<
		typeof operation<typeof args205, typeof responsePutReverseInvoiceResult1092>
	>;
	'invoices.splitInvoice': ReturnType<
		typeof operation<typeof args206, typeof responseSplitInvoiceResult1096>
	>;
	'invoices.postInvTaxationItems': ReturnType<
		typeof operation<
			typeof args207,
			typeof responsePostInvTaxationItemsResult1102
		>
	>;
	'invoices.writeOffInvoiceAsync': ReturnType<
		typeof operation<
			typeof args208,
			typeof responseWriteOffInvoiceAsyncResult1106
		>
	>;
	'invoices.retrieveInvoiceWriteOffAsyncJob': ReturnType<
		typeof operation<
			typeof args209,
			typeof responseWriteOffInvoiceAsyncResult1106
		>
	>;
	'invoices.putWriteOffInvoice': ReturnType<
		typeof operation<
			typeof args210,
			typeof responsePutWriteOffInvoiceResult1108
		>
	>;
	'invoices.unpostInvoice': ReturnType<
		typeof operation<typeof args199, typeof responseUnpostInvoiceResult1110>
	>;
	'creditMemos.getCreditMemos': ReturnType<
		typeof operation<typeof args212, typeof responseGetCreditMemosResult1116>
	>;
	'creditMemos.postCreditMemoFromPrpc': ReturnType<
		typeof operation<
			typeof args213,
			typeof responsePostCreditMemoFromPrpcResult1119
		>
	>;
	'creditMemos.postCreateCreditMemos': ReturnType<
		typeof operation<
			typeof args214,
			typeof responsePostCreateCreditMemosResult1127
		>
	>;
	'creditMemos.putUpdateCreditMemos': ReturnType<
		typeof operation<
			typeof args215,
			typeof responsePostCreateCreditMemosResult1127
		>
	>;
	'creditMemos.getCreditMemoPdfStatus': ReturnType<
		typeof operation<
			typeof args216,
			typeof responseGetCreditMemoPdfStatusResult1134
		>
	>;
	'creditMemos.getTaxationItemsOfCreditMemoItem': ReturnType<
		typeof operation<
			typeof args217,
			typeof responseGetTaxationItemsOfCreditMemoItemResult1137
		>
	>;
	'creditMemos.putWriteOffCreditMemo': ReturnType<
		typeof operation<
			typeof args218,
			typeof responsePutWriteOffCreditMemoResult1139
		>
	>;
	'creditMemos.deleteCreditMemo': ReturnType<
		typeof operation<typeof args219, typeof responseDeleteCatalogGroupResult14>
	>;
	'creditMemos.getCreditMemo': ReturnType<
		typeof operation<
			typeof args219,
			typeof responsePostCreditMemoFromPrpcResult1119
		>
	>;
	'creditMemos.putUpdateCreditMemo': ReturnType<
		typeof operation<
			typeof args221,
			typeof responsePostCreditMemoFromPrpcResult1119
		>
	>;
	'creditMemos.putApplyCreditMemo': ReturnType<
		typeof operation<
			typeof args222,
			typeof responsePostCreditMemoFromPrpcResult1119
		>
	>;
	'creditMemos.putCancelCreditMemo': ReturnType<
		typeof operation<
			typeof args219,
			typeof responsePostCreditMemoFromPrpcResult1119
		>
	>;
	'creditMemos.postEmailCreditMemo': ReturnType<
		typeof operation<typeof args224, typeof responseDeleteCatalogGroupResult14>
	>;
	'creditMemos.getCreditMemoFiles': ReturnType<
		typeof operation<
			typeof args225,
			typeof responseGetCreditMemoFilesResult1146
		>
	>;
	'creditMemos.getCreditMemoItems': ReturnType<
		typeof operation<
			typeof args226,
			typeof responseGetCreditMemoItemsResult1151
		>
	>;
	'creditMemos.getCreditMemoItem': ReturnType<
		typeof operation<typeof args227, typeof responseGetCreditMemoItemResult1153>
	>;
	'creditMemos.getCreditMemoParts': ReturnType<
		typeof operation<
			typeof args228,
			typeof responseGetCreditMemoPartsResult1155
		>
	>;
	'creditMemos.getCreditMemoPart': ReturnType<
		typeof operation<typeof args229, typeof responseGetCreditMemoPartResult1156>
	>;
	'creditMemos.postCreditMemoPdf': ReturnType<
		typeof operation<typeof args230, typeof result36>
	>;
	'creditMemos.putPostCreditMemo': ReturnType<
		typeof operation<
			typeof args219,
			typeof responsePostCreditMemoFromPrpcResult1119
		>
	>;
	'creditMemos.postRefundCreditMemo': ReturnType<
		typeof operation<
			typeof args232,
			typeof responsePostRefundCreditMemoResult1163
		>
	>;
	'creditMemos.putReverseCreditMemo': ReturnType<
		typeof operation<
			typeof args233,
			typeof responsePutReverseCreditMemoResult1164
		>
	>;
	'creditMemos.postCmTaxationItems': ReturnType<
		typeof operation<
			typeof args234,
			typeof responsePostInvTaxationItemsResult1102
		>
	>;
	'creditMemos.putUnapplyCreditMemo': ReturnType<
		typeof operation<
			typeof args235,
			typeof responsePostCreditMemoFromPrpcResult1119
		>
	>;
	'creditMemos.putUnpostCreditMemo': ReturnType<
		typeof operation<
			typeof args219,
			typeof responsePostCreditMemoFromPrpcResult1119
		>
	>;
	'creditMemos.postCreditMemoFromInvoice': ReturnType<
		typeof operation<
			typeof args237,
			typeof responsePostCreditMemoFromPrpcResult1119
		>
	>;
	'creditMemos.getUnapplyCreditMemoAsyncJob': ReturnType<
		typeof operation<
			typeof args238,
			typeof responseGetUnapplyCreditMemoAsyncJobResult1168
		>
	>;
	'creditMemos.getApplyCreditMemoAsyncJob': ReturnType<
		typeof operation<
			typeof args239,
			typeof responseGetUnapplyCreditMemoAsyncJobResult1168
		>
	>;
	'creditMemos.applyCreditMemoAsync': ReturnType<
		typeof operation<
			typeof args240,
			typeof responseGetUnapplyCreditMemoAsyncJobResult1168
		>
	>;
	'creditMemos.unapplyCreditMemoAsync': ReturnType<
		typeof operation<
			typeof args240,
			typeof responseGetUnapplyCreditMemoAsyncJobResult1168
		>
	>;
	'debitMemos.getDebitMemos': ReturnType<
		typeof operation<typeof args242, typeof responseGetDebitMemosResult1173>
	>;
	'debitMemos.postDebitMemoFromPrpc': ReturnType<
		typeof operation<
			typeof args243,
			typeof responsePostDebitMemoFromPrpcResult1177
		>
	>;
	'debitMemos.putUpdateDebitMemosDueDates': ReturnType<
		typeof operation<typeof args244, typeof responseDeleteCatalogGroupResult14>
	>;
	'debitMemos.postCreateDebitMemos': ReturnType<
		typeof operation<
			typeof args245,
			typeof responsePostCreateDebitMemosResult1188
		>
	>;
	'debitMemos.putUpdateDebitMemos': ReturnType<
		typeof operation<
			typeof args246,
			typeof responsePostCreateDebitMemosResult1188
		>
	>;
	'debitMemos.getDebitMemoPdfStatus': ReturnType<
		typeof operation<
			typeof args247,
			typeof responseGetDebitMemoPdfStatusResult1194
		>
	>;
	'debitMemos.getDebitMemoApplicationParts': ReturnType<
		typeof operation<
			typeof args248,
			typeof responseGetInvoiceApplicationPartsResult1080
		>
	>;
	'debitMemos.getTaxationItemsOfDebitMemoItem': ReturnType<
		typeof operation<
			typeof args249,
			typeof responseGetTaxationItemsOfDebitMemoItemResult1197
		>
	>;
	'debitMemos.deleteDebitMemo': ReturnType<
		typeof operation<typeof args250, typeof responseDeleteCatalogGroupResult14>
	>;
	'debitMemos.getDebitMemo': ReturnType<
		typeof operation<
			typeof args250,
			typeof responsePostDebitMemoFromPrpcResult1177
		>
	>;
	'debitMemos.putDebitMemo': ReturnType<
		typeof operation<
			typeof args252,
			typeof responsePostDebitMemoFromPrpcResult1177
		>
	>;
	'debitMemos.putCancelDebitMemo': ReturnType<
		typeof operation<
			typeof args250,
			typeof responsePostDebitMemoFromPrpcResult1177
		>
	>;
	'debitMemos.postDebitMemoCollect': ReturnType<
		typeof operation<
			typeof args254,
			typeof responsePostDebitMemoCollectResult1203
		>
	>;
	'debitMemos.postEmailDebitMemo': ReturnType<
		typeof operation<typeof args255, typeof responseDeleteCatalogGroupResult14>
	>;
	'debitMemos.getDebitMemoFiles': ReturnType<
		typeof operation<typeof args256, typeof responseGetDebitMemoFilesResult1204>
	>;
	'debitMemos.getDebitMemoItems': ReturnType<
		typeof operation<typeof args257, typeof responseGetDebitMemoItemsResult1209>
	>;
	'debitMemos.getDebitMemoItem': ReturnType<
		typeof operation<typeof args258, typeof responseGetDebitMemoItemResult1210>
	>;
	'debitMemos.postDebitMemoPdf': ReturnType<
		typeof operation<typeof args259, typeof result36>
	>;
	'debitMemos.putPostDebitMemo': ReturnType<
		typeof operation<
			typeof args250,
			typeof responsePostDebitMemoFromPrpcResult1177
		>
	>;
	'debitMemos.postDmTaxationItems': ReturnType<
		typeof operation<
			typeof args261,
			typeof responsePostInvTaxationItemsResult1102
		>
	>;
	'debitMemos.putUnpostDebitMemo': ReturnType<
		typeof operation<
			typeof args250,
			typeof responsePostDebitMemoFromPrpcResult1177
		>
	>;
	'debitMemos.postDebitMemoFromInvoice': ReturnType<
		typeof operation<
			typeof args263,
			typeof responsePostDebitMemoFromPrpcResult1177
		>
	>;
	'debitMemos.putWriteOffDebitMemo': ReturnType<
		typeof operation<
			typeof args264,
			typeof responsePutWriteOffInvoiceResult1108
		>
	>;
	'eInvoicing.getEinvoicingServiceProviders': ReturnType<
		typeof operation<
			typeof args44,
			typeof responseGetEinvoicingServiceProvidersResult1216
		>
	>;
	'eInvoicing.postEinvoicingServiceProvider': ReturnType<
		typeof operation<typeof args266, typeof responseServiceProvidersItem1215>
	>;
	'eInvoicing.deleteEinvoicingServiceProvider': ReturnType<
		typeof operation<typeof args122, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.getEinvoicingServiceProvider': ReturnType<
		typeof operation<typeof args122, typeof responseServiceProvidersItem1215>
	>;
	'eInvoicing.putUpdateEinvoicingServiceProvider': ReturnType<
		typeof operation<typeof args269, typeof responseServiceProvidersItem1215>
	>;
	'eInvoicing.getEinvoicingBusinessRegions': ReturnType<
		typeof operation<
			typeof args44,
			typeof responseGetEinvoicingBusinessRegionsResult1233
		>
	>;
	'eInvoicing.postCreateEinvoicingBusinessRegion': ReturnType<
		typeof operation<
			typeof args271,
			typeof responsePostCreateEinvoicingBusinessRegionResult1257
		>
	>;
	'eInvoicing.deleteEinvoicingBusinessRegion': ReturnType<
		typeof operation<typeof args122, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.getEinvoicingBusinessRegion': ReturnType<
		typeof operation<
			typeof args122,
			typeof responsePostCreateEinvoicingBusinessRegionResult1257
		>
	>;
	'eInvoicing.putUpdateEinvoicingBusinessRegion': ReturnType<
		typeof operation<
			typeof args274,
			typeof responsePostCreateEinvoicingBusinessRegionResult1257
		>
	>;
	'eInvoicing.getEinvoiceMandates': ReturnType<
		typeof operation<
			typeof args275,
			typeof responseGetEinvoiceMandatesResult1261
		>
	>;
	'eInvoicing.getEinvoiceMandateOnInvoice': ReturnType<
		typeof operation<
			typeof args196,
			typeof responseGetEinvoiceMandateOnInvoiceResult1262
		>
	>;
	'eInvoicing.getEinvoiceCreditMemoMandate': ReturnType<
		typeof operation<
			typeof args219,
			typeof responseGetEinvoiceMandateOnInvoiceResult1262
		>
	>;
	'eInvoicing.getEinvoiceDebitMemoMandate': ReturnType<
		typeof operation<typeof args250, typeof result278>
	>;
	'eInvoicing.cancelEinvoiceByInvoiceKey': ReturnType<
		typeof operation<typeof args279, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.getEinvoiceFileTemplates': ReturnType<
		typeof operation<
			typeof args280,
			typeof responseGetEinvoiceFileTemplatesResult1265
		>
	>;
	'eInvoicing.postCreateEinvoiceFileTemplate': ReturnType<
		typeof operation<typeof args281, typeof responseTemplatesItem1264>
	>;
	'eInvoicing.deleteEinvoiceFileTemplate': ReturnType<
		typeof operation<typeof args122, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.getEinvoiceFileTemplate': ReturnType<
		typeof operation<typeof args122, typeof responseTemplatesItem1264>
	>;
	'eInvoicing.putEinvoiceFileTemplate': ReturnType<
		typeof operation<typeof args284, typeof responseTemplatesItem1264>
	>;
	'eInvoicing.updateInvoiceInvokeSyncStatus': ReturnType<
		typeof operation<typeof args285, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.updateDebitMemoInvokeSyncStatus': ReturnType<
		typeof operation<typeof args286, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.updateCreditMemoInvokeSyncStatus': ReturnType<
		typeof operation<typeof args287, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.putGenerationEinvoiceGenerationForInvoices': ReturnType<
		typeof operation<typeof args196, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.putGenerateEinvoiceFileForCreditMemo': ReturnType<
		typeof operation<typeof args219, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.putGenerateEinvoiceFileForDebitMemo': ReturnType<
		typeof operation<typeof args250, typeof responseDeleteCatalogGroupResult14>
	>;
	'eInvoicing.createEinvoiceLifecycleStatusUpdate': ReturnType<
		typeof operation<
			typeof args291,
			typeof responseCreateEinvoiceLifecycleStatusUpdateResult1271
		>
	>;
	'eInvoicing.getEinvoiceLifecycleStatusUpdates': ReturnType<
		typeof operation<
			typeof args292,
			typeof responseGetEinvoiceLifecycleStatusUpdatesResult1275
		>
	>;
	'eInvoicing.getEinvoiceLifecycleStatusUpdate': ReturnType<
		typeof operation<
			typeof args293,
			typeof responseGetEinvoiceLifecycleStatusUpdateResult1276
		>
	>;
	'eInvoicing.reconcileEcompliance': ReturnType<
		typeof operation<
			typeof args294,
			typeof responseReconcileEcomplianceResult1280
		>
	>;
	'eReporting.getEreportingTemplates': ReturnType<
		typeof operation<
			typeof args295,
			typeof responseGetEreportingTemplatesResult1282
		>
	>;
	'eReporting.createEreportingTemplate': ReturnType<
		typeof operation<
			typeof args296,
			typeof responseCreateEreportingTemplateResult1284
		>
	>;
	'eReporting.deleteEreportingTemplate': ReturnType<
		typeof operation<typeof args297, typeof responseDeleteCatalogGroupResult14>
	>;
	'eReporting.getEreportingTemplate': ReturnType<
		typeof operation<
			typeof args297,
			typeof responseCreateEreportingTemplateResult1284
		>
	>;
	'eReporting.updateEreportingTemplate': ReturnType<
		typeof operation<
			typeof args299,
			typeof responseCreateEreportingTemplateResult1284
		>
	>;
	'eReporting.listEreportingBusinessRegions': ReturnType<
		typeof operation<
			typeof args295,
			typeof responseListEreportingBusinessRegionsResult1286
		>
	>;
	'eReporting.createEreportingBusinessRegion': ReturnType<
		typeof operation<
			typeof args301,
			typeof responseCreateEreportingBusinessRegionResult1289
		>
	>;
	'eReporting.deleteEreportingBusinessRegion': ReturnType<
		typeof operation<typeof args297, typeof responseDeleteCatalogGroupResult14>
	>;
	'eReporting.getEreportingBusinessRegion': ReturnType<
		typeof operation<
			typeof args297,
			typeof responseCreateEreportingBusinessRegionResult1289
		>
	>;
	'eReporting.updateEreportingBusinessRegion': ReturnType<
		typeof operation<
			typeof args304,
			typeof responseCreateEreportingBusinessRegionResult1289
		>
	>;
	'eReporting.getEreportingRequests': ReturnType<
		typeof operation<
			typeof args305,
			typeof responseGetEreportingRequestsResult1291
		>
	>;
	'eReporting.getEreportingRequest': ReturnType<
		typeof operation<
			typeof args293,
			typeof responseGetEreportingRequestsResult1291
		>
	>;
	'eInvoicing.triggerEcomplianceRequest': ReturnType<
		typeof operation<
			typeof args307,
			typeof responseReconcileEcomplianceResult1280
		>
	>;
	'eInvoicing.regenerateEcomplianceRequest': ReturnType<
		typeof operation<
			typeof args308,
			typeof responseReconcileEcomplianceResult1280
		>
	>;
	'invoiceSchedules.postCreateInvoiceSchedule': ReturnType<
		typeof operation<
			typeof args309,
			typeof responsePostCreateInvoiceScheduleResult1300
		>
	>;
	'invoiceSchedules.deleteInvoiceSchedule': ReturnType<
		typeof operation<typeof args310, typeof responseDeleteCatalogGroupResult14>
	>;
	'invoiceSchedules.getInvoiceSchedule': ReturnType<
		typeof operation<
			typeof args311,
			typeof responsePostCreateInvoiceScheduleResult1300
		>
	>;
	'invoiceSchedules.putUpdateInvoiceSchedule': ReturnType<
		typeof operation<
			typeof args312,
			typeof responsePostCreateInvoiceScheduleResult1300
		>
	>;
	'invoiceSchedules.postExecuteInvoiceSchedule': ReturnType<
		typeof operation<
			typeof args313,
			typeof responsePostExecuteInvoiceScheduleResult1305
		>
	>;
	'invoiceSchedules.putPauseInvoiceSchedule': ReturnType<
		typeof operation<
			typeof args310,
			typeof responsePostCreateInvoiceScheduleResult1300
		>
	>;
	'invoiceSchedules.putResumeInvoiceSchedule': ReturnType<
		typeof operation<
			typeof args310,
			typeof responsePostCreateInvoiceScheduleResult1300
		>
	>;
	'invoiceSchedules.detachChargesFromInvoiceSchedule': ReturnType<
		typeof operation<typeof args316, typeof responseDeleteCatalogGroupResult14>
	>;
	'invoiceSchedules.attachChargesToInvoiceSchedule': ReturnType<
		typeof operation<typeof args316, typeof responseDeleteCatalogGroupResult14>
	>;
	'taxationItems.objectPosttaxationItem': ReturnType<
		typeof operation<typeof args318, typeof result0>
	>;
	'taxationItems.deleteTaxationItem': ReturnType<
		typeof operation<typeof args12, typeof responseDeleteCatalogGroupResult14>
	>;
	'taxationItems.getTaxationItem': ReturnType<
		typeof operation<typeof args12, typeof responseGetTaxationItemResult1309>
	>;
	'taxationItems.putTaxationItem': ReturnType<
		typeof operation<typeof args321, typeof responseGetTaxationItemResult1309>
	>;
	'sequenceSets.getSequenceSets': ReturnType<
		typeof operation<typeof args322, typeof responseGetSequenceSetsResult1313>
	>;
	'sequenceSets.postSequenceSets': ReturnType<
		typeof operation<typeof args323, typeof responseGetSequenceSetsResult1313>
	>;
	'sequenceSets.deleteSequenceSet': ReturnType<
		typeof operation<typeof args3, typeof responseDeleteCatalogGroupResult14>
	>;
	'sequenceSets.getSequenceSet': ReturnType<
		typeof operation<typeof args3, typeof responseSequenceSetsItem1312>
	>;
	'sequenceSets.putSequenceSet': ReturnType<
		typeof operation<typeof args326, typeof result36>
	>;
	'operations.postBillingPreview': ReturnType<
		typeof operation<
			typeof args327,
			typeof responsePostBillingPreviewResult1321
		>
	>;
	'operations.postTransactionInvoicePayment': ReturnType<
		typeof operation<
			typeof args328,
			typeof responsePostTransactionInvoicePaymentResult1325
		>
	>;
	'operations.getOperationJob': ReturnType<
		typeof operation<typeof args189, typeof responseGetOperationJobResult1327>
	>;
	'operations.createBulkPdftoZipgeneration': ReturnType<
		typeof operation<
			typeof args330,
			typeof responseCreateBulkPdftoZipgenerationResult1331
		>
	>;
	'operations.getBulkPdftoZipgeneration': ReturnType<
		typeof operation<
			typeof args331,
			typeof responseGetBulkPdftoZipgenerationResult1334
		>
	>;
	'billRun.postCreateBillRun': ReturnType<
		typeof operation<typeof args332, typeof responsePostCreateBillRunResult1351>
	>;
	'billRun.deleteDeleteBillRun': ReturnType<
		typeof operation<typeof args333, typeof responsePostCreateBillRunResult1351>
	>;
	'billRun.getBillRun': ReturnType<
		typeof operation<typeof args333, typeof responsePostCreateBillRunResult1351>
	>;
	'billRun.putCancelBillRun': ReturnType<
		typeof operation<typeof args335, typeof responsePutCancelBillRunResult1358>
	>;
	'billRun.putPostBillRun': ReturnType<
		typeof operation<typeof args336, typeof responsePostCreateBillRunResult1351>
	>;
	'billRun.postEmailBillingDocumentsfromBillRun': ReturnType<
		typeof operation<typeof args337, typeof responseDeleteCatalogGroupResult14>
	>;
	'billingPreviewRun.postBillingPreviewRun': ReturnType<
		typeof operation<
			typeof args338,
			typeof responsePostBillingPreviewRunResult1361
		>
	>;
	'billingPreviewRun.getBillingPreviewRun': ReturnType<
		typeof operation<
			typeof args339,
			typeof responseGetBillingPreviewRunResult1362
		>
	>;
	'paymentMethods.postPaymentMethods': ReturnType<
		typeof operation<
			typeof args340,
			typeof responsePostPaymentMethodsResult1363
		>
	>;
	'paymentMethods.postPaymentMethodsDecryption': ReturnType<
		typeof operation<
			typeof args341,
			typeof responsePostPaymentMethodsDecryptionResult1366
		>
	>;
	'paymentMethods.deletePaymentMethods': ReturnType<
		typeof operation<typeof args342, typeof responseDeleteCatalogGroupResult14>
	>;
	'paymentMethods.getPaymentMethod': ReturnType<
		typeof operation<typeof args342, typeof responseGetPaymentMethodResult1371>
	>;
	'paymentMethods.putPaymentMethod': ReturnType<
		typeof operation<typeof args344, typeof result3>
	>;
	'paymentMethods.putVerifyPaymentMethods': ReturnType<
		typeof operation<
			typeof args345,
			typeof responsePutVerifyPaymentMethodsResult1375
		>
	>;
	'paymentMethods.putScrubPaymentMethods': ReturnType<
		typeof operation<typeof args342, typeof responseDeleteCatalogGroupResult14>
	>;
	'paymentMethods.getBankAccountBalance': ReturnType<
		typeof operation<
			typeof args347,
			typeof responseGetBankAccountBalanceResult1376
		>
	>;
	'paymentMethods.addGatewayProfileData': ReturnType<
		typeof operation<typeof args348, typeof result3>
	>;
	'paymentMethods.getWalletDomains': ReturnType<
		typeof operation<typeof args349, typeof responseGetWalletDomainsResult1379>
	>;
	'paymentMethods.registerWalletDomain': ReturnType<
		typeof operation<
			typeof args350,
			typeof responseRegisterWalletDomainResult1381
		>
	>;
	'paymentMethods.deleteUnregisterWalletDomain': ReturnType<
		typeof operation<typeof args351, typeof result36>
	>;
	'paymentMethodSnapshots.objectGetpaymentMethodSnapshot': ReturnType<
		typeof operation<
			typeof args34,
			typeof responseObjectGetpaymentMethodSnapshotResult1384
		>
	>;
	'paymentMethodTransactionLogs.objectGetpaymentMethodTransactionLog': ReturnType<
		typeof operation<
			typeof args34,
			typeof responseObjectGetpaymentMethodTransactionLogResult1385
		>
	>;
	'paymentMethodUpdater.getPaymentMethodUpdaterInstances': ReturnType<
		typeof operation<
			typeof args44,
			typeof responseGetPaymentMethodUpdaterInstancesResult1387
		>
	>;
	'paymentMethodUpdater.postPaymentMethodUpdaterBatch': ReturnType<
		typeof operation<typeof args355, typeof result36>
	>;
	'customPaymentMethodTypes.postCreateDraftOpenPaymentMethodType': ReturnType<
		typeof operation<
			typeof args356,
			typeof responsePostCreateDraftOpenPaymentMethodTypeResult1391
		>
	>;
	'customPaymentMethodTypes.putPublishOpenPaymentMethodType': ReturnType<
		typeof operation<
			typeof args357,
			typeof responsePutPublishOpenPaymentMethodTypeResult1393
		>
	>;
	'customPaymentMethodTypes.putUpdateOpenPaymentMethodType': ReturnType<
		typeof operation<
			typeof args358,
			typeof responsePostCreateDraftOpenPaymentMethodTypeResult1391
		>
	>;
	'customPaymentMethodTypes.getOpenPaymentMethodTypeRevision': ReturnType<
		typeof operation<
			typeof args359,
			typeof responsePutPublishOpenPaymentMethodTypeResult1393
		>
	>;
	'customPaymentMethodTypes.getOpenPaymentMethodTypePublish': ReturnType<
		typeof operation<
			typeof args357,
			typeof responsePutPublishOpenPaymentMethodTypeResult1393
		>
	>;
	'paymentAuthorization.postCreateAuthorization': ReturnType<
		typeof operation<
			typeof args361,
			typeof responsePostCreateAuthorizationResult1397
		>
	>;
	'paymentAuthorization.postCancelAuthorization': ReturnType<
		typeof operation<
			typeof args362,
			typeof responsePostCancelAuthorizationResult1399
		>
	>;
	'paymentGateways.getPaymentgateways': ReturnType<
		typeof operation<typeof args44, typeof responseGetPaymentgatewaysResult1401>
	>;
	'paymentGateways.triggerPreDebitNotification': ReturnType<
		typeof operation<
			typeof args364,
			typeof responseTriggerPreDebitNotificationResult1403
		>
	>;
	'paymentGatewayReconciliation.postReversePayment': ReturnType<
		typeof operation<
			typeof args365,
			typeof responsePostReversePaymentResult1407
		>
	>;
	'paymentGatewayReconciliation.postRejectPayment': ReturnType<
		typeof operation<
			typeof args366,
			typeof responsePostReversePaymentResult1407
		>
	>;
	'paymentGatewayReconciliation.postSettlePayment': ReturnType<
		typeof operation<typeof args367, typeof responsePostSettlePaymentResult1410>
	>;
	'paymentGatewayReconciliation.postReconcileRefund': ReturnType<
		typeof operation<
			typeof args368,
			typeof responsePostReconcileRefundResult1412
		>
	>;
	'payments.getRetrieveAllPayments': ReturnType<
		typeof operation<
			typeof args369,
			typeof responseGetRetrieveAllPaymentsResult1417
		>
	>;
	'payments.postCreatePayment': ReturnType<
		typeof operation<typeof args370, typeof responsePostCreatePaymentResult1427>
	>;
	'payments.putUpdatePayment': ReturnType<
		typeof operation<typeof args371, typeof responsePutUpdatePaymentResult1431>
	>;
	'payments.deletePayment': ReturnType<
		typeof operation<typeof args372, typeof responseDeleteCatalogGroupResult14>
	>;
	'payments.getPayment': ReturnType<
		typeof operation<typeof args372, typeof responsePutUpdatePaymentResult1431>
	>;
	'payments.putApplyPayment': ReturnType<
		typeof operation<typeof args374, typeof responsePutUpdatePaymentResult1431>
	>;
	'payments.putCancelPayment': ReturnType<
		typeof operation<typeof args372, typeof responsePutUpdatePaymentResult1431>
	>;
	'payments.getPaymentParts': ReturnType<
		typeof operation<typeof args376, typeof responseGetPaymentPartsResult1436>
	>;
	'payments.getPaymentPart': ReturnType<
		typeof operation<typeof args377, typeof responseGetPaymentPartResult1437>
	>;
	'payments.getPaymentItemParts': ReturnType<
		typeof operation<
			typeof args378,
			typeof responseGetPaymentItemPartsResult1439
		>
	>;
	'payments.getPaymentItemPart': ReturnType<
		typeof operation<
			typeof args379,
			typeof responseGetPaymentItemPartResult1440
		>
	>;
	'payments.postRefundPayment': ReturnType<
		typeof operation<typeof args380, typeof responsePostRefundPaymentResult1442>
	>;
	'payments.postRefundPaymentwithAutoUnapply': ReturnType<
		typeof operation<
			typeof args381,
			typeof responsePostRefundPaymentwithAutoUnapplyResult1447
		>
	>;
	'payments.putTransferPayment': ReturnType<
		typeof operation<typeof args382, typeof responsePutUpdatePaymentResult1431>
	>;
	'payments.putUnapplyPayment': ReturnType<
		typeof operation<typeof args374, typeof responsePutUpdatePaymentResult1431>
	>;
	'paymentTransactionLogs.objectGetpaymentTransactionLog': ReturnType<
		typeof operation<
			typeof args3,
			typeof responseObjectGetpaymentTransactionLogResult1449
		>
	>;
	'paymentRuns.getPaymentRuns': ReturnType<
		typeof operation<typeof args385, typeof responseGetPaymentRunsResult1452>
	>;
	'paymentRuns.postPaymentRun': ReturnType<
		typeof operation<typeof args386, typeof responsePaymentRunsItem1451>
	>;
	'paymentRuns.deletePaymentRun': ReturnType<
		typeof operation<typeof args387, typeof responseDeleteCatalogGroupResult14>
	>;
	'paymentRuns.getPaymentRun': ReturnType<
		typeof operation<typeof args388, typeof responsePaymentRunsItem1451>
	>;
	'paymentRuns.putPaymentRun': ReturnType<
		typeof operation<typeof args389, typeof responsePaymentRunsItem1451>
	>;
	'paymentRuns.getPaymentRunData': ReturnType<
		typeof operation<typeof args387, typeof responseGetPaymentRunDataResult1460>
	>;
	'paymentRuns.getPaymentRunSummary': ReturnType<
		typeof operation<
			typeof args387,
			typeof responseGetPaymentRunSummaryResult1462
		>
	>;
	'paymentSchedules.postRetryPaymentScheduleItem': ReturnType<
		typeof operation<
			typeof args392,
			typeof responsePostRetryPaymentScheduleItemResult1467
		>
	>;
	'paymentSchedules.putCancelPaymentScheduleItem': ReturnType<
		typeof operation<
			typeof args393,
			typeof responsePutCancelPaymentScheduleItemResult1469
		>
	>;
	'paymentSchedules.putSkipPaymentScheduleItem': ReturnType<
		typeof operation<
			typeof args393,
			typeof responsePutSkipPaymentScheduleItemResult1470
		>
	>;
	'paymentSchedules.getPaymentScheduleItem': ReturnType<
		typeof operation<
			typeof args395,
			typeof responseGetPaymentScheduleItemResult1471
		>
	>;
	'paymentSchedules.putPaymentScheduleItem': ReturnType<
		typeof operation<
			typeof args396,
			typeof responsePutCancelPaymentScheduleItemResult1469
		>
	>;
	'paymentSchedules.deletePaymentScheduleItem': ReturnType<
		typeof operation<typeof args397, typeof responseDeleteCatalogGroupResult14>
	>;
	'paymentSchedules.getPaymentSchedules': ReturnType<
		typeof operation<typeof args398, typeof result398>
	>;
	'paymentSchedules.postPaymentSchedule': ReturnType<
		typeof operation<
			typeof args399,
			typeof responsePostPaymentScheduleResult1478
		>
	>;
	'paymentSchedules.postPaymentSchedules': ReturnType<
		typeof operation<
			typeof args400,
			typeof responsePostPaymentSchedulesResult1481
		>
	>;
	'paymentSchedules.getPaymentScheduleStatistic': ReturnType<
		typeof operation<
			typeof args401,
			typeof responseGetPaymentScheduleStatisticResult1484
		>
	>;
	'paymentSchedules.getPaymentSchedule': ReturnType<
		typeof operation<
			typeof args402,
			typeof responseGetPaymentScheduleResult1485
		>
	>;
	'paymentSchedules.putPaymentSchedule': ReturnType<
		typeof operation<
			typeof args403,
			typeof responseGetPaymentScheduleResult1485
		>
	>;
	'paymentSchedules.deletePaymentSchedule': ReturnType<
		typeof operation<typeof args404, typeof responseDeleteCatalogGroupResult14>
	>;
	'paymentSchedules.putCancelPaymentSchedule': ReturnType<
		typeof operation<
			typeof args405,
			typeof responseGetPaymentScheduleResult1485
		>
	>;
	'paymentSchedules.postAddItemsToCustomPaymentSchedule': ReturnType<
		typeof operation<
			typeof args406,
			typeof responseGetPaymentScheduleResult1485
		>
	>;
	'paymentSchedules.putPaymentScheduleUpdatePreview': ReturnType<
		typeof operation<
			typeof args403,
			typeof responseGetPaymentScheduleResult1485
		>
	>;
	'refunds.getRefunds': ReturnType<
		typeof operation<typeof args408, typeof responseGetRefundsResult1489>
	>;
	'refunds.putUpdateRefund': ReturnType<
		typeof operation<typeof args409, typeof responsePutUpdateRefundResult1491>
	>;
	'refunds.deleteRefund': ReturnType<
		typeof operation<typeof args410, typeof responseDeleteCatalogGroupResult14>
	>;
	'refunds.getRefund': ReturnType<
		typeof operation<typeof args410, typeof responsePutUpdateRefundResult1491>
	>;
	'refunds.putCancelRefund': ReturnType<
		typeof operation<typeof args410, typeof responsePutUpdateRefundResult1491>
	>;
	'refunds.getRefundParts': ReturnType<
		typeof operation<typeof args410, typeof responseGetRefundPartsResult1493>
	>;
	'refunds.getRefundPart': ReturnType<
		typeof operation<typeof args414, typeof responseGetRefundPartResult1494>
	>;
	'refunds.getRefundItemParts': ReturnType<
		typeof operation<
			typeof args415,
			typeof responseGetRefundItemPartsResult1496
		>
	>;
	'refunds.getRefundItemPart': ReturnType<
		typeof operation<typeof args416, typeof responseGetRefundItemPartResult1497>
	>;
	'paymentProfiles.upsertPaymentProfiles': ReturnType<
		typeof operation<typeof args417, typeof result36>
	>;
	'configurablePaymentRetry.getActiveInvoiceCycle': ReturnType<
		typeof operation<
			typeof args418,
			typeof responseGetActiveInvoiceCycleResult1506
		>
	>;
	'configurablePaymentRetry.getActiveDebitMemoCycle': ReturnType<
		typeof operation<
			typeof args419,
			typeof responseGetActiveDebitMemoCycleResult1508
		>
	>;
	'configurablePaymentRetry.getActiveAccountCycle': ReturnType<
		typeof operation<
			typeof args420,
			typeof responseGetActiveAccountCycleResult1510
		>
	>;
	'configurablePaymentRetry.getInvoiceCycleHistory': ReturnType<
		typeof operation<
			typeof args418,
			typeof responseGetActiveInvoiceCycleResult1506
		>
	>;
	'configurablePaymentRetry.getDebitMemoCycleHistory': ReturnType<
		typeof operation<
			typeof args419,
			typeof responseGetActiveDebitMemoCycleResult1508
		>
	>;
	'configurablePaymentRetry.getAccountCycleHistory': ReturnType<
		typeof operation<
			typeof args420,
			typeof responseGetActiveAccountCycleResult1510
		>
	>;
	'configurablePaymentRetry.putExecuteInvoicePayment': ReturnType<
		typeof operation<typeof args418, typeof result169>
	>;
	'configurablePaymentRetry.putExecuteDebitMemoPayment': ReturnType<
		typeof operation<typeof args419, typeof result169>
	>;
	'configurablePaymentRetry.putExecuteAccountPayments': ReturnType<
		typeof operation<typeof args420, typeof result169>
	>;
	'configurablePaymentRetry.postExecutePayments': ReturnType<
		typeof operation<typeof args427, typeof result169>
	>;
	'configurablePaymentRetry.putRemoveInoviceFromCycle': ReturnType<
		typeof operation<typeof args418, typeof result169>
	>;
	'configurablePaymentRetry.putRemoveDebitMemoFromCycle': ReturnType<
		typeof operation<typeof args419, typeof result169>
	>;
	'configurablePaymentRetry.putRemoveAccountFromCycle': ReturnType<
		typeof operation<typeof args420, typeof result169>
	>;
	'configurablePaymentRetry.postSubmitPaymentToCycle': ReturnType<
		typeof operation<typeof args431, typeof result169>
	>;
	'configurablePaymentRetry.getBaselineMetrics': ReturnType<
		typeof operation<
			typeof args432,
			typeof responseGetBaselineMetricsResult1512
		>
	>;
	'configurablePaymentRetry.getAmountRecovered': ReturnType<
		typeof operation<
			typeof args432,
			typeof responseGetAmountRecoveredResult1513
		>
	>;
	'configurablePaymentRetry.getDocumentSuccessRateByCustomerGroup': ReturnType<
		typeof operation<
			typeof args432,
			typeof responseGetDocumentSuccessRateByCustomerGroupResult1514
		>
	>;
	'configurablePaymentRetry.getCustomerGroupMetrics': ReturnType<
		typeof operation<
			typeof args432,
			typeof responseGetDocumentSuccessRateByCustomerGroupResult1514
		>
	>;
	'summaryStatements.createSummaryStatementRun': ReturnType<
		typeof operation<
			typeof args436,
			typeof responseCreateSummaryStatementRunResult1520
		>
	>;
	'summaryStatements.deleteSummaryStatementRun': ReturnType<
		typeof operation<
			typeof args437,
			typeof responseDeleteDeleteInvoiceResult1074
		>
	>;
	'summaryStatements.deleteSummaryStatement': ReturnType<
		typeof operation<typeof args438, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingCodes.getAllAccountingCodes': ReturnType<
		typeof operation<
			typeof args439,
			typeof responseGetAllAccountingCodesResult1524
		>
	>;
	'accountingCodes.postAccountingCode': ReturnType<
		typeof operation<typeof args440, typeof result3>
	>;
	'accountingCodes.deleteAccountingCode': ReturnType<
		typeof operation<typeof args441, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingCodes.getAccountingCode': ReturnType<
		typeof operation<typeof args441, typeof responseGetAccountingCodeResult1526>
	>;
	'accountingCodes.putAccountingCode': ReturnType<
		typeof operation<typeof args443, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingCodes.putActivateAccountingCode': ReturnType<
		typeof operation<typeof args441, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingCodes.putDeactivateAccountingCode': ReturnType<
		typeof operation<typeof args441, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingPeriods.getAllAccountingPeriods': ReturnType<
		typeof operation<
			typeof args439,
			typeof responseGetAllAccountingPeriodsResult1530
		>
	>;
	'accountingPeriods.postAccountingPeriod': ReturnType<
		typeof operation<typeof args447, typeof result3>
	>;
	'accountingPeriods.deleteAccountingPeriod': ReturnType<
		typeof operation<typeof args448, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingPeriods.getAccountingPeriod': ReturnType<
		typeof operation<
			typeof args448,
			typeof responseGetAccountingPeriodResult1533
		>
	>;
	'accountingPeriods.putUpdateAccountingPeriod': ReturnType<
		typeof operation<typeof args450, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingPeriods.putCloseAccountingPeriod': ReturnType<
		typeof operation<typeof args448, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingPeriods.putPendingCloseAccountingPeriod': ReturnType<
		typeof operation<typeof args448, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingPeriods.putReopenAccountingPeriod': ReturnType<
		typeof operation<typeof args448, typeof responseDeleteCatalogGroupResult14>
	>;
	'accountingPeriods.putRunTrialBalance': ReturnType<
		typeof operation<typeof args448, typeof responseDeleteCatalogGroupResult14>
	>;
	'summaryJournalEntries.postSummaryJournalEntry': ReturnType<
		typeof operation<
			typeof args455,
			typeof responsePostSummaryJournalEntryResult1539
		>
	>;
	'summaryJournalEntries.getAllSummaryJournalEntries': ReturnType<
		typeof operation<
			typeof args456,
			typeof responseGetAllSummaryJournalEntriesResult1543
		>
	>;
	'summaryJournalEntries.deleteSummaryJournalEntry': ReturnType<
		typeof operation<typeof args457, typeof responseDeleteCatalogGroupResult14>
	>;
	'summaryJournalEntries.getSummaryJournalEntry': ReturnType<
		typeof operation<
			typeof args457,
			typeof responseGetSummaryJournalEntryResult1544
		>
	>;
	'summaryJournalEntries.putBasicSummaryJournalEntry': ReturnType<
		typeof operation<typeof args459, typeof responseDeleteCatalogGroupResult14>
	>;
	'summaryJournalEntries.putSummaryJournalEntry': ReturnType<
		typeof operation<typeof args457, typeof responseDeleteCatalogGroupResult14>
	>;
	'journalRuns.postJournalRun': ReturnType<
		typeof operation<typeof args461, typeof responsePostJournalRunResult1549>
	>;
	'journalRuns.deleteJournalRun': ReturnType<
		typeof operation<typeof args462, typeof responseDeleteCatalogGroupResult14>
	>;
	'journalRuns.getJournalRun': ReturnType<
		typeof operation<typeof args462, typeof responseGetJournalRunResult1552>
	>;
	'journalRuns.putJournalRun': ReturnType<
		typeof operation<typeof args462, typeof responseDeleteCatalogGroupResult14>
	>;
	'massUpdater.getMassUpdater': ReturnType<
		typeof operation<typeof args465, typeof responseGetMassUpdaterResult1553>
	>;
	'massUpdater.putMassUpdater': ReturnType<
		typeof operation<typeof args465, typeof responseDeleteCatalogGroupResult14>
	>;
	'customEventTriggers.postEventTrigger': ReturnType<
		typeof operation<typeof args467, typeof responsePostEventTriggerResult1557>
	>;
	'customEventTriggers.getEventTriggers': ReturnType<
		typeof operation<typeof args468, typeof responseGetEventTriggersResult1558>
	>;
	'customEventTriggers.getEventTrigger': ReturnType<
		typeof operation<typeof args469, typeof responsePostEventTriggerResult1557>
	>;
	'customEventTriggers.putEventTrigger': ReturnType<
		typeof operation<typeof args470, typeof responsePostEventTriggerResult1557>
	>;
	'customEventTriggers.deleteEventTrigger': ReturnType<
		typeof operation<typeof args469, typeof result471>
	>;
	'customScheduledEvents.postScheduledEvent': ReturnType<
		typeof operation<
			typeof args472,
			typeof responsePostScheduledEventResult1565
		>
	>;
	'customScheduledEvents.getScheduledEvents': ReturnType<
		typeof operation<
			typeof args473,
			typeof responseGetScheduledEventsResult1566
		>
	>;
	'customScheduledEvents.getScheduledEventById': ReturnType<
		typeof operation<
			typeof args469,
			typeof responsePostScheduledEventResult1565
		>
	>;
	'customScheduledEvents.updateScheduledEventById': ReturnType<
		typeof operation<
			typeof args475,
			typeof responsePostScheduledEventResult1565
		>
	>;
	'customScheduledEvents.deleteScheduledEventById': ReturnType<
		typeof operation<typeof args469, typeof result471>
	>;
	'notifications.postCreateNotificationDefinition': ReturnType<
		typeof operation<
			typeof args477,
			typeof responsePostCreateNotificationDefinitionResult1579
		>
	>;
	'notifications.getQueryNotificationDefinitions': ReturnType<
		typeof operation<
			typeof args478,
			typeof responseGetQueryNotificationDefinitionsResult1580
		>
	>;
	'notifications.getGetNotificationDefinition': ReturnType<
		typeof operation<
			typeof args479,
			typeof responsePostCreateNotificationDefinitionResult1579
		>
	>;
	'notifications.putUpdateNotificationDefinition': ReturnType<
		typeof operation<
			typeof args480,
			typeof responsePostCreateNotificationDefinitionResult1579
		>
	>;
	'notifications.deleteDeleteNotificationDefinition': ReturnType<
		typeof operation<typeof args479, typeof result471>
	>;
	'notifications.postCreateEmailTemplate': ReturnType<
		typeof operation<
			typeof args482,
			typeof responsePostCreateEmailTemplateResult1588
		>
	>;
	'notifications.getQueryEmailTemplates': ReturnType<
		typeof operation<
			typeof args483,
			typeof responseGetQueryEmailTemplatesResult1589
		>
	>;
	'notifications.getGetEmailTemplate': ReturnType<
		typeof operation<
			typeof args479,
			typeof responsePostCreateEmailTemplateResult1588
		>
	>;
	'notifications.putUpdateEmailTemplate': ReturnType<
		typeof operation<
			typeof args485,
			typeof responsePostCreateEmailTemplateResult1588
		>
	>;
	'notifications.deleteDeleteEmailTemplate': ReturnType<
		typeof operation<typeof args479, typeof result471>
	>;
	'notifications.createCalloutTemplate': ReturnType<
		typeof operation<
			typeof args487,
			typeof responseCreateCalloutTemplateResult1596
		>
	>;
	'notifications.getCalloutTemplates': ReturnType<
		typeof operation<
			typeof args483,
			typeof responseGetCalloutTemplatesResult1597
		>
	>;
	'notifications.getCalloutTemplte': ReturnType<
		typeof operation<
			typeof args479,
			typeof responseCreateCalloutTemplateResult1596
		>
	>;
	'notifications.updateCalloutTemplate': ReturnType<
		typeof operation<
			typeof args490,
			typeof responseCreateCalloutTemplateResult1596
		>
	>;
	'notifications.deleteCalloutTemplate': ReturnType<
		typeof operation<typeof args479, typeof result471>
	>;
	'notifications.createReusableBlock': ReturnType<
		typeof operation<
			typeof args492,
			typeof responseCreateReusableBlockResult1603
		>
	>;
	'notifications.getReusableBlocks': ReturnType<
		typeof operation<typeof args493, typeof responseGetReusableBlocksResult1604>
	>;
	'notifications.getReusableBlock': ReturnType<
		typeof operation<
			typeof args494,
			typeof responseCreateReusableBlockResult1603
		>
	>;
	'notifications.updateReusableBlock': ReturnType<
		typeof operation<
			typeof args495,
			typeof responseCreateReusableBlockResult1603
		>
	>;
	'notifications.deleteReusableBlock': ReturnType<
		typeof operation<typeof args494, typeof result471>
	>;
	'notifications.deleteDeleteNotificationHistoryForAccount': ReturnType<
		typeof operation<
			typeof args497,
			typeof responseDeleteDeleteNotificationHistoryForAccountResult1606
		>
	>;
	'notifications.getGetNotificationHistoryDeletionTask': ReturnType<
		typeof operation<
			typeof args479,
			typeof responseDeleteDeleteNotificationHistoryForAccountResult1606
		>
	>;
	'notifications.postResendCalloutNotifications': ReturnType<
		typeof operation<typeof args499, typeof result499>
	>;
	'notifications.postResendEmailNotifications': ReturnType<
		typeof operation<typeof args499, typeof result499>
	>;
	'notifications.getCalloutHistory': ReturnType<
		typeof operation<typeof args501, typeof responseGetCalloutHistoryResult1608>
	>;
	'notifications.getEmailHistory': ReturnType<
		typeof operation<typeof args502, typeof responseGetEmailHistoryResult1610>
	>;
	'customObjectDefinitions.postCustomObjectDefinitions': ReturnType<
		typeof operation<
			typeof args503,
			typeof responsePostCustomObjectDefinitionsResult1624
		>
	>;
	'customObjectDefinitions.getAllCustomObjectDefinitionsInNamespace': ReturnType<
		typeof operation<
			typeof args504,
			typeof responsePostCustomObjectDefinitionsResult1624
		>
	>;
	'customObjectDefinitions.updateObjectDefinition': ReturnType<
		typeof operation<
			typeof args505,
			typeof responseUpdateObjectDefinitionResult1633
		>
	>;
	'customObjectDefinitions.getCustomObjectDefinitionByType': ReturnType<
		typeof operation<typeof args506, typeof responseDefinitionsValue1623>
	>;
	'customObjectRecords.postCustomObjectRecords': ReturnType<
		typeof operation<
			typeof args507,
			typeof responsePostCustomObjectRecordsResult1639
		>
	>;
	'customObjectRecords.getAllRecordsForCustomObjectType': ReturnType<
		typeof operation<
			typeof args508,
			typeof responseGetAllRecordsForCustomObjectTypeResult1640
		>
	>;
	'customObjectRecords.getCustomObjectRecordById': ReturnType<
		typeof operation<typeof args509, typeof responseRecord1636>
	>;
	'customObjectRecords.putCustomObjectRecord': ReturnType<
		typeof operation<typeof args510, typeof responseRecord1636>
	>;
	'customObjectRecords.postCustomObjectRecordsBatchUpdateOrDelete': ReturnType<
		typeof operation<
			typeof args511,
			typeof responsePostCustomObjectRecordsBatchUpdateOrDeleteResult1642
		>
	>;
	'customObjectJobs.postCustomObjectBulkJob': ReturnType<
		typeof operation<
			typeof args512,
			typeof responsePostCustomObjectBulkJobResult1647
		>
	>;
	'customObjectJobs.getAllCustomObjectBulkJobs': ReturnType<
		typeof operation<
			typeof args513,
			typeof responseGetAllCustomObjectBulkJobsResult1649
		>
	>;
	'customObjectJobs.getCustomObjectBulkJob': ReturnType<
		typeof operation<
			typeof args514,
			typeof responsePostCustomObjectBulkJobResult1647
		>
	>;
	'customObjectJobs.patchCustomObjectBulkJob': ReturnType<
		typeof operation<
			typeof args514,
			typeof responsePostCustomObjectBulkJobResult1647
		>
	>;
	'apiHealth.getSystemHealthApiVolumeSummary': ReturnType<
		typeof operation<
			typeof args516,
			typeof responseGetSystemHealthApiVolumeSummaryResult1651
		>
	>;
	'apiHealth.getSystemHealthApiFailureRecords': ReturnType<
		typeof operation<
			typeof args517,
			typeof responseGetSystemHealthApiFailureRecordsResult1653
		>
	>;
	'apiHealth.getSystemHealthApiPerformanceRecords': ReturnType<
		typeof operation<
			typeof args517,
			typeof responseGetSystemHealthApiPerformanceRecordsResult1655
		>
	>;
	'billRunHealth.getSystemHealthBillingDocVolumeSummary': ReturnType<
		typeof operation<
			typeof args519,
			typeof responseGetSystemHealthBillingDocVolumeSummaryResult1657
		>
	>;
	'electronicPaymentsHealth.getSystemHealthPaymentVolumeSummary': ReturnType<
		typeof operation<
			typeof args520,
			typeof responseGetSystemHealthPaymentVolumeSummaryResult1659
		>
	>;
	'electronicPaymentsHealth.getSystemHealthPaymentRecords': ReturnType<
		typeof operation<
			typeof args521,
			typeof responseGetSystemHealthPaymentRecordsResult1661
		>
	>;
	'taxHealth.getSystemHealthTaxRecords': ReturnType<
		typeof operation<
			typeof args522,
			typeof responseGetSystemHealthTaxRecordsResult1663
		>
	>;
	'workflows.deleteWorkflowVersion': ReturnType<
		typeof operation<typeof args523, typeof result523>
	>;
	'workflows.getWorkflows': ReturnType<
		typeof operation<typeof args524, typeof responseGetWorkflowsResult1668>
	>;
	'workflows.postWorkflowImport': ReturnType<
		typeof operation<typeof args525, typeof responseActiveVersion1665>
	>;
	'workflows.getWorkflowsUsages': ReturnType<
		typeof operation<
			typeof args526,
			typeof responseGetWorkflowsUsagesResult1678
		>
	>;
	'workflows.getWorkflowsTasks': ReturnType<
		typeof operation<typeof args527, typeof responseGetWorkflowsTasksResult1681>
	>;
	'workflows.putWorkflowsTasksUpdate': ReturnType<
		typeof operation<typeof args528, typeof responseGetWorkflowsTasksResult1681>
	>;
	'workflows.getWorkflowsTask': ReturnType<
		typeof operation<typeof args529, typeof responseDataItem1679>
	>;
	'workflows.postWorkflowsTaskRerun': ReturnType<
		typeof operation<typeof args530, typeof responseDataItem1679>
	>;
	'workflows.getWorkflowRun': ReturnType<
		typeof operation<typeof args531, typeof responseGetWorkflowRunResult1687>
	>;
	'workflows.deleteWorkflow': ReturnType<
		typeof operation<typeof args532, typeof result523>
	>;
	'workflows.getWorkflow': ReturnType<
		typeof operation<typeof args532, typeof responseGetWorkflowResult1688>
	>;
	'workflows.patchUpdateWorkflow': ReturnType<
		typeof operation<typeof args534, typeof responseGetWorkflowResult1688>
	>;
	'workflows.postRunWorkflow': ReturnType<
		typeof operation<typeof args535, typeof responsePostRunWorkflowResult1690>
	>;
	'workflows.getWorkflowVersions': ReturnType<
		typeof operation<
			typeof args536,
			typeof responseGetWorkflowVersionsResult1691
		>
	>;
	'workflows.postWorkflowVersionsImport': ReturnType<
		typeof operation<typeof args537, typeof responseGetWorkflowResult1688>
	>;
	'workflows.putStopWorkflowRun': ReturnType<
		typeof operation<typeof args531, typeof result36>
	>;
	'objectQueries.queryAccounts': ReturnType<
		typeof operation<typeof args539, typeof responseQueryAccountsResult1706>
	>;
	'objectQueries.queryAccountByKey': ReturnType<
		typeof operation<typeof args540, typeof responseDataItem1705>
	>;
	'objectQueries.queryAmendments': ReturnType<
		typeof operation<typeof args541, typeof responseQueryAmendmentsResult1710>
	>;
	'objectQueries.queryAmendmentByKey': ReturnType<
		typeof operation<typeof args542, typeof responseDataItem1709>
	>;
	'objectQueries.queryBillingRuns': ReturnType<
		typeof operation<typeof args541, typeof responseQueryBillingRunsResult1712>
	>;
	'objectQueries.queryBillingRunByKey': ReturnType<
		typeof operation<typeof args542, typeof responseDataItem1711>
	>;
	'objectQueries.queryContacts': ReturnType<
		typeof operation<typeof args541, typeof responseQueryContactsResult1713>
	>;
	'objectQueries.queryContactByKey': ReturnType<
		typeof operation<typeof args542, typeof responseBillTo1693>
	>;
	'objectQueries.queryCreditMemos': ReturnType<
		typeof operation<typeof args547, typeof responseQueryCreditMemosResult1720>
	>;
	'objectQueries.queryCreditMemoByKey': ReturnType<
		typeof operation<typeof args548, typeof responseDataItem1719>
	>;
	'objectQueries.queryCreditMemoApplications': ReturnType<
		typeof operation<
			typeof args549,
			typeof responseQueryCreditMemoApplicationsResult1722
		>
	>;
	'objectQueries.queryCreditMemoApplicationByKey': ReturnType<
		typeof operation<typeof args550, typeof responseDataItem1721>
	>;
	'objectQueries.queryCreditMemoItems': ReturnType<
		typeof operation<
			typeof args551,
			typeof responseQueryCreditMemoItemsResult1730
		>
	>;
	'objectQueries.queryCreditMemoItemByKey': ReturnType<
		typeof operation<typeof args552, typeof responseDataItem1729>
	>;
	'objectQueries.queryDailyConsumptionSummaries': ReturnType<
		typeof operation<
			typeof args541,
			typeof responseQueryDailyConsumptionSummariesResult1732
		>
	>;
	'objectQueries.queryDailyConsumptionSummaryByKey': ReturnType<
		typeof operation<typeof args542, typeof responseDataItem1731>
	>;
	'objectQueries.queryDebitMemos': ReturnType<
		typeof operation<typeof args555, typeof responseQueryDebitMemosResult1736>
	>;
	'objectQueries.queryDebitMemoByKey': ReturnType<
		typeof operation<typeof args556, typeof responseDataItem1735>
	>;
	'objectQueries.queryDebitMemoItems': ReturnType<
		typeof operation<
			typeof args557,
			typeof responseQueryDebitMemoItemsResult1740
		>
	>;
	'objectQueries.queryDebitMemoItemByKey': ReturnType<
		typeof operation<typeof args558, typeof responseDataItem1739>
	>;
	'objectQueries.queryDeliveryAdjustments': ReturnType<
		typeof operation<
			typeof args559,
			typeof responseQueryDeliveryAdjustmentsResult1742
		>
	>;
	'objectQueries.queryDeliveryAdjustmentByKey': ReturnType<
		typeof operation<typeof args560, typeof responseDataItem1741>
	>;
	'objectQueries.queryFulfillments': ReturnType<
		typeof operation<typeof args559, typeof responseQueryFulfillmentsResult1744>
	>;
	'objectQueries.queryFulfillmentByKey': ReturnType<
		typeof operation<typeof args560, typeof responseDataItem1743>
	>;
	'objectQueries.queryInvoices': ReturnType<
		typeof operation<typeof args563, typeof responseQueryInvoicesResult1748>
	>;
	'objectQueries.queryInvoiceByKey': ReturnType<
		typeof operation<typeof args564, typeof responseDataItem1747>
	>;
	'objectQueries.queryInvoiceItems': ReturnType<
		typeof operation<typeof args565, typeof responseQueryInvoiceItemsResult1753>
	>;
	'objectQueries.queryInvoiceItemByKey': ReturnType<
		typeof operation<typeof args566, typeof responseDataItem1752>
	>;
	'objectQueries.queryInvoiceSchedules': ReturnType<
		typeof operation<
			typeof args567,
			typeof responseQueryInvoiceSchedulesResult1758
		>
	>;
	'objectQueries.queryInvoiceScheduleByKey': ReturnType<
		typeof operation<typeof args568, typeof responseDataItem1757>
	>;
	'objectQueries.queryOrderActions': ReturnType<
		typeof operation<typeof args569, typeof responseQueryOrderActionsResult1764>
	>;
	'objectQueries.queryOrderActionByKey': ReturnType<
		typeof operation<typeof args570, typeof responseDataItem1763>
	>;
	'objectQueries.queryOrderLineItems': ReturnType<
		typeof operation<
			typeof args571,
			typeof responseQueryOrderLineItemsResult1767
		>
	>;
	'objectQueries.queryOrderLineItemByKey': ReturnType<
		typeof operation<typeof args572, typeof responseDataItem1766>
	>;
	'objectQueries.queryOrders': ReturnType<
		typeof operation<typeof args573, typeof responseQueryOrdersResult1769>
	>;
	'objectQueries.queryOrdersByKey': ReturnType<
		typeof operation<typeof args574, typeof responseOrder1762>
	>;
	'objectQueries.queryPayments': ReturnType<
		typeof operation<typeof args575, typeof responseQueryPaymentsResult1773>
	>;
	'objectQueries.queryPaymentByKey': ReturnType<
		typeof operation<typeof args576, typeof responseDataItem1772>
	>;
	'objectQueries.queryPaymentApplications': ReturnType<
		typeof operation<
			typeof args577,
			typeof responseQueryPaymentApplicationsResult1774
		>
	>;
	'objectQueries.queryPaymentApplicationByKey': ReturnType<
		typeof operation<typeof args578, typeof responsePaymentApplicationsItem1771>
	>;
	'objectQueries.queryPaymentMethods': ReturnType<
		typeof operation<
			typeof args579,
			typeof responseQueryPaymentMethodsResult1776
		>
	>;
	'objectQueries.queryPaymentMethodByKey': ReturnType<
		typeof operation<typeof args580, typeof responseDataItem1775>
	>;
	'objectQueries.queryPaymentMethodSnapshots': ReturnType<
		typeof operation<
			typeof args581,
			typeof responseQueryPaymentMethodSnapshotsResult1778
		>
	>;
	'objectQueries.queryPaymentMethodSnapshotByKey': ReturnType<
		typeof operation<typeof args542, typeof responseDataItem1777>
	>;
	'objectQueries.queryPaymentRuns': ReturnType<
		typeof operation<typeof args541, typeof responseQueryPaymentRunsResult1780>
	>;
	'objectQueries.queryPaymentRunByKey': ReturnType<
		typeof operation<typeof args542, typeof responseDataItem1779>
	>;
	'objectQueries.queryPaymentSchedules': ReturnType<
		typeof operation<
			typeof args541,
			typeof responseQueryPaymentSchedulesResult1782
		>
	>;
	'objectQueries.queryPaymentScheduleByKey': ReturnType<
		typeof operation<typeof args542, typeof responseDataItem1781>
	>;
	'objectQueries.queryPaymentScheduleItems': ReturnType<
		typeof operation<
			typeof args587,
			typeof responseQueryPaymentScheduleItemsResult1785
		>
	>;
	'objectQueries.queryPaymentScheduleItemByKey': ReturnType<
		typeof operation<typeof args588, typeof responseDataItem1784>
	>;
	'objectQueries.queryPrepaidBalances': ReturnType<
		typeof operation<
			typeof args589,
			typeof responseQueryPrepaidBalancesResult1787
		>
	>;
	'objectQueries.queryPrepaidBalanceByKey': ReturnType<
		typeof operation<typeof args590, typeof responseDataItem1786>
	>;
	'objectQueries.queryPrepaidBalanceFunds': ReturnType<
		typeof operation<
			typeof args591,
			typeof responseQueryPrepaidBalanceFundsResult1793
		>
	>;
	'objectQueries.queryPrepaidBalanceFundByKey': ReturnType<
		typeof operation<typeof args592, typeof responseDataItem1792>
	>;
	'objectQueries.queryPrepaidBalanceTransactions': ReturnType<
		typeof operation<
			typeof args593,
			typeof responseQueryPrepaidBalanceTransactionsResult1797
		>
	>;
	'objectQueries.queryPrepaidBalanceTransactionByKey': ReturnType<
		typeof operation<typeof args594, typeof responseDataItem1796>
	>;
	'objectQueries.queryProcessedUsages': ReturnType<
		typeof operation<
			typeof args595,
			typeof responseQueryProcessedUsagesResult1799
		>
	>;
	'objectQueries.queryProcessedUsageByKey': ReturnType<
		typeof operation<typeof args596, typeof responseDataItem1798>
	>;
	'objectQueries.queryProducts': ReturnType<
		typeof operation<typeof args597, typeof responseQueryProductsResult1804>
	>;
	'objectQueries.queryProductByKey': ReturnType<
		typeof operation<typeof args598, typeof responseDataItem1803>
	>;
	'objectQueries.queryProductRatePlans': ReturnType<
		typeof operation<
			typeof args599,
			typeof responseQueryProductRatePlansResult1812
		>
	>;
	'objectQueries.queryProductRatePlanByKey': ReturnType<
		typeof operation<typeof args600, typeof responseDataItem1811>
	>;
	'objectQueries.queryProductRatePlanCharges': ReturnType<
		typeof operation<
			typeof args601,
			typeof responseQueryProductRatePlanChargesResult1816
		>
	>;
	'objectQueries.queryProductRatePlanChargeByKey': ReturnType<
		typeof operation<typeof args602, typeof responseDataItem1815>
	>;
	'objectQueries.queryProductRatePlanChargeTiers': ReturnType<
		typeof operation<
			typeof args603,
			typeof responseQueryProductRatePlanChargeTiersResult1818
		>
	>;
	'objectQueries.queryProductRatePlanChargeTierByKey': ReturnType<
		typeof operation<typeof args604, typeof responseDataItem1817>
	>;
	'objectQueries.queryRamps': ReturnType<
		typeof operation<typeof args559, typeof responseQueryRampsResult1820>
	>;
	'objectQueries.queryRampByKey': ReturnType<
		typeof operation<typeof args560, typeof responseDataItem1819>
	>;
	'objectQueries.queryRatePlans': ReturnType<
		typeof operation<typeof args607, typeof responseQueryRatePlansResult1823>
	>;
	'objectQueries.queryRatePlanByKey': ReturnType<
		typeof operation<typeof args608, typeof responseDataItem1822>
	>;
	'objectQueries.queryRatePlanCharges': ReturnType<
		typeof operation<
			typeof args609,
			typeof responseQueryRatePlanChargesResult1827
		>
	>;
	'objectQueries.queryRatePlanChargeByKey': ReturnType<
		typeof operation<typeof args610, typeof responseDataItem1826>
	>;
	'objectQueries.queryRatePlanChargeTiers': ReturnType<
		typeof operation<
			typeof args611,
			typeof responseQueryRatePlanChargeTiersResult1829
		>
	>;
	'objectQueries.queryRatePlanChargeTierByKey': ReturnType<
		typeof operation<typeof args612, typeof responseDataItem1828>
	>;
	'objectQueries.queryRatingResults': ReturnType<
		typeof operation<
			typeof args613,
			typeof responseQueryRatingResultsResult1832
		>
	>;
	'objectQueries.queryRatingResultByKey': ReturnType<
		typeof operation<typeof args614, typeof responseDataItem1831>
	>;
	'objectQueries.queryRefunds': ReturnType<
		typeof operation<typeof args615, typeof responseQueryRefundsResult1836>
	>;
	'objectQueries.queryRefundByKey': ReturnType<
		typeof operation<typeof args616, typeof responseDataItem1835>
	>;
	'objectQueries.queryRefundApplications': ReturnType<
		typeof operation<
			typeof args617,
			typeof responseQueryRefundApplicationsResult1840
		>
	>;
	'objectQueries.queryRefundApplicationByKey': ReturnType<
		typeof operation<typeof args618, typeof responseDataItem1839>
	>;
	'objectQueries.queryRefundApplicationItems': ReturnType<
		typeof operation<
			typeof args619,
			typeof responseQueryRefundApplicationItemsResult1842
		>
	>;
	'objectQueries.queryRefundApplicationItemByKey': ReturnType<
		typeof operation<typeof args620, typeof responseDataItem1841>
	>;
	'objectQueries.getSummaryStatementRuns': ReturnType<
		typeof operation<
			typeof args621,
			typeof responseGetSummaryStatementRunsResult1846
		>
	>;
	'objectQueries.getSummaryStatementRun': ReturnType<
		typeof operation<
			typeof args622,
			typeof responseGetSummaryStatementRunsResult1846
		>
	>;
	'objectQueries.getSummaryStatements': ReturnType<
		typeof operation<
			typeof args623,
			typeof responseGetSummaryStatementsResult1849
		>
	>;
	'objectQueries.getSummaryStatement': ReturnType<
		typeof operation<
			typeof args624,
			typeof responseGetSummaryStatementsResult1849
		>
	>;
	'objectQueries.querySubscriptions': ReturnType<
		typeof operation<
			typeof args625,
			typeof responseQuerySubscriptionsResult1853
		>
	>;
	'objectQueries.querySubscriptionByKey': ReturnType<
		typeof operation<typeof args626, typeof responseDataItem1852>
	>;
	'objectQueries.queryTaxationItems': ReturnType<
		typeof operation<
			typeof args541,
			typeof responseQueryTaxationItemsResult1854
		>
	>;
	'objectQueries.queryTaxationItemByKey': ReturnType<
		typeof operation<typeof args542, typeof responseTaxationItemsItem1750>
	>;
	'objectQueries.queryUsages': ReturnType<
		typeof operation<typeof args579, typeof responseQueryUsagesResult1856>
	>;
	'objectQueries.queryUsageByKey': ReturnType<
		typeof operation<typeof args580, typeof responseDataItem1855>
	>;
	'objectQueries.queryValidityPeriodSummarys': ReturnType<
		typeof operation<
			typeof args631,
			typeof responseQueryValidityPeriodSummarysResult1858
		>
	>;
	'objectQueries.queryValidityPeriodSummaryByKey': ReturnType<
		typeof operation<typeof args632, typeof responseDataItem1857>
	>;
	'objectQueries.queryCustomObjects': ReturnType<
		typeof operation<
			typeof args633,
			typeof responseQueryCustomObjectsResult1859
		>
	>;
	'objectQueries.queryCustomObjectBykey': ReturnType<
		typeof operation<typeof args634, typeof result634>
	>;
	'objectQueries.queryContactSnapshots': ReturnType<
		typeof operation<
			typeof args541,
			typeof responseQueryContactSnapshotsResult1860
		>
	>;
	'objectQueries.queryContactSnapshotByKey': ReturnType<
		typeof operation<typeof args542, typeof responseBillToContactSnapshot1718>
	>;
	'objectQueries.queryRatingDetails': ReturnType<
		typeof operation<
			typeof args559,
			typeof responseQueryRatingDetailsResult1862
		>
	>;
	'objectQueries.queryRatingDetailByKey': ReturnType<
		typeof operation<typeof args560, typeof responseDataItem1861>
	>;
	'dataQueries.getDataQueryJobs': ReturnType<
		typeof operation<typeof args639, typeof responseGetDataQueryJobsResult1866>
	>;
	'dataQueries.postDataQueryJob': ReturnType<
		typeof operation<typeof args640, typeof responsePostDataQueryJobResult1868>
	>;
	'dataQueries.deleteDataQueryJob': ReturnType<
		typeof operation<
			typeof args641,
			typeof responseDeleteDataQueryJobResult1870
		>
	>;
	'dataQueries.getDataQueryJob': ReturnType<
		typeof operation<typeof args642, typeof responsePostDataQueryJobResult1868>
	>;
	'aggregateQueries.postBatchQueryJob': ReturnType<
		typeof operation<typeof args643, typeof responsePostBatchQueryJobResult1878>
	>;
	'aggregateQueries.getLastBatchQueryJob': ReturnType<
		typeof operation<
			typeof args644,
			typeof responseGetLastBatchQueryJobResult1880
		>
	>;
	'aggregateQueries.deleteBatchQueryJob': ReturnType<
		typeof operation<
			typeof args645,
			typeof responseDeleteBatchQueryJobResult1882
		>
	>;
	'aggregateQueries.getBatchQueryJob': ReturnType<
		typeof operation<
			typeof args645,
			typeof responseGetLastBatchQueryJobResult1880
		>
	>;
	'bulkData.createBulkJob': ReturnType<
		typeof operation<typeof args647, typeof responseCreateBulkJobResult1888>
	>;
	'bulkData.submitBulkJob': ReturnType<
		typeof operation<typeof args469, typeof responseCreateBulkJobResult1888>
	>;
	'bulkData.getBulkJobSummary': ReturnType<
		typeof operation<typeof args649, typeof responseGetBulkJobSummaryResult1889>
	>;
	'bulkData.cancelBulkJob': ReturnType<
		typeof operation<typeof args649, typeof responseCancelBulkJobResult1890>
	>;
	'bulkData.deleteAbortJob': ReturnType<
		typeof operation<typeof args649, typeof responseCancelBulkJobResult1890>
	>;
	'bulkData.getBulkJobSummaries': ReturnType<
		typeof operation<
			typeof args652,
			typeof responseGetBulkJobSummariesResult1892
		>
	>;
	'bulkData.getMappingsForJob': ReturnType<
		typeof operation<typeof args649, typeof responseGetMappingsForJobResult1894>
	>;
	'dataLabeling.postDataLabelingJob': ReturnType<
		typeof operation<
			typeof args654,
			typeof responsePostDataLabelingJobResult1896
		>
	>;
	'dataLabeling.getDataLabelingJob': ReturnType<
		typeof operation<
			typeof args655,
			typeof responseGetDataLabelingJobResult1898
		>
	>;
	'regenerate.postRegenerateBookingTransaction': ReturnType<
		typeof operation<
			typeof args656,
			typeof responsePostRegenerateBookingTransactionResult1900
		>
	>;
	'regenerate.postRegenerateBillingTransaction': ReturnType<
		typeof operation<
			typeof args657,
			typeof responsePostRegenerateBookingTransactionResult1900
		>
	>;
	'regenerate.postCreateRevRecEvents': ReturnType<
		typeof operation<typeof args658, typeof result36>
	>;
	'regenerate.postGenerateRevRecEventsForDailyConsumption': ReturnType<
		typeof operation<typeof args659, typeof result36>
	>;
	'dataBackfill.postCreateBookingDateBackfillJob': ReturnType<
		typeof operation<
			typeof args660,
			typeof responsePostCreateBookingDateBackfillJobResult1904
		>
	>;
	'dataBackfill.getListBookingDateBackfillJobs': ReturnType<
		typeof operation<
			typeof args661,
			typeof responseGetListBookingDateBackfillJobsResult1907
		>
	>;
	'dataBackfill.getBookingDateBackfillJobById': ReturnType<
		typeof operation<
			typeof args662,
			typeof responseGetBookingDateBackfillJobByIdResult1908
		>
	>;
	'dataBackfill.putStopBookingDateBackfillJobById': ReturnType<
		typeof operation<typeof args663, typeof responseDeleteCatalogGroupResult14>
	>;
	'dataBackfill.getDataBackfillJobById': ReturnType<
		typeof operation<
			typeof args662,
			typeof responseGetDataBackfillJobByIdResult1912
		>
	>;
	'dataBackfill.putStopDataBackfillJobById': ReturnType<
		typeof operation<typeof args663, typeof responseDeleteCatalogGroupResult14>
	>;
	'dataBackfill.getListDataBackfillJobs': ReturnType<
		typeof operation<
			typeof args666,
			typeof responseGetListDataBackfillJobsResult1913
		>
	>;
	'dataBackfill.getListAutoBackfillJob': ReturnType<
		typeof operation<
			typeof args661,
			typeof responseGetListBookingDateBackfillJobsResult1907
		>
	>;
	'dataBackfill.postCreateAutoBackfillJob': ReturnType<
		typeof operation<
			typeof args668,
			typeof responsePostCreateBookingDateBackfillJobResult1904
		>
	>;
	'dataBackfill.getAutoBackfillJobById': ReturnType<
		typeof operation<
			typeof args662,
			typeof responseGetBookingDateBackfillJobByIdResult1908
		>
	>;
	'dataBackfill.putStopAutoBackfillJobById': ReturnType<
		typeof operation<typeof args663, typeof responseDeleteCatalogGroupResult14>
	>;
	'actions.actionPostcreate': ReturnType<
		typeof operation<typeof args671, typeof responseActionPostcreateResult1916>
	>;
	'actions.actionPostdelete': ReturnType<
		typeof operation<typeof args672, typeof responseInvoices1069>
	>;
	'actions.actionPostquery': ReturnType<
		typeof operation<typeof args673, typeof responseActionPostqueryResult1918>
	>;
	'actions.actionPostqueryMore': ReturnType<
		typeof operation<typeof args674, typeof responseActionPostqueryResult1918>
	>;
	'actions.actionPostupdate': ReturnType<
		typeof operation<typeof args675, typeof responseActionPostcreateResult1916>
	>;
	'files.putFiles': ReturnType<
		typeof operation<typeof args676, typeof responsePutFilesResult1923>
	>;
	'files.getFileStatus': ReturnType<
		typeof operation<typeof args676, typeof responseGetFileStatusResult1924>
	>;
	'imports.objectGetimport': ReturnType<
		typeof operation<typeof args34, typeof responseObjectGetimportResult1925>
	>;
	'customExchangeRates.getCustomExchangeRates': ReturnType<
		typeof operation<
			typeof args679,
			typeof responseGetCustomExchangeRatesResult1927
		>
	>;
	'attachments.deleteAttachments': ReturnType<
		typeof operation<typeof args680, typeof responseDeleteCatalogGroupResult14>
	>;
	'attachments.getAttachments': ReturnType<
		typeof operation<typeof args680, typeof responseGetAttachmentsResult1928>
	>;
	'attachments.putAttachments': ReturnType<
		typeof operation<typeof args682, typeof responseDeleteCatalogGroupResult14>
	>;
	'attachments.getAttachmentsList': ReturnType<
		typeof operation<
			typeof args683,
			typeof responseGetAttachmentsListResult1931
		>
	>;
	'metadata.listMetadataObjects': ReturnType<
		typeof operation<typeof args684, typeof result684>
	>;
} = {
	'products.objectPostproduct': operation(
		'products.objectPostproduct',
		'write',
		'CRUD: Create a product',
		args0,
		result0,
		{
			path: '/v1/object/product',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'products.objectGetproduct': operation(
		'products.objectGetproduct',
		'read',
		'CRUD: Retrieve a product',
		args1,
		responseObjectGetproductResult2,
		{
			path: '/v1/object/product/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				fields: ['query', 'fields'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'products.objectPutproduct': operation(
		'products.objectPutproduct',
		'destructive',
		'CRUD: Update a product',
		args2,
		result0,
		{
			path: '/v1/object/product/{id}',
			method: 'PUT',
			fields: {
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'products.objectDeleteproduct': operation(
		'products.objectDeleteproduct',
		'destructive',
		'CRUD: Delete a product',
		args3,
		result3,
		{
			path: '/v1/object/product/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'catalog.getCatalog': operation(
		'catalog.getCatalog',
		'read',
		'List all products',
		args4,
		responseGetCatalogResult7,
		{
			path: '/v1/catalog/products',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'catalog.getProduct': operation(
		'catalog.getProduct',
		'read',
		'Retrieve a product',
		args5,
		responseProductsItem6,
		{
			path: '/v1/catalog/products/{product-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'product-key': ['path', 'product-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'catalogGroups.postCreateCatalogGroup': operation(
		'catalogGroups.postCreateCatalogGroup',
		'destructive',
		'Create a catalog group',
		args6,
		responsePostCreateCatalogGroupResult11,
		{
			path: '/v1/catalog-groups',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'catalogGroups.getListAllCatalogGroups': operation(
		'catalogGroups.getListAllCatalogGroups',
		'read',
		'List all catalog groups',
		args7,
		responseGetListAllCatalogGroupsResult12,
		{
			path: '/v1/catalog-groups',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'catalogGroups.getRetrieveCatalogGroup': operation(
		'catalogGroups.getRetrieveCatalogGroup',
		'read',
		'Retrieve a catalog group',
		args8,
		responsePostCreateCatalogGroupResult11,
		{
			path: '/v1/catalog-groups/{catalog-group-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'catalog-group-key': ['path', 'catalog-group-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'catalogGroups.putUpdateCatalogGroup': operation(
		'catalogGroups.putUpdateCatalogGroup',
		'destructive',
		'Update a catalog group',
		args9,
		responsePostCreateCatalogGroupResult11,
		{
			path: '/v1/catalog-groups/{catalog-group-key}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'catalog-group-key': ['path', 'catalog-group-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'catalogGroups.deleteCatalogGroup': operation(
		'catalogGroups.deleteCatalogGroup',
		'destructive',
		'Delete a catalog group',
		args8,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/catalog-groups/{catalog-group-key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'catalog-group-key': ['path', 'catalog-group-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlans.getProductRatePlans': operation(
		'productRatePlans.getProductRatePlans',
		'read',
		'List all product rate plans of a product',
		args11,
		responseGetProductRatePlansResult29,
		{
			path: '/v1/products/{product-key}/product-rate-plans',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'product-key': ['path', 'product-key'],
				'show-charge-definitions': ['query', 'show-charge-definitions'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlans.getProductRatePlan': operation(
		'productRatePlans.getProductRatePlan',
		'read',
		'Retrieve a product rate plan by ID',
		args12,
		responseGetProductRatePlanResult30,
		{
			path: '/v1/product-rate-plans/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlans.getProductRatePlansByExternalId': operation(
		'productRatePlans.getProductRatePlansByExternalId',
		'read',
		'List product rate plans by external ID',
		args12,
		responseGetProductRatePlansByExternalIdResult32,
		{
			path: '/v1/product-rate-plans/external-id/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlans.objectPostproductRatePlan': operation(
		'productRatePlans.objectPostproductRatePlan',
		'write',
		'CRUD: Create a product rate plan',
		args14,
		result0,
		{
			path: '/v1/object/product-rate-plan',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlans.objectGetproductRatePlan': operation(
		'productRatePlans.objectGetproductRatePlan',
		'read',
		'CRUD: Retrieve a product rate plan',
		args1,
		responseObjectGetproductRatePlanResult34,
		{
			path: '/v1/object/product-rate-plan/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				fields: ['query', 'fields'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlans.objectPutproductRatePlan': operation(
		'productRatePlans.objectPutproductRatePlan',
		'destructive',
		'CRUD: Update a product rate plan',
		args16,
		result0,
		{
			path: '/v1/object/product-rate-plan/{id}',
			method: 'PUT',
			fields: {
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlans.objectDeleteproductRatePlan': operation(
		'productRatePlans.objectDeleteproductRatePlan',
		'destructive',
		'CRUD: Delete a product rate plan',
		args3,
		result3,
		{
			path: '/v1/object/product-rate-plan/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanDefinitions.postCreateProductRatePlanDefinition': operation(
		'productRatePlanDefinitions.postCreateProductRatePlanDefinition',
		'destructive',
		'Create a product rate plan definition',
		args18,
		result3,
		{
			path: '/v1/product-rateplan-definitions',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanDefinitions.getRetrieveProductRatePlanDefinitions': operation(
		'productRatePlanDefinitions.getRetrieveProductRatePlanDefinitions',
		'read',
		'List product rate plan definitions',
		args19,
		responseGetRetrieveProductRatePlanDefinitionsResult38,
		{
			path: '/v1/product-rateplan-definitions',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				charge: ['query', 'charge'],
				rateplan: ['query', 'rateplan'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanDefinitions.getRetrieveProductRatePlanDefinition': operation(
		'productRatePlanDefinitions.getRetrieveProductRatePlanDefinition',
		'read',
		'Retrieve a product rate plan definition',
		args20,
		responseGetRetrieveProductRatePlanDefinitionResult39,
		{
			path: '/v1/product-rateplan-definitions/{product-rateplan-definition-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'product-rateplan-definition-key': [
					'path',
					'product-rateplan-definition-key',
				],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanDefinitions.deleteProductRatePlanDefnition': operation(
		'productRatePlanDefinitions.deleteProductRatePlanDefnition',
		'destructive',
		'Delete a product rate plan definition',
		args20,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/product-rateplan-definitions/{product-rateplan-definition-key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'product-rateplan-definition-key': [
					'path',
					'product-rateplan-definition-key',
				],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanCharges.getRetrieveProductRatePlanCharge': operation(
		'productRatePlanCharges.getRetrieveProductRatePlanCharge',
		'read',
		'Retrieve a product rate plan charge',
		args22,
		responseGetRetrieveProductRatePlanChargeResult57,
		{
			path: '/v1/product-rate-plan-charges/{product-rate-plan-charge-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'product-rate-plan-charge-key': [
					'path',
					'product-rate-plan-charge-key',
				],
				'show-charge-definitions': ['query', 'show-charge-definitions'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanCharges.objectPostproductRatePlanCharge': operation(
		'productRatePlanCharges.objectPostproductRatePlanCharge',
		'write',
		'CRUD: Create a product rate plan charge',
		args23,
		result0,
		{
			path: '/v1/object/product-rate-plan-charge',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanCharges.objectGetproductRatePlanCharge': operation(
		'productRatePlanCharges.objectGetproductRatePlanCharge',
		'read',
		'CRUD: Retrieve a product rate plan charge',
		args1,
		responseObjectGetproductRatePlanChargeResult73,
		{
			path: '/v1/object/product-rate-plan-charge/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				fields: ['query', 'fields'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanCharges.objectPutproductRatePlanCharge': operation(
		'productRatePlanCharges.objectPutproductRatePlanCharge',
		'destructive',
		'CRUD: Update a product rate plan charge',
		args25,
		result0,
		{
			path: '/v1/object/product-rate-plan-charge/{id}',
			method: 'PUT',
			fields: {
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanCharges.objectDeleteproductRatePlanCharge': operation(
		'productRatePlanCharges.objectDeleteproductRatePlanCharge',
		'destructive',
		'CRUD: Delete a product rate plan charge',
		args3,
		result3,
		{
			path: '/v1/object/product-rate-plan-charge/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productChargeDefinitions.postCreateProductChargeDefinition': operation(
		'productChargeDefinitions.postCreateProductChargeDefinition',
		'destructive',
		'Create a product charge definition',
		args27,
		responsePostCreateProductChargeDefinitionResult80,
		{
			path: '/v1/product-charge-definitions',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productChargeDefinitions.getRetrieveProductChargeDefinitions': operation(
		'productChargeDefinitions.getRetrieveProductChargeDefinitions',
		'read',
		'List product charge definitions',
		args28,
		responseGetRetrieveProductChargeDefinitionsResult85,
		{
			path: '/v1/product-charge-definitions',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				charge: ['query', 'charge'],
				rateplan: ['query', 'rateplan'],
				'hide-inherited-values': ['query', 'hide-inherited-values'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productChargeDefinitions.postCreateProductChargeDefinitionBulk': operation(
		'productChargeDefinitions.postCreateProductChargeDefinitionBulk',
		'destructive',
		'Create product charge definitions',
		args29,
		responsePostCreateProductChargeDefinitionBulkResult89,
		{
			path: '/v1/product-charge-definitions/bulk',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productChargeDefinitions.putUpdateProductChargeDefinitionBulk': operation(
		'productChargeDefinitions.putUpdateProductChargeDefinitionBulk',
		'destructive',
		'Update product charge definitions',
		args30,
		responseGetRetrieveProductChargeDefinitionsResult85,
		{
			path: '/v1/product-charge-definitions/bulk',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productChargeDefinitions.getRetrieveProductChargeDefinition': operation(
		'productChargeDefinitions.getRetrieveProductChargeDefinition',
		'read',
		'Retrieve a product charge definition',
		args31,
		responseGetRetrieveProductChargeDefinitionResult93,
		{
			path: '/v1/product-charge-definitions/{product-charge-definition-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'product-charge-definition-key': [
					'path',
					'product-charge-definition-key',
				],
				'hide-inherited-values': ['query', 'hide-inherited-values'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productChargeDefinitions.putUpdateProductChargeDefinition': operation(
		'productChargeDefinitions.putUpdateProductChargeDefinition',
		'destructive',
		'Update a product charge definition',
		args32,
		responseGetRetrieveProductChargeDefinitionResult93,
		{
			path: '/v1/product-charge-definitions/{product-charge-definition-key}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'product-charge-definition-key': [
					'path',
					'product-charge-definition-key',
				],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productChargeDefinitions.deleteProductChargeDefnition': operation(
		'productChargeDefinitions.deleteProductChargeDefnition',
		'destructive',
		'Delete a product charge definition',
		args33,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/product-charge-definitions/{product-charge-definition-key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'product-charge-definition-key': [
					'path',
					'product-charge-definition-key',
				],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanChargeTiers.objectGetproductRatePlanChargeTier': operation(
		'productRatePlanChargeTiers.objectGetproductRatePlanChargeTier',
		'read',
		'CRUD: Retrieve a product rate plan charge tier',
		args34,
		responseObjectGetproductRatePlanChargeTierResult95,
		{
			path: '/v1/object/product-rate-plan-charge-tier/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				fields: ['query', 'fields'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'productRatePlanChargeTiers.objectPutproductRatePlanChargeTier': operation(
		'productRatePlanChargeTiers.objectPutproductRatePlanChargeTier',
		'destructive',
		'CRUD: Update a product rate plan charge tier',
		args35,
		result0,
		{
			path: '/v1/object/product-rate-plan-charge-tier/{id}',
			method: 'PUT',
			fields: {
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'zuoraRevenueIntegration.putRevProAccountingCodes': operation(
		'zuoraRevenueIntegration.putRevProAccountingCodes',
		'destructive',
		'Update a Zuora Revenue accounting code',
		args36,
		result36,
		{
			path: '/v1/revpro-accounting-codes',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.batchQueryAttributeMetadataForProductRatePlans': operation(
		'commerce.batchQueryAttributeMetadataForProductRatePlans',
		'destructive',
		'Batch query attribute metadata for product rate plans',
		args37,
		responseBatchQueryAttributeMetadataForProductRatePlansResult102,
		{
			path: '/commerce/attributes/batchQuery',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'commerce.createBillableMetric': operation(
		'commerce.createBillableMetric',
		'destructive',
		'Create a billable metric',
		args38,
		responseCreateBillableMetricResult115,
		{
			path: '/commerce/billable-metrics',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.getBillableMetrics': operation(
		'commerce.getBillableMetrics',
		'read',
		'List billable metrics',
		args39,
		responseGetBillableMetricsResult116,
		{
			path: '/commerce/billable-metrics',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'pagination.page_size': ['query', 'pagination.page_size'],
			},
		},
	),
	'commerce.getBillableMetric': operation(
		'commerce.getBillableMetric',
		'read',
		'Retrieve a billable metric',
		args40,
		responseCreateBillableMetricResult115,
		{
			path: '/commerce/billable-metrics/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'commerce.updateBillableMetric': operation(
		'commerce.updateBillableMetric',
		'destructive',
		'Update a billable metric',
		args41,
		responseCreateBillableMetricResult115,
		{
			path: '/commerce/billable-metrics/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'commerce.deleteBillableMetric': operation(
		'commerce.deleteBillableMetric',
		'destructive',
		'Delete a billable metric',
		args40,
		result42,
		{
			path: '/commerce/billable-metrics/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'commerce.createFeature': operation(
		'commerce.createFeature',
		'destructive',
		'Create a feature',
		args43,
		responseCreateFeatureResult120,
		{
			path: '/commerce/features',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.getFeatures': operation(
		'commerce.getFeatures',
		'read',
		'List features',
		args44,
		responseGetFeaturesResult121,
		{
			path: '/commerce/features',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.updateFeature': operation(
		'commerce.updateFeature',
		'destructive',
		'Update a feature',
		args45,
		responseCreateFeatureResult120,
		{
			path: '/commerce/features',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.searchFeatures': operation(
		'commerce.searchFeatures',
		'destructive',
		'Search features',
		args46,
		responseGetFeaturesResult121,
		{
			path: '/commerce/features/search',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.getFeature': operation(
		'commerce.getFeature',
		'read',
		'Retrieve a feature',
		args40,
		responseCreateFeatureResult120,
		{
			path: '/commerce/features/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'commerce.deleteFeature': operation(
		'commerce.deleteFeature',
		'destructive',
		'Delete a feature',
		args40,
		result42,
		{
			path: '/commerce/features/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'commerce.createProductRatePlanChargeWithDynamicPricing': operation(
		'commerce.createProductRatePlanChargeWithDynamicPricing',
		'destructive',
		'Create a product rate plan charge with Dynamic Pricing',
		args49,
		responseCreateProductRatePlanChargeWithDynamicPricingResult167,
		{
			path: '/commerce/charges',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'commerce.updateProductRatePlanChargeWithDynamicPricing': operation(
		'commerce.updateProductRatePlanChargeWithDynamicPricing',
		'destructive',
		'Update a product rate plan charge with Dynamic Pricing',
		args50,
		responseCreateProductRatePlanChargeWithDynamicPricingResult167,
		{
			path: '/commerce/charges',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'commerce.batchQueryProductRatePlanChargesWithDynamicPricing': operation(
		'commerce.batchQueryProductRatePlanChargesWithDynamicPricing',
		'destructive',
		'Batch query product rate plan charges with Dynamic Pricing',
		args51,
		responseBatchQueryProductRatePlanChargesWithDynamicPricingResult181,
		{
			path: '/commerce/charges/batchQuery',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'commerce.queryProductRatePlanChargeWithDynamicPricing': operation(
		'commerce.queryProductRatePlanChargeWithDynamicPricing',
		'destructive',
		'Query a product rate plan charge with Dynamic Pricing',
		args52,
		responseCreateProductRatePlanChargeWithDynamicPricingResult167,
		{
			path: '/commerce/charges/query',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'commerce.createProduct': operation(
		'commerce.createProduct',
		'destructive',
		'Create a product with plans and charges',
		args53,
		responseCreateProductResult199,
		{
			path: '/commerce/products',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'commerce.updateProduct': operation(
		'commerce.updateProduct',
		'destructive',
		'Update a product',
		args54,
		responseUpdateProductResult201,
		{
			path: '/commerce/products',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'commerce.createPlan': operation(
		'commerce.createPlan',
		'destructive',
		'Create a product rate plan',
		args55,
		responseCreatePlanResult208,
		{
			path: '/commerce/plans',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'commerce.updateProductRatePlan': operation(
		'commerce.updateProductRatePlan',
		'destructive',
		'Update a product rate plan',
		args56,
		responseUpdateProductRatePlanResult211,
		{
			path: '/commerce/plans',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'commerce.queryCommerceProductRatePlans': operation(
		'commerce.queryCommerceProductRatePlans',
		'destructive',
		'Query product rate plan details',
		args52,
		responseCreatePlanResult208,
		{
			path: '/commerce/plans/query',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'commerce.queryCommercePlansList': operation(
		'commerce.queryCommercePlansList',
		'destructive',
		'Query product rate plans',
		args58,
		responseQueryCommercePlansListResult218,
		{
			path: '/commerce/plans/list',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'commerce.createEntitlementDefinition': operation(
		'commerce.createEntitlementDefinition',
		'destructive',
		'Create an entitlement definition',
		args59,
		responseCreateEntitlementDefinitionResult221,
		{
			path: '/commerce/plans/{id}/entitlements',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'commerce.updateEntitlementDefinition': operation(
		'commerce.updateEntitlementDefinition',
		'destructive',
		'Update an entitlement definition',
		args60,
		responseCreateEntitlementDefinitionResult221,
		{
			path: '/commerce/plans/entitlements',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.getEntitlementDefinition': operation(
		'commerce.getEntitlementDefinition',
		'read',
		'Retrieve an entitlement definition',
		args40,
		responseCreateEntitlementDefinitionResult221,
		{
			path: '/commerce/plans/entitlements/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'commerce.getProductByKey': operation(
		'commerce.getProductByKey',
		'destructive',
		'Retrieve a product by key',
		args62,
		responseGetProductByKeyResult226,
		{
			path: '/commerce/products/{product_key}',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				product_key: ['path', 'product_key'],
			},
		},
	),
	'commerce.addProductFeature': operation(
		'commerce.addProductFeature',
		'destructive',
		'Add a feature to a product',
		args63,
		responseAddProductFeatureResult228,
		{
			path: '/commerce/products/{id}/features/add',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'commerce.queryLegacyProducts': operation(
		'commerce.queryLegacyProducts',
		'destructive',
		'Query legacy products from the Product Catalog',
		args64,
		responseQueryLegacyProductsResult239,
		{
			path: '/commerce/legacy/products/list',
			method: 'POST',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'commerce.updateTier': operation(
		'commerce.updateTier',
		'destructive',
		'Update a product rate plan charge tier',
		args65,
		responseUpdateTierResult240,
		{
			path: '/commerce/tiers',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'commerce.queryPurchaseOptionsbyPrpid': operation(
		'commerce.queryPurchaseOptionsbyPrpid',
		'destructive',
		'Query purchase options by PRP ID',
		args66,
		responseQueryPurchaseOptionsbyPrpidResult251,
		{
			path: '/commerce/purchase-options/list',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.getEntitlementAuditEvents': operation(
		'commerce.getEntitlementAuditEvents',
		'read',
		'List entitlement audit events',
		args67,
		responseGetEntitlementAuditEventsResult253,
		{
			path: '/commerce/entitlements/audit-events',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				accountId: ['query', 'accountId'],
				accountKey: ['query', 'accountKey'],
				customer: ['query', 'customer'],
				customerId: ['query', 'customerId'],
				featureCode: ['query', 'featureCode'],
				featureKey: ['query', 'featureKey'],
				occurredFrom: ['query', 'occurredFrom'],
				occurredTo: ['query', 'occurredTo'],
				entitlementKey: ['query', 'entitlementKey'],
				eventType: ['query', 'eventType'],
				grantId: ['query', 'grantId'],
				entitlementNumber: ['query', 'entitlementNumber'],
				subscriptionId: ['query', 'subscriptionId'],
				subscriptionKey: ['query', 'subscriptionKey'],
				sort: ['query', 'sort'],
				limit: ['query', 'limit'],
				pageToken: ['query', 'pageToken'],
			},
		},
	),
	'commerce.authorizeEntitlementConsumption': operation(
		'commerce.authorizeEntitlementConsumption',
		'destructive',
		'Authorize entitlement consumption',
		args68,
		responseAuthorizeEntitlementConsumptionResult257,
		{
			path: '/commerce/entitlements/authorize',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.validateEntitlementsByTag': operation(
		'commerce.validateEntitlementsByTag',
		'destructive',
		'Check entitlements by tag',
		args69,
		responseValidateEntitlementsByTagResult262,
		{
			path: '/commerce/entitlements/bulk-challenge',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.validateEntitlementFeatures': operation(
		'commerce.validateEntitlementFeatures',
		'destructive',
		'Check multiple entitlements',
		args70,
		responseValidateEntitlementFeaturesResult266,
		{
			path: '/commerce/entitlements/bulk-check',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.bulkGrantEntitlements': operation(
		'commerce.bulkGrantEntitlements',
		'destructive',
		'Create entitlement grants in bulk',
		args71,
		responseBulkGrantEntitlementsResult275,
		{
			path: '/commerce/entitlements/bulk-grant',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.bulkRevokeEntitlements': operation(
		'commerce.bulkRevokeEntitlements',
		'destructive',
		'Revoke entitlement grants',
		args72,
		responseBulkRevokeEntitlementsResult280,
		{
			path: '/commerce/entitlements/bulk-revoke',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.validateEntitlementAccess': operation(
		'commerce.validateEntitlementAccess',
		'destructive',
		'Check entitlement access',
		args73,
		responseAuthorizeEntitlementConsumptionResult257,
		{
			path: '/commerce/entitlements/challenge',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.createEntitlementGrants': operation(
		'commerce.createEntitlementGrants',
		'destructive',
		'Create entitlement grants',
		args74,
		responseCreateEntitlementGrantsResult283,
		{
			path: '/commerce/entitlements/grant',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commerce.getEntitlementGrants': operation(
		'commerce.getEntitlementGrants',
		'read',
		'List entitlement grants',
		args75,
		responseGetEntitlementGrantsResult284,
		{
			path: '/commerce/entitlements/grants',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				accountKey: ['query', 'accountKey'],
				subscriptionKey: ['query', 'subscriptionKey'],
				featureKey: ['query', 'featureKey'],
				state: ['query', 'state'],
				chargeSource: ['query', 'chargeSource'],
				includeAddons: ['query', 'includeAddons'],
				pageSize: ['query', 'pageSize'],
				pageToken: ['query', 'pageToken'],
			},
		},
	),
	'commerce.getEntitlementGrant': operation(
		'commerce.getEntitlementGrant',
		'read',
		'Retrieve an entitlement grant',
		args76,
		responseGetEntitlementGrantResult285,
		{
			path: '/commerce/entitlements/grants/{entitlementKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				entitlementKey: ['path', 'entitlementKey'],
			},
		},
	),
	'commerce.updateEntitlementGrant': operation(
		'commerce.updateEntitlementGrant',
		'destructive',
		'Update an entitlement grant',
		args77,
		responseUpdateEntitlementGrantResult287,
		{
			path: '/commerce/entitlements/{entitlementKey}/modify',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				entitlementKey: ['path', 'entitlementKey'],
			},
		},
	),
	'commerce.updateEntitlementGrantState': operation(
		'commerce.updateEntitlementGrantState',
		'destructive',
		'Update entitlement grant state',
		args78,
		responseUpdateEntitlementGrantStateResult289,
		{
			path: '/commerce/entitlements/{entitlementKey}/state',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				entitlementKey: ['path', 'entitlementKey'],
			},
		},
	),
	'accounts.postAccount': operation(
		'accounts.postAccount',
		'destructive',
		'Create an account',
		args79,
		responsePostAccountResult330,
		{
			path: '/v1/accounts',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accounts.deleteAccount': operation(
		'accounts.deleteAccount',
		'destructive',
		'Delete an account',
		args80,
		responseDeleteAccountResult331,
		{
			path: '/v1/accounts/{account-key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'account-key': ['path', 'account-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accounts.getAccount': operation(
		'accounts.getAccount',
		'read',
		'Retrieve an account',
		args80,
		responseGetAccountResult342,
		{
			path: '/v1/accounts/{account-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'account-key': ['path', 'account-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accounts.putAccount': operation(
		'accounts.putAccount',
		'destructive',
		'Update an account',
		args82,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounts/{account-key}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'account-key': ['path', 'account-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accounts.getAccountPaymentMethods': operation(
		'accounts.getAccountPaymentMethods',
		'read',
		'List payment methods of an account',
		args83,
		responseGetAccountPaymentMethodsResult346,
		{
			path: '/v1/accounts/{account-key}/payment-methods',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'account-key': ['path', 'account-key'],
				isDefaultOnly: ['query', 'isDefaultOnly'],
				isActiveOnly: ['query', 'isActiveOnly'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accounts.getAccountPaymentMethodCascading': operation(
		'accounts.getAccountPaymentMethodCascading',
		'read',
		'Retrieve configuration of cascading payment methods for an account',
		args80,
		responseGetAccountPaymentMethodCascadingResult348,
		{
			path: '/v1/accounts/{account-key}/payment-methods/cascading',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'account-key': ['path', 'account-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accounts.putAccountPaymentMethodCascading': operation(
		'accounts.putAccountPaymentMethodCascading',
		'destructive',
		'Configure cascading payment methods for an account',
		args85,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounts/{account-key}/payment-methods/cascading',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'account-key': ['path', 'account-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accounts.getAcountDefaultPaymentMethod': operation(
		'accounts.getAcountDefaultPaymentMethod',
		'read',
		'Retrieve the default payment method of an account',
		args80,
		responseGetAcountDefaultPaymentMethodResult354,
		{
			path: '/v1/accounts/{account-key}/payment-methods/default',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'account-key': ['path', 'account-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accounts.getAccountSummary': operation(
		'accounts.getAccountSummary',
		'read',
		'Retrieve an account summary',
		args87,
		responseGetAccountSummaryResult367,
		{
			path: '/v1/accounts/{account-key}/summary',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'account-key': ['path', 'account-key'],
				excludeUsage: ['query', 'excludeUsage'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'contacts.postCreateContact': operation(
		'contacts.postCreateContact',
		'destructive',
		'Create a contact',
		args88,
		responsePostCreateContactResult369,
		{
			path: '/v1/contacts',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'contacts.deleteContact': operation(
		'contacts.deleteContact',
		'destructive',
		'Delete a contact',
		args89,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/contacts/{contactId}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				contactId: ['path', 'contactId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'contacts.getContact': operation(
		'contacts.getContact',
		'read',
		'Retrieve a contact',
		args89,
		responsePostCreateContactResult369,
		{
			path: '/v1/contacts/{contactId}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				contactId: ['path', 'contactId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'contacts.putContact': operation(
		'contacts.putContact',
		'destructive',
		'Update a contact',
		args91,
		responsePostCreateContactResult369,
		{
			path: '/v1/contacts/{contactId}',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				contactId: ['path', 'contactId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'contacts.transferContent': operation(
		'contacts.transferContent',
		'destructive',
		'Transfer a contact',
		args92,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/contacts/{contactId}/transfer',
			method: 'PUT',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				contactId: ['path', 'contactId'],
			},
		},
	),
	'contacts.putScrubContact': operation(
		'contacts.putScrubContact',
		'destructive',
		'Scrub a contact',
		args89,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/contacts/{contactId}/scrub',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				contactId: ['path', 'contactId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'contactSnapshots.getContactSnapshot': operation(
		'contactSnapshots.getContactSnapshot',
		'read',
		'Retrieve a contact snapshot',
		args94,
		responseGetContactSnapshotResult371,
		{
			path: '/v1/contact-snapshots/{contact-snapshot-id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'contact-snapshot-id': ['path', 'contact-snapshot-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'signUp.postSignUp': operation(
		'signUp.postSignUp',
		'destructive',
		'Sign up',
		args95,
		responsePostSignUpResult385,
		{
			path: '/v1/sign-up',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.postPreviewOrder': operation(
		'orders.postPreviewOrder',
		'read',
		'Preview an order',
		args96,
		responsePostPreviewOrderResult534,
		{
			path: '/v1/orders/preview',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				summarizeInvoiceItem: ['query', 'summarizeInvoiceItem'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.postPreviewOrderAsynchronously': operation(
		'orders.postPreviewOrderAsynchronously',
		'destructive',
		'Preview an order asynchronously',
		args96,
		responsePostPreviewOrderAsynchronouslyResult535,
		{
			path: '/v1/async/orders/preview',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				summarizeInvoiceItem: ['query', 'summarizeInvoiceItem'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.getAllOrders': operation(
		'orders.getAllOrders',
		'read',
		'List orders',
		args98,
		responseGetAllOrdersResult631,
		{
			path: '/v1/orders',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				dateFilterOption: ['query', 'dateFilterOption'],
				startDate: ['query', 'startDate'],
				endDate: ['query', 'endDate'],
				status: ['query', 'status'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.postOrder': operation(
		'orders.postOrder',
		'destructive',
		'Create an order',
		args99,
		responseScheduledOrderActivationResponse560,
		{
			path: '/v1/orders',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				returnIds: ['query', 'returnIds'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.postCreateOrderAsynchronously': operation(
		'orders.postCreateOrderAsynchronously',
		'destructive',
		'Create an order asynchronously',
		args100,
		result100,
		{
			path: '/v1/async/orders',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				returnIds: ['query', 'returnIds'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.deleteOrder': operation(
		'orders.deleteOrder',
		'destructive',
		'Delete an order',
		args101,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/orders/{orderNumber}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				orderNumber: ['path', 'orderNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.getOrder': operation(
		'orders.getOrder',
		'read',
		'Retrieve an order',
		args102,
		responseGetOrderResult765,
		{
			path: '/v1/orders/{orderNumber}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				orderNumber: ['path', 'orderNumber'],
				getAccountDetails: ['query', 'getAccountDetails'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.putOrder': operation(
		'orders.putOrder',
		'destructive',
		'Update an order',
		args103,
		responsePutOrderResult771,
		{
			path: '/v1/orders/{orderNumber}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				orderNumber: ['path', 'orderNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.deleteOrderAsynchronously': operation(
		'orders.deleteOrderAsynchronously',
		'destructive',
		'Delete an order asynchronously',
		args104,
		result100,
		{
			path: '/v1/async/orders/{orderNumber}',
			method: 'DELETE',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				orderNumber: ['path', 'orderNumber'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.getJobStatusAndResponse': operation(
		'orders.getJobStatusAndResponse',
		'read',
		'Retrieve the status and response of a job',
		args105,
		responseGetJobStatusAndResponseResult782,
		{
			path: '/v1/async-jobs/{jobId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.getOrdersBySubscriptionOwner': operation(
		'orders.getOrdersBySubscriptionOwner',
		'read',
		'List orders of a subscription owner',
		args106,
		responseGetOrdersBySubscriptionOwnerResult783,
		{
			path: '/v1/orders/subscriptionOwner/{accountNumber}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				accountNumber: ['path', 'accountNumber'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				dateFilterOption: ['query', 'dateFilterOption'],
				startDate: ['query', 'startDate'],
				endDate: ['query', 'endDate'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.getOrdersBySubscriptionNumber': operation(
		'orders.getOrdersBySubscriptionNumber',
		'read',
		'List orders by subscription number',
		args107,
		responseGetOrdersBySubscriptionOwnerResult783,
		{
			path: '/v1/orders/subscription/{subscriptionNumber}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				subscriptionNumber: ['path', 'subscriptionNumber'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				dateFilterOption: ['query', 'dateFilterOption'],
				startDate: ['query', 'startDate'],
				endDate: ['query', 'endDate'],
				status: ['query', 'status'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.getOrdersByInvoiceOwner': operation(
		'orders.getOrdersByInvoiceOwner',
		'read',
		'List orders of an invoice owner',
		args108,
		responseGetOrdersBySubscriptionOwnerResult783,
		{
			path: '/v1/orders/invoiceOwner/{accountNumber}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				accountNumber: ['path', 'accountNumber'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				dateFilterOption: ['query', 'dateFilterOption'],
				startDate: ['query', 'startDate'],
				endDate: ['query', 'endDate'],
				status: ['query', 'status'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.putUpdateOrderCustomFields': operation(
		'orders.putUpdateOrderCustomFields',
		'destructive',
		'Update order custom fields',
		args109,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/orders/{orderNumber}/customFields',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				orderNumber: ['path', 'orderNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.putUpdateSubscriptionCustomFields': operation(
		'orders.putUpdateSubscriptionCustomFields',
		'destructive',
		'Update subscription custom fields',
		args110,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/subscriptions/{subscriptionNumber}/customFields',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				subscriptionNumber: ['path', 'subscriptionNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.putOrderTriggerDates': operation(
		'orders.putOrderTriggerDates',
		'destructive',
		'Update order action trigger dates',
		args111,
		responsePutOrderTriggerDatesResult796,
		{
			path: '/v1/orders/{orderNumber}/triggerDates',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				orderNumber: ['path', 'orderNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.putOrderActivate': operation(
		'orders.putOrderActivate',
		'destructive',
		'Activate an order',
		args101,
		responseScheduledOrderActivationResponse560,
		{
			path: '/v1/orders/{orderNumber}/activate',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				orderNumber: ['path', 'orderNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.putOrderCancel': operation(
		'orders.putOrderCancel',
		'destructive',
		'Cancel an order',
		args113,
		responsePutOrderCancelResult797,
		{
			path: '/v1/orders/{orderNumber}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				orderNumber: ['path', 'orderNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orders.rescanCommitmentAccountAssociations': operation(
		'orders.rescanCommitmentAccountAssociations',
		'destructive',
		"Rescan a commitment's account associations",
		args114,
		responseRescanCommitmentAccountAssociationsResult798,
		{
			path: '/v1/orders/commitments/{commitmentNumber}/associations/rescan',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				commitmentNumber: ['path', 'commitmentNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'orders.getOrderDeltaMetricsByOrderNumber': operation(
		'orders.getOrderDeltaMetricsByOrderNumber',
		'read',
		'Retrieve the order delta metrics of an order',
		args115,
		responseGetOrderDeltaMetricsByOrderNumberResult801,
		{
			path: '/v1/orders/deltaMetrics/{orderNumber}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				orderNumber: ['path', 'orderNumber'],
			},
		},
	),
	'orders.getPendingOrdersBySubscriptionNumber': operation(
		'orders.getPendingOrdersBySubscriptionNumber',
		'read',
		'List pending orders by subscription number',
		args116,
		responseGetAllOrdersResult631,
		{
			path: '/v1/orders/subscription/{subscription-key}/pending',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'subscription-key': ['path', 'subscription-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orderActions.putOrderActions': operation(
		'orderActions.putOrderActions',
		'destructive',
		'Update an order action',
		args117,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/orderActions/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orderLineItems.getOrderLineItem': operation(
		'orderLineItems.getOrderLineItem',
		'read',
		'Retrieve an order line item',
		args118,
		responseGetOrderLineItemResult806,
		{
			path: '/v1/order-line-items/{itemId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				itemId: ['path', 'itemId'],
				fulfillment: ['query', 'fulfillment'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orderLineItems.putOrderLineItem': operation(
		'orderLineItems.putOrderLineItem',
		'destructive',
		'Update an order line item',
		args119,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/order-line-items/{itemId}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				itemId: ['path', 'itemId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'orderLineItems.postOrderLineItems': operation(
		'orderLineItems.postOrderLineItems',
		'destructive',
		'Update order line items',
		args120,
		responseGetOrderLineItemResult806,
		{
			path: '/v1/order-line-items/bulk',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'fulfillments.createFulfillment': operation(
		'fulfillments.createFulfillment',
		'destructive',
		'Create fulfillments',
		args121,
		responseCreateFulfillmentResult817,
		{
			path: '/v1/fulfillments',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'fulfillments.deleteFulfillment': operation(
		'fulfillments.deleteFulfillment',
		'destructive',
		'Delete a fulfillment',
		args122,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/fulfillments/{key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'fulfillments.getFulfillment': operation(
		'fulfillments.getFulfillment',
		'read',
		'Retrieve a fulfillment',
		args123,
		responseGetFulfillmentResult818,
		{
			path: '/v1/fulfillments/{key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'fulfillment-items': ['query', 'fulfillment-items'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'fulfillments.putFulfillment': operation(
		'fulfillments.putFulfillment',
		'destructive',
		'Update a fulfillment',
		args124,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/fulfillments/{key}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'fulfillments.createFulfillmentItem': operation(
		'fulfillments.createFulfillmentItem',
		'destructive',
		'Create fulfillment items',
		args125,
		responseCreateFulfillmentItemResult822,
		{
			path: '/v1/fulfillment-items',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'fulfillments.deleteFulfillmentItem': operation(
		'fulfillments.deleteFulfillmentItem',
		'destructive',
		'Delete a fulfillment item',
		args12,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/fulfillment-items/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'fulfillments.getFulfillmentItem': operation(
		'fulfillments.getFulfillmentItem',
		'read',
		'Retrieve a fulfillment item',
		args12,
		responseGetFulfillmentItemResult824,
		{
			path: '/v1/fulfillment-items/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'fulfillments.putFulfillmentItem': operation(
		'fulfillments.putFulfillmentItem',
		'destructive',
		'Update a fulfillment item',
		args128,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/fulfillment-items/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'ramps.getRampByRampNumber': operation(
		'ramps.getRampByRampNumber',
		'read',
		'Retrieve a ramp',
		args129,
		responseGetRampByRampNumberResult825,
		{
			path: '/v1/ramps/{rampNumber}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				rampNumber: ['path', 'rampNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'ramps.getRampMetricsByRampNumber': operation(
		'ramps.getRampMetricsByRampNumber',
		'read',
		'List all ramp metrics of a ramp',
		args129,
		responseGetRampMetricsByRampNumberResult828,
		{
			path: '/v1/ramps/{rampNumber}/ramp-metrics',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				rampNumber: ['path', 'rampNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'ramps.getRampsBySubscriptionKey': operation(
		'ramps.getRampsBySubscriptionKey',
		'read',
		'Retrieve a ramp by subscription key',
		args131,
		responseGetRampsBySubscriptionKeyResult829,
		{
			path: '/v1/subscriptions/{subscriptionKey}/ramps',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				subscriptionKey: ['path', 'subscriptionKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'ramps.getRampMetricsBySubscriptionKey': operation(
		'ramps.getRampMetricsBySubscriptionKey',
		'read',
		'List ramp metrics by subscription key',
		args131,
		responseGetRampMetricsByRampNumberResult828,
		{
			path: '/v1/subscriptions/{subscriptionKey}/ramp-metrics',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				subscriptionKey: ['path', 'subscriptionKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'ramps.getRampMetricsByOrderNumber': operation(
		'ramps.getRampMetricsByOrderNumber',
		'read',
		'List ramp metrics by order number',
		args101,
		responseGetRampMetricsByOrderNumberResult830,
		{
			path: '/v1/orders/{orderNumber}/ramp-metrics',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				orderNumber: ['path', 'orderNumber'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'subscriptions.postPreviewSubscription': operation(
		'subscriptions.postPreviewSubscription',
		'read',
		'Preview a subscription',
		args134,
		responsePostPreviewSubscriptionResult840,
		{
			path: '/v1/subscriptions/preview',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'subscriptions.previewExistingSubscription': operation(
		'subscriptions.previewExistingSubscription',
		'read',
		'Preview a subscription by subscription key',
		args135,
		responsePreviewExistingSubscriptionResult849,
		{
			path: '/v1/subscriptions/{subscription-key}/preview',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'subscription-key': ['path', 'subscription-key'],
			},
		},
	),
	'subscriptions.postSubscription': operation(
		'subscriptions.postSubscription',
		'destructive',
		'Create a subscription',
		args136,
		responsePostSubscriptionResult851,
		{
			path: '/v1/subscriptions',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'subscriptions.getSubscriptionsByAccount': operation(
		'subscriptions.getSubscriptionsByAccount',
		'read',
		'List subscriptions by account key',
		args137,
		responseGetSubscriptionsByAccountResult872,
		{
			path: '/v1/subscriptions/accounts/{account-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'account-key': ['path', 'account-key'],
				'charge-detail': ['query', 'charge-detail'],
				'as-of-date': ['query', 'as-of-date'],
				'exclude-rate-plans-with-no-charges': [
					'query',
					'exclude-rate-plans-with-no-charges',
				],
				getDetailedMetrics: ['query', 'getDetailedMetrics'],
				asOfDay: ['query', 'asOfDay'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'subscriptions.getSubscriptionsByKey': operation(
		'subscriptions.getSubscriptionsByKey',
		'read',
		'Retrieve a subscription by key',
		args138,
		responseGetSubscriptionsByKeyResult880,
		{
			path: '/v1/subscriptions/{subscription-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'subscription-key': ['path', 'subscription-key'],
				'charge-detail': ['query', 'charge-detail'],
				'as-of-date': ['query', 'as-of-date'],
				'exclude-rate-plans-with-no-charges': [
					'query',
					'exclude-rate-plans-with-no-charges',
				],
				getDetailedMetrics: ['query', 'getDetailedMetrics'],
				asOfDay: ['query', 'asOfDay'],
				getInvoiceOwnerDetails: ['query', 'getInvoiceOwnerDetails'],
				getSubscriptionOwnerDetails: ['query', 'getSubscriptionOwnerDetails'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'subscriptions.putSubscription': operation(
		'subscriptions.putSubscription',
		'destructive',
		'Update a subscription',
		args139,
		responsePutSubscriptionResult890,
		{
			path: '/v1/subscriptions/{subscription-key}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'subscription-key': ['path', 'subscription-key'],
			},
		},
	),
	'subscriptions.getSubscriptionsByKeyAndVersion': operation(
		'subscriptions.getSubscriptionsByKeyAndVersion',
		'read',
		'Retrieve a subscription by key and version',
		args140,
		responseGetSubscriptionsByKeyAndVersionResult891,
		{
			path: '/v1/subscriptions/{subscription-key}/versions/{version}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'subscription-key': ['path', 'subscription-key'],
				version: ['path', 'version'],
				'charge-detail': ['query', 'charge-detail'],
				'as-of-date': ['query', 'as-of-date'],
				'exclude-rate-plans-with-no-charges': [
					'query',
					'exclude-rate-plans-with-no-charges',
				],
				getDetailedMetrics: ['query', 'getDetailedMetrics'],
				asOfDay: ['query', 'asOfDay'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'subscriptions.putRenewSubscription': operation(
		'subscriptions.putRenewSubscription',
		'destructive',
		'Renew a subscription',
		args141,
		responsePutRenewSubscriptionResult893,
		{
			path: '/v1/subscriptions/{subscription-key}/renew',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'subscription-key': ['path', 'subscription-key'],
			},
		},
	),
	'subscriptions.putCancelSubscription': operation(
		'subscriptions.putCancelSubscription',
		'destructive',
		'Cancel a subscription',
		args142,
		responsePutCancelSubscriptionResult895,
		{
			path: '/v1/subscriptions/{subscription-key}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'subscription-key': ['path', 'subscription-key'],
			},
		},
	),
	'subscriptions.putResumeSubscription': operation(
		'subscriptions.putResumeSubscription',
		'destructive',
		'Resume a subscription',
		args143,
		responsePutResumeSubscriptionResult897,
		{
			path: '/v1/subscriptions/{subscription-key}/resume',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'subscription-key': ['path', 'subscription-key'],
			},
		},
	),
	'subscriptions.putSuspendSubscription': operation(
		'subscriptions.putSuspendSubscription',
		'destructive',
		'Suspend a subscription',
		args144,
		responsePutSuspendSubscriptionResult899,
		{
			path: '/v1/subscriptions/{subscription-key}/suspend',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'subscription-key': ['path', 'subscription-key'],
			},
		},
	),
	'subscriptions.putDeleteSubscription': operation(
		'subscriptions.putDeleteSubscription',
		'destructive',
		'Delete a subscription by number',
		args116,
		result36,
		{
			path: '/v1/subscriptions/{subscription-key}/delete',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'subscription-key': ['path', 'subscription-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'subscriptions.putUpdateSubscriptionCustomFieldsOfAspecifiedVersion':
		operation(
			'subscriptions.putUpdateSubscriptionCustomFieldsOfAspecifiedVersion',
			'destructive',
			'Update subscription custom fields of a subscription version',
			args146,
			responseDeleteCatalogGroupResult14,
			{
				path: '/v1/subscriptions/{subscriptionNumber}/versions/{version}/customFields',
				method: 'PUT',
				fields: {
					'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
					'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
					'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
					subscriptionNumber: ['path', 'subscriptionNumber'],
					version: ['path', 'version'],
					'Zuora-Version': ['header', 'Zuora-Version'],
				},
			},
		),
	'subscriptions.getMetricsBySubscriptionNumbers': operation(
		'subscriptions.getMetricsBySubscriptionNumbers',
		'read',
		'List subscription metrics by subscription numbers',
		args147,
		responseGetMetricsBySubscriptionNumbersResult903,
		{
			path: '/v1/subscriptions/subscription-metrics',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				asOfDay: ['query', 'asOfDay'],
				'subscriptionNumbers[]': ['query', 'subscriptionNumbers[]'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'ratePlans.getRatePlan': operation(
		'ratePlans.getRatePlan',
		'read',
		'Retrieve a rate plan',
		args148,
		responseGetRatePlanResult941,
		{
			path: '/v1/rateplans/{ratePlanId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				ratePlanId: ['path', 'ratePlanId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'omnichannelSubscriptions.postOmnichannelSubscription': operation(
		'omnichannelSubscriptions.postOmnichannelSubscription',
		'destructive',
		'Create an omnichannel subscription',
		args149,
		responsePostOmnichannelSubscriptionResult944,
		{
			path: '/v1/omni-channel-subscriptions',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'omnichannelSubscriptions.getOmnichannelSubscription': operation(
		'omnichannelSubscriptions.getOmnichannelSubscription',
		'read',
		'Retrieve an omnichannel subscription',
		args150,
		responseGetOmnichannelSubscriptionResult945,
		{
			path: '/v1/omni-channel-subscriptions/{subscriptionKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				getAccountDetails: ['query', 'getAccountDetails'],
				subscriptionKey: ['path', 'subscriptionKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'omnichannelSubscriptions.deleteOmnichannelSubscription': operation(
		'omnichannelSubscriptions.deleteOmnichannelSubscription',
		'destructive',
		'Delete an omnichannel subscription',
		args131,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/omni-channel-subscriptions/{subscriptionKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				subscriptionKey: ['path', 'subscriptionKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'prepaidWithDrawdown.postReverseRollover': operation(
		'prepaidWithDrawdown.postReverseRollover',
		'destructive',
		'Reverse fund rollover',
		args152,
		responsePostReverseRolloverResult948,
		{
			path: '/v1/ppdd/reverse-rollover',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'prepaidWithDrawdown.postRollover': operation(
		'prepaidWithDrawdown.postRollover',
		'destructive',
		'Trigger fund rollover',
		args153,
		responsePostRolloverResult950,
		{
			path: '/v1/ppdd/rollover',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'prepaidWithDrawdown.expirePrepaidFunds': operation(
		'prepaidWithDrawdown.expirePrepaidFunds',
		'destructive',
		'Deplete funds',
		args154,
		responseExpirePrepaidFundsResult954,
		{
			path: '/v1/prepaid-balance-funds/deplete',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'usage.getUsageRateDetailByInvoiceItem': operation(
		'usage.getUsageRateDetailByInvoiceItem',
		'read',
		'Retrieve usage rate detail for an invoice item',
		args155,
		responseGetUsageRateDetailByInvoiceItemResult956,
		{
			path: '/v1/invoices/invoice-item/{invoice-item-id}/usage-rate-detail',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'invoice-item-id': ['path', 'invoice-item-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'usage.objectPostusage': operation(
		'usage.objectPostusage',
		'destructive',
		'CRUD: Create a usage record',
		args156,
		result0,
		{
			path: '/v1/object/usage',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'usage.objectDeleteusage': operation(
		'usage.objectDeleteusage',
		'destructive',
		'CRUD: Delete a usage record',
		args3,
		result3,
		{
			path: '/v1/object/usage/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'usage.objectGetusage': operation(
		'usage.objectGetusage',
		'read',
		'CRUD: Retrieve a usage record',
		args34,
		responseObjectGetusageResult958,
		{
			path: '/v1/object/usage/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				fields: ['query', 'fields'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'usage.objectPutusage': operation(
		'usage.objectPutusage',
		'destructive',
		'CRUD: Update a usage record',
		args159,
		result0,
		{
			path: '/v1/object/usage/{id}',
			method: 'PUT',
			fields: {
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'meters.runSpecificVersionOfMeter': operation(
		'meters.runSpecificVersionOfMeter',
		'destructive',
		'Run a specific version of a meter',
		args160,
		responseRunSpecificVersionOfMeterResult969,
		{
			path: '/meters/run/{meterId}/{version}',
			method: 'POST',
			fields: {
				meterId: ['path', 'meterId'],
				version: ['path', 'version'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'meters.stopMeterVersion': operation(
		'meters.stopMeterVersion',
		'destructive',
		'Stop a specific version of a meter',
		args161,
		responseStopMeterVersionResult971,
		{
			path: '/meters/stop/{meterId}/{version}',
			method: 'POST',
			fields: {
				meterId: ['path', 'meterId'],
				version: ['path', 'version'],
				forceStop: ['query', 'forceStop'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'meters.testSpecificVersionOfMeter': operation(
		'meters.testSpecificVersionOfMeter',
		'destructive',
		'Test a specific version of a meter',
		args162,
		responseTestSpecificVersionOfMeterResult976,
		{
			path: '/meters/debug/{meterId}/{version}',
			method: 'POST',
			fields: {
				meterId: ['path', 'meterId'],
				version: ['path', 'version'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'meters.retrieveMeterSummaryData': operation(
		'meters.retrieveMeterSummaryData',
		'destructive',
		'Retrieve summary data for a meter',
		args163,
		responseRetrieveMeterSummaryDataResult981,
		{
			path: '/meters/{meterId}/summary',
			method: 'POST',
			fields: {
				meterId: ['path', 'meterId'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'meters.getRunStatusOfSpecificMeterVersion': operation(
		'meters.getRunStatusOfSpecificMeterVersion',
		'read',
		'Retrieve the run status of a specific meter version',
		args164,
		responseGetRunStatusOfSpecificMeterVersionResult983,
		{
			path: '/meters/{meterId}/{version}/runStatus',
			method: 'GET',
			fields: {
				meterId: ['path', 'meterId'],
				version: ['path', 'version'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'auditTrail.getAuditTrailEntriesForMeter': operation(
		'auditTrail.getAuditTrailEntriesForMeter',
		'read',
		'Retrieve the audit trail entries for a meter',
		args165,
		responseGetAuditTrailEntriesForMeterResult986,
		{
			path: '/meters/{meterId}/auditTrail/entries',
			method: 'GET',
			fields: {
				meterId: ['path', 'meterId'],
				exportType: ['query', 'exportType'],
				runType: ['query', 'runType'],
				sessionId: ['query', 'sessionId'],
				queryFromTime: ['query', 'queryFromTime'],
				queryToTime: ['query', 'queryToTime'],
				operatorId: ['query', 'operatorId'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'auditTrail.getAuditTrailExportJobs': operation(
		'auditTrail.getAuditTrailExportJobs',
		'read',
		'Retrieve the list of export jobs for a meter',
		args166,
		responseGetAuditTrailExportJobsResult988,
		{
			path: '/meters/{meterId}/auditTrail/export',
			method: 'GET',
			fields: {
				meterId: ['path', 'meterId'],
				exportType: ['query', 'exportType'],
				sessionIds: ['query', 'sessionIds'],
				requestId: ['query', 'requestId'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'auditTrail.createAuditTrailExportJob': operation(
		'auditTrail.createAuditTrailExportJob',
		'destructive',
		'Create a job to export audit trail data for a meter',
		args167,
		responseCreateAuditTrailExportJobResult989,
		{
			path: '/meters/{meterId}/auditTrail/export',
			method: 'POST',
			fields: {
				meterId: ['path', 'meterId'],
				exportType: ['query', 'exportType'],
				runType: ['query', 'runType'],
				sessionIds: ['query', 'sessionIds'],
				runStatuses: ['query', 'runStatuses'],
				operatorIds: ['query', 'operatorIds'],
				queryFromTime: ['query', 'queryFromTime'],
				queryToTime: ['query', 'queryToTime'],
				format: ['query', 'format'],
				compression: ['query', 'compression'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'auditTrail.getPresignedUrlforMeterExport': operation(
		'auditTrail.getPresignedUrlforMeterExport',
		'read',
		'Retrieve the presigned URL for an export job',
		args168,
		responseGetPresignedUrlforMeterExportResult990,
		{
			path: '/meters/auditTrail/presignedUrl',
			method: 'GET',
			fields: {
				fileKey: ['query', 'fileKey'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'dataIngestion.ingestUsageEvents': operation(
		'dataIngestion.ingestUsageEvents',
		'destructive',
		'Ingest usage events for a meter',
		args169,
		result169,
		{
			path: '/usage/bulk/{meterGlobalId}',
			method: 'POST',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				meterGlobalId: ['path', 'meterGlobalId'],
			},
		},
	),
	'eventStore.getLatestQueryJobOfSpecificEventStore': operation(
		'eventStore.getLatestQueryJobOfSpecificEventStore',
		'read',
		'Retrieve the latest query job of a specific event store',
		args170,
		responseGetLatestQueryJobOfSpecificEventStoreResult994,
		{
			path: '/meters/events/stores/{eventStoreId}/jobs/latest',
			method: 'GET',
			fields: {
				eventStoreId: ['path', 'eventStoreId'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'eventStore.truncateEventStore': operation(
		'eventStore.truncateEventStore',
		'destructive',
		'Truncate all data from an event store',
		args170,
		responseTruncateEventStoreResult996,
		{
			path: '/meters/events/stores/{eventStoreId}/truncate',
			method: 'POST',
			fields: {
				eventStoreId: ['path', 'eventStoreId'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'eventStore.submitEventStoreQuery': operation(
		'eventStore.submitEventStoreQuery',
		'destructive',
		'Submit an event store query',
		args172,
		responseSubmitEventStoreQueryResult997,
		{
			path: '/meters/event-store-queries',
			method: 'POST',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'eventStore.getQueryResultsForEventStore': operation(
		'eventStore.getQueryResultsForEventStore',
		'read',
		'Retrieve the results for an event store query',
		args173,
		responseGetQueryResultsForEventStoreResult1002,
		{
			path: '/meters/event-store-queries/{queryId}',
			method: 'GET',
			fields: {
				queryId: ['path', 'queryId'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'auditTrail.listPrefetchAuditRecords': operation(
		'auditTrail.listPrefetchAuditRecords',
		'read',
		'List prefetch audit records',
		args174,
		responseListPrefetchAuditRecordsResult1004,
		{
			path: '/meters/{meterId}/prefetchAudit',
			method: 'GET',
			fields: {
				meterId: ['path', 'meterId'],
				operatorId: ['query', 'operatorId'],
				startDate: ['query', 'startDate'],
				endDate: ['query', 'endDate'],
				triggerType: ['query', 'triggerType'],
				status: ['query', 'status'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'commitments.getCommitments': operation(
		'commitments.getCommitments',
		'read',
		'List commitments for an account',
		args175,
		responseGetCommitmentsResult1013,
		{
			path: '/commitments',
			method: 'GET',
			fields: {
				accountNumber: ['query', 'accountNumber'],
				type: ['query', 'type'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				includeChildCommitments: ['query', 'includeChildCommitments'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commitments.getCommitmentByKey': operation(
		'commitments.getCommitmentByKey',
		'read',
		'Retrieve a commitment',
		args176,
		responseGetCommitmentByKeyResult1015,
		{
			path: '/commitments/{commitmentKey}',
			method: 'GET',
			fields: {
				commitmentKey: ['path', 'commitmentKey'],
				includeChildCommitments: ['query', 'includeChildCommitments'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commitments.getCommitmentPeriods': operation(
		'commitments.getCommitmentPeriods',
		'read',
		'List periods for a commitment',
		args177,
		responseGetCommitmentPeriodsResult1018,
		{
			path: '/commitments/periods',
			method: 'GET',
			fields: {
				commitmentKey: ['query', 'commitmentKey'],
				startDate: ['query', 'startDate'],
				endDate: ['query', 'endDate'],
				accountNumber: ['query', 'accountNumber'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commitments.getCommitmentBalancePreview': operation(
		'commitments.getCommitmentBalancePreview',
		'read',
		'Preview the balance for a commitment',
		args178,
		responseGetCommitmentBalancePreviewResult1021,
		{
			path: '/commitments/{commitmentId}/balancepreview',
			method: 'GET',
			fields: {
				commitmentId: ['path', 'commitmentId'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				asOfDate: ['query', 'asOfDate'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commitments.listCommitmentSchedules': operation(
		'commitments.listCommitmentSchedules',
		'read',
		'List schedules for a commitment',
		args179,
		responseListCommitmentSchedulesResult1023,
		{
			path: '/commitments/{commitmentKey}/schedules',
			method: 'GET',
			fields: {
				commitmentKey: ['path', 'commitmentKey'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commitments.expirePrepayment': operation(
		'commitments.expirePrepayment',
		'destructive',
		'Expire a commitment-linked prepayment',
		args180,
		responseExpirePrepaymentResult1024,
		{
			path: '/prepayments/{prepaymentId}/expire',
			method: 'PUT',
			fields: {
				prepaymentId: ['path', 'prepaymentId'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'commitments.listCommitmentHistoricalChanges': operation(
		'commitments.listCommitmentHistoricalChanges',
		'read',
		'List the change history for a commitment',
		args179,
		responseListCommitmentHistoricalChangesResult1032,
		{
			path: '/commitments/{commitmentKey}/commitmentChanges',
			method: 'GET',
			fields: {
				commitmentKey: ['path', 'commitmentKey'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'deliveryAdjustments.getSubscriptionAdjustments': operation(
		'deliveryAdjustments.getSubscriptionAdjustments',
		'read',
		'List all delivery adjustments of a subscription',
		args182,
		responseGetSubscriptionAdjustmentsResult1034,
		{
			path: '/v1/adjustments',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'subscription-number': ['query', 'subscription-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'deliveryAdjustments.createAdjustment': operation(
		'deliveryAdjustments.createAdjustment',
		'destructive',
		'Create a delivery adjustment',
		args183,
		responseCreateAdjustmentResult1039,
		{
			path: '/v1/adjustments',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'deliveryAdjustments.previewAdjustment': operation(
		'deliveryAdjustments.previewAdjustment',
		'read',
		'Preview a delivery adjustment',
		args184,
		responseCreateAdjustmentResult1039,
		{
			path: '/v1/adjustments/preview',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'deliveryAdjustments.getAdjustment': operation(
		'deliveryAdjustments.getAdjustment',
		'read',
		'Retrieve a delivery adjustment',
		args185,
		responseAdjustmentsItem1033,
		{
			path: '/v1/adjustments/{adjustment-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'adjustment-key': ['path', 'adjustment-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'deliveryAdjustments.putCancelAdjustment': operation(
		'deliveryAdjustments.putCancelAdjustment',
		'destructive',
		'Cancel a delivery adjustment',
		args186,
		responsePutCancelAdjustmentResult1042,
		{
			path: '/v1/adjustments/{adjustmentId}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				adjustmentId: ['path', 'adjustmentId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billingDocuments.getBillingDocuments': operation(
		'billingDocuments.getBillingDocuments',
		'read',
		'List billing documents for an account',
		args187,
		responseGetBillingDocumentsResult1044,
		{
			path: '/v1/billing-documents',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				accountId: ['query', 'accountId'],
				accountNumber: ['query', 'accountNumber'],
				documentDate: ['query', 'documentDate'],
				status: ['query', 'status'],
				sort: ['query', 'sort'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billingDocuments.postBillingDocumentFilesDeletionJob': operation(
		'billingDocuments.postBillingDocumentFilesDeletionJob',
		'destructive',
		'Create a job to hard delete billing document files',
		args188,
		responsePostBillingDocumentFilesDeletionJobResult1046,
		{
			path: '/v1/accounts/billing-documents/files/deletion-jobs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billingDocuments.getBillingDocumentFilesDeletionJob': operation(
		'billingDocuments.getBillingDocumentFilesDeletionJob',
		'read',
		'Retrieve a job of hard deleting billing document files',
		args189,
		responseGetBillingDocumentFilesDeletionJobResult1047,
		{
			path: '/v1/accounts/billing-documents/files/deletion-jobs/{jobId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billingDocuments.postGenerateBillingDocuments': operation(
		'billingDocuments.postGenerateBillingDocuments',
		'destructive',
		'Generate billing documents by account ID',
		args190,
		responsePostGenerateBillingDocumentsResult1049,
		{
			path: '/v1/accounts/{key}/billing-documents/generate',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.postStandaloneInvoice': operation(
		'invoices.postStandaloneInvoice',
		'destructive',
		'Create a standalone invoice',
		args191,
		responsePostStandaloneInvoiceResult1059,
		{
			path: '/v1/invoices',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.putBatchUpdateInvoices': operation(
		'invoices.putBatchUpdateInvoices',
		'destructive',
		'Update invoices',
		args192,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/invoices',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.postStandaloneInvoices': operation(
		'invoices.postStandaloneInvoices',
		'destructive',
		'Create standalone invoices',
		args193,
		responsePostStandaloneInvoicesResult1066,
		{
			path: '/v1/invoices/batch',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.postPostInvoices': operation(
		'invoices.postPostInvoices',
		'destructive',
		'Post invoices',
		args194,
		responsePostPostInvoicesResult1070,
		{
			path: '/v1/invoices/bulk-post',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.getInvoicePdfStatus': operation(
		'invoices.getInvoicePdfStatus',
		'read',
		'Retrieve the PDF file generation status of invoices',
		args195,
		responseGetInvoicePdfStatusResult1073,
		{
			path: '/v1/invoices/pdf-status',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				invoiceKeys: ['query', 'invoiceKeys'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.deleteDeleteInvoice': operation(
		'invoices.deleteDeleteInvoice',
		'destructive',
		'Delete an invoice',
		args196,
		responseDeleteDeleteInvoiceResult1074,
		{
			path: '/v1/invoices/{invoiceKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.getGetInvoice': operation(
		'invoices.getGetInvoice',
		'read',
		'Retrieve an invoice',
		args196,
		responseGetGetInvoiceResult1075,
		{
			path: '/v1/invoices/{invoiceKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.putUpdateInvoice': operation(
		'invoices.putUpdateInvoice',
		'destructive',
		'Update an invoice',
		args198,
		responsePutUpdateInvoiceResult1077,
		{
			path: '/v1/invoices/{invoiceKey}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.cancelInvoice': operation(
		'invoices.cancelInvoice',
		'destructive',
		'Cancel an invoice',
		args199,
		responseCancelInvoiceResult1078,
		{
			path: '/v1/invoices/{invoiceKey}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				invoiceKey: ['path', 'invoiceKey'],
			},
		},
	),
	'invoices.getInvoiceApplicationParts': operation(
		'invoices.getInvoiceApplicationParts',
		'read',
		'List all application parts of an invoice',
		args196,
		responseGetInvoiceApplicationPartsResult1080,
		{
			path: '/v1/invoices/{invoiceKey}/application-parts',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.postEmailInvoice': operation(
		'invoices.postEmailInvoice',
		'destructive',
		'Email an invoice',
		args201,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/invoices/{invoiceKey}/emails',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.getInvoiceFiles': operation(
		'invoices.getInvoiceFiles',
		'read',
		'List all files of an invoice',
		args202,
		responseGetInvoiceFilesResult1083,
		{
			path: '/v1/invoices/{invoiceKey}/files',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.getInvoiceItems': operation(
		'invoices.getInvoiceItems',
		'read',
		'List all items of an invoice',
		args202,
		responseGetInvoiceItemsResult1088,
		{
			path: '/v1/invoices/{invoiceKey}/items',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.getTaxationItemsOfInvoiceItem': operation(
		'invoices.getTaxationItemsOfInvoiceItem',
		'read',
		'List all taxation items of an invoice item',
		args204,
		responseGetTaxationItemsOfInvoiceItemResult1089,
		{
			path: '/v1/invoices/{invoiceKey}/items/{itemId}/taxation-items',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				invoiceKey: ['path', 'invoiceKey'],
				itemId: ['path', 'itemId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.putReverseInvoice': operation(
		'invoices.putReverseInvoice',
		'destructive',
		'Reverse an invoice',
		args205,
		responsePutReverseInvoiceResult1092,
		{
			path: '/v1/invoices/{invoiceKey}/reverse',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.splitInvoice': operation(
		'invoices.splitInvoice',
		'destructive',
		'Split an invoice',
		args206,
		responseSplitInvoiceResult1096,
		{
			path: '/v1/invoices/{invoiceKey}/split',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.postInvTaxationItems': operation(
		'invoices.postInvTaxationItems',
		'destructive',
		'Create taxation items for an invoice',
		args207,
		responsePostInvTaxationItemsResult1102,
		{
			path: '/v1/invoices/{invoiceKey}/taxation-items',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.writeOffInvoiceAsync': operation(
		'invoices.writeOffInvoiceAsync',
		'destructive',
		'Write off an invoice asynchronously',
		args208,
		responseWriteOffInvoiceAsyncResult1106,
		{
			path: '/v1/invoices/{invoiceKey}/write-off-async',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'invoices.retrieveInvoiceWriteOffAsyncJob': operation(
		'invoices.retrieveInvoiceWriteOffAsyncJob',
		'read',
		'Retrieve an invoice write-off async job',
		args209,
		responseWriteOffInvoiceAsyncResult1106,
		{
			path: '/v1/invoices/write-off-async-jobs/{asyncJobId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				asyncJobId: ['path', 'asyncJobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'invoices.putWriteOffInvoice': operation(
		'invoices.putWriteOffInvoice',
		'destructive',
		'Write off an invoice',
		args210,
		responsePutWriteOffInvoiceResult1108,
		{
			path: '/v1/invoices/{invoiceKey}/write-off',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoices.unpostInvoice': operation(
		'invoices.unpostInvoice',
		'destructive',
		'Unpost an invoice',
		args199,
		responseUnpostInvoiceResult1110,
		{
			path: '/v1/invoices/{invoiceKey}/unpost',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				invoiceKey: ['path', 'invoiceKey'],
			},
		},
	),
	'creditMemos.getCreditMemos': operation(
		'creditMemos.getCreditMemos',
		'read',
		'List credit memos',
		args212,
		responseGetCreditMemosResult1116,
		{
			path: '/v1/credit-memos',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				accountId: ['query', 'accountId'],
				accountNumber: ['query', 'accountNumber'],
				amount: ['query', 'amount'],
				appliedAmount: ['query', 'appliedAmount'],
				autoApplyUponPosting: ['query', 'autoApplyUponPosting'],
				createdById: ['query', 'createdById'],
				createdDate: ['query', 'createdDate'],
				creditMemoDate: ['query', 'creditMemoDate'],
				currency: ['query', 'currency'],
				excludeFromAutoApplyRules: ['query', 'excludeFromAutoApplyRules'],
				number: ['query', 'number'],
				referredInvoiceId: ['query', 'referredInvoiceId'],
				refundAmount: ['query', 'refundAmount'],
				sourceId: ['query', 'sourceId'],
				status: ['query', 'status'],
				targetDate: ['query', 'targetDate'],
				taxAmount: ['query', 'taxAmount'],
				totalTaxExemptAmount: ['query', 'totalTaxExemptAmount'],
				transferredToAccounting: ['query', 'transferredToAccounting'],
				unappliedAmount: ['query', 'unappliedAmount'],
				updatedById: ['query', 'updatedById'],
				updatedDate: ['query', 'updatedDate'],
				sort: ['query', 'sort'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.postCreditMemoFromPrpc': operation(
		'creditMemos.postCreditMemoFromPrpc',
		'destructive',
		'Create a credit memo from a charge',
		args213,
		responsePostCreditMemoFromPrpcResult1119,
		{
			path: '/v1/credit-memos',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.postCreateCreditMemos': operation(
		'creditMemos.postCreateCreditMemos',
		'destructive',
		'Create credit memos',
		args214,
		responsePostCreateCreditMemosResult1127,
		{
			path: '/v1/credit-memos/bulk',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.putUpdateCreditMemos': operation(
		'creditMemos.putUpdateCreditMemos',
		'destructive',
		'Update credit memos',
		args215,
		responsePostCreateCreditMemosResult1127,
		{
			path: '/v1/credit-memos/bulk',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.getCreditMemoPdfStatus': operation(
		'creditMemos.getCreditMemoPdfStatus',
		'read',
		'Retrieve the PDF file generation status of credit memos',
		args216,
		responseGetCreditMemoPdfStatusResult1134,
		{
			path: '/v1/credit-memos/pdf-status',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				creditMemoKeys: ['query', 'creditMemoKeys'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.getTaxationItemsOfCreditMemoItem': operation(
		'creditMemos.getTaxationItemsOfCreditMemoItem',
		'read',
		'List all taxation items of a credit memo item',
		args217,
		responseGetTaxationItemsOfCreditMemoItemResult1137,
		{
			path: '/v1/credit-memos/{creditMemoId}/items/{cmitemid}/taxation-items',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				cmitemid: ['path', 'cmitemid'],
				creditMemoId: ['path', 'creditMemoId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.putWriteOffCreditMemo': operation(
		'creditMemos.putWriteOffCreditMemo',
		'destructive',
		'Write off a credit memo',
		args218,
		responsePutWriteOffCreditMemoResult1139,
		{
			path: '/v1/credit-memos/{creditMemoId}/write-off',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoId: ['path', 'creditMemoId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.deleteCreditMemo': operation(
		'creditMemos.deleteCreditMemo',
		'destructive',
		'Delete a credit memo',
		args219,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/credit-memos/{creditMemoKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.getCreditMemo': operation(
		'creditMemos.getCreditMemo',
		'read',
		'Retrieve a credit memo',
		args219,
		responsePostCreditMemoFromPrpcResult1119,
		{
			path: '/v1/credit-memos/{creditMemoKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.putUpdateCreditMemo': operation(
		'creditMemos.putUpdateCreditMemo',
		'destructive',
		'Update a credit memo',
		args221,
		responsePostCreditMemoFromPrpcResult1119,
		{
			path: '/v1/credit-memos/{creditMemoKey}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.putApplyCreditMemo': operation(
		'creditMemos.putApplyCreditMemo',
		'destructive',
		'Apply a credit memo',
		args222,
		responsePostCreditMemoFromPrpcResult1119,
		{
			path: '/v1/credit-memos/{creditMemoKey}/apply',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.putCancelCreditMemo': operation(
		'creditMemos.putCancelCreditMemo',
		'destructive',
		'Cancel a credit memo',
		args219,
		responsePostCreditMemoFromPrpcResult1119,
		{
			path: '/v1/credit-memos/{creditMemoKey}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.postEmailCreditMemo': operation(
		'creditMemos.postEmailCreditMemo',
		'destructive',
		'Email a credit memo',
		args224,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/credit-memos/{creditMemoKey}/emails',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.getCreditMemoFiles': operation(
		'creditMemos.getCreditMemoFiles',
		'read',
		'List all files of a credit memo',
		args225,
		responseGetCreditMemoFilesResult1146,
		{
			path: '/v1/credit-memos/{creditMemoKey}/files',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.getCreditMemoItems': operation(
		'creditMemos.getCreditMemoItems',
		'read',
		'List credit memo items',
		args226,
		responseGetCreditMemoItemsResult1151,
		{
			path: '/v1/credit-memos/{creditMemoKey}/items',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				amount: ['query', 'amount'],
				appliedAmount: ['query', 'appliedAmount'],
				createdById: ['query', 'createdById'],
				createdDate: ['query', 'createdDate'],
				id: ['query', 'id'],
				refundAmount: ['query', 'refundAmount'],
				serviceEndDate: ['query', 'serviceEndDate'],
				serviceStartDate: ['query', 'serviceStartDate'],
				sku: ['query', 'sku'],
				skuName: ['query', 'skuName'],
				sourceItemId: ['query', 'sourceItemId'],
				subscriptionId: ['query', 'subscriptionId'],
				updatedById: ['query', 'updatedById'],
				updatedDate: ['query', 'updatedDate'],
				sort: ['query', 'sort'],
			},
		},
	),
	'creditMemos.getCreditMemoItem': operation(
		'creditMemos.getCreditMemoItem',
		'read',
		'Retrieve a credit memo item',
		args227,
		responseGetCreditMemoItemResult1153,
		{
			path: '/v1/credit-memos/{creditMemoKey}/items/{cmitemid}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				cmitemid: ['path', 'cmitemid'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.getCreditMemoParts': operation(
		'creditMemos.getCreditMemoParts',
		'read',
		'List all parts of a credit memo',
		args228,
		responseGetCreditMemoPartsResult1155,
		{
			path: '/v1/credit-memos/{creditMemoKey}/parts',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.getCreditMemoPart': operation(
		'creditMemos.getCreditMemoPart',
		'read',
		'Retrieve a credit memo part',
		args229,
		responseGetCreditMemoPartResult1156,
		{
			path: '/v1/credit-memos/{creditMemoKey}/parts/{partid}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				partid: ['path', 'partid'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.postCreditMemoPdf': operation(
		'creditMemos.postCreditMemoPdf',
		'destructive',
		'Generate a credit memo PDF file',
		args230,
		result36,
		{
			path: '/v1/credit-memos/{creditMemoKey}/pdfs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.putPostCreditMemo': operation(
		'creditMemos.putPostCreditMemo',
		'destructive',
		'Post a credit memo',
		args219,
		responsePostCreditMemoFromPrpcResult1119,
		{
			path: '/v1/credit-memos/{creditMemoKey}/post',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.postRefundCreditMemo': operation(
		'creditMemos.postRefundCreditMemo',
		'destructive',
		'Refund a credit memo',
		args232,
		responsePostRefundCreditMemoResult1163,
		{
			path: '/v1/credit-memos/{creditMemoKey}/refund',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.putReverseCreditMemo': operation(
		'creditMemos.putReverseCreditMemo',
		'destructive',
		'Reverse a credit memo',
		args233,
		responsePutReverseCreditMemoResult1164,
		{
			path: '/v1/credit-memos/{creditMemoKey}/reverse',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.postCmTaxationItems': operation(
		'creditMemos.postCmTaxationItems',
		'destructive',
		'Create taxation items for a credit memo',
		args234,
		responsePostInvTaxationItemsResult1102,
		{
			path: '/v1/credit-memos/{creditMemoKey}/taxation-items',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.putUnapplyCreditMemo': operation(
		'creditMemos.putUnapplyCreditMemo',
		'destructive',
		'Unapply a credit memo',
		args235,
		responsePostCreditMemoFromPrpcResult1119,
		{
			path: '/v1/credit-memos/{creditMemoKey}/unapply',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.putUnpostCreditMemo': operation(
		'creditMemos.putUnpostCreditMemo',
		'destructive',
		'Unpost a credit memo',
		args219,
		responsePostCreditMemoFromPrpcResult1119,
		{
			path: '/v1/credit-memos/{creditMemoKey}/unpost',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'creditMemos.postCreditMemoFromInvoice': operation(
		'creditMemos.postCreditMemoFromInvoice',
		'destructive',
		'Create a credit memo from an invoice',
		args237,
		responsePostCreditMemoFromPrpcResult1119,
		{
			path: '/v1/credit-memos/invoice/{invoiceKey}',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				invoiceKey: ['path', 'invoiceKey'],
			},
		},
	),
	'creditMemos.getUnapplyCreditMemoAsyncJob': operation(
		'creditMemos.getUnapplyCreditMemoAsyncJob',
		'read',
		'Retrieve an async unapply credit memo job by ID',
		args238,
		responseGetUnapplyCreditMemoAsyncJobResult1168,
		{
			path: '/v1/credit-memos/unapply-async-jobs/{unapplyAsyncJobId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				unapplyAsyncJobId: ['path', 'unapplyAsyncJobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'creditMemos.getApplyCreditMemoAsyncJob': operation(
		'creditMemos.getApplyCreditMemoAsyncJob',
		'read',
		'Retrieve an async unapply credit memo job by ID',
		args239,
		responseGetUnapplyCreditMemoAsyncJobResult1168,
		{
			path: '/v1/credit-memos/apply-async-jobs/{applyAsyncJobId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				applyAsyncJobId: ['path', 'applyAsyncJobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'creditMemos.applyCreditMemoAsync': operation(
		'creditMemos.applyCreditMemoAsync',
		'destructive',
		'Apply a credit memo aysnchronously',
		args240,
		responseGetUnapplyCreditMemoAsyncJobResult1168,
		{
			path: '/v1/credit-memos/{creditMemoKey}/apply-async',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'creditMemos.unapplyCreditMemoAsync': operation(
		'creditMemos.unapplyCreditMemoAsync',
		'destructive',
		'Unapply a credit memo asynchronously',
		args240,
		responseGetUnapplyCreditMemoAsyncJobResult1168,
		{
			path: '/v1/credit-memos/{creditMemoKey}/unapply-async',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'debitMemos.getDebitMemos': operation(
		'debitMemos.getDebitMemos',
		'read',
		'List debit memos',
		args242,
		responseGetDebitMemosResult1173,
		{
			path: '/v1/debit-memos',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				accountId: ['query', 'accountId'],
				accountNumber: ['query', 'accountNumber'],
				amount: ['query', 'amount'],
				balance: ['query', 'balance'],
				beAppliedAmount: ['query', 'beAppliedAmount'],
				createdById: ['query', 'createdById'],
				createdDate: ['query', 'createdDate'],
				currency: ['query', 'currency'],
				debitMemoDate: ['query', 'debitMemoDate'],
				dueDate: ['query', 'dueDate'],
				number: ['query', 'number'],
				referredInvoiceId: ['query', 'referredInvoiceId'],
				status: ['query', 'status'],
				targetDate: ['query', 'targetDate'],
				taxAmount: ['query', 'taxAmount'],
				totalTaxExemptAmount: ['query', 'totalTaxExemptAmount'],
				updatedById: ['query', 'updatedById'],
				updatedDate: ['query', 'updatedDate'],
				sort: ['query', 'sort'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.postDebitMemoFromPrpc': operation(
		'debitMemos.postDebitMemoFromPrpc',
		'destructive',
		'Create a debit memo from a charge',
		args243,
		responsePostDebitMemoFromPrpcResult1177,
		{
			path: '/v1/debit-memos',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.putUpdateDebitMemosDueDates': operation(
		'debitMemos.putUpdateDebitMemosDueDates',
		'destructive',
		'Update due dates for debit memos',
		args244,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/debit-memos',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.postCreateDebitMemos': operation(
		'debitMemos.postCreateDebitMemos',
		'destructive',
		'Create debit memos',
		args245,
		responsePostCreateDebitMemosResult1188,
		{
			path: '/v1/debit-memos/bulk',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.putUpdateDebitMemos': operation(
		'debitMemos.putUpdateDebitMemos',
		'destructive',
		'Update debit memos',
		args246,
		responsePostCreateDebitMemosResult1188,
		{
			path: '/v1/debit-memos/bulk',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.getDebitMemoPdfStatus': operation(
		'debitMemos.getDebitMemoPdfStatus',
		'read',
		'Retrieve the PDF file generation status of debit memos',
		args247,
		responseGetDebitMemoPdfStatusResult1194,
		{
			path: '/v1/debit-memos/pdf-status',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				debitMemoKeys: ['query', 'debitMemoKeys'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.getDebitMemoApplicationParts': operation(
		'debitMemos.getDebitMemoApplicationParts',
		'read',
		'List all application parts of a debit memo',
		args248,
		responseGetInvoiceApplicationPartsResult1080,
		{
			path: '/v1/debit-memos/{debitMemoId}/application-parts',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoId: ['path', 'debitMemoId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.getTaxationItemsOfDebitMemoItem': operation(
		'debitMemos.getTaxationItemsOfDebitMemoItem',
		'read',
		'List all taxation items of a debit memo item',
		args249,
		responseGetTaxationItemsOfDebitMemoItemResult1197,
		{
			path: '/v1/debit-memos/{debitMemoId}/items/{dmitemid}/taxation-items',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				dmitemid: ['path', 'dmitemid'],
				debitMemoId: ['path', 'debitMemoId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.deleteDebitMemo': operation(
		'debitMemos.deleteDebitMemo',
		'destructive',
		'Delete a debit memo',
		args250,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/debit-memos/{debitMemoKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.getDebitMemo': operation(
		'debitMemos.getDebitMemo',
		'read',
		'Retrieve a debit memo',
		args250,
		responsePostDebitMemoFromPrpcResult1177,
		{
			path: '/v1/debit-memos/{debitMemoKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.putDebitMemo': operation(
		'debitMemos.putDebitMemo',
		'destructive',
		'Update a debit memo',
		args252,
		responsePostDebitMemoFromPrpcResult1177,
		{
			path: '/v1/debit-memos/{debitMemoKey}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.putCancelDebitMemo': operation(
		'debitMemos.putCancelDebitMemo',
		'destructive',
		'Cancel a debit memo',
		args250,
		responsePostDebitMemoFromPrpcResult1177,
		{
			path: '/v1/debit-memos/{debitMemoKey}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.postDebitMemoCollect': operation(
		'debitMemos.postDebitMemoCollect',
		'destructive',
		'Collect a posted debit memo',
		args254,
		responsePostDebitMemoCollectResult1203,
		{
			path: '/v1/debit-memos/{debitMemoKey}/collect',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.postEmailDebitMemo': operation(
		'debitMemos.postEmailDebitMemo',
		'destructive',
		'Email a debit memo',
		args255,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/debit-memos/{debitMemoKey}/emails',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.getDebitMemoFiles': operation(
		'debitMemos.getDebitMemoFiles',
		'read',
		'List all files of a debit memo',
		args256,
		responseGetDebitMemoFilesResult1204,
		{
			path: '/v1/debit-memos/{debitMemoKey}/files',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.getDebitMemoItems': operation(
		'debitMemos.getDebitMemoItems',
		'read',
		'List debit memo items',
		args257,
		responseGetDebitMemoItemsResult1209,
		{
			path: '/v1/debit-memos/{debitMemoKey}/items',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				amount: ['query', 'amount'],
				beAppliedAmount: ['query', 'beAppliedAmount'],
				createdById: ['query', 'createdById'],
				createdDate: ['query', 'createdDate'],
				id: ['query', 'id'],
				serviceEndDate: ['query', 'serviceEndDate'],
				serviceStartDate: ['query', 'serviceStartDate'],
				sku: ['query', 'sku'],
				skuName: ['query', 'skuName'],
				sourceItemId: ['query', 'sourceItemId'],
				subscriptionId: ['query', 'subscriptionId'],
				updatedById: ['query', 'updatedById'],
				updatedDate: ['query', 'updatedDate'],
				sort: ['query', 'sort'],
			},
		},
	),
	'debitMemos.getDebitMemoItem': operation(
		'debitMemos.getDebitMemoItem',
		'read',
		'Retrieve a debit memo item',
		args258,
		responseGetDebitMemoItemResult1210,
		{
			path: '/v1/debit-memos/{debitMemoKey}/items/{dmitemid}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				dmitemid: ['path', 'dmitemid'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.postDebitMemoPdf': operation(
		'debitMemos.postDebitMemoPdf',
		'destructive',
		'Generate a debit memo PDF file',
		args259,
		result36,
		{
			path: '/v1/debit-memos/{debitMemoKey}/pdfs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.putPostDebitMemo': operation(
		'debitMemos.putPostDebitMemo',
		'destructive',
		'Post a debit memo',
		args250,
		responsePostDebitMemoFromPrpcResult1177,
		{
			path: '/v1/debit-memos/{debitMemoKey}/post',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.postDmTaxationItems': operation(
		'debitMemos.postDmTaxationItems',
		'destructive',
		'Create taxation items for a debit memo',
		args261,
		responsePostInvTaxationItemsResult1102,
		{
			path: '/v1/debit-memos/{debitMemoKey}/taxation-items',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.putUnpostDebitMemo': operation(
		'debitMemos.putUnpostDebitMemo',
		'destructive',
		'Unpost a debit memo',
		args250,
		responsePostDebitMemoFromPrpcResult1177,
		{
			path: '/v1/debit-memos/{debitMemoKey}/unpost',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.postDebitMemoFromInvoice': operation(
		'debitMemos.postDebitMemoFromInvoice',
		'destructive',
		'Create a debit memo from an invoice',
		args263,
		responsePostDebitMemoFromPrpcResult1177,
		{
			path: '/v1/debit-memos/invoice/{invoiceKey}',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'debitMemos.putWriteOffDebitMemo': operation(
		'debitMemos.putWriteOffDebitMemo',
		'destructive',
		'Write off a debit memo',
		args264,
		responsePutWriteOffInvoiceResult1108,
		{
			path: '/v1/debit-memos/{debitMemoKey}/write-off',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoicingServiceProviders': operation(
		'eInvoicing.getEinvoicingServiceProviders',
		'read',
		'List e-invoicing service providers',
		args44,
		responseGetEinvoicingServiceProvidersResult1216,
		{
			path: '/v1/einvoice/service-providers',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.postEinvoicingServiceProvider': operation(
		'eInvoicing.postEinvoicingServiceProvider',
		'destructive',
		'Create an e-invoicing service provider',
		args266,
		responseServiceProvidersItem1215,
		{
			path: '/v1/einvoice/service-providers',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.deleteEinvoicingServiceProvider': operation(
		'eInvoicing.deleteEinvoicingServiceProvider',
		'destructive',
		'Delete an e-invoicing service provider',
		args122,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/einvoice/service-providers/{key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoicingServiceProvider': operation(
		'eInvoicing.getEinvoicingServiceProvider',
		'read',
		'Retrieve an e-invoicing service provider',
		args122,
		responseServiceProvidersItem1215,
		{
			path: '/v1/einvoice/service-providers/{key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.putUpdateEinvoicingServiceProvider': operation(
		'eInvoicing.putUpdateEinvoicingServiceProvider',
		'destructive',
		'Update an e-invoicing service provider',
		args269,
		responseServiceProvidersItem1215,
		{
			path: '/v1/einvoice/service-providers/{key}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoicingBusinessRegions': operation(
		'eInvoicing.getEinvoicingBusinessRegions',
		'read',
		'List e-invoicing business regions',
		args44,
		responseGetEinvoicingBusinessRegionsResult1233,
		{
			path: '/v1/einvoice/business-regions',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.postCreateEinvoicingBusinessRegion': operation(
		'eInvoicing.postCreateEinvoicingBusinessRegion',
		'destructive',
		'Create an e-invoicing business region',
		args271,
		responsePostCreateEinvoicingBusinessRegionResult1257,
		{
			path: '/v1/einvoice/business-regions',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.deleteEinvoicingBusinessRegion': operation(
		'eInvoicing.deleteEinvoicingBusinessRegion',
		'destructive',
		'Delete an e-invoicing business region',
		args122,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/einvoice/business-regions/{key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoicingBusinessRegion': operation(
		'eInvoicing.getEinvoicingBusinessRegion',
		'read',
		'Retrieve an e-invoicing business region',
		args122,
		responsePostCreateEinvoicingBusinessRegionResult1257,
		{
			path: '/v1/einvoice/business-regions/{key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.putUpdateEinvoicingBusinessRegion': operation(
		'eInvoicing.putUpdateEinvoicingBusinessRegion',
		'destructive',
		'Update an e-invoicing business region',
		args274,
		responsePostCreateEinvoicingBusinessRegionResult1257,
		{
			path: '/v1/einvoice/business-regions/{key}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoiceMandates': operation(
		'eInvoicing.getEinvoiceMandates',
		'read',
		'List mandates for downloading files',
		args275,
		responseGetEinvoiceMandatesResult1261,
		{
			path: '/v1/e-invoice/mandates',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				countryCode: ['query', 'countryCode'],
				processType: ['query', 'processType'],
				provider: ['query', 'provider'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoiceMandateOnInvoice': operation(
		'eInvoicing.getEinvoiceMandateOnInvoice',
		'read',
		'Retrieve a mandate for downloading a file',
		args196,
		responseGetEinvoiceMandateOnInvoiceResult1262,
		{
			path: '/v1/invoices/{invoiceKey}/e-invoice/mandate',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoiceCreditMemoMandate': operation(
		'eInvoicing.getEinvoiceCreditMemoMandate',
		'read',
		'Retrieve a mandate for downloading a credit memo',
		args219,
		responseGetEinvoiceMandateOnInvoiceResult1262,
		{
			path: '/v1/credit-memos/{creditMemoKey}/e-invoice/mandate',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoiceDebitMemoMandate': operation(
		'eInvoicing.getEinvoiceDebitMemoMandate',
		'read',
		'Retrieve a mandate for downloading a debit memo',
		args250,
		result278,
		{
			path: '/v1/debit-memos/{debitMemoKey}/e-invoice/mandate',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.cancelEinvoiceByInvoiceKey': operation(
		'eInvoicing.cancelEinvoiceByInvoiceKey',
		'destructive',
		'Cancel the e-invoice file for an invoice',
		args279,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/invoices/{invoiceKey}/e-invoice/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eInvoicing.getEinvoiceFileTemplates': operation(
		'eInvoicing.getEinvoiceFileTemplates',
		'read',
		'List e-invoice file templates',
		args280,
		responseGetEinvoiceFileTemplatesResult1265,
		{
			path: '/v1/einvoice/templates',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				country: ['query', 'country'],
				documentType: ['query', 'documentType'],
				provider: ['query', 'provider'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.postCreateEinvoiceFileTemplate': operation(
		'eInvoicing.postCreateEinvoiceFileTemplate',
		'destructive',
		'Create an e-invoice file template',
		args281,
		responseTemplatesItem1264,
		{
			path: '/v1/einvoice/templates',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.deleteEinvoiceFileTemplate': operation(
		'eInvoicing.deleteEinvoiceFileTemplate',
		'destructive',
		'Delete an e-invoice file template',
		args122,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/einvoice/templates/{key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoiceFileTemplate': operation(
		'eInvoicing.getEinvoiceFileTemplate',
		'read',
		'Retrieve an e-invoice file template',
		args122,
		responseTemplatesItem1264,
		{
			path: '/v1/einvoice/templates/{key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.putEinvoiceFileTemplate': operation(
		'eInvoicing.putEinvoiceFileTemplate',
		'destructive',
		'Update an e-invoice file template',
		args284,
		responseTemplatesItem1264,
		{
			path: '/v1/einvoice/templates/{key}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.updateInvoiceInvokeSyncStatus': operation(
		'eInvoicing.updateInvoiceInvokeSyncStatus',
		'destructive',
		'Sync the e-Invoice status of an invoice',
		args285,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/invoices/{invoiceKey}/e-invoice/sync-status',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				shouldIncludeAcknowledged: ['query', 'shouldIncludeAcknowledged'],
				transactionId: ['query', 'transactionId'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.updateDebitMemoInvokeSyncStatus': operation(
		'eInvoicing.updateDebitMemoInvokeSyncStatus',
		'destructive',
		'Sync the e-Invoice status of a debit memo',
		args286,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/debit-memos/{debitMemoKey}/e-invoice/sync-status',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				shouldIncludeAcknowledged: ['query', 'shouldIncludeAcknowledged'],
				transactionId: ['query', 'transactionId'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.updateCreditMemoInvokeSyncStatus': operation(
		'eInvoicing.updateCreditMemoInvokeSyncStatus',
		'destructive',
		'Sync the e-Invoice status of a credit memo',
		args287,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/credit-memos/{creditMemoKey}/e-invoice/sync-status',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				shouldIncludeAcknowledged: ['query', 'shouldIncludeAcknowledged'],
				transactionId: ['query', 'transactionId'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.putGenerationEinvoiceGenerationForInvoices': operation(
		'eInvoicing.putGenerationEinvoiceGenerationForInvoices',
		'destructive',
		'Generate an e-invoice file for an invoice',
		args196,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/invoices/{invoiceKey}/einvoice/generate',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				invoiceKey: ['path', 'invoiceKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.putGenerateEinvoiceFileForCreditMemo': operation(
		'eInvoicing.putGenerateEinvoiceFileForCreditMemo',
		'destructive',
		'Generate an e-invoice file for a credit memo',
		args219,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/credit-memos/{creditMemoKey}/e-invoice/generate',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				creditMemoKey: ['path', 'creditMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.putGenerateEinvoiceFileForDebitMemo': operation(
		'eInvoicing.putGenerateEinvoiceFileForDebitMemo',
		'destructive',
		'Generate an e-invoice file for a debit memo',
		args250,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/debit-memos/{debitMemoKey}/e-invoice/generate',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				debitMemoKey: ['path', 'debitMemoKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.createEinvoiceLifecycleStatusUpdate': operation(
		'eInvoicing.createEinvoiceLifecycleStatusUpdate',
		'destructive',
		'Create an e-invoice lifecycle status update',
		args291,
		responseCreateEinvoiceLifecycleStatusUpdateResult1271,
		{
			path: '/v1/e-compliance/lifecycle/status-update',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eInvoicing.getEinvoiceLifecycleStatusUpdates': operation(
		'eInvoicing.getEinvoiceLifecycleStatusUpdates',
		'read',
		'List e-invoice business lifecycle status updates',
		args292,
		responseGetEinvoiceLifecycleStatusUpdatesResult1275,
		{
			path: '/v1/e-compliance/lifecycle/status-updates',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				documentId: ['query', 'documentId'],
				status: ['query', 'status'],
				userRequestedAction: ['query', 'userRequestedAction'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
			},
		},
	),
	'eInvoicing.getEinvoiceLifecycleStatusUpdate': operation(
		'eInvoicing.getEinvoiceLifecycleStatusUpdate',
		'read',
		'Retrieve an e-invoice business lifecycle status update by key',
		args293,
		responseGetEinvoiceLifecycleStatusUpdateResult1276,
		{
			path: '/v1/e-compliance/lifecycle/status-updates/{key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
			},
		},
	),
	'eInvoicing.reconcileEcompliance': operation(
		'eInvoicing.reconcileEcompliance',
		'destructive',
		'Reconcile an e-compliance request',
		args294,
		responseReconcileEcomplianceResult1280,
		{
			path: '/v1/e-compliance/reconcile',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eReporting.getEreportingTemplates': operation(
		'eReporting.getEreportingTemplates',
		'read',
		'List all e-reporting templates',
		args295,
		responseGetEreportingTemplatesResult1282,
		{
			path: '/v1/e-reporting/templates',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eReporting.createEreportingTemplate': operation(
		'eReporting.createEreportingTemplate',
		'destructive',
		'Create an e-reporting template',
		args296,
		responseCreateEreportingTemplateResult1284,
		{
			path: '/v1/e-reporting/templates',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'eReporting.deleteEreportingTemplate': operation(
		'eReporting.deleteEreportingTemplate',
		'destructive',
		'Delete an e-reporting template',
		args297,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/e-reporting/templates/{key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eReporting.getEreportingTemplate': operation(
		'eReporting.getEreportingTemplate',
		'read',
		'Retrieve an e-reporting template',
		args297,
		responseCreateEreportingTemplateResult1284,
		{
			path: '/v1/e-reporting/templates/{key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eReporting.updateEreportingTemplate': operation(
		'eReporting.updateEreportingTemplate',
		'destructive',
		'Update an e-reporting template',
		args299,
		responseCreateEreportingTemplateResult1284,
		{
			path: '/v1/e-reporting/templates/{key}',
			method: 'PUT',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eReporting.listEreportingBusinessRegions': operation(
		'eReporting.listEreportingBusinessRegions',
		'read',
		'List e-reporting business regions',
		args295,
		responseListEreportingBusinessRegionsResult1286,
		{
			path: '/v1/e-reporting/business-regions',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eReporting.createEreportingBusinessRegion': operation(
		'eReporting.createEreportingBusinessRegion',
		'destructive',
		'Create an e-reporting business region',
		args301,
		responseCreateEreportingBusinessRegionResult1289,
		{
			path: '/v1/e-reporting/business-regions',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eReporting.deleteEreportingBusinessRegion': operation(
		'eReporting.deleteEreportingBusinessRegion',
		'destructive',
		'Delete an e-reporting business region',
		args297,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/e-reporting/business-regions/{key}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eReporting.getEreportingBusinessRegion': operation(
		'eReporting.getEreportingBusinessRegion',
		'read',
		'Retrieve an e-reporting business region',
		args297,
		responseCreateEreportingBusinessRegionResult1289,
		{
			path: '/v1/e-reporting/business-regions/{key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eReporting.updateEreportingBusinessRegion': operation(
		'eReporting.updateEreportingBusinessRegion',
		'destructive',
		'Update an e-reporting business region',
		args304,
		responseCreateEreportingBusinessRegionResult1289,
		{
			path: '/v1/e-reporting/business-regions/{key}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				key: ['path', 'key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eReporting.getEreportingRequests': operation(
		'eReporting.getEreportingRequests',
		'read',
		'List e-reporting requests',
		args305,
		responseGetEreportingRequestsResult1291,
		{
			path: '/v1/e-compliance/e-reporting/requests',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				sourceObjectId: ['query', 'sourceObjectId'],
				sourceObjectType: ['query', 'sourceObjectType'],
				status: ['query', 'status'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
			},
		},
	),
	'eReporting.getEreportingRequest': operation(
		'eReporting.getEreportingRequest',
		'read',
		'Retrieve an e-reporting request by key',
		args293,
		responseGetEreportingRequestsResult1291,
		{
			path: '/v1/e-compliance/e-reporting/requests/{key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
			},
		},
	),
	'eInvoicing.triggerEcomplianceRequest': operation(
		'eInvoicing.triggerEcomplianceRequest',
		'destructive',
		'Trigger an e-compliance request',
		args307,
		responseReconcileEcomplianceResult1280,
		{
			path: '/v1/e-compliance/trigger',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'eInvoicing.regenerateEcomplianceRequest': operation(
		'eInvoicing.regenerateEcomplianceRequest',
		'destructive',
		'Regenerate an e-compliance request',
		args308,
		responseReconcileEcomplianceResult1280,
		{
			path: '/v1/e-compliance/regenerate',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'invoiceSchedules.postCreateInvoiceSchedule': operation(
		'invoiceSchedules.postCreateInvoiceSchedule',
		'destructive',
		'Create an invoice schedule',
		args309,
		responsePostCreateInvoiceScheduleResult1300,
		{
			path: '/v1/invoice-schedules',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoiceSchedules.deleteInvoiceSchedule': operation(
		'invoiceSchedules.deleteInvoiceSchedule',
		'destructive',
		'Delete an invoice schedule',
		args310,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/invoice-schedules/{scheduleKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				scheduleKey: ['path', 'scheduleKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoiceSchedules.getInvoiceSchedule': operation(
		'invoiceSchedules.getInvoiceSchedule',
		'read',
		'Retrieve an invoice schedule',
		args311,
		responsePostCreateInvoiceScheduleResult1300,
		{
			path: '/v1/invoice-schedules/{scheduleKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				scheduleKey: ['path', 'scheduleKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoiceSchedules.putUpdateInvoiceSchedule': operation(
		'invoiceSchedules.putUpdateInvoiceSchedule',
		'destructive',
		'Update an invoice schedule',
		args312,
		responsePostCreateInvoiceScheduleResult1300,
		{
			path: '/v1/invoice-schedules/{scheduleKey}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				scheduleKey: ['path', 'scheduleKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoiceSchedules.postExecuteInvoiceSchedule': operation(
		'invoiceSchedules.postExecuteInvoiceSchedule',
		'destructive',
		'Execute an invoice schedule',
		args313,
		responsePostExecuteInvoiceScheduleResult1305,
		{
			path: '/v1/invoice-schedules/{scheduleKey}/execute',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				scheduleKey: ['path', 'scheduleKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoiceSchedules.putPauseInvoiceSchedule': operation(
		'invoiceSchedules.putPauseInvoiceSchedule',
		'destructive',
		'Pause an invoice schedule',
		args310,
		responsePostCreateInvoiceScheduleResult1300,
		{
			path: '/v1/invoice-schedules/{scheduleKey}/pause',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				scheduleKey: ['path', 'scheduleKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoiceSchedules.putResumeInvoiceSchedule': operation(
		'invoiceSchedules.putResumeInvoiceSchedule',
		'destructive',
		'Resume an invoice schedule',
		args310,
		responsePostCreateInvoiceScheduleResult1300,
		{
			path: '/v1/invoice-schedules/{scheduleKey}/resume',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				scheduleKey: ['path', 'scheduleKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoiceSchedules.detachChargesFromInvoiceSchedule': operation(
		'invoiceSchedules.detachChargesFromInvoiceSchedule',
		'destructive',
		'Detach charges from an invoice schedule',
		args316,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/invoice-schedules/{scheduleKey}/detach',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				scheduleKey: ['path', 'scheduleKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'invoiceSchedules.attachChargesToInvoiceSchedule': operation(
		'invoiceSchedules.attachChargesToInvoiceSchedule',
		'destructive',
		'Attach charges to an invoice schedule',
		args316,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/invoice-schedules/{scheduleKey}/attach',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				scheduleKey: ['path', 'scheduleKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'taxationItems.objectPosttaxationItem': operation(
		'taxationItems.objectPosttaxationItem',
		'destructive',
		'CRUD: Create a taxation item',
		args318,
		result0,
		{
			path: '/v1/object/taxation-item',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'taxationItems.deleteTaxationItem': operation(
		'taxationItems.deleteTaxationItem',
		'destructive',
		'Delete a taxation item',
		args12,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/taxation-items/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'taxationItems.getTaxationItem': operation(
		'taxationItems.getTaxationItem',
		'read',
		'Retrieve a taxation item',
		args12,
		responseGetTaxationItemResult1309,
		{
			path: '/v1/taxation-items/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'taxationItems.putTaxationItem': operation(
		'taxationItems.putTaxationItem',
		'destructive',
		'Update a taxation item',
		args321,
		responseGetTaxationItemResult1309,
		{
			path: '/v1/taxation-items/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'sequenceSets.getSequenceSets': operation(
		'sequenceSets.getSequenceSets',
		'read',
		'List sequence sets',
		args322,
		responseGetSequenceSetsResult1313,
		{
			path: '/v1/sequence-sets',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				pageSize: ['query', 'pageSize'],
				page: ['query', 'page'],
				name: ['query', 'name'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'sequenceSets.postSequenceSets': operation(
		'sequenceSets.postSequenceSets',
		'destructive',
		'Create sequence sets',
		args323,
		responseGetSequenceSetsResult1313,
		{
			path: '/v1/sequence-sets',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'sequenceSets.deleteSequenceSet': operation(
		'sequenceSets.deleteSequenceSet',
		'destructive',
		'Delete a sequence set',
		args3,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/sequence-sets/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'sequenceSets.getSequenceSet': operation(
		'sequenceSets.getSequenceSet',
		'read',
		'Retrieve a sequence set',
		args3,
		responseSequenceSetsItem1312,
		{
			path: '/v1/sequence-sets/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'sequenceSets.putSequenceSet': operation(
		'sequenceSets.putSequenceSet',
		'destructive',
		'Update a sequence set',
		args326,
		result36,
		{
			path: '/v1/sequence-sets/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'operations.postBillingPreview': operation(
		'operations.postBillingPreview',
		'read',
		'Generate a billing preview',
		args327,
		responsePostBillingPreviewResult1321,
		{
			path: '/v1/operations/billing-preview',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'operations.postTransactionInvoicePayment': operation(
		'operations.postTransactionInvoicePayment',
		'destructive',
		'Invoice and collect',
		args328,
		responsePostTransactionInvoicePaymentResult1325,
		{
			path: '/v1/operations/invoice-collect',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'operations.getOperationJob': operation(
		'operations.getOperationJob',
		'read',
		'Retrieve an operation job',
		args189,
		responseGetOperationJobResult1327,
		{
			path: '/v1/operations/jobs/{jobId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'operations.createBulkPdftoZipgeneration': operation(
		'operations.createBulkPdftoZipgeneration',
		'destructive',
		'Export bulk PDF files',
		args330,
		responseCreateBulkPdftoZipgenerationResult1331,
		{
			path: '/v1/operations/bulk-pdf',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'operations.getBulkPdftoZipgeneration': operation(
		'operations.getBulkPdftoZipgeneration',
		'read',
		'Retrieve information of a bulk PDF file generation job',
		args331,
		responseGetBulkPdftoZipgenerationResult1334,
		{
			path: '/v1/operations/bulk-pdf/{jobId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billRun.postCreateBillRun': operation(
		'billRun.postCreateBillRun',
		'destructive',
		'Create a bill run',
		args332,
		responsePostCreateBillRunResult1351,
		{
			path: '/v1/bill-runs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billRun.deleteDeleteBillRun': operation(
		'billRun.deleteDeleteBillRun',
		'destructive',
		'Delete a bill run',
		args333,
		responsePostCreateBillRunResult1351,
		{
			path: '/v1/bill-runs/{billRunId}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				billRunId: ['path', 'billRunId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billRun.getBillRun': operation(
		'billRun.getBillRun',
		'read',
		'Retrieve a bill run',
		args333,
		responsePostCreateBillRunResult1351,
		{
			path: '/v1/bill-runs/{billRunId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				billRunId: ['path', 'billRunId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billRun.putCancelBillRun': operation(
		'billRun.putCancelBillRun',
		'destructive',
		'Cancel a bill run',
		args335,
		responsePutCancelBillRunResult1358,
		{
			path: '/v1/bill-runs/{billRunId}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				billRunId: ['path', 'billRunId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billRun.putPostBillRun': operation(
		'billRun.putPostBillRun',
		'destructive',
		'Post a bill run',
		args336,
		responsePostCreateBillRunResult1351,
		{
			path: '/v1/bill-runs/{billRunId}/post',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				billRunId: ['path', 'billRunId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billRun.postEmailBillingDocumentsfromBillRun': operation(
		'billRun.postEmailBillingDocumentsfromBillRun',
		'destructive',
		'Email billing documents generated from a bill run',
		args337,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/bill-runs/{billRunKey}/emails',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				billRunKey: ['path', 'billRunKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billingPreviewRun.postBillingPreviewRun': operation(
		'billingPreviewRun.postBillingPreviewRun',
		'destructive',
		'Create a billing preview run',
		args338,
		responsePostBillingPreviewRunResult1361,
		{
			path: '/v1/billing-preview-runs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'billingPreviewRun.getBillingPreviewRun': operation(
		'billingPreviewRun.getBillingPreviewRun',
		'read',
		'Retrieve a billing preview run',
		args339,
		responseGetBillingPreviewRunResult1362,
		{
			path: '/v1/billing-preview-runs/{billingPreviewRunId}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				billingPreviewRunId: ['path', 'billingPreviewRunId'],
			},
		},
	),
	'paymentMethods.postPaymentMethods': operation(
		'paymentMethods.postPaymentMethods',
		'destructive',
		'Create a payment method',
		args340,
		responsePostPaymentMethodsResult1363,
		{
			path: '/v1/payment-methods',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethods.postPaymentMethodsDecryption': operation(
		'paymentMethods.postPaymentMethodsDecryption',
		'destructive',
		'Create an Apple Pay payment method',
		args341,
		responsePostPaymentMethodsDecryptionResult1366,
		{
			path: '/v1/payment-methods/decryption',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethods.deletePaymentMethods': operation(
		'paymentMethods.deletePaymentMethods',
		'destructive',
		'Delete a payment method',
		args342,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/payment-methods/{payment-method-id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-method-id': ['path', 'payment-method-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethods.getPaymentMethod': operation(
		'paymentMethods.getPaymentMethod',
		'read',
		'Retrieve a payment method',
		args342,
		responseGetPaymentMethodResult1371,
		{
			path: '/v1/payment-methods/{payment-method-id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-method-id': ['path', 'payment-method-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethods.putPaymentMethod': operation(
		'paymentMethods.putPaymentMethod',
		'destructive',
		'Update a payment method',
		args344,
		result3,
		{
			path: '/v1/payment-methods/{payment-method-id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-method-id': ['path', 'payment-method-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethods.putVerifyPaymentMethods': operation(
		'paymentMethods.putVerifyPaymentMethods',
		'destructive',
		'Verify a payment method',
		args345,
		responsePutVerifyPaymentMethodsResult1375,
		{
			path: '/v1/payment-methods/{payment-method-id}/verify',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'payment-method-id': ['path', 'payment-method-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethods.putScrubPaymentMethods': operation(
		'paymentMethods.putScrubPaymentMethods',
		'destructive',
		'Scrub a payment method',
		args342,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/payment-methods/{payment-method-id}/scrub',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-method-id': ['path', 'payment-method-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethods.getBankAccountBalance': operation(
		'paymentMethods.getBankAccountBalance',
		'read',
		'Retrieve the balance of a bank account',
		args347,
		responseGetBankAccountBalanceResult1376,
		{
			path: '/v1/payment-methods/{payment-method-id}/balance',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-method-id': ['path', 'payment-method-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethods.addGatewayProfileData': operation(
		'paymentMethods.addGatewayProfileData',
		'destructive',
		'Add gateway profile data to a stored credential profile',
		args348,
		result3,
		{
			path: '/v1/payment-methods/{payment-method-id}/profiles/{profile-number}/profile-data',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-method-id': ['path', 'payment-method-id'],
				'profile-number': ['path', 'profile-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethods.getWalletDomains': operation(
		'paymentMethods.getWalletDomains',
		'read',
		'List registered domains',
		args349,
		responseGetWalletDomainsResult1379,
		{
			path: '/v1/payment-methods/wallet/domains',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				domainName: ['query', 'domainName'],
				walletType: ['query', 'walletType'],
			},
		},
	),
	'paymentMethods.registerWalletDomain': operation(
		'paymentMethods.registerWalletDomain',
		'destructive',
		'Register a wallet domain',
		args350,
		responseRegisterWalletDomainResult1381,
		{
			path: '/v1/payment-methods/wallet/domains',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'paymentMethods.deleteUnregisterWalletDomain': operation(
		'paymentMethods.deleteUnregisterWalletDomain',
		'destructive',
		'Unregister a wallet domain',
		args351,
		result36,
		{
			path: '/v1/payment-methods/wallet/domains/{id}',
			method: 'DELETE',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
		},
	),
	'paymentMethodSnapshots.objectGetpaymentMethodSnapshot': operation(
		'paymentMethodSnapshots.objectGetpaymentMethodSnapshot',
		'read',
		'CRUD: Retrieve a payment method snapshot',
		args34,
		responseObjectGetpaymentMethodSnapshotResult1384,
		{
			path: '/v1/object/payment-method-snapshot/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				fields: ['query', 'fields'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethodTransactionLogs.objectGetpaymentMethodTransactionLog':
		operation(
			'paymentMethodTransactionLogs.objectGetpaymentMethodTransactionLog',
			'read',
			'CRUD: Retrieve a payment method transaction log',
			args34,
			responseObjectGetpaymentMethodTransactionLogResult1385,
			{
				path: '/v1/object/payment-method-transaction-log/{id}',
				method: 'GET',
				fields: {
					'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
					'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
					'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
					fields: ['query', 'fields'],
					id: ['path', 'id'],
					'Zuora-Version': ['header', 'Zuora-Version'],
				},
			},
		),
	'paymentMethodUpdater.getPaymentMethodUpdaterInstances': operation(
		'paymentMethodUpdater.getPaymentMethodUpdaterInstances',
		'read',
		'List Payment Method Updater instances',
		args44,
		responseGetPaymentMethodUpdaterInstancesResult1387,
		{
			path: '/v1/payment-method-updaters',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentMethodUpdater.postPaymentMethodUpdaterBatch': operation(
		'paymentMethodUpdater.postPaymentMethodUpdaterBatch',
		'destructive',
		'Create a Payment Method Updater batch asynchronously',
		args355,
		result36,
		{
			path: '/v1/payment-method-updaters/batches',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'customPaymentMethodTypes.postCreateDraftOpenPaymentMethodType': operation(
		'customPaymentMethodTypes.postCreateDraftOpenPaymentMethodType',
		'destructive',
		'Create a draft custom payment method type',
		args356,
		responsePostCreateDraftOpenPaymentMethodTypeResult1391,
		{
			path: '/open-payment-method-types',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'customPaymentMethodTypes.putPublishOpenPaymentMethodType': operation(
		'customPaymentMethodTypes.putPublishOpenPaymentMethodType',
		'destructive',
		'Publish a custom payment method type',
		args357,
		responsePutPublishOpenPaymentMethodTypeResult1393,
		{
			path: '/open-payment-method-types/publish/{paymentMethodTypeName}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentMethodTypeName: ['path', 'paymentMethodTypeName'],
			},
		},
	),
	'customPaymentMethodTypes.putUpdateOpenPaymentMethodType': operation(
		'customPaymentMethodTypes.putUpdateOpenPaymentMethodType',
		'destructive',
		'Update a custom payment method type',
		args358,
		responsePostCreateDraftOpenPaymentMethodTypeResult1391,
		{
			path: '/open-payment-method-types/{paymentMethodTypeName}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentMethodTypeName: ['path', 'paymentMethodTypeName'],
			},
		},
	),
	'customPaymentMethodTypes.getOpenPaymentMethodTypeRevision': operation(
		'customPaymentMethodTypes.getOpenPaymentMethodTypeRevision',
		'read',
		'Retrieve a specific draft revision of a custom payment method type',
		args359,
		responsePutPublishOpenPaymentMethodTypeResult1393,
		{
			path: '/open-payment-method-types/{paymentMethodTypeName}/draft/{revisionNumber}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentMethodTypeName: ['path', 'paymentMethodTypeName'],
				revisionNumber: ['path', 'revisionNumber'],
			},
		},
	),
	'customPaymentMethodTypes.getOpenPaymentMethodTypePublish': operation(
		'customPaymentMethodTypes.getOpenPaymentMethodTypePublish',
		'read',
		'Retrieve a published custom payment method type',
		args357,
		responsePutPublishOpenPaymentMethodTypeResult1393,
		{
			path: '/open-payment-method-types/{paymentMethodTypeName}/published',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentMethodTypeName: ['path', 'paymentMethodTypeName'],
			},
		},
	),
	'paymentAuthorization.postCreateAuthorization': operation(
		'paymentAuthorization.postCreateAuthorization',
		'destructive',
		'Create authorization',
		args361,
		responsePostCreateAuthorizationResult1397,
		{
			path: '/v1/payment-methods/{payment-method-id}/authorize',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-method-id': ['path', 'payment-method-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentAuthorization.postCancelAuthorization': operation(
		'paymentAuthorization.postCancelAuthorization',
		'destructive',
		'Cancel authorization',
		args362,
		responsePostCancelAuthorizationResult1399,
		{
			path: '/v1/payment-methods/{payment-method-id}/voidAuthorize',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-method-id': ['path', 'payment-method-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentGateways.getPaymentgateways': operation(
		'paymentGateways.getPaymentgateways',
		'read',
		'List all payment gateways',
		args44,
		responseGetPaymentgatewaysResult1401,
		{
			path: '/v1/paymentgateways',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentGateways.triggerPreDebitNotification': operation(
		'paymentGateways.triggerPreDebitNotification',
		'destructive',
		'Trigger a pre-debit notification',
		args364,
		responseTriggerPreDebitNotificationResult1403,
		{
			path: '/v1/payment-gateways/pre-debit-notification',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentGatewayReconciliation.postReversePayment': operation(
		'paymentGatewayReconciliation.postReversePayment',
		'destructive',
		'Reverse a payment',
		args365,
		responsePostReversePaymentResult1407,
		{
			path: '/v1/gateway-settlement/payments/{payment-key}/chargeback',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-key': ['path', 'payment-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentGatewayReconciliation.postRejectPayment': operation(
		'paymentGatewayReconciliation.postRejectPayment',
		'destructive',
		'Reject a payment',
		args366,
		responsePostReversePaymentResult1407,
		{
			path: '/v1/gateway-settlement/payments/{payment-key}/reject',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-key': ['path', 'payment-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentGatewayReconciliation.postSettlePayment': operation(
		'paymentGatewayReconciliation.postSettlePayment',
		'destructive',
		'Settle a payment',
		args367,
		responsePostSettlePaymentResult1410,
		{
			path: '/v1/gateway-settlement/payments/{payment-key}/settle',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'payment-key': ['path', 'payment-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentGatewayReconciliation.postReconcileRefund': operation(
		'paymentGatewayReconciliation.postReconcileRefund',
		'destructive',
		'Reconcile a refund',
		args368,
		responsePostReconcileRefundResult1412,
		{
			path: '/v1/refunds/{refund-key}/reconcile',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'refund-key': ['path', 'refund-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.getRetrieveAllPayments': operation(
		'payments.getRetrieveAllPayments',
		'read',
		'List payments',
		args369,
		responseGetRetrieveAllPaymentsResult1417,
		{
			path: '/v1/payments',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				accountId: ['query', 'accountId'],
				amount: ['query', 'amount'],
				appliedAmount: ['query', 'appliedAmount'],
				createdById: ['query', 'createdById'],
				createdDate: ['query', 'createdDate'],
				creditBalanceAmount: ['query', 'creditBalanceAmount'],
				currency: ['query', 'currency'],
				effectiveDate: ['query', 'effectiveDate'],
				number: ['query', 'number'],
				refundAmount: ['query', 'refundAmount'],
				status: ['query', 'status'],
				type: ['query', 'type'],
				unappliedAmount: ['query', 'unappliedAmount'],
				updatedById: ['query', 'updatedById'],
				updatedDate: ['query', 'updatedDate'],
				sort: ['query', 'sort'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.postCreatePayment': operation(
		'payments.postCreatePayment',
		'destructive',
		'Create a payment',
		args370,
		responsePostCreatePaymentResult1427,
		{
			path: '/v1/payments',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.putUpdatePayment': operation(
		'payments.putUpdatePayment',
		'destructive',
		'Update a payment',
		args371,
		responsePutUpdatePaymentResult1431,
		{
			path: '/v1/payments/{paymentKey}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.deletePayment': operation(
		'payments.deletePayment',
		'destructive',
		'Delete a payment',
		args372,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/payments/{paymentKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.getPayment': operation(
		'payments.getPayment',
		'read',
		'Retrieve a payment',
		args372,
		responsePutUpdatePaymentResult1431,
		{
			path: '/v1/payments/{paymentKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.putApplyPayment': operation(
		'payments.putApplyPayment',
		'destructive',
		'Apply a payment',
		args374,
		responsePutUpdatePaymentResult1431,
		{
			path: '/v1/payments/{paymentKey}/apply',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.putCancelPayment': operation(
		'payments.putCancelPayment',
		'destructive',
		'Cancel a payment',
		args372,
		responsePutUpdatePaymentResult1431,
		{
			path: '/v1/payments/{paymentKey}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.getPaymentParts': operation(
		'payments.getPaymentParts',
		'read',
		'List all parts of a payment',
		args376,
		responseGetPaymentPartsResult1436,
		{
			path: '/v1/payments/{paymentKey}/parts',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.getPaymentPart': operation(
		'payments.getPaymentPart',
		'read',
		'Retrieve a payment part',
		args377,
		responseGetPaymentPartResult1437,
		{
			path: '/v1/payments/{paymentKey}/parts/{partid}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				partid: ['path', 'partid'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.getPaymentItemParts': operation(
		'payments.getPaymentItemParts',
		'read',
		'List all payment part items',
		args378,
		responseGetPaymentItemPartsResult1439,
		{
			path: '/v1/payments/{paymentKey}/parts/{partid}/item-parts',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				partid: ['path', 'partid'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.getPaymentItemPart': operation(
		'payments.getPaymentItemPart',
		'read',
		'Retrieve a payment part item',
		args379,
		responseGetPaymentItemPartResult1440,
		{
			path: '/v1/payments/{paymentKey}/parts/{partid}/item-parts/{itempartid}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				partid: ['path', 'partid'],
				itempartid: ['path', 'itempartid'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.postRefundPayment': operation(
		'payments.postRefundPayment',
		'destructive',
		'Refund a payment',
		args380,
		responsePostRefundPaymentResult1442,
		{
			path: '/v1/payments/{paymentKey}/refunds',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.postRefundPaymentwithAutoUnapply': operation(
		'payments.postRefundPaymentwithAutoUnapply',
		'destructive',
		'Refund a payment with auto-unapplying',
		args381,
		responsePostRefundPaymentwithAutoUnapplyResult1447,
		{
			path: '/v1/payments/{paymentKey}/refunds/unapply',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.putTransferPayment': operation(
		'payments.putTransferPayment',
		'destructive',
		'Transfer a payment',
		args382,
		responsePutUpdatePaymentResult1431,
		{
			path: '/v1/payments/{paymentKey}/transfer',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'payments.putUnapplyPayment': operation(
		'payments.putUnapplyPayment',
		'destructive',
		'Unapply a payment',
		args374,
		responsePutUpdatePaymentResult1431,
		{
			path: '/v1/payments/{paymentKey}/unapply',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentKey: ['path', 'paymentKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentTransactionLogs.objectGetpaymentTransactionLog': operation(
		'paymentTransactionLogs.objectGetpaymentTransactionLog',
		'read',
		'CRUD: Retrieve a payment transaction log',
		args3,
		responseObjectGetpaymentTransactionLogResult1449,
		{
			path: '/v1/object/payment-transaction-log/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentRuns.getPaymentRuns': operation(
		'paymentRuns.getPaymentRuns',
		'read',
		'List payment runs',
		args385,
		responseGetPaymentRunsResult1452,
		{
			path: '/v1/payment-runs',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				createdById: ['query', 'createdById'],
				createdDate: ['query', 'createdDate'],
				status: ['query', 'status'],
				targetDate: ['query', 'targetDate'],
				updatedById: ['query', 'updatedById'],
				updatedDate: ['query', 'updatedDate'],
				sort: ['query', 'sort'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentRuns.postPaymentRun': operation(
		'paymentRuns.postPaymentRun',
		'destructive',
		'Create a payment run',
		args386,
		responsePaymentRunsItem1451,
		{
			path: '/v1/payment-runs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentRuns.deletePaymentRun': operation(
		'paymentRuns.deletePaymentRun',
		'destructive',
		'Delete a payment run',
		args387,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/payment-runs/{paymentRunKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				paymentRunKey: ['path', 'paymentRunKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentRuns.getPaymentRun': operation(
		'paymentRuns.getPaymentRun',
		'read',
		'Retrieve a payment run',
		args388,
		responsePaymentRunsItem1451,
		{
			path: '/v1/payment-runs/{paymentRunKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentRunKey: ['path', 'paymentRunKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentRuns.putPaymentRun': operation(
		'paymentRuns.putPaymentRun',
		'destructive',
		'Update a payment run',
		args389,
		responsePaymentRunsItem1451,
		{
			path: '/v1/payment-runs/{paymentRunKey}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentRunKey: ['path', 'paymentRunKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentRuns.getPaymentRunData': operation(
		'paymentRuns.getPaymentRunData',
		'read',
		'Retrieve payment run data',
		args387,
		responseGetPaymentRunDataResult1460,
		{
			path: '/v1/payment-runs/{paymentRunKey}/data',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				paymentRunKey: ['path', 'paymentRunKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentRuns.getPaymentRunSummary': operation(
		'paymentRuns.getPaymentRunSummary',
		'read',
		'Retrieve a payment run summary',
		args387,
		responseGetPaymentRunSummaryResult1462,
		{
			path: '/v1/payment-runs/{paymentRunKey}/summary',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				paymentRunKey: ['path', 'paymentRunKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentSchedules.postRetryPaymentScheduleItem': operation(
		'paymentSchedules.postRetryPaymentScheduleItem',
		'destructive',
		'Retry failed payment schedule items',
		args392,
		responsePostRetryPaymentScheduleItemResult1467,
		{
			path: '/v1/payment-schedule-items/retry-payment',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentSchedules.putCancelPaymentScheduleItem': operation(
		'paymentSchedules.putCancelPaymentScheduleItem',
		'destructive',
		'Cancel a payment schedule item',
		args393,
		responsePutCancelPaymentScheduleItemResult1469,
		{
			path: '/v1/payment-schedule-items/{item-id}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'item-id': ['path', 'item-id'],
			},
		},
	),
	'paymentSchedules.putSkipPaymentScheduleItem': operation(
		'paymentSchedules.putSkipPaymentScheduleItem',
		'destructive',
		'Skip a payment schedule item',
		args393,
		responsePutSkipPaymentScheduleItemResult1470,
		{
			path: '/v1/payment-schedule-items/{item-id}/skip',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'item-id': ['path', 'item-id'],
			},
		},
	),
	'paymentSchedules.getPaymentScheduleItem': operation(
		'paymentSchedules.getPaymentScheduleItem',
		'read',
		'Retrieve a payment schedule item',
		args395,
		responseGetPaymentScheduleItemResult1471,
		{
			path: '/v1/payment-schedule-items/{psi-id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'psi-id': ['path', 'psi-id'],
			},
		},
	),
	'paymentSchedules.putPaymentScheduleItem': operation(
		'paymentSchedules.putPaymentScheduleItem',
		'destructive',
		'Update a payment schedule item',
		args396,
		responsePutCancelPaymentScheduleItemResult1469,
		{
			path: '/v1/payment-schedule-items/{psi-id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'psi-id': ['path', 'psi-id'],
			},
		},
	),
	'paymentSchedules.deletePaymentScheduleItem': operation(
		'paymentSchedules.deletePaymentScheduleItem',
		'destructive',
		'Delete a payment schedule item',
		args397,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/payment-schedule-items/{psi-id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'psi-id': ['path', 'psi-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentSchedules.getPaymentSchedules': operation(
		'paymentSchedules.getPaymentSchedules',
		'read',
		'List payment schedules by customer account',
		args398,
		result398,
		{
			path: '/v1/payment-schedules',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				lastProcessedItems: ['query', 'lastProcessedItems'],
				nextPendingItems: ['query', 'nextPendingItems'],
				accountId: ['query', 'accountId'],
				accountNumber: ['query', 'accountNumber'],
			},
		},
	),
	'paymentSchedules.postPaymentSchedule': operation(
		'paymentSchedules.postPaymentSchedule',
		'destructive',
		'Create a payment schedule',
		args399,
		responsePostPaymentScheduleResult1478,
		{
			path: '/v1/payment-schedules',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentSchedules.postPaymentSchedules': operation(
		'paymentSchedules.postPaymentSchedules',
		'destructive',
		'Create multiple payment schedules at once',
		args400,
		responsePostPaymentSchedulesResult1481,
		{
			path: '/v1/payment-schedules/batch',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentSchedules.getPaymentScheduleStatistic': operation(
		'paymentSchedules.getPaymentScheduleStatistic',
		'read',
		'Retrieve payment schedule statistic of a date',
		args401,
		responseGetPaymentScheduleStatisticResult1484,
		{
			path: '/v1/payment-schedules/statistics/{yyyy-mm-dd}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'yyyy-mm-dd': ['path', 'yyyy-mm-dd'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentSchedules.getPaymentSchedule': operation(
		'paymentSchedules.getPaymentSchedule',
		'read',
		'Retrieve a payment schedule',
		args402,
		responseGetPaymentScheduleResult1485,
		{
			path: '/v1/payment-schedules/{paymentScheduleKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				nextPendingItems: ['query', 'nextPendingItems'],
				lastProcessedItems: ['query', 'lastProcessedItems'],
				paymentScheduleKey: ['path', 'paymentScheduleKey'],
			},
		},
	),
	'paymentSchedules.putPaymentSchedule': operation(
		'paymentSchedules.putPaymentSchedule',
		'destructive',
		'Update a payment schedule',
		args403,
		responseGetPaymentScheduleResult1485,
		{
			path: '/v1/payment-schedules/{paymentScheduleKey}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				paymentScheduleKey: ['path', 'paymentScheduleKey'],
			},
		},
	),
	'paymentSchedules.deletePaymentSchedule': operation(
		'paymentSchedules.deletePaymentSchedule',
		'destructive',
		'Delete a payment schedule',
		args404,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/payment-schedules/{paymentScheduleKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				paymentScheduleKey: ['path', 'paymentScheduleKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentSchedules.putCancelPaymentSchedule': operation(
		'paymentSchedules.putCancelPaymentSchedule',
		'destructive',
		'Cancel a payment schedule',
		args405,
		responseGetPaymentScheduleResult1485,
		{
			path: '/v1/payment-schedules/{paymentScheduleKey}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				paymentScheduleKey: ['path', 'paymentScheduleKey'],
			},
		},
	),
	'paymentSchedules.postAddItemsToCustomPaymentSchedule': operation(
		'paymentSchedules.postAddItemsToCustomPaymentSchedule',
		'destructive',
		'Add payment schedule items to a custom payment schedule',
		args406,
		responseGetPaymentScheduleResult1485,
		{
			path: '/v1/payment-schedules/{paymentScheduleKey}/items',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				paymentScheduleKey: ['path', 'paymentScheduleKey'],
			},
		},
	),
	'paymentSchedules.putPaymentScheduleUpdatePreview': operation(
		'paymentSchedules.putPaymentScheduleUpdatePreview',
		'read',
		'Preview the result of payment schedule updates',
		args403,
		responseGetPaymentScheduleResult1485,
		{
			path: '/v1/payment-schedules/{paymentScheduleKey}/preview',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				paymentScheduleKey: ['path', 'paymentScheduleKey'],
			},
		},
	),
	'refunds.getRefunds': operation(
		'refunds.getRefunds',
		'read',
		'List refunds',
		args408,
		responseGetRefundsResult1489,
		{
			path: '/v1/refunds',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				accountId: ['query', 'accountId'],
				amount: ['query', 'amount'],
				createdById: ['query', 'createdById'],
				createdDate: ['query', 'createdDate'],
				methodType: ['query', 'methodType'],
				number: ['query', 'number'],
				paymentId: ['query', 'paymentId'],
				refundDate: ['query', 'refundDate'],
				status: ['query', 'status'],
				type: ['query', 'type'],
				updatedById: ['query', 'updatedById'],
				updatedDate: ['query', 'updatedDate'],
				sort: ['query', 'sort'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'refunds.putUpdateRefund': operation(
		'refunds.putUpdateRefund',
		'destructive',
		'Update a refund',
		args409,
		responsePutUpdateRefundResult1491,
		{
			path: '/v1/refunds/{refundKey}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				refundKey: ['path', 'refundKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'refunds.deleteRefund': operation(
		'refunds.deleteRefund',
		'destructive',
		'Delete a refund',
		args410,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/refunds/{refundKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				refundKey: ['path', 'refundKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'refunds.getRefund': operation(
		'refunds.getRefund',
		'read',
		'Retrieve a refund',
		args410,
		responsePutUpdateRefundResult1491,
		{
			path: '/v1/refunds/{refundKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				refundKey: ['path', 'refundKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'refunds.putCancelRefund': operation(
		'refunds.putCancelRefund',
		'destructive',
		'Cancel a refund',
		args410,
		responsePutUpdateRefundResult1491,
		{
			path: '/v1/refunds/{refundKey}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				refundKey: ['path', 'refundKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'refunds.getRefundParts': operation(
		'refunds.getRefundParts',
		'read',
		'List all parts of a refund',
		args410,
		responseGetRefundPartsResult1493,
		{
			path: '/v1/refunds/{refundKey}/parts',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				refundKey: ['path', 'refundKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'refunds.getRefundPart': operation(
		'refunds.getRefundPart',
		'read',
		'Retrieve a refund part',
		args414,
		responseGetRefundPartResult1494,
		{
			path: '/v1/refunds/{refundKey}/parts/{refundpartid}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				refundpartid: ['path', 'refundpartid'],
				refundKey: ['path', 'refundKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'refunds.getRefundItemParts': operation(
		'refunds.getRefundItemParts',
		'read',
		'List all refund part items',
		args415,
		responseGetRefundItemPartsResult1496,
		{
			path: '/v1/refunds/{refundKey}/parts/{refundpartid}/item-parts',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				refundpartid: ['path', 'refundpartid'],
				refundKey: ['path', 'refundKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'refunds.getRefundItemPart': operation(
		'refunds.getRefundItemPart',
		'read',
		'Retrieve a refund part item',
		args416,
		responseGetRefundItemPartResult1497,
		{
			path: '/v1/refunds/{refundKey}/parts/{refundpartid}/item-parts/{itempartid}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				itempartid: ['path', 'itempartid'],
				refundpartid: ['path', 'refundpartid'],
				refundKey: ['path', 'refundKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'paymentProfiles.upsertPaymentProfiles': operation(
		'paymentProfiles.upsertPaymentProfiles',
		'destructive',
		'Create or update payment profiles in bulk',
		args417,
		result36,
		{
			path: '/v1/payment-profile',
			method: 'PUT',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'configurablePaymentRetry.getActiveInvoiceCycle': operation(
		'configurablePaymentRetry.getActiveInvoiceCycle',
		'read',
		'List the active retry cycles for an invoice',
		args418,
		responseGetActiveInvoiceCycleResult1506,
		{
			path: '/api/v1/payments/active_invoice_cycle_information/{invoice_id}',
			method: 'GET',
			fields: { invoice_id: ['path', 'invoice_id'] },
		},
	),
	'configurablePaymentRetry.getActiveDebitMemoCycle': operation(
		'configurablePaymentRetry.getActiveDebitMemoCycle',
		'read',
		'List the active retry cycles for a debit memo',
		args419,
		responseGetActiveDebitMemoCycleResult1508,
		{
			path: '/api/v1/payments/active_debit_memo_cycle_information/{debit_memo_id}',
			method: 'GET',
			fields: { debit_memo_id: ['path', 'debit_memo_id'] },
		},
	),
	'configurablePaymentRetry.getActiveAccountCycle': operation(
		'configurablePaymentRetry.getActiveAccountCycle',
		'read',
		'List the active retry cycles for an account',
		args420,
		responseGetActiveAccountCycleResult1510,
		{
			path: '/api/v1/payments/active_account_cycle_information/{account_id}',
			method: 'GET',
			fields: { account_id: ['path', 'account_id'] },
		},
	),
	'configurablePaymentRetry.getInvoiceCycleHistory': operation(
		'configurablePaymentRetry.getInvoiceCycleHistory',
		'read',
		'List the retry cycle history for an invoice',
		args418,
		responseGetActiveInvoiceCycleResult1506,
		{
			path: '/api/v1/payments/invoice_cycle_history/{invoice_id}',
			method: 'GET',
			fields: { invoice_id: ['path', 'invoice_id'] },
		},
	),
	'configurablePaymentRetry.getDebitMemoCycleHistory': operation(
		'configurablePaymentRetry.getDebitMemoCycleHistory',
		'read',
		'List the retry cycle history for a debit memo.',
		args419,
		responseGetActiveDebitMemoCycleResult1508,
		{
			path: '/api/v1/payments/debit_memo_cycle_history/{debit_memo_id}',
			method: 'GET',
			fields: { debit_memo_id: ['path', 'debit_memo_id'] },
		},
	),
	'configurablePaymentRetry.getAccountCycleHistory': operation(
		'configurablePaymentRetry.getAccountCycleHistory',
		'read',
		'List the retry cycle history for an account',
		args420,
		responseGetActiveAccountCycleResult1510,
		{
			path: '/api/v1/payments/account_cycle_history/{account_id}',
			method: 'GET',
			fields: { account_id: ['path', 'account_id'] },
		},
	),
	'configurablePaymentRetry.putExecuteInvoicePayment': operation(
		'configurablePaymentRetry.putExecuteInvoicePayment',
		'destructive',
		'Execute the invoice payment',
		args418,
		result169,
		{
			path: '/api/v1/payments/execute_invoice_payment/{invoice_id}',
			method: 'PUT',
			fields: { invoice_id: ['path', 'invoice_id'] },
		},
	),
	'configurablePaymentRetry.putExecuteDebitMemoPayment': operation(
		'configurablePaymentRetry.putExecuteDebitMemoPayment',
		'destructive',
		'Execute the debit memo payment',
		args419,
		result169,
		{
			path: '/api/v1/payments/execute_debit_memo_payment/{debit_memo_id}',
			method: 'PUT',
			fields: { debit_memo_id: ['path', 'debit_memo_id'] },
		},
	),
	'configurablePaymentRetry.putExecuteAccountPayments': operation(
		'configurablePaymentRetry.putExecuteAccountPayments',
		'destructive',
		'Execute the account payments',
		args420,
		result169,
		{
			path: '/api/v1/payments/execute_account_payments/{account_id}',
			method: 'PUT',
			fields: { account_id: ['path', 'account_id'] },
		},
	),
	'configurablePaymentRetry.postExecutePayments': operation(
		'configurablePaymentRetry.postExecutePayments',
		'destructive',
		'Execute payments',
		args427,
		result169,
		{ path: '/api/v1/payments/execute_payments', method: 'POST', fields: {} },
	),
	'configurablePaymentRetry.putRemoveInoviceFromCycle': operation(
		'configurablePaymentRetry.putRemoveInoviceFromCycle',
		'destructive',
		'Remove an invoice from retry cycle',
		args418,
		result169,
		{
			path: '/api/v1/payments/remove_invoice_from_retry_cycle/{invoice_id}',
			method: 'PUT',
			fields: { invoice_id: ['path', 'invoice_id'] },
		},
	),
	'configurablePaymentRetry.putRemoveDebitMemoFromCycle': operation(
		'configurablePaymentRetry.putRemoveDebitMemoFromCycle',
		'destructive',
		'Remove a debit memo from retry cycle',
		args419,
		result169,
		{
			path: '/api/v1/payments/remove_debit_memo_from_retry_cycle/{debit_memo_id}',
			method: 'PUT',
			fields: { debit_memo_id: ['path', 'debit_memo_id'] },
		},
	),
	'configurablePaymentRetry.putRemoveAccountFromCycle': operation(
		'configurablePaymentRetry.putRemoveAccountFromCycle',
		'destructive',
		'Remove an account from retry cycle',
		args420,
		result169,
		{
			path: '/api/v1/payments/remove_account_from_retry_cycle/{account_id}',
			method: 'PUT',
			fields: { account_id: ['path', 'account_id'] },
		},
	),
	'configurablePaymentRetry.postSubmitPaymentToCycle': operation(
		'configurablePaymentRetry.postSubmitPaymentToCycle',
		'destructive',
		'Submit a payment to retry cycle',
		args431,
		result169,
		{
			path: '/api/v1/payments/submit_failed_payment',
			method: 'POST',
			fields: {},
		},
	),
	'configurablePaymentRetry.getBaselineMetrics': operation(
		'configurablePaymentRetry.getBaselineMetrics',
		'read',
		'List the baseline metrics',
		args432,
		responseGetBaselineMetricsResult1512,
		{ path: '/api/v1/metrics/baseline', method: 'GET', fields: {} },
	),
	'configurablePaymentRetry.getAmountRecovered': operation(
		'configurablePaymentRetry.getAmountRecovered',
		'read',
		'List the amount recovered metrics',
		args432,
		responseGetAmountRecoveredResult1513,
		{ path: '/api/v1/metrics/amount_recovered', method: 'GET', fields: {} },
	),
	'configurablePaymentRetry.getDocumentSuccessRateByCustomerGroup': operation(
		'configurablePaymentRetry.getDocumentSuccessRateByCustomerGroup',
		'read',
		'List the document success rate metrics by customer group',
		args432,
		responseGetDocumentSuccessRateByCustomerGroupResult1514,
		{
			path: '/api/v1/metrics/customer_group_over_time',
			method: 'GET',
			fields: {},
		},
	),
	'configurablePaymentRetry.getCustomerGroupMetrics': operation(
		'configurablePaymentRetry.getCustomerGroupMetrics',
		'read',
		'List the customer group metrics',
		args432,
		responseGetDocumentSuccessRateByCustomerGroupResult1514,
		{ path: '/api/v1/metrics/customer_group', method: 'GET', fields: {} },
	),
	'summaryStatements.createSummaryStatementRun': operation(
		'summaryStatements.createSummaryStatementRun',
		'destructive',
		'Create a summary statement run',
		args436,
		responseCreateSummaryStatementRunResult1520,
		{
			path: '/v1/summary-statement-runs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'summaryStatements.deleteSummaryStatementRun': operation(
		'summaryStatements.deleteSummaryStatementRun',
		'destructive',
		'Delete a summary statement run',
		args437,
		responseDeleteDeleteInvoiceResult1074,
		{
			path: '/v1/summary-statement-runs/{summaryStatementRunKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				summaryStatementRunKey: ['path', 'summaryStatementRunKey'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'summaryStatements.deleteSummaryStatement': operation(
		'summaryStatements.deleteSummaryStatement',
		'destructive',
		'Delete a summary statement',
		args438,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/summary-statements/{summaryStatementKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				summaryStatementKey: ['path', 'summaryStatementKey'],
			},
		},
	),
	'accountingCodes.getAllAccountingCodes': operation(
		'accountingCodes.getAllAccountingCodes',
		'read',
		'List all accounting codes',
		args439,
		responseGetAllAccountingCodesResult1524,
		{
			path: '/v1/accounting-codes',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingCodes.postAccountingCode': operation(
		'accountingCodes.postAccountingCode',
		'destructive',
		'Create an accounting code',
		args440,
		result3,
		{
			path: '/v1/accounting-codes',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingCodes.deleteAccountingCode': operation(
		'accountingCodes.deleteAccountingCode',
		'destructive',
		'Delete an accounting code',
		args441,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-codes/{ac-id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ac-id': ['path', 'ac-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingCodes.getAccountingCode': operation(
		'accountingCodes.getAccountingCode',
		'read',
		'Retrieve an accounting code',
		args441,
		responseGetAccountingCodeResult1526,
		{
			path: '/v1/accounting-codes/{ac-id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ac-id': ['path', 'ac-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingCodes.putAccountingCode': operation(
		'accountingCodes.putAccountingCode',
		'destructive',
		'Update an accounting code',
		args443,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-codes/{ac-id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ac-id': ['path', 'ac-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingCodes.putActivateAccountingCode': operation(
		'accountingCodes.putActivateAccountingCode',
		'destructive',
		'Activate an accounting code',
		args441,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-codes/{ac-id}/activate',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ac-id': ['path', 'ac-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingCodes.putDeactivateAccountingCode': operation(
		'accountingCodes.putDeactivateAccountingCode',
		'destructive',
		'Deactivate an accounting code',
		args441,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-codes/{ac-id}/deactivate',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ac-id': ['path', 'ac-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingPeriods.getAllAccountingPeriods': operation(
		'accountingPeriods.getAllAccountingPeriods',
		'read',
		'List all accounting periods',
		args439,
		responseGetAllAccountingPeriodsResult1530,
		{
			path: '/v1/accounting-periods',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingPeriods.postAccountingPeriod': operation(
		'accountingPeriods.postAccountingPeriod',
		'destructive',
		'Create an accounting period',
		args447,
		result3,
		{
			path: '/v1/accounting-periods',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingPeriods.deleteAccountingPeriod': operation(
		'accountingPeriods.deleteAccountingPeriod',
		'destructive',
		'Delete an accounting period',
		args448,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-periods/{ap-id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ap-id': ['path', 'ap-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingPeriods.getAccountingPeriod': operation(
		'accountingPeriods.getAccountingPeriod',
		'read',
		'Retrieve an accounting period',
		args448,
		responseGetAccountingPeriodResult1533,
		{
			path: '/v1/accounting-periods/{ap-id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ap-id': ['path', 'ap-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingPeriods.putUpdateAccountingPeriod': operation(
		'accountingPeriods.putUpdateAccountingPeriod',
		'destructive',
		'Update an accounting period',
		args450,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-periods/{ap-id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ap-id': ['path', 'ap-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingPeriods.putCloseAccountingPeriod': operation(
		'accountingPeriods.putCloseAccountingPeriod',
		'destructive',
		'Close an accounting period',
		args448,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-periods/{ap-id}/close',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ap-id': ['path', 'ap-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingPeriods.putPendingCloseAccountingPeriod': operation(
		'accountingPeriods.putPendingCloseAccountingPeriod',
		'destructive',
		'Set an accounting period to pending close',
		args448,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-periods/{ap-id}/pending-close',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ap-id': ['path', 'ap-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingPeriods.putReopenAccountingPeriod': operation(
		'accountingPeriods.putReopenAccountingPeriod',
		'destructive',
		'Reopen an accounting period',
		args448,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-periods/{ap-id}/reopen',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ap-id': ['path', 'ap-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'accountingPeriods.putRunTrialBalance': operation(
		'accountingPeriods.putRunTrialBalance',
		'destructive',
		'Run trial balance',
		args448,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/accounting-periods/{ap-id}/run-trial-balance',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'ap-id': ['path', 'ap-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'summaryJournalEntries.postSummaryJournalEntry': operation(
		'summaryJournalEntries.postSummaryJournalEntry',
		'destructive',
		'Create a summary journal entry',
		args455,
		responsePostSummaryJournalEntryResult1539,
		{
			path: '/v1/journal-entries',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'summaryJournalEntries.getAllSummaryJournalEntries': operation(
		'summaryJournalEntries.getAllSummaryJournalEntries',
		'read',
		'List all summary journal entries in a journal run',
		args456,
		responseGetAllSummaryJournalEntriesResult1543,
		{
			path: '/v1/journal-entries/journal-runs/{jr-number}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'jr-number': ['path', 'jr-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'summaryJournalEntries.deleteSummaryJournalEntry': operation(
		'summaryJournalEntries.deleteSummaryJournalEntry',
		'destructive',
		'Delete a summary journal entry',
		args457,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/journal-entries/{je-number}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'je-number': ['path', 'je-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'summaryJournalEntries.getSummaryJournalEntry': operation(
		'summaryJournalEntries.getSummaryJournalEntry',
		'read',
		'Retrieve a summary journal entry',
		args457,
		responseGetSummaryJournalEntryResult1544,
		{
			path: '/v1/journal-entries/{je-number}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'je-number': ['path', 'je-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'summaryJournalEntries.putBasicSummaryJournalEntry': operation(
		'summaryJournalEntries.putBasicSummaryJournalEntry',
		'destructive',
		'Update a summary journal entry',
		args459,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/journal-entries/{je-number}/basic-information',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'je-number': ['path', 'je-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'summaryJournalEntries.putSummaryJournalEntry': operation(
		'summaryJournalEntries.putSummaryJournalEntry',
		'destructive',
		'Cancel a summary journal entry',
		args457,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/journal-entries/{je-number}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'je-number': ['path', 'je-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'journalRuns.postJournalRun': operation(
		'journalRuns.postJournalRun',
		'destructive',
		'Create a journal run',
		args461,
		responsePostJournalRunResult1549,
		{
			path: '/v1/journal-runs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'journalRuns.deleteJournalRun': operation(
		'journalRuns.deleteJournalRun',
		'destructive',
		'Delete a journal run',
		args462,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/journal-runs/{jr-number}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'jr-number': ['path', 'jr-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'journalRuns.getJournalRun': operation(
		'journalRuns.getJournalRun',
		'read',
		'Retrieve a journal run',
		args462,
		responseGetJournalRunResult1552,
		{
			path: '/v1/journal-runs/{jr-number}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'jr-number': ['path', 'jr-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'journalRuns.putJournalRun': operation(
		'journalRuns.putJournalRun',
		'destructive',
		'Cancel a journal run',
		args462,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/journal-runs/{jr-number}/cancel',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'jr-number': ['path', 'jr-number'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'massUpdater.getMassUpdater': operation(
		'massUpdater.getMassUpdater',
		'read',
		'List all results of a mass action',
		args465,
		responseGetMassUpdaterResult1553,
		{
			path: '/v1/bulk/{bulk-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'bulk-key': ['path', 'bulk-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'massUpdater.putMassUpdater': operation(
		'massUpdater.putMassUpdater',
		'destructive',
		'Stop a mass action',
		args465,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/bulk/{bulk-key}/stop',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'bulk-key': ['path', 'bulk-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'customEventTriggers.postEventTrigger': operation(
		'customEventTriggers.postEventTrigger',
		'destructive',
		'Create an event trigger',
		args467,
		responsePostEventTriggerResult1557,
		{
			path: '/events/event-triggers',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'customEventTriggers.getEventTriggers': operation(
		'customEventTriggers.getEventTriggers',
		'read',
		'List event triggers',
		args468,
		responseGetEventTriggersResult1558,
		{
			path: '/events/event-triggers',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				baseObject: ['query', 'baseObject'],
				eventTypeName: ['query', 'eventTypeName'],
				active: ['query', 'active'],
				start: ['query', 'start'],
				limit: ['query', 'limit'],
			},
		},
	),
	'customEventTriggers.getEventTrigger': operation(
		'customEventTriggers.getEventTrigger',
		'read',
		'Retrieve an event trigger',
		args469,
		responsePostEventTriggerResult1557,
		{
			path: '/events/event-triggers/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
		},
	),
	'customEventTriggers.putEventTrigger': operation(
		'customEventTriggers.putEventTrigger',
		'destructive',
		'Update an event trigger',
		args470,
		responsePostEventTriggerResult1557,
		{
			path: '/events/event-triggers/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
		},
	),
	'customEventTriggers.deleteEventTrigger': operation(
		'customEventTriggers.deleteEventTrigger',
		'destructive',
		'Delete an event trigger',
		args469,
		result471,
		{
			path: '/events/event-triggers/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
			empty: 204,
		},
	),
	'customScheduledEvents.postScheduledEvent': operation(
		'customScheduledEvents.postScheduledEvent',
		'destructive',
		'Create a scheduled event',
		args472,
		responsePostScheduledEventResult1565,
		{
			path: '/events/scheduled-events',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'customScheduledEvents.getScheduledEvents': operation(
		'customScheduledEvents.getScheduledEvents',
		'read',
		'List all scheduled events',
		args473,
		responseGetScheduledEventsResult1566,
		{
			path: '/events/scheduled-events',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				eventTypeName: ['query', 'eventTypeName'],
				apiObject: ['query', 'apiObject'],
				apiField: ['query', 'apiField'],
				active: ['query', 'active'],
				start: ['query', 'start'],
				limit: ['query', 'limit'],
			},
		},
	),
	'customScheduledEvents.getScheduledEventById': operation(
		'customScheduledEvents.getScheduledEventById',
		'read',
		'Retrieve a scheduled event by ID',
		args469,
		responsePostScheduledEventResult1565,
		{
			path: '/events/scheduled-events/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
		},
	),
	'customScheduledEvents.updateScheduledEventById': operation(
		'customScheduledEvents.updateScheduledEventById',
		'destructive',
		'Update a scheduled event by ID',
		args475,
		responsePostScheduledEventResult1565,
		{
			path: '/events/scheduled-events/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
		},
	),
	'customScheduledEvents.deleteScheduledEventById': operation(
		'customScheduledEvents.deleteScheduledEventById',
		'destructive',
		'Delete a scheduled event by ID',
		args469,
		result471,
		{
			path: '/events/scheduled-events/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
			empty: 204,
		},
	),
	'notifications.postCreateNotificationDefinition': operation(
		'notifications.postCreateNotificationDefinition',
		'destructive',
		'Create a notification definition',
		args477,
		responsePostCreateNotificationDefinitionResult1579,
		{
			path: '/notifications/notification-definitions',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'notifications.getQueryNotificationDefinitions': operation(
		'notifications.getQueryNotificationDefinitions',
		'read',
		'List notification definitions',
		args478,
		responseGetQueryNotificationDefinitionsResult1580,
		{
			path: '/notifications/notification-definitions',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				start: ['query', 'start'],
				limit: ['query', 'limit'],
				profileId: ['query', 'profileId'],
				eventCategory: ['query', 'eventCategory'],
				eventTypeName: ['query', 'eventTypeName'],
				emailTemplateId: ['query', 'emailTemplateId'],
			},
		},
	),
	'notifications.getGetNotificationDefinition': operation(
		'notifications.getGetNotificationDefinition',
		'read',
		'Retrieve a notification definition',
		args479,
		responsePostCreateNotificationDefinitionResult1579,
		{
			path: '/notifications/notification-definitions/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
		},
	),
	'notifications.putUpdateNotificationDefinition': operation(
		'notifications.putUpdateNotificationDefinition',
		'destructive',
		'Update a notification definition',
		args480,
		responsePostCreateNotificationDefinitionResult1579,
		{
			path: '/notifications/notification-definitions/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
		},
	),
	'notifications.deleteDeleteNotificationDefinition': operation(
		'notifications.deleteDeleteNotificationDefinition',
		'destructive',
		'Delete a notification definition',
		args479,
		result471,
		{
			path: '/notifications/notification-definitions/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
			empty: 204,
		},
	),
	'notifications.postCreateEmailTemplate': operation(
		'notifications.postCreateEmailTemplate',
		'destructive',
		'Create an email template',
		args482,
		responsePostCreateEmailTemplateResult1588,
		{
			path: '/notifications/email-templates',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'notifications.getQueryEmailTemplates': operation(
		'notifications.getQueryEmailTemplates',
		'read',
		'List email templates',
		args483,
		responseGetQueryEmailTemplatesResult1589,
		{
			path: '/notifications/email-templates',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				start: ['query', 'start'],
				limit: ['query', 'limit'],
				eventCategory: ['query', 'eventCategory'],
				eventTypeName: ['query', 'eventTypeName'],
				name: ['query', 'name'],
			},
		},
	),
	'notifications.getGetEmailTemplate': operation(
		'notifications.getGetEmailTemplate',
		'read',
		'Retrieve an email template',
		args479,
		responsePostCreateEmailTemplateResult1588,
		{
			path: '/notifications/email-templates/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
		},
	),
	'notifications.putUpdateEmailTemplate': operation(
		'notifications.putUpdateEmailTemplate',
		'destructive',
		'Update an email template',
		args485,
		responsePostCreateEmailTemplateResult1588,
		{
			path: '/notifications/email-templates/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
		},
	),
	'notifications.deleteDeleteEmailTemplate': operation(
		'notifications.deleteDeleteEmailTemplate',
		'destructive',
		'Delete an email template',
		args479,
		result471,
		{
			path: '/notifications/email-templates/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
			empty: 204,
		},
	),
	'notifications.createCalloutTemplate': operation(
		'notifications.createCalloutTemplate',
		'destructive',
		'Create a callout template',
		args487,
		responseCreateCalloutTemplateResult1596,
		{
			path: '/notifications/callout-templates',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'notifications.getCalloutTemplates': operation(
		'notifications.getCalloutTemplates',
		'read',
		'List callout templates',
		args483,
		responseGetCalloutTemplatesResult1597,
		{
			path: '/notifications/callout-templates',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				start: ['query', 'start'],
				limit: ['query', 'limit'],
				eventCategory: ['query', 'eventCategory'],
				eventTypeName: ['query', 'eventTypeName'],
				name: ['query', 'name'],
			},
		},
	),
	'notifications.getCalloutTemplte': operation(
		'notifications.getCalloutTemplte',
		'read',
		'Retrieve a callout template',
		args479,
		responseCreateCalloutTemplateResult1596,
		{
			path: '/notifications/callout-templates/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
		},
	),
	'notifications.updateCalloutTemplate': operation(
		'notifications.updateCalloutTemplate',
		'destructive',
		'Update a callout template',
		args490,
		responseCreateCalloutTemplateResult1596,
		{
			path: '/notifications/callout-templates/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
		},
	),
	'notifications.deleteCalloutTemplate': operation(
		'notifications.deleteCalloutTemplate',
		'destructive',
		'Delete a callout template',
		args479,
		result471,
		{
			path: '/notifications/callout-templates/{id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
			empty: 204,
		},
	),
	'notifications.createReusableBlock': operation(
		'notifications.createReusableBlock',
		'destructive',
		'Create a reusable block',
		args492,
		responseCreateReusableBlockResult1603,
		{
			path: '/notifications/reusable-blocks',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'notifications.getReusableBlocks': operation(
		'notifications.getReusableBlocks',
		'read',
		'List reusable blocks',
		args493,
		responseGetReusableBlocksResult1604,
		{
			path: '/notifications/reusable-blocks',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				start: ['query', 'start'],
				limit: ['query', 'limit'],
				activeOnly: ['query', 'activeOnly'],
				category: ['query', 'category'],
				name: ['query', 'name'],
				tag: ['query', 'tag'],
			},
		},
	),
	'notifications.getReusableBlock': operation(
		'notifications.getReusableBlock',
		'read',
		'Retrieve a reusable block',
		args494,
		responseCreateReusableBlockResult1603,
		{
			path: '/notifications/reusable-blocks/{blockKey}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				blockKey: ['path', 'blockKey'],
			},
		},
	),
	'notifications.updateReusableBlock': operation(
		'notifications.updateReusableBlock',
		'destructive',
		'Update a reusable block',
		args495,
		responseCreateReusableBlockResult1603,
		{
			path: '/notifications/reusable-blocks/{blockKey}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				blockKey: ['path', 'blockKey'],
			},
		},
	),
	'notifications.deleteReusableBlock': operation(
		'notifications.deleteReusableBlock',
		'destructive',
		'Delete a reusable block',
		args494,
		result471,
		{
			path: '/notifications/reusable-blocks/{blockKey}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				blockKey: ['path', 'blockKey'],
			},
			empty: 204,
		},
	),
	'notifications.deleteDeleteNotificationHistoryForAccount': operation(
		'notifications.deleteDeleteNotificationHistoryForAccount',
		'destructive',
		'Delete notification histories for an account',
		args497,
		responseDeleteDeleteNotificationHistoryForAccountResult1606,
		{
			path: '/notifications/history',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				accountId: ['query', 'accountId'],
			},
		},
	),
	'notifications.getGetNotificationHistoryDeletionTask': operation(
		'notifications.getGetNotificationHistoryDeletionTask',
		'read',
		'Retrieve a notification history deletion task',
		args479,
		responseDeleteDeleteNotificationHistoryForAccountResult1606,
		{
			path: '/notifications/history/tasks/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				id: ['path', 'id'],
			},
		},
	),
	'notifications.postResendCalloutNotifications': operation(
		'notifications.postResendCalloutNotifications',
		'destructive',
		'Resend callout notifications',
		args499,
		result499,
		{
			path: '/notifications/callout-histories/resend',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'notifications.postResendEmailNotifications': operation(
		'notifications.postResendEmailNotifications',
		'destructive',
		'Resend email notifications',
		args499,
		result499,
		{
			path: '/notifications/email-histories/resend',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
			},
		},
	),
	'notifications.getCalloutHistory': operation(
		'notifications.getCalloutHistory',
		'read',
		'List callout notification histories',
		args501,
		responseGetCalloutHistoryResult1608,
		{
			path: '/v1/notification-history/callout',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				endTime: ['query', 'endTime'],
				startTime: ['query', 'startTime'],
				objectId: ['query', 'objectId'],
				failedOnly: ['query', 'failedOnly'],
				eventCategory: ['query', 'eventCategory'],
				includeResponseContent: ['query', 'includeResponseContent'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'notifications.getEmailHistory': operation(
		'notifications.getEmailHistory',
		'read',
		'List email notification histories',
		args502,
		responseGetEmailHistoryResult1610,
		{
			path: '/v1/notification-history/email',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				accountId: ['query', 'accountId'],
				endTime: ['query', 'endTime'],
				startTime: ['query', 'startTime'],
				objectId: ['query', 'objectId'],
				failedOnly: ['query', 'failedOnly'],
				eventCategory: ['query', 'eventCategory'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'customObjectDefinitions.postCustomObjectDefinitions': operation(
		'customObjectDefinitions.postCustomObjectDefinitions',
		'destructive',
		'Create custom object definitions',
		args503,
		responsePostCustomObjectDefinitionsResult1624,
		{
			path: '/objects/definitions/default',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'customObjectDefinitions.getAllCustomObjectDefinitionsInNamespace': operation(
		'customObjectDefinitions.getAllCustomObjectDefinitionsInNamespace',
		'read',
		'List custom object definitions',
		args504,
		responsePostCustomObjectDefinitionsResult1624,
		{
			path: '/objects/definitions/default',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				select: ['query', 'select'],
			},
		},
	),
	'customObjectDefinitions.updateObjectDefinition': operation(
		'customObjectDefinitions.updateObjectDefinition',
		'destructive',
		'Update an object definition',
		args505,
		responseUpdateObjectDefinitionResult1633,
		{
			path: '/objects/migrations',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'customObjectDefinitions.getCustomObjectDefinitionByType': operation(
		'customObjectDefinitions.getCustomObjectDefinitionByType',
		'read',
		'Retrieve a custom object definition',
		args506,
		responseDefinitionsValue1623,
		{
			path: '/objects/definitions/default/{object}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				object: ['path', 'object'],
			},
		},
	),
	'customObjectRecords.postCustomObjectRecords': operation(
		'customObjectRecords.postCustomObjectRecords',
		'destructive',
		'Create custom object records',
		args507,
		responsePostCustomObjectRecordsResult1639,
		{
			path: '/objects/records/default/{object}',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				object: ['path', 'object'],
			},
		},
	),
	'customObjectRecords.getAllRecordsForCustomObjectType': operation(
		'customObjectRecords.getAllRecordsForCustomObjectType',
		'read',
		'List records for a custom object',
		args508,
		responseGetAllRecordsForCustomObjectTypeResult1640,
		{
			path: '/objects/records/default/{object}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				object: ['path', 'object'],
				q: ['query', 'q'],
				ids: ['query', 'ids'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'customObjectRecords.getCustomObjectRecordById': operation(
		'customObjectRecords.getCustomObjectRecordById',
		'read',
		'Retrieve a custom object record',
		args509,
		responseRecord1636,
		{
			path: '/objects/records/default/{object}/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				object: ['path', 'object'],
				id: ['path', 'id'],
			},
		},
	),
	'customObjectRecords.putCustomObjectRecord': operation(
		'customObjectRecords.putCustomObjectRecord',
		'destructive',
		'Update a custom object record',
		args510,
		responseRecord1636,
		{
			path: '/objects/records/default/{object}/{id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'If-Match': ['header', 'If-Match'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				object: ['path', 'object'],
				id: ['path', 'id'],
			},
		},
	),
	'customObjectRecords.postCustomObjectRecordsBatchUpdateOrDelete': operation(
		'customObjectRecords.postCustomObjectRecordsBatchUpdateOrDelete',
		'destructive',
		'Update or delete custom object records',
		args511,
		responsePostCustomObjectRecordsBatchUpdateOrDeleteResult1642,
		{
			path: '/objects/batch/default/{object}',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				object: ['path', 'object'],
			},
		},
	),
	'customObjectJobs.postCustomObjectBulkJob': operation(
		'customObjectJobs.postCustomObjectBulkJob',
		'destructive',
		'Submit a custom object bulk job',
		args512,
		responsePostCustomObjectBulkJobResult1647,
		{
			path: '/objects/jobs',
			method: 'POST',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'customObjectJobs.getAllCustomObjectBulkJobs': operation(
		'customObjectJobs.getAllCustomObjectBulkJobs',
		'read',
		'List all custom object bulk jobs',
		args513,
		responseGetAllCustomObjectBulkJobsResult1649,
		{
			path: '/objects/jobs',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				status: ['query', 'status'],
			},
		},
	),
	'customObjectJobs.getCustomObjectBulkJob': operation(
		'customObjectJobs.getCustomObjectBulkJob',
		'read',
		'Retrieve a custom object bulk job',
		args514,
		responsePostCustomObjectBulkJobResult1647,
		{
			path: '/objects/jobs/{id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'customObjectJobs.patchCustomObjectBulkJob': operation(
		'customObjectJobs.patchCustomObjectBulkJob',
		'destructive',
		'Cancel a custom object bulk job',
		args514,
		responsePostCustomObjectBulkJobResult1647,
		{
			path: '/objects/jobs/{id}/cancel',
			method: 'PATCH',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				id: ['path', 'id'],
			},
		},
	),
	'apiHealth.getSystemHealthApiVolumeSummary': operation(
		'apiHealth.getSystemHealthApiVolumeSummary',
		'read',
		'List API volume summary records',
		args516,
		responseGetSystemHealthApiVolumeSummaryResult1651,
		{
			path: '/system-health/api-requests/volume-summary',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				path: ['query', 'path'],
				httpMethod: ['query', 'httpMethod'],
				startTime: ['query', 'startTime'],
				endTime: ['query', 'endTime'],
			},
		},
	),
	'apiHealth.getSystemHealthApiFailureRecords': operation(
		'apiHealth.getSystemHealthApiFailureRecords',
		'read',
		'List API failure records',
		args517,
		responseGetSystemHealthApiFailureRecordsResult1653,
		{
			path: '/system-health/api-requests/failures',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				path: ['query', 'path'],
				httpMethod: ['query', 'httpMethod'],
				responseCode: ['query', 'responseCode'],
				requestId: ['query', 'requestId'],
				trackId: ['query', 'trackId'],
				sort: ['query', 'sort'],
				startTime: ['query', 'startTime'],
				endTime: ['query', 'endTime'],
			},
		},
	),
	'apiHealth.getSystemHealthApiPerformanceRecords': operation(
		'apiHealth.getSystemHealthApiPerformanceRecords',
		'read',
		'List API usage detail records',
		args517,
		responseGetSystemHealthApiPerformanceRecordsResult1655,
		{
			path: '/system-health/api-requests/details',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				path: ['query', 'path'],
				httpMethod: ['query', 'httpMethod'],
				responseCode: ['query', 'responseCode'],
				requestId: ['query', 'requestId'],
				trackId: ['query', 'trackId'],
				sort: ['query', 'sort'],
				startTime: ['query', 'startTime'],
				endTime: ['query', 'endTime'],
			},
		},
	),
	'billRunHealth.getSystemHealthBillingDocVolumeSummary': operation(
		'billRunHealth.getSystemHealthBillingDocVolumeSummary',
		'read',
		'List billing document volume summary records',
		args519,
		responseGetSystemHealthBillingDocVolumeSummaryResult1657,
		{
			path: '/system-health/billing-documents/volume-summary',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				startTime: ['query', 'startTime'],
				endTime: ['query', 'endTime'],
			},
		},
	),
	'electronicPaymentsHealth.getSystemHealthPaymentVolumeSummary': operation(
		'electronicPaymentsHealth.getSystemHealthPaymentVolumeSummary',
		'read',
		'List payment volume summary records',
		args520,
		responseGetSystemHealthPaymentVolumeSummaryResult1659,
		{
			path: '/system-health/payments/volume-summary',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				paymentGatewayType: ['query', 'paymentGatewayType'],
				paymentMethodType: ['query', 'paymentMethodType'],
				startTime: ['query', 'startTime'],
				endTime: ['query', 'endTime'],
			},
		},
	),
	'electronicPaymentsHealth.getSystemHealthPaymentRecords': operation(
		'electronicPaymentsHealth.getSystemHealthPaymentRecords',
		'read',
		'List payment system health records',
		args521,
		responseGetSystemHealthPaymentRecordsResult1661,
		{
			path: '/system-health/payments/details',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				paymentGatewayType: ['query', 'paymentGatewayType'],
				paymentMethodType: ['query', 'paymentMethodType'],
				paymentStatus: ['query', 'paymentStatus'],
				paymentGatewayResponseCode: ['query', 'paymentGatewayResponseCode'],
				currency: ['query', 'currency'],
				sort: ['query', 'sort'],
				startTime: ['query', 'startTime'],
				endTime: ['query', 'endTime'],
			},
		},
	),
	'taxHealth.getSystemHealthTaxRecords': operation(
		'taxHealth.getSystemHealthTaxRecords',
		'read',
		'List tax system health records',
		args522,
		responseGetSystemHealthTaxRecordsResult1663,
		{
			path: '/system-health/tax/details',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				vendorName: ['query', 'vendorName'],
				eventType: ['query', 'eventType'],
				status: ['query', 'status'],
				sort: ['query', 'sort'],
				startTime: ['query', 'startTime'],
				endTime: ['query', 'endTime'],
			},
		},
	),
	'workflows.deleteWorkflowVersion': operation(
		'workflows.deleteWorkflowVersion',
		'destructive',
		'Delete a workflow version',
		args523,
		result523,
		{
			path: '/workflows/versions/{version_id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				version_id: ['path', 'version_id'],
			},
		},
	),
	'workflows.getWorkflows': operation(
		'workflows.getWorkflows',
		'read',
		'List workflows',
		args524,
		responseGetWorkflowsResult1668,
		{
			path: '/workflows',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				callout_trigger: ['query', 'callout_trigger'],
				interval: ['query', 'interval'],
				name: ['query', 'name'],
				ondemand_trigger: ['query', 'ondemand_trigger'],
				scheduled_trigger: ['query', 'scheduled_trigger'],
				page: ['query', 'page'],
				page_length: ['query', 'page_length'],
			},
		},
	),
	'workflows.postWorkflowImport': operation(
		'workflows.postWorkflowImport',
		'destructive',
		'Import a workflow',
		args525,
		responseActiveVersion1665,
		{
			path: '/workflows/import',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				workflow_definition_id: ['query', 'workflow_definition_id'],
				version: ['query', 'version'],
				activate: ['query', 'activate'],
			},
		},
	),
	'workflows.getWorkflowsUsages': operation(
		'workflows.getWorkflowsUsages',
		'read',
		'Retrieve workflow task usage',
		args526,
		responseGetWorkflowsUsagesResult1678,
		{
			path: '/workflows/metrics.json',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				startDate: ['query', 'startDate'],
				endDate: ['query', 'endDate'],
				metrics: ['query', 'metrics'],
			},
		},
	),
	'workflows.getWorkflowsTasks': operation(
		'workflows.getWorkflowsTasks',
		'read',
		'List workflow tasks',
		args527,
		responseGetWorkflowsTasksResult1681,
		{
			path: '/workflows/tasks',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['query', 'id'],
				name: ['query', 'name'],
				instance: ['query', 'instance'],
				action_type: ['query', 'action_type'],
				object: ['query', 'object'],
				object_id: ['query', 'object_id'],
				call_type: ['query', 'call_type'],
				workflow_id: ['query', 'workflow_id'],
				tags: ['query', 'tags'],
				page: ['query', 'page'],
				page_length: ['query', 'page_length'],
			},
		},
	),
	'workflows.putWorkflowsTasksUpdate': operation(
		'workflows.putWorkflowsTasksUpdate',
		'destructive',
		'Update workflow tasks',
		args528,
		responseGetWorkflowsTasksResult1681,
		{
			path: '/workflows/tasks/batch_update',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'workflows.getWorkflowsTask': operation(
		'workflows.getWorkflowsTask',
		'read',
		'Retrieve a workflow task',
		args529,
		responseDataItem1679,
		{
			path: '/workflows/tasks/{task_id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				task_id: ['path', 'task_id'],
			},
		},
	),
	'workflows.postWorkflowsTaskRerun': operation(
		'workflows.postWorkflowsTaskRerun',
		'destructive',
		'Rerun a workflow task',
		args530,
		responseDataItem1679,
		{
			path: '/workflows/tasks/{task_id}/rerun',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				task_id: ['path', 'task_id'],
			},
		},
	),
	'workflows.getWorkflowRun': operation(
		'workflows.getWorkflowRun',
		'read',
		'Retrieve a workflow run',
		args531,
		responseGetWorkflowRunResult1687,
		{
			path: '/workflows/workflow_runs/{workflow_run_id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				workflow_run_id: ['path', 'workflow_run_id'],
			},
		},
	),
	'workflows.deleteWorkflow': operation(
		'workflows.deleteWorkflow',
		'destructive',
		'Delete a workflow',
		args532,
		result523,
		{
			path: '/workflows/{workflow_id}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				workflow_id: ['path', 'workflow_id'],
			},
		},
	),
	'workflows.getWorkflow': operation(
		'workflows.getWorkflow',
		'read',
		'Retrieve a workflow',
		args532,
		responseGetWorkflowResult1688,
		{
			path: '/workflows/{workflow_id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				workflow_id: ['path', 'workflow_id'],
			},
		},
	),
	'workflows.patchUpdateWorkflow': operation(
		'workflows.patchUpdateWorkflow',
		'destructive',
		'Update a workflow',
		args534,
		responseGetWorkflowResult1688,
		{
			path: '/workflows/{workflow_id}',
			method: 'PATCH',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				workflow_id: ['path', 'workflow_id'],
			},
		},
	),
	'workflows.postRunWorkflow': operation(
		'workflows.postRunWorkflow',
		'destructive',
		'Run a workflow',
		args535,
		responsePostRunWorkflowResult1690,
		{
			path: '/workflows/{workflow_id}/run',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				workflow_id: ['path', 'workflow_id'],
			},
		},
	),
	'workflows.getWorkflowVersions': operation(
		'workflows.getWorkflowVersions',
		'read',
		'List all versions of a workflow definition',
		args536,
		responseGetWorkflowVersionsResult1691,
		{
			path: '/workflows/{workflow_id}/versions',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				workflow_id: ['path', 'workflow_id'],
			},
		},
	),
	'workflows.postWorkflowVersionsImport': operation(
		'workflows.postWorkflowVersionsImport',
		'destructive',
		'Import a workflow version',
		args537,
		responseGetWorkflowResult1688,
		{
			path: '/workflows/{workflow_id}/versions/import',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				workflow_id: ['path', 'workflow_id'],
				version: ['query', 'version'],
				activate: ['query', 'activate'],
			},
		},
	),
	'workflows.putStopWorkflowRun': operation(
		'workflows.putStopWorkflowRun',
		'destructive',
		'Stop a workflow run',
		args531,
		result36,
		{
			path: '/workflows/workflow_runs/{workflow_run_id}/stop',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				workflow_run_id: ['path', 'workflow_run_id'],
			},
		},
	),
	'objectQueries.queryAccounts': operation(
		'objectQueries.queryAccounts',
		'read',
		'List accounts',
		args539,
		responseQueryAccountsResult1706,
		{
			path: '/object-query/accounts',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryAccountByKey': operation(
		'objectQueries.queryAccountByKey',
		'read',
		'Retrieve an account',
		args540,
		responseDataItem1705,
		{
			path: '/object-query/accounts/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryAmendments': operation(
		'objectQueries.queryAmendments',
		'read',
		'List amendments',
		args541,
		responseQueryAmendmentsResult1710,
		{
			path: '/object-query/amendments',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryAmendmentByKey': operation(
		'objectQueries.queryAmendmentByKey',
		'read',
		'Retrieve an amendment',
		args542,
		responseDataItem1709,
		{
			path: '/object-query/amendments/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryBillingRuns': operation(
		'objectQueries.queryBillingRuns',
		'read',
		'List bill runs',
		args541,
		responseQueryBillingRunsResult1712,
		{
			path: '/object-query/billing-runs',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryBillingRunByKey': operation(
		'objectQueries.queryBillingRunByKey',
		'read',
		'Retrieve a bill run',
		args542,
		responseDataItem1711,
		{
			path: '/object-query/billing-runs/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryContacts': operation(
		'objectQueries.queryContacts',
		'read',
		'List contacts',
		args541,
		responseQueryContactsResult1713,
		{
			path: '/object-query/contacts',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryContactByKey': operation(
		'objectQueries.queryContactByKey',
		'read',
		'Retrieve a contact',
		args542,
		responseBillTo1693,
		{
			path: '/object-query/contacts/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryCreditMemos': operation(
		'objectQueries.queryCreditMemos',
		'read',
		'List credit memos',
		args547,
		responseQueryCreditMemosResult1720,
		{
			path: '/object-query/credit-memos',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryCreditMemoByKey': operation(
		'objectQueries.queryCreditMemoByKey',
		'read',
		'Retrieve a credit memo',
		args548,
		responseDataItem1719,
		{
			path: '/object-query/credit-memos/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryCreditMemoApplications': operation(
		'objectQueries.queryCreditMemoApplications',
		'read',
		'List credit memo applications',
		args549,
		responseQueryCreditMemoApplicationsResult1722,
		{
			path: '/object-query/credit-memo-applications',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryCreditMemoApplicationByKey': operation(
		'objectQueries.queryCreditMemoApplicationByKey',
		'read',
		'Retrieve a credit memo application',
		args550,
		responseDataItem1721,
		{
			path: '/object-query/credit-memo-applications/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryCreditMemoItems': operation(
		'objectQueries.queryCreditMemoItems',
		'read',
		'List credit memo items',
		args551,
		responseQueryCreditMemoItemsResult1730,
		{
			path: '/object-query/credit-memo-items',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryCreditMemoItemByKey': operation(
		'objectQueries.queryCreditMemoItemByKey',
		'read',
		'Retrieve a credit memo item',
		args552,
		responseDataItem1729,
		{
			path: '/object-query/credit-memo-items/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryDailyConsumptionSummaries': operation(
		'objectQueries.queryDailyConsumptionSummaries',
		'read',
		'List daily consumption summaries',
		args541,
		responseQueryDailyConsumptionSummariesResult1732,
		{
			path: '/object-query/daily-consumption-summaries',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryDailyConsumptionSummaryByKey': operation(
		'objectQueries.queryDailyConsumptionSummaryByKey',
		'read',
		'Retrieve a daily consumption summary',
		args542,
		responseDataItem1731,
		{
			path: '/object-query/daily-consumption-summaries/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryDebitMemos': operation(
		'objectQueries.queryDebitMemos',
		'read',
		'List debit memos',
		args555,
		responseQueryDebitMemosResult1736,
		{
			path: '/object-query/debit-memos',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryDebitMemoByKey': operation(
		'objectQueries.queryDebitMemoByKey',
		'read',
		'Retrieve a debit memo',
		args556,
		responseDataItem1735,
		{
			path: '/object-query/debit-memos/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryDebitMemoItems': operation(
		'objectQueries.queryDebitMemoItems',
		'read',
		'List debit memo items',
		args557,
		responseQueryDebitMemoItemsResult1740,
		{
			path: '/object-query/debit-memo-items',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryDebitMemoItemByKey': operation(
		'objectQueries.queryDebitMemoItemByKey',
		'read',
		'Retrieve a debit memo item',
		args558,
		responseDataItem1739,
		{
			path: '/object-query/debit-memo-items/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryDeliveryAdjustments': operation(
		'objectQueries.queryDeliveryAdjustments',
		'read',
		'List delivery adjustments',
		args559,
		responseQueryDeliveryAdjustmentsResult1742,
		{
			path: '/object-query/delivery-adjustments',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryDeliveryAdjustmentByKey': operation(
		'objectQueries.queryDeliveryAdjustmentByKey',
		'read',
		'Retrieve a delivery adjustment',
		args560,
		responseDataItem1741,
		{
			path: '/object-query/delivery-adjustments/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryFulfillments': operation(
		'objectQueries.queryFulfillments',
		'read',
		'List fulfillments',
		args559,
		responseQueryFulfillmentsResult1744,
		{
			path: '/object-query/fulfillments',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryFulfillmentByKey': operation(
		'objectQueries.queryFulfillmentByKey',
		'read',
		'Retrieve a fulfillment',
		args560,
		responseDataItem1743,
		{
			path: '/object-query/fulfillments/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryInvoices': operation(
		'objectQueries.queryInvoices',
		'read',
		'List invoices',
		args563,
		responseQueryInvoicesResult1748,
		{
			path: '/object-query/invoices',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryInvoiceByKey': operation(
		'objectQueries.queryInvoiceByKey',
		'read',
		'Retrieve an invoice',
		args564,
		responseDataItem1747,
		{
			path: '/object-query/invoices/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryInvoiceItems': operation(
		'objectQueries.queryInvoiceItems',
		'read',
		'List invoice items',
		args565,
		responseQueryInvoiceItemsResult1753,
		{
			path: '/object-query/invoice-items',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryInvoiceItemByKey': operation(
		'objectQueries.queryInvoiceItemByKey',
		'read',
		'Retrieve an invoice item',
		args566,
		responseDataItem1752,
		{
			path: '/object-query/invoice-items/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryInvoiceSchedules': operation(
		'objectQueries.queryInvoiceSchedules',
		'read',
		'List invoice schedules',
		args567,
		responseQueryInvoiceSchedulesResult1758,
		{
			path: '/object-query/invoice-schedules',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryInvoiceScheduleByKey': operation(
		'objectQueries.queryInvoiceScheduleByKey',
		'read',
		'Retrieve an invoice schedule',
		args568,
		responseDataItem1757,
		{
			path: '/object-query/invoice-schedules/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryOrderActions': operation(
		'objectQueries.queryOrderActions',
		'read',
		'List order actions',
		args569,
		responseQueryOrderActionsResult1764,
		{
			path: '/object-query/order-actions',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryOrderActionByKey': operation(
		'objectQueries.queryOrderActionByKey',
		'read',
		'Retrieve an order action',
		args570,
		responseDataItem1763,
		{
			path: '/object-query/order-actions/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryOrderLineItems': operation(
		'objectQueries.queryOrderLineItems',
		'read',
		'List order line items',
		args571,
		responseQueryOrderLineItemsResult1767,
		{
			path: '/object-query/order-line-items',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryOrderLineItemByKey': operation(
		'objectQueries.queryOrderLineItemByKey',
		'read',
		'Retrieve an order line item',
		args572,
		responseDataItem1766,
		{
			path: '/object-query/order-line-items/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryOrders': operation(
		'objectQueries.queryOrders',
		'read',
		'List orders',
		args573,
		responseQueryOrdersResult1769,
		{
			path: '/object-query/orders',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryOrdersByKey': operation(
		'objectQueries.queryOrdersByKey',
		'read',
		'Retrieve an order',
		args574,
		responseOrder1762,
		{
			path: '/object-query/orders/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPayments': operation(
		'objectQueries.queryPayments',
		'read',
		'List payments',
		args575,
		responseQueryPaymentsResult1773,
		{
			path: '/object-query/payments',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentByKey': operation(
		'objectQueries.queryPaymentByKey',
		'read',
		'Retrieve a payment',
		args576,
		responseDataItem1772,
		{
			path: '/object-query/payments/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentApplications': operation(
		'objectQueries.queryPaymentApplications',
		'read',
		'List payment applications',
		args577,
		responseQueryPaymentApplicationsResult1774,
		{
			path: '/object-query/payment-applications',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentApplicationByKey': operation(
		'objectQueries.queryPaymentApplicationByKey',
		'read',
		'Retrieve a payment application',
		args578,
		responsePaymentApplicationsItem1771,
		{
			path: '/object-query/payment-applications/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentMethods': operation(
		'objectQueries.queryPaymentMethods',
		'read',
		'List payment methods',
		args579,
		responseQueryPaymentMethodsResult1776,
		{
			path: '/object-query/payment-methods',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentMethodByKey': operation(
		'objectQueries.queryPaymentMethodByKey',
		'read',
		'Retrieve a payment method',
		args580,
		responseDataItem1775,
		{
			path: '/object-query/payment-methods/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentMethodSnapshots': operation(
		'objectQueries.queryPaymentMethodSnapshots',
		'read',
		'List payment method snapshots',
		args581,
		responseQueryPaymentMethodSnapshotsResult1778,
		{
			path: '/object-query/payment-method-snapshots',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentMethodSnapshotByKey': operation(
		'objectQueries.queryPaymentMethodSnapshotByKey',
		'read',
		'Retrieve a payment method snapshot',
		args542,
		responseDataItem1777,
		{
			path: '/object-query/payment-method-snapshots/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentRuns': operation(
		'objectQueries.queryPaymentRuns',
		'read',
		'List payment runs',
		args541,
		responseQueryPaymentRunsResult1780,
		{
			path: '/object-query/payment-runs',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentRunByKey': operation(
		'objectQueries.queryPaymentRunByKey',
		'read',
		'Retrieve a payment run',
		args542,
		responseDataItem1779,
		{
			path: '/object-query/payment-runs/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentSchedules': operation(
		'objectQueries.queryPaymentSchedules',
		'read',
		'List payment schedules',
		args541,
		responseQueryPaymentSchedulesResult1782,
		{
			path: '/object-query/payment-schedules',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentScheduleByKey': operation(
		'objectQueries.queryPaymentScheduleByKey',
		'read',
		'Retrieve a payment schedule',
		args542,
		responseDataItem1781,
		{
			path: '/object-query/payment-schedules/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentScheduleItems': operation(
		'objectQueries.queryPaymentScheduleItems',
		'read',
		'List payment schedule items',
		args587,
		responseQueryPaymentScheduleItemsResult1785,
		{
			path: '/object-query/payment-schedule-items',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPaymentScheduleItemByKey': operation(
		'objectQueries.queryPaymentScheduleItemByKey',
		'read',
		'Retrieve a payment schedule item',
		args588,
		responseDataItem1784,
		{
			path: '/object-query/payment-schedule-items/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPrepaidBalances': operation(
		'objectQueries.queryPrepaidBalances',
		'read',
		'List prepaid balances',
		args589,
		responseQueryPrepaidBalancesResult1787,
		{
			path: '/object-query/prepaid-balances',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPrepaidBalanceByKey': operation(
		'objectQueries.queryPrepaidBalanceByKey',
		'read',
		'Retrieve a prepaid balance',
		args590,
		responseDataItem1786,
		{
			path: '/object-query/prepaid-balances/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPrepaidBalanceFunds': operation(
		'objectQueries.queryPrepaidBalanceFunds',
		'read',
		'List prepaid balance funds',
		args591,
		responseQueryPrepaidBalanceFundsResult1793,
		{
			path: '/object-query/prepaid-balance-funds',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPrepaidBalanceFundByKey': operation(
		'objectQueries.queryPrepaidBalanceFundByKey',
		'read',
		'Retrieve a prepaid balance fund',
		args592,
		responseDataItem1792,
		{
			path: '/object-query/prepaid-balance-funds/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPrepaidBalanceTransactions': operation(
		'objectQueries.queryPrepaidBalanceTransactions',
		'read',
		'List prepaid balance transactions',
		args593,
		responseQueryPrepaidBalanceTransactionsResult1797,
		{
			path: '/object-query/prepaid-balance-transactions',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryPrepaidBalanceTransactionByKey': operation(
		'objectQueries.queryPrepaidBalanceTransactionByKey',
		'read',
		'Retrieve a prepaid balance transaction',
		args594,
		responseDataItem1796,
		{
			path: '/object-query/prepaid-balance-transactions/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProcessedUsages': operation(
		'objectQueries.queryProcessedUsages',
		'read',
		'List processed usage records',
		args595,
		responseQueryProcessedUsagesResult1799,
		{
			path: '/object-query/processed-usages',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProcessedUsageByKey': operation(
		'objectQueries.queryProcessedUsageByKey',
		'read',
		'Retrieve a processed usage record',
		args596,
		responseDataItem1798,
		{
			path: '/object-query/processed-usages/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProducts': operation(
		'objectQueries.queryProducts',
		'read',
		'List products',
		args597,
		responseQueryProductsResult1804,
		{
			path: '/object-query/products',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProductByKey': operation(
		'objectQueries.queryProductByKey',
		'read',
		'Retrieve a product',
		args598,
		responseDataItem1803,
		{
			path: '/object-query/products/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProductRatePlans': operation(
		'objectQueries.queryProductRatePlans',
		'read',
		'List product rate plans',
		args599,
		responseQueryProductRatePlansResult1812,
		{
			path: '/object-query/product-rate-plans',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProductRatePlanByKey': operation(
		'objectQueries.queryProductRatePlanByKey',
		'read',
		'Retrieve a product rate plan',
		args600,
		responseDataItem1811,
		{
			path: '/object-query/product-rate-plans/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProductRatePlanCharges': operation(
		'objectQueries.queryProductRatePlanCharges',
		'read',
		'List product rate plan charges',
		args601,
		responseQueryProductRatePlanChargesResult1816,
		{
			path: '/object-query/product-rate-plan-charges',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProductRatePlanChargeByKey': operation(
		'objectQueries.queryProductRatePlanChargeByKey',
		'read',
		'Retrieve a product rate plan charge',
		args602,
		responseDataItem1815,
		{
			path: '/object-query/product-rate-plan-charges/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProductRatePlanChargeTiers': operation(
		'objectQueries.queryProductRatePlanChargeTiers',
		'read',
		'List product rate plan charge tiers',
		args603,
		responseQueryProductRatePlanChargeTiersResult1818,
		{
			path: '/object-query/product-rate-plan-charge-tiers',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryProductRatePlanChargeTierByKey': operation(
		'objectQueries.queryProductRatePlanChargeTierByKey',
		'read',
		'Retrieve a product rate plan charge tier',
		args604,
		responseDataItem1817,
		{
			path: '/object-query/product-rate-plan-charge-tiers/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRamps': operation(
		'objectQueries.queryRamps',
		'read',
		'List ramps',
		args559,
		responseQueryRampsResult1820,
		{
			path: '/object-query/ramps',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRampByKey': operation(
		'objectQueries.queryRampByKey',
		'read',
		'Retrieve a ramp',
		args560,
		responseDataItem1819,
		{
			path: '/object-query/ramps/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatePlans': operation(
		'objectQueries.queryRatePlans',
		'read',
		'List rate plans',
		args607,
		responseQueryRatePlansResult1823,
		{
			path: '/object-query/rate-plans',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatePlanByKey': operation(
		'objectQueries.queryRatePlanByKey',
		'read',
		'Retrieve a rate plan',
		args608,
		responseDataItem1822,
		{
			path: '/object-query/rate-plans/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatePlanCharges': operation(
		'objectQueries.queryRatePlanCharges',
		'read',
		'List rate plan charges',
		args609,
		responseQueryRatePlanChargesResult1827,
		{
			path: '/object-query/rate-plan-charges',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatePlanChargeByKey': operation(
		'objectQueries.queryRatePlanChargeByKey',
		'read',
		'Retrieve a rate plan charge',
		args610,
		responseDataItem1826,
		{
			path: '/object-query/rate-plan-charges/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatePlanChargeTiers': operation(
		'objectQueries.queryRatePlanChargeTiers',
		'read',
		'List rate plan charge tiers',
		args611,
		responseQueryRatePlanChargeTiersResult1829,
		{
			path: '/object-query/rate-plan-charge-tiers',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatePlanChargeTierByKey': operation(
		'objectQueries.queryRatePlanChargeTierByKey',
		'read',
		'Retrieve a rate plan charge tier',
		args612,
		responseDataItem1828,
		{
			path: '/object-query/rate-plan-charge-tiers/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatingResults': operation(
		'objectQueries.queryRatingResults',
		'read',
		'List rating results',
		args613,
		responseQueryRatingResultsResult1832,
		{
			path: '/object-query/rating-results',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatingResultByKey': operation(
		'objectQueries.queryRatingResultByKey',
		'read',
		'Retrieve a rating result',
		args614,
		responseDataItem1831,
		{
			path: '/object-query/rating-results/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRefunds': operation(
		'objectQueries.queryRefunds',
		'read',
		'List refunds',
		args615,
		responseQueryRefundsResult1836,
		{
			path: '/object-query/refunds',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRefundByKey': operation(
		'objectQueries.queryRefundByKey',
		'read',
		'Retrieve a refund',
		args616,
		responseDataItem1835,
		{
			path: '/object-query/refunds/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRefundApplications': operation(
		'objectQueries.queryRefundApplications',
		'read',
		'List refund applications',
		args617,
		responseQueryRefundApplicationsResult1840,
		{
			path: '/object-query/refund-applications',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRefundApplicationByKey': operation(
		'objectQueries.queryRefundApplicationByKey',
		'read',
		'Retrieve a refund application',
		args618,
		responseDataItem1839,
		{
			path: '/object-query/refund-applications/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRefundApplicationItems': operation(
		'objectQueries.queryRefundApplicationItems',
		'read',
		'List refund application items',
		args619,
		responseQueryRefundApplicationItemsResult1842,
		{
			path: '/object-query/refund-application-items',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRefundApplicationItemByKey': operation(
		'objectQueries.queryRefundApplicationItemByKey',
		'read',
		'Retrieve a refund application item',
		args620,
		responseDataItem1841,
		{
			path: '/object-query/refund-application-items/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.getSummaryStatementRuns': operation(
		'objectQueries.getSummaryStatementRuns',
		'read',
		'List summary statement runs',
		args621,
		responseGetSummaryStatementRunsResult1846,
		{
			path: '/object-query/summarystatementruns',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.getSummaryStatementRun': operation(
		'objectQueries.getSummaryStatementRun',
		'read',
		'Retrieve a summary statement run',
		args622,
		responseGetSummaryStatementRunsResult1846,
		{
			path: '/object-query/summarystatementruns/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.getSummaryStatements': operation(
		'objectQueries.getSummaryStatements',
		'read',
		'List summary statements',
		args623,
		responseGetSummaryStatementsResult1849,
		{
			path: '/object-query/summarystatements',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.getSummaryStatement': operation(
		'objectQueries.getSummaryStatement',
		'read',
		'Retrieve a summary statement',
		args624,
		responseGetSummaryStatementsResult1849,
		{
			path: '/object-query/summarystatements/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.querySubscriptions': operation(
		'objectQueries.querySubscriptions',
		'read',
		'List subscriptions',
		args625,
		responseQuerySubscriptionsResult1853,
		{
			path: '/object-query/subscriptions',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.querySubscriptionByKey': operation(
		'objectQueries.querySubscriptionByKey',
		'read',
		'Retrieve a subscription',
		args626,
		responseDataItem1852,
		{
			path: '/object-query/subscriptions/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryTaxationItems': operation(
		'objectQueries.queryTaxationItems',
		'read',
		'List taxation items',
		args541,
		responseQueryTaxationItemsResult1854,
		{
			path: '/object-query/taxation-items',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryTaxationItemByKey': operation(
		'objectQueries.queryTaxationItemByKey',
		'read',
		'Retrieve a taxation item',
		args542,
		responseTaxationItemsItem1750,
		{
			path: '/object-query/taxation-items/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryUsages': operation(
		'objectQueries.queryUsages',
		'read',
		'List usage records',
		args579,
		responseQueryUsagesResult1856,
		{
			path: '/object-query/usages',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryUsageByKey': operation(
		'objectQueries.queryUsageByKey',
		'read',
		'Retrieve a usage record',
		args580,
		responseDataItem1855,
		{
			path: '/object-query/usages/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryValidityPeriodSummarys': operation(
		'objectQueries.queryValidityPeriodSummarys',
		'read',
		'List validity period summaries',
		args631,
		responseQueryValidityPeriodSummarysResult1858,
		{
			path: '/object-query/validity-period-summaries',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryValidityPeriodSummaryByKey': operation(
		'objectQueries.queryValidityPeriodSummaryByKey',
		'read',
		'Retrieve a validity period summary',
		args632,
		responseDataItem1857,
		{
			path: '/object-query/validity-period-summaries/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryCustomObjects': operation(
		'objectQueries.queryCustomObjects',
		'read',
		'List custom object records',
		args633,
		responseQueryCustomObjectsResult1859,
		{
			path: '/object-query/{custom-object-name}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'custom-object-name': ['path', 'custom-object-name'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryCustomObjectBykey': operation(
		'objectQueries.queryCustomObjectBykey',
		'read',
		'Retrieve a custom object record',
		args634,
		result634,
		{
			path: '/object-query/{custom-object-name}/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				'custom-object-name': ['path', 'custom-object-name'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryContactSnapshots': operation(
		'objectQueries.queryContactSnapshots',
		'read',
		'List contact snapshots',
		args541,
		responseQueryContactSnapshotsResult1860,
		{
			path: '/object-query/contact-snapshots',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryContactSnapshotByKey': operation(
		'objectQueries.queryContactSnapshotByKey',
		'read',
		'Retrieve a contact snapshot',
		args542,
		responseBillToContactSnapshot1718,
		{
			path: '/object-query/contact-snapshots/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Version': ['header', 'Zuora-Version'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatingDetails': operation(
		'objectQueries.queryRatingDetails',
		'read',
		'List rating details',
		args559,
		responseQueryRatingDetailsResult1862,
		{
			path: '/object-query/rating-details',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'objectQueries.queryRatingDetailByKey': operation(
		'objectQueries.queryRatingDetailByKey',
		'read',
		'Retrieve a rating detail',
		args560,
		responseDataItem1861,
		{
			path: '/object-query/rating-details/{key}',
			method: 'GET',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				key: ['path', 'key'],
				pageSize: ['query', 'pageSize'],
				cursor: ['query', 'cursor'],
				'sort[]': ['query', 'sort[]'],
				'expand[]': ['query', 'expand[]'],
				'filter[]': ['query', 'filter[]'],
				'fields[]': ['query', 'fields[]'],
				includeNullFields: ['query', 'includeNullFields'],
			},
		},
	),
	'dataQueries.getDataQueryJobs': operation(
		'dataQueries.getDataQueryJobs',
		'read',
		'List data query jobs',
		args639,
		responseGetDataQueryJobsResult1866,
		{
			path: '/query/jobs',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				queryStatus: ['query', 'queryStatus'],
				pageSize: ['query', 'pageSize'],
			},
		},
	),
	'dataQueries.postDataQueryJob': operation(
		'dataQueries.postDataQueryJob',
		'destructive',
		'Submit a data query',
		args640,
		responsePostDataQueryJobResult1868,
		{
			path: '/query/jobs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'dataQueries.deleteDataQueryJob': operation(
		'dataQueries.deleteDataQueryJob',
		'destructive',
		'Cancel a data query job',
		args641,
		responseDeleteDataQueryJobResult1870,
		{
			path: '/query/jobs/{job-id}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'job-id': ['path', 'job-id'],
			},
		},
	),
	'dataQueries.getDataQueryJob': operation(
		'dataQueries.getDataQueryJob',
		'read',
		'Retrieve a data query job',
		args642,
		responsePostDataQueryJobResult1868,
		{
			path: '/query/jobs/{job-id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'job-id': ['path', 'job-id'],
			},
		},
	),
	'aggregateQueries.postBatchQueryJob': operation(
		'aggregateQueries.postBatchQueryJob',
		'destructive',
		'Submit an aggregate query job',
		args643,
		responsePostBatchQueryJobResult1878,
		{
			path: '/v1/batch-query',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'aggregateQueries.getLastBatchQueryJob': operation(
		'aggregateQueries.getLastBatchQueryJob',
		'read',
		'Retrieve the last completed aggregate query job',
		args644,
		responseGetLastBatchQueryJobResult1880,
		{
			path: '/v1/batch-query/jobs/partner/{partner}/project/{project}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				partner: ['path', 'partner'],
				project: ['path', 'project'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'aggregateQueries.deleteBatchQueryJob': operation(
		'aggregateQueries.deleteBatchQueryJob',
		'destructive',
		'Cancel a running aggregate query job',
		args645,
		responseDeleteBatchQueryJobResult1882,
		{
			path: '/v1/batch-query/jobs/{jobid}',
			method: 'DELETE',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				jobid: ['path', 'jobid'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'aggregateQueries.getBatchQueryJob': operation(
		'aggregateQueries.getBatchQueryJob',
		'read',
		'Retrieve an aggregate query job',
		args645,
		responseGetLastBatchQueryJobResult1880,
		{
			path: '/v1/batch-query/jobs/{jobid}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				jobid: ['path', 'jobid'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'bulkData.createBulkJob': operation(
		'bulkData.createBulkJob',
		'destructive',
		'Create a bulk job',
		args647,
		responseCreateBulkJobResult1888,
		{
			path: '/bulk-data/bulk-jobs',
			method: 'POST',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
			},
		},
	),
	'bulkData.submitBulkJob': operation(
		'bulkData.submitBulkJob',
		'destructive',
		'Submit a bulk job',
		args469,
		responseCreateBulkJobResult1888,
		{
			path: '/bulk-data/bulk-jobs/{id}/submissions',
			method: 'POST',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
		},
	),
	'bulkData.getBulkJobSummary': operation(
		'bulkData.getBulkJobSummary',
		'read',
		'Retrieve the summary of a bulk job',
		args649,
		responseGetBulkJobSummaryResult1889,
		{
			path: '/bulk-data/bulk-jobs/{id}/summary',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
		},
	),
	'bulkData.cancelBulkJob': operation(
		'bulkData.cancelBulkJob',
		'destructive',
		'Cancel a bulk job',
		args649,
		responseCancelBulkJobResult1890,
		{
			path: '/bulk-data/bulk-jobs/{id}/cancellations',
			method: 'POST',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
		},
	),
	'bulkData.deleteAbortJob': operation(
		'bulkData.deleteAbortJob',
		'destructive',
		'Abort a bulk job',
		args649,
		responseCancelBulkJobResult1890,
		{
			path: '/bulk-data/bulk-jobs/{id}/aborts',
			method: 'POST',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
		},
	),
	'bulkData.getBulkJobSummaries': operation(
		'bulkData.getBulkJobSummaries',
		'read',
		'List job summaries for bulk jobs',
		args652,
		responseGetBulkJobSummariesResult1892,
		{
			path: '/bulk-data/bulk-jobs/summaries',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				status: ['query', 'status'],
			},
		},
	),
	'bulkData.getMappingsForJob': operation(
		'bulkData.getMappingsForJob',
		'read',
		'List mappings for a bulk job',
		args649,
		responseGetMappingsForJobResult1894,
		{
			path: '/bulk-data/bulk-jobs/{id}/mappings',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				id: ['path', 'id'],
			},
		},
	),
	'dataLabeling.postDataLabelingJob': operation(
		'dataLabeling.postDataLabelingJob',
		'destructive',
		'Submit a data labeling job',
		args654,
		responsePostDataLabelingJobResult1896,
		{
			path: '/v1/multi-organizations/data-labeling-job',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataLabeling.getDataLabelingJob': operation(
		'dataLabeling.getDataLabelingJob',
		'read',
		'Retrieve a data labeling job',
		args655,
		responseGetDataLabelingJobResult1898,
		{
			path: '/v1/multi-organizations/data-labeling-job/{job-id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'job-id': ['path', 'job-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'regenerate.postRegenerateBookingTransaction': operation(
		'regenerate.postRegenerateBookingTransaction',
		'destructive',
		'Regenerate booking transactions',
		args656,
		responsePostRegenerateBookingTransactionResult1900,
		{
			path: '/v1/uno-regenerate/booking-transaction',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				onlyReSend: ['query', 'onlyReSend'],
				reMigrate: ['query', 'reMigrate'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'regenerate.postRegenerateBillingTransaction': operation(
		'regenerate.postRegenerateBillingTransaction',
		'destructive',
		'Regenerate billing transactions',
		args657,
		responsePostRegenerateBookingTransactionResult1900,
		{
			path: '/v1/uno-regenerate/billing-transaction',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				onlyReSend: ['query', 'onlyReSend'],
				reMigrate: ['query', 'reMigrate'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'regenerate.postCreateRevRecEvents': operation(
		'regenerate.postCreateRevRecEvents',
		'destructive',
		'Regenerate revenue recognition events transactions for Delivery Schedule',
		args658,
		result36,
		{
			path: '/v1/uno-regenerate/rev-rec-events',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				subscriptionNumber: ['query', 'subscriptionNumber'],
				mode: ['query', 'mode'],
				forRevenueRecollect: ['query', 'forRevenueRecollect'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'regenerate.postGenerateRevRecEventsForDailyConsumption': operation(
		'regenerate.postGenerateRevRecEventsForDailyConsumption',
		'destructive',
		'Regenerate revenue recognition events transactions for Daily Consumption',
		args659,
		result36,
		{
			path: '/v1/uno-regenerate/rev-rec-events/daily-consumption',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				forRevenueRecollect: ['query', 'forRevenueRecollect'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.postCreateBookingDateBackfillJob': operation(
		'dataBackfill.postCreateBookingDateBackfillJob',
		'destructive',
		'Create a booking date backfill job',
		args660,
		responsePostCreateBookingDateBackfillJobResult1904,
		{
			path: '/v1/uno/data-backfill/bookingdate/jobs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.getListBookingDateBackfillJobs': operation(
		'dataBackfill.getListBookingDateBackfillJobs',
		'read',
		'List all booking date backfill jobs',
		args661,
		responseGetListBookingDateBackfillJobsResult1907,
		{
			path: '/v1/uno/data-backfill/bookingdate/jobs',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.getBookingDateBackfillJobById': operation(
		'dataBackfill.getBookingDateBackfillJobById',
		'read',
		'Retrieve a booking date backfill job',
		args662,
		responseGetBookingDateBackfillJobByIdResult1908,
		{
			path: '/v1/uno/data-backfill/bookingdate/jobs/{jobId}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.putStopBookingDateBackfillJobById': operation(
		'dataBackfill.putStopBookingDateBackfillJobById',
		'destructive',
		'Stop a booking date backfill job',
		args663,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/uno/data-backfill/bookingdate/jobs/{jobId}',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.getDataBackfillJobById': operation(
		'dataBackfill.getDataBackfillJobById',
		'read',
		'Retrieve a data backfill job',
		args662,
		responseGetDataBackfillJobByIdResult1912,
		{
			path: '/v1/uno/data-backfill/jobs/{jobId}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.putStopDataBackfillJobById': operation(
		'dataBackfill.putStopDataBackfillJobById',
		'destructive',
		'Stop a data backfill job',
		args663,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/uno/data-backfill/jobs/{jobId}',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.getListDataBackfillJobs': operation(
		'dataBackfill.getListDataBackfillJobs',
		'read',
		'List all data backfill jobs',
		args666,
		responseGetListDataBackfillJobsResult1913,
		{
			path: '/v1/uno/data-backfill/listjobs',
			method: 'GET',
			fields: { 'Zuora-Version': ['header', 'Zuora-Version'] },
		},
	),
	'dataBackfill.getListAutoBackfillJob': operation(
		'dataBackfill.getListAutoBackfillJob',
		'read',
		'List all auto backfill jobs',
		args661,
		responseGetListBookingDateBackfillJobsResult1907,
		{
			path: '/v1/uno/data-backfill/propagation/jobs',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.postCreateAutoBackfillJob': operation(
		'dataBackfill.postCreateAutoBackfillJob',
		'destructive',
		'Create an auto backfill job',
		args668,
		responsePostCreateBookingDateBackfillJobResult1904,
		{
			path: '/v1/uno/data-backfill/propagation/jobs',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.getAutoBackfillJobById': operation(
		'dataBackfill.getAutoBackfillJobById',
		'read',
		'Retrieve an auto backfill job',
		args662,
		responseGetBookingDateBackfillJobByIdResult1908,
		{
			path: '/v1/uno/data-backfill/propagation/jobs/{jobId}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'dataBackfill.putStopAutoBackfillJobById': operation(
		'dataBackfill.putStopAutoBackfillJobById',
		'destructive',
		'Stop an auto backfill job',
		args663,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/uno/data-backfill/propagation/jobs/{jobId}',
			method: 'PUT',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				jobId: ['path', 'jobId'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'actions.actionPostcreate': operation(
		'actions.actionPostcreate',
		'destructive',
		'Create',
		args671,
		responseActionPostcreateResult1916,
		{
			path: '/v1/action/create',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'actions.actionPostdelete': operation(
		'actions.actionPostdelete',
		'destructive',
		'Delete',
		args672,
		responseInvoices1069,
		{
			path: '/v1/action/delete',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'actions.actionPostquery': operation(
		'actions.actionPostquery',
		'destructive',
		'Query',
		args673,
		responseActionPostqueryResult1918,
		{
			path: '/v1/action/query',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'actions.actionPostqueryMore': operation(
		'actions.actionPostqueryMore',
		'destructive',
		'QueryMore',
		args674,
		responseActionPostqueryResult1918,
		{
			path: '/v1/action/queryMore',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'actions.actionPostupdate': operation(
		'actions.actionPostupdate',
		'destructive',
		'Update',
		args675,
		responseActionPostcreateResult1916,
		{
			path: '/v1/action/update',
			method: 'POST',
			fields: {
				'Idempotency-Key': ['header', 'Idempotency-Key'],
				rejectUnknownFields: ['query', 'rejectUnknownFields'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'X-Zuora-WSDL-Version': ['header', 'X-Zuora-WSDL-Version'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'files.putFiles': operation(
		'files.putFiles',
		'destructive',
		'Restore a file',
		args676,
		responsePutFilesResult1923,
		{
			path: '/v1/files/{file-id}/restore',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'file-id': ['path', 'file-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'files.getFileStatus': operation(
		'files.getFileStatus',
		'read',
		'Retrieve file status',
		args676,
		responseGetFileStatusResult1924,
		{
			path: '/v1/files/{file-id}/status',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'file-id': ['path', 'file-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'imports.objectGetimport': operation(
		'imports.objectGetimport',
		'read',
		'CRUD: Retrieve an import',
		args34,
		responseObjectGetimportResult1925,
		{
			path: '/v1/object/import/{id}',
			method: 'GET',
			fields: {
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				fields: ['query', 'fields'],
				id: ['path', 'id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'customExchangeRates.getCustomExchangeRates': operation(
		'customExchangeRates.getCustomExchangeRates',
		'read',
		'List custom exchange rates by currency',
		args679,
		responseGetCustomExchangeRatesResult1927,
		{
			path: '/v1/custom-exchange-rates/{currency}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				currency: ['path', 'currency'],
				startDate: ['query', 'startDate'],
				endDate: ['query', 'endDate'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'attachments.deleteAttachments': operation(
		'attachments.deleteAttachments',
		'destructive',
		'Delete an attachment',
		args680,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/attachments/{attachment-id}',
			method: 'DELETE',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'attachment-id': ['path', 'attachment-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'attachments.getAttachments': operation(
		'attachments.getAttachments',
		'read',
		'Retrieve an attachment',
		args680,
		responseGetAttachmentsResult1928,
		{
			path: '/v1/attachments/{attachment-id}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'attachment-id': ['path', 'attachment-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'attachments.putAttachments': operation(
		'attachments.putAttachments',
		'destructive',
		'Update an attachment',
		args682,
		responseDeleteCatalogGroupResult14,
		{
			path: '/v1/attachments/{attachment-id}',
			method: 'PUT',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				'attachment-id': ['path', 'attachment-id'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'attachments.getAttachmentsList': operation(
		'attachments.getAttachmentsList',
		'read',
		'List attachments by object type and key',
		args683,
		responseGetAttachmentsListResult1931,
		{
			path: '/v1/attachments/{object-type}/{object-key}',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				page: ['query', 'page'],
				pageSize: ['query', 'pageSize'],
				'object-type': ['path', 'object-type'],
				'object-key': ['path', 'object-key'],
				'Zuora-Version': ['header', 'Zuora-Version'],
			},
		},
	),
	'metadata.listMetadataObjects': operation(
		'metadata.listMetadataObjects',
		'read',
		'List available metadata objects',
		args684,
		result684,
		{
			path: '/object-metadata',
			method: 'GET',
			fields: {
				'Zuora-Track-Id': ['header', 'Zuora-Track-Id'],
				'Zuora-Entity-Ids': ['header', 'Zuora-Entity-Ids'],
				'Zuora-Org-Ids': ['header', 'Zuora-Org-Ids'],
				context: ['query', 'context'],
			},
		},
	),
} as const;
export const zuoraEndpoints: {
	products: {
		objectPostproduct: Operations['products.objectPostproduct']['endpoint'];
		objectGetproduct: Operations['products.objectGetproduct']['endpoint'];
		objectPutproduct: Operations['products.objectPutproduct']['endpoint'];
		objectDeleteproduct: Operations['products.objectDeleteproduct']['endpoint'];
	};
	catalog: {
		getCatalog: Operations['catalog.getCatalog']['endpoint'];
		getProduct: Operations['catalog.getProduct']['endpoint'];
	};
	catalogGroups: {
		postCreateCatalogGroup: Operations['catalogGroups.postCreateCatalogGroup']['endpoint'];
		getListAllCatalogGroups: Operations['catalogGroups.getListAllCatalogGroups']['endpoint'];
		getRetrieveCatalogGroup: Operations['catalogGroups.getRetrieveCatalogGroup']['endpoint'];
		putUpdateCatalogGroup: Operations['catalogGroups.putUpdateCatalogGroup']['endpoint'];
		deleteCatalogGroup: Operations['catalogGroups.deleteCatalogGroup']['endpoint'];
	};
	productRatePlans: {
		getProductRatePlans: Operations['productRatePlans.getProductRatePlans']['endpoint'];
		getProductRatePlan: Operations['productRatePlans.getProductRatePlan']['endpoint'];
		getProductRatePlansByExternalId: Operations['productRatePlans.getProductRatePlansByExternalId']['endpoint'];
		objectPostproductRatePlan: Operations['productRatePlans.objectPostproductRatePlan']['endpoint'];
		objectGetproductRatePlan: Operations['productRatePlans.objectGetproductRatePlan']['endpoint'];
		objectPutproductRatePlan: Operations['productRatePlans.objectPutproductRatePlan']['endpoint'];
		objectDeleteproductRatePlan: Operations['productRatePlans.objectDeleteproductRatePlan']['endpoint'];
	};
	productRatePlanDefinitions: {
		postCreateProductRatePlanDefinition: Operations['productRatePlanDefinitions.postCreateProductRatePlanDefinition']['endpoint'];
		getRetrieveProductRatePlanDefinitions: Operations['productRatePlanDefinitions.getRetrieveProductRatePlanDefinitions']['endpoint'];
		getRetrieveProductRatePlanDefinition: Operations['productRatePlanDefinitions.getRetrieveProductRatePlanDefinition']['endpoint'];
		deleteProductRatePlanDefnition: Operations['productRatePlanDefinitions.deleteProductRatePlanDefnition']['endpoint'];
	};
	productRatePlanCharges: {
		getRetrieveProductRatePlanCharge: Operations['productRatePlanCharges.getRetrieveProductRatePlanCharge']['endpoint'];
		objectPostproductRatePlanCharge: Operations['productRatePlanCharges.objectPostproductRatePlanCharge']['endpoint'];
		objectGetproductRatePlanCharge: Operations['productRatePlanCharges.objectGetproductRatePlanCharge']['endpoint'];
		objectPutproductRatePlanCharge: Operations['productRatePlanCharges.objectPutproductRatePlanCharge']['endpoint'];
		objectDeleteproductRatePlanCharge: Operations['productRatePlanCharges.objectDeleteproductRatePlanCharge']['endpoint'];
	};
	productChargeDefinitions: {
		postCreateProductChargeDefinition: Operations['productChargeDefinitions.postCreateProductChargeDefinition']['endpoint'];
		getRetrieveProductChargeDefinitions: Operations['productChargeDefinitions.getRetrieveProductChargeDefinitions']['endpoint'];
		postCreateProductChargeDefinitionBulk: Operations['productChargeDefinitions.postCreateProductChargeDefinitionBulk']['endpoint'];
		putUpdateProductChargeDefinitionBulk: Operations['productChargeDefinitions.putUpdateProductChargeDefinitionBulk']['endpoint'];
		getRetrieveProductChargeDefinition: Operations['productChargeDefinitions.getRetrieveProductChargeDefinition']['endpoint'];
		putUpdateProductChargeDefinition: Operations['productChargeDefinitions.putUpdateProductChargeDefinition']['endpoint'];
		deleteProductChargeDefnition: Operations['productChargeDefinitions.deleteProductChargeDefnition']['endpoint'];
	};
	productRatePlanChargeTiers: {
		objectGetproductRatePlanChargeTier: Operations['productRatePlanChargeTiers.objectGetproductRatePlanChargeTier']['endpoint'];
		objectPutproductRatePlanChargeTier: Operations['productRatePlanChargeTiers.objectPutproductRatePlanChargeTier']['endpoint'];
	};
	zuoraRevenueIntegration: {
		putRevProAccountingCodes: Operations['zuoraRevenueIntegration.putRevProAccountingCodes']['endpoint'];
	};
	commerce: {
		batchQueryAttributeMetadataForProductRatePlans: Operations['commerce.batchQueryAttributeMetadataForProductRatePlans']['endpoint'];
		createBillableMetric: Operations['commerce.createBillableMetric']['endpoint'];
		getBillableMetrics: Operations['commerce.getBillableMetrics']['endpoint'];
		getBillableMetric: Operations['commerce.getBillableMetric']['endpoint'];
		updateBillableMetric: Operations['commerce.updateBillableMetric']['endpoint'];
		deleteBillableMetric: Operations['commerce.deleteBillableMetric']['endpoint'];
		createFeature: Operations['commerce.createFeature']['endpoint'];
		getFeatures: Operations['commerce.getFeatures']['endpoint'];
		updateFeature: Operations['commerce.updateFeature']['endpoint'];
		searchFeatures: Operations['commerce.searchFeatures']['endpoint'];
		getFeature: Operations['commerce.getFeature']['endpoint'];
		deleteFeature: Operations['commerce.deleteFeature']['endpoint'];
		createProductRatePlanChargeWithDynamicPricing: Operations['commerce.createProductRatePlanChargeWithDynamicPricing']['endpoint'];
		updateProductRatePlanChargeWithDynamicPricing: Operations['commerce.updateProductRatePlanChargeWithDynamicPricing']['endpoint'];
		batchQueryProductRatePlanChargesWithDynamicPricing: Operations['commerce.batchQueryProductRatePlanChargesWithDynamicPricing']['endpoint'];
		queryProductRatePlanChargeWithDynamicPricing: Operations['commerce.queryProductRatePlanChargeWithDynamicPricing']['endpoint'];
		createProduct: Operations['commerce.createProduct']['endpoint'];
		updateProduct: Operations['commerce.updateProduct']['endpoint'];
		createPlan: Operations['commerce.createPlan']['endpoint'];
		updateProductRatePlan: Operations['commerce.updateProductRatePlan']['endpoint'];
		queryCommerceProductRatePlans: Operations['commerce.queryCommerceProductRatePlans']['endpoint'];
		queryCommercePlansList: Operations['commerce.queryCommercePlansList']['endpoint'];
		createEntitlementDefinition: Operations['commerce.createEntitlementDefinition']['endpoint'];
		updateEntitlementDefinition: Operations['commerce.updateEntitlementDefinition']['endpoint'];
		getEntitlementDefinition: Operations['commerce.getEntitlementDefinition']['endpoint'];
		getProductByKey: Operations['commerce.getProductByKey']['endpoint'];
		addProductFeature: Operations['commerce.addProductFeature']['endpoint'];
		queryLegacyProducts: Operations['commerce.queryLegacyProducts']['endpoint'];
		updateTier: Operations['commerce.updateTier']['endpoint'];
		queryPurchaseOptionsbyPrpid: Operations['commerce.queryPurchaseOptionsbyPrpid']['endpoint'];
		getEntitlementAuditEvents: Operations['commerce.getEntitlementAuditEvents']['endpoint'];
		authorizeEntitlementConsumption: Operations['commerce.authorizeEntitlementConsumption']['endpoint'];
		validateEntitlementsByTag: Operations['commerce.validateEntitlementsByTag']['endpoint'];
		validateEntitlementFeatures: Operations['commerce.validateEntitlementFeatures']['endpoint'];
		bulkGrantEntitlements: Operations['commerce.bulkGrantEntitlements']['endpoint'];
		bulkRevokeEntitlements: Operations['commerce.bulkRevokeEntitlements']['endpoint'];
		validateEntitlementAccess: Operations['commerce.validateEntitlementAccess']['endpoint'];
		createEntitlementGrants: Operations['commerce.createEntitlementGrants']['endpoint'];
		getEntitlementGrants: Operations['commerce.getEntitlementGrants']['endpoint'];
		getEntitlementGrant: Operations['commerce.getEntitlementGrant']['endpoint'];
		updateEntitlementGrant: Operations['commerce.updateEntitlementGrant']['endpoint'];
		updateEntitlementGrantState: Operations['commerce.updateEntitlementGrantState']['endpoint'];
	};
	accounts: {
		postAccount: Operations['accounts.postAccount']['endpoint'];
		deleteAccount: Operations['accounts.deleteAccount']['endpoint'];
		getAccount: Operations['accounts.getAccount']['endpoint'];
		putAccount: Operations['accounts.putAccount']['endpoint'];
		getAccountPaymentMethods: Operations['accounts.getAccountPaymentMethods']['endpoint'];
		getAccountPaymentMethodCascading: Operations['accounts.getAccountPaymentMethodCascading']['endpoint'];
		putAccountPaymentMethodCascading: Operations['accounts.putAccountPaymentMethodCascading']['endpoint'];
		getAcountDefaultPaymentMethod: Operations['accounts.getAcountDefaultPaymentMethod']['endpoint'];
		getAccountSummary: Operations['accounts.getAccountSummary']['endpoint'];
	};
	contacts: {
		postCreateContact: Operations['contacts.postCreateContact']['endpoint'];
		deleteContact: Operations['contacts.deleteContact']['endpoint'];
		getContact: Operations['contacts.getContact']['endpoint'];
		putContact: Operations['contacts.putContact']['endpoint'];
		transferContent: Operations['contacts.transferContent']['endpoint'];
		putScrubContact: Operations['contacts.putScrubContact']['endpoint'];
	};
	contactSnapshots: {
		getContactSnapshot: Operations['contactSnapshots.getContactSnapshot']['endpoint'];
	};
	signUp: { postSignUp: Operations['signUp.postSignUp']['endpoint'] };
	orders: {
		postPreviewOrder: Operations['orders.postPreviewOrder']['endpoint'];
		postPreviewOrderAsynchronously: Operations['orders.postPreviewOrderAsynchronously']['endpoint'];
		getAllOrders: Operations['orders.getAllOrders']['endpoint'];
		postOrder: Operations['orders.postOrder']['endpoint'];
		postCreateOrderAsynchronously: Operations['orders.postCreateOrderAsynchronously']['endpoint'];
		deleteOrder: Operations['orders.deleteOrder']['endpoint'];
		getOrder: Operations['orders.getOrder']['endpoint'];
		putOrder: Operations['orders.putOrder']['endpoint'];
		deleteOrderAsynchronously: Operations['orders.deleteOrderAsynchronously']['endpoint'];
		getJobStatusAndResponse: Operations['orders.getJobStatusAndResponse']['endpoint'];
		getOrdersBySubscriptionOwner: Operations['orders.getOrdersBySubscriptionOwner']['endpoint'];
		getOrdersBySubscriptionNumber: Operations['orders.getOrdersBySubscriptionNumber']['endpoint'];
		getOrdersByInvoiceOwner: Operations['orders.getOrdersByInvoiceOwner']['endpoint'];
		putUpdateOrderCustomFields: Operations['orders.putUpdateOrderCustomFields']['endpoint'];
		putUpdateSubscriptionCustomFields: Operations['orders.putUpdateSubscriptionCustomFields']['endpoint'];
		putOrderTriggerDates: Operations['orders.putOrderTriggerDates']['endpoint'];
		putOrderActivate: Operations['orders.putOrderActivate']['endpoint'];
		putOrderCancel: Operations['orders.putOrderCancel']['endpoint'];
		rescanCommitmentAccountAssociations: Operations['orders.rescanCommitmentAccountAssociations']['endpoint'];
		getOrderDeltaMetricsByOrderNumber: Operations['orders.getOrderDeltaMetricsByOrderNumber']['endpoint'];
		getPendingOrdersBySubscriptionNumber: Operations['orders.getPendingOrdersBySubscriptionNumber']['endpoint'];
	};
	orderActions: {
		putOrderActions: Operations['orderActions.putOrderActions']['endpoint'];
	};
	orderLineItems: {
		getOrderLineItem: Operations['orderLineItems.getOrderLineItem']['endpoint'];
		putOrderLineItem: Operations['orderLineItems.putOrderLineItem']['endpoint'];
		postOrderLineItems: Operations['orderLineItems.postOrderLineItems']['endpoint'];
	};
	fulfillments: {
		createFulfillment: Operations['fulfillments.createFulfillment']['endpoint'];
		deleteFulfillment: Operations['fulfillments.deleteFulfillment']['endpoint'];
		getFulfillment: Operations['fulfillments.getFulfillment']['endpoint'];
		putFulfillment: Operations['fulfillments.putFulfillment']['endpoint'];
		createFulfillmentItem: Operations['fulfillments.createFulfillmentItem']['endpoint'];
		deleteFulfillmentItem: Operations['fulfillments.deleteFulfillmentItem']['endpoint'];
		getFulfillmentItem: Operations['fulfillments.getFulfillmentItem']['endpoint'];
		putFulfillmentItem: Operations['fulfillments.putFulfillmentItem']['endpoint'];
	};
	ramps: {
		getRampByRampNumber: Operations['ramps.getRampByRampNumber']['endpoint'];
		getRampMetricsByRampNumber: Operations['ramps.getRampMetricsByRampNumber']['endpoint'];
		getRampsBySubscriptionKey: Operations['ramps.getRampsBySubscriptionKey']['endpoint'];
		getRampMetricsBySubscriptionKey: Operations['ramps.getRampMetricsBySubscriptionKey']['endpoint'];
		getRampMetricsByOrderNumber: Operations['ramps.getRampMetricsByOrderNumber']['endpoint'];
	};
	subscriptions: {
		postPreviewSubscription: Operations['subscriptions.postPreviewSubscription']['endpoint'];
		previewExistingSubscription: Operations['subscriptions.previewExistingSubscription']['endpoint'];
		postSubscription: Operations['subscriptions.postSubscription']['endpoint'];
		getSubscriptionsByAccount: Operations['subscriptions.getSubscriptionsByAccount']['endpoint'];
		getSubscriptionsByKey: Operations['subscriptions.getSubscriptionsByKey']['endpoint'];
		putSubscription: Operations['subscriptions.putSubscription']['endpoint'];
		getSubscriptionsByKeyAndVersion: Operations['subscriptions.getSubscriptionsByKeyAndVersion']['endpoint'];
		putRenewSubscription: Operations['subscriptions.putRenewSubscription']['endpoint'];
		putCancelSubscription: Operations['subscriptions.putCancelSubscription']['endpoint'];
		putResumeSubscription: Operations['subscriptions.putResumeSubscription']['endpoint'];
		putSuspendSubscription: Operations['subscriptions.putSuspendSubscription']['endpoint'];
		putDeleteSubscription: Operations['subscriptions.putDeleteSubscription']['endpoint'];
		putUpdateSubscriptionCustomFieldsOfAspecifiedVersion: Operations['subscriptions.putUpdateSubscriptionCustomFieldsOfAspecifiedVersion']['endpoint'];
		getMetricsBySubscriptionNumbers: Operations['subscriptions.getMetricsBySubscriptionNumbers']['endpoint'];
	};
	ratePlans: { getRatePlan: Operations['ratePlans.getRatePlan']['endpoint'] };
	omnichannelSubscriptions: {
		postOmnichannelSubscription: Operations['omnichannelSubscriptions.postOmnichannelSubscription']['endpoint'];
		getOmnichannelSubscription: Operations['omnichannelSubscriptions.getOmnichannelSubscription']['endpoint'];
		deleteOmnichannelSubscription: Operations['omnichannelSubscriptions.deleteOmnichannelSubscription']['endpoint'];
	};
	prepaidWithDrawdown: {
		postReverseRollover: Operations['prepaidWithDrawdown.postReverseRollover']['endpoint'];
		postRollover: Operations['prepaidWithDrawdown.postRollover']['endpoint'];
		expirePrepaidFunds: Operations['prepaidWithDrawdown.expirePrepaidFunds']['endpoint'];
	};
	usage: {
		getUsageRateDetailByInvoiceItem: Operations['usage.getUsageRateDetailByInvoiceItem']['endpoint'];
		objectPostusage: Operations['usage.objectPostusage']['endpoint'];
		objectDeleteusage: Operations['usage.objectDeleteusage']['endpoint'];
		objectGetusage: Operations['usage.objectGetusage']['endpoint'];
		objectPutusage: Operations['usage.objectPutusage']['endpoint'];
	};
	meters: {
		runSpecificVersionOfMeter: Operations['meters.runSpecificVersionOfMeter']['endpoint'];
		stopMeterVersion: Operations['meters.stopMeterVersion']['endpoint'];
		testSpecificVersionOfMeter: Operations['meters.testSpecificVersionOfMeter']['endpoint'];
		retrieveMeterSummaryData: Operations['meters.retrieveMeterSummaryData']['endpoint'];
		getRunStatusOfSpecificMeterVersion: Operations['meters.getRunStatusOfSpecificMeterVersion']['endpoint'];
	};
	auditTrail: {
		getAuditTrailEntriesForMeter: Operations['auditTrail.getAuditTrailEntriesForMeter']['endpoint'];
		getAuditTrailExportJobs: Operations['auditTrail.getAuditTrailExportJobs']['endpoint'];
		createAuditTrailExportJob: Operations['auditTrail.createAuditTrailExportJob']['endpoint'];
		getPresignedUrlforMeterExport: Operations['auditTrail.getPresignedUrlforMeterExport']['endpoint'];
		listPrefetchAuditRecords: Operations['auditTrail.listPrefetchAuditRecords']['endpoint'];
	};
	dataIngestion: {
		ingestUsageEvents: Operations['dataIngestion.ingestUsageEvents']['endpoint'];
	};
	eventStore: {
		getLatestQueryJobOfSpecificEventStore: Operations['eventStore.getLatestQueryJobOfSpecificEventStore']['endpoint'];
		truncateEventStore: Operations['eventStore.truncateEventStore']['endpoint'];
		submitEventStoreQuery: Operations['eventStore.submitEventStoreQuery']['endpoint'];
		getQueryResultsForEventStore: Operations['eventStore.getQueryResultsForEventStore']['endpoint'];
	};
	commitments: {
		getCommitments: Operations['commitments.getCommitments']['endpoint'];
		getCommitmentByKey: Operations['commitments.getCommitmentByKey']['endpoint'];
		getCommitmentPeriods: Operations['commitments.getCommitmentPeriods']['endpoint'];
		getCommitmentBalancePreview: Operations['commitments.getCommitmentBalancePreview']['endpoint'];
		listCommitmentSchedules: Operations['commitments.listCommitmentSchedules']['endpoint'];
		expirePrepayment: Operations['commitments.expirePrepayment']['endpoint'];
		listCommitmentHistoricalChanges: Operations['commitments.listCommitmentHistoricalChanges']['endpoint'];
	};
	deliveryAdjustments: {
		getSubscriptionAdjustments: Operations['deliveryAdjustments.getSubscriptionAdjustments']['endpoint'];
		createAdjustment: Operations['deliveryAdjustments.createAdjustment']['endpoint'];
		previewAdjustment: Operations['deliveryAdjustments.previewAdjustment']['endpoint'];
		getAdjustment: Operations['deliveryAdjustments.getAdjustment']['endpoint'];
		putCancelAdjustment: Operations['deliveryAdjustments.putCancelAdjustment']['endpoint'];
	};
	billingDocuments: {
		getBillingDocuments: Operations['billingDocuments.getBillingDocuments']['endpoint'];
		postBillingDocumentFilesDeletionJob: Operations['billingDocuments.postBillingDocumentFilesDeletionJob']['endpoint'];
		getBillingDocumentFilesDeletionJob: Operations['billingDocuments.getBillingDocumentFilesDeletionJob']['endpoint'];
		postGenerateBillingDocuments: Operations['billingDocuments.postGenerateBillingDocuments']['endpoint'];
	};
	invoices: {
		postStandaloneInvoice: Operations['invoices.postStandaloneInvoice']['endpoint'];
		putBatchUpdateInvoices: Operations['invoices.putBatchUpdateInvoices']['endpoint'];
		postStandaloneInvoices: Operations['invoices.postStandaloneInvoices']['endpoint'];
		postPostInvoices: Operations['invoices.postPostInvoices']['endpoint'];
		getInvoicePdfStatus: Operations['invoices.getInvoicePdfStatus']['endpoint'];
		deleteDeleteInvoice: Operations['invoices.deleteDeleteInvoice']['endpoint'];
		getGetInvoice: Operations['invoices.getGetInvoice']['endpoint'];
		putUpdateInvoice: Operations['invoices.putUpdateInvoice']['endpoint'];
		cancelInvoice: Operations['invoices.cancelInvoice']['endpoint'];
		getInvoiceApplicationParts: Operations['invoices.getInvoiceApplicationParts']['endpoint'];
		postEmailInvoice: Operations['invoices.postEmailInvoice']['endpoint'];
		getInvoiceFiles: Operations['invoices.getInvoiceFiles']['endpoint'];
		getInvoiceItems: Operations['invoices.getInvoiceItems']['endpoint'];
		getTaxationItemsOfInvoiceItem: Operations['invoices.getTaxationItemsOfInvoiceItem']['endpoint'];
		putReverseInvoice: Operations['invoices.putReverseInvoice']['endpoint'];
		splitInvoice: Operations['invoices.splitInvoice']['endpoint'];
		postInvTaxationItems: Operations['invoices.postInvTaxationItems']['endpoint'];
		writeOffInvoiceAsync: Operations['invoices.writeOffInvoiceAsync']['endpoint'];
		retrieveInvoiceWriteOffAsyncJob: Operations['invoices.retrieveInvoiceWriteOffAsyncJob']['endpoint'];
		putWriteOffInvoice: Operations['invoices.putWriteOffInvoice']['endpoint'];
		unpostInvoice: Operations['invoices.unpostInvoice']['endpoint'];
	};
	creditMemos: {
		getCreditMemos: Operations['creditMemos.getCreditMemos']['endpoint'];
		postCreditMemoFromPrpc: Operations['creditMemos.postCreditMemoFromPrpc']['endpoint'];
		postCreateCreditMemos: Operations['creditMemos.postCreateCreditMemos']['endpoint'];
		putUpdateCreditMemos: Operations['creditMemos.putUpdateCreditMemos']['endpoint'];
		getCreditMemoPdfStatus: Operations['creditMemos.getCreditMemoPdfStatus']['endpoint'];
		getTaxationItemsOfCreditMemoItem: Operations['creditMemos.getTaxationItemsOfCreditMemoItem']['endpoint'];
		putWriteOffCreditMemo: Operations['creditMemos.putWriteOffCreditMemo']['endpoint'];
		deleteCreditMemo: Operations['creditMemos.deleteCreditMemo']['endpoint'];
		getCreditMemo: Operations['creditMemos.getCreditMemo']['endpoint'];
		putUpdateCreditMemo: Operations['creditMemos.putUpdateCreditMemo']['endpoint'];
		putApplyCreditMemo: Operations['creditMemos.putApplyCreditMemo']['endpoint'];
		putCancelCreditMemo: Operations['creditMemos.putCancelCreditMemo']['endpoint'];
		postEmailCreditMemo: Operations['creditMemos.postEmailCreditMemo']['endpoint'];
		getCreditMemoFiles: Operations['creditMemos.getCreditMemoFiles']['endpoint'];
		getCreditMemoItems: Operations['creditMemos.getCreditMemoItems']['endpoint'];
		getCreditMemoItem: Operations['creditMemos.getCreditMemoItem']['endpoint'];
		getCreditMemoParts: Operations['creditMemos.getCreditMemoParts']['endpoint'];
		getCreditMemoPart: Operations['creditMemos.getCreditMemoPart']['endpoint'];
		postCreditMemoPdf: Operations['creditMemos.postCreditMemoPdf']['endpoint'];
		putPostCreditMemo: Operations['creditMemos.putPostCreditMemo']['endpoint'];
		postRefundCreditMemo: Operations['creditMemos.postRefundCreditMemo']['endpoint'];
		putReverseCreditMemo: Operations['creditMemos.putReverseCreditMemo']['endpoint'];
		postCmTaxationItems: Operations['creditMemos.postCmTaxationItems']['endpoint'];
		putUnapplyCreditMemo: Operations['creditMemos.putUnapplyCreditMemo']['endpoint'];
		putUnpostCreditMemo: Operations['creditMemos.putUnpostCreditMemo']['endpoint'];
		postCreditMemoFromInvoice: Operations['creditMemos.postCreditMemoFromInvoice']['endpoint'];
		getUnapplyCreditMemoAsyncJob: Operations['creditMemos.getUnapplyCreditMemoAsyncJob']['endpoint'];
		getApplyCreditMemoAsyncJob: Operations['creditMemos.getApplyCreditMemoAsyncJob']['endpoint'];
		applyCreditMemoAsync: Operations['creditMemos.applyCreditMemoAsync']['endpoint'];
		unapplyCreditMemoAsync: Operations['creditMemos.unapplyCreditMemoAsync']['endpoint'];
	};
	debitMemos: {
		getDebitMemos: Operations['debitMemos.getDebitMemos']['endpoint'];
		postDebitMemoFromPrpc: Operations['debitMemos.postDebitMemoFromPrpc']['endpoint'];
		putUpdateDebitMemosDueDates: Operations['debitMemos.putUpdateDebitMemosDueDates']['endpoint'];
		postCreateDebitMemos: Operations['debitMemos.postCreateDebitMemos']['endpoint'];
		putUpdateDebitMemos: Operations['debitMemos.putUpdateDebitMemos']['endpoint'];
		getDebitMemoPdfStatus: Operations['debitMemos.getDebitMemoPdfStatus']['endpoint'];
		getDebitMemoApplicationParts: Operations['debitMemos.getDebitMemoApplicationParts']['endpoint'];
		getTaxationItemsOfDebitMemoItem: Operations['debitMemos.getTaxationItemsOfDebitMemoItem']['endpoint'];
		deleteDebitMemo: Operations['debitMemos.deleteDebitMemo']['endpoint'];
		getDebitMemo: Operations['debitMemos.getDebitMemo']['endpoint'];
		putDebitMemo: Operations['debitMemos.putDebitMemo']['endpoint'];
		putCancelDebitMemo: Operations['debitMemos.putCancelDebitMemo']['endpoint'];
		postDebitMemoCollect: Operations['debitMemos.postDebitMemoCollect']['endpoint'];
		postEmailDebitMemo: Operations['debitMemos.postEmailDebitMemo']['endpoint'];
		getDebitMemoFiles: Operations['debitMemos.getDebitMemoFiles']['endpoint'];
		getDebitMemoItems: Operations['debitMemos.getDebitMemoItems']['endpoint'];
		getDebitMemoItem: Operations['debitMemos.getDebitMemoItem']['endpoint'];
		postDebitMemoPdf: Operations['debitMemos.postDebitMemoPdf']['endpoint'];
		putPostDebitMemo: Operations['debitMemos.putPostDebitMemo']['endpoint'];
		postDmTaxationItems: Operations['debitMemos.postDmTaxationItems']['endpoint'];
		putUnpostDebitMemo: Operations['debitMemos.putUnpostDebitMemo']['endpoint'];
		postDebitMemoFromInvoice: Operations['debitMemos.postDebitMemoFromInvoice']['endpoint'];
		putWriteOffDebitMemo: Operations['debitMemos.putWriteOffDebitMemo']['endpoint'];
	};
	eInvoicing: {
		getEinvoicingServiceProviders: Operations['eInvoicing.getEinvoicingServiceProviders']['endpoint'];
		postEinvoicingServiceProvider: Operations['eInvoicing.postEinvoicingServiceProvider']['endpoint'];
		deleteEinvoicingServiceProvider: Operations['eInvoicing.deleteEinvoicingServiceProvider']['endpoint'];
		getEinvoicingServiceProvider: Operations['eInvoicing.getEinvoicingServiceProvider']['endpoint'];
		putUpdateEinvoicingServiceProvider: Operations['eInvoicing.putUpdateEinvoicingServiceProvider']['endpoint'];
		getEinvoicingBusinessRegions: Operations['eInvoicing.getEinvoicingBusinessRegions']['endpoint'];
		postCreateEinvoicingBusinessRegion: Operations['eInvoicing.postCreateEinvoicingBusinessRegion']['endpoint'];
		deleteEinvoicingBusinessRegion: Operations['eInvoicing.deleteEinvoicingBusinessRegion']['endpoint'];
		getEinvoicingBusinessRegion: Operations['eInvoicing.getEinvoicingBusinessRegion']['endpoint'];
		putUpdateEinvoicingBusinessRegion: Operations['eInvoicing.putUpdateEinvoicingBusinessRegion']['endpoint'];
		getEinvoiceMandates: Operations['eInvoicing.getEinvoiceMandates']['endpoint'];
		getEinvoiceMandateOnInvoice: Operations['eInvoicing.getEinvoiceMandateOnInvoice']['endpoint'];
		getEinvoiceCreditMemoMandate: Operations['eInvoicing.getEinvoiceCreditMemoMandate']['endpoint'];
		getEinvoiceDebitMemoMandate: Operations['eInvoicing.getEinvoiceDebitMemoMandate']['endpoint'];
		cancelEinvoiceByInvoiceKey: Operations['eInvoicing.cancelEinvoiceByInvoiceKey']['endpoint'];
		getEinvoiceFileTemplates: Operations['eInvoicing.getEinvoiceFileTemplates']['endpoint'];
		postCreateEinvoiceFileTemplate: Operations['eInvoicing.postCreateEinvoiceFileTemplate']['endpoint'];
		deleteEinvoiceFileTemplate: Operations['eInvoicing.deleteEinvoiceFileTemplate']['endpoint'];
		getEinvoiceFileTemplate: Operations['eInvoicing.getEinvoiceFileTemplate']['endpoint'];
		putEinvoiceFileTemplate: Operations['eInvoicing.putEinvoiceFileTemplate']['endpoint'];
		updateInvoiceInvokeSyncStatus: Operations['eInvoicing.updateInvoiceInvokeSyncStatus']['endpoint'];
		updateDebitMemoInvokeSyncStatus: Operations['eInvoicing.updateDebitMemoInvokeSyncStatus']['endpoint'];
		updateCreditMemoInvokeSyncStatus: Operations['eInvoicing.updateCreditMemoInvokeSyncStatus']['endpoint'];
		putGenerationEinvoiceGenerationForInvoices: Operations['eInvoicing.putGenerationEinvoiceGenerationForInvoices']['endpoint'];
		putGenerateEinvoiceFileForCreditMemo: Operations['eInvoicing.putGenerateEinvoiceFileForCreditMemo']['endpoint'];
		putGenerateEinvoiceFileForDebitMemo: Operations['eInvoicing.putGenerateEinvoiceFileForDebitMemo']['endpoint'];
		createEinvoiceLifecycleStatusUpdate: Operations['eInvoicing.createEinvoiceLifecycleStatusUpdate']['endpoint'];
		getEinvoiceLifecycleStatusUpdates: Operations['eInvoicing.getEinvoiceLifecycleStatusUpdates']['endpoint'];
		getEinvoiceLifecycleStatusUpdate: Operations['eInvoicing.getEinvoiceLifecycleStatusUpdate']['endpoint'];
		reconcileEcompliance: Operations['eInvoicing.reconcileEcompliance']['endpoint'];
		triggerEcomplianceRequest: Operations['eInvoicing.triggerEcomplianceRequest']['endpoint'];
		regenerateEcomplianceRequest: Operations['eInvoicing.regenerateEcomplianceRequest']['endpoint'];
	};
	eReporting: {
		getEreportingTemplates: Operations['eReporting.getEreportingTemplates']['endpoint'];
		createEreportingTemplate: Operations['eReporting.createEreportingTemplate']['endpoint'];
		deleteEreportingTemplate: Operations['eReporting.deleteEreportingTemplate']['endpoint'];
		getEreportingTemplate: Operations['eReporting.getEreportingTemplate']['endpoint'];
		updateEreportingTemplate: Operations['eReporting.updateEreportingTemplate']['endpoint'];
		listEreportingBusinessRegions: Operations['eReporting.listEreportingBusinessRegions']['endpoint'];
		createEreportingBusinessRegion: Operations['eReporting.createEreportingBusinessRegion']['endpoint'];
		deleteEreportingBusinessRegion: Operations['eReporting.deleteEreportingBusinessRegion']['endpoint'];
		getEreportingBusinessRegion: Operations['eReporting.getEreportingBusinessRegion']['endpoint'];
		updateEreportingBusinessRegion: Operations['eReporting.updateEreportingBusinessRegion']['endpoint'];
		getEreportingRequests: Operations['eReporting.getEreportingRequests']['endpoint'];
		getEreportingRequest: Operations['eReporting.getEreportingRequest']['endpoint'];
	};
	invoiceSchedules: {
		postCreateInvoiceSchedule: Operations['invoiceSchedules.postCreateInvoiceSchedule']['endpoint'];
		deleteInvoiceSchedule: Operations['invoiceSchedules.deleteInvoiceSchedule']['endpoint'];
		getInvoiceSchedule: Operations['invoiceSchedules.getInvoiceSchedule']['endpoint'];
		putUpdateInvoiceSchedule: Operations['invoiceSchedules.putUpdateInvoiceSchedule']['endpoint'];
		postExecuteInvoiceSchedule: Operations['invoiceSchedules.postExecuteInvoiceSchedule']['endpoint'];
		putPauseInvoiceSchedule: Operations['invoiceSchedules.putPauseInvoiceSchedule']['endpoint'];
		putResumeInvoiceSchedule: Operations['invoiceSchedules.putResumeInvoiceSchedule']['endpoint'];
		detachChargesFromInvoiceSchedule: Operations['invoiceSchedules.detachChargesFromInvoiceSchedule']['endpoint'];
		attachChargesToInvoiceSchedule: Operations['invoiceSchedules.attachChargesToInvoiceSchedule']['endpoint'];
	};
	taxationItems: {
		objectPosttaxationItem: Operations['taxationItems.objectPosttaxationItem']['endpoint'];
		deleteTaxationItem: Operations['taxationItems.deleteTaxationItem']['endpoint'];
		getTaxationItem: Operations['taxationItems.getTaxationItem']['endpoint'];
		putTaxationItem: Operations['taxationItems.putTaxationItem']['endpoint'];
	};
	sequenceSets: {
		getSequenceSets: Operations['sequenceSets.getSequenceSets']['endpoint'];
		postSequenceSets: Operations['sequenceSets.postSequenceSets']['endpoint'];
		deleteSequenceSet: Operations['sequenceSets.deleteSequenceSet']['endpoint'];
		getSequenceSet: Operations['sequenceSets.getSequenceSet']['endpoint'];
		putSequenceSet: Operations['sequenceSets.putSequenceSet']['endpoint'];
	};
	operations: {
		postBillingPreview: Operations['operations.postBillingPreview']['endpoint'];
		postTransactionInvoicePayment: Operations['operations.postTransactionInvoicePayment']['endpoint'];
		getOperationJob: Operations['operations.getOperationJob']['endpoint'];
		createBulkPdftoZipgeneration: Operations['operations.createBulkPdftoZipgeneration']['endpoint'];
		getBulkPdftoZipgeneration: Operations['operations.getBulkPdftoZipgeneration']['endpoint'];
	};
	billRun: {
		postCreateBillRun: Operations['billRun.postCreateBillRun']['endpoint'];
		deleteDeleteBillRun: Operations['billRun.deleteDeleteBillRun']['endpoint'];
		getBillRun: Operations['billRun.getBillRun']['endpoint'];
		putCancelBillRun: Operations['billRun.putCancelBillRun']['endpoint'];
		putPostBillRun: Operations['billRun.putPostBillRun']['endpoint'];
		postEmailBillingDocumentsfromBillRun: Operations['billRun.postEmailBillingDocumentsfromBillRun']['endpoint'];
	};
	billingPreviewRun: {
		postBillingPreviewRun: Operations['billingPreviewRun.postBillingPreviewRun']['endpoint'];
		getBillingPreviewRun: Operations['billingPreviewRun.getBillingPreviewRun']['endpoint'];
	};
	paymentMethods: {
		postPaymentMethods: Operations['paymentMethods.postPaymentMethods']['endpoint'];
		postPaymentMethodsDecryption: Operations['paymentMethods.postPaymentMethodsDecryption']['endpoint'];
		deletePaymentMethods: Operations['paymentMethods.deletePaymentMethods']['endpoint'];
		getPaymentMethod: Operations['paymentMethods.getPaymentMethod']['endpoint'];
		putPaymentMethod: Operations['paymentMethods.putPaymentMethod']['endpoint'];
		putVerifyPaymentMethods: Operations['paymentMethods.putVerifyPaymentMethods']['endpoint'];
		putScrubPaymentMethods: Operations['paymentMethods.putScrubPaymentMethods']['endpoint'];
		getBankAccountBalance: Operations['paymentMethods.getBankAccountBalance']['endpoint'];
		addGatewayProfileData: Operations['paymentMethods.addGatewayProfileData']['endpoint'];
		getWalletDomains: Operations['paymentMethods.getWalletDomains']['endpoint'];
		registerWalletDomain: Operations['paymentMethods.registerWalletDomain']['endpoint'];
		deleteUnregisterWalletDomain: Operations['paymentMethods.deleteUnregisterWalletDomain']['endpoint'];
	};
	paymentMethodSnapshots: {
		objectGetpaymentMethodSnapshot: Operations['paymentMethodSnapshots.objectGetpaymentMethodSnapshot']['endpoint'];
	};
	paymentMethodTransactionLogs: {
		objectGetpaymentMethodTransactionLog: Operations['paymentMethodTransactionLogs.objectGetpaymentMethodTransactionLog']['endpoint'];
	};
	paymentMethodUpdater: {
		getPaymentMethodUpdaterInstances: Operations['paymentMethodUpdater.getPaymentMethodUpdaterInstances']['endpoint'];
		postPaymentMethodUpdaterBatch: Operations['paymentMethodUpdater.postPaymentMethodUpdaterBatch']['endpoint'];
	};
	customPaymentMethodTypes: {
		postCreateDraftOpenPaymentMethodType: Operations['customPaymentMethodTypes.postCreateDraftOpenPaymentMethodType']['endpoint'];
		putPublishOpenPaymentMethodType: Operations['customPaymentMethodTypes.putPublishOpenPaymentMethodType']['endpoint'];
		putUpdateOpenPaymentMethodType: Operations['customPaymentMethodTypes.putUpdateOpenPaymentMethodType']['endpoint'];
		getOpenPaymentMethodTypeRevision: Operations['customPaymentMethodTypes.getOpenPaymentMethodTypeRevision']['endpoint'];
		getOpenPaymentMethodTypePublish: Operations['customPaymentMethodTypes.getOpenPaymentMethodTypePublish']['endpoint'];
	};
	paymentAuthorization: {
		postCreateAuthorization: Operations['paymentAuthorization.postCreateAuthorization']['endpoint'];
		postCancelAuthorization: Operations['paymentAuthorization.postCancelAuthorization']['endpoint'];
	};
	paymentGateways: {
		getPaymentgateways: Operations['paymentGateways.getPaymentgateways']['endpoint'];
		triggerPreDebitNotification: Operations['paymentGateways.triggerPreDebitNotification']['endpoint'];
	};
	paymentGatewayReconciliation: {
		postReversePayment: Operations['paymentGatewayReconciliation.postReversePayment']['endpoint'];
		postRejectPayment: Operations['paymentGatewayReconciliation.postRejectPayment']['endpoint'];
		postSettlePayment: Operations['paymentGatewayReconciliation.postSettlePayment']['endpoint'];
		postReconcileRefund: Operations['paymentGatewayReconciliation.postReconcileRefund']['endpoint'];
	};
	payments: {
		getRetrieveAllPayments: Operations['payments.getRetrieveAllPayments']['endpoint'];
		postCreatePayment: Operations['payments.postCreatePayment']['endpoint'];
		putUpdatePayment: Operations['payments.putUpdatePayment']['endpoint'];
		deletePayment: Operations['payments.deletePayment']['endpoint'];
		getPayment: Operations['payments.getPayment']['endpoint'];
		putApplyPayment: Operations['payments.putApplyPayment']['endpoint'];
		putCancelPayment: Operations['payments.putCancelPayment']['endpoint'];
		getPaymentParts: Operations['payments.getPaymentParts']['endpoint'];
		getPaymentPart: Operations['payments.getPaymentPart']['endpoint'];
		getPaymentItemParts: Operations['payments.getPaymentItemParts']['endpoint'];
		getPaymentItemPart: Operations['payments.getPaymentItemPart']['endpoint'];
		postRefundPayment: Operations['payments.postRefundPayment']['endpoint'];
		postRefundPaymentwithAutoUnapply: Operations['payments.postRefundPaymentwithAutoUnapply']['endpoint'];
		putTransferPayment: Operations['payments.putTransferPayment']['endpoint'];
		putUnapplyPayment: Operations['payments.putUnapplyPayment']['endpoint'];
	};
	paymentTransactionLogs: {
		objectGetpaymentTransactionLog: Operations['paymentTransactionLogs.objectGetpaymentTransactionLog']['endpoint'];
	};
	paymentRuns: {
		getPaymentRuns: Operations['paymentRuns.getPaymentRuns']['endpoint'];
		postPaymentRun: Operations['paymentRuns.postPaymentRun']['endpoint'];
		deletePaymentRun: Operations['paymentRuns.deletePaymentRun']['endpoint'];
		getPaymentRun: Operations['paymentRuns.getPaymentRun']['endpoint'];
		putPaymentRun: Operations['paymentRuns.putPaymentRun']['endpoint'];
		getPaymentRunData: Operations['paymentRuns.getPaymentRunData']['endpoint'];
		getPaymentRunSummary: Operations['paymentRuns.getPaymentRunSummary']['endpoint'];
	};
	paymentSchedules: {
		postRetryPaymentScheduleItem: Operations['paymentSchedules.postRetryPaymentScheduleItem']['endpoint'];
		putCancelPaymentScheduleItem: Operations['paymentSchedules.putCancelPaymentScheduleItem']['endpoint'];
		putSkipPaymentScheduleItem: Operations['paymentSchedules.putSkipPaymentScheduleItem']['endpoint'];
		getPaymentScheduleItem: Operations['paymentSchedules.getPaymentScheduleItem']['endpoint'];
		putPaymentScheduleItem: Operations['paymentSchedules.putPaymentScheduleItem']['endpoint'];
		deletePaymentScheduleItem: Operations['paymentSchedules.deletePaymentScheduleItem']['endpoint'];
		getPaymentSchedules: Operations['paymentSchedules.getPaymentSchedules']['endpoint'];
		postPaymentSchedule: Operations['paymentSchedules.postPaymentSchedule']['endpoint'];
		postPaymentSchedules: Operations['paymentSchedules.postPaymentSchedules']['endpoint'];
		getPaymentScheduleStatistic: Operations['paymentSchedules.getPaymentScheduleStatistic']['endpoint'];
		getPaymentSchedule: Operations['paymentSchedules.getPaymentSchedule']['endpoint'];
		putPaymentSchedule: Operations['paymentSchedules.putPaymentSchedule']['endpoint'];
		deletePaymentSchedule: Operations['paymentSchedules.deletePaymentSchedule']['endpoint'];
		putCancelPaymentSchedule: Operations['paymentSchedules.putCancelPaymentSchedule']['endpoint'];
		postAddItemsToCustomPaymentSchedule: Operations['paymentSchedules.postAddItemsToCustomPaymentSchedule']['endpoint'];
		putPaymentScheduleUpdatePreview: Operations['paymentSchedules.putPaymentScheduleUpdatePreview']['endpoint'];
	};
	refunds: {
		getRefunds: Operations['refunds.getRefunds']['endpoint'];
		putUpdateRefund: Operations['refunds.putUpdateRefund']['endpoint'];
		deleteRefund: Operations['refunds.deleteRefund']['endpoint'];
		getRefund: Operations['refunds.getRefund']['endpoint'];
		putCancelRefund: Operations['refunds.putCancelRefund']['endpoint'];
		getRefundParts: Operations['refunds.getRefundParts']['endpoint'];
		getRefundPart: Operations['refunds.getRefundPart']['endpoint'];
		getRefundItemParts: Operations['refunds.getRefundItemParts']['endpoint'];
		getRefundItemPart: Operations['refunds.getRefundItemPart']['endpoint'];
	};
	paymentProfiles: {
		upsertPaymentProfiles: Operations['paymentProfiles.upsertPaymentProfiles']['endpoint'];
	};
	configurablePaymentRetry: {
		getActiveInvoiceCycle: Operations['configurablePaymentRetry.getActiveInvoiceCycle']['endpoint'];
		getActiveDebitMemoCycle: Operations['configurablePaymentRetry.getActiveDebitMemoCycle']['endpoint'];
		getActiveAccountCycle: Operations['configurablePaymentRetry.getActiveAccountCycle']['endpoint'];
		getInvoiceCycleHistory: Operations['configurablePaymentRetry.getInvoiceCycleHistory']['endpoint'];
		getDebitMemoCycleHistory: Operations['configurablePaymentRetry.getDebitMemoCycleHistory']['endpoint'];
		getAccountCycleHistory: Operations['configurablePaymentRetry.getAccountCycleHistory']['endpoint'];
		putExecuteInvoicePayment: Operations['configurablePaymentRetry.putExecuteInvoicePayment']['endpoint'];
		putExecuteDebitMemoPayment: Operations['configurablePaymentRetry.putExecuteDebitMemoPayment']['endpoint'];
		putExecuteAccountPayments: Operations['configurablePaymentRetry.putExecuteAccountPayments']['endpoint'];
		postExecutePayments: Operations['configurablePaymentRetry.postExecutePayments']['endpoint'];
		putRemoveInoviceFromCycle: Operations['configurablePaymentRetry.putRemoveInoviceFromCycle']['endpoint'];
		putRemoveDebitMemoFromCycle: Operations['configurablePaymentRetry.putRemoveDebitMemoFromCycle']['endpoint'];
		putRemoveAccountFromCycle: Operations['configurablePaymentRetry.putRemoveAccountFromCycle']['endpoint'];
		postSubmitPaymentToCycle: Operations['configurablePaymentRetry.postSubmitPaymentToCycle']['endpoint'];
		getBaselineMetrics: Operations['configurablePaymentRetry.getBaselineMetrics']['endpoint'];
		getAmountRecovered: Operations['configurablePaymentRetry.getAmountRecovered']['endpoint'];
		getDocumentSuccessRateByCustomerGroup: Operations['configurablePaymentRetry.getDocumentSuccessRateByCustomerGroup']['endpoint'];
		getCustomerGroupMetrics: Operations['configurablePaymentRetry.getCustomerGroupMetrics']['endpoint'];
	};
	summaryStatements: {
		createSummaryStatementRun: Operations['summaryStatements.createSummaryStatementRun']['endpoint'];
		deleteSummaryStatementRun: Operations['summaryStatements.deleteSummaryStatementRun']['endpoint'];
		deleteSummaryStatement: Operations['summaryStatements.deleteSummaryStatement']['endpoint'];
	};
	accountingCodes: {
		getAllAccountingCodes: Operations['accountingCodes.getAllAccountingCodes']['endpoint'];
		postAccountingCode: Operations['accountingCodes.postAccountingCode']['endpoint'];
		deleteAccountingCode: Operations['accountingCodes.deleteAccountingCode']['endpoint'];
		getAccountingCode: Operations['accountingCodes.getAccountingCode']['endpoint'];
		putAccountingCode: Operations['accountingCodes.putAccountingCode']['endpoint'];
		putActivateAccountingCode: Operations['accountingCodes.putActivateAccountingCode']['endpoint'];
		putDeactivateAccountingCode: Operations['accountingCodes.putDeactivateAccountingCode']['endpoint'];
	};
	accountingPeriods: {
		getAllAccountingPeriods: Operations['accountingPeriods.getAllAccountingPeriods']['endpoint'];
		postAccountingPeriod: Operations['accountingPeriods.postAccountingPeriod']['endpoint'];
		deleteAccountingPeriod: Operations['accountingPeriods.deleteAccountingPeriod']['endpoint'];
		getAccountingPeriod: Operations['accountingPeriods.getAccountingPeriod']['endpoint'];
		putUpdateAccountingPeriod: Operations['accountingPeriods.putUpdateAccountingPeriod']['endpoint'];
		putCloseAccountingPeriod: Operations['accountingPeriods.putCloseAccountingPeriod']['endpoint'];
		putPendingCloseAccountingPeriod: Operations['accountingPeriods.putPendingCloseAccountingPeriod']['endpoint'];
		putReopenAccountingPeriod: Operations['accountingPeriods.putReopenAccountingPeriod']['endpoint'];
		putRunTrialBalance: Operations['accountingPeriods.putRunTrialBalance']['endpoint'];
	};
	summaryJournalEntries: {
		postSummaryJournalEntry: Operations['summaryJournalEntries.postSummaryJournalEntry']['endpoint'];
		getAllSummaryJournalEntries: Operations['summaryJournalEntries.getAllSummaryJournalEntries']['endpoint'];
		deleteSummaryJournalEntry: Operations['summaryJournalEntries.deleteSummaryJournalEntry']['endpoint'];
		getSummaryJournalEntry: Operations['summaryJournalEntries.getSummaryJournalEntry']['endpoint'];
		putBasicSummaryJournalEntry: Operations['summaryJournalEntries.putBasicSummaryJournalEntry']['endpoint'];
		putSummaryJournalEntry: Operations['summaryJournalEntries.putSummaryJournalEntry']['endpoint'];
	};
	journalRuns: {
		postJournalRun: Operations['journalRuns.postJournalRun']['endpoint'];
		deleteJournalRun: Operations['journalRuns.deleteJournalRun']['endpoint'];
		getJournalRun: Operations['journalRuns.getJournalRun']['endpoint'];
		putJournalRun: Operations['journalRuns.putJournalRun']['endpoint'];
	};
	massUpdater: {
		getMassUpdater: Operations['massUpdater.getMassUpdater']['endpoint'];
		putMassUpdater: Operations['massUpdater.putMassUpdater']['endpoint'];
	};
	customEventTriggers: {
		postEventTrigger: Operations['customEventTriggers.postEventTrigger']['endpoint'];
		getEventTriggers: Operations['customEventTriggers.getEventTriggers']['endpoint'];
		getEventTrigger: Operations['customEventTriggers.getEventTrigger']['endpoint'];
		putEventTrigger: Operations['customEventTriggers.putEventTrigger']['endpoint'];
		deleteEventTrigger: Operations['customEventTriggers.deleteEventTrigger']['endpoint'];
	};
	customScheduledEvents: {
		postScheduledEvent: Operations['customScheduledEvents.postScheduledEvent']['endpoint'];
		getScheduledEvents: Operations['customScheduledEvents.getScheduledEvents']['endpoint'];
		getScheduledEventById: Operations['customScheduledEvents.getScheduledEventById']['endpoint'];
		updateScheduledEventById: Operations['customScheduledEvents.updateScheduledEventById']['endpoint'];
		deleteScheduledEventById: Operations['customScheduledEvents.deleteScheduledEventById']['endpoint'];
	};
	notifications: {
		postCreateNotificationDefinition: Operations['notifications.postCreateNotificationDefinition']['endpoint'];
		getQueryNotificationDefinitions: Operations['notifications.getQueryNotificationDefinitions']['endpoint'];
		getGetNotificationDefinition: Operations['notifications.getGetNotificationDefinition']['endpoint'];
		putUpdateNotificationDefinition: Operations['notifications.putUpdateNotificationDefinition']['endpoint'];
		deleteDeleteNotificationDefinition: Operations['notifications.deleteDeleteNotificationDefinition']['endpoint'];
		postCreateEmailTemplate: Operations['notifications.postCreateEmailTemplate']['endpoint'];
		getQueryEmailTemplates: Operations['notifications.getQueryEmailTemplates']['endpoint'];
		getGetEmailTemplate: Operations['notifications.getGetEmailTemplate']['endpoint'];
		putUpdateEmailTemplate: Operations['notifications.putUpdateEmailTemplate']['endpoint'];
		deleteDeleteEmailTemplate: Operations['notifications.deleteDeleteEmailTemplate']['endpoint'];
		createCalloutTemplate: Operations['notifications.createCalloutTemplate']['endpoint'];
		getCalloutTemplates: Operations['notifications.getCalloutTemplates']['endpoint'];
		getCalloutTemplte: Operations['notifications.getCalloutTemplte']['endpoint'];
		updateCalloutTemplate: Operations['notifications.updateCalloutTemplate']['endpoint'];
		deleteCalloutTemplate: Operations['notifications.deleteCalloutTemplate']['endpoint'];
		createReusableBlock: Operations['notifications.createReusableBlock']['endpoint'];
		getReusableBlocks: Operations['notifications.getReusableBlocks']['endpoint'];
		getReusableBlock: Operations['notifications.getReusableBlock']['endpoint'];
		updateReusableBlock: Operations['notifications.updateReusableBlock']['endpoint'];
		deleteReusableBlock: Operations['notifications.deleteReusableBlock']['endpoint'];
		deleteDeleteNotificationHistoryForAccount: Operations['notifications.deleteDeleteNotificationHistoryForAccount']['endpoint'];
		getGetNotificationHistoryDeletionTask: Operations['notifications.getGetNotificationHistoryDeletionTask']['endpoint'];
		postResendCalloutNotifications: Operations['notifications.postResendCalloutNotifications']['endpoint'];
		postResendEmailNotifications: Operations['notifications.postResendEmailNotifications']['endpoint'];
		getCalloutHistory: Operations['notifications.getCalloutHistory']['endpoint'];
		getEmailHistory: Operations['notifications.getEmailHistory']['endpoint'];
	};
	customObjectDefinitions: {
		postCustomObjectDefinitions: Operations['customObjectDefinitions.postCustomObjectDefinitions']['endpoint'];
		getAllCustomObjectDefinitionsInNamespace: Operations['customObjectDefinitions.getAllCustomObjectDefinitionsInNamespace']['endpoint'];
		updateObjectDefinition: Operations['customObjectDefinitions.updateObjectDefinition']['endpoint'];
		getCustomObjectDefinitionByType: Operations['customObjectDefinitions.getCustomObjectDefinitionByType']['endpoint'];
	};
	customObjectRecords: {
		postCustomObjectRecords: Operations['customObjectRecords.postCustomObjectRecords']['endpoint'];
		getAllRecordsForCustomObjectType: Operations['customObjectRecords.getAllRecordsForCustomObjectType']['endpoint'];
		getCustomObjectRecordById: Operations['customObjectRecords.getCustomObjectRecordById']['endpoint'];
		putCustomObjectRecord: Operations['customObjectRecords.putCustomObjectRecord']['endpoint'];
		postCustomObjectRecordsBatchUpdateOrDelete: Operations['customObjectRecords.postCustomObjectRecordsBatchUpdateOrDelete']['endpoint'];
	};
	customObjectJobs: {
		postCustomObjectBulkJob: Operations['customObjectJobs.postCustomObjectBulkJob']['endpoint'];
		getAllCustomObjectBulkJobs: Operations['customObjectJobs.getAllCustomObjectBulkJobs']['endpoint'];
		getCustomObjectBulkJob: Operations['customObjectJobs.getCustomObjectBulkJob']['endpoint'];
		patchCustomObjectBulkJob: Operations['customObjectJobs.patchCustomObjectBulkJob']['endpoint'];
	};
	apiHealth: {
		getSystemHealthApiVolumeSummary: Operations['apiHealth.getSystemHealthApiVolumeSummary']['endpoint'];
		getSystemHealthApiFailureRecords: Operations['apiHealth.getSystemHealthApiFailureRecords']['endpoint'];
		getSystemHealthApiPerformanceRecords: Operations['apiHealth.getSystemHealthApiPerformanceRecords']['endpoint'];
	};
	billRunHealth: {
		getSystemHealthBillingDocVolumeSummary: Operations['billRunHealth.getSystemHealthBillingDocVolumeSummary']['endpoint'];
	};
	electronicPaymentsHealth: {
		getSystemHealthPaymentVolumeSummary: Operations['electronicPaymentsHealth.getSystemHealthPaymentVolumeSummary']['endpoint'];
		getSystemHealthPaymentRecords: Operations['electronicPaymentsHealth.getSystemHealthPaymentRecords']['endpoint'];
	};
	taxHealth: {
		getSystemHealthTaxRecords: Operations['taxHealth.getSystemHealthTaxRecords']['endpoint'];
	};
	workflows: {
		deleteWorkflowVersion: Operations['workflows.deleteWorkflowVersion']['endpoint'];
		getWorkflows: Operations['workflows.getWorkflows']['endpoint'];
		postWorkflowImport: Operations['workflows.postWorkflowImport']['endpoint'];
		getWorkflowsUsages: Operations['workflows.getWorkflowsUsages']['endpoint'];
		getWorkflowsTasks: Operations['workflows.getWorkflowsTasks']['endpoint'];
		putWorkflowsTasksUpdate: Operations['workflows.putWorkflowsTasksUpdate']['endpoint'];
		getWorkflowsTask: Operations['workflows.getWorkflowsTask']['endpoint'];
		postWorkflowsTaskRerun: Operations['workflows.postWorkflowsTaskRerun']['endpoint'];
		getWorkflowRun: Operations['workflows.getWorkflowRun']['endpoint'];
		deleteWorkflow: Operations['workflows.deleteWorkflow']['endpoint'];
		getWorkflow: Operations['workflows.getWorkflow']['endpoint'];
		patchUpdateWorkflow: Operations['workflows.patchUpdateWorkflow']['endpoint'];
		postRunWorkflow: Operations['workflows.postRunWorkflow']['endpoint'];
		getWorkflowVersions: Operations['workflows.getWorkflowVersions']['endpoint'];
		postWorkflowVersionsImport: Operations['workflows.postWorkflowVersionsImport']['endpoint'];
		putStopWorkflowRun: Operations['workflows.putStopWorkflowRun']['endpoint'];
	};
	objectQueries: {
		queryAccounts: Operations['objectQueries.queryAccounts']['endpoint'];
		queryAccountByKey: Operations['objectQueries.queryAccountByKey']['endpoint'];
		queryAmendments: Operations['objectQueries.queryAmendments']['endpoint'];
		queryAmendmentByKey: Operations['objectQueries.queryAmendmentByKey']['endpoint'];
		queryBillingRuns: Operations['objectQueries.queryBillingRuns']['endpoint'];
		queryBillingRunByKey: Operations['objectQueries.queryBillingRunByKey']['endpoint'];
		queryContacts: Operations['objectQueries.queryContacts']['endpoint'];
		queryContactByKey: Operations['objectQueries.queryContactByKey']['endpoint'];
		queryCreditMemos: Operations['objectQueries.queryCreditMemos']['endpoint'];
		queryCreditMemoByKey: Operations['objectQueries.queryCreditMemoByKey']['endpoint'];
		queryCreditMemoApplications: Operations['objectQueries.queryCreditMemoApplications']['endpoint'];
		queryCreditMemoApplicationByKey: Operations['objectQueries.queryCreditMemoApplicationByKey']['endpoint'];
		queryCreditMemoItems: Operations['objectQueries.queryCreditMemoItems']['endpoint'];
		queryCreditMemoItemByKey: Operations['objectQueries.queryCreditMemoItemByKey']['endpoint'];
		queryDailyConsumptionSummaries: Operations['objectQueries.queryDailyConsumptionSummaries']['endpoint'];
		queryDailyConsumptionSummaryByKey: Operations['objectQueries.queryDailyConsumptionSummaryByKey']['endpoint'];
		queryDebitMemos: Operations['objectQueries.queryDebitMemos']['endpoint'];
		queryDebitMemoByKey: Operations['objectQueries.queryDebitMemoByKey']['endpoint'];
		queryDebitMemoItems: Operations['objectQueries.queryDebitMemoItems']['endpoint'];
		queryDebitMemoItemByKey: Operations['objectQueries.queryDebitMemoItemByKey']['endpoint'];
		queryDeliveryAdjustments: Operations['objectQueries.queryDeliveryAdjustments']['endpoint'];
		queryDeliveryAdjustmentByKey: Operations['objectQueries.queryDeliveryAdjustmentByKey']['endpoint'];
		queryFulfillments: Operations['objectQueries.queryFulfillments']['endpoint'];
		queryFulfillmentByKey: Operations['objectQueries.queryFulfillmentByKey']['endpoint'];
		queryInvoices: Operations['objectQueries.queryInvoices']['endpoint'];
		queryInvoiceByKey: Operations['objectQueries.queryInvoiceByKey']['endpoint'];
		queryInvoiceItems: Operations['objectQueries.queryInvoiceItems']['endpoint'];
		queryInvoiceItemByKey: Operations['objectQueries.queryInvoiceItemByKey']['endpoint'];
		queryInvoiceSchedules: Operations['objectQueries.queryInvoiceSchedules']['endpoint'];
		queryInvoiceScheduleByKey: Operations['objectQueries.queryInvoiceScheduleByKey']['endpoint'];
		queryOrderActions: Operations['objectQueries.queryOrderActions']['endpoint'];
		queryOrderActionByKey: Operations['objectQueries.queryOrderActionByKey']['endpoint'];
		queryOrderLineItems: Operations['objectQueries.queryOrderLineItems']['endpoint'];
		queryOrderLineItemByKey: Operations['objectQueries.queryOrderLineItemByKey']['endpoint'];
		queryOrders: Operations['objectQueries.queryOrders']['endpoint'];
		queryOrdersByKey: Operations['objectQueries.queryOrdersByKey']['endpoint'];
		queryPayments: Operations['objectQueries.queryPayments']['endpoint'];
		queryPaymentByKey: Operations['objectQueries.queryPaymentByKey']['endpoint'];
		queryPaymentApplications: Operations['objectQueries.queryPaymentApplications']['endpoint'];
		queryPaymentApplicationByKey: Operations['objectQueries.queryPaymentApplicationByKey']['endpoint'];
		queryPaymentMethods: Operations['objectQueries.queryPaymentMethods']['endpoint'];
		queryPaymentMethodByKey: Operations['objectQueries.queryPaymentMethodByKey']['endpoint'];
		queryPaymentMethodSnapshots: Operations['objectQueries.queryPaymentMethodSnapshots']['endpoint'];
		queryPaymentMethodSnapshotByKey: Operations['objectQueries.queryPaymentMethodSnapshotByKey']['endpoint'];
		queryPaymentRuns: Operations['objectQueries.queryPaymentRuns']['endpoint'];
		queryPaymentRunByKey: Operations['objectQueries.queryPaymentRunByKey']['endpoint'];
		queryPaymentSchedules: Operations['objectQueries.queryPaymentSchedules']['endpoint'];
		queryPaymentScheduleByKey: Operations['objectQueries.queryPaymentScheduleByKey']['endpoint'];
		queryPaymentScheduleItems: Operations['objectQueries.queryPaymentScheduleItems']['endpoint'];
		queryPaymentScheduleItemByKey: Operations['objectQueries.queryPaymentScheduleItemByKey']['endpoint'];
		queryPrepaidBalances: Operations['objectQueries.queryPrepaidBalances']['endpoint'];
		queryPrepaidBalanceByKey: Operations['objectQueries.queryPrepaidBalanceByKey']['endpoint'];
		queryPrepaidBalanceFunds: Operations['objectQueries.queryPrepaidBalanceFunds']['endpoint'];
		queryPrepaidBalanceFundByKey: Operations['objectQueries.queryPrepaidBalanceFundByKey']['endpoint'];
		queryPrepaidBalanceTransactions: Operations['objectQueries.queryPrepaidBalanceTransactions']['endpoint'];
		queryPrepaidBalanceTransactionByKey: Operations['objectQueries.queryPrepaidBalanceTransactionByKey']['endpoint'];
		queryProcessedUsages: Operations['objectQueries.queryProcessedUsages']['endpoint'];
		queryProcessedUsageByKey: Operations['objectQueries.queryProcessedUsageByKey']['endpoint'];
		queryProducts: Operations['objectQueries.queryProducts']['endpoint'];
		queryProductByKey: Operations['objectQueries.queryProductByKey']['endpoint'];
		queryProductRatePlans: Operations['objectQueries.queryProductRatePlans']['endpoint'];
		queryProductRatePlanByKey: Operations['objectQueries.queryProductRatePlanByKey']['endpoint'];
		queryProductRatePlanCharges: Operations['objectQueries.queryProductRatePlanCharges']['endpoint'];
		queryProductRatePlanChargeByKey: Operations['objectQueries.queryProductRatePlanChargeByKey']['endpoint'];
		queryProductRatePlanChargeTiers: Operations['objectQueries.queryProductRatePlanChargeTiers']['endpoint'];
		queryProductRatePlanChargeTierByKey: Operations['objectQueries.queryProductRatePlanChargeTierByKey']['endpoint'];
		queryRamps: Operations['objectQueries.queryRamps']['endpoint'];
		queryRampByKey: Operations['objectQueries.queryRampByKey']['endpoint'];
		queryRatePlans: Operations['objectQueries.queryRatePlans']['endpoint'];
		queryRatePlanByKey: Operations['objectQueries.queryRatePlanByKey']['endpoint'];
		queryRatePlanCharges: Operations['objectQueries.queryRatePlanCharges']['endpoint'];
		queryRatePlanChargeByKey: Operations['objectQueries.queryRatePlanChargeByKey']['endpoint'];
		queryRatePlanChargeTiers: Operations['objectQueries.queryRatePlanChargeTiers']['endpoint'];
		queryRatePlanChargeTierByKey: Operations['objectQueries.queryRatePlanChargeTierByKey']['endpoint'];
		queryRatingResults: Operations['objectQueries.queryRatingResults']['endpoint'];
		queryRatingResultByKey: Operations['objectQueries.queryRatingResultByKey']['endpoint'];
		queryRefunds: Operations['objectQueries.queryRefunds']['endpoint'];
		queryRefundByKey: Operations['objectQueries.queryRefundByKey']['endpoint'];
		queryRefundApplications: Operations['objectQueries.queryRefundApplications']['endpoint'];
		queryRefundApplicationByKey: Operations['objectQueries.queryRefundApplicationByKey']['endpoint'];
		queryRefundApplicationItems: Operations['objectQueries.queryRefundApplicationItems']['endpoint'];
		queryRefundApplicationItemByKey: Operations['objectQueries.queryRefundApplicationItemByKey']['endpoint'];
		getSummaryStatementRuns: Operations['objectQueries.getSummaryStatementRuns']['endpoint'];
		getSummaryStatementRun: Operations['objectQueries.getSummaryStatementRun']['endpoint'];
		getSummaryStatements: Operations['objectQueries.getSummaryStatements']['endpoint'];
		getSummaryStatement: Operations['objectQueries.getSummaryStatement']['endpoint'];
		querySubscriptions: Operations['objectQueries.querySubscriptions']['endpoint'];
		querySubscriptionByKey: Operations['objectQueries.querySubscriptionByKey']['endpoint'];
		queryTaxationItems: Operations['objectQueries.queryTaxationItems']['endpoint'];
		queryTaxationItemByKey: Operations['objectQueries.queryTaxationItemByKey']['endpoint'];
		queryUsages: Operations['objectQueries.queryUsages']['endpoint'];
		queryUsageByKey: Operations['objectQueries.queryUsageByKey']['endpoint'];
		queryValidityPeriodSummarys: Operations['objectQueries.queryValidityPeriodSummarys']['endpoint'];
		queryValidityPeriodSummaryByKey: Operations['objectQueries.queryValidityPeriodSummaryByKey']['endpoint'];
		queryCustomObjects: Operations['objectQueries.queryCustomObjects']['endpoint'];
		queryCustomObjectBykey: Operations['objectQueries.queryCustomObjectBykey']['endpoint'];
		queryContactSnapshots: Operations['objectQueries.queryContactSnapshots']['endpoint'];
		queryContactSnapshotByKey: Operations['objectQueries.queryContactSnapshotByKey']['endpoint'];
		queryRatingDetails: Operations['objectQueries.queryRatingDetails']['endpoint'];
		queryRatingDetailByKey: Operations['objectQueries.queryRatingDetailByKey']['endpoint'];
	};
	dataQueries: {
		getDataQueryJobs: Operations['dataQueries.getDataQueryJobs']['endpoint'];
		postDataQueryJob: Operations['dataQueries.postDataQueryJob']['endpoint'];
		deleteDataQueryJob: Operations['dataQueries.deleteDataQueryJob']['endpoint'];
		getDataQueryJob: Operations['dataQueries.getDataQueryJob']['endpoint'];
	};
	aggregateQueries: {
		postBatchQueryJob: Operations['aggregateQueries.postBatchQueryJob']['endpoint'];
		getLastBatchQueryJob: Operations['aggregateQueries.getLastBatchQueryJob']['endpoint'];
		deleteBatchQueryJob: Operations['aggregateQueries.deleteBatchQueryJob']['endpoint'];
		getBatchQueryJob: Operations['aggregateQueries.getBatchQueryJob']['endpoint'];
	};
	bulkData: {
		createBulkJob: Operations['bulkData.createBulkJob']['endpoint'];
		submitBulkJob: Operations['bulkData.submitBulkJob']['endpoint'];
		getBulkJobSummary: Operations['bulkData.getBulkJobSummary']['endpoint'];
		cancelBulkJob: Operations['bulkData.cancelBulkJob']['endpoint'];
		deleteAbortJob: Operations['bulkData.deleteAbortJob']['endpoint'];
		getBulkJobSummaries: Operations['bulkData.getBulkJobSummaries']['endpoint'];
		getMappingsForJob: Operations['bulkData.getMappingsForJob']['endpoint'];
	};
	dataLabeling: {
		postDataLabelingJob: Operations['dataLabeling.postDataLabelingJob']['endpoint'];
		getDataLabelingJob: Operations['dataLabeling.getDataLabelingJob']['endpoint'];
	};
	regenerate: {
		postRegenerateBookingTransaction: Operations['regenerate.postRegenerateBookingTransaction']['endpoint'];
		postRegenerateBillingTransaction: Operations['regenerate.postRegenerateBillingTransaction']['endpoint'];
		postCreateRevRecEvents: Operations['regenerate.postCreateRevRecEvents']['endpoint'];
		postGenerateRevRecEventsForDailyConsumption: Operations['regenerate.postGenerateRevRecEventsForDailyConsumption']['endpoint'];
	};
	dataBackfill: {
		postCreateBookingDateBackfillJob: Operations['dataBackfill.postCreateBookingDateBackfillJob']['endpoint'];
		getListBookingDateBackfillJobs: Operations['dataBackfill.getListBookingDateBackfillJobs']['endpoint'];
		getBookingDateBackfillJobById: Operations['dataBackfill.getBookingDateBackfillJobById']['endpoint'];
		putStopBookingDateBackfillJobById: Operations['dataBackfill.putStopBookingDateBackfillJobById']['endpoint'];
		getDataBackfillJobById: Operations['dataBackfill.getDataBackfillJobById']['endpoint'];
		putStopDataBackfillJobById: Operations['dataBackfill.putStopDataBackfillJobById']['endpoint'];
		getListDataBackfillJobs: Operations['dataBackfill.getListDataBackfillJobs']['endpoint'];
		getListAutoBackfillJob: Operations['dataBackfill.getListAutoBackfillJob']['endpoint'];
		postCreateAutoBackfillJob: Operations['dataBackfill.postCreateAutoBackfillJob']['endpoint'];
		getAutoBackfillJobById: Operations['dataBackfill.getAutoBackfillJobById']['endpoint'];
		putStopAutoBackfillJobById: Operations['dataBackfill.putStopAutoBackfillJobById']['endpoint'];
	};
	actions: {
		actionPostcreate: Operations['actions.actionPostcreate']['endpoint'];
		actionPostdelete: Operations['actions.actionPostdelete']['endpoint'];
		actionPostquery: Operations['actions.actionPostquery']['endpoint'];
		actionPostqueryMore: Operations['actions.actionPostqueryMore']['endpoint'];
		actionPostupdate: Operations['actions.actionPostupdate']['endpoint'];
	};
	files: {
		putFiles: Operations['files.putFiles']['endpoint'];
		getFileStatus: Operations['files.getFileStatus']['endpoint'];
	};
	imports: {
		objectGetimport: Operations['imports.objectGetimport']['endpoint'];
	};
	customExchangeRates: {
		getCustomExchangeRates: Operations['customExchangeRates.getCustomExchangeRates']['endpoint'];
	};
	attachments: {
		deleteAttachments: Operations['attachments.deleteAttachments']['endpoint'];
		getAttachments: Operations['attachments.getAttachments']['endpoint'];
		putAttachments: Operations['attachments.putAttachments']['endpoint'];
		getAttachmentsList: Operations['attachments.getAttachmentsList']['endpoint'];
	};
	metadata: {
		listMetadataObjects: Operations['metadata.listMetadataObjects']['endpoint'];
	};
} = {
	products: {
		objectPostproduct: operations['products.objectPostproduct'].endpoint,
		objectGetproduct: operations['products.objectGetproduct'].endpoint,
		objectPutproduct: operations['products.objectPutproduct'].endpoint,
		objectDeleteproduct: operations['products.objectDeleteproduct'].endpoint,
	},
	catalog: {
		getCatalog: operations['catalog.getCatalog'].endpoint,
		getProduct: operations['catalog.getProduct'].endpoint,
	},
	catalogGroups: {
		postCreateCatalogGroup:
			operations['catalogGroups.postCreateCatalogGroup'].endpoint,
		getListAllCatalogGroups:
			operations['catalogGroups.getListAllCatalogGroups'].endpoint,
		getRetrieveCatalogGroup:
			operations['catalogGroups.getRetrieveCatalogGroup'].endpoint,
		putUpdateCatalogGroup:
			operations['catalogGroups.putUpdateCatalogGroup'].endpoint,
		deleteCatalogGroup: operations['catalogGroups.deleteCatalogGroup'].endpoint,
	},
	productRatePlans: {
		getProductRatePlans:
			operations['productRatePlans.getProductRatePlans'].endpoint,
		getProductRatePlan:
			operations['productRatePlans.getProductRatePlan'].endpoint,
		getProductRatePlansByExternalId:
			operations['productRatePlans.getProductRatePlansByExternalId'].endpoint,
		objectPostproductRatePlan:
			operations['productRatePlans.objectPostproductRatePlan'].endpoint,
		objectGetproductRatePlan:
			operations['productRatePlans.objectGetproductRatePlan'].endpoint,
		objectPutproductRatePlan:
			operations['productRatePlans.objectPutproductRatePlan'].endpoint,
		objectDeleteproductRatePlan:
			operations['productRatePlans.objectDeleteproductRatePlan'].endpoint,
	},
	productRatePlanDefinitions: {
		postCreateProductRatePlanDefinition:
			operations[
				'productRatePlanDefinitions.postCreateProductRatePlanDefinition'
			].endpoint,
		getRetrieveProductRatePlanDefinitions:
			operations[
				'productRatePlanDefinitions.getRetrieveProductRatePlanDefinitions'
			].endpoint,
		getRetrieveProductRatePlanDefinition:
			operations[
				'productRatePlanDefinitions.getRetrieveProductRatePlanDefinition'
			].endpoint,
		deleteProductRatePlanDefnition:
			operations['productRatePlanDefinitions.deleteProductRatePlanDefnition']
				.endpoint,
	},
	productRatePlanCharges: {
		getRetrieveProductRatePlanCharge:
			operations['productRatePlanCharges.getRetrieveProductRatePlanCharge']
				.endpoint,
		objectPostproductRatePlanCharge:
			operations['productRatePlanCharges.objectPostproductRatePlanCharge']
				.endpoint,
		objectGetproductRatePlanCharge:
			operations['productRatePlanCharges.objectGetproductRatePlanCharge']
				.endpoint,
		objectPutproductRatePlanCharge:
			operations['productRatePlanCharges.objectPutproductRatePlanCharge']
				.endpoint,
		objectDeleteproductRatePlanCharge:
			operations['productRatePlanCharges.objectDeleteproductRatePlanCharge']
				.endpoint,
	},
	productChargeDefinitions: {
		postCreateProductChargeDefinition:
			operations['productChargeDefinitions.postCreateProductChargeDefinition']
				.endpoint,
		getRetrieveProductChargeDefinitions:
			operations['productChargeDefinitions.getRetrieveProductChargeDefinitions']
				.endpoint,
		postCreateProductChargeDefinitionBulk:
			operations[
				'productChargeDefinitions.postCreateProductChargeDefinitionBulk'
			].endpoint,
		putUpdateProductChargeDefinitionBulk:
			operations[
				'productChargeDefinitions.putUpdateProductChargeDefinitionBulk'
			].endpoint,
		getRetrieveProductChargeDefinition:
			operations['productChargeDefinitions.getRetrieveProductChargeDefinition']
				.endpoint,
		putUpdateProductChargeDefinition:
			operations['productChargeDefinitions.putUpdateProductChargeDefinition']
				.endpoint,
		deleteProductChargeDefnition:
			operations['productChargeDefinitions.deleteProductChargeDefnition']
				.endpoint,
	},
	productRatePlanChargeTiers: {
		objectGetproductRatePlanChargeTier:
			operations[
				'productRatePlanChargeTiers.objectGetproductRatePlanChargeTier'
			].endpoint,
		objectPutproductRatePlanChargeTier:
			operations[
				'productRatePlanChargeTiers.objectPutproductRatePlanChargeTier'
			].endpoint,
	},
	zuoraRevenueIntegration: {
		putRevProAccountingCodes:
			operations['zuoraRevenueIntegration.putRevProAccountingCodes'].endpoint,
	},
	commerce: {
		batchQueryAttributeMetadataForProductRatePlans:
			operations['commerce.batchQueryAttributeMetadataForProductRatePlans']
				.endpoint,
		createBillableMetric: operations['commerce.createBillableMetric'].endpoint,
		getBillableMetrics: operations['commerce.getBillableMetrics'].endpoint,
		getBillableMetric: operations['commerce.getBillableMetric'].endpoint,
		updateBillableMetric: operations['commerce.updateBillableMetric'].endpoint,
		deleteBillableMetric: operations['commerce.deleteBillableMetric'].endpoint,
		createFeature: operations['commerce.createFeature'].endpoint,
		getFeatures: operations['commerce.getFeatures'].endpoint,
		updateFeature: operations['commerce.updateFeature'].endpoint,
		searchFeatures: operations['commerce.searchFeatures'].endpoint,
		getFeature: operations['commerce.getFeature'].endpoint,
		deleteFeature: operations['commerce.deleteFeature'].endpoint,
		createProductRatePlanChargeWithDynamicPricing:
			operations['commerce.createProductRatePlanChargeWithDynamicPricing']
				.endpoint,
		updateProductRatePlanChargeWithDynamicPricing:
			operations['commerce.updateProductRatePlanChargeWithDynamicPricing']
				.endpoint,
		batchQueryProductRatePlanChargesWithDynamicPricing:
			operations['commerce.batchQueryProductRatePlanChargesWithDynamicPricing']
				.endpoint,
		queryProductRatePlanChargeWithDynamicPricing:
			operations['commerce.queryProductRatePlanChargeWithDynamicPricing']
				.endpoint,
		createProduct: operations['commerce.createProduct'].endpoint,
		updateProduct: operations['commerce.updateProduct'].endpoint,
		createPlan: operations['commerce.createPlan'].endpoint,
		updateProductRatePlan:
			operations['commerce.updateProductRatePlan'].endpoint,
		queryCommerceProductRatePlans:
			operations['commerce.queryCommerceProductRatePlans'].endpoint,
		queryCommercePlansList:
			operations['commerce.queryCommercePlansList'].endpoint,
		createEntitlementDefinition:
			operations['commerce.createEntitlementDefinition'].endpoint,
		updateEntitlementDefinition:
			operations['commerce.updateEntitlementDefinition'].endpoint,
		getEntitlementDefinition:
			operations['commerce.getEntitlementDefinition'].endpoint,
		getProductByKey: operations['commerce.getProductByKey'].endpoint,
		addProductFeature: operations['commerce.addProductFeature'].endpoint,
		queryLegacyProducts: operations['commerce.queryLegacyProducts'].endpoint,
		updateTier: operations['commerce.updateTier'].endpoint,
		queryPurchaseOptionsbyPrpid:
			operations['commerce.queryPurchaseOptionsbyPrpid'].endpoint,
		getEntitlementAuditEvents:
			operations['commerce.getEntitlementAuditEvents'].endpoint,
		authorizeEntitlementConsumption:
			operations['commerce.authorizeEntitlementConsumption'].endpoint,
		validateEntitlementsByTag:
			operations['commerce.validateEntitlementsByTag'].endpoint,
		validateEntitlementFeatures:
			operations['commerce.validateEntitlementFeatures'].endpoint,
		bulkGrantEntitlements:
			operations['commerce.bulkGrantEntitlements'].endpoint,
		bulkRevokeEntitlements:
			operations['commerce.bulkRevokeEntitlements'].endpoint,
		validateEntitlementAccess:
			operations['commerce.validateEntitlementAccess'].endpoint,
		createEntitlementGrants:
			operations['commerce.createEntitlementGrants'].endpoint,
		getEntitlementGrants: operations['commerce.getEntitlementGrants'].endpoint,
		getEntitlementGrant: operations['commerce.getEntitlementGrant'].endpoint,
		updateEntitlementGrant:
			operations['commerce.updateEntitlementGrant'].endpoint,
		updateEntitlementGrantState:
			operations['commerce.updateEntitlementGrantState'].endpoint,
	},
	accounts: {
		postAccount: operations['accounts.postAccount'].endpoint,
		deleteAccount: operations['accounts.deleteAccount'].endpoint,
		getAccount: operations['accounts.getAccount'].endpoint,
		putAccount: operations['accounts.putAccount'].endpoint,
		getAccountPaymentMethods:
			operations['accounts.getAccountPaymentMethods'].endpoint,
		getAccountPaymentMethodCascading:
			operations['accounts.getAccountPaymentMethodCascading'].endpoint,
		putAccountPaymentMethodCascading:
			operations['accounts.putAccountPaymentMethodCascading'].endpoint,
		getAcountDefaultPaymentMethod:
			operations['accounts.getAcountDefaultPaymentMethod'].endpoint,
		getAccountSummary: operations['accounts.getAccountSummary'].endpoint,
	},
	contacts: {
		postCreateContact: operations['contacts.postCreateContact'].endpoint,
		deleteContact: operations['contacts.deleteContact'].endpoint,
		getContact: operations['contacts.getContact'].endpoint,
		putContact: operations['contacts.putContact'].endpoint,
		transferContent: operations['contacts.transferContent'].endpoint,
		putScrubContact: operations['contacts.putScrubContact'].endpoint,
	},
	contactSnapshots: {
		getContactSnapshot:
			operations['contactSnapshots.getContactSnapshot'].endpoint,
	},
	signUp: { postSignUp: operations['signUp.postSignUp'].endpoint },
	orders: {
		postPreviewOrder: operations['orders.postPreviewOrder'].endpoint,
		postPreviewOrderAsynchronously:
			operations['orders.postPreviewOrderAsynchronously'].endpoint,
		getAllOrders: operations['orders.getAllOrders'].endpoint,
		postOrder: operations['orders.postOrder'].endpoint,
		postCreateOrderAsynchronously:
			operations['orders.postCreateOrderAsynchronously'].endpoint,
		deleteOrder: operations['orders.deleteOrder'].endpoint,
		getOrder: operations['orders.getOrder'].endpoint,
		putOrder: operations['orders.putOrder'].endpoint,
		deleteOrderAsynchronously:
			operations['orders.deleteOrderAsynchronously'].endpoint,
		getJobStatusAndResponse:
			operations['orders.getJobStatusAndResponse'].endpoint,
		getOrdersBySubscriptionOwner:
			operations['orders.getOrdersBySubscriptionOwner'].endpoint,
		getOrdersBySubscriptionNumber:
			operations['orders.getOrdersBySubscriptionNumber'].endpoint,
		getOrdersByInvoiceOwner:
			operations['orders.getOrdersByInvoiceOwner'].endpoint,
		putUpdateOrderCustomFields:
			operations['orders.putUpdateOrderCustomFields'].endpoint,
		putUpdateSubscriptionCustomFields:
			operations['orders.putUpdateSubscriptionCustomFields'].endpoint,
		putOrderTriggerDates: operations['orders.putOrderTriggerDates'].endpoint,
		putOrderActivate: operations['orders.putOrderActivate'].endpoint,
		putOrderCancel: operations['orders.putOrderCancel'].endpoint,
		rescanCommitmentAccountAssociations:
			operations['orders.rescanCommitmentAccountAssociations'].endpoint,
		getOrderDeltaMetricsByOrderNumber:
			operations['orders.getOrderDeltaMetricsByOrderNumber'].endpoint,
		getPendingOrdersBySubscriptionNumber:
			operations['orders.getPendingOrdersBySubscriptionNumber'].endpoint,
	},
	orderActions: {
		putOrderActions: operations['orderActions.putOrderActions'].endpoint,
	},
	orderLineItems: {
		getOrderLineItem: operations['orderLineItems.getOrderLineItem'].endpoint,
		putOrderLineItem: operations['orderLineItems.putOrderLineItem'].endpoint,
		postOrderLineItems:
			operations['orderLineItems.postOrderLineItems'].endpoint,
	},
	fulfillments: {
		createFulfillment: operations['fulfillments.createFulfillment'].endpoint,
		deleteFulfillment: operations['fulfillments.deleteFulfillment'].endpoint,
		getFulfillment: operations['fulfillments.getFulfillment'].endpoint,
		putFulfillment: operations['fulfillments.putFulfillment'].endpoint,
		createFulfillmentItem:
			operations['fulfillments.createFulfillmentItem'].endpoint,
		deleteFulfillmentItem:
			operations['fulfillments.deleteFulfillmentItem'].endpoint,
		getFulfillmentItem: operations['fulfillments.getFulfillmentItem'].endpoint,
		putFulfillmentItem: operations['fulfillments.putFulfillmentItem'].endpoint,
	},
	ramps: {
		getRampByRampNumber: operations['ramps.getRampByRampNumber'].endpoint,
		getRampMetricsByRampNumber:
			operations['ramps.getRampMetricsByRampNumber'].endpoint,
		getRampsBySubscriptionKey:
			operations['ramps.getRampsBySubscriptionKey'].endpoint,
		getRampMetricsBySubscriptionKey:
			operations['ramps.getRampMetricsBySubscriptionKey'].endpoint,
		getRampMetricsByOrderNumber:
			operations['ramps.getRampMetricsByOrderNumber'].endpoint,
	},
	subscriptions: {
		postPreviewSubscription:
			operations['subscriptions.postPreviewSubscription'].endpoint,
		previewExistingSubscription:
			operations['subscriptions.previewExistingSubscription'].endpoint,
		postSubscription: operations['subscriptions.postSubscription'].endpoint,
		getSubscriptionsByAccount:
			operations['subscriptions.getSubscriptionsByAccount'].endpoint,
		getSubscriptionsByKey:
			operations['subscriptions.getSubscriptionsByKey'].endpoint,
		putSubscription: operations['subscriptions.putSubscription'].endpoint,
		getSubscriptionsByKeyAndVersion:
			operations['subscriptions.getSubscriptionsByKeyAndVersion'].endpoint,
		putRenewSubscription:
			operations['subscriptions.putRenewSubscription'].endpoint,
		putCancelSubscription:
			operations['subscriptions.putCancelSubscription'].endpoint,
		putResumeSubscription:
			operations['subscriptions.putResumeSubscription'].endpoint,
		putSuspendSubscription:
			operations['subscriptions.putSuspendSubscription'].endpoint,
		putDeleteSubscription:
			operations['subscriptions.putDeleteSubscription'].endpoint,
		putUpdateSubscriptionCustomFieldsOfAspecifiedVersion:
			operations[
				'subscriptions.putUpdateSubscriptionCustomFieldsOfAspecifiedVersion'
			].endpoint,
		getMetricsBySubscriptionNumbers:
			operations['subscriptions.getMetricsBySubscriptionNumbers'].endpoint,
	},
	ratePlans: { getRatePlan: operations['ratePlans.getRatePlan'].endpoint },
	omnichannelSubscriptions: {
		postOmnichannelSubscription:
			operations['omnichannelSubscriptions.postOmnichannelSubscription']
				.endpoint,
		getOmnichannelSubscription:
			operations['omnichannelSubscriptions.getOmnichannelSubscription']
				.endpoint,
		deleteOmnichannelSubscription:
			operations['omnichannelSubscriptions.deleteOmnichannelSubscription']
				.endpoint,
	},
	prepaidWithDrawdown: {
		postReverseRollover:
			operations['prepaidWithDrawdown.postReverseRollover'].endpoint,
		postRollover: operations['prepaidWithDrawdown.postRollover'].endpoint,
		expirePrepaidFunds:
			operations['prepaidWithDrawdown.expirePrepaidFunds'].endpoint,
	},
	usage: {
		getUsageRateDetailByInvoiceItem:
			operations['usage.getUsageRateDetailByInvoiceItem'].endpoint,
		objectPostusage: operations['usage.objectPostusage'].endpoint,
		objectDeleteusage: operations['usage.objectDeleteusage'].endpoint,
		objectGetusage: operations['usage.objectGetusage'].endpoint,
		objectPutusage: operations['usage.objectPutusage'].endpoint,
	},
	meters: {
		runSpecificVersionOfMeter:
			operations['meters.runSpecificVersionOfMeter'].endpoint,
		stopMeterVersion: operations['meters.stopMeterVersion'].endpoint,
		testSpecificVersionOfMeter:
			operations['meters.testSpecificVersionOfMeter'].endpoint,
		retrieveMeterSummaryData:
			operations['meters.retrieveMeterSummaryData'].endpoint,
		getRunStatusOfSpecificMeterVersion:
			operations['meters.getRunStatusOfSpecificMeterVersion'].endpoint,
	},
	auditTrail: {
		getAuditTrailEntriesForMeter:
			operations['auditTrail.getAuditTrailEntriesForMeter'].endpoint,
		getAuditTrailExportJobs:
			operations['auditTrail.getAuditTrailExportJobs'].endpoint,
		createAuditTrailExportJob:
			operations['auditTrail.createAuditTrailExportJob'].endpoint,
		getPresignedUrlforMeterExport:
			operations['auditTrail.getPresignedUrlforMeterExport'].endpoint,
		listPrefetchAuditRecords:
			operations['auditTrail.listPrefetchAuditRecords'].endpoint,
	},
	dataIngestion: {
		ingestUsageEvents: operations['dataIngestion.ingestUsageEvents'].endpoint,
	},
	eventStore: {
		getLatestQueryJobOfSpecificEventStore:
			operations['eventStore.getLatestQueryJobOfSpecificEventStore'].endpoint,
		truncateEventStore: operations['eventStore.truncateEventStore'].endpoint,
		submitEventStoreQuery:
			operations['eventStore.submitEventStoreQuery'].endpoint,
		getQueryResultsForEventStore:
			operations['eventStore.getQueryResultsForEventStore'].endpoint,
	},
	commitments: {
		getCommitments: operations['commitments.getCommitments'].endpoint,
		getCommitmentByKey: operations['commitments.getCommitmentByKey'].endpoint,
		getCommitmentPeriods:
			operations['commitments.getCommitmentPeriods'].endpoint,
		getCommitmentBalancePreview:
			operations['commitments.getCommitmentBalancePreview'].endpoint,
		listCommitmentSchedules:
			operations['commitments.listCommitmentSchedules'].endpoint,
		expirePrepayment: operations['commitments.expirePrepayment'].endpoint,
		listCommitmentHistoricalChanges:
			operations['commitments.listCommitmentHistoricalChanges'].endpoint,
	},
	deliveryAdjustments: {
		getSubscriptionAdjustments:
			operations['deliveryAdjustments.getSubscriptionAdjustments'].endpoint,
		createAdjustment:
			operations['deliveryAdjustments.createAdjustment'].endpoint,
		previewAdjustment:
			operations['deliveryAdjustments.previewAdjustment'].endpoint,
		getAdjustment: operations['deliveryAdjustments.getAdjustment'].endpoint,
		putCancelAdjustment:
			operations['deliveryAdjustments.putCancelAdjustment'].endpoint,
	},
	billingDocuments: {
		getBillingDocuments:
			operations['billingDocuments.getBillingDocuments'].endpoint,
		postBillingDocumentFilesDeletionJob:
			operations['billingDocuments.postBillingDocumentFilesDeletionJob']
				.endpoint,
		getBillingDocumentFilesDeletionJob:
			operations['billingDocuments.getBillingDocumentFilesDeletionJob']
				.endpoint,
		postGenerateBillingDocuments:
			operations['billingDocuments.postGenerateBillingDocuments'].endpoint,
	},
	invoices: {
		postStandaloneInvoice:
			operations['invoices.postStandaloneInvoice'].endpoint,
		putBatchUpdateInvoices:
			operations['invoices.putBatchUpdateInvoices'].endpoint,
		postStandaloneInvoices:
			operations['invoices.postStandaloneInvoices'].endpoint,
		postPostInvoices: operations['invoices.postPostInvoices'].endpoint,
		getInvoicePdfStatus: operations['invoices.getInvoicePdfStatus'].endpoint,
		deleteDeleteInvoice: operations['invoices.deleteDeleteInvoice'].endpoint,
		getGetInvoice: operations['invoices.getGetInvoice'].endpoint,
		putUpdateInvoice: operations['invoices.putUpdateInvoice'].endpoint,
		cancelInvoice: operations['invoices.cancelInvoice'].endpoint,
		getInvoiceApplicationParts:
			operations['invoices.getInvoiceApplicationParts'].endpoint,
		postEmailInvoice: operations['invoices.postEmailInvoice'].endpoint,
		getInvoiceFiles: operations['invoices.getInvoiceFiles'].endpoint,
		getInvoiceItems: operations['invoices.getInvoiceItems'].endpoint,
		getTaxationItemsOfInvoiceItem:
			operations['invoices.getTaxationItemsOfInvoiceItem'].endpoint,
		putReverseInvoice: operations['invoices.putReverseInvoice'].endpoint,
		splitInvoice: operations['invoices.splitInvoice'].endpoint,
		postInvTaxationItems: operations['invoices.postInvTaxationItems'].endpoint,
		writeOffInvoiceAsync: operations['invoices.writeOffInvoiceAsync'].endpoint,
		retrieveInvoiceWriteOffAsyncJob:
			operations['invoices.retrieveInvoiceWriteOffAsyncJob'].endpoint,
		putWriteOffInvoice: operations['invoices.putWriteOffInvoice'].endpoint,
		unpostInvoice: operations['invoices.unpostInvoice'].endpoint,
	},
	creditMemos: {
		getCreditMemos: operations['creditMemos.getCreditMemos'].endpoint,
		postCreditMemoFromPrpc:
			operations['creditMemos.postCreditMemoFromPrpc'].endpoint,
		postCreateCreditMemos:
			operations['creditMemos.postCreateCreditMemos'].endpoint,
		putUpdateCreditMemos:
			operations['creditMemos.putUpdateCreditMemos'].endpoint,
		getCreditMemoPdfStatus:
			operations['creditMemos.getCreditMemoPdfStatus'].endpoint,
		getTaxationItemsOfCreditMemoItem:
			operations['creditMemos.getTaxationItemsOfCreditMemoItem'].endpoint,
		putWriteOffCreditMemo:
			operations['creditMemos.putWriteOffCreditMemo'].endpoint,
		deleteCreditMemo: operations['creditMemos.deleteCreditMemo'].endpoint,
		getCreditMemo: operations['creditMemos.getCreditMemo'].endpoint,
		putUpdateCreditMemo: operations['creditMemos.putUpdateCreditMemo'].endpoint,
		putApplyCreditMemo: operations['creditMemos.putApplyCreditMemo'].endpoint,
		putCancelCreditMemo: operations['creditMemos.putCancelCreditMemo'].endpoint,
		postEmailCreditMemo: operations['creditMemos.postEmailCreditMemo'].endpoint,
		getCreditMemoFiles: operations['creditMemos.getCreditMemoFiles'].endpoint,
		getCreditMemoItems: operations['creditMemos.getCreditMemoItems'].endpoint,
		getCreditMemoItem: operations['creditMemos.getCreditMemoItem'].endpoint,
		getCreditMemoParts: operations['creditMemos.getCreditMemoParts'].endpoint,
		getCreditMemoPart: operations['creditMemos.getCreditMemoPart'].endpoint,
		postCreditMemoPdf: operations['creditMemos.postCreditMemoPdf'].endpoint,
		putPostCreditMemo: operations['creditMemos.putPostCreditMemo'].endpoint,
		postRefundCreditMemo:
			operations['creditMemos.postRefundCreditMemo'].endpoint,
		putReverseCreditMemo:
			operations['creditMemos.putReverseCreditMemo'].endpoint,
		postCmTaxationItems: operations['creditMemos.postCmTaxationItems'].endpoint,
		putUnapplyCreditMemo:
			operations['creditMemos.putUnapplyCreditMemo'].endpoint,
		putUnpostCreditMemo: operations['creditMemos.putUnpostCreditMemo'].endpoint,
		postCreditMemoFromInvoice:
			operations['creditMemos.postCreditMemoFromInvoice'].endpoint,
		getUnapplyCreditMemoAsyncJob:
			operations['creditMemos.getUnapplyCreditMemoAsyncJob'].endpoint,
		getApplyCreditMemoAsyncJob:
			operations['creditMemos.getApplyCreditMemoAsyncJob'].endpoint,
		applyCreditMemoAsync:
			operations['creditMemos.applyCreditMemoAsync'].endpoint,
		unapplyCreditMemoAsync:
			operations['creditMemos.unapplyCreditMemoAsync'].endpoint,
	},
	debitMemos: {
		getDebitMemos: operations['debitMemos.getDebitMemos'].endpoint,
		postDebitMemoFromPrpc:
			operations['debitMemos.postDebitMemoFromPrpc'].endpoint,
		putUpdateDebitMemosDueDates:
			operations['debitMemos.putUpdateDebitMemosDueDates'].endpoint,
		postCreateDebitMemos:
			operations['debitMemos.postCreateDebitMemos'].endpoint,
		putUpdateDebitMemos: operations['debitMemos.putUpdateDebitMemos'].endpoint,
		getDebitMemoPdfStatus:
			operations['debitMemos.getDebitMemoPdfStatus'].endpoint,
		getDebitMemoApplicationParts:
			operations['debitMemos.getDebitMemoApplicationParts'].endpoint,
		getTaxationItemsOfDebitMemoItem:
			operations['debitMemos.getTaxationItemsOfDebitMemoItem'].endpoint,
		deleteDebitMemo: operations['debitMemos.deleteDebitMemo'].endpoint,
		getDebitMemo: operations['debitMemos.getDebitMemo'].endpoint,
		putDebitMemo: operations['debitMemos.putDebitMemo'].endpoint,
		putCancelDebitMemo: operations['debitMemos.putCancelDebitMemo'].endpoint,
		postDebitMemoCollect:
			operations['debitMemos.postDebitMemoCollect'].endpoint,
		postEmailDebitMemo: operations['debitMemos.postEmailDebitMemo'].endpoint,
		getDebitMemoFiles: operations['debitMemos.getDebitMemoFiles'].endpoint,
		getDebitMemoItems: operations['debitMemos.getDebitMemoItems'].endpoint,
		getDebitMemoItem: operations['debitMemos.getDebitMemoItem'].endpoint,
		postDebitMemoPdf: operations['debitMemos.postDebitMemoPdf'].endpoint,
		putPostDebitMemo: operations['debitMemos.putPostDebitMemo'].endpoint,
		postDmTaxationItems: operations['debitMemos.postDmTaxationItems'].endpoint,
		putUnpostDebitMemo: operations['debitMemos.putUnpostDebitMemo'].endpoint,
		postDebitMemoFromInvoice:
			operations['debitMemos.postDebitMemoFromInvoice'].endpoint,
		putWriteOffDebitMemo:
			operations['debitMemos.putWriteOffDebitMemo'].endpoint,
	},
	eInvoicing: {
		getEinvoicingServiceProviders:
			operations['eInvoicing.getEinvoicingServiceProviders'].endpoint,
		postEinvoicingServiceProvider:
			operations['eInvoicing.postEinvoicingServiceProvider'].endpoint,
		deleteEinvoicingServiceProvider:
			operations['eInvoicing.deleteEinvoicingServiceProvider'].endpoint,
		getEinvoicingServiceProvider:
			operations['eInvoicing.getEinvoicingServiceProvider'].endpoint,
		putUpdateEinvoicingServiceProvider:
			operations['eInvoicing.putUpdateEinvoicingServiceProvider'].endpoint,
		getEinvoicingBusinessRegions:
			operations['eInvoicing.getEinvoicingBusinessRegions'].endpoint,
		postCreateEinvoicingBusinessRegion:
			operations['eInvoicing.postCreateEinvoicingBusinessRegion'].endpoint,
		deleteEinvoicingBusinessRegion:
			operations['eInvoicing.deleteEinvoicingBusinessRegion'].endpoint,
		getEinvoicingBusinessRegion:
			operations['eInvoicing.getEinvoicingBusinessRegion'].endpoint,
		putUpdateEinvoicingBusinessRegion:
			operations['eInvoicing.putUpdateEinvoicingBusinessRegion'].endpoint,
		getEinvoiceMandates: operations['eInvoicing.getEinvoiceMandates'].endpoint,
		getEinvoiceMandateOnInvoice:
			operations['eInvoicing.getEinvoiceMandateOnInvoice'].endpoint,
		getEinvoiceCreditMemoMandate:
			operations['eInvoicing.getEinvoiceCreditMemoMandate'].endpoint,
		getEinvoiceDebitMemoMandate:
			operations['eInvoicing.getEinvoiceDebitMemoMandate'].endpoint,
		cancelEinvoiceByInvoiceKey:
			operations['eInvoicing.cancelEinvoiceByInvoiceKey'].endpoint,
		getEinvoiceFileTemplates:
			operations['eInvoicing.getEinvoiceFileTemplates'].endpoint,
		postCreateEinvoiceFileTemplate:
			operations['eInvoicing.postCreateEinvoiceFileTemplate'].endpoint,
		deleteEinvoiceFileTemplate:
			operations['eInvoicing.deleteEinvoiceFileTemplate'].endpoint,
		getEinvoiceFileTemplate:
			operations['eInvoicing.getEinvoiceFileTemplate'].endpoint,
		putEinvoiceFileTemplate:
			operations['eInvoicing.putEinvoiceFileTemplate'].endpoint,
		updateInvoiceInvokeSyncStatus:
			operations['eInvoicing.updateInvoiceInvokeSyncStatus'].endpoint,
		updateDebitMemoInvokeSyncStatus:
			operations['eInvoicing.updateDebitMemoInvokeSyncStatus'].endpoint,
		updateCreditMemoInvokeSyncStatus:
			operations['eInvoicing.updateCreditMemoInvokeSyncStatus'].endpoint,
		putGenerationEinvoiceGenerationForInvoices:
			operations['eInvoicing.putGenerationEinvoiceGenerationForInvoices']
				.endpoint,
		putGenerateEinvoiceFileForCreditMemo:
			operations['eInvoicing.putGenerateEinvoiceFileForCreditMemo'].endpoint,
		putGenerateEinvoiceFileForDebitMemo:
			operations['eInvoicing.putGenerateEinvoiceFileForDebitMemo'].endpoint,
		createEinvoiceLifecycleStatusUpdate:
			operations['eInvoicing.createEinvoiceLifecycleStatusUpdate'].endpoint,
		getEinvoiceLifecycleStatusUpdates:
			operations['eInvoicing.getEinvoiceLifecycleStatusUpdates'].endpoint,
		getEinvoiceLifecycleStatusUpdate:
			operations['eInvoicing.getEinvoiceLifecycleStatusUpdate'].endpoint,
		reconcileEcompliance:
			operations['eInvoicing.reconcileEcompliance'].endpoint,
		triggerEcomplianceRequest:
			operations['eInvoicing.triggerEcomplianceRequest'].endpoint,
		regenerateEcomplianceRequest:
			operations['eInvoicing.regenerateEcomplianceRequest'].endpoint,
	},
	eReporting: {
		getEreportingTemplates:
			operations['eReporting.getEreportingTemplates'].endpoint,
		createEreportingTemplate:
			operations['eReporting.createEreportingTemplate'].endpoint,
		deleteEreportingTemplate:
			operations['eReporting.deleteEreportingTemplate'].endpoint,
		getEreportingTemplate:
			operations['eReporting.getEreportingTemplate'].endpoint,
		updateEreportingTemplate:
			operations['eReporting.updateEreportingTemplate'].endpoint,
		listEreportingBusinessRegions:
			operations['eReporting.listEreportingBusinessRegions'].endpoint,
		createEreportingBusinessRegion:
			operations['eReporting.createEreportingBusinessRegion'].endpoint,
		deleteEreportingBusinessRegion:
			operations['eReporting.deleteEreportingBusinessRegion'].endpoint,
		getEreportingBusinessRegion:
			operations['eReporting.getEreportingBusinessRegion'].endpoint,
		updateEreportingBusinessRegion:
			operations['eReporting.updateEreportingBusinessRegion'].endpoint,
		getEreportingRequests:
			operations['eReporting.getEreportingRequests'].endpoint,
		getEreportingRequest:
			operations['eReporting.getEreportingRequest'].endpoint,
	},
	invoiceSchedules: {
		postCreateInvoiceSchedule:
			operations['invoiceSchedules.postCreateInvoiceSchedule'].endpoint,
		deleteInvoiceSchedule:
			operations['invoiceSchedules.deleteInvoiceSchedule'].endpoint,
		getInvoiceSchedule:
			operations['invoiceSchedules.getInvoiceSchedule'].endpoint,
		putUpdateInvoiceSchedule:
			operations['invoiceSchedules.putUpdateInvoiceSchedule'].endpoint,
		postExecuteInvoiceSchedule:
			operations['invoiceSchedules.postExecuteInvoiceSchedule'].endpoint,
		putPauseInvoiceSchedule:
			operations['invoiceSchedules.putPauseInvoiceSchedule'].endpoint,
		putResumeInvoiceSchedule:
			operations['invoiceSchedules.putResumeInvoiceSchedule'].endpoint,
		detachChargesFromInvoiceSchedule:
			operations['invoiceSchedules.detachChargesFromInvoiceSchedule'].endpoint,
		attachChargesToInvoiceSchedule:
			operations['invoiceSchedules.attachChargesToInvoiceSchedule'].endpoint,
	},
	taxationItems: {
		objectPosttaxationItem:
			operations['taxationItems.objectPosttaxationItem'].endpoint,
		deleteTaxationItem: operations['taxationItems.deleteTaxationItem'].endpoint,
		getTaxationItem: operations['taxationItems.getTaxationItem'].endpoint,
		putTaxationItem: operations['taxationItems.putTaxationItem'].endpoint,
	},
	sequenceSets: {
		getSequenceSets: operations['sequenceSets.getSequenceSets'].endpoint,
		postSequenceSets: operations['sequenceSets.postSequenceSets'].endpoint,
		deleteSequenceSet: operations['sequenceSets.deleteSequenceSet'].endpoint,
		getSequenceSet: operations['sequenceSets.getSequenceSet'].endpoint,
		putSequenceSet: operations['sequenceSets.putSequenceSet'].endpoint,
	},
	operations: {
		postBillingPreview: operations['operations.postBillingPreview'].endpoint,
		postTransactionInvoicePayment:
			operations['operations.postTransactionInvoicePayment'].endpoint,
		getOperationJob: operations['operations.getOperationJob'].endpoint,
		createBulkPdftoZipgeneration:
			operations['operations.createBulkPdftoZipgeneration'].endpoint,
		getBulkPdftoZipgeneration:
			operations['operations.getBulkPdftoZipgeneration'].endpoint,
	},
	billRun: {
		postCreateBillRun: operations['billRun.postCreateBillRun'].endpoint,
		deleteDeleteBillRun: operations['billRun.deleteDeleteBillRun'].endpoint,
		getBillRun: operations['billRun.getBillRun'].endpoint,
		putCancelBillRun: operations['billRun.putCancelBillRun'].endpoint,
		putPostBillRun: operations['billRun.putPostBillRun'].endpoint,
		postEmailBillingDocumentsfromBillRun:
			operations['billRun.postEmailBillingDocumentsfromBillRun'].endpoint,
	},
	billingPreviewRun: {
		postBillingPreviewRun:
			operations['billingPreviewRun.postBillingPreviewRun'].endpoint,
		getBillingPreviewRun:
			operations['billingPreviewRun.getBillingPreviewRun'].endpoint,
	},
	paymentMethods: {
		postPaymentMethods:
			operations['paymentMethods.postPaymentMethods'].endpoint,
		postPaymentMethodsDecryption:
			operations['paymentMethods.postPaymentMethodsDecryption'].endpoint,
		deletePaymentMethods:
			operations['paymentMethods.deletePaymentMethods'].endpoint,
		getPaymentMethod: operations['paymentMethods.getPaymentMethod'].endpoint,
		putPaymentMethod: operations['paymentMethods.putPaymentMethod'].endpoint,
		putVerifyPaymentMethods:
			operations['paymentMethods.putVerifyPaymentMethods'].endpoint,
		putScrubPaymentMethods:
			operations['paymentMethods.putScrubPaymentMethods'].endpoint,
		getBankAccountBalance:
			operations['paymentMethods.getBankAccountBalance'].endpoint,
		addGatewayProfileData:
			operations['paymentMethods.addGatewayProfileData'].endpoint,
		getWalletDomains: operations['paymentMethods.getWalletDomains'].endpoint,
		registerWalletDomain:
			operations['paymentMethods.registerWalletDomain'].endpoint,
		deleteUnregisterWalletDomain:
			operations['paymentMethods.deleteUnregisterWalletDomain'].endpoint,
	},
	paymentMethodSnapshots: {
		objectGetpaymentMethodSnapshot:
			operations['paymentMethodSnapshots.objectGetpaymentMethodSnapshot']
				.endpoint,
	},
	paymentMethodTransactionLogs: {
		objectGetpaymentMethodTransactionLog:
			operations[
				'paymentMethodTransactionLogs.objectGetpaymentMethodTransactionLog'
			].endpoint,
	},
	paymentMethodUpdater: {
		getPaymentMethodUpdaterInstances:
			operations['paymentMethodUpdater.getPaymentMethodUpdaterInstances']
				.endpoint,
		postPaymentMethodUpdaterBatch:
			operations['paymentMethodUpdater.postPaymentMethodUpdaterBatch'].endpoint,
	},
	customPaymentMethodTypes: {
		postCreateDraftOpenPaymentMethodType:
			operations[
				'customPaymentMethodTypes.postCreateDraftOpenPaymentMethodType'
			].endpoint,
		putPublishOpenPaymentMethodType:
			operations['customPaymentMethodTypes.putPublishOpenPaymentMethodType']
				.endpoint,
		putUpdateOpenPaymentMethodType:
			operations['customPaymentMethodTypes.putUpdateOpenPaymentMethodType']
				.endpoint,
		getOpenPaymentMethodTypeRevision:
			operations['customPaymentMethodTypes.getOpenPaymentMethodTypeRevision']
				.endpoint,
		getOpenPaymentMethodTypePublish:
			operations['customPaymentMethodTypes.getOpenPaymentMethodTypePublish']
				.endpoint,
	},
	paymentAuthorization: {
		postCreateAuthorization:
			operations['paymentAuthorization.postCreateAuthorization'].endpoint,
		postCancelAuthorization:
			operations['paymentAuthorization.postCancelAuthorization'].endpoint,
	},
	paymentGateways: {
		getPaymentgateways:
			operations['paymentGateways.getPaymentgateways'].endpoint,
		triggerPreDebitNotification:
			operations['paymentGateways.triggerPreDebitNotification'].endpoint,
	},
	paymentGatewayReconciliation: {
		postReversePayment:
			operations['paymentGatewayReconciliation.postReversePayment'].endpoint,
		postRejectPayment:
			operations['paymentGatewayReconciliation.postRejectPayment'].endpoint,
		postSettlePayment:
			operations['paymentGatewayReconciliation.postSettlePayment'].endpoint,
		postReconcileRefund:
			operations['paymentGatewayReconciliation.postReconcileRefund'].endpoint,
	},
	payments: {
		getRetrieveAllPayments:
			operations['payments.getRetrieveAllPayments'].endpoint,
		postCreatePayment: operations['payments.postCreatePayment'].endpoint,
		putUpdatePayment: operations['payments.putUpdatePayment'].endpoint,
		deletePayment: operations['payments.deletePayment'].endpoint,
		getPayment: operations['payments.getPayment'].endpoint,
		putApplyPayment: operations['payments.putApplyPayment'].endpoint,
		putCancelPayment: operations['payments.putCancelPayment'].endpoint,
		getPaymentParts: operations['payments.getPaymentParts'].endpoint,
		getPaymentPart: operations['payments.getPaymentPart'].endpoint,
		getPaymentItemParts: operations['payments.getPaymentItemParts'].endpoint,
		getPaymentItemPart: operations['payments.getPaymentItemPart'].endpoint,
		postRefundPayment: operations['payments.postRefundPayment'].endpoint,
		postRefundPaymentwithAutoUnapply:
			operations['payments.postRefundPaymentwithAutoUnapply'].endpoint,
		putTransferPayment: operations['payments.putTransferPayment'].endpoint,
		putUnapplyPayment: operations['payments.putUnapplyPayment'].endpoint,
	},
	paymentTransactionLogs: {
		objectGetpaymentTransactionLog:
			operations['paymentTransactionLogs.objectGetpaymentTransactionLog']
				.endpoint,
	},
	paymentRuns: {
		getPaymentRuns: operations['paymentRuns.getPaymentRuns'].endpoint,
		postPaymentRun: operations['paymentRuns.postPaymentRun'].endpoint,
		deletePaymentRun: operations['paymentRuns.deletePaymentRun'].endpoint,
		getPaymentRun: operations['paymentRuns.getPaymentRun'].endpoint,
		putPaymentRun: operations['paymentRuns.putPaymentRun'].endpoint,
		getPaymentRunData: operations['paymentRuns.getPaymentRunData'].endpoint,
		getPaymentRunSummary:
			operations['paymentRuns.getPaymentRunSummary'].endpoint,
	},
	paymentSchedules: {
		postRetryPaymentScheduleItem:
			operations['paymentSchedules.postRetryPaymentScheduleItem'].endpoint,
		putCancelPaymentScheduleItem:
			operations['paymentSchedules.putCancelPaymentScheduleItem'].endpoint,
		putSkipPaymentScheduleItem:
			operations['paymentSchedules.putSkipPaymentScheduleItem'].endpoint,
		getPaymentScheduleItem:
			operations['paymentSchedules.getPaymentScheduleItem'].endpoint,
		putPaymentScheduleItem:
			operations['paymentSchedules.putPaymentScheduleItem'].endpoint,
		deletePaymentScheduleItem:
			operations['paymentSchedules.deletePaymentScheduleItem'].endpoint,
		getPaymentSchedules:
			operations['paymentSchedules.getPaymentSchedules'].endpoint,
		postPaymentSchedule:
			operations['paymentSchedules.postPaymentSchedule'].endpoint,
		postPaymentSchedules:
			operations['paymentSchedules.postPaymentSchedules'].endpoint,
		getPaymentScheduleStatistic:
			operations['paymentSchedules.getPaymentScheduleStatistic'].endpoint,
		getPaymentSchedule:
			operations['paymentSchedules.getPaymentSchedule'].endpoint,
		putPaymentSchedule:
			operations['paymentSchedules.putPaymentSchedule'].endpoint,
		deletePaymentSchedule:
			operations['paymentSchedules.deletePaymentSchedule'].endpoint,
		putCancelPaymentSchedule:
			operations['paymentSchedules.putCancelPaymentSchedule'].endpoint,
		postAddItemsToCustomPaymentSchedule:
			operations['paymentSchedules.postAddItemsToCustomPaymentSchedule']
				.endpoint,
		putPaymentScheduleUpdatePreview:
			operations['paymentSchedules.putPaymentScheduleUpdatePreview'].endpoint,
	},
	refunds: {
		getRefunds: operations['refunds.getRefunds'].endpoint,
		putUpdateRefund: operations['refunds.putUpdateRefund'].endpoint,
		deleteRefund: operations['refunds.deleteRefund'].endpoint,
		getRefund: operations['refunds.getRefund'].endpoint,
		putCancelRefund: operations['refunds.putCancelRefund'].endpoint,
		getRefundParts: operations['refunds.getRefundParts'].endpoint,
		getRefundPart: operations['refunds.getRefundPart'].endpoint,
		getRefundItemParts: operations['refunds.getRefundItemParts'].endpoint,
		getRefundItemPart: operations['refunds.getRefundItemPart'].endpoint,
	},
	paymentProfiles: {
		upsertPaymentProfiles:
			operations['paymentProfiles.upsertPaymentProfiles'].endpoint,
	},
	configurablePaymentRetry: {
		getActiveInvoiceCycle:
			operations['configurablePaymentRetry.getActiveInvoiceCycle'].endpoint,
		getActiveDebitMemoCycle:
			operations['configurablePaymentRetry.getActiveDebitMemoCycle'].endpoint,
		getActiveAccountCycle:
			operations['configurablePaymentRetry.getActiveAccountCycle'].endpoint,
		getInvoiceCycleHistory:
			operations['configurablePaymentRetry.getInvoiceCycleHistory'].endpoint,
		getDebitMemoCycleHistory:
			operations['configurablePaymentRetry.getDebitMemoCycleHistory'].endpoint,
		getAccountCycleHistory:
			operations['configurablePaymentRetry.getAccountCycleHistory'].endpoint,
		putExecuteInvoicePayment:
			operations['configurablePaymentRetry.putExecuteInvoicePayment'].endpoint,
		putExecuteDebitMemoPayment:
			operations['configurablePaymentRetry.putExecuteDebitMemoPayment']
				.endpoint,
		putExecuteAccountPayments:
			operations['configurablePaymentRetry.putExecuteAccountPayments'].endpoint,
		postExecutePayments:
			operations['configurablePaymentRetry.postExecutePayments'].endpoint,
		putRemoveInoviceFromCycle:
			operations['configurablePaymentRetry.putRemoveInoviceFromCycle'].endpoint,
		putRemoveDebitMemoFromCycle:
			operations['configurablePaymentRetry.putRemoveDebitMemoFromCycle']
				.endpoint,
		putRemoveAccountFromCycle:
			operations['configurablePaymentRetry.putRemoveAccountFromCycle'].endpoint,
		postSubmitPaymentToCycle:
			operations['configurablePaymentRetry.postSubmitPaymentToCycle'].endpoint,
		getBaselineMetrics:
			operations['configurablePaymentRetry.getBaselineMetrics'].endpoint,
		getAmountRecovered:
			operations['configurablePaymentRetry.getAmountRecovered'].endpoint,
		getDocumentSuccessRateByCustomerGroup:
			operations[
				'configurablePaymentRetry.getDocumentSuccessRateByCustomerGroup'
			].endpoint,
		getCustomerGroupMetrics:
			operations['configurablePaymentRetry.getCustomerGroupMetrics'].endpoint,
	},
	summaryStatements: {
		createSummaryStatementRun:
			operations['summaryStatements.createSummaryStatementRun'].endpoint,
		deleteSummaryStatementRun:
			operations['summaryStatements.deleteSummaryStatementRun'].endpoint,
		deleteSummaryStatement:
			operations['summaryStatements.deleteSummaryStatement'].endpoint,
	},
	accountingCodes: {
		getAllAccountingCodes:
			operations['accountingCodes.getAllAccountingCodes'].endpoint,
		postAccountingCode:
			operations['accountingCodes.postAccountingCode'].endpoint,
		deleteAccountingCode:
			operations['accountingCodes.deleteAccountingCode'].endpoint,
		getAccountingCode: operations['accountingCodes.getAccountingCode'].endpoint,
		putAccountingCode: operations['accountingCodes.putAccountingCode'].endpoint,
		putActivateAccountingCode:
			operations['accountingCodes.putActivateAccountingCode'].endpoint,
		putDeactivateAccountingCode:
			operations['accountingCodes.putDeactivateAccountingCode'].endpoint,
	},
	accountingPeriods: {
		getAllAccountingPeriods:
			operations['accountingPeriods.getAllAccountingPeriods'].endpoint,
		postAccountingPeriod:
			operations['accountingPeriods.postAccountingPeriod'].endpoint,
		deleteAccountingPeriod:
			operations['accountingPeriods.deleteAccountingPeriod'].endpoint,
		getAccountingPeriod:
			operations['accountingPeriods.getAccountingPeriod'].endpoint,
		putUpdateAccountingPeriod:
			operations['accountingPeriods.putUpdateAccountingPeriod'].endpoint,
		putCloseAccountingPeriod:
			operations['accountingPeriods.putCloseAccountingPeriod'].endpoint,
		putPendingCloseAccountingPeriod:
			operations['accountingPeriods.putPendingCloseAccountingPeriod'].endpoint,
		putReopenAccountingPeriod:
			operations['accountingPeriods.putReopenAccountingPeriod'].endpoint,
		putRunTrialBalance:
			operations['accountingPeriods.putRunTrialBalance'].endpoint,
	},
	summaryJournalEntries: {
		postSummaryJournalEntry:
			operations['summaryJournalEntries.postSummaryJournalEntry'].endpoint,
		getAllSummaryJournalEntries:
			operations['summaryJournalEntries.getAllSummaryJournalEntries'].endpoint,
		deleteSummaryJournalEntry:
			operations['summaryJournalEntries.deleteSummaryJournalEntry'].endpoint,
		getSummaryJournalEntry:
			operations['summaryJournalEntries.getSummaryJournalEntry'].endpoint,
		putBasicSummaryJournalEntry:
			operations['summaryJournalEntries.putBasicSummaryJournalEntry'].endpoint,
		putSummaryJournalEntry:
			operations['summaryJournalEntries.putSummaryJournalEntry'].endpoint,
	},
	journalRuns: {
		postJournalRun: operations['journalRuns.postJournalRun'].endpoint,
		deleteJournalRun: operations['journalRuns.deleteJournalRun'].endpoint,
		getJournalRun: operations['journalRuns.getJournalRun'].endpoint,
		putJournalRun: operations['journalRuns.putJournalRun'].endpoint,
	},
	massUpdater: {
		getMassUpdater: operations['massUpdater.getMassUpdater'].endpoint,
		putMassUpdater: operations['massUpdater.putMassUpdater'].endpoint,
	},
	customEventTriggers: {
		postEventTrigger:
			operations['customEventTriggers.postEventTrigger'].endpoint,
		getEventTriggers:
			operations['customEventTriggers.getEventTriggers'].endpoint,
		getEventTrigger: operations['customEventTriggers.getEventTrigger'].endpoint,
		putEventTrigger: operations['customEventTriggers.putEventTrigger'].endpoint,
		deleteEventTrigger:
			operations['customEventTriggers.deleteEventTrigger'].endpoint,
	},
	customScheduledEvents: {
		postScheduledEvent:
			operations['customScheduledEvents.postScheduledEvent'].endpoint,
		getScheduledEvents:
			operations['customScheduledEvents.getScheduledEvents'].endpoint,
		getScheduledEventById:
			operations['customScheduledEvents.getScheduledEventById'].endpoint,
		updateScheduledEventById:
			operations['customScheduledEvents.updateScheduledEventById'].endpoint,
		deleteScheduledEventById:
			operations['customScheduledEvents.deleteScheduledEventById'].endpoint,
	},
	notifications: {
		postCreateNotificationDefinition:
			operations['notifications.postCreateNotificationDefinition'].endpoint,
		getQueryNotificationDefinitions:
			operations['notifications.getQueryNotificationDefinitions'].endpoint,
		getGetNotificationDefinition:
			operations['notifications.getGetNotificationDefinition'].endpoint,
		putUpdateNotificationDefinition:
			operations['notifications.putUpdateNotificationDefinition'].endpoint,
		deleteDeleteNotificationDefinition:
			operations['notifications.deleteDeleteNotificationDefinition'].endpoint,
		postCreateEmailTemplate:
			operations['notifications.postCreateEmailTemplate'].endpoint,
		getQueryEmailTemplates:
			operations['notifications.getQueryEmailTemplates'].endpoint,
		getGetEmailTemplate:
			operations['notifications.getGetEmailTemplate'].endpoint,
		putUpdateEmailTemplate:
			operations['notifications.putUpdateEmailTemplate'].endpoint,
		deleteDeleteEmailTemplate:
			operations['notifications.deleteDeleteEmailTemplate'].endpoint,
		createCalloutTemplate:
			operations['notifications.createCalloutTemplate'].endpoint,
		getCalloutTemplates:
			operations['notifications.getCalloutTemplates'].endpoint,
		getCalloutTemplte: operations['notifications.getCalloutTemplte'].endpoint,
		updateCalloutTemplate:
			operations['notifications.updateCalloutTemplate'].endpoint,
		deleteCalloutTemplate:
			operations['notifications.deleteCalloutTemplate'].endpoint,
		createReusableBlock:
			operations['notifications.createReusableBlock'].endpoint,
		getReusableBlocks: operations['notifications.getReusableBlocks'].endpoint,
		getReusableBlock: operations['notifications.getReusableBlock'].endpoint,
		updateReusableBlock:
			operations['notifications.updateReusableBlock'].endpoint,
		deleteReusableBlock:
			operations['notifications.deleteReusableBlock'].endpoint,
		deleteDeleteNotificationHistoryForAccount:
			operations['notifications.deleteDeleteNotificationHistoryForAccount']
				.endpoint,
		getGetNotificationHistoryDeletionTask:
			operations['notifications.getGetNotificationHistoryDeletionTask']
				.endpoint,
		postResendCalloutNotifications:
			operations['notifications.postResendCalloutNotifications'].endpoint,
		postResendEmailNotifications:
			operations['notifications.postResendEmailNotifications'].endpoint,
		getCalloutHistory: operations['notifications.getCalloutHistory'].endpoint,
		getEmailHistory: operations['notifications.getEmailHistory'].endpoint,
	},
	customObjectDefinitions: {
		postCustomObjectDefinitions:
			operations['customObjectDefinitions.postCustomObjectDefinitions']
				.endpoint,
		getAllCustomObjectDefinitionsInNamespace:
			operations[
				'customObjectDefinitions.getAllCustomObjectDefinitionsInNamespace'
			].endpoint,
		updateObjectDefinition:
			operations['customObjectDefinitions.updateObjectDefinition'].endpoint,
		getCustomObjectDefinitionByType:
			operations['customObjectDefinitions.getCustomObjectDefinitionByType']
				.endpoint,
	},
	customObjectRecords: {
		postCustomObjectRecords:
			operations['customObjectRecords.postCustomObjectRecords'].endpoint,
		getAllRecordsForCustomObjectType:
			operations['customObjectRecords.getAllRecordsForCustomObjectType']
				.endpoint,
		getCustomObjectRecordById:
			operations['customObjectRecords.getCustomObjectRecordById'].endpoint,
		putCustomObjectRecord:
			operations['customObjectRecords.putCustomObjectRecord'].endpoint,
		postCustomObjectRecordsBatchUpdateOrDelete:
			operations[
				'customObjectRecords.postCustomObjectRecordsBatchUpdateOrDelete'
			].endpoint,
	},
	customObjectJobs: {
		postCustomObjectBulkJob:
			operations['customObjectJobs.postCustomObjectBulkJob'].endpoint,
		getAllCustomObjectBulkJobs:
			operations['customObjectJobs.getAllCustomObjectBulkJobs'].endpoint,
		getCustomObjectBulkJob:
			operations['customObjectJobs.getCustomObjectBulkJob'].endpoint,
		patchCustomObjectBulkJob:
			operations['customObjectJobs.patchCustomObjectBulkJob'].endpoint,
	},
	apiHealth: {
		getSystemHealthApiVolumeSummary:
			operations['apiHealth.getSystemHealthApiVolumeSummary'].endpoint,
		getSystemHealthApiFailureRecords:
			operations['apiHealth.getSystemHealthApiFailureRecords'].endpoint,
		getSystemHealthApiPerformanceRecords:
			operations['apiHealth.getSystemHealthApiPerformanceRecords'].endpoint,
	},
	billRunHealth: {
		getSystemHealthBillingDocVolumeSummary:
			operations['billRunHealth.getSystemHealthBillingDocVolumeSummary']
				.endpoint,
	},
	electronicPaymentsHealth: {
		getSystemHealthPaymentVolumeSummary:
			operations['electronicPaymentsHealth.getSystemHealthPaymentVolumeSummary']
				.endpoint,
		getSystemHealthPaymentRecords:
			operations['electronicPaymentsHealth.getSystemHealthPaymentRecords']
				.endpoint,
	},
	taxHealth: {
		getSystemHealthTaxRecords:
			operations['taxHealth.getSystemHealthTaxRecords'].endpoint,
	},
	workflows: {
		deleteWorkflowVersion:
			operations['workflows.deleteWorkflowVersion'].endpoint,
		getWorkflows: operations['workflows.getWorkflows'].endpoint,
		postWorkflowImport: operations['workflows.postWorkflowImport'].endpoint,
		getWorkflowsUsages: operations['workflows.getWorkflowsUsages'].endpoint,
		getWorkflowsTasks: operations['workflows.getWorkflowsTasks'].endpoint,
		putWorkflowsTasksUpdate:
			operations['workflows.putWorkflowsTasksUpdate'].endpoint,
		getWorkflowsTask: operations['workflows.getWorkflowsTask'].endpoint,
		postWorkflowsTaskRerun:
			operations['workflows.postWorkflowsTaskRerun'].endpoint,
		getWorkflowRun: operations['workflows.getWorkflowRun'].endpoint,
		deleteWorkflow: operations['workflows.deleteWorkflow'].endpoint,
		getWorkflow: operations['workflows.getWorkflow'].endpoint,
		patchUpdateWorkflow: operations['workflows.patchUpdateWorkflow'].endpoint,
		postRunWorkflow: operations['workflows.postRunWorkflow'].endpoint,
		getWorkflowVersions: operations['workflows.getWorkflowVersions'].endpoint,
		postWorkflowVersionsImport:
			operations['workflows.postWorkflowVersionsImport'].endpoint,
		putStopWorkflowRun: operations['workflows.putStopWorkflowRun'].endpoint,
	},
	objectQueries: {
		queryAccounts: operations['objectQueries.queryAccounts'].endpoint,
		queryAccountByKey: operations['objectQueries.queryAccountByKey'].endpoint,
		queryAmendments: operations['objectQueries.queryAmendments'].endpoint,
		queryAmendmentByKey:
			operations['objectQueries.queryAmendmentByKey'].endpoint,
		queryBillingRuns: operations['objectQueries.queryBillingRuns'].endpoint,
		queryBillingRunByKey:
			operations['objectQueries.queryBillingRunByKey'].endpoint,
		queryContacts: operations['objectQueries.queryContacts'].endpoint,
		queryContactByKey: operations['objectQueries.queryContactByKey'].endpoint,
		queryCreditMemos: operations['objectQueries.queryCreditMemos'].endpoint,
		queryCreditMemoByKey:
			operations['objectQueries.queryCreditMemoByKey'].endpoint,
		queryCreditMemoApplications:
			operations['objectQueries.queryCreditMemoApplications'].endpoint,
		queryCreditMemoApplicationByKey:
			operations['objectQueries.queryCreditMemoApplicationByKey'].endpoint,
		queryCreditMemoItems:
			operations['objectQueries.queryCreditMemoItems'].endpoint,
		queryCreditMemoItemByKey:
			operations['objectQueries.queryCreditMemoItemByKey'].endpoint,
		queryDailyConsumptionSummaries:
			operations['objectQueries.queryDailyConsumptionSummaries'].endpoint,
		queryDailyConsumptionSummaryByKey:
			operations['objectQueries.queryDailyConsumptionSummaryByKey'].endpoint,
		queryDebitMemos: operations['objectQueries.queryDebitMemos'].endpoint,
		queryDebitMemoByKey:
			operations['objectQueries.queryDebitMemoByKey'].endpoint,
		queryDebitMemoItems:
			operations['objectQueries.queryDebitMemoItems'].endpoint,
		queryDebitMemoItemByKey:
			operations['objectQueries.queryDebitMemoItemByKey'].endpoint,
		queryDeliveryAdjustments:
			operations['objectQueries.queryDeliveryAdjustments'].endpoint,
		queryDeliveryAdjustmentByKey:
			operations['objectQueries.queryDeliveryAdjustmentByKey'].endpoint,
		queryFulfillments: operations['objectQueries.queryFulfillments'].endpoint,
		queryFulfillmentByKey:
			operations['objectQueries.queryFulfillmentByKey'].endpoint,
		queryInvoices: operations['objectQueries.queryInvoices'].endpoint,
		queryInvoiceByKey: operations['objectQueries.queryInvoiceByKey'].endpoint,
		queryInvoiceItems: operations['objectQueries.queryInvoiceItems'].endpoint,
		queryInvoiceItemByKey:
			operations['objectQueries.queryInvoiceItemByKey'].endpoint,
		queryInvoiceSchedules:
			operations['objectQueries.queryInvoiceSchedules'].endpoint,
		queryInvoiceScheduleByKey:
			operations['objectQueries.queryInvoiceScheduleByKey'].endpoint,
		queryOrderActions: operations['objectQueries.queryOrderActions'].endpoint,
		queryOrderActionByKey:
			operations['objectQueries.queryOrderActionByKey'].endpoint,
		queryOrderLineItems:
			operations['objectQueries.queryOrderLineItems'].endpoint,
		queryOrderLineItemByKey:
			operations['objectQueries.queryOrderLineItemByKey'].endpoint,
		queryOrders: operations['objectQueries.queryOrders'].endpoint,
		queryOrdersByKey: operations['objectQueries.queryOrdersByKey'].endpoint,
		queryPayments: operations['objectQueries.queryPayments'].endpoint,
		queryPaymentByKey: operations['objectQueries.queryPaymentByKey'].endpoint,
		queryPaymentApplications:
			operations['objectQueries.queryPaymentApplications'].endpoint,
		queryPaymentApplicationByKey:
			operations['objectQueries.queryPaymentApplicationByKey'].endpoint,
		queryPaymentMethods:
			operations['objectQueries.queryPaymentMethods'].endpoint,
		queryPaymentMethodByKey:
			operations['objectQueries.queryPaymentMethodByKey'].endpoint,
		queryPaymentMethodSnapshots:
			operations['objectQueries.queryPaymentMethodSnapshots'].endpoint,
		queryPaymentMethodSnapshotByKey:
			operations['objectQueries.queryPaymentMethodSnapshotByKey'].endpoint,
		queryPaymentRuns: operations['objectQueries.queryPaymentRuns'].endpoint,
		queryPaymentRunByKey:
			operations['objectQueries.queryPaymentRunByKey'].endpoint,
		queryPaymentSchedules:
			operations['objectQueries.queryPaymentSchedules'].endpoint,
		queryPaymentScheduleByKey:
			operations['objectQueries.queryPaymentScheduleByKey'].endpoint,
		queryPaymentScheduleItems:
			operations['objectQueries.queryPaymentScheduleItems'].endpoint,
		queryPaymentScheduleItemByKey:
			operations['objectQueries.queryPaymentScheduleItemByKey'].endpoint,
		queryPrepaidBalances:
			operations['objectQueries.queryPrepaidBalances'].endpoint,
		queryPrepaidBalanceByKey:
			operations['objectQueries.queryPrepaidBalanceByKey'].endpoint,
		queryPrepaidBalanceFunds:
			operations['objectQueries.queryPrepaidBalanceFunds'].endpoint,
		queryPrepaidBalanceFundByKey:
			operations['objectQueries.queryPrepaidBalanceFundByKey'].endpoint,
		queryPrepaidBalanceTransactions:
			operations['objectQueries.queryPrepaidBalanceTransactions'].endpoint,
		queryPrepaidBalanceTransactionByKey:
			operations['objectQueries.queryPrepaidBalanceTransactionByKey'].endpoint,
		queryProcessedUsages:
			operations['objectQueries.queryProcessedUsages'].endpoint,
		queryProcessedUsageByKey:
			operations['objectQueries.queryProcessedUsageByKey'].endpoint,
		queryProducts: operations['objectQueries.queryProducts'].endpoint,
		queryProductByKey: operations['objectQueries.queryProductByKey'].endpoint,
		queryProductRatePlans:
			operations['objectQueries.queryProductRatePlans'].endpoint,
		queryProductRatePlanByKey:
			operations['objectQueries.queryProductRatePlanByKey'].endpoint,
		queryProductRatePlanCharges:
			operations['objectQueries.queryProductRatePlanCharges'].endpoint,
		queryProductRatePlanChargeByKey:
			operations['objectQueries.queryProductRatePlanChargeByKey'].endpoint,
		queryProductRatePlanChargeTiers:
			operations['objectQueries.queryProductRatePlanChargeTiers'].endpoint,
		queryProductRatePlanChargeTierByKey:
			operations['objectQueries.queryProductRatePlanChargeTierByKey'].endpoint,
		queryRamps: operations['objectQueries.queryRamps'].endpoint,
		queryRampByKey: operations['objectQueries.queryRampByKey'].endpoint,
		queryRatePlans: operations['objectQueries.queryRatePlans'].endpoint,
		queryRatePlanByKey: operations['objectQueries.queryRatePlanByKey'].endpoint,
		queryRatePlanCharges:
			operations['objectQueries.queryRatePlanCharges'].endpoint,
		queryRatePlanChargeByKey:
			operations['objectQueries.queryRatePlanChargeByKey'].endpoint,
		queryRatePlanChargeTiers:
			operations['objectQueries.queryRatePlanChargeTiers'].endpoint,
		queryRatePlanChargeTierByKey:
			operations['objectQueries.queryRatePlanChargeTierByKey'].endpoint,
		queryRatingResults: operations['objectQueries.queryRatingResults'].endpoint,
		queryRatingResultByKey:
			operations['objectQueries.queryRatingResultByKey'].endpoint,
		queryRefunds: operations['objectQueries.queryRefunds'].endpoint,
		queryRefundByKey: operations['objectQueries.queryRefundByKey'].endpoint,
		queryRefundApplications:
			operations['objectQueries.queryRefundApplications'].endpoint,
		queryRefundApplicationByKey:
			operations['objectQueries.queryRefundApplicationByKey'].endpoint,
		queryRefundApplicationItems:
			operations['objectQueries.queryRefundApplicationItems'].endpoint,
		queryRefundApplicationItemByKey:
			operations['objectQueries.queryRefundApplicationItemByKey'].endpoint,
		getSummaryStatementRuns:
			operations['objectQueries.getSummaryStatementRuns'].endpoint,
		getSummaryStatementRun:
			operations['objectQueries.getSummaryStatementRun'].endpoint,
		getSummaryStatements:
			operations['objectQueries.getSummaryStatements'].endpoint,
		getSummaryStatement:
			operations['objectQueries.getSummaryStatement'].endpoint,
		querySubscriptions: operations['objectQueries.querySubscriptions'].endpoint,
		querySubscriptionByKey:
			operations['objectQueries.querySubscriptionByKey'].endpoint,
		queryTaxationItems: operations['objectQueries.queryTaxationItems'].endpoint,
		queryTaxationItemByKey:
			operations['objectQueries.queryTaxationItemByKey'].endpoint,
		queryUsages: operations['objectQueries.queryUsages'].endpoint,
		queryUsageByKey: operations['objectQueries.queryUsageByKey'].endpoint,
		queryValidityPeriodSummarys:
			operations['objectQueries.queryValidityPeriodSummarys'].endpoint,
		queryValidityPeriodSummaryByKey:
			operations['objectQueries.queryValidityPeriodSummaryByKey'].endpoint,
		queryCustomObjects: operations['objectQueries.queryCustomObjects'].endpoint,
		queryCustomObjectBykey:
			operations['objectQueries.queryCustomObjectBykey'].endpoint,
		queryContactSnapshots:
			operations['objectQueries.queryContactSnapshots'].endpoint,
		queryContactSnapshotByKey:
			operations['objectQueries.queryContactSnapshotByKey'].endpoint,
		queryRatingDetails: operations['objectQueries.queryRatingDetails'].endpoint,
		queryRatingDetailByKey:
			operations['objectQueries.queryRatingDetailByKey'].endpoint,
	},
	dataQueries: {
		getDataQueryJobs: operations['dataQueries.getDataQueryJobs'].endpoint,
		postDataQueryJob: operations['dataQueries.postDataQueryJob'].endpoint,
		deleteDataQueryJob: operations['dataQueries.deleteDataQueryJob'].endpoint,
		getDataQueryJob: operations['dataQueries.getDataQueryJob'].endpoint,
	},
	aggregateQueries: {
		postBatchQueryJob:
			operations['aggregateQueries.postBatchQueryJob'].endpoint,
		getLastBatchQueryJob:
			operations['aggregateQueries.getLastBatchQueryJob'].endpoint,
		deleteBatchQueryJob:
			operations['aggregateQueries.deleteBatchQueryJob'].endpoint,
		getBatchQueryJob: operations['aggregateQueries.getBatchQueryJob'].endpoint,
	},
	bulkData: {
		createBulkJob: operations['bulkData.createBulkJob'].endpoint,
		submitBulkJob: operations['bulkData.submitBulkJob'].endpoint,
		getBulkJobSummary: operations['bulkData.getBulkJobSummary'].endpoint,
		cancelBulkJob: operations['bulkData.cancelBulkJob'].endpoint,
		deleteAbortJob: operations['bulkData.deleteAbortJob'].endpoint,
		getBulkJobSummaries: operations['bulkData.getBulkJobSummaries'].endpoint,
		getMappingsForJob: operations['bulkData.getMappingsForJob'].endpoint,
	},
	dataLabeling: {
		postDataLabelingJob:
			operations['dataLabeling.postDataLabelingJob'].endpoint,
		getDataLabelingJob: operations['dataLabeling.getDataLabelingJob'].endpoint,
	},
	regenerate: {
		postRegenerateBookingTransaction:
			operations['regenerate.postRegenerateBookingTransaction'].endpoint,
		postRegenerateBillingTransaction:
			operations['regenerate.postRegenerateBillingTransaction'].endpoint,
		postCreateRevRecEvents:
			operations['regenerate.postCreateRevRecEvents'].endpoint,
		postGenerateRevRecEventsForDailyConsumption:
			operations['regenerate.postGenerateRevRecEventsForDailyConsumption']
				.endpoint,
	},
	dataBackfill: {
		postCreateBookingDateBackfillJob:
			operations['dataBackfill.postCreateBookingDateBackfillJob'].endpoint,
		getListBookingDateBackfillJobs:
			operations['dataBackfill.getListBookingDateBackfillJobs'].endpoint,
		getBookingDateBackfillJobById:
			operations['dataBackfill.getBookingDateBackfillJobById'].endpoint,
		putStopBookingDateBackfillJobById:
			operations['dataBackfill.putStopBookingDateBackfillJobById'].endpoint,
		getDataBackfillJobById:
			operations['dataBackfill.getDataBackfillJobById'].endpoint,
		putStopDataBackfillJobById:
			operations['dataBackfill.putStopDataBackfillJobById'].endpoint,
		getListDataBackfillJobs:
			operations['dataBackfill.getListDataBackfillJobs'].endpoint,
		getListAutoBackfillJob:
			operations['dataBackfill.getListAutoBackfillJob'].endpoint,
		postCreateAutoBackfillJob:
			operations['dataBackfill.postCreateAutoBackfillJob'].endpoint,
		getAutoBackfillJobById:
			operations['dataBackfill.getAutoBackfillJobById'].endpoint,
		putStopAutoBackfillJobById:
			operations['dataBackfill.putStopAutoBackfillJobById'].endpoint,
	},
	actions: {
		actionPostcreate: operations['actions.actionPostcreate'].endpoint,
		actionPostdelete: operations['actions.actionPostdelete'].endpoint,
		actionPostquery: operations['actions.actionPostquery'].endpoint,
		actionPostqueryMore: operations['actions.actionPostqueryMore'].endpoint,
		actionPostupdate: operations['actions.actionPostupdate'].endpoint,
	},
	files: {
		putFiles: operations['files.putFiles'].endpoint,
		getFileStatus: operations['files.getFileStatus'].endpoint,
	},
	imports: { objectGetimport: operations['imports.objectGetimport'].endpoint },
	customExchangeRates: {
		getCustomExchangeRates:
			operations['customExchangeRates.getCustomExchangeRates'].endpoint,
	},
	attachments: {
		deleteAttachments: operations['attachments.deleteAttachments'].endpoint,
		getAttachments: operations['attachments.getAttachments'].endpoint,
		putAttachments: operations['attachments.putAttachments'].endpoint,
		getAttachmentsList: operations['attachments.getAttachmentsList'].endpoint,
	},
	metadata: {
		listMetadataObjects: operations['metadata.listMetadataObjects'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(
			operations as Record<
				string,
				{
					input: z.ZodType;
					output: z.ZodType;
					description: string;
					riskLevel: string;
					endpoint: unknown;
				}
			>,
		).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const zuoraEndpointSchemas = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				endpoint: unknown;
			}
		>,
	).map(([name, { input, output }]) => [name, { input, output }]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const zuoraEndpointMeta = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				endpoint: unknown;
			}
		>,
	).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const zuoraEndpointInputSchemas: {
	[Id in OperationId]: Operations[Id]['input'];
} = project('input');
export const zuoraEndpointOutputSchemas: {
	[Id in OperationId]: Operations[Id]['output'];
} = project('output');
