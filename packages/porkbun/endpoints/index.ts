import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PorkbunContext } from '../index';
import { routes } from './routes';
import {
	porkbunEndpointInputSchemas as inputs,
	porkbunEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PorkbunContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Porkbun ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Porkbun ' +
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
	ping: { ping: operation('ping.ping'), pingGet: operation('ping.pingGet') },
	ip: { ipPost: operation('ip.ipPost'), getIp: operation('ip.getIp') },
	pricing: {
		getPricing: operation('pricing.getPricing'),
		getPricingGet: operation('pricing.getPricingGet'),
	},
	domain: {
		domainCheckDomainBulk: operation('domain.domainCheckDomainBulk'),
		domainCheckDomain: operation('domain.domainCheckDomain'),
		domainCreate: operation('domain.domainCreate'),
		domainRenew: operation('domain.domainRenew'),
		transferDomain: operation('domain.transferDomain'),
		domainGetTransferSetup: operation('domain.domainGetTransferSetup'),
		domainPrepareTransfer: operation('domain.domainPrepareTransfer'),
		domainStartTransfer: operation('domain.domainStartTransfer'),
		domainCancelTransfer: operation('domain.domainCancelTransfer'),
		domainUpdateTransferAuthCode: operation(
			'domain.domainUpdateTransferAuthCode',
		),
		getTransferGet: operation('domain.getTransferGet'),
		listTransfersGet: operation('domain.listTransfersGet'),
		listDomains: operation('domain.listDomains'),
		list: operation('domain.list'),
		getDomain: operation('domain.getDomain'),
		domainUpdateAutoRenew: operation('domain.domainUpdateAutoRenew'),
		domainGetNs: operation('domain.domainGetNs'),
		getDomainNs: operation('domain.getDomainNs'),
		domainUpdateNs: operation('domain.domainUpdateNs'),
		domainGetGlue: operation('domain.domainGetGlue'),
		getDomainGlue: operation('domain.getDomainGlue'),
		domainCreateGlue: operation('domain.domainCreateGlue'),
		domainUpdateGlue: operation('domain.domainUpdateGlue'),
		domainDeleteGlue: operation('domain.domainDeleteGlue'),
		domainGetUrlForwarding: operation('domain.domainGetUrlForwarding'),
		getDomainUrlForwarding: operation('domain.getDomainUrlForwarding'),
		domainAddUrlForward: operation('domain.domainAddUrlForward'),
		domainDeleteUrlForward: operation('domain.domainDeleteUrlForward'),
		domainGetContacts: operation('domain.domainGetContacts'),
		domainUpdateContacts: operation('domain.domainUpdateContacts'),
		domainGetRegistrationRequirements: operation(
			'domain.domainGetRegistrationRequirements',
		),
	},
	dns: {
		dnsRetrieve: operation('dns.dnsRetrieve'),
		getDnsRecords: operation('dns.getDnsRecords'),
		dnsRetrieveById: operation('dns.dnsRetrieveById'),
		getDnsRecordById: operation('dns.getDnsRecordById'),
		dnsRetrieveByNameType: operation('dns.dnsRetrieveByNameType'),
		getDnsRecordsByNameType: operation('dns.getDnsRecordsByNameType'),
		dnsCreate: operation('dns.dnsCreate'),
		dnsEdit: operation('dns.dnsEdit'),
		dnsEditByNameType: operation('dns.dnsEditByNameType'),
		dnsDelete: operation('dns.dnsDelete'),
		dnsDeleteByNameType: operation('dns.dnsDeleteByNameType'),
		dnsPreflight: operation('dns.dnsPreflight'),
		dnsHistory: operation('dns.dnsHistory'),
		dnsDiff: operation('dns.dnsDiff'),
		dnsRestore: operation('dns.dnsRestore'),
		dnsImport: operation('dns.dnsImport'),
		dnsGetDnssecRecords: operation('dns.dnsGetDnssecRecords'),
		getDnssecRecords: operation('dns.getDnssecRecords'),
		dnsCreateDnssecRecord: operation('dns.dnsCreateDnssecRecord'),
		dnsDeleteDnssecRecord: operation('dns.dnsDeleteDnssecRecord'),
	},
	closeout: {
		closeoutSearch: operation('closeout.closeoutSearch'),
		closeoutGet: operation('closeout.closeoutGet'),
		closeoutBuy: operation('closeout.closeoutBuy'),
	},
	aftermarket: {
		aftermarketSearch: operation('aftermarket.aftermarketSearch'),
	},
	hosting: {
		hostingPlans: operation('hosting.hostingPlans'),
		hostingCreate: operation('hosting.hostingCreate'),
		hostingGet: operation('hosting.hostingGet'),
		hostingDeploy: operation('hosting.hostingDeploy'),
		hostingFiles: operation('hosting.hostingFiles'),
		hostingGetFile: operation('hosting.hostingGetFile'),
		hostingDeleteFile: operation('hosting.hostingDeleteFile'),
		hostingDelete: operation('hosting.hostingDelete'),
		hostingMakeDir: operation('hosting.hostingMakeDir'),
		hostingWpUploadMedia: operation('hosting.hostingWpUploadMedia'),
		hostingDeleteWpCredentials: operation('hosting.hostingDeleteWpCredentials'),
		hostingUpdateAutoRenew: operation('hosting.hostingUpdateAutoRenew'),
		hostingSetPhpVersion: operation('hosting.hostingSetPhpVersion'),
		hostingSetWordPressVersion: operation('hosting.hostingSetWordPressVersion'),
		hostingReissueSsl: operation('hosting.hostingReissueSsl'),
		hostingSetSearchVisibility: operation('hosting.hostingSetSearchVisibility'),
		hostingBackupsGet: operation('hosting.hostingBackupsGet'),
		hostingBackups: operation('hosting.hostingBackups'),
		hostingCreateBackup: operation('hosting.hostingCreateBackup'),
		hostingDeleteBackup: operation('hosting.hostingDeleteBackup'),
		hostingRestoreBackup: operation('hosting.hostingRestoreBackup'),
		hostingGetStagingGet: operation('hosting.hostingGetStagingGet'),
		hostingGetStaging: operation('hosting.hostingGetStaging'),
		hostingCreateStaging: operation('hosting.hostingCreateStaging'),
		hostingResetStaging: operation('hosting.hostingResetStaging'),
		hostingPublishStaging: operation('hosting.hostingPublishStaging'),
		hostingDeleteStaging: operation('hosting.hostingDeleteStaging'),
		hostingSetStagingGate: operation('hosting.hostingSetStagingGate'),
		hostingSetStagingGuard: operation('hosting.hostingSetStagingGuard'),
		hostingSetStagingEnvironment: operation(
			'hosting.hostingSetStagingEnvironment',
		),
		hostingManifest: operation('hosting.hostingManifest'),
		hostingPublishManifest: operation('hosting.hostingPublishManifest'),
	},
	email: {
		emailGetForwards: operation('email.emailGetForwards'),
		getEmailForwards: operation('email.getEmailForwards'),
		emailAddForward: operation('email.emailAddForward'),
		emailDeleteForward: operation('email.emailDeleteForward'),
		emailGetMailboxes: operation('email.emailGetMailboxes'),
		getEmailMailboxes: operation('email.getEmailMailboxes'),
		emailSetupMailbox: operation('email.emailSetupMailbox'),
		emailCreateMailbox: operation('email.emailCreateMailbox'),
		emailRenewMailbox: operation('email.emailRenewMailbox'),
		emailSetPassword: operation('email.emailSetPassword'),
	},
	marketplace: {
		listMarketplaceListingsGet: operation(
			'marketplace.listMarketplaceListingsGet',
		),
		listMarketplaceListings: operation('marketplace.listMarketplaceListings'),
	},
	account: {
		getAutoTopup: operation('account.getAutoTopup'),
		setAutoTopup: operation('account.setAutoTopup'),
		topupAccountCredit: operation('account.topupAccountCredit'),
		createAccountInvite: operation('account.createAccountInvite'),
		getAccountInviteStatus: operation('account.getAccountInviteStatus'),
		getBalance: operation('account.getBalance'),
		listInvoices: operation('account.listInvoices'),
		getInvoice: operation('account.getInvoice'),
		getInvoicePdf: operation('account.getInvoicePdf'),
		topupCrypto: operation('account.topupCrypto'),
		topupCryptoStatus: operation('account.topupCryptoStatus'),
	},
	webhook: {
		webhookEventTypes: operation('webhook.webhookEventTypes'),
		webhookList: operation('webhook.webhookList'),
		webhookGet: operation('webhook.webhookGet'),
		webhookCreate: operation('webhook.webhookCreate'),
		webhookUpdate: operation('webhook.webhookUpdate'),
		webhookTest: operation('webhook.webhookTest'),
		webhookDelete: operation('webhook.webhookDelete'),
		webhookDeliveries: operation('webhook.webhookDeliveries'),
		webhookDelivery: operation('webhook.webhookDelivery'),
		webhookResend: operation('webhook.webhookResend'),
	},
	cloudflare: {
		cloudflareGetConnection: operation('cloudflare.cloudflareGetConnection'),
		cloudflareInventory: operation('cloudflare.cloudflareInventory'),
		cloudflareConnect: operation('cloudflare.cloudflareConnect'),
		cloudflareGetQueue: operation('cloudflare.cloudflareGetQueue'),
		cloudflareGet: operation('cloudflare.cloudflareGet'),
		cloudflareRetry: operation('cloudflare.cloudflareRetry'),
		cloudflareRollback: operation('cloudflare.cloudflareRollback'),
		cloudflareDisconnect: operation('cloudflare.cloudflareDisconnect'),
		cloudflareSetProxy: operation('cloudflare.cloudflareSetProxy'),
		cloudflareGetRecords: operation('cloudflare.cloudflareGetRecords'),
		cloudflarePreview: operation('cloudflare.cloudflarePreview'),
		cloudflareGetZone: operation('cloudflare.cloudflareGetZone'),
		cloudflareGetZoneSettings: operation(
			'cloudflare.cloudflareGetZoneSettings',
		),
		cloudflareSetZoneSettings: operation(
			'cloudflare.cloudflareSetZoneSettings',
		),
		cloudflareCreateRecord: operation('cloudflare.cloudflareCreateRecord'),
		cloudflareEditRecord: operation('cloudflare.cloudflareEditRecord'),
		cloudflareDeleteRecord: operation('cloudflare.cloudflareDeleteRecord'),
	},
	linkinbio: {
		linkInBioGet: operation('linkinbio.linkInBioGet'),
		linkInBioGetPost: operation('linkinbio.linkInBioGetPost'),
		linkInBioCreate: operation('linkinbio.linkInBioCreate'),
		linkInBioUpdateProfile: operation('linkinbio.linkInBioUpdateProfile'),
		linkInBioAddLink: operation('linkinbio.linkInBioAddLink'),
		linkInBioEditLink: operation('linkinbio.linkInBioEditLink'),
		linkInBioDeleteLink: operation('linkinbio.linkInBioDeleteLink'),
		linkInBioReorderLinks: operation('linkinbio.linkInBioReorderLinks'),
		linkInBioUpdateSocials: operation('linkinbio.linkInBioUpdateSocials'),
		linkInBioUpdateAppearance: operation('linkinbio.linkInBioUpdateAppearance'),
		linkInBioUpdateSettings: operation('linkinbio.linkInBioUpdateSettings'),
	},
	ans: {
		ansRegister: operation('ans.ansRegister'),
		ansAdvance: operation('ans.ansAdvance'),
		ansListAllGet: operation('ans.ansListAllGet'),
		ansListAll: operation('ans.ansListAll'),
		ansGetGet: operation('ans.ansGetGet'),
		ansGet: operation('ans.ansGet'),
		ansCheckGet: operation('ans.ansCheckGet'),
		ansCheck: operation('ans.ansCheck'),
		ansRevoke: operation('ans.ansRevoke'),
		ansEnableDnssec: operation('ans.ansEnableDnssec'),
		ansSearch: operation('ans.ansSearch'),
		ansRotateIdentity: operation('ans.ansRotateIdentity'),
		ansCertificates: operation('ans.ansCertificates'),
	},
};
