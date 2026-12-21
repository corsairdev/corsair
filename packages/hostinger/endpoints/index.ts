import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HostingerContext } from '../index';
import { routes } from './routes';
import {
	hostingerEndpointInputSchemas as inputs,
	hostingerEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HostingerContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Hostinger ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Hostinger ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	billing: {
		billingGetCatalogItemListV1: operation(
			'billing.billingGetCatalogItemListV1',
		),
		billingCreatePurchaseOrderV1: operation(
			'billing.billingCreatePurchaseOrderV1',
		),
		billingClaimPromotionV1: operation('billing.billingClaimPromotionV1'),
		billingGetClaimablePromotionListV1: operation(
			'billing.billingGetClaimablePromotionListV1',
		),
		billingGetSubscriptionListV1: operation(
			'billing.billingGetSubscriptionListV1',
		),
		billingDisableAutoRenewalV1: operation(
			'billing.billingDisableAutoRenewalV1',
		),
		billingEnableAutoRenewalV1: operation('billing.billingEnableAutoRenewalV1'),
		billingRenewSubscriptionV1: operation('billing.billingRenewSubscriptionV1'),
		billingEstimateSubscriptionUpgradeV1: operation(
			'billing.billingEstimateSubscriptionUpgradeV1',
		),
		billingUpgradeSubscriptionV1: operation(
			'billing.billingUpgradeSubscriptionV1',
		),
	},
	dns: {
		dNSCheckDNSRecordPropagationV1: operation(
			'dns.dNSCheckDNSRecordPropagationV1',
		),
		dNSGetDNSSnapshotV1: operation('dns.dNSGetDNSSnapshotV1'),
		dNSGetDNSSnapshotListV1: operation('dns.dNSGetDNSSnapshotListV1'),
		dNSRestoreDNSSnapshotV1: operation('dns.dNSRestoreDNSSnapshotV1'),
		dNSGetDNSRecordsV1: operation('dns.dNSGetDNSRecordsV1'),
		dNSDeleteDNSRecordsV1: operation('dns.dNSDeleteDNSRecordsV1'),
		dNSAddDNSRecordV1: operation('dns.dNSAddDNSRecordV1'),
		dNSUpdateOneDNSRecordV1: operation('dns.dNSUpdateOneDNSRecordV1'),
		dNSResetDNSRecordsV1: operation('dns.dNSResetDNSRecordsV1'),
		dNSValidateDNSRecordsV1: operation('dns.dNSValidateDNSRecordsV1'),
	},
	domains: {
		domainsSuggestDomainNamesFromADescriptionV1: operation(
			'domains.domainsSuggestDomainNamesFromADescriptionV1',
		),
		domainsSuggestDomainNamesFromADomainV1: operation(
			'domains.domainsSuggestDomainNamesFromADomainV1',
		),
		domainsCheckDomainAvailabilityV1: operation(
			'domains.domainsCheckDomainAvailabilityV1',
		),
		domainsDeleteDomainFolderV1: operation(
			'domains.domainsDeleteDomainFolderV1',
		),
		domainsUpdateDomainFolderV1: operation(
			'domains.domainsUpdateDomainFolderV1',
		),
		domainsAddDomainsToFolderV1: operation(
			'domains.domainsAddDomainsToFolderV1',
		),
		domainsRemoveDomainsFromFolderV1: operation(
			'domains.domainsRemoveDomainsFromFolderV1',
		),
		domainsGetDomainFolderListV1: operation(
			'domains.domainsGetDomainFolderListV1',
		),
		domainsCreateDomainFolderV1: operation(
			'domains.domainsCreateDomainFolderV1',
		),
		domainsGetDomainForwardingV1: operation(
			'domains.domainsGetDomainForwardingV1',
		),
		domainsUpdateDomainForwardingV1: operation(
			'domains.domainsUpdateDomainForwardingV1',
		),
		domainsDeleteDomainForwardingV1: operation(
			'domains.domainsDeleteDomainForwardingV1',
		),
		domainsCreateDomainForwardingV1: operation(
			'domains.domainsCreateDomainForwardingV1',
		),
		domainsGetPendingIRTPVerificationV1: operation(
			'domains.domainsGetPendingIRTPVerificationV1',
		),
		domainsCancelPendingIRTPVerificationV1: operation(
			'domains.domainsCancelPendingIRTPVerificationV1',
		),
		domainsGetIncomingDomainMoveV1: operation(
			'domains.domainsGetIncomingDomainMoveV1',
		),
		domainsAcceptIncomingDomainMoveV1: operation(
			'domains.domainsAcceptIncomingDomainMoveV1',
		),
		domainsRejectIncomingDomainMoveV1: operation(
			'domains.domainsRejectIncomingDomainMoveV1',
		),
		domainsGetIncomingDomainMoveListV1: operation(
			'domains.domainsGetIncomingDomainMoveListV1',
		),
		domainsGetOutgoingDomainMoveV1: operation(
			'domains.domainsGetOutgoingDomainMoveV1',
		),
		domainsStartOutgoingDomainMoveV1: operation(
			'domains.domainsStartOutgoingDomainMoveV1',
		),
		domainsCancelOutgoingDomainMoveV1: operation(
			'domains.domainsCancelOutgoingDomainMoveV1',
		),
		domainsGetOutgoingDomainMoveListV1: operation(
			'domains.domainsGetOutgoingDomainMoveListV1',
		),
		domainsClaimFreeDomainV1: operation('domains.domainsClaimFreeDomainV1'),
		domainsEnableDomainLockV1: operation('domains.domainsEnableDomainLockV1'),
		domainsDisableDomainLockV1: operation('domains.domainsDisableDomainLockV1'),
		domainsGetDomainDetailsV1: operation('domains.domainsGetDomainDetailsV1'),
		domainsGetDomainListV1: operation('domains.domainsGetDomainListV1'),
		domainsPurchaseNewDomainV1: operation('domains.domainsPurchaseNewDomainV1'),
		domainsEnablePrivacyProtectionV1: operation(
			'domains.domainsEnablePrivacyProtectionV1',
		),
		domainsDisablePrivacyProtectionV1: operation(
			'domains.domainsDisablePrivacyProtectionV1',
		),
		domainsGetDomainRenewalInformationV1: operation(
			'domains.domainsGetDomainRenewalInformationV1',
		),
		domainsCompleteDomainSetupV1: operation(
			'domains.domainsCompleteDomainSetupV1',
		),
		domainsUpdateDomainNameserversV1: operation(
			'domains.domainsUpdateDomainNameserversV1',
		),
		domainsClaimFreeDomainTransferV1: operation(
			'domains.domainsClaimFreeDomainTransferV1',
		),
		domainsGetTransferV1: operation('domains.domainsGetTransferV1'),
		domainsGetTransferListV1: operation('domains.domainsGetTransferListV1'),
		domainsStartDomainTransferV1: operation(
			'domains.domainsStartDomainTransferV1',
		),
		domainsChangeWHOISProfileForDomainV1: operation(
			'domains.domainsChangeWHOISProfileForDomainV1',
		),
		domainsSetWHOISProfileAsDefaultV1: operation(
			'domains.domainsSetWHOISProfileAsDefaultV1',
		),
		domainsUnsetDefaultWHOISProfileV1: operation(
			'domains.domainsUnsetDefaultWHOISProfileV1',
		),
		domainsGetWHOISProfileV1: operation('domains.domainsGetWHOISProfileV1'),
		domainsDeleteWHOISProfileV1: operation(
			'domains.domainsDeleteWHOISProfileV1',
		),
		domainsGetWHOISProfileListV1: operation(
			'domains.domainsGetWHOISProfileListV1',
		),
		domainsCreateWHOISProfileV1: operation(
			'domains.domainsCreateWHOISProfileV1',
		),
		domainsGetWHOISProfileUsageV1: operation(
			'domains.domainsGetWHOISProfileUsageV1',
		),
	},
	ecommerce: {
		ecommerceListDiscountsV1: operation('ecommerce.ecommerceListDiscountsV1'),
		ecommerceCreateADiscountV1: operation(
			'ecommerce.ecommerceCreateADiscountV1',
		),
		ecommerceEmailInvoiceArchiveV1: operation(
			'ecommerce.ecommerceEmailInvoiceArchiveV1',
		),
		ecommerceGetCustomStorefrontSetupInstructionsV1: operation(
			'ecommerce.ecommerceGetCustomStorefrontSetupInstructionsV1',
		),
		ecommerceCancelAnOrderV1: operation('ecommerce.ecommerceCancelAnOrderV1'),
		ecommerceCreateOrderDownloadsLinkV1: operation(
			'ecommerce.ecommerceCreateOrderDownloadsLinkV1',
		),
		ecommerceFulfilAnOrderV1: operation('ecommerce.ecommerceFulfilAnOrderV1'),
		ecommerceListOrderInvoicesV1: operation(
			'ecommerce.ecommerceListOrderInvoicesV1',
		),
		ecommerceListStoreOrdersV1: operation(
			'ecommerce.ecommerceListStoreOrdersV1',
		),
		ecommerceMarkAnOrderAsRefundedV1: operation(
			'ecommerce.ecommerceMarkAnOrderAsRefundedV1',
		),
		ecommerceResendOrderDigitalProductsEmailV1: operation(
			'ecommerce.ecommerceResendOrderDigitalProductsEmailV1',
		),
		ecommerceRetrieveAnOrderV1: operation(
			'ecommerce.ecommerceRetrieveAnOrderV1',
		),
		ecommerceUpdateOrderTrackingV1: operation(
			'ecommerce.ecommerceUpdateOrderTrackingV1',
		),
		ecommerceCreateAPaymentProviderConnectLinkV1: operation(
			'ecommerce.ecommerceCreateAPaymentProviderConnectLinkV1',
		),
		ecommerceRemoveAPaymentMethodV1: operation(
			'ecommerce.ecommerceRemoveAPaymentMethodV1',
		),
		ecommerceUpdateAPaymentMethodV1: operation(
			'ecommerce.ecommerceUpdateAPaymentMethodV1',
		),
		ecommerceListStorePaymentProvidersV1: operation(
			'ecommerce.ecommerceListStorePaymentProvidersV1',
		),
		ecommerceGetPrintfulConnectionV1: operation(
			'ecommerce.ecommerceGetPrintfulConnectionV1',
		),
		ecommerceDisconnectPrintfulV1: operation(
			'ecommerce.ecommerceDisconnectPrintfulV1',
		),
		ecommerceListPrintfulProductSuggestionsV1: operation(
			'ecommerce.ecommerceListPrintfulProductSuggestionsV1',
		),
		ecommerceSyncProductsFromPrintfulV1: operation(
			'ecommerce.ecommerceSyncProductsFromPrintfulV1',
		),
		ecommerceChangeProductTypeV1: operation(
			'ecommerce.ecommerceChangeProductTypeV1',
		),
		ecommerceCreateAProductImageUploadURLV1: operation(
			'ecommerce.ecommerceCreateAProductImageUploadURLV1',
		),
		ecommerceDeleteAProductV1: operation('ecommerce.ecommerceDeleteAProductV1'),
		ecommerceUpdateAProductV1: operation('ecommerce.ecommerceUpdateAProductV1'),
		ecommerceCreateDigitalProductV1: operation(
			'ecommerce.ecommerceCreateDigitalProductV1',
		),
		ecommerceCreateProductExportLinkV1: operation(
			'ecommerce.ecommerceCreateProductExportLinkV1',
		),
		ecommerceListProductsV1: operation('ecommerce.ecommerceListProductsV1'),
		ecommerceCreatePhysicalProductV1: operation(
			'ecommerce.ecommerceCreatePhysicalProductV1',
		),
		ecommercePreviewProductTypeChangeV1: operation(
			'ecommerce.ecommercePreviewProductTypeChangeV1',
		),
		ecommerceSortAllProductsV1: operation(
			'ecommerce.ecommerceSortAllProductsV1',
		),
		ecommerceUploadAndAttachAProductImageV1: operation(
			'ecommerce.ecommerceUploadAndAttachAProductImageV1',
		),
		ecommerceListSalesChannelsV1: operation(
			'ecommerce.ecommerceListSalesChannelsV1',
		),
		ecommerceCreateASalesChannelV1: operation(
			'ecommerce.ecommerceCreateASalesChannelV1',
		),
		ecommerceUpdateSalesChannelV1: operation(
			'ecommerce.ecommerceUpdateSalesChannelV1',
		),
		ecommerceListShippingProvidersV1: operation(
			'ecommerce.ecommerceListShippingProvidersV1',
		),
		ecommerceDeleteAShippingRateV1: operation(
			'ecommerce.ecommerceDeleteAShippingRateV1',
		),
		ecommerceUpdateAShippingRateV1: operation(
			'ecommerce.ecommerceUpdateAShippingRateV1',
		),
		ecommerceCreateAShippingRateV1: operation(
			'ecommerce.ecommerceCreateAShippingRateV1',
		),
		ecommerceSetStoreShippingV1: operation(
			'ecommerce.ecommerceSetStoreShippingV1',
		),
		ecommerceDeleteAShippingZoneV1: operation(
			'ecommerce.ecommerceDeleteAShippingZoneV1',
		),
		ecommerceUpdateAShippingZoneV1: operation(
			'ecommerce.ecommerceUpdateAShippingZoneV1',
		),
		ecommerceListShippingZonesV1: operation(
			'ecommerce.ecommerceListShippingZonesV1',
		),
		ecommerceCreateAShippingZoneV1: operation(
			'ecommerce.ecommerceCreateAShippingZoneV1',
		),
		ecommerceDeleteStoreV1: operation('ecommerce.ecommerceDeleteStoreV1'),
		ecommerceUpdateStoreV1: operation('ecommerce.ecommerceUpdateStoreV1'),
		ecommerceUpdateStoreSettingsV1: operation(
			'ecommerce.ecommerceUpdateStoreSettingsV1',
		),
		ecommerceGetStoresV1: operation('ecommerce.ecommerceGetStoresV1'),
		ecommerceCreateStoreV1: operation('ecommerce.ecommerceCreateStoreV1'),
		ecommerceGetStoreMetadataV1: operation(
			'ecommerce.ecommerceGetStoreMetadataV1',
		),
		ecommerceGetQuickLinkSocialProfilesV1: operation(
			'ecommerce.ecommerceGetQuickLinkSocialProfilesV1',
		),
		ecommerceUpdateQuickLinkSocialProfilesV1: operation(
			'ecommerce.ecommerceUpdateQuickLinkSocialProfilesV1',
		),
		ecommerceSetStoreTaxModelV1: operation(
			'ecommerce.ecommerceSetStoreTaxModelV1',
		),
		ecommerceListTaxRegionCountriesV1: operation(
			'ecommerce.ecommerceListTaxRegionCountriesV1',
		),
		ecommerceDeleteATaxRegionV1: operation(
			'ecommerce.ecommerceDeleteATaxRegionV1',
		),
		ecommerceUpdateATaxRegionV1: operation(
			'ecommerce.ecommerceUpdateATaxRegionV1',
		),
		ecommerceListTaxRegionsV1: operation('ecommerce.ecommerceListTaxRegionsV1'),
		ecommerceCreateATaxRegionV1: operation(
			'ecommerce.ecommerceCreateATaxRegionV1',
		),
		ecommerceSetATaxRegionRateV1: operation(
			'ecommerce.ecommerceSetATaxRegionRateV1',
		),
		ecommerceUpdateProductVariantsInBatchV1: operation(
			'ecommerce.ecommerceUpdateProductVariantsInBatchV1',
		),
		ecommerceDeleteAProductVariantV1: operation(
			'ecommerce.ecommerceDeleteAProductVariantV1',
		),
		ecommerceListProductVariantsV1: operation(
			'ecommerce.ecommerceListProductVariantsV1',
		),
		ecommerceCreateAProductVariantV1: operation(
			'ecommerce.ecommerceCreateAProductVariantV1',
		),
		ecommerceGetAnEcommerceWebhookV1: operation(
			'ecommerce.ecommerceGetAnEcommerceWebhookV1',
		),
		ecommerceDeleteAnEcommerceWebhookV1: operation(
			'ecommerce.ecommerceDeleteAnEcommerceWebhookV1',
		),
		ecommerceUpdateAnEcommerceWebhookV1: operation(
			'ecommerce.ecommerceUpdateAnEcommerceWebhookV1',
		),
		ecommerceListEcommerceWebhooksV1: operation(
			'ecommerce.ecommerceListEcommerceWebhooksV1',
		),
		ecommerceCreateAnEcommerceWebhookV1: operation(
			'ecommerce.ecommerceCreateAnEcommerceWebhookV1',
		),
		ecommerceListEcommerceWebhookSamplesV1: operation(
			'ecommerce.ecommerceListEcommerceWebhookSamplesV1',
		),
		ecommerceSendATestEcommerceWebhookEventV1: operation(
			'ecommerce.ecommerceSendATestEcommerceWebhookEventV1',
		),
	},
	gpu: {
		gPUGetInstanceDetailsV1: operation('gpu.gPUGetInstanceDetailsV1'),
		gPUDeleteInstanceV1: operation('gpu.gPUDeleteInstanceV1'),
		gPUDeleteExposedServiceV1: operation('gpu.gPUDeleteExposedServiceV1'),
		gPUGetExposedServicesV1: operation('gpu.gPUGetExposedServicesV1'),
		gPUCreateExposedServiceV1: operation('gpu.gPUCreateExposedServiceV1'),
		gPUGetInstancesV1: operation('gpu.gPUGetInstancesV1'),
		gPUCreateInstanceV1: operation('gpu.gPUCreateInstanceV1'),
		gPUGetInstanceMetricsV1: operation('gpu.gPUGetInstanceMetricsV1'),
		gPUGetPoolInstanceTypesV1: operation('gpu.gPUGetPoolInstanceTypesV1'),
		gPUGetPoolOSTemplatesV1: operation('gpu.gPUGetPoolOSTemplatesV1'),
		gPUGetPoolListV1: operation('gpu.gPUGetPoolListV1'),
	},
	horizons: {
		horizonsCloneWebsiteV1: operation('horizons.horizonsCloneWebsiteV1'),
		horizonsGetWebsiteListV1: operation('horizons.horizonsGetWebsiteListV1'),
		horizonsCreateWebsiteV1: operation('horizons.horizonsCreateWebsiteV1'),
		horizonsEditWebsiteV1: operation('horizons.horizonsEditWebsiteV1'),
		horizonsListWebsiteBackupsV1: operation(
			'horizons.horizonsListWebsiteBackupsV1',
		),
		horizonsPublishWebsiteV1: operation('horizons.horizonsPublishWebsiteV1'),
		horizonsGetWebsiteV1: operation('horizons.horizonsGetWebsiteV1'),
		horizonsGetWebsiteDownloadV1: operation(
			'horizons.horizonsGetWebsiteDownloadV1',
		),
		horizonsGetWebsiteBuildTaskV1: operation(
			'horizons.horizonsGetWebsiteBuildTaskV1',
		),
		horizonsStartWebsiteDownloadV1: operation(
			'horizons.horizonsStartWebsiteDownloadV1',
		),
	},
	hosting: {
		hostingCreateAccountBackupV1: operation(
			'hosting.hostingCreateAccountBackupV1',
		),
		hostingListAccountBackupRequestsV1: operation(
			'hosting.hostingListAccountBackupRequestsV1',
		),
		hostingListAccountBackupRestoresV1: operation(
			'hosting.hostingListAccountBackupRestoresV1',
		),
		hostingListBackupSnapshotsV1: operation(
			'hosting.hostingListBackupSnapshotsV1',
		),
		hostingRestoreDatabaseFromBackupV1: operation(
			'hosting.hostingRestoreDatabaseFromBackupV1',
		),
		hostingRestoreFilesFromBackupV1: operation(
			'hosting.hostingRestoreFilesFromBackupV1',
		),
		hostingClearWebsiteCacheV1: operation('hosting.hostingClearWebsiteCacheV1'),
		hostingGetCacheStatusV1: operation('hosting.hostingGetCacheStatusV1'),
		hostingToggleCachelessModeV1: operation(
			'hosting.hostingToggleCachelessModeV1',
		),
		hostingToggleWebsiteCacheV1: operation(
			'hosting.hostingToggleWebsiteCacheV1',
		),
		hostingDisableCDNV1: operation('hosting.hostingDisableCDNV1'),
		hostingEnableCDNV1: operation('hosting.hostingEnableCDNV1'),
		hostingPurgeCDNCacheV1: operation('hosting.hostingPurgeCDNCacheV1'),
		hostingGetCDNStatusV1: operation('hosting.hostingGetCDNStatusV1'),
		hostingGenerateWebsiteImagesV1: operation(
			'hosting.hostingGenerateWebsiteImagesV1',
		),
		hostingGetWebsiteImageGenerationResultV1: operation(
			'hosting.hostingGetWebsiteImageGenerationResultV1',
		),
		hostingListAccountCronJobsV1: operation(
			'hosting.hostingListAccountCronJobsV1',
		),
		hostingCreateAccountCronJobV1: operation(
			'hosting.hostingCreateAccountCronJobV1',
		),
		hostingDeleteAccountCronJobV1: operation(
			'hosting.hostingDeleteAccountCronJobV1',
		),
		hostingGetCronJobOutputV1: operation('hosting.hostingGetCronJobOutputV1'),
		hostingListAccountDatabasesV1: operation(
			'hosting.hostingListAccountDatabasesV1',
		),
		hostingCreateAccountDatabaseV1: operation(
			'hosting.hostingCreateAccountDatabaseV1',
		),
		hostingDeleteAccountDatabaseV1: operation(
			'hosting.hostingDeleteAccountDatabaseV1',
		),
		hostingCreateDatabaseRemoteConnectionV1: operation(
			'hosting.hostingCreateDatabaseRemoteConnectionV1',
		),
		hostingDeleteDatabaseRemoteConnectionV1: operation(
			'hosting.hostingDeleteDatabaseRemoteConnectionV1',
		),
		hostingListDatabaseRemoteConnectionsV1: operation(
			'hosting.hostingListDatabaseRemoteConnectionsV1',
		),
		hostingRepairDatabaseV1: operation('hosting.hostingRepairDatabaseV1'),
		hostingSetupWebsiteDatabaseV1: operation(
			'hosting.hostingSetupWebsiteDatabaseV1',
		),
		hostingGetPhpMyAdminLinkV1: operation('hosting.hostingGetPhpMyAdminLinkV1'),
		hostingListAvailableDatacentersV1: operation(
			'hosting.hostingListAvailableDatacentersV1',
		),
		hostingGenerateAFreeSubdomainV1: operation(
			'hosting.hostingGenerateAFreeSubdomainV1',
		),
		hostingListWebsiteParkedDomainsV1: operation(
			'hosting.hostingListWebsiteParkedDomainsV1',
		),
		hostingCreateWebsiteParkedDomainV1: operation(
			'hosting.hostingCreateWebsiteParkedDomainV1',
		),
		hostingDeleteWebsiteParkedDomainV1: operation(
			'hosting.hostingDeleteWebsiteParkedDomainV1',
		),
		hostingListWebsiteSubdomainsV1: operation(
			'hosting.hostingListWebsiteSubdomainsV1',
		),
		hostingCreateWebsiteSubdomainV1: operation(
			'hosting.hostingCreateWebsiteSubdomainV1',
		),
		hostingVerifyDomainOwnershipV1: operation(
			'hosting.hostingVerifyDomainOwnershipV1',
		),
		hostingGenerateUploadURLV1: operation('hosting.hostingGenerateUploadURLV1'),
		hostingListWebsiteFilesAndDirectoriesV1: operation(
			'hosting.hostingListWebsiteFilesAndDirectoriesV1',
		),
		hostingGetWebsiteFileContentV1: operation(
			'hosting.hostingGetWebsiteFileContentV1',
		),
		hostingListGitAutoDeploymentsV1: operation(
			'hosting.hostingListGitAutoDeploymentsV1',
		),
		hostingGetGitAutoDeploymentSettingsV1: operation(
			'hosting.hostingGetGitAutoDeploymentSettingsV1',
		),
		hostingUpdateGitAutoDeploymentSettingsV1: operation(
			'hosting.hostingUpdateGitAutoDeploymentSettingsV1',
		),
		hostingDeleteGitAutoDeploymentSettingsV1: operation(
			'hosting.hostingDeleteGitAutoDeploymentSettingsV1',
		),
		hostingGetGitAutoDeploymentLogsV1: operation(
			'hosting.hostingGetGitAutoDeploymentLogsV1',
		),
		hostingListGitInstallationsV1: operation(
			'hosting.hostingListGitInstallationsV1',
		),
		hostingListGitInstallationRepositoriesV1: operation(
			'hosting.hostingListGitInstallationRepositoriesV1',
		),
		hostingDeployWebsiteGitRepositoryV1: operation(
			'hosting.hostingDeployWebsiteGitRepositoryV1',
		),
		hostingListWebsiteGitRepositoriesV1: operation(
			'hosting.hostingListWebsiteGitRepositoriesV1',
		),
		hostingGetGitSSHPublicKeyV1: operation(
			'hosting.hostingGetGitSSHPublicKeyV1',
		),
		hostingGenerateGitSSHKeyV1: operation('hosting.hostingGenerateGitSSHKeyV1'),
		hostingSubmitHeadlessBuildReportV1: operation(
			'hosting.hostingSubmitHeadlessBuildReportV1',
		),
		hostingGetJobStatusV1: operation('hosting.hostingGetJobStatusV1'),
		hostingListNodeJSBuildsV1: operation('hosting.hostingListNodeJSBuildsV1'),
		hostingStartNodeJsBuildV1: operation('hosting.hostingStartNodeJsBuildV1'),
		hostingGetNodeJsBuildSettingsV1: operation(
			'hosting.hostingGetNodeJsBuildSettingsV1',
		),
		hostingUpdateNodeJsBuildSettingsV1: operation(
			'hosting.hostingUpdateNodeJsBuildSettingsV1',
		),
		hostingGetNodeJsBuildSettingsFromArchiveV1: operation(
			'hosting.hostingGetNodeJsBuildSettingsFromArchiveV1',
		),
		hostingGetNodeJsBuildSettingsFromRepositoryV1: operation(
			'hosting.hostingGetNodeJsBuildSettingsFromRepositoryV1',
		),
		hostingAnalyseFailedNodeJsBuildV1: operation(
			'hosting.hostingAnalyseFailedNodeJsBuildV1',
		),
		hostingGetNodeJsBuildDetailsV1: operation(
			'hosting.hostingGetNodeJsBuildDetailsV1',
		),
		hostingGetNodeJSBuildLogsV1: operation(
			'hosting.hostingGetNodeJSBuildLogsV1',
		),
		hostingGetNodeJsRuntimeLogsV1: operation(
			'hosting.hostingGetNodeJsRuntimeLogsV1',
		),
		hostingClearNodeJsRuntimeLogsV1: operation(
			'hosting.hostingClearNodeJsRuntimeLogsV1',
		),
		hostingRestartNodeJsApplicationV1: operation(
			'hosting.hostingRestartNodeJsApplicationV1',
		),
		hostingListNodeJsVulnerabilitiesV1: operation(
			'hosting.hostingListNodeJsVulnerabilitiesV1',
		),
		hostingPatchNodeJsVulnerabilitiesV1: operation(
			'hosting.hostingPatchNodeJsVulnerabilitiesV1',
		),
		hostingListWebsiteSetupsV1: operation('hosting.hostingListWebsiteSetupsV1'),
		hostingStartWebsiteSetupV1: operation('hosting.hostingStartWebsiteSetupV1'),
		hostingListOrdersV1: operation('hosting.hostingListOrdersV1'),
		hostingResetPHPExtensionsV1: operation(
			'hosting.hostingResetPHPExtensionsV1',
		),
		hostingGetPHPDetailsV1: operation('hosting.hostingGetPHPDetailsV1'),
		hostingUpdatePHPExtensionsV1: operation(
			'hosting.hostingUpdatePHPExtensionsV1',
		),
		hostingUpdatePHPOptionsV1: operation('hosting.hostingUpdatePHPOptionsV1'),
		hostingGetPocketBaseBackendV1: operation(
			'hosting.hostingGetPocketBaseBackendV1',
		),
		hostingCreatePocketBaseBackendV1: operation(
			'hosting.hostingCreatePocketBaseBackendV1',
		),
		hostingDeletePocketBaseBackendV1: operation(
			'hosting.hostingDeletePocketBaseBackendV1',
		),
		hostingListAccountPocketBaseBackendsV1: operation(
			'hosting.hostingListAccountPocketBaseBackendsV1',
		),
		hostingSetPocketBaseSuperuserV1: operation(
			'hosting.hostingSetPocketBaseSuperuserV1',
		),
		hostingListWebsiteRedirectsV1: operation(
			'hosting.hostingListWebsiteRedirectsV1',
		),
		hostingCreateWebsiteRedirectV1: operation(
			'hosting.hostingCreateWebsiteRedirectV1',
		),
		hostingDeleteWebsiteRedirectV1: operation(
			'hosting.hostingDeleteWebsiteRedirectV1',
		),
		hostingListServiceNoticesV1: operation(
			'hosting.hostingListServiceNoticesV1',
		),
		hostingDisableSSHAccessV1: operation('hosting.hostingDisableSSHAccessV1'),
		hostingEnableSSHAccessV1: operation('hosting.hostingEnableSSHAccessV1'),
		hostingListSSHKeysV1: operation('hosting.hostingListSSHKeysV1'),
		hostingAddSSHKeyV1: operation('hosting.hostingAddSSHKeyV1'),
		hostingDeleteSSHKeyV1: operation('hosting.hostingDeleteSSHKeyV1'),
		hostingGetSSHAccessStatusV1: operation(
			'hosting.hostingGetSSHAccessStatusV1',
		),
		hostingInstallSSLV1: operation('hosting.hostingInstallSSLV1'),
		hostingGetSSLStatusV1: operation('hosting.hostingGetSSLStatusV1'),
		hostingToggleHTTPSRedirectV1: operation(
			'hosting.hostingToggleHTTPSRedirectV1',
		),
		hostingUninstallSSLV1: operation('hosting.hostingUninstallSSLV1'),
		hostingListWebsitesV1: operation('hosting.hostingListWebsitesV1'),
		hostingDeleteWebsiteV1: operation('hosting.hostingDeleteWebsiteV1'),
		hostingGetWebsiteErrorLogsV1: operation(
			'hosting.hostingGetWebsiteErrorLogsV1',
		),
		hostingDeleteWebsiteSubdomainV2: operation(
			'hosting.hostingDeleteWebsiteSubdomainV2',
		),
		hostingUpdatePHPVersionV2: operation('hosting.hostingUpdatePHPVersionV2'),
		hostingDeployStaticSiteArchiveV2: operation(
			'hosting.hostingDeployStaticSiteArchiveV2',
		),
		hostingGenerateImagesV1: operation('hosting.hostingGenerateImagesV1'),
		hostingGetGenerationResultV1: operation(
			'hosting.hostingGetGenerationResultV1',
		),
		hostingShowAIOptionStatusV1: operation(
			'hosting.hostingShowAIOptionStatusV1',
		),
		hostingSetAIOptionStatusV1: operation('hosting.hostingSetAIOptionStatusV1'),
		hostingCheckIfWordPressInstallationsAreValidV1: operation(
			'hosting.hostingCheckIfWordPressInstallationsAreValidV1',
		),
		hostingDetectWordPressInstallationsV1: operation(
			'hosting.hostingDetectWordPressInstallationsV1',
		),
		hostingImportWordPressWebsiteV1: operation(
			'hosting.hostingImportWordPressWebsiteV1',
		),
		hostingInstallWordPressV1: operation('hosting.hostingInstallWordPressV1'),
		hostingListWordPressInstallationsV1: operation(
			'hosting.hostingListWordPressInstallationsV1',
		),
		hostingListAvailableWordPressCoreUpdatesV1: operation(
			'hosting.hostingListAvailableWordPressCoreUpdatesV1',
		),
		hostingResetWordPressSiteURLV1: operation(
			'hosting.hostingResetWordPressSiteURLV1',
		),
		hostingShowWordPressSiteURLV1: operation(
			'hosting.hostingShowWordPressSiteURLV1',
		),
		hostingShowWordPressCoreVersionV1: operation(
			'hosting.hostingShowWordPressCoreVersionV1',
		),
		hostingUpdateWordPressCoreV1: operation(
			'hosting.hostingUpdateWordPressCoreV1',
		),
		hostingPurgeLiteSpeedCacheV1: operation(
			'hosting.hostingPurgeLiteSpeedCacheV1',
		),
		hostingShowLiteSpeedCacheStatusV1: operation(
			'hosting.hostingShowLiteSpeedCacheStatusV1',
		),
		hostingCreateLoginLinksV1: operation('hosting.hostingCreateLoginLinksV1'),
		hostingShowMaintenanceStatusV1: operation(
			'hosting.hostingShowMaintenanceStatusV1',
		),
		hostingToggleMaintenanceModeV1: operation(
			'hosting.hostingToggleMaintenanceModeV1',
		),
		hostingShowMemcachedObjectCacheStatusV1: operation(
			'hosting.hostingShowMemcachedObjectCacheStatusV1',
		),
		hostingDeactivateWordPressPluginV1: operation(
			'hosting.hostingDeactivateWordPressPluginV1',
		),
		hostingListAvailableWordPressPluginsV1: operation(
			'hosting.hostingListAvailableWordPressPluginsV1',
		),
		hostingListInstalledWordPressPluginsV1: operation(
			'hosting.hostingListInstalledWordPressPluginsV1',
		),
		hostingSearchWordPressPluginsV1: operation(
			'hosting.hostingSearchWordPressPluginsV1',
		),
		hostingListSuggestedWordPressPluginsV1: operation(
			'hosting.hostingListSuggestedWordPressPluginsV1',
		),
		hostingCheckIfWooCommerceIsInstalledV1: operation(
			'hosting.hostingCheckIfWooCommerceIsInstalledV1',
		),
		hostingUpdateWordPressPluginsV1: operation(
			'hosting.hostingUpdateWordPressPluginsV1',
		),
		hostingActivateWordPressThemeV1: operation(
			'hosting.hostingActivateWordPressThemeV1',
		),
		hostingInstallWordPressThemeV1: operation(
			'hosting.hostingInstallWordPressThemeV1',
		),
		hostingListInstalledWordPressThemesV1: operation(
			'hosting.hostingListInstalledWordPressThemesV1',
		),
		hostingListWordPressThemesV1: operation(
			'hosting.hostingListWordPressThemesV1',
		),
		hostingUpdateWordPressThemesV1: operation(
			'hosting.hostingUpdateWordPressThemesV1',
		),
		hostingDeleteWordPressInstallationV2: operation(
			'hosting.hostingDeleteWordPressInstallationV2',
		),
		hostingToggleMemcachedObjectCacheV2: operation(
			'hosting.hostingToggleMemcachedObjectCacheV2',
		),
		hostingActivateWordPressPluginV2: operation(
			'hosting.hostingActivateWordPressPluginV2',
		),
		hostingDeployWordPressPluginV2: operation(
			'hosting.hostingDeployWordPressPluginV2',
		),
		hostingInstallWordPressPluginsV2: operation(
			'hosting.hostingInstallWordPressPluginsV2',
		),
		hostingUninstallWordPressPluginsV2: operation(
			'hosting.hostingUninstallWordPressPluginsV2',
		),
		hostingUpdateHostingerWordPressPluginV2: operation(
			'hosting.hostingUpdateHostingerWordPressPluginV2',
		),
		hostingDeployWordPressThemeV2: operation(
			'hosting.hostingDeployWordPressThemeV2',
		),
		hostingUninstallWordPressThemesV2: operation(
			'hosting.hostingUninstallWordPressThemesV2',
		),
	},
	managedApps: {
		managedAppsGetActionV1: operation('managedApps.managedAppsGetActionV1'),
		managedAppsListActionsV1: operation('managedApps.managedAppsListActionsV1'),
		managedAppsGetApplicationContainersV1: operation(
			'managedApps.managedAppsGetApplicationContainersV1',
		),
		managedAppsGetApplicationSettingsV1: operation(
			'managedApps.managedAppsGetApplicationSettingsV1',
		),
		managedAppsDeleteApplicationV1: operation(
			'managedApps.managedAppsDeleteApplicationV1',
		),
		managedAppsDeployApplicationV1: operation(
			'managedApps.managedAppsDeployApplicationV1',
		),
		managedAppsListApplicationsV1: operation(
			'managedApps.managedAppsListApplicationsV1',
		),
		managedAppsGetApplicationLogsV1: operation(
			'managedApps.managedAppsGetApplicationLogsV1',
		),
		managedAppsRestartApplicationV1: operation(
			'managedApps.managedAppsRestartApplicationV1',
		),
		managedAppsRunApplicationActionV1: operation(
			'managedApps.managedAppsRunApplicationActionV1',
		),
		managedAppsSaveApplicationSettingsV1: operation(
			'managedApps.managedAppsSaveApplicationSettingsV1',
		),
		managedAppsStartApplicationV1: operation(
			'managedApps.managedAppsStartApplicationV1',
		),
		managedAppsStopApplicationV1: operation(
			'managedApps.managedAppsStopApplicationV1',
		),
		managedAppsUpdateApplicationV1: operation(
			'managedApps.managedAppsUpdateApplicationV1',
		),
		managedAppsListVirtualMachineBackupsV1: operation(
			'managedApps.managedAppsListVirtualMachineBackupsV1',
		),
		managedAppsRestoreVirtualMachineBackupV1: operation(
			'managedApps.managedAppsRestoreVirtualMachineBackupV1',
		),
		managedAppsGetCatalogAppV1: operation(
			'managedApps.managedAppsGetCatalogAppV1',
		),
		managedAppsListCatalogAppsV1: operation(
			'managedApps.managedAppsListCatalogAppsV1',
		),
		managedAppsListDataCentersV1: operation(
			'managedApps.managedAppsListDataCentersV1',
		),
		managedAppsRenameFirewallV1: operation(
			'managedApps.managedAppsRenameFirewallV1',
		),
		managedAppsRemoveFirewallV1: operation(
			'managedApps.managedAppsRemoveFirewallV1',
		),
		managedAppsDeactivateFirewallOnVirtualMachineV1: operation(
			'managedApps.managedAppsDeactivateFirewallOnVirtualMachineV1',
		),
		managedAppsActivateFirewallOnVirtualMachineV1: operation(
			'managedApps.managedAppsActivateFirewallOnVirtualMachineV1',
		),
		managedAppsListFirewallsV1: operation(
			'managedApps.managedAppsListFirewallsV1',
		),
		managedAppsCreateFirewallV1: operation(
			'managedApps.managedAppsCreateFirewallV1',
		),
		managedAppsEditFirewallRuleV1: operation(
			'managedApps.managedAppsEditFirewallRuleV1',
		),
		managedAppsRemoveFirewallRuleV1: operation(
			'managedApps.managedAppsRemoveFirewallRuleV1',
		),
		managedAppsAddFirewallRuleV1: operation(
			'managedApps.managedAppsAddFirewallRuleV1',
		),
		managedAppsSyncFirewallsV1: operation(
			'managedApps.managedAppsSyncFirewallsV1',
		),
		managedAppsGetVirtualMachineSnapshotV1: operation(
			'managedApps.managedAppsGetVirtualMachineSnapshotV1',
		),
		managedAppsTakeVirtualMachineSnapshotV1: operation(
			'managedApps.managedAppsTakeVirtualMachineSnapshotV1',
		),
		managedAppsDeleteVirtualMachineSnapshotV1: operation(
			'managedApps.managedAppsDeleteVirtualMachineSnapshotV1',
		),
		managedAppsRestoreVirtualMachineSnapshotV1: operation(
			'managedApps.managedAppsRestoreVirtualMachineSnapshotV1',
		),
		managedAppsGetVirtualMachineV1: operation(
			'managedApps.managedAppsGetVirtualMachineV1',
		),
		managedAppsListVirtualMachinesV1: operation(
			'managedApps.managedAppsListVirtualMachinesV1',
		),
		managedAppsGetVirtualMachineMetricsV1: operation(
			'managedApps.managedAppsGetVirtualMachineMetricsV1',
		),
		managedAppsRecreateVirtualMachineWithApplicationV1: operation(
			'managedApps.managedAppsRecreateVirtualMachineWithApplicationV1',
		),
		managedAppsRecreateVirtualMachineInAnotherDataCenterV1: operation(
			'managedApps.managedAppsRecreateVirtualMachineInAnotherDataCenterV1',
		),
		managedAppsRestartVirtualMachineWithoutShutdownV1: operation(
			'managedApps.managedAppsRestartVirtualMachineWithoutShutdownV1',
		),
		managedAppsSetupVirtualMachineV1: operation(
			'managedApps.managedAppsSetupVirtualMachineV1',
		),
		managedAppsPowerOnVirtualMachineV1: operation(
			'managedApps.managedAppsPowerOnVirtualMachineV1',
		),
	},
	vps: {
		vPSGetDataCenterListV1: operation('vps.vPSGetDataCenterListV1'),
		vPSActivateFirewallV1: operation('vps.vPSActivateFirewallV1'),
		vPSDeactivateFirewallV1: operation('vps.vPSDeactivateFirewallV1'),
		vPSGetFirewallDetailsV1: operation('vps.vPSGetFirewallDetailsV1'),
		vPSDeleteFirewallV1: operation('vps.vPSDeleteFirewallV1'),
		vPSGetFirewallListV1: operation('vps.vPSGetFirewallListV1'),
		vPSCreateNewFirewallV1: operation('vps.vPSCreateNewFirewallV1'),
		vPSUpdateFirewallRuleV1: operation('vps.vPSUpdateFirewallRuleV1'),
		vPSDeleteFirewallRuleV1: operation('vps.vPSDeleteFirewallRuleV1'),
		vPSReplaceAllFirewallRulesInGroupV1: operation(
			'vps.vPSReplaceAllFirewallRulesInGroupV1',
		),
		vPSCreateFirewallRuleV1: operation('vps.vPSCreateFirewallRuleV1'),
		vPSSyncFirewallToAllAssignedVMsV1: operation(
			'vps.vPSSyncFirewallToAllAssignedVMsV1',
		),
		vPSGetTemplateDetailsV1: operation('vps.vPSGetTemplateDetailsV1'),
		vPSGetTemplatesV1: operation('vps.vPSGetTemplatesV1'),
		vPSGetActionDetailsV1: operation('vps.vPSGetActionDetailsV1'),
		vPSGetActionsV1: operation('vps.vPSGetActionsV1'),
		vPSGetOngoingActionV1: operation('vps.vPSGetOngoingActionV1'),
		vPSDeleteBackupV1: operation('vps.vPSDeleteBackupV1'),
		vPSGetBackupsV1: operation('vps.vPSGetBackupsV1'),
		vPSRestoreBackupV1: operation('vps.vPSRestoreBackupV1'),
		vPSRemoveCPULimitV1: operation('vps.vPSRemoveCPULimitV1'),
		vPSGetCPUUsageProcessSnapshotsV1: operation(
			'vps.vPSGetCPUUsageProcessSnapshotsV1',
		),
		vPSSetHostnameV1: operation('vps.vPSSetHostnameV1'),
		vPSResetHostnameV1: operation('vps.vPSResetHostnameV1'),
		vPSGetVirtualMachineDetailsV1: operation(
			'vps.vPSGetVirtualMachineDetailsV1',
		),
		list: operation('vps.list'),
		vPSPurchaseNewVirtualMachineV1: operation(
			'vps.vPSPurchaseNewVirtualMachineV1',
		),
		vPSGetScanMetricsV1: operation('vps.vPSGetScanMetricsV1'),
		vPSInstallMonarxV1: operation('vps.vPSInstallMonarxV1'),
		vPSUninstallMonarxV1: operation('vps.vPSUninstallMonarxV1'),
		vPSSetNameserversV1: operation('vps.vPSSetNameserversV1'),
		vPSCreatePTRRecordV1: operation('vps.vPSCreatePTRRecordV1'),
		vPSDeletePTRRecordV1: operation('vps.vPSDeletePTRRecordV1'),
		vPSRecreateVirtualMachineV1: operation('vps.vPSRecreateVirtualMachineV1'),
		vPSRestartVirtualMachineV1: operation('vps.vPSRestartVirtualMachineV1'),
		vPSSetupPurchasedVirtualMachineV1: operation(
			'vps.vPSSetupPurchasedVirtualMachineV1',
		),
		vPSGetSnapshotV1: operation('vps.vPSGetSnapshotV1'),
		vPSCreateSnapshotV1: operation('vps.vPSCreateSnapshotV1'),
		vPSDeleteSnapshotV1: operation('vps.vPSDeleteSnapshotV1'),
		vPSRestoreSnapshotV1: operation('vps.vPSRestoreSnapshotV1'),
		vPSStartVirtualMachineV1: operation('vps.vPSStartVirtualMachineV1'),
		vPSStopVirtualMachineV1: operation('vps.vPSStopVirtualMachineV1'),
		vPSGetMetricsV2: operation('vps.vPSGetMetricsV2'),
	},
};
