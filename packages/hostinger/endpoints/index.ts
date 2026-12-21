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
		billingCreatePurchaseOrderV1: operation(
			'billing.billingCreatePurchaseOrderV1',
		),
		billingClaimPromotionV1: operation('billing.billingClaimPromotionV1'),
		billingGetClaimablePromotionListV1: operation(
			'billing.billingGetClaimablePromotionListV1',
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
