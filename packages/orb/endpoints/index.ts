import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { OrbContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<OrbContext, z.input<I>, z.output<O>> = async (
		ctx,
		raw,
	) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Orb ' + id + ' input');
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty Orb ' +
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
	args6,
	args7,
	args8,
	args10,
	args11,
	args12,
	args13,
	args14,
	args15,
	args16,
	args17,
	args18,
	args19,
	args21,
	args22,
	args23,
	args24,
	args25,
	args26,
	args27,
	args28,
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
	responseCustomer42,
	responseDataItem4,
	responseDataItem13,
	responseDataItem23,
	responseDataItem33,
	responseDataItem297,
	responseFetchCreditBlockResult286,
	responseFetchCustomerCreditBalanceSummaryExternalIdResult325,
	responseFetchCustomerCreditsExternalIdResult324,
	responseLicenseType74,
	responseListAlertsResult24,
	responseListBillingEntitiesResult6,
	responseListCouponSubscriptionsResult283,
	responseListCouponsResult34,
	responseListCreditBlockInvoicesResult289,
	responseListCreditNotesResult298,
	responseListCustomersResult302,
	responseListPaymentGatewayConnectionsResult14,
	result18,
	result38,
} from './schemas-1';
import {
	args41,
	args42,
	args43,
	args44,
	args45,
	args46,
	args47,
	args48,
	args49,
	args50,
	args51,
	args52,
	args53,
	args55,
	args56,
	args57,
	args58,
	args59,
	args60,
	args61,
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
	args79,
	args80,
	args81,
	args82,
	args84,
	args85,
	args86,
	args87,
	args88,
	args89,
	args90,
	responseCreateCustomerPortalSessionByExternalIdResult484,
	responseCreateInvoiceLineItemResult632,
	responseCreateLedgerEntryExternalIdResult473,
	responseCustomerBalanceTransactionsItem394,
	responseDataItem475,
	responseDataItem487,
	responseDataItem564,
	responseFetchCustomerCreditsLedgerExternalIdResult385,
	responseIngestResult573,
	responseListBackfillsResult565,
	responseListBalanceTransactionsResult485,
	responseListCustomerPaymentGatewayConnectionsExternalIdResult480,
	responseListDimensionalPriceGroupPricesResult558,
	responseListDimensionalPriceGroupsResult488,
	responseListInvoicesResult649,
	responseListTopUpsExternalIdResult476,
	responsePaymentGatewayConnectionsItem479,
	responsePrice631,
	result78,
	result84,
	result85,
	result86,
	result87,
} from './schemas-2';
import {
	args91,
	args92,
	args93,
	args94,
	args95,
	args96,
	args97,
	args99,
	args100,
	args101,
	args104,
	args105,
	args106,
	args107,
	args108,
	args110,
	args111,
	args112,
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
	args130,
	args131,
	args132,
	args133,
	args134,
	args135,
	args136,
	args137,
	args138,
	args139,
	args141,
	args142,
	args143,
	args144,
	args145,
	args146,
	args147,
	args148,
	args150,
	args151,
	args152,
	args153,
	args154,
	args155,
	args156,
	responseCreateInvoiceResult701,
	responseCreatePlanResult909,
	responseDataItem702,
	responseDataItem710,
	responseDataItem717,
	responseDataItem725,
	responseDataItem731,
	responseFetchPlanVersionDraftExternalIdResult912,
	responseFetchUpcomingInvoiceResult704,
	responseGetLicenseUsageByExternalIdResult724,
	responseListAllMigrationsResult732,
	responseListInvoicesSummaryResult703,
	responseListItemsResult711,
	responseListLicensesResult718,
	responseListLicenseTypesResult715,
	responseListMetricsResult726,
	responseListMigrationSubscriptionsResult737,
	responseListPlansResult796,
	responsePublishPlanVersionDraftExternalIdResult979,
	result114,
	result133,
} from './schemas-3';
import {
	args158,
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
	args171,
	args173,
	args174,
	args175,
	args176,
	args177,
	args178,
	args179,
	args180,
	args181,
	args182,
	args183,
	args185,
	args186,
	args187,
	args189,
	args190,
	args192,
	createdWebhook,
	createWebhookArgs,
	responseCreateSubscriptionResult1093,
	responseDataItem1126,
	responseFetchSubscriptionChangeResult1080,
	responseFetchSubscriptionResult1096,
	responseFetchSubscriptionScheduleResult1114,
	responseFetchSubscriptionUsageResult1125,
	responseListSubscriptionChangesResult1072,
	responseListSubscriptionsSummaryResult1095,
	responseListWebhookEndpointsResult1127,
	result159,
	result165,
} from './schemas-4';

const operations: {
	'billingEntity.listBillingEntities': ReturnType<
		typeof operation<typeof args0, typeof responseListBillingEntitiesResult6>
	>;
	'billingEntity.createBillingEntity': ReturnType<
		typeof operation<typeof args1, typeof responseDataItem4>
	>;
	'billingEntity.fetchBillingEntityExternalId': ReturnType<
		typeof operation<typeof args2, typeof responseDataItem4>
	>;
	'billingEntity.updateBillingEntityExternalId': ReturnType<
		typeof operation<typeof args3, typeof responseDataItem4>
	>;
	'billingEntity.archiveBillingEntityExternalId': ReturnType<
		typeof operation<typeof args4, typeof responseDataItem4>
	>;
	'billingEntity.unarchiveBillingEntityExternalId': ReturnType<
		typeof operation<typeof args4, typeof responseDataItem4>
	>;
	'billingEntity.fetchBillingEntity': ReturnType<
		typeof operation<typeof args6, typeof responseDataItem4>
	>;
	'billingEntity.updateBillingEntity': ReturnType<
		typeof operation<typeof args7, typeof responseDataItem4>
	>;
	'billingEntity.archiveBillingEntity': ReturnType<
		typeof operation<typeof args8, typeof responseDataItem4>
	>;
	'billingEntity.unarchiveBillingEntity': ReturnType<
		typeof operation<typeof args8, typeof responseDataItem4>
	>;
	'paymentGatewayConnection.listPaymentGatewayConnections': ReturnType<
		typeof operation<
			typeof args10,
			typeof responseListPaymentGatewayConnectionsResult14
		>
	>;
	'paymentGatewayConnection.fetchPaymentGatewayConnection': ReturnType<
		typeof operation<typeof args11, typeof responseDataItem13>
	>;
	'alert.listAlerts': ReturnType<
		typeof operation<typeof args12, typeof responseListAlertsResult24>
	>;
	'alert.createCustomerAlert': ReturnType<
		typeof operation<typeof args13, typeof responseDataItem23>
	>;
	'alert.createCustomerAlertExternalCustomerId': ReturnType<
		typeof operation<typeof args14, typeof responseDataItem23>
	>;
	'alert.createPlanAlert': ReturnType<
		typeof operation<typeof args15, typeof responseDataItem23>
	>;
	'alert.createSubscriptionAlert': ReturnType<
		typeof operation<typeof args16, typeof responseDataItem23>
	>;
	'alert.updateAlert': ReturnType<
		typeof operation<typeof args17, typeof responseDataItem23>
	>;
	'alert.deleteAlert': ReturnType<
		typeof operation<typeof args18, typeof result18>
	>;
	'alert.disableAlert': ReturnType<
		typeof operation<typeof args19, typeof responseDataItem23>
	>;
	'alert.enableAlert': ReturnType<
		typeof operation<typeof args19, typeof responseDataItem23>
	>;
	'alert.fetchAlert': ReturnType<
		typeof operation<typeof args21, typeof responseDataItem23>
	>;
	'coupon.listCoupons': ReturnType<
		typeof operation<typeof args22, typeof responseListCouponsResult34>
	>;
	'coupon.createCoupon': ReturnType<
		typeof operation<typeof args23, typeof responseDataItem33>
	>;
	'coupon.fetchCoupon': ReturnType<
		typeof operation<typeof args24, typeof responseDataItem33>
	>;
	'coupon.archiveCoupon': ReturnType<
		typeof operation<typeof args25, typeof responseDataItem33>
	>;
	'coupon.listCouponSubscriptions': ReturnType<
		typeof operation<
			typeof args26,
			typeof responseListCouponSubscriptionsResult283
		>
	>;
	'credit.fetchCreditBlock': ReturnType<
		typeof operation<typeof args27, typeof responseFetchCreditBlockResult286>
	>;
	'credit.updateCreditBlock': ReturnType<
		typeof operation<typeof args28, typeof responseFetchCreditBlockResult286>
	>;
	'credit.deleteCreditBlock': ReturnType<
		typeof operation<typeof args27, typeof result18>
	>;
	'credit.listCreditBlockInvoices': ReturnType<
		typeof operation<
			typeof args27,
			typeof responseListCreditBlockInvoicesResult289
		>
	>;
	'creditNote.listCreditNotes': ReturnType<
		typeof operation<typeof args31, typeof responseListCreditNotesResult298>
	>;
	'creditNote.createCreditNote': ReturnType<
		typeof operation<typeof args32, typeof responseDataItem297>
	>;
	'creditNote.fetchCreditNote': ReturnType<
		typeof operation<typeof args33, typeof responseDataItem297>
	>;
	'customer.listCustomers': ReturnType<
		typeof operation<typeof args34, typeof responseListCustomersResult302>
	>;
	'customer.createCustomer': ReturnType<
		typeof operation<typeof args35, typeof responseCustomer42>
	>;
	'customer.fetchCustomerExternalId': ReturnType<
		typeof operation<typeof args36, typeof responseCustomer42>
	>;
	'customer.updateCustomerExternalId': ReturnType<
		typeof operation<typeof args37, typeof responseCustomer42>
	>;
	'customer.fetchCustomerCostsExternalId': ReturnType<
		typeof operation<typeof args38, typeof result38>
	>;
	'credit.fetchCustomerCreditsExternalId': ReturnType<
		typeof operation<
			typeof args39,
			typeof responseFetchCustomerCreditsExternalIdResult324
		>
	>;
	'credit.fetchCustomerCreditBalanceSummaryExternalId': ReturnType<
		typeof operation<
			typeof args40,
			typeof responseFetchCustomerCreditBalanceSummaryExternalIdResult325
		>
	>;
	'credit.fetchCustomerCreditsLedgerExternalId': ReturnType<
		typeof operation<
			typeof args41,
			typeof responseFetchCustomerCreditsLedgerExternalIdResult385
		>
	>;
	'credit.createLedgerEntryExternalId': ReturnType<
		typeof operation<
			typeof args42,
			typeof responseCreateLedgerEntryExternalIdResult473
		>
	>;
	'credit.listTopUpsExternalId': ReturnType<
		typeof operation<
			typeof args43,
			typeof responseListTopUpsExternalIdResult476
		>
	>;
	'credit.createTopUpExternalId': ReturnType<
		typeof operation<typeof args44, typeof responseDataItem475>
	>;
	'credit.deleteTopUpExternalId': ReturnType<
		typeof operation<typeof args45, typeof result18>
	>;
	'customer.listCustomerPaymentGatewayConnectionsExternalId': ReturnType<
		typeof operation<
			typeof args46,
			typeof responseListCustomerPaymentGatewayConnectionsExternalIdResult480
		>
	>;
	'customer.createCustomerPaymentGatewayConnectionExternalId': ReturnType<
		typeof operation<
			typeof args47,
			typeof responsePaymentGatewayConnectionsItem479
		>
	>;
	'customer.updateCustomerPaymentGatewayConnectionExternalId': ReturnType<
		typeof operation<
			typeof args48,
			typeof responsePaymentGatewayConnectionsItem479
		>
	>;
	'customer.deleteCustomerPaymentGatewayConnectionExternalId': ReturnType<
		typeof operation<
			typeof args49,
			typeof responsePaymentGatewayConnectionsItem479
		>
	>;
	'customer.createCustomerPortalSessionByExternalId': ReturnType<
		typeof operation<
			typeof args50,
			typeof responseCreateCustomerPortalSessionByExternalIdResult484
		>
	>;
	'customer.syncCustomerPaymentMethodsFromGatewayByExternalId': ReturnType<
		typeof operation<typeof args51, typeof result18>
	>;
	'customer.fetchCustomer': ReturnType<
		typeof operation<typeof args52, typeof responseCustomer42>
	>;
	'customer.updateCustomer': ReturnType<
		typeof operation<typeof args53, typeof responseCustomer42>
	>;
	'customer.deleteCustomer': ReturnType<
		typeof operation<typeof args52, typeof result18>
	>;
	'customer.listBalanceTransactions': ReturnType<
		typeof operation<
			typeof args55,
			typeof responseListBalanceTransactionsResult485
		>
	>;
	'customer.createCustomerBalanceTransaction': ReturnType<
		typeof operation<
			typeof args56,
			typeof responseCustomerBalanceTransactionsItem394
		>
	>;
	'customer.fetchCustomerCosts': ReturnType<
		typeof operation<typeof args57, typeof result38>
	>;
	'credit.fetchCustomerCredits': ReturnType<
		typeof operation<
			typeof args58,
			typeof responseFetchCustomerCreditsExternalIdResult324
		>
	>;
	'credit.fetchCustomerCreditBalanceSummary': ReturnType<
		typeof operation<
			typeof args59,
			typeof responseFetchCustomerCreditBalanceSummaryExternalIdResult325
		>
	>;
	'credit.fetchCustomerCreditsLedger': ReturnType<
		typeof operation<
			typeof args60,
			typeof responseFetchCustomerCreditsLedgerExternalIdResult385
		>
	>;
	'credit.createLedgerEntry': ReturnType<
		typeof operation<
			typeof args61,
			typeof responseCreateLedgerEntryExternalIdResult473
		>
	>;
	'credit.listTopUps': ReturnType<
		typeof operation<
			typeof args62,
			typeof responseListTopUpsExternalIdResult476
		>
	>;
	'credit.createTopUp': ReturnType<
		typeof operation<typeof args63, typeof responseDataItem475>
	>;
	'credit.deleteTopUp': ReturnType<
		typeof operation<typeof args64, typeof result18>
	>;
	'customer.listCustomerPaymentGatewayConnections': ReturnType<
		typeof operation<
			typeof args65,
			typeof responseListCustomerPaymentGatewayConnectionsExternalIdResult480
		>
	>;
	'customer.createCustomerPaymentGatewayConnection': ReturnType<
		typeof operation<
			typeof args66,
			typeof responsePaymentGatewayConnectionsItem479
		>
	>;
	'customer.updateCustomerPaymentGatewayConnection': ReturnType<
		typeof operation<
			typeof args67,
			typeof responsePaymentGatewayConnectionsItem479
		>
	>;
	'customer.deleteCustomerPaymentGatewayConnection': ReturnType<
		typeof operation<
			typeof args68,
			typeof responsePaymentGatewayConnectionsItem479
		>
	>;
	'customer.createCustomerPortalSession': ReturnType<
		typeof operation<
			typeof args69,
			typeof responseCreateCustomerPortalSessionByExternalIdResult484
		>
	>;
	'customer.syncCustomerPaymentMethodsFromGateway': ReturnType<
		typeof operation<typeof args70, typeof result18>
	>;
	'dimensionalPriceGroup.listDimensionalPriceGroups': ReturnType<
		typeof operation<
			typeof args71,
			typeof responseListDimensionalPriceGroupsResult488
		>
	>;
	'dimensionalPriceGroup.createDimensionalPriceGroup': ReturnType<
		typeof operation<typeof args72, typeof responseDataItem487>
	>;
	'dimensionalPriceGroup.fetchDimensionalPriceGroupExternalId': ReturnType<
		typeof operation<typeof args73, typeof responseDataItem487>
	>;
	'dimensionalPriceGroup.updateDimensionalPriceGroupExternal': ReturnType<
		typeof operation<typeof args74, typeof responseDataItem487>
	>;
	'dimensionalPriceGroup.fetchDimensionalPriceGroup': ReturnType<
		typeof operation<typeof args75, typeof responseDataItem487>
	>;
	'dimensionalPriceGroup.updateDimensionalPriceGroup': ReturnType<
		typeof operation<typeof args76, typeof responseDataItem487>
	>;
	'dimensionalPriceGroup.listDimensionalPriceGroupPrices': ReturnType<
		typeof operation<
			typeof args77,
			typeof responseListDimensionalPriceGroupPricesResult558
		>
	>;
	'dimensionalPriceGroup.createDimensionalPriceGroupPrices': ReturnType<
		typeof operation<typeof args78, typeof result78>
	>;
	'event.listBackfills': ReturnType<
		typeof operation<typeof args79, typeof responseListBackfillsResult565>
	>;
	'event.createBackfill': ReturnType<
		typeof operation<typeof args80, typeof responseDataItem564>
	>;
	'event.fetchBackfill': ReturnType<
		typeof operation<typeof args81, typeof responseDataItem564>
	>;
	'event.closeBackfill': ReturnType<
		typeof operation<typeof args82, typeof responseDataItem564>
	>;
	'event.revertBackfill': ReturnType<
		typeof operation<typeof args82, typeof responseDataItem564>
	>;
	'event.searchEvents': ReturnType<
		typeof operation<typeof args84, typeof result84>
	>;
	'event.getEventVolume': ReturnType<
		typeof operation<typeof args85, typeof result85>
	>;
	'event.amendEvent': ReturnType<
		typeof operation<typeof args86, typeof result86>
	>;
	'event.deprecateEvent': ReturnType<
		typeof operation<typeof args87, typeof result87>
	>;
	'event.ingest': ReturnType<
		typeof operation<typeof args88, typeof responseIngestResult573>
	>;
	'invoice.createInvoiceLineItem': ReturnType<
		typeof operation<
			typeof args89,
			typeof responseCreateInvoiceLineItemResult632
		>
	>;
	'invoice.listInvoices': ReturnType<
		typeof operation<typeof args90, typeof responseListInvoicesResult649>
	>;
	'invoice.createInvoice': ReturnType<
		typeof operation<typeof args91, typeof responseCreateInvoiceResult701>
	>;
	'invoice.listInvoicesSummary': ReturnType<
		typeof operation<typeof args92, typeof responseListInvoicesSummaryResult703>
	>;
	'invoice.issueInvoiceSummary': ReturnType<
		typeof operation<typeof args93, typeof responseDataItem702>
	>;
	'invoice.fetchUpcomingInvoice': ReturnType<
		typeof operation<
			typeof args94,
			typeof responseFetchUpcomingInvoiceResult704
		>
	>;
	'invoice.fetchInvoice': ReturnType<
		typeof operation<typeof args95, typeof responseCreateInvoiceResult701>
	>;
	'invoice.updateInvoice': ReturnType<
		typeof operation<typeof args96, typeof responseCreateInvoiceResult701>
	>;
	'invoice.deleteInvoiceLineItem': ReturnType<
		typeof operation<typeof args97, typeof result18>
	>;
	'invoice.issueInvoice': ReturnType<
		typeof operation<typeof args93, typeof responseCreateInvoiceResult701>
	>;
	'invoice.markInvoiceAsPaid': ReturnType<
		typeof operation<typeof args99, typeof responseCreateInvoiceResult701>
	>;
	'invoice.payInvoice': ReturnType<
		typeof operation<typeof args100, typeof responseCreateInvoiceResult701>
	>;
	'invoice.regenerateInvoicePdf': ReturnType<
		typeof operation<typeof args101, typeof responseCreateInvoiceResult701>
	>;
	'invoice.regenerateReceiptPdf': ReturnType<
		typeof operation<typeof args101, typeof responseCreateInvoiceResult701>
	>;
	'invoice.voidInvoice': ReturnType<
		typeof operation<typeof args101, typeof responseCreateInvoiceResult701>
	>;
	'item.listItems': ReturnType<
		typeof operation<typeof args104, typeof responseListItemsResult711>
	>;
	'item.createItem': ReturnType<
		typeof operation<typeof args105, typeof responseDataItem710>
	>;
	'item.fetchItem': ReturnType<
		typeof operation<typeof args106, typeof responseDataItem710>
	>;
	'item.updateItem': ReturnType<
		typeof operation<typeof args107, typeof responseDataItem710>
	>;
	'item.archiveItem': ReturnType<
		typeof operation<typeof args108, typeof responseDataItem710>
	>;
	'licenseType.listLicenseTypes': ReturnType<
		typeof operation<typeof args104, typeof responseListLicenseTypesResult715>
	>;
	'licenseType.createLicenseType': ReturnType<
		typeof operation<typeof args110, typeof responseLicenseType74>
	>;
	'licenseType.fetchLicenseType': ReturnType<
		typeof operation<typeof args111, typeof responseLicenseType74>
	>;
	'license.listLicenses': ReturnType<
		typeof operation<typeof args112, typeof responseListLicensesResult718>
	>;
	'license.createLicense': ReturnType<
		typeof operation<typeof args113, typeof responseDataItem717>
	>;
	'license.bulkSetLicenseState': ReturnType<
		typeof operation<typeof args114, typeof result114>
	>;
	'license.fetchLicenseExternalId': ReturnType<
		typeof operation<typeof args115, typeof responseDataItem717>
	>;
	'license.getLicenseUsageByExternalId': ReturnType<
		typeof operation<
			typeof args116,
			typeof responseGetLicenseUsageByExternalIdResult724
		>
	>;
	'license.getLicenseUsageByType': ReturnType<
		typeof operation<
			typeof args117,
			typeof responseGetLicenseUsageByExternalIdResult724
		>
	>;
	'license.fetchLicense': ReturnType<
		typeof operation<typeof args118, typeof responseDataItem717>
	>;
	'license.deactivateLicense': ReturnType<
		typeof operation<typeof args119, typeof responseDataItem717>
	>;
	'license.getLicenseUsageById': ReturnType<
		typeof operation<
			typeof args120,
			typeof responseGetLicenseUsageByExternalIdResult724
		>
	>;
	'metric.listMetrics': ReturnType<
		typeof operation<typeof args121, typeof responseListMetricsResult726>
	>;
	'metric.createMetric': ReturnType<
		typeof operation<typeof args122, typeof responseDataItem725>
	>;
	'metric.fetchMetric': ReturnType<
		typeof operation<typeof args123, typeof responseDataItem725>
	>;
	'metric.updateMetric': ReturnType<
		typeof operation<typeof args124, typeof responseDataItem725>
	>;
	'metric.archiveMetric': ReturnType<
		typeof operation<typeof args125, typeof responseDataItem725>
	>;
	'metric.publishMetric': ReturnType<
		typeof operation<typeof args125, typeof responseDataItem725>
	>;
	'metric.unarchiveMetric': ReturnType<
		typeof operation<typeof args125, typeof responseDataItem725>
	>;
	'migration.listAllMigrations': ReturnType<
		typeof operation<typeof args128, typeof responseListAllMigrationsResult732>
	>;
	'migration.createMigration': ReturnType<
		typeof operation<typeof args129, typeof responseDataItem731>
	>;
	'migration.fetchMigrationById': ReturnType<
		typeof operation<typeof args130, typeof responseDataItem731>
	>;
	'migration.cancelMigrationById': ReturnType<
		typeof operation<typeof args131, typeof responseDataItem731>
	>;
	'migration.listMigrationSubscriptions': ReturnType<
		typeof operation<
			typeof args132,
			typeof responseListMigrationSubscriptionsResult737
		>
	>;
	'availability.ping': ReturnType<
		typeof operation<typeof args133, typeof result133>
	>;
	'plan.listPlans': ReturnType<
		typeof operation<typeof args134, typeof responseListPlansResult796>
	>;
	'plan.createPlan': ReturnType<
		typeof operation<typeof args135, typeof responseCreatePlanResult909>
	>;
	'plan.fetchPlanExternalId': ReturnType<
		typeof operation<typeof args136, typeof responseCreatePlanResult909>
	>;
	'plan.updatePlanExternal': ReturnType<
		typeof operation<typeof args137, typeof responseCreatePlanResult909>
	>;
	'plan.fetchPlanVersionDraftExternalId': ReturnType<
		typeof operation<
			typeof args138,
			typeof responseFetchPlanVersionDraftExternalIdResult912
		>
	>;
	'plan.savePlanVersionDraftExternalId': ReturnType<
		typeof operation<
			typeof args139,
			typeof responseFetchPlanVersionDraftExternalIdResult912
		>
	>;
	'plan.discardPlanVersionDraftExternalId': ReturnType<
		typeof operation<typeof args138, typeof result18>
	>;
	'plan.publishPlanVersionDraftExternalId': ReturnType<
		typeof operation<
			typeof args141,
			typeof responsePublishPlanVersionDraftExternalIdResult979
		>
	>;
	'plan.setDefaultVersionExternalId': ReturnType<
		typeof operation<typeof args142, typeof responseCreatePlanResult909>
	>;
	'plan.createPlanVersionExternalId': ReturnType<
		typeof operation<
			typeof args143,
			typeof responsePublishPlanVersionDraftExternalIdResult979
		>
	>;
	'plan.fetchPlanVersionExternalId': ReturnType<
		typeof operation<
			typeof args144,
			typeof responsePublishPlanVersionDraftExternalIdResult979
		>
	>;
	'plan.fetchPlan': ReturnType<
		typeof operation<typeof args145, typeof responseCreatePlanResult909>
	>;
	'plan.updatePlan': ReturnType<
		typeof operation<typeof args146, typeof responseCreatePlanResult909>
	>;
	'plan.fetchPlanVersionDraft': ReturnType<
		typeof operation<
			typeof args147,
			typeof responseFetchPlanVersionDraftExternalIdResult912
		>
	>;
	'plan.savePlanVersionDraft': ReturnType<
		typeof operation<
			typeof args148,
			typeof responseFetchPlanVersionDraftExternalIdResult912
		>
	>;
	'plan.discardPlanVersionDraft': ReturnType<
		typeof operation<typeof args147, typeof result18>
	>;
	'plan.publishPlanVersionDraft': ReturnType<
		typeof operation<
			typeof args150,
			typeof responsePublishPlanVersionDraftExternalIdResult979
		>
	>;
	'plan.listMigrations': ReturnType<
		typeof operation<typeof args151, typeof responseListAllMigrationsResult732>
	>;
	'plan.fetchMigration': ReturnType<
		typeof operation<typeof args152, typeof responseDataItem731>
	>;
	'plan.cancelMigration': ReturnType<
		typeof operation<typeof args153, typeof responseDataItem731>
	>;
	'plan.setDefaultVersion': ReturnType<
		typeof operation<typeof args154, typeof responseCreatePlanResult909>
	>;
	'plan.createPlanVersion': ReturnType<
		typeof operation<
			typeof args155,
			typeof responsePublishPlanVersionDraftExternalIdResult979
		>
	>;
	'plan.fetchPlanVersion': ReturnType<
		typeof operation<
			typeof args156,
			typeof responsePublishPlanVersionDraftExternalIdResult979
		>
	>;
	'price.listPrices': ReturnType<
		typeof operation<
			typeof args104,
			typeof responseListDimensionalPriceGroupPricesResult558
		>
	>;
	'price.createPrice': ReturnType<
		typeof operation<typeof args158, typeof responsePrice631>
	>;
	'price.evaluateMultiplePrices': ReturnType<
		typeof operation<typeof args159, typeof result159>
	>;
	'price.evaluatePreviewEvents': ReturnType<
		typeof operation<typeof args160, typeof result159>
	>;
	'price.fetchPriceExternalId': ReturnType<
		typeof operation<typeof args161, typeof responsePrice631>
	>;
	'price.updatePriceByExternalId': ReturnType<
		typeof operation<typeof args162, typeof responsePrice631>
	>;
	'price.fetchPrice': ReturnType<
		typeof operation<typeof args163, typeof responsePrice631>
	>;
	'price.updatePrice': ReturnType<
		typeof operation<typeof args164, typeof responsePrice631>
	>;
	'price.evaluatePrice': ReturnType<
		typeof operation<typeof args165, typeof result165>
	>;
	'subscriptionChange.listSubscriptionChanges': ReturnType<
		typeof operation<
			typeof args166,
			typeof responseListSubscriptionChangesResult1072
		>
	>;
	'subscriptionChange.fetchSubscriptionChange': ReturnType<
		typeof operation<
			typeof args167,
			typeof responseFetchSubscriptionChangeResult1080
		>
	>;
	'subscriptionChange.applySubscriptionChange': ReturnType<
		typeof operation<
			typeof args168,
			typeof responseFetchSubscriptionChangeResult1080
		>
	>;
	'subscriptionChange.cancelSubscriptionChange': ReturnType<
		typeof operation<
			typeof args169,
			typeof responseFetchSubscriptionChangeResult1080
		>
	>;
	'subscription.listSubscriptions': ReturnType<
		typeof operation<
			typeof args170,
			typeof responseListCouponSubscriptionsResult283
		>
	>;
	'subscription.createSubscription': ReturnType<
		typeof operation<
			typeof args171,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.listSubscriptionsSummary': ReturnType<
		typeof operation<
			typeof args170,
			typeof responseListSubscriptionsSummaryResult1095
		>
	>;
	'subscription.fetchSubscription': ReturnType<
		typeof operation<typeof args173, typeof responseFetchSubscriptionResult1096>
	>;
	'subscription.updateSubscription': ReturnType<
		typeof operation<typeof args174, typeof responseFetchSubscriptionResult1096>
	>;
	'subscription.cancelSubscription': ReturnType<
		typeof operation<
			typeof args175,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.fetchSubscriptionCosts': ReturnType<
		typeof operation<typeof args176, typeof result38>
	>;
	'priceInterval.addEditPriceIntervals': ReturnType<
		typeof operation<
			typeof args177,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.redeemCoupon': ReturnType<
		typeof operation<
			typeof args178,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.fetchSubscriptionSchedule': ReturnType<
		typeof operation<
			typeof args179,
			typeof responseFetchSubscriptionScheduleResult1114
		>
	>;
	'subscription.schedulePlanChange': ReturnType<
		typeof operation<
			typeof args180,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.triggerPhase': ReturnType<
		typeof operation<
			typeof args181,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.unscheduleCancellation': ReturnType<
		typeof operation<
			typeof args182,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.unscheduleFixedFeeQuantity': ReturnType<
		typeof operation<
			typeof args183,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.unschedulePlanChange': ReturnType<
		typeof operation<
			typeof args182,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.updateFixedFeeQuantity': ReturnType<
		typeof operation<
			typeof args185,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.updateTrial': ReturnType<
		typeof operation<
			typeof args186,
			typeof responseCreateSubscriptionResult1093
		>
	>;
	'subscription.fetchSubscriptionUsage': ReturnType<
		typeof operation<
			typeof args187,
			typeof responseFetchSubscriptionUsageResult1125
		>
	>;
	'webhookEndpoint.createWebhookEndpoint': ReturnType<
		typeof operation<typeof createWebhookArgs, typeof createdWebhook>
	>;
	'webhookEndpoint.listWebhookEndpoints': ReturnType<
		typeof operation<
			typeof args104,
			typeof responseListWebhookEndpointsResult1127
		>
	>;
	'webhookEndpoint.fetchWebhookEndpoint': ReturnType<
		typeof operation<typeof args189, typeof responseDataItem1126>
	>;
	'webhookEndpoint.updateWebhookEndpoint': ReturnType<
		typeof operation<typeof args190, typeof responseDataItem1126>
	>;
	'webhookEndpoint.deleteWebhookEndpoint': ReturnType<
		typeof operation<typeof args189, typeof result18>
	>;
	'webhookEndpoint.disableWebhookEndpoint': ReturnType<
		typeof operation<typeof args192, typeof responseDataItem1126>
	>;
	'webhookEndpoint.enableWebhookEndpoint': ReturnType<
		typeof operation<typeof args192, typeof responseDataItem1126>
	>;
} = {
	'billingEntity.listBillingEntities': operation(
		'billingEntity.listBillingEntities',
		'read',
		'List billing entities',
		args0,
		responseListBillingEntitiesResult6,
		{
			path: '/account/billing_entities',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				status: ['query', 'status'],
			},
		},
	),
	'billingEntity.createBillingEntity': operation(
		'billingEntity.createBillingEntity',
		'destructive',
		'Create billing entity',
		args1,
		responseDataItem4,
		{
			path: '/account/billing_entities',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'billingEntity.fetchBillingEntityExternalId': operation(
		'billingEntity.fetchBillingEntityExternalId',
		'read',
		'Fetch billing entity by external ID',
		args2,
		responseDataItem4,
		{
			path: '/account/billing_entities/external_billing_entity_id/{external_billing_entity_id}',
			method: 'GET',
			fields: {
				external_billing_entity_id: ['path', 'external_billing_entity_id'],
			},
		},
	),
	'billingEntity.updateBillingEntityExternalId': operation(
		'billingEntity.updateBillingEntityExternalId',
		'destructive',
		'Update billing entity by external ID',
		args3,
		responseDataItem4,
		{
			path: '/account/billing_entities/external_billing_entity_id/{external_billing_entity_id}',
			method: 'PUT',
			fields: {
				external_billing_entity_id: ['path', 'external_billing_entity_id'],
			},
		},
	),
	'billingEntity.archiveBillingEntityExternalId': operation(
		'billingEntity.archiveBillingEntityExternalId',
		'destructive',
		'Archive billing entity by external ID',
		args4,
		responseDataItem4,
		{
			path: '/account/billing_entities/external_billing_entity_id/{external_billing_entity_id}/archive',
			method: 'POST',
			fields: {
				external_billing_entity_id: ['path', 'external_billing_entity_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingEntity.unarchiveBillingEntityExternalId': operation(
		'billingEntity.unarchiveBillingEntityExternalId',
		'destructive',
		'Unarchive billing entity by external ID',
		args4,
		responseDataItem4,
		{
			path: '/account/billing_entities/external_billing_entity_id/{external_billing_entity_id}/unarchive',
			method: 'POST',
			fields: {
				external_billing_entity_id: ['path', 'external_billing_entity_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingEntity.fetchBillingEntity': operation(
		'billingEntity.fetchBillingEntity',
		'read',
		'Fetch billing entity',
		args6,
		responseDataItem4,
		{
			path: '/account/billing_entities/{billing_entity_id}',
			method: 'GET',
			fields: { billing_entity_id: ['path', 'billing_entity_id'] },
		},
	),
	'billingEntity.updateBillingEntity': operation(
		'billingEntity.updateBillingEntity',
		'destructive',
		'Update billing entity',
		args7,
		responseDataItem4,
		{
			path: '/account/billing_entities/{billing_entity_id}',
			method: 'PUT',
			fields: { billing_entity_id: ['path', 'billing_entity_id'] },
		},
	),
	'billingEntity.archiveBillingEntity': operation(
		'billingEntity.archiveBillingEntity',
		'destructive',
		'Archive billing entity',
		args8,
		responseDataItem4,
		{
			path: '/account/billing_entities/{billing_entity_id}/archive',
			method: 'POST',
			fields: {
				billing_entity_id: ['path', 'billing_entity_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'billingEntity.unarchiveBillingEntity': operation(
		'billingEntity.unarchiveBillingEntity',
		'destructive',
		'Unarchive billing entity',
		args8,
		responseDataItem4,
		{
			path: '/account/billing_entities/{billing_entity_id}/unarchive',
			method: 'POST',
			fields: {
				billing_entity_id: ['path', 'billing_entity_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'paymentGatewayConnection.listPaymentGatewayConnections': operation(
		'paymentGatewayConnection.listPaymentGatewayConnections',
		'read',
		'List payment gateway connections',
		args10,
		responseListPaymentGatewayConnectionsResult14,
		{
			path: '/account/payment_gateway_connections',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				provider_type: ['query', 'provider_type'],
				billing_entity_id: ['query', 'billing_entity_id'],
			},
		},
	),
	'paymentGatewayConnection.fetchPaymentGatewayConnection': operation(
		'paymentGatewayConnection.fetchPaymentGatewayConnection',
		'read',
		'Fetch payment gateway connection',
		args11,
		responseDataItem13,
		{
			path: '/account/payment_gateway_connections/{payment_gateway_connection_id}',
			method: 'GET',
			fields: {
				payment_gateway_connection_id: [
					'path',
					'payment_gateway_connection_id',
				],
			},
		},
	),
	'alert.listAlerts': operation(
		'alert.listAlerts',
		'read',
		'List alerts',
		args12,
		responseListAlertsResult24,
		{
			path: '/alerts',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				customer_id: ['query', 'customer_id'],
				external_customer_id: ['query', 'external_customer_id'],
				subscription_id: ['query', 'subscription_id'],
				'created_at[gte]': ['query', 'created_at[gte]'],
				'created_at[gt]': ['query', 'created_at[gt]'],
				'created_at[lt]': ['query', 'created_at[lt]'],
				'created_at[lte]': ['query', 'created_at[lte]'],
			},
		},
	),
	'alert.createCustomerAlert': operation(
		'alert.createCustomerAlert',
		'destructive',
		'Create customer alert',
		args13,
		responseDataItem23,
		{
			path: '/alerts/customer_id/{customer_id}',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'alert.createCustomerAlertExternalCustomerId': operation(
		'alert.createCustomerAlertExternalCustomerId',
		'destructive',
		'Create customer alert by external ID',
		args14,
		responseDataItem23,
		{
			path: '/alerts/external_customer_id/{external_customer_id}',
			method: 'POST',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'alert.createPlanAlert': operation(
		'alert.createPlanAlert',
		'destructive',
		'Create plan alert',
		args15,
		responseDataItem23,
		{
			path: '/alerts/plan_id/{plan_id}',
			method: 'POST',
			fields: {
				plan_id: ['path', 'plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'alert.createSubscriptionAlert': operation(
		'alert.createSubscriptionAlert',
		'destructive',
		'Create subscription alert',
		args16,
		responseDataItem23,
		{
			path: '/alerts/subscription_id/{subscription_id}',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'alert.updateAlert': operation(
		'alert.updateAlert',
		'destructive',
		'Update alert',
		args17,
		responseDataItem23,
		{
			path: '/alerts/{alert_configuration_id}',
			method: 'PUT',
			fields: { alert_configuration_id: ['path', 'alert_configuration_id'] },
		},
	),
	'alert.deleteAlert': operation(
		'alert.deleteAlert',
		'destructive',
		'Delete alert',
		args18,
		result18,
		{
			path: '/alerts/{alert_configuration_id}',
			method: 'DELETE',
			fields: { alert_configuration_id: ['path', 'alert_configuration_id'] },
			empty: 204,
		},
	),
	'alert.disableAlert': operation(
		'alert.disableAlert',
		'destructive',
		'Disable alert by ID',
		args19,
		responseDataItem23,
		{
			path: '/alerts/{alert_configuration_id}/disable',
			method: 'POST',
			fields: {
				alert_configuration_id: ['path', 'alert_configuration_id'],
				subscription_id: ['query', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'alert.enableAlert': operation(
		'alert.enableAlert',
		'destructive',
		'Enable alert by ID',
		args19,
		responseDataItem23,
		{
			path: '/alerts/{alert_configuration_id}/enable',
			method: 'POST',
			fields: {
				alert_configuration_id: ['path', 'alert_configuration_id'],
				subscription_id: ['query', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'alert.fetchAlert': operation(
		'alert.fetchAlert',
		'read',
		'Fetch alert',
		args21,
		responseDataItem23,
		{
			path: '/alerts/{alert_id}',
			method: 'GET',
			fields: { alert_id: ['path', 'alert_id'] },
		},
	),
	'coupon.listCoupons': operation(
		'coupon.listCoupons',
		'read',
		'List coupons',
		args22,
		responseListCouponsResult34,
		{
			path: '/coupons',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				show_archived: ['query', 'show_archived'],
				redemption_code: ['query', 'redemption_code'],
			},
		},
	),
	'coupon.createCoupon': operation(
		'coupon.createCoupon',
		'write',
		'Create coupon',
		args23,
		responseDataItem33,
		{
			path: '/coupons',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'coupon.fetchCoupon': operation(
		'coupon.fetchCoupon',
		'read',
		'Fetch coupon',
		args24,
		responseDataItem33,
		{
			path: '/coupons/{coupon_id}',
			method: 'GET',
			fields: { coupon_id: ['path', 'coupon_id'] },
		},
	),
	'coupon.archiveCoupon': operation(
		'coupon.archiveCoupon',
		'destructive',
		'Archive coupon',
		args25,
		responseDataItem33,
		{
			path: '/coupons/{coupon_id}/archive',
			method: 'POST',
			fields: {
				coupon_id: ['path', 'coupon_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'coupon.listCouponSubscriptions': operation(
		'coupon.listCouponSubscriptions',
		'read',
		'List coupon subscriptions',
		args26,
		responseListCouponSubscriptionsResult283,
		{
			path: '/coupons/{coupon_id}/subscriptions',
			method: 'GET',
			fields: {
				coupon_id: ['path', 'coupon_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'credit.fetchCreditBlock': operation(
		'credit.fetchCreditBlock',
		'read',
		'Fetch credit block',
		args27,
		responseFetchCreditBlockResult286,
		{
			path: '/credit_blocks/{block_id}',
			method: 'GET',
			fields: { block_id: ['path', 'block_id'] },
		},
	),
	'credit.updateCreditBlock': operation(
		'credit.updateCreditBlock',
		'destructive',
		'Update credit block',
		args28,
		responseFetchCreditBlockResult286,
		{
			path: '/credit_blocks/{block_id}',
			method: 'PUT',
			fields: { block_id: ['path', 'block_id'] },
		},
	),
	'credit.deleteCreditBlock': operation(
		'credit.deleteCreditBlock',
		'destructive',
		'Delete credit block',
		args27,
		result18,
		{
			path: '/credit_blocks/{block_id}',
			method: 'DELETE',
			fields: { block_id: ['path', 'block_id'] },
			empty: 204,
		},
	),
	'credit.listCreditBlockInvoices': operation(
		'credit.listCreditBlockInvoices',
		'read',
		'List invoices for credit block',
		args27,
		responseListCreditBlockInvoicesResult289,
		{
			path: '/credit_blocks/{block_id}/invoices',
			method: 'GET',
			fields: { block_id: ['path', 'block_id'] },
		},
	),
	'creditNote.listCreditNotes': operation(
		'creditNote.listCreditNotes',
		'read',
		'List credit notes',
		args31,
		responseListCreditNotesResult298,
		{
			path: '/credit_notes',
			method: 'GET',
			fields: {
				billing_entity_id: ['query', 'billing_entity_id'],
				'billing_entity_id[]': ['query', 'billing_entity_id[]'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				'created_at[gte]': ['query', 'created_at[gte]'],
				'created_at[gt]': ['query', 'created_at[gt]'],
				'created_at[lt]': ['query', 'created_at[lt]'],
				'created_at[lte]': ['query', 'created_at[lte]'],
			},
		},
	),
	'creditNote.createCreditNote': operation(
		'creditNote.createCreditNote',
		'destructive',
		'Create credit note',
		args32,
		responseDataItem297,
		{
			path: '/credit_notes',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'creditNote.fetchCreditNote': operation(
		'creditNote.fetchCreditNote',
		'read',
		'Fetch credit note',
		args33,
		responseDataItem297,
		{
			path: '/credit_notes/{credit_note_id}',
			method: 'GET',
			fields: { credit_note_id: ['path', 'credit_note_id'] },
		},
	),
	'customer.listCustomers': operation(
		'customer.listCustomers',
		'read',
		'List customers',
		args34,
		responseListCustomersResult302,
		{
			path: '/customers',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				'created_at[gte]': ['query', 'created_at[gte]'],
				'created_at[gt]': ['query', 'created_at[gt]'],
				'created_at[lt]': ['query', 'created_at[lt]'],
				'created_at[lte]': ['query', 'created_at[lte]'],
			},
		},
	),
	'customer.createCustomer': operation(
		'customer.createCustomer',
		'write',
		'Create customer',
		args35,
		responseCustomer42,
		{
			path: '/customers',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'customer.fetchCustomerExternalId': operation(
		'customer.fetchCustomerExternalId',
		'read',
		'Fetch customer by external ID',
		args36,
		responseCustomer42,
		{
			path: '/customers/external_customer_id/{external_customer_id}',
			method: 'GET',
			fields: { external_customer_id: ['path', 'external_customer_id'] },
		},
	),
	'customer.updateCustomerExternalId': operation(
		'customer.updateCustomerExternalId',
		'destructive',
		'Update customer by external ID',
		args37,
		responseCustomer42,
		{
			path: '/customers/external_customer_id/{external_customer_id}',
			method: 'PUT',
			fields: { external_customer_id: ['path', 'external_customer_id'] },
		},
	),
	'customer.fetchCustomerCostsExternalId': operation(
		'customer.fetchCustomerCostsExternalId',
		'read',
		'Fetch customer costs by external ID',
		args38,
		result38,
		{
			path: '/customers/external_customer_id/{external_customer_id}/costs',
			method: 'GET',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				timeframe_start: ['query', 'timeframe_start'],
				timeframe_end: ['query', 'timeframe_end'],
				view_mode: ['query', 'view_mode'],
				currency: ['query', 'currency'],
			},
		},
	),
	'credit.fetchCustomerCreditsExternalId': operation(
		'credit.fetchCustomerCreditsExternalId',
		'read',
		'Fetch customer credit balance by external customer id',
		args39,
		responseFetchCustomerCreditsExternalIdResult324,
		{
			path: '/customers/external_customer_id/{external_customer_id}/credits',
			method: 'GET',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				currency: ['query', 'currency'],
				include_all_blocks: ['query', 'include_all_blocks'],
				'effective_date[gte]': ['query', 'effective_date[gte]'],
				'effective_date[gt]': ['query', 'effective_date[gt]'],
				'effective_date[lt]': ['query', 'effective_date[lt]'],
				'effective_date[lte]': ['query', 'effective_date[lte]'],
			},
		},
	),
	'credit.fetchCustomerCreditBalanceSummaryExternalId': operation(
		'credit.fetchCustomerCreditBalanceSummaryExternalId',
		'read',
		'Fetch customer credit balance summary by external customer id',
		args40,
		responseFetchCustomerCreditBalanceSummaryExternalIdResult325,
		{
			path: '/customers/external_customer_id/{external_customer_id}/credits/balance',
			method: 'GET',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				currency: ['query', 'currency'],
			},
		},
	),
	'credit.fetchCustomerCreditsLedgerExternalId': operation(
		'credit.fetchCustomerCreditsLedgerExternalId',
		'read',
		'Fetch customer credits ledger by external ID',
		args41,
		responseFetchCustomerCreditsLedgerExternalIdResult385,
		{
			path: '/customers/external_customer_id/{external_customer_id}/credits/ledger',
			method: 'GET',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				currency: ['query', 'currency'],
				minimum_amount: ['query', 'minimum_amount'],
				entry_type: ['query', 'entry_type'],
				entry_status: ['query', 'entry_status'],
				'created_at[gte]': ['query', 'created_at[gte]'],
				'created_at[gt]': ['query', 'created_at[gt]'],
				'created_at[lt]': ['query', 'created_at[lt]'],
				'created_at[lte]': ['query', 'created_at[lte]'],
			},
		},
	),
	'credit.createLedgerEntryExternalId': operation(
		'credit.createLedgerEntryExternalId',
		'destructive',
		'Create ledger entry by external ID',
		args42,
		responseCreateLedgerEntryExternalIdResult473,
		{
			path: '/customers/external_customer_id/{external_customer_id}/credits/ledger_entry',
			method: 'POST',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'credit.listTopUpsExternalId': operation(
		'credit.listTopUpsExternalId',
		'read',
		'List top-ups by external ID',
		args43,
		responseListTopUpsExternalIdResult476,
		{
			path: '/customers/external_customer_id/{external_customer_id}/credits/top_ups',
			method: 'GET',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				include_inactive: ['query', 'include_inactive'],
			},
		},
	),
	'credit.createTopUpExternalId': operation(
		'credit.createTopUpExternalId',
		'destructive',
		'Create top-up by external ID',
		args44,
		responseDataItem475,
		{
			path: '/customers/external_customer_id/{external_customer_id}/credits/top_ups',
			method: 'POST',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'credit.deleteTopUpExternalId': operation(
		'credit.deleteTopUpExternalId',
		'destructive',
		'Deactivate top-up by external ID',
		args45,
		result18,
		{
			path: '/customers/external_customer_id/{external_customer_id}/credits/top_ups/{top_up_id}',
			method: 'DELETE',
			fields: {
				top_up_id: ['path', 'top_up_id'],
				external_customer_id: ['path', 'external_customer_id'],
			},
			empty: 204,
		},
	),
	'customer.listCustomerPaymentGatewayConnectionsExternalId': operation(
		'customer.listCustomerPaymentGatewayConnectionsExternalId',
		'read',
		'List customer payment gateway connections by external ID',
		args46,
		responseListCustomerPaymentGatewayConnectionsExternalIdResult480,
		{
			path: '/customers/external_customer_id/{external_customer_id}/payment_gateway_connections',
			method: 'GET',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				payment_gateway_connection_id: [
					'query',
					'payment_gateway_connection_id',
				],
				billing_entity_id: ['query', 'billing_entity_id'],
			},
		},
	),
	'customer.createCustomerPaymentGatewayConnectionExternalId': operation(
		'customer.createCustomerPaymentGatewayConnectionExternalId',
		'destructive',
		'Create customer payment gateway connection by external ID',
		args47,
		responsePaymentGatewayConnectionsItem479,
		{
			path: '/customers/external_customer_id/{external_customer_id}/payment_gateway_connections',
			method: 'POST',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'customer.updateCustomerPaymentGatewayConnectionExternalId': operation(
		'customer.updateCustomerPaymentGatewayConnectionExternalId',
		'destructive',
		'Update customer payment gateway connection by external ID',
		args48,
		responsePaymentGatewayConnectionsItem479,
		{
			path: '/customers/external_customer_id/{external_customer_id}/payment_gateway_connections/{payment_gateway_connection_id}',
			method: 'PUT',
			fields: {
				payment_gateway_connection_id: [
					'path',
					'payment_gateway_connection_id',
				],
				external_customer_id: ['path', 'external_customer_id'],
			},
		},
	),
	'customer.deleteCustomerPaymentGatewayConnectionExternalId': operation(
		'customer.deleteCustomerPaymentGatewayConnectionExternalId',
		'destructive',
		'Delete customer payment gateway connection by external ID',
		args49,
		responsePaymentGatewayConnectionsItem479,
		{
			path: '/customers/external_customer_id/{external_customer_id}/payment_gateway_connections/{payment_gateway_connection_id}',
			method: 'DELETE',
			fields: {
				payment_gateway_connection_id: [
					'path',
					'payment_gateway_connection_id',
				],
				external_customer_id: ['path', 'external_customer_id'],
			},
		},
	),
	'customer.createCustomerPortalSessionByExternalId': operation(
		'customer.createCustomerPortalSessionByExternalId',
		'destructive',
		'Create portal session by external ID',
		args50,
		responseCreateCustomerPortalSessionByExternalIdResult484,
		{
			path: '/customers/external_customer_id/{external_customer_id}/portal_sessions',
			method: 'POST',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'customer.syncCustomerPaymentMethodsFromGatewayByExternalId': operation(
		'customer.syncCustomerPaymentMethodsFromGatewayByExternalId',
		'destructive',
		'Update payment methods from payment provider',
		args51,
		result18,
		{
			path: '/customers/external_customer_id/{external_customer_id}/sync_payment_methods_from_gateway',
			method: 'POST',
			fields: {
				external_customer_id: ['path', 'external_customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'customer.fetchCustomer': operation(
		'customer.fetchCustomer',
		'read',
		'Fetch customer',
		args52,
		responseCustomer42,
		{
			path: '/customers/{customer_id}',
			method: 'GET',
			fields: { customer_id: ['path', 'customer_id'] },
		},
	),
	'customer.updateCustomer': operation(
		'customer.updateCustomer',
		'destructive',
		'Update customer',
		args53,
		responseCustomer42,
		{
			path: '/customers/{customer_id}',
			method: 'PUT',
			fields: { customer_id: ['path', 'customer_id'] },
		},
	),
	'customer.deleteCustomer': operation(
		'customer.deleteCustomer',
		'destructive',
		'Delete customer',
		args52,
		result18,
		{
			path: '/customers/{customer_id}',
			method: 'DELETE',
			fields: { customer_id: ['path', 'customer_id'] },
			empty: 204,
		},
	),
	'customer.listBalanceTransactions': operation(
		'customer.listBalanceTransactions',
		'read',
		'List balance transactions',
		args55,
		responseListBalanceTransactionsResult485,
		{
			path: '/customers/{customer_id}/balance_transactions',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				'operation_time[gte]': ['query', 'operation_time[gte]'],
				'operation_time[gt]': ['query', 'operation_time[gt]'],
				'operation_time[lt]': ['query', 'operation_time[lt]'],
				'operation_time[lte]': ['query', 'operation_time[lte]'],
			},
		},
	),
	'customer.createCustomerBalanceTransaction': operation(
		'customer.createCustomerBalanceTransaction',
		'destructive',
		'Create customer balance transaction',
		args56,
		responseCustomerBalanceTransactionsItem394,
		{
			path: '/customers/{customer_id}/balance_transactions',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'customer.fetchCustomerCosts': operation(
		'customer.fetchCustomerCosts',
		'read',
		'Fetch customer costs',
		args57,
		result38,
		{
			path: '/customers/{customer_id}/costs',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				timeframe_start: ['query', 'timeframe_start'],
				timeframe_end: ['query', 'timeframe_end'],
				view_mode: ['query', 'view_mode'],
				currency: ['query', 'currency'],
			},
		},
	),
	'credit.fetchCustomerCredits': operation(
		'credit.fetchCustomerCredits',
		'read',
		'Fetch customer credit balance',
		args58,
		responseFetchCustomerCreditsExternalIdResult324,
		{
			path: '/customers/{customer_id}/credits',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				currency: ['query', 'currency'],
				include_all_blocks: ['query', 'include_all_blocks'],
				'effective_date[gte]': ['query', 'effective_date[gte]'],
				'effective_date[gt]': ['query', 'effective_date[gt]'],
				'effective_date[lt]': ['query', 'effective_date[lt]'],
				'effective_date[lte]': ['query', 'effective_date[lte]'],
			},
		},
	),
	'credit.fetchCustomerCreditBalanceSummary': operation(
		'credit.fetchCustomerCreditBalanceSummary',
		'read',
		'Fetch customer credit balance summary',
		args59,
		responseFetchCustomerCreditBalanceSummaryExternalIdResult325,
		{
			path: '/customers/{customer_id}/credits/balance',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				currency: ['query', 'currency'],
			},
		},
	),
	'credit.fetchCustomerCreditsLedger': operation(
		'credit.fetchCustomerCreditsLedger',
		'read',
		'Fetch customer credits ledger',
		args60,
		responseFetchCustomerCreditsLedgerExternalIdResult385,
		{
			path: '/customers/{customer_id}/credits/ledger',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				currency: ['query', 'currency'],
				minimum_amount: ['query', 'minimum_amount'],
				entry_type: ['query', 'entry_type'],
				entry_status: ['query', 'entry_status'],
				'created_at[gte]': ['query', 'created_at[gte]'],
				'created_at[gt]': ['query', 'created_at[gt]'],
				'created_at[lt]': ['query', 'created_at[lt]'],
				'created_at[lte]': ['query', 'created_at[lte]'],
			},
		},
	),
	'credit.createLedgerEntry': operation(
		'credit.createLedgerEntry',
		'destructive',
		'Create ledger entry',
		args61,
		responseCreateLedgerEntryExternalIdResult473,
		{
			path: '/customers/{customer_id}/credits/ledger_entry',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'credit.listTopUps': operation(
		'credit.listTopUps',
		'read',
		'List top-ups',
		args62,
		responseListTopUpsExternalIdResult476,
		{
			path: '/customers/{customer_id}/credits/top_ups',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				include_inactive: ['query', 'include_inactive'],
			},
		},
	),
	'credit.createTopUp': operation(
		'credit.createTopUp',
		'destructive',
		'Create top-up',
		args63,
		responseDataItem475,
		{
			path: '/customers/{customer_id}/credits/top_ups',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'credit.deleteTopUp': operation(
		'credit.deleteTopUp',
		'destructive',
		'Deactivate top-up',
		args64,
		result18,
		{
			path: '/customers/{customer_id}/credits/top_ups/{top_up_id}',
			method: 'DELETE',
			fields: {
				top_up_id: ['path', 'top_up_id'],
				customer_id: ['path', 'customer_id'],
			},
			empty: 204,
		},
	),
	'customer.listCustomerPaymentGatewayConnections': operation(
		'customer.listCustomerPaymentGatewayConnections',
		'read',
		'List customer payment gateway connections',
		args65,
		responseListCustomerPaymentGatewayConnectionsExternalIdResult480,
		{
			path: '/customers/{customer_id}/payment_gateway_connections',
			method: 'GET',
			fields: {
				customer_id: ['path', 'customer_id'],
				payment_gateway_connection_id: [
					'query',
					'payment_gateway_connection_id',
				],
				billing_entity_id: ['query', 'billing_entity_id'],
			},
		},
	),
	'customer.createCustomerPaymentGatewayConnection': operation(
		'customer.createCustomerPaymentGatewayConnection',
		'destructive',
		'Create customer payment gateway connection',
		args66,
		responsePaymentGatewayConnectionsItem479,
		{
			path: '/customers/{customer_id}/payment_gateway_connections',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'customer.updateCustomerPaymentGatewayConnection': operation(
		'customer.updateCustomerPaymentGatewayConnection',
		'destructive',
		'Update customer payment gateway connection',
		args67,
		responsePaymentGatewayConnectionsItem479,
		{
			path: '/customers/{customer_id}/payment_gateway_connections/{payment_gateway_connection_id}',
			method: 'PUT',
			fields: {
				payment_gateway_connection_id: [
					'path',
					'payment_gateway_connection_id',
				],
				customer_id: ['path', 'customer_id'],
			},
		},
	),
	'customer.deleteCustomerPaymentGatewayConnection': operation(
		'customer.deleteCustomerPaymentGatewayConnection',
		'destructive',
		'Delete customer payment gateway connection',
		args68,
		responsePaymentGatewayConnectionsItem479,
		{
			path: '/customers/{customer_id}/payment_gateway_connections/{payment_gateway_connection_id}',
			method: 'DELETE',
			fields: {
				payment_gateway_connection_id: [
					'path',
					'payment_gateway_connection_id',
				],
				customer_id: ['path', 'customer_id'],
			},
		},
	),
	'customer.createCustomerPortalSession': operation(
		'customer.createCustomerPortalSession',
		'destructive',
		'Create portal session',
		args69,
		responseCreateCustomerPortalSessionByExternalIdResult484,
		{
			path: '/customers/{customer_id}/portal_sessions',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'customer.syncCustomerPaymentMethodsFromGateway': operation(
		'customer.syncCustomerPaymentMethodsFromGateway',
		'destructive',
		'Update payment methods from payment provider',
		args70,
		result18,
		{
			path: '/customers/{customer_id}/sync_payment_methods_from_gateway',
			method: 'POST',
			fields: {
				customer_id: ['path', 'customer_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
			empty: 204,
		},
	),
	'dimensionalPriceGroup.listDimensionalPriceGroups': operation(
		'dimensionalPriceGroup.listDimensionalPriceGroups',
		'read',
		'List dimensional price groups',
		args71,
		responseListDimensionalPriceGroupsResult488,
		{
			path: '/dimensional_price_groups',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				billable_metric_id: ['query', 'billable_metric_id'],
			},
		},
	),
	'dimensionalPriceGroup.createDimensionalPriceGroup': operation(
		'dimensionalPriceGroup.createDimensionalPriceGroup',
		'write',
		'Create dimensional price group',
		args72,
		responseDataItem487,
		{
			path: '/dimensional_price_groups',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'dimensionalPriceGroup.fetchDimensionalPriceGroupExternalId': operation(
		'dimensionalPriceGroup.fetchDimensionalPriceGroupExternalId',
		'read',
		'Fetch dimensional price group by external ID',
		args73,
		responseDataItem487,
		{
			path: '/dimensional_price_groups/external_dimensional_price_group_id/{external_dimensional_price_group_id}',
			method: 'GET',
			fields: {
				external_dimensional_price_group_id: [
					'path',
					'external_dimensional_price_group_id',
				],
			},
		},
	),
	'dimensionalPriceGroup.updateDimensionalPriceGroupExternal': operation(
		'dimensionalPriceGroup.updateDimensionalPriceGroupExternal',
		'destructive',
		'Update dimensional price group by external ID',
		args74,
		responseDataItem487,
		{
			path: '/dimensional_price_groups/external_dimensional_price_group_id/{external_dimensional_price_group_id}',
			method: 'PUT',
			fields: {
				external_dimensional_price_group_id: [
					'path',
					'external_dimensional_price_group_id',
				],
			},
		},
	),
	'dimensionalPriceGroup.fetchDimensionalPriceGroup': operation(
		'dimensionalPriceGroup.fetchDimensionalPriceGroup',
		'read',
		'Fetch dimensional price group',
		args75,
		responseDataItem487,
		{
			path: '/dimensional_price_groups/{dimensional_price_group_id}',
			method: 'GET',
			fields: {
				dimensional_price_group_id: ['path', 'dimensional_price_group_id'],
			},
		},
	),
	'dimensionalPriceGroup.updateDimensionalPriceGroup': operation(
		'dimensionalPriceGroup.updateDimensionalPriceGroup',
		'destructive',
		'Update dimensional price group',
		args76,
		responseDataItem487,
		{
			path: '/dimensional_price_groups/{dimensional_price_group_id}',
			method: 'PUT',
			fields: {
				dimensional_price_group_id: ['path', 'dimensional_price_group_id'],
			},
		},
	),
	'dimensionalPriceGroup.listDimensionalPriceGroupPrices': operation(
		'dimensionalPriceGroup.listDimensionalPriceGroupPrices',
		'read',
		'List dimensional price group prices',
		args77,
		responseListDimensionalPriceGroupPricesResult558,
		{
			path: '/dimensional_price_groups/{dimensional_price_group_id}/prices',
			method: 'GET',
			fields: {
				dimensional_price_group_id: ['path', 'dimensional_price_group_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				status: ['query', 'status'],
			},
		},
	),
	'dimensionalPriceGroup.createDimensionalPriceGroupPrices': operation(
		'dimensionalPriceGroup.createDimensionalPriceGroupPrices',
		'destructive',
		'Create dimensional price group prices',
		args78,
		result78,
		{
			path: '/dimensional_price_groups/{dimensional_price_group_id}/prices',
			method: 'POST',
			fields: {
				dimensional_price_group_id: ['path', 'dimensional_price_group_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'event.listBackfills': operation(
		'event.listBackfills',
		'read',
		'List backfills',
		args79,
		responseListBackfillsResult565,
		{
			path: '/events/backfills',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				customer_id: ['query', 'customer_id'],
				status: ['query', 'status'],
			},
		},
	),
	'event.createBackfill': operation(
		'event.createBackfill',
		'destructive',
		'Create backfill',
		args80,
		responseDataItem564,
		{
			path: '/events/backfills',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'event.fetchBackfill': operation(
		'event.fetchBackfill',
		'read',
		'Fetch backfill',
		args81,
		responseDataItem564,
		{
			path: '/events/backfills/{backfill_id}',
			method: 'GET',
			fields: { backfill_id: ['path', 'backfill_id'] },
		},
	),
	'event.closeBackfill': operation(
		'event.closeBackfill',
		'destructive',
		'Close backfill',
		args82,
		responseDataItem564,
		{
			path: '/events/backfills/{backfill_id}/close',
			method: 'POST',
			fields: {
				backfill_id: ['path', 'backfill_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'event.revertBackfill': operation(
		'event.revertBackfill',
		'destructive',
		'Revert backfill',
		args82,
		responseDataItem564,
		{
			path: '/events/backfills/{backfill_id}/revert',
			method: 'POST',
			fields: {
				backfill_id: ['path', 'backfill_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'event.searchEvents': operation(
		'event.searchEvents',
		'read',
		'Search events',
		args84,
		result84,
		{
			path: '/events/search',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'event.getEventVolume': operation(
		'event.getEventVolume',
		'read',
		'Get event volume',
		args85,
		result85,
		{
			path: '/events/volume',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				timeframe_start: ['query', 'timeframe_start'],
				timeframe_end: ['query', 'timeframe_end'],
			},
		},
	),
	'event.amendEvent': operation(
		'event.amendEvent',
		'destructive',
		'Amend event',
		args86,
		result86,
		{
			path: '/events/{event_id}',
			method: 'PUT',
			fields: { event_id: ['path', 'event_id'] },
		},
	),
	'event.deprecateEvent': operation(
		'event.deprecateEvent',
		'destructive',
		'Deprecate event',
		args87,
		result87,
		{
			path: '/events/{event_id}/deprecate',
			method: 'PUT',
			fields: { event_id: ['path', 'event_id'] },
		},
	),
	'event.ingest': operation(
		'event.ingest',
		'destructive',
		'Ingest events',
		args88,
		responseIngestResult573,
		{
			path: '/ingest',
			method: 'POST',
			fields: {
				backfill_id: ['query', 'backfill_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.createInvoiceLineItem': operation(
		'invoice.createInvoiceLineItem',
		'destructive',
		'Create invoice line item',
		args89,
		responseCreateInvoiceLineItemResult632,
		{
			path: '/invoice_line_items',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'invoice.listInvoices': operation(
		'invoice.listInvoices',
		'read',
		'List invoices',
		args90,
		responseListInvoicesResult649,
		{
			path: '/invoices',
			method: 'GET',
			fields: {
				billing_entity_id: ['query', 'billing_entity_id'],
				'billing_entity_id[]': ['query', 'billing_entity_id[]'],
				customer_id: ['query', 'customer_id'],
				external_customer_id: ['query', 'external_customer_id'],
				subscription_id: ['query', 'subscription_id'],
				status: ['query', 'status'],
				'status[]': ['query', 'status[]'],
				due_date_window: ['query', 'due_date_window'],
				date_type: ['query', 'date_type'],
				due_date: ['query', 'due_date'],
				'due_date[gt]': ['query', 'due_date[gt]'],
				'due_date[lt]': ['query', 'due_date[lt]'],
				amount: ['query', 'amount'],
				'amount[gt]': ['query', 'amount[gt]'],
				'amount[lt]': ['query', 'amount[lt]'],
				is_recurring: ['query', 'is_recurring'],
				include_zero_quantity_line_items: [
					'query',
					'include_zero_quantity_line_items',
				],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				'invoice_date[gte]': ['query', 'invoice_date[gte]'],
				'invoice_date[gt]': ['query', 'invoice_date[gt]'],
				'invoice_date[lt]': ['query', 'invoice_date[lt]'],
				'invoice_date[lte]': ['query', 'invoice_date[lte]'],
			},
		},
	),
	'invoice.createInvoice': operation(
		'invoice.createInvoice',
		'destructive',
		'Create a one-off invoice',
		args91,
		responseCreateInvoiceResult701,
		{
			path: '/invoices',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'invoice.listInvoicesSummary': operation(
		'invoice.listInvoicesSummary',
		'read',
		'List invoices summary',
		args92,
		responseListInvoicesSummaryResult703,
		{
			path: '/invoices/summary',
			method: 'GET',
			fields: {
				billing_entity_id: ['query', 'billing_entity_id'],
				'billing_entity_id[]': ['query', 'billing_entity_id[]'],
				customer_id: ['query', 'customer_id'],
				external_customer_id: ['query', 'external_customer_id'],
				subscription_id: ['query', 'subscription_id'],
				status: ['query', 'status'],
				'status[]': ['query', 'status[]'],
				due_date_window: ['query', 'due_date_window'],
				date_type: ['query', 'date_type'],
				due_date: ['query', 'due_date'],
				'due_date[gt]': ['query', 'due_date[gt]'],
				'due_date[lt]': ['query', 'due_date[lt]'],
				amount: ['query', 'amount'],
				'amount[gt]': ['query', 'amount[gt]'],
				'amount[lt]': ['query', 'amount[lt]'],
				is_recurring: ['query', 'is_recurring'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				'invoice_date[gte]': ['query', 'invoice_date[gte]'],
				'invoice_date[gt]': ['query', 'invoice_date[gt]'],
				'invoice_date[lt]': ['query', 'invoice_date[lt]'],
				'invoice_date[lte]': ['query', 'invoice_date[lte]'],
			},
		},
	),
	'invoice.issueInvoiceSummary': operation(
		'invoice.issueInvoiceSummary',
		'destructive',
		'Issue invoice summary',
		args93,
		responseDataItem702,
		{
			path: '/invoices/summary/{invoice_id}/issue',
			method: 'POST',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.fetchUpcomingInvoice': operation(
		'invoice.fetchUpcomingInvoice',
		'read',
		'Fetch upcoming invoice',
		args94,
		responseFetchUpcomingInvoiceResult704,
		{
			path: '/invoices/upcoming',
			method: 'GET',
			fields: {
				include_zero_quantity_line_items: [
					'query',
					'include_zero_quantity_line_items',
				],
				subscription_id: ['query', 'subscription_id'],
			},
		},
	),
	'invoice.fetchInvoice': operation(
		'invoice.fetchInvoice',
		'read',
		'Fetch invoice',
		args95,
		responseCreateInvoiceResult701,
		{
			path: '/invoices/{invoice_id}',
			method: 'GET',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				include_zero_quantity_line_items: [
					'query',
					'include_zero_quantity_line_items',
				],
			},
		},
	),
	'invoice.updateInvoice': operation(
		'invoice.updateInvoice',
		'destructive',
		'Update invoice',
		args96,
		responseCreateInvoiceResult701,
		{
			path: '/invoices/{invoice_id}',
			method: 'PUT',
			fields: { invoice_id: ['path', 'invoice_id'] },
		},
	),
	'invoice.deleteInvoiceLineItem': operation(
		'invoice.deleteInvoiceLineItem',
		'destructive',
		'Delete invoice line item',
		args97,
		result18,
		{
			path: '/invoices/{invoice_id}/invoice_line_items/{line_item_id}',
			method: 'DELETE',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				line_item_id: ['path', 'line_item_id'],
			},
			empty: 204,
		},
	),
	'invoice.issueInvoice': operation(
		'invoice.issueInvoice',
		'destructive',
		'Issue invoice',
		args93,
		responseCreateInvoiceResult701,
		{
			path: '/invoices/{invoice_id}/issue',
			method: 'POST',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.markInvoiceAsPaid': operation(
		'invoice.markInvoiceAsPaid',
		'destructive',
		'Mark invoice as paid',
		args99,
		responseCreateInvoiceResult701,
		{
			path: '/invoices/{invoice_id}/mark_paid',
			method: 'POST',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.payInvoice': operation(
		'invoice.payInvoice',
		'destructive',
		'Pay invoice',
		args100,
		responseCreateInvoiceResult701,
		{
			path: '/invoices/{invoice_id}/pay',
			method: 'POST',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.regenerateInvoicePdf': operation(
		'invoice.regenerateInvoicePdf',
		'destructive',
		'Regenerate invoice PDF',
		args101,
		responseCreateInvoiceResult701,
		{
			path: '/invoices/{invoice_id}/regenerate_invoice_pdf',
			method: 'POST',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.regenerateReceiptPdf': operation(
		'invoice.regenerateReceiptPdf',
		'destructive',
		'Regenerate receipt PDF',
		args101,
		responseCreateInvoiceResult701,
		{
			path: '/invoices/{invoice_id}/regenerate_receipt_pdf',
			method: 'POST',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'invoice.voidInvoice': operation(
		'invoice.voidInvoice',
		'destructive',
		'Void invoice',
		args101,
		responseCreateInvoiceResult701,
		{
			path: '/invoices/{invoice_id}/void',
			method: 'POST',
			fields: {
				invoice_id: ['path', 'invoice_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'item.listItems': operation(
		'item.listItems',
		'read',
		'List items',
		args104,
		responseListItemsResult711,
		{
			path: '/items',
			method: 'GET',
			fields: { limit: ['query', 'limit'], cursor: ['query', 'cursor'] },
		},
	),
	'item.createItem': operation(
		'item.createItem',
		'write',
		'Create item',
		args105,
		responseDataItem710,
		{
			path: '/items',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'item.fetchItem': operation(
		'item.fetchItem',
		'read',
		'Fetch item',
		args106,
		responseDataItem710,
		{
			path: '/items/{item_id}',
			method: 'GET',
			fields: { item_id: ['path', 'item_id'] },
		},
	),
	'item.updateItem': operation(
		'item.updateItem',
		'write',
		'Update item',
		args107,
		responseDataItem710,
		{
			path: '/items/{item_id}',
			method: 'PUT',
			fields: { item_id: ['path', 'item_id'] },
		},
	),
	'item.archiveItem': operation(
		'item.archiveItem',
		'destructive',
		'Archive item',
		args108,
		responseDataItem710,
		{
			path: '/items/{item_id}/archive',
			method: 'POST',
			fields: {
				item_id: ['path', 'item_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'licenseType.listLicenseTypes': operation(
		'licenseType.listLicenseTypes',
		'read',
		'List license types',
		args104,
		responseListLicenseTypesResult715,
		{
			path: '/license_types',
			method: 'GET',
			fields: { limit: ['query', 'limit'], cursor: ['query', 'cursor'] },
		},
	),
	'licenseType.createLicenseType': operation(
		'licenseType.createLicenseType',
		'write',
		'Create license type',
		args110,
		responseLicenseType74,
		{
			path: '/license_types',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'licenseType.fetchLicenseType': operation(
		'licenseType.fetchLicenseType',
		'read',
		'Fetch license type',
		args111,
		responseLicenseType74,
		{
			path: '/license_types/{license_type_id}',
			method: 'GET',
			fields: { license_type_id: ['path', 'license_type_id'] },
		},
	),
	'license.listLicenses': operation(
		'license.listLicenses',
		'read',
		'List licenses',
		args112,
		responseListLicensesResult718,
		{
			path: '/licenses',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				subscription_id: ['query', 'subscription_id'],
				license_type_id: ['query', 'license_type_id'],
				external_license_id: ['query', 'external_license_id'],
				status: ['query', 'status'],
			},
		},
	),
	'license.createLicense': operation(
		'license.createLicense',
		'destructive',
		'Create a new license for a user',
		args113,
		responseDataItem717,
		{
			path: '/licenses',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'license.bulkSetLicenseState': operation(
		'license.bulkSetLicenseState',
		'destructive',
		'Set license states in bulk',
		args114,
		result114,
		{
			path: '/licenses/bulk',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'license.fetchLicenseExternalId': operation(
		'license.fetchLicenseExternalId',
		'read',
		'Fetch license by external license id',
		args115,
		responseDataItem717,
		{
			path: '/licenses/external_license_id/{external_license_id}',
			method: 'GET',
			fields: {
				external_license_id: ['path', 'external_license_id'],
				subscription_id: ['query', 'subscription_id'],
				license_type_id: ['query', 'license_type_id'],
			},
		},
	),
	'license.getLicenseUsageByExternalId': operation(
		'license.getLicenseUsageByExternalId',
		'read',
		'Get usage for a license by external license ID',
		args116,
		responseGetLicenseUsageByExternalIdResult724,
		{
			path: '/licenses/external_licenses/{external_license_id}/usage',
			method: 'GET',
			fields: {
				external_license_id: ['path', 'external_license_id'],
				start_date: ['query', 'start_date'],
				end_date: ['query', 'end_date'],
				group_by: ['query', 'group_by'],
				cursor: ['query', 'cursor'],
				limit: ['query', 'limit'],
				subscription_id: ['query', 'subscription_id'],
				license_type_id: ['query', 'license_type_id'],
			},
		},
	),
	'license.getLicenseUsageByType': operation(
		'license.getLicenseUsageByType',
		'read',
		'Get usage for all licenses of a type on a subscription',
		args117,
		responseGetLicenseUsageByExternalIdResult724,
		{
			path: '/licenses/usage',
			method: 'GET',
			fields: {
				start_date: ['query', 'start_date'],
				end_date: ['query', 'end_date'],
				group_by: ['query', 'group_by'],
				cursor: ['query', 'cursor'],
				limit: ['query', 'limit'],
				subscription_id: ['query', 'subscription_id'],
				license_type_id: ['query', 'license_type_id'],
			},
		},
	),
	'license.fetchLicense': operation(
		'license.fetchLicense',
		'read',
		'Fetch license',
		args118,
		responseDataItem717,
		{
			path: '/licenses/{license_id}',
			method: 'GET',
			fields: { license_id: ['path', 'license_id'] },
		},
	),
	'license.deactivateLicense': operation(
		'license.deactivateLicense',
		'destructive',
		'Deactivate license',
		args119,
		responseDataItem717,
		{
			path: '/licenses/{license_id}/deactivate',
			method: 'POST',
			fields: {
				license_id: ['path', 'license_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'license.getLicenseUsageById': operation(
		'license.getLicenseUsageById',
		'read',
		'Get usage for a specific license',
		args120,
		responseGetLicenseUsageByExternalIdResult724,
		{
			path: '/licenses/{license_id}/usage',
			method: 'GET',
			fields: {
				license_id: ['path', 'license_id'],
				start_date: ['query', 'start_date'],
				end_date: ['query', 'end_date'],
				group_by: ['query', 'group_by'],
				cursor: ['query', 'cursor'],
				limit: ['query', 'limit'],
			},
		},
	),
	'metric.listMetrics': operation(
		'metric.listMetrics',
		'read',
		'List metrics',
		args121,
		responseListMetricsResult726,
		{
			path: '/metrics',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				status: ['query', 'status'],
				'created_at[gte]': ['query', 'created_at[gte]'],
				'created_at[gt]': ['query', 'created_at[gt]'],
				'created_at[lt]': ['query', 'created_at[lt]'],
				'created_at[lte]': ['query', 'created_at[lte]'],
			},
		},
	),
	'metric.createMetric': operation(
		'metric.createMetric',
		'write',
		'Create metric',
		args122,
		responseDataItem725,
		{
			path: '/metrics',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'metric.fetchMetric': operation(
		'metric.fetchMetric',
		'read',
		'Get metric',
		args123,
		responseDataItem725,
		{
			path: '/metrics/{metric_id}',
			method: 'GET',
			fields: { metric_id: ['path', 'metric_id'] },
		},
	),
	'metric.updateMetric': operation(
		'metric.updateMetric',
		'destructive',
		'Update metric',
		args124,
		responseDataItem725,
		{
			path: '/metrics/{metric_id}',
			method: 'PUT',
			fields: { metric_id: ['path', 'metric_id'] },
		},
	),
	'metric.archiveMetric': operation(
		'metric.archiveMetric',
		'destructive',
		'Archive metric',
		args125,
		responseDataItem725,
		{
			path: '/metrics/{metric_id}/archive',
			method: 'POST',
			fields: {
				metric_id: ['path', 'metric_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'metric.publishMetric': operation(
		'metric.publishMetric',
		'destructive',
		'Publish metric',
		args125,
		responseDataItem725,
		{
			path: '/metrics/{metric_id}/publish',
			method: 'POST',
			fields: {
				metric_id: ['path', 'metric_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'metric.unarchiveMetric': operation(
		'metric.unarchiveMetric',
		'destructive',
		'Unarchive metric',
		args125,
		responseDataItem725,
		{
			path: '/metrics/{metric_id}/unarchive',
			method: 'POST',
			fields: {
				metric_id: ['path', 'metric_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'migration.listAllMigrations': operation(
		'migration.listAllMigrations',
		'read',
		'List all migrations',
		args128,
		responseListAllMigrationsResult732,
		{
			path: '/migrations',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				plan_id: ['query', 'plan_id'],
				external_plan_id: ['query', 'external_plan_id'],
			},
		},
	),
	'migration.createMigration': operation(
		'migration.createMigration',
		'destructive',
		'Create migration',
		args129,
		responseDataItem731,
		{
			path: '/migrations',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'migration.fetchMigrationById': operation(
		'migration.fetchMigrationById',
		'read',
		'Fetch migration by ID',
		args130,
		responseDataItem731,
		{
			path: '/migrations/{migration_id}',
			method: 'GET',
			fields: { migration_id: ['path', 'migration_id'] },
		},
	),
	'migration.cancelMigrationById': operation(
		'migration.cancelMigrationById',
		'destructive',
		'Cancel migration by ID',
		args131,
		responseDataItem731,
		{
			path: '/migrations/{migration_id}/cancel',
			method: 'POST',
			fields: {
				migration_id: ['path', 'migration_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'migration.listMigrationSubscriptions': operation(
		'migration.listMigrationSubscriptions',
		'read',
		'List migration subscriptions',
		args132,
		responseListMigrationSubscriptionsResult737,
		{
			path: '/migrations/{migration_id}/subscriptions',
			method: 'GET',
			fields: {
				migration_id: ['path', 'migration_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				'subscription_id[]': ['query', 'subscription_id[]'],
				'status[]': ['query', 'status[]'],
			},
		},
	),
	'availability.ping': operation(
		'availability.ping',
		'read',
		'Check availability',
		args133,
		result133,
		{ path: '/ping', method: 'GET', fields: {} },
	),
	'plan.listPlans': operation(
		'plan.listPlans',
		'read',
		'List plans',
		args134,
		responseListPlansResult796,
		{
			path: '/plans',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				status: ['query', 'status'],
				'created_at[gte]': ['query', 'created_at[gte]'],
				'created_at[gt]': ['query', 'created_at[gt]'],
				'created_at[lt]': ['query', 'created_at[lt]'],
				'created_at[lte]': ['query', 'created_at[lte]'],
			},
		},
	),
	'plan.createPlan': operation(
		'plan.createPlan',
		'write',
		'Create plan',
		args135,
		responseCreatePlanResult909,
		{
			path: '/plans',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'plan.fetchPlanExternalId': operation(
		'plan.fetchPlanExternalId',
		'read',
		'Fetch plan by external ID',
		args136,
		responseCreatePlanResult909,
		{
			path: '/plans/external_plan_id/{external_plan_id}',
			method: 'GET',
			fields: { external_plan_id: ['path', 'external_plan_id'] },
		},
	),
	'plan.updatePlanExternal': operation(
		'plan.updatePlanExternal',
		'destructive',
		'Update plan by external ID',
		args137,
		responseCreatePlanResult909,
		{
			path: '/plans/external_plan_id/{external_plan_id}',
			method: 'PUT',
			fields: { external_plan_id: ['path', 'external_plan_id'] },
		},
	),
	'plan.fetchPlanVersionDraftExternalId': operation(
		'plan.fetchPlanVersionDraftExternalId',
		'read',
		'Fetch plan version draft by external ID',
		args138,
		responseFetchPlanVersionDraftExternalIdResult912,
		{
			path: '/plans/external_plan_id/{external_plan_id}/draft',
			method: 'GET',
			fields: { external_plan_id: ['path', 'external_plan_id'] },
		},
	),
	'plan.savePlanVersionDraftExternalId': operation(
		'plan.savePlanVersionDraftExternalId',
		'write',
		'Save plan version draft by external ID',
		args139,
		responseFetchPlanVersionDraftExternalIdResult912,
		{
			path: '/plans/external_plan_id/{external_plan_id}/draft',
			method: 'PUT',
			fields: { external_plan_id: ['path', 'external_plan_id'] },
		},
	),
	'plan.discardPlanVersionDraftExternalId': operation(
		'plan.discardPlanVersionDraftExternalId',
		'destructive',
		'Discard plan version draft by external ID',
		args138,
		result18,
		{
			path: '/plans/external_plan_id/{external_plan_id}/draft',
			method: 'DELETE',
			fields: { external_plan_id: ['path', 'external_plan_id'] },
			empty: 204,
		},
	),
	'plan.publishPlanVersionDraftExternalId': operation(
		'plan.publishPlanVersionDraftExternalId',
		'destructive',
		'Publish plan version draft by external ID',
		args141,
		responsePublishPlanVersionDraftExternalIdResult979,
		{
			path: '/plans/external_plan_id/{external_plan_id}/draft/publish',
			method: 'POST',
			fields: {
				external_plan_id: ['path', 'external_plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'plan.setDefaultVersionExternalId': operation(
		'plan.setDefaultVersionExternalId',
		'destructive',
		'Set plan version as default by external ID',
		args142,
		responseCreatePlanResult909,
		{
			path: '/plans/external_plan_id/{external_plan_id}/set_default_version',
			method: 'POST',
			fields: {
				external_plan_id: ['path', 'external_plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'plan.createPlanVersionExternalId': operation(
		'plan.createPlanVersionExternalId',
		'destructive',
		'Create plan version by external ID',
		args143,
		responsePublishPlanVersionDraftExternalIdResult979,
		{
			path: '/plans/external_plan_id/{external_plan_id}/versions',
			method: 'POST',
			fields: {
				external_plan_id: ['path', 'external_plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'plan.fetchPlanVersionExternalId': operation(
		'plan.fetchPlanVersionExternalId',
		'read',
		'Fetch plan version by external ID',
		args144,
		responsePublishPlanVersionDraftExternalIdResult979,
		{
			path: '/plans/external_plan_id/{external_plan_id}/versions/{version}',
			method: 'GET',
			fields: {
				version: ['path', 'version'],
				external_plan_id: ['path', 'external_plan_id'],
			},
		},
	),
	'plan.fetchPlan': operation(
		'plan.fetchPlan',
		'read',
		'Fetch plan',
		args145,
		responseCreatePlanResult909,
		{
			path: '/plans/{plan_id}',
			method: 'GET',
			fields: { plan_id: ['path', 'plan_id'] },
		},
	),
	'plan.updatePlan': operation(
		'plan.updatePlan',
		'destructive',
		'Update plan by id',
		args146,
		responseCreatePlanResult909,
		{
			path: '/plans/{plan_id}',
			method: 'PUT',
			fields: { plan_id: ['path', 'plan_id'] },
		},
	),
	'plan.fetchPlanVersionDraft': operation(
		'plan.fetchPlanVersionDraft',
		'read',
		'Fetch plan version draft',
		args147,
		responseFetchPlanVersionDraftExternalIdResult912,
		{
			path: '/plans/{plan_id}/draft',
			method: 'GET',
			fields: { plan_id: ['path', 'plan_id'] },
		},
	),
	'plan.savePlanVersionDraft': operation(
		'plan.savePlanVersionDraft',
		'write',
		'Save plan version draft',
		args148,
		responseFetchPlanVersionDraftExternalIdResult912,
		{
			path: '/plans/{plan_id}/draft',
			method: 'PUT',
			fields: { plan_id: ['path', 'plan_id'] },
		},
	),
	'plan.discardPlanVersionDraft': operation(
		'plan.discardPlanVersionDraft',
		'destructive',
		'Discard plan version draft',
		args147,
		result18,
		{
			path: '/plans/{plan_id}/draft',
			method: 'DELETE',
			fields: { plan_id: ['path', 'plan_id'] },
			empty: 204,
		},
	),
	'plan.publishPlanVersionDraft': operation(
		'plan.publishPlanVersionDraft',
		'destructive',
		'Publish plan version draft',
		args150,
		responsePublishPlanVersionDraftExternalIdResult979,
		{
			path: '/plans/{plan_id}/draft/publish',
			method: 'POST',
			fields: {
				plan_id: ['path', 'plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'plan.listMigrations': operation(
		'plan.listMigrations',
		'read',
		'List migrations',
		args151,
		responseListAllMigrationsResult732,
		{
			path: '/plans/{plan_id}/migrations',
			method: 'GET',
			fields: {
				plan_id: ['path', 'plan_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
			},
		},
	),
	'plan.fetchMigration': operation(
		'plan.fetchMigration',
		'read',
		'Fetch migration',
		args152,
		responseDataItem731,
		{
			path: '/plans/{plan_id}/migrations/{migration_id}',
			method: 'GET',
			fields: {
				plan_id: ['path', 'plan_id'],
				migration_id: ['path', 'migration_id'],
			},
		},
	),
	'plan.cancelMigration': operation(
		'plan.cancelMigration',
		'destructive',
		'Cancel migration',
		args153,
		responseDataItem731,
		{
			path: '/plans/{plan_id}/migrations/{migration_id}/cancel',
			method: 'POST',
			fields: {
				plan_id: ['path', 'plan_id'],
				migration_id: ['path', 'migration_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'plan.setDefaultVersion': operation(
		'plan.setDefaultVersion',
		'destructive',
		'Set plan version as default',
		args154,
		responseCreatePlanResult909,
		{
			path: '/plans/{plan_id}/set_default_version',
			method: 'POST',
			fields: {
				plan_id: ['path', 'plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'plan.createPlanVersion': operation(
		'plan.createPlanVersion',
		'destructive',
		'Create plan version',
		args155,
		responsePublishPlanVersionDraftExternalIdResult979,
		{
			path: '/plans/{plan_id}/versions',
			method: 'POST',
			fields: {
				plan_id: ['path', 'plan_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'plan.fetchPlanVersion': operation(
		'plan.fetchPlanVersion',
		'read',
		'Fetch plan version',
		args156,
		responsePublishPlanVersionDraftExternalIdResult979,
		{
			path: '/plans/{plan_id}/versions/{version}',
			method: 'GET',
			fields: { version: ['path', 'version'], plan_id: ['path', 'plan_id'] },
		},
	),
	'price.listPrices': operation(
		'price.listPrices',
		'read',
		'List prices',
		args104,
		responseListDimensionalPriceGroupPricesResult558,
		{
			path: '/prices',
			method: 'GET',
			fields: { limit: ['query', 'limit'], cursor: ['query', 'cursor'] },
		},
	),
	'price.createPrice': operation(
		'price.createPrice',
		'write',
		'Create price',
		args158,
		responsePrice631,
		{
			path: '/prices',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'price.evaluateMultiplePrices': operation(
		'price.evaluateMultiplePrices',
		'destructive',
		'Evaluate multiple prices',
		args159,
		result159,
		{
			path: '/prices/evaluate',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'price.evaluatePreviewEvents': operation(
		'price.evaluatePreviewEvents',
		'destructive',
		'Evaluate preview events',
		args160,
		result159,
		{
			path: '/prices/evaluate_preview_events',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'price.fetchPriceExternalId': operation(
		'price.fetchPriceExternalId',
		'read',
		'Fetch price by external price id',
		args161,
		responsePrice631,
		{
			path: '/prices/external_price_id/{external_price_id}',
			method: 'GET',
			fields: { external_price_id: ['path', 'external_price_id'] },
		},
	),
	'price.updatePriceByExternalId': operation(
		'price.updatePriceByExternalId',
		'destructive',
		'Update price by external price id',
		args162,
		responsePrice631,
		{
			path: '/prices/external_price_id/{external_price_id}',
			method: 'PUT',
			fields: { external_price_id: ['path', 'external_price_id'] },
		},
	),
	'price.fetchPrice': operation(
		'price.fetchPrice',
		'read',
		'Fetch price',
		args163,
		responsePrice631,
		{
			path: '/prices/{price_id}',
			method: 'GET',
			fields: { price_id: ['path', 'price_id'] },
		},
	),
	'price.updatePrice': operation(
		'price.updatePrice',
		'destructive',
		'Update price',
		args164,
		responsePrice631,
		{
			path: '/prices/{price_id}',
			method: 'PUT',
			fields: { price_id: ['path', 'price_id'] },
		},
	),
	'price.evaluatePrice': operation(
		'price.evaluatePrice',
		'destructive',
		'Evaluate price',
		args165,
		result165,
		{
			path: '/prices/{price_id}/evaluate',
			method: 'POST',
			fields: {
				price_id: ['path', 'price_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscriptionChange.listSubscriptionChanges': operation(
		'subscriptionChange.listSubscriptionChanges',
		'read',
		'List subscription changes',
		args166,
		responseListSubscriptionChangesResult1072,
		{
			path: '/subscription_changes',
			method: 'GET',
			fields: {
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				customer_id: ['query', 'customer_id'],
				external_customer_id: ['query', 'external_customer_id'],
				status: ['query', 'status'],
			},
		},
	),
	'subscriptionChange.fetchSubscriptionChange': operation(
		'subscriptionChange.fetchSubscriptionChange',
		'read',
		'Fetch subscription change',
		args167,
		responseFetchSubscriptionChangeResult1080,
		{
			path: '/subscription_changes/{subscription_change_id}',
			method: 'GET',
			fields: { subscription_change_id: ['path', 'subscription_change_id'] },
		},
	),
	'subscriptionChange.applySubscriptionChange': operation(
		'subscriptionChange.applySubscriptionChange',
		'destructive',
		'Apply subscription change',
		args168,
		responseFetchSubscriptionChangeResult1080,
		{
			path: '/subscription_changes/{subscription_change_id}/apply',
			method: 'POST',
			fields: {
				subscription_change_id: ['path', 'subscription_change_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscriptionChange.cancelSubscriptionChange': operation(
		'subscriptionChange.cancelSubscriptionChange',
		'destructive',
		'Cancel subscription change',
		args169,
		responseFetchSubscriptionChangeResult1080,
		{
			path: '/subscription_changes/{subscription_change_id}/cancel',
			method: 'POST',
			fields: {
				subscription_change_id: ['path', 'subscription_change_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.listSubscriptions': operation(
		'subscription.listSubscriptions',
		'read',
		'List subscriptions',
		args170,
		responseListCouponSubscriptionsResult283,
		{
			path: '/subscriptions',
			method: 'GET',
			fields: {
				billing_entity_id: ['query', 'billing_entity_id'],
				'billing_entity_id[]': ['query', 'billing_entity_id[]'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				customer_id: ['query', 'customer_id'],
				'customer_id[]': ['query', 'customer_id[]'],
				external_customer_id: ['query', 'external_customer_id'],
				'external_customer_id[]': ['query', 'external_customer_id[]'],
				plan_id: ['query', 'plan_id'],
				external_plan_id: ['query', 'external_plan_id'],
				status: ['query', 'status'],
				'status[]': ['query', 'status[]'],
				'created_at[gte]': ['query', 'created_at[gte]'],
				'created_at[gt]': ['query', 'created_at[gt]'],
				'created_at[lt]': ['query', 'created_at[lt]'],
				'created_at[lte]': ['query', 'created_at[lte]'],
			},
		},
	),
	'subscription.createSubscription': operation(
		'subscription.createSubscription',
		'destructive',
		'Create subscription',
		args171,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'subscription.listSubscriptionsSummary': operation(
		'subscription.listSubscriptionsSummary',
		'read',
		'List subscription summaries',
		args170,
		responseListSubscriptionsSummaryResult1095,
		{
			path: '/subscriptions/summary',
			method: 'GET',
			fields: {
				billing_entity_id: ['query', 'billing_entity_id'],
				'billing_entity_id[]': ['query', 'billing_entity_id[]'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				customer_id: ['query', 'customer_id'],
				'customer_id[]': ['query', 'customer_id[]'],
				external_customer_id: ['query', 'external_customer_id'],
				'external_customer_id[]': ['query', 'external_customer_id[]'],
				plan_id: ['query', 'plan_id'],
				external_plan_id: ['query', 'external_plan_id'],
				status: ['query', 'status'],
				'status[]': ['query', 'status[]'],
				'created_at[gte]': ['query', 'created_at[gte]'],
				'created_at[gt]': ['query', 'created_at[gt]'],
				'created_at[lt]': ['query', 'created_at[lt]'],
				'created_at[lte]': ['query', 'created_at[lte]'],
			},
		},
	),
	'subscription.fetchSubscription': operation(
		'subscription.fetchSubscription',
		'read',
		'Fetch subscription',
		args173,
		responseFetchSubscriptionResult1096,
		{
			path: '/subscriptions/{subscription_id}',
			method: 'GET',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscription.updateSubscription': operation(
		'subscription.updateSubscription',
		'destructive',
		'Update subscription',
		args174,
		responseFetchSubscriptionResult1096,
		{
			path: '/subscriptions/{subscription_id}',
			method: 'PUT',
			fields: { subscription_id: ['path', 'subscription_id'] },
		},
	),
	'subscription.cancelSubscription': operation(
		'subscription.cancelSubscription',
		'destructive',
		'Cancel subscription',
		args175,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/cancel',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.fetchSubscriptionCosts': operation(
		'subscription.fetchSubscriptionCosts',
		'read',
		'Fetch subscription costs',
		args176,
		result38,
		{
			path: '/subscriptions/{subscription_id}/costs',
			method: 'GET',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				timeframe_start: ['query', 'timeframe_start'],
				timeframe_end: ['query', 'timeframe_end'],
				view_mode: ['query', 'view_mode'],
				currency: ['query', 'currency'],
			},
		},
	),
	'priceInterval.addEditPriceIntervals': operation(
		'priceInterval.addEditPriceIntervals',
		'destructive',
		'Add or edit price intervals',
		args177,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/price_intervals',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.redeemCoupon': operation(
		'subscription.redeemCoupon',
		'destructive',
		'Redeem Coupon',
		args178,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/redeem_coupon',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.fetchSubscriptionSchedule': operation(
		'subscription.fetchSubscriptionSchedule',
		'read',
		'Fetch subscription schedule',
		args179,
		responseFetchSubscriptionScheduleResult1114,
		{
			path: '/subscriptions/{subscription_id}/schedule',
			method: 'GET',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				limit: ['query', 'limit'],
				cursor: ['query', 'cursor'],
				'start_date[gte]': ['query', 'start_date[gte]'],
				'start_date[gt]': ['query', 'start_date[gt]'],
				'start_date[lt]': ['query', 'start_date[lt]'],
				'start_date[lte]': ['query', 'start_date[lte]'],
			},
		},
	),
	'subscription.schedulePlanChange': operation(
		'subscription.schedulePlanChange',
		'destructive',
		'Schedule plan change',
		args180,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/schedule_plan_change',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.triggerPhase': operation(
		'subscription.triggerPhase',
		'destructive',
		'Trigger phase',
		args181,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/trigger_phase',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.unscheduleCancellation': operation(
		'subscription.unscheduleCancellation',
		'destructive',
		'Unschedule subscription cancellation',
		args182,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/unschedule_cancellation',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.unscheduleFixedFeeQuantity': operation(
		'subscription.unscheduleFixedFeeQuantity',
		'destructive',
		'Unschedule fixed fee quantity updates',
		args183,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/unschedule_fixed_fee_quantity_updates',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.unschedulePlanChange': operation(
		'subscription.unschedulePlanChange',
		'destructive',
		'Unschedule plan change',
		args182,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/unschedule_pending_plan_changes',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.updateFixedFeeQuantity': operation(
		'subscription.updateFixedFeeQuantity',
		'destructive',
		'Update price quantity',
		args185,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/update_fixed_fee_quantity',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.updateTrial': operation(
		'subscription.updateTrial',
		'destructive',
		'Update trial for subscription',
		args186,
		responseCreateSubscriptionResult1093,
		{
			path: '/subscriptions/{subscription_id}/update_trial',
			method: 'POST',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'subscription.fetchSubscriptionUsage': operation(
		'subscription.fetchSubscriptionUsage',
		'read',
		'Fetch subscription usage',
		args187,
		responseFetchSubscriptionUsageResult1125,
		{
			path: '/subscriptions/{subscription_id}/usage',
			method: 'GET',
			fields: {
				subscription_id: ['path', 'subscription_id'],
				granularity: ['query', 'granularity'],
				timeframe_start: ['query', 'timeframe_start'],
				timeframe_end: ['query', 'timeframe_end'],
				billable_metric_id: ['query', 'billable_metric_id'],
				group_by: ['query', 'group_by'],
				view_mode: ['query', 'view_mode'],
				first_dimension_key: ['query', 'first_dimension_key'],
				first_dimension_value: ['query', 'first_dimension_value'],
				second_dimension_key: ['query', 'second_dimension_key'],
				second_dimension_value: ['query', 'second_dimension_value'],
			},
		},
	),
	'webhookEndpoint.createWebhookEndpoint': operation(
		'webhookEndpoint.createWebhookEndpoint',
		'destructive',
		'Create a webhook endpoint and return its signing secret once',
		createWebhookArgs,
		createdWebhook,
		{
			path: '/webhook_endpoints',
			method: 'POST',
			fields: { 'Idempotency-Key': ['header', 'Idempotency-Key'] },
		},
	),
	'webhookEndpoint.listWebhookEndpoints': operation(
		'webhookEndpoint.listWebhookEndpoints',
		'read',
		'List webhook endpoints',
		args104,
		responseListWebhookEndpointsResult1127,
		{
			path: '/webhook_endpoints',
			method: 'GET',
			fields: { limit: ['query', 'limit'], cursor: ['query', 'cursor'] },
		},
	),
	'webhookEndpoint.fetchWebhookEndpoint': operation(
		'webhookEndpoint.fetchWebhookEndpoint',
		'read',
		'Fetch webhook endpoint',
		args189,
		responseDataItem1126,
		{
			path: '/webhook_endpoints/{webhook_endpoint_id}',
			method: 'GET',
			fields: { webhook_endpoint_id: ['path', 'webhook_endpoint_id'] },
		},
	),
	'webhookEndpoint.updateWebhookEndpoint': operation(
		'webhookEndpoint.updateWebhookEndpoint',
		'destructive',
		'Update webhook endpoint',
		args190,
		responseDataItem1126,
		{
			path: '/webhook_endpoints/{webhook_endpoint_id}',
			method: 'PUT',
			fields: { webhook_endpoint_id: ['path', 'webhook_endpoint_id'] },
		},
	),
	'webhookEndpoint.deleteWebhookEndpoint': operation(
		'webhookEndpoint.deleteWebhookEndpoint',
		'destructive',
		'Delete webhook endpoint',
		args189,
		result18,
		{
			path: '/webhook_endpoints/{webhook_endpoint_id}',
			method: 'DELETE',
			fields: { webhook_endpoint_id: ['path', 'webhook_endpoint_id'] },
			empty: 204,
		},
	),
	'webhookEndpoint.disableWebhookEndpoint': operation(
		'webhookEndpoint.disableWebhookEndpoint',
		'destructive',
		'Disable webhook endpoint',
		args192,
		responseDataItem1126,
		{
			path: '/webhook_endpoints/{webhook_endpoint_id}/disable',
			method: 'POST',
			fields: {
				webhook_endpoint_id: ['path', 'webhook_endpoint_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
	'webhookEndpoint.enableWebhookEndpoint': operation(
		'webhookEndpoint.enableWebhookEndpoint',
		'destructive',
		'Enable webhook endpoint',
		args192,
		responseDataItem1126,
		{
			path: '/webhook_endpoints/{webhook_endpoint_id}/enable',
			method: 'POST',
			fields: {
				webhook_endpoint_id: ['path', 'webhook_endpoint_id'],
				'Idempotency-Key': ['header', 'Idempotency-Key'],
			},
		},
	),
} as const;
export const orbEndpoints: {
	billingEntity: {
		listBillingEntities: Operations['billingEntity.listBillingEntities']['endpoint'];
		createBillingEntity: Operations['billingEntity.createBillingEntity']['endpoint'];
		fetchBillingEntityExternalId: Operations['billingEntity.fetchBillingEntityExternalId']['endpoint'];
		updateBillingEntityExternalId: Operations['billingEntity.updateBillingEntityExternalId']['endpoint'];
		archiveBillingEntityExternalId: Operations['billingEntity.archiveBillingEntityExternalId']['endpoint'];
		unarchiveBillingEntityExternalId: Operations['billingEntity.unarchiveBillingEntityExternalId']['endpoint'];
		fetchBillingEntity: Operations['billingEntity.fetchBillingEntity']['endpoint'];
		updateBillingEntity: Operations['billingEntity.updateBillingEntity']['endpoint'];
		archiveBillingEntity: Operations['billingEntity.archiveBillingEntity']['endpoint'];
		unarchiveBillingEntity: Operations['billingEntity.unarchiveBillingEntity']['endpoint'];
	};
	paymentGatewayConnection: {
		listPaymentGatewayConnections: Operations['paymentGatewayConnection.listPaymentGatewayConnections']['endpoint'];
		fetchPaymentGatewayConnection: Operations['paymentGatewayConnection.fetchPaymentGatewayConnection']['endpoint'];
	};
	alert: {
		listAlerts: Operations['alert.listAlerts']['endpoint'];
		createCustomerAlert: Operations['alert.createCustomerAlert']['endpoint'];
		createCustomerAlertExternalCustomerId: Operations['alert.createCustomerAlertExternalCustomerId']['endpoint'];
		createPlanAlert: Operations['alert.createPlanAlert']['endpoint'];
		createSubscriptionAlert: Operations['alert.createSubscriptionAlert']['endpoint'];
		updateAlert: Operations['alert.updateAlert']['endpoint'];
		deleteAlert: Operations['alert.deleteAlert']['endpoint'];
		disableAlert: Operations['alert.disableAlert']['endpoint'];
		enableAlert: Operations['alert.enableAlert']['endpoint'];
		fetchAlert: Operations['alert.fetchAlert']['endpoint'];
	};
	coupon: {
		listCoupons: Operations['coupon.listCoupons']['endpoint'];
		createCoupon: Operations['coupon.createCoupon']['endpoint'];
		fetchCoupon: Operations['coupon.fetchCoupon']['endpoint'];
		archiveCoupon: Operations['coupon.archiveCoupon']['endpoint'];
		listCouponSubscriptions: Operations['coupon.listCouponSubscriptions']['endpoint'];
	};
	credit: {
		fetchCreditBlock: Operations['credit.fetchCreditBlock']['endpoint'];
		updateCreditBlock: Operations['credit.updateCreditBlock']['endpoint'];
		deleteCreditBlock: Operations['credit.deleteCreditBlock']['endpoint'];
		listCreditBlockInvoices: Operations['credit.listCreditBlockInvoices']['endpoint'];
		fetchCustomerCreditsExternalId: Operations['credit.fetchCustomerCreditsExternalId']['endpoint'];
		fetchCustomerCreditBalanceSummaryExternalId: Operations['credit.fetchCustomerCreditBalanceSummaryExternalId']['endpoint'];
		fetchCustomerCreditsLedgerExternalId: Operations['credit.fetchCustomerCreditsLedgerExternalId']['endpoint'];
		createLedgerEntryExternalId: Operations['credit.createLedgerEntryExternalId']['endpoint'];
		listTopUpsExternalId: Operations['credit.listTopUpsExternalId']['endpoint'];
		createTopUpExternalId: Operations['credit.createTopUpExternalId']['endpoint'];
		deleteTopUpExternalId: Operations['credit.deleteTopUpExternalId']['endpoint'];
		fetchCustomerCredits: Operations['credit.fetchCustomerCredits']['endpoint'];
		fetchCustomerCreditBalanceSummary: Operations['credit.fetchCustomerCreditBalanceSummary']['endpoint'];
		fetchCustomerCreditsLedger: Operations['credit.fetchCustomerCreditsLedger']['endpoint'];
		createLedgerEntry: Operations['credit.createLedgerEntry']['endpoint'];
		listTopUps: Operations['credit.listTopUps']['endpoint'];
		createTopUp: Operations['credit.createTopUp']['endpoint'];
		deleteTopUp: Operations['credit.deleteTopUp']['endpoint'];
	};
	creditNote: {
		listCreditNotes: Operations['creditNote.listCreditNotes']['endpoint'];
		createCreditNote: Operations['creditNote.createCreditNote']['endpoint'];
		fetchCreditNote: Operations['creditNote.fetchCreditNote']['endpoint'];
	};
	customer: {
		listCustomers: Operations['customer.listCustomers']['endpoint'];
		createCustomer: Operations['customer.createCustomer']['endpoint'];
		fetchCustomerExternalId: Operations['customer.fetchCustomerExternalId']['endpoint'];
		updateCustomerExternalId: Operations['customer.updateCustomerExternalId']['endpoint'];
		fetchCustomerCostsExternalId: Operations['customer.fetchCustomerCostsExternalId']['endpoint'];
		listCustomerPaymentGatewayConnectionsExternalId: Operations['customer.listCustomerPaymentGatewayConnectionsExternalId']['endpoint'];
		createCustomerPaymentGatewayConnectionExternalId: Operations['customer.createCustomerPaymentGatewayConnectionExternalId']['endpoint'];
		updateCustomerPaymentGatewayConnectionExternalId: Operations['customer.updateCustomerPaymentGatewayConnectionExternalId']['endpoint'];
		deleteCustomerPaymentGatewayConnectionExternalId: Operations['customer.deleteCustomerPaymentGatewayConnectionExternalId']['endpoint'];
		createCustomerPortalSessionByExternalId: Operations['customer.createCustomerPortalSessionByExternalId']['endpoint'];
		syncCustomerPaymentMethodsFromGatewayByExternalId: Operations['customer.syncCustomerPaymentMethodsFromGatewayByExternalId']['endpoint'];
		fetchCustomer: Operations['customer.fetchCustomer']['endpoint'];
		updateCustomer: Operations['customer.updateCustomer']['endpoint'];
		deleteCustomer: Operations['customer.deleteCustomer']['endpoint'];
		listBalanceTransactions: Operations['customer.listBalanceTransactions']['endpoint'];
		createCustomerBalanceTransaction: Operations['customer.createCustomerBalanceTransaction']['endpoint'];
		fetchCustomerCosts: Operations['customer.fetchCustomerCosts']['endpoint'];
		listCustomerPaymentGatewayConnections: Operations['customer.listCustomerPaymentGatewayConnections']['endpoint'];
		createCustomerPaymentGatewayConnection: Operations['customer.createCustomerPaymentGatewayConnection']['endpoint'];
		updateCustomerPaymentGatewayConnection: Operations['customer.updateCustomerPaymentGatewayConnection']['endpoint'];
		deleteCustomerPaymentGatewayConnection: Operations['customer.deleteCustomerPaymentGatewayConnection']['endpoint'];
		createCustomerPortalSession: Operations['customer.createCustomerPortalSession']['endpoint'];
		syncCustomerPaymentMethodsFromGateway: Operations['customer.syncCustomerPaymentMethodsFromGateway']['endpoint'];
	};
	dimensionalPriceGroup: {
		listDimensionalPriceGroups: Operations['dimensionalPriceGroup.listDimensionalPriceGroups']['endpoint'];
		createDimensionalPriceGroup: Operations['dimensionalPriceGroup.createDimensionalPriceGroup']['endpoint'];
		fetchDimensionalPriceGroupExternalId: Operations['dimensionalPriceGroup.fetchDimensionalPriceGroupExternalId']['endpoint'];
		updateDimensionalPriceGroupExternal: Operations['dimensionalPriceGroup.updateDimensionalPriceGroupExternal']['endpoint'];
		fetchDimensionalPriceGroup: Operations['dimensionalPriceGroup.fetchDimensionalPriceGroup']['endpoint'];
		updateDimensionalPriceGroup: Operations['dimensionalPriceGroup.updateDimensionalPriceGroup']['endpoint'];
		listDimensionalPriceGroupPrices: Operations['dimensionalPriceGroup.listDimensionalPriceGroupPrices']['endpoint'];
		createDimensionalPriceGroupPrices: Operations['dimensionalPriceGroup.createDimensionalPriceGroupPrices']['endpoint'];
	};
	event: {
		listBackfills: Operations['event.listBackfills']['endpoint'];
		createBackfill: Operations['event.createBackfill']['endpoint'];
		fetchBackfill: Operations['event.fetchBackfill']['endpoint'];
		closeBackfill: Operations['event.closeBackfill']['endpoint'];
		revertBackfill: Operations['event.revertBackfill']['endpoint'];
		searchEvents: Operations['event.searchEvents']['endpoint'];
		getEventVolume: Operations['event.getEventVolume']['endpoint'];
		amendEvent: Operations['event.amendEvent']['endpoint'];
		deprecateEvent: Operations['event.deprecateEvent']['endpoint'];
		ingest: Operations['event.ingest']['endpoint'];
	};
	invoice: {
		createInvoiceLineItem: Operations['invoice.createInvoiceLineItem']['endpoint'];
		listInvoices: Operations['invoice.listInvoices']['endpoint'];
		createInvoice: Operations['invoice.createInvoice']['endpoint'];
		listInvoicesSummary: Operations['invoice.listInvoicesSummary']['endpoint'];
		issueInvoiceSummary: Operations['invoice.issueInvoiceSummary']['endpoint'];
		fetchUpcomingInvoice: Operations['invoice.fetchUpcomingInvoice']['endpoint'];
		fetchInvoice: Operations['invoice.fetchInvoice']['endpoint'];
		updateInvoice: Operations['invoice.updateInvoice']['endpoint'];
		deleteInvoiceLineItem: Operations['invoice.deleteInvoiceLineItem']['endpoint'];
		issueInvoice: Operations['invoice.issueInvoice']['endpoint'];
		markInvoiceAsPaid: Operations['invoice.markInvoiceAsPaid']['endpoint'];
		payInvoice: Operations['invoice.payInvoice']['endpoint'];
		regenerateInvoicePdf: Operations['invoice.regenerateInvoicePdf']['endpoint'];
		regenerateReceiptPdf: Operations['invoice.regenerateReceiptPdf']['endpoint'];
		voidInvoice: Operations['invoice.voidInvoice']['endpoint'];
	};
	item: {
		listItems: Operations['item.listItems']['endpoint'];
		createItem: Operations['item.createItem']['endpoint'];
		fetchItem: Operations['item.fetchItem']['endpoint'];
		updateItem: Operations['item.updateItem']['endpoint'];
		archiveItem: Operations['item.archiveItem']['endpoint'];
	};
	licenseType: {
		listLicenseTypes: Operations['licenseType.listLicenseTypes']['endpoint'];
		createLicenseType: Operations['licenseType.createLicenseType']['endpoint'];
		fetchLicenseType: Operations['licenseType.fetchLicenseType']['endpoint'];
	};
	license: {
		listLicenses: Operations['license.listLicenses']['endpoint'];
		createLicense: Operations['license.createLicense']['endpoint'];
		bulkSetLicenseState: Operations['license.bulkSetLicenseState']['endpoint'];
		fetchLicenseExternalId: Operations['license.fetchLicenseExternalId']['endpoint'];
		getLicenseUsageByExternalId: Operations['license.getLicenseUsageByExternalId']['endpoint'];
		getLicenseUsageByType: Operations['license.getLicenseUsageByType']['endpoint'];
		fetchLicense: Operations['license.fetchLicense']['endpoint'];
		deactivateLicense: Operations['license.deactivateLicense']['endpoint'];
		getLicenseUsageById: Operations['license.getLicenseUsageById']['endpoint'];
	};
	metric: {
		listMetrics: Operations['metric.listMetrics']['endpoint'];
		createMetric: Operations['metric.createMetric']['endpoint'];
		fetchMetric: Operations['metric.fetchMetric']['endpoint'];
		updateMetric: Operations['metric.updateMetric']['endpoint'];
		archiveMetric: Operations['metric.archiveMetric']['endpoint'];
		publishMetric: Operations['metric.publishMetric']['endpoint'];
		unarchiveMetric: Operations['metric.unarchiveMetric']['endpoint'];
	};
	migration: {
		listAllMigrations: Operations['migration.listAllMigrations']['endpoint'];
		createMigration: Operations['migration.createMigration']['endpoint'];
		fetchMigrationById: Operations['migration.fetchMigrationById']['endpoint'];
		cancelMigrationById: Operations['migration.cancelMigrationById']['endpoint'];
		listMigrationSubscriptions: Operations['migration.listMigrationSubscriptions']['endpoint'];
	};
	availability: { ping: Operations['availability.ping']['endpoint'] };
	plan: {
		listPlans: Operations['plan.listPlans']['endpoint'];
		createPlan: Operations['plan.createPlan']['endpoint'];
		fetchPlanExternalId: Operations['plan.fetchPlanExternalId']['endpoint'];
		updatePlanExternal: Operations['plan.updatePlanExternal']['endpoint'];
		fetchPlanVersionDraftExternalId: Operations['plan.fetchPlanVersionDraftExternalId']['endpoint'];
		savePlanVersionDraftExternalId: Operations['plan.savePlanVersionDraftExternalId']['endpoint'];
		discardPlanVersionDraftExternalId: Operations['plan.discardPlanVersionDraftExternalId']['endpoint'];
		publishPlanVersionDraftExternalId: Operations['plan.publishPlanVersionDraftExternalId']['endpoint'];
		setDefaultVersionExternalId: Operations['plan.setDefaultVersionExternalId']['endpoint'];
		createPlanVersionExternalId: Operations['plan.createPlanVersionExternalId']['endpoint'];
		fetchPlanVersionExternalId: Operations['plan.fetchPlanVersionExternalId']['endpoint'];
		fetchPlan: Operations['plan.fetchPlan']['endpoint'];
		updatePlan: Operations['plan.updatePlan']['endpoint'];
		fetchPlanVersionDraft: Operations['plan.fetchPlanVersionDraft']['endpoint'];
		savePlanVersionDraft: Operations['plan.savePlanVersionDraft']['endpoint'];
		discardPlanVersionDraft: Operations['plan.discardPlanVersionDraft']['endpoint'];
		publishPlanVersionDraft: Operations['plan.publishPlanVersionDraft']['endpoint'];
		listMigrations: Operations['plan.listMigrations']['endpoint'];
		fetchMigration: Operations['plan.fetchMigration']['endpoint'];
		cancelMigration: Operations['plan.cancelMigration']['endpoint'];
		setDefaultVersion: Operations['plan.setDefaultVersion']['endpoint'];
		createPlanVersion: Operations['plan.createPlanVersion']['endpoint'];
		fetchPlanVersion: Operations['plan.fetchPlanVersion']['endpoint'];
	};
	price: {
		listPrices: Operations['price.listPrices']['endpoint'];
		createPrice: Operations['price.createPrice']['endpoint'];
		evaluateMultiplePrices: Operations['price.evaluateMultiplePrices']['endpoint'];
		evaluatePreviewEvents: Operations['price.evaluatePreviewEvents']['endpoint'];
		fetchPriceExternalId: Operations['price.fetchPriceExternalId']['endpoint'];
		updatePriceByExternalId: Operations['price.updatePriceByExternalId']['endpoint'];
		fetchPrice: Operations['price.fetchPrice']['endpoint'];
		updatePrice: Operations['price.updatePrice']['endpoint'];
		evaluatePrice: Operations['price.evaluatePrice']['endpoint'];
	};
	subscriptionChange: {
		listSubscriptionChanges: Operations['subscriptionChange.listSubscriptionChanges']['endpoint'];
		fetchSubscriptionChange: Operations['subscriptionChange.fetchSubscriptionChange']['endpoint'];
		applySubscriptionChange: Operations['subscriptionChange.applySubscriptionChange']['endpoint'];
		cancelSubscriptionChange: Operations['subscriptionChange.cancelSubscriptionChange']['endpoint'];
	};
	subscription: {
		listSubscriptions: Operations['subscription.listSubscriptions']['endpoint'];
		createSubscription: Operations['subscription.createSubscription']['endpoint'];
		listSubscriptionsSummary: Operations['subscription.listSubscriptionsSummary']['endpoint'];
		fetchSubscription: Operations['subscription.fetchSubscription']['endpoint'];
		updateSubscription: Operations['subscription.updateSubscription']['endpoint'];
		cancelSubscription: Operations['subscription.cancelSubscription']['endpoint'];
		fetchSubscriptionCosts: Operations['subscription.fetchSubscriptionCosts']['endpoint'];
		redeemCoupon: Operations['subscription.redeemCoupon']['endpoint'];
		fetchSubscriptionSchedule: Operations['subscription.fetchSubscriptionSchedule']['endpoint'];
		schedulePlanChange: Operations['subscription.schedulePlanChange']['endpoint'];
		triggerPhase: Operations['subscription.triggerPhase']['endpoint'];
		unscheduleCancellation: Operations['subscription.unscheduleCancellation']['endpoint'];
		unscheduleFixedFeeQuantity: Operations['subscription.unscheduleFixedFeeQuantity']['endpoint'];
		unschedulePlanChange: Operations['subscription.unschedulePlanChange']['endpoint'];
		updateFixedFeeQuantity: Operations['subscription.updateFixedFeeQuantity']['endpoint'];
		updateTrial: Operations['subscription.updateTrial']['endpoint'];
		fetchSubscriptionUsage: Operations['subscription.fetchSubscriptionUsage']['endpoint'];
	};
	priceInterval: {
		addEditPriceIntervals: Operations['priceInterval.addEditPriceIntervals']['endpoint'];
	};
	webhookEndpoint: {
		createWebhookEndpoint: Operations['webhookEndpoint.createWebhookEndpoint']['endpoint'];
		listWebhookEndpoints: Operations['webhookEndpoint.listWebhookEndpoints']['endpoint'];
		fetchWebhookEndpoint: Operations['webhookEndpoint.fetchWebhookEndpoint']['endpoint'];
		updateWebhookEndpoint: Operations['webhookEndpoint.updateWebhookEndpoint']['endpoint'];
		deleteWebhookEndpoint: Operations['webhookEndpoint.deleteWebhookEndpoint']['endpoint'];
		disableWebhookEndpoint: Operations['webhookEndpoint.disableWebhookEndpoint']['endpoint'];
		enableWebhookEndpoint: Operations['webhookEndpoint.enableWebhookEndpoint']['endpoint'];
	};
} = {
	billingEntity: {
		listBillingEntities:
			operations['billingEntity.listBillingEntities'].endpoint,
		createBillingEntity:
			operations['billingEntity.createBillingEntity'].endpoint,
		fetchBillingEntityExternalId:
			operations['billingEntity.fetchBillingEntityExternalId'].endpoint,
		updateBillingEntityExternalId:
			operations['billingEntity.updateBillingEntityExternalId'].endpoint,
		archiveBillingEntityExternalId:
			operations['billingEntity.archiveBillingEntityExternalId'].endpoint,
		unarchiveBillingEntityExternalId:
			operations['billingEntity.unarchiveBillingEntityExternalId'].endpoint,
		fetchBillingEntity: operations['billingEntity.fetchBillingEntity'].endpoint,
		updateBillingEntity:
			operations['billingEntity.updateBillingEntity'].endpoint,
		archiveBillingEntity:
			operations['billingEntity.archiveBillingEntity'].endpoint,
		unarchiveBillingEntity:
			operations['billingEntity.unarchiveBillingEntity'].endpoint,
	},
	paymentGatewayConnection: {
		listPaymentGatewayConnections:
			operations['paymentGatewayConnection.listPaymentGatewayConnections']
				.endpoint,
		fetchPaymentGatewayConnection:
			operations['paymentGatewayConnection.fetchPaymentGatewayConnection']
				.endpoint,
	},
	alert: {
		listAlerts: operations['alert.listAlerts'].endpoint,
		createCustomerAlert: operations['alert.createCustomerAlert'].endpoint,
		createCustomerAlertExternalCustomerId:
			operations['alert.createCustomerAlertExternalCustomerId'].endpoint,
		createPlanAlert: operations['alert.createPlanAlert'].endpoint,
		createSubscriptionAlert:
			operations['alert.createSubscriptionAlert'].endpoint,
		updateAlert: operations['alert.updateAlert'].endpoint,
		deleteAlert: operations['alert.deleteAlert'].endpoint,
		disableAlert: operations['alert.disableAlert'].endpoint,
		enableAlert: operations['alert.enableAlert'].endpoint,
		fetchAlert: operations['alert.fetchAlert'].endpoint,
	},
	coupon: {
		listCoupons: operations['coupon.listCoupons'].endpoint,
		createCoupon: operations['coupon.createCoupon'].endpoint,
		fetchCoupon: operations['coupon.fetchCoupon'].endpoint,
		archiveCoupon: operations['coupon.archiveCoupon'].endpoint,
		listCouponSubscriptions:
			operations['coupon.listCouponSubscriptions'].endpoint,
	},
	credit: {
		fetchCreditBlock: operations['credit.fetchCreditBlock'].endpoint,
		updateCreditBlock: operations['credit.updateCreditBlock'].endpoint,
		deleteCreditBlock: operations['credit.deleteCreditBlock'].endpoint,
		listCreditBlockInvoices:
			operations['credit.listCreditBlockInvoices'].endpoint,
		fetchCustomerCreditsExternalId:
			operations['credit.fetchCustomerCreditsExternalId'].endpoint,
		fetchCustomerCreditBalanceSummaryExternalId:
			operations['credit.fetchCustomerCreditBalanceSummaryExternalId'].endpoint,
		fetchCustomerCreditsLedgerExternalId:
			operations['credit.fetchCustomerCreditsLedgerExternalId'].endpoint,
		createLedgerEntryExternalId:
			operations['credit.createLedgerEntryExternalId'].endpoint,
		listTopUpsExternalId: operations['credit.listTopUpsExternalId'].endpoint,
		createTopUpExternalId: operations['credit.createTopUpExternalId'].endpoint,
		deleteTopUpExternalId: operations['credit.deleteTopUpExternalId'].endpoint,
		fetchCustomerCredits: operations['credit.fetchCustomerCredits'].endpoint,
		fetchCustomerCreditBalanceSummary:
			operations['credit.fetchCustomerCreditBalanceSummary'].endpoint,
		fetchCustomerCreditsLedger:
			operations['credit.fetchCustomerCreditsLedger'].endpoint,
		createLedgerEntry: operations['credit.createLedgerEntry'].endpoint,
		listTopUps: operations['credit.listTopUps'].endpoint,
		createTopUp: operations['credit.createTopUp'].endpoint,
		deleteTopUp: operations['credit.deleteTopUp'].endpoint,
	},
	creditNote: {
		listCreditNotes: operations['creditNote.listCreditNotes'].endpoint,
		createCreditNote: operations['creditNote.createCreditNote'].endpoint,
		fetchCreditNote: operations['creditNote.fetchCreditNote'].endpoint,
	},
	customer: {
		listCustomers: operations['customer.listCustomers'].endpoint,
		createCustomer: operations['customer.createCustomer'].endpoint,
		fetchCustomerExternalId:
			operations['customer.fetchCustomerExternalId'].endpoint,
		updateCustomerExternalId:
			operations['customer.updateCustomerExternalId'].endpoint,
		fetchCustomerCostsExternalId:
			operations['customer.fetchCustomerCostsExternalId'].endpoint,
		listCustomerPaymentGatewayConnectionsExternalId:
			operations['customer.listCustomerPaymentGatewayConnectionsExternalId']
				.endpoint,
		createCustomerPaymentGatewayConnectionExternalId:
			operations['customer.createCustomerPaymentGatewayConnectionExternalId']
				.endpoint,
		updateCustomerPaymentGatewayConnectionExternalId:
			operations['customer.updateCustomerPaymentGatewayConnectionExternalId']
				.endpoint,
		deleteCustomerPaymentGatewayConnectionExternalId:
			operations['customer.deleteCustomerPaymentGatewayConnectionExternalId']
				.endpoint,
		createCustomerPortalSessionByExternalId:
			operations['customer.createCustomerPortalSessionByExternalId'].endpoint,
		syncCustomerPaymentMethodsFromGatewayByExternalId:
			operations['customer.syncCustomerPaymentMethodsFromGatewayByExternalId']
				.endpoint,
		fetchCustomer: operations['customer.fetchCustomer'].endpoint,
		updateCustomer: operations['customer.updateCustomer'].endpoint,
		deleteCustomer: operations['customer.deleteCustomer'].endpoint,
		listBalanceTransactions:
			operations['customer.listBalanceTransactions'].endpoint,
		createCustomerBalanceTransaction:
			operations['customer.createCustomerBalanceTransaction'].endpoint,
		fetchCustomerCosts: operations['customer.fetchCustomerCosts'].endpoint,
		listCustomerPaymentGatewayConnections:
			operations['customer.listCustomerPaymentGatewayConnections'].endpoint,
		createCustomerPaymentGatewayConnection:
			operations['customer.createCustomerPaymentGatewayConnection'].endpoint,
		updateCustomerPaymentGatewayConnection:
			operations['customer.updateCustomerPaymentGatewayConnection'].endpoint,
		deleteCustomerPaymentGatewayConnection:
			operations['customer.deleteCustomerPaymentGatewayConnection'].endpoint,
		createCustomerPortalSession:
			operations['customer.createCustomerPortalSession'].endpoint,
		syncCustomerPaymentMethodsFromGateway:
			operations['customer.syncCustomerPaymentMethodsFromGateway'].endpoint,
	},
	dimensionalPriceGroup: {
		listDimensionalPriceGroups:
			operations['dimensionalPriceGroup.listDimensionalPriceGroups'].endpoint,
		createDimensionalPriceGroup:
			operations['dimensionalPriceGroup.createDimensionalPriceGroup'].endpoint,
		fetchDimensionalPriceGroupExternalId:
			operations['dimensionalPriceGroup.fetchDimensionalPriceGroupExternalId']
				.endpoint,
		updateDimensionalPriceGroupExternal:
			operations['dimensionalPriceGroup.updateDimensionalPriceGroupExternal']
				.endpoint,
		fetchDimensionalPriceGroup:
			operations['dimensionalPriceGroup.fetchDimensionalPriceGroup'].endpoint,
		updateDimensionalPriceGroup:
			operations['dimensionalPriceGroup.updateDimensionalPriceGroup'].endpoint,
		listDimensionalPriceGroupPrices:
			operations['dimensionalPriceGroup.listDimensionalPriceGroupPrices']
				.endpoint,
		createDimensionalPriceGroupPrices:
			operations['dimensionalPriceGroup.createDimensionalPriceGroupPrices']
				.endpoint,
	},
	event: {
		listBackfills: operations['event.listBackfills'].endpoint,
		createBackfill: operations['event.createBackfill'].endpoint,
		fetchBackfill: operations['event.fetchBackfill'].endpoint,
		closeBackfill: operations['event.closeBackfill'].endpoint,
		revertBackfill: operations['event.revertBackfill'].endpoint,
		searchEvents: operations['event.searchEvents'].endpoint,
		getEventVolume: operations['event.getEventVolume'].endpoint,
		amendEvent: operations['event.amendEvent'].endpoint,
		deprecateEvent: operations['event.deprecateEvent'].endpoint,
		ingest: operations['event.ingest'].endpoint,
	},
	invoice: {
		createInvoiceLineItem: operations['invoice.createInvoiceLineItem'].endpoint,
		listInvoices: operations['invoice.listInvoices'].endpoint,
		createInvoice: operations['invoice.createInvoice'].endpoint,
		listInvoicesSummary: operations['invoice.listInvoicesSummary'].endpoint,
		issueInvoiceSummary: operations['invoice.issueInvoiceSummary'].endpoint,
		fetchUpcomingInvoice: operations['invoice.fetchUpcomingInvoice'].endpoint,
		fetchInvoice: operations['invoice.fetchInvoice'].endpoint,
		updateInvoice: operations['invoice.updateInvoice'].endpoint,
		deleteInvoiceLineItem: operations['invoice.deleteInvoiceLineItem'].endpoint,
		issueInvoice: operations['invoice.issueInvoice'].endpoint,
		markInvoiceAsPaid: operations['invoice.markInvoiceAsPaid'].endpoint,
		payInvoice: operations['invoice.payInvoice'].endpoint,
		regenerateInvoicePdf: operations['invoice.regenerateInvoicePdf'].endpoint,
		regenerateReceiptPdf: operations['invoice.regenerateReceiptPdf'].endpoint,
		voidInvoice: operations['invoice.voidInvoice'].endpoint,
	},
	item: {
		listItems: operations['item.listItems'].endpoint,
		createItem: operations['item.createItem'].endpoint,
		fetchItem: operations['item.fetchItem'].endpoint,
		updateItem: operations['item.updateItem'].endpoint,
		archiveItem: operations['item.archiveItem'].endpoint,
	},
	licenseType: {
		listLicenseTypes: operations['licenseType.listLicenseTypes'].endpoint,
		createLicenseType: operations['licenseType.createLicenseType'].endpoint,
		fetchLicenseType: operations['licenseType.fetchLicenseType'].endpoint,
	},
	license: {
		listLicenses: operations['license.listLicenses'].endpoint,
		createLicense: operations['license.createLicense'].endpoint,
		bulkSetLicenseState: operations['license.bulkSetLicenseState'].endpoint,
		fetchLicenseExternalId:
			operations['license.fetchLicenseExternalId'].endpoint,
		getLicenseUsageByExternalId:
			operations['license.getLicenseUsageByExternalId'].endpoint,
		getLicenseUsageByType: operations['license.getLicenseUsageByType'].endpoint,
		fetchLicense: operations['license.fetchLicense'].endpoint,
		deactivateLicense: operations['license.deactivateLicense'].endpoint,
		getLicenseUsageById: operations['license.getLicenseUsageById'].endpoint,
	},
	metric: {
		listMetrics: operations['metric.listMetrics'].endpoint,
		createMetric: operations['metric.createMetric'].endpoint,
		fetchMetric: operations['metric.fetchMetric'].endpoint,
		updateMetric: operations['metric.updateMetric'].endpoint,
		archiveMetric: operations['metric.archiveMetric'].endpoint,
		publishMetric: operations['metric.publishMetric'].endpoint,
		unarchiveMetric: operations['metric.unarchiveMetric'].endpoint,
	},
	migration: {
		listAllMigrations: operations['migration.listAllMigrations'].endpoint,
		createMigration: operations['migration.createMigration'].endpoint,
		fetchMigrationById: operations['migration.fetchMigrationById'].endpoint,
		cancelMigrationById: operations['migration.cancelMigrationById'].endpoint,
		listMigrationSubscriptions:
			operations['migration.listMigrationSubscriptions'].endpoint,
	},
	availability: { ping: operations['availability.ping'].endpoint },
	plan: {
		listPlans: operations['plan.listPlans'].endpoint,
		createPlan: operations['plan.createPlan'].endpoint,
		fetchPlanExternalId: operations['plan.fetchPlanExternalId'].endpoint,
		updatePlanExternal: operations['plan.updatePlanExternal'].endpoint,
		fetchPlanVersionDraftExternalId:
			operations['plan.fetchPlanVersionDraftExternalId'].endpoint,
		savePlanVersionDraftExternalId:
			operations['plan.savePlanVersionDraftExternalId'].endpoint,
		discardPlanVersionDraftExternalId:
			operations['plan.discardPlanVersionDraftExternalId'].endpoint,
		publishPlanVersionDraftExternalId:
			operations['plan.publishPlanVersionDraftExternalId'].endpoint,
		setDefaultVersionExternalId:
			operations['plan.setDefaultVersionExternalId'].endpoint,
		createPlanVersionExternalId:
			operations['plan.createPlanVersionExternalId'].endpoint,
		fetchPlanVersionExternalId:
			operations['plan.fetchPlanVersionExternalId'].endpoint,
		fetchPlan: operations['plan.fetchPlan'].endpoint,
		updatePlan: operations['plan.updatePlan'].endpoint,
		fetchPlanVersionDraft: operations['plan.fetchPlanVersionDraft'].endpoint,
		savePlanVersionDraft: operations['plan.savePlanVersionDraft'].endpoint,
		discardPlanVersionDraft:
			operations['plan.discardPlanVersionDraft'].endpoint,
		publishPlanVersionDraft:
			operations['plan.publishPlanVersionDraft'].endpoint,
		listMigrations: operations['plan.listMigrations'].endpoint,
		fetchMigration: operations['plan.fetchMigration'].endpoint,
		cancelMigration: operations['plan.cancelMigration'].endpoint,
		setDefaultVersion: operations['plan.setDefaultVersion'].endpoint,
		createPlanVersion: operations['plan.createPlanVersion'].endpoint,
		fetchPlanVersion: operations['plan.fetchPlanVersion'].endpoint,
	},
	price: {
		listPrices: operations['price.listPrices'].endpoint,
		createPrice: operations['price.createPrice'].endpoint,
		evaluateMultiplePrices: operations['price.evaluateMultiplePrices'].endpoint,
		evaluatePreviewEvents: operations['price.evaluatePreviewEvents'].endpoint,
		fetchPriceExternalId: operations['price.fetchPriceExternalId'].endpoint,
		updatePriceByExternalId:
			operations['price.updatePriceByExternalId'].endpoint,
		fetchPrice: operations['price.fetchPrice'].endpoint,
		updatePrice: operations['price.updatePrice'].endpoint,
		evaluatePrice: operations['price.evaluatePrice'].endpoint,
	},
	subscriptionChange: {
		listSubscriptionChanges:
			operations['subscriptionChange.listSubscriptionChanges'].endpoint,
		fetchSubscriptionChange:
			operations['subscriptionChange.fetchSubscriptionChange'].endpoint,
		applySubscriptionChange:
			operations['subscriptionChange.applySubscriptionChange'].endpoint,
		cancelSubscriptionChange:
			operations['subscriptionChange.cancelSubscriptionChange'].endpoint,
	},
	subscription: {
		listSubscriptions: operations['subscription.listSubscriptions'].endpoint,
		createSubscription: operations['subscription.createSubscription'].endpoint,
		listSubscriptionsSummary:
			operations['subscription.listSubscriptionsSummary'].endpoint,
		fetchSubscription: operations['subscription.fetchSubscription'].endpoint,
		updateSubscription: operations['subscription.updateSubscription'].endpoint,
		cancelSubscription: operations['subscription.cancelSubscription'].endpoint,
		fetchSubscriptionCosts:
			operations['subscription.fetchSubscriptionCosts'].endpoint,
		redeemCoupon: operations['subscription.redeemCoupon'].endpoint,
		fetchSubscriptionSchedule:
			operations['subscription.fetchSubscriptionSchedule'].endpoint,
		schedulePlanChange: operations['subscription.schedulePlanChange'].endpoint,
		triggerPhase: operations['subscription.triggerPhase'].endpoint,
		unscheduleCancellation:
			operations['subscription.unscheduleCancellation'].endpoint,
		unscheduleFixedFeeQuantity:
			operations['subscription.unscheduleFixedFeeQuantity'].endpoint,
		unschedulePlanChange:
			operations['subscription.unschedulePlanChange'].endpoint,
		updateFixedFeeQuantity:
			operations['subscription.updateFixedFeeQuantity'].endpoint,
		updateTrial: operations['subscription.updateTrial'].endpoint,
		fetchSubscriptionUsage:
			operations['subscription.fetchSubscriptionUsage'].endpoint,
	},
	priceInterval: {
		addEditPriceIntervals:
			operations['priceInterval.addEditPriceIntervals'].endpoint,
	},
	webhookEndpoint: {
		createWebhookEndpoint:
			operations['webhookEndpoint.createWebhookEndpoint'].endpoint,
		listWebhookEndpoints:
			operations['webhookEndpoint.listWebhookEndpoints'].endpoint,
		fetchWebhookEndpoint:
			operations['webhookEndpoint.fetchWebhookEndpoint'].endpoint,
		updateWebhookEndpoint:
			operations['webhookEndpoint.updateWebhookEndpoint'].endpoint,
		deleteWebhookEndpoint:
			operations['webhookEndpoint.deleteWebhookEndpoint'].endpoint,
		disableWebhookEndpoint:
			operations['webhookEndpoint.disableWebhookEndpoint'].endpoint,
		enableWebhookEndpoint:
			operations['webhookEndpoint.enableWebhookEndpoint'].endpoint,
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
export const orbEndpointSchemas = Object.fromEntries(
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
export const orbEndpointMeta = Object.fromEntries(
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
export const orbEndpointInputSchemas: {
	[Id in OperationId]: Operations[Id]['input'];
} = project('input');
export const orbEndpointOutputSchemas: {
	[Id in OperationId]: Operations[Id]['output'];
} = project('output');
