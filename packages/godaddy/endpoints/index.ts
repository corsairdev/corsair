import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { GoDaddyContext } from '../index';
import { routes } from './routes';
import {
	godaddyEndpointInputSchemas as inputs,
	godaddyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<GoDaddyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid GoDaddy ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty GoDaddy ' +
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
	suggestions: { suggestDomains: operation('suggestions.suggestDomains') },
	checkAvailability: {
		getDomainAvailability: operation('checkAvailability.getDomainAvailability'),
		checkAvailability: operation('checkAvailability.checkAvailability'),
	},
	registrationQuotes: {
		quoteDomainRegistration: operation(
			'registrationQuotes.quoteDomainRegistration',
		),
	},
	registrations: {
		registerDomain: operation('registrations.registerDomain'),
		getRegistration: operation('registrations.getRegistration'),
	},
	profileSchemas: {
		getProfileSchema: operation('profileSchemas.getProfileSchema'),
	},
	renewalQuotes: { quoteRenewal: operation('renewalQuotes.quoteRenewal') },
	renewals: {
		renewDomain: operation('renewals.renewDomain'),
		getRenewal: operation('renewals.getRenewal'),
	},
	domains: { list: operation('domains.list') },
	domainNames: {
		getDomain: operation('domainNames.getDomain'),
		updateNameservers: operation('domainNames.updateNameservers'),
		setAutoRenew: operation('domainNames.setAutoRenew'),
		setTransferLock: operation('domainNames.setTransferLock'),
	},
	zones: {
		listDNSRecords: operation('zones.listDNSRecords'),
		createDNSRecord: operation('zones.createDNSRecord'),
		replaceDNSRecord: operation('zones.replaceDNSRecord'),
		deleteDNSRecord: operation('zones.deleteDNSRecord'),
	},
	operations: { getOperation: operation('operations.getOperation') },
	domainsV1: {
		list: operation('domainsV1.list'),
		getAgreement: operation('domainsV1.getAgreement'),
		available: operation('domainsV1.available'),
		availableBulk: operation('domainsV1.availableBulk'),
		contactsValidate: operation('domainsV1.contactsValidate'),
		purchase: operation('domainsV1.purchase'),
		schema: operation('domainsV1.schema'),
		validate: operation('domainsV1.validate'),
		suggest: operation('domainsV1.suggest'),
		tlds: operation('domainsV1.tlds'),
		cancel: operation('domainsV1.cancel'),
		get: operation('domainsV1.get'),
		update: operation('domainsV1.update'),
		updateContacts: operation('domainsV1.updateContacts'),
		recordAdd: operation('domainsV1.recordAdd'),
		recordReplace: operation('domainsV1.recordReplace'),
		recordGet: operation('domainsV1.recordGet'),
		recordReplaceTypeName: operation('domainsV1.recordReplaceTypeName'),
		recordDeleteTypeName: operation('domainsV1.recordDeleteTypeName'),
		recordReplaceType: operation('domainsV1.recordReplaceType'),
		renew: operation('domainsV1.renew'),
		transferIn: operation('domainsV1.transferIn'),
		verifyEmail: operation('domainsV1.verifyEmail'),
	},
	domainsV2: {
		deleteChangeOfRegistrant: operation('domainsV2.deleteChangeOfRegistrant'),
		getChangeOfRegistrant: operation('domainsV2.getChangeOfRegistrant'),
		putNameServers: operation('domainsV2.putNameServers'),
		postTransfer: operation('domainsV2.postTransfer'),
		postTransferInAccept: operation('domainsV2.postTransferInAccept'),
		postTransferInCancel: operation('domainsV2.postTransferInCancel'),
		postTransferInRestart: operation('domainsV2.postTransferInRestart'),
		postTransferInRetry: operation('domainsV2.postTransferInRetry'),
		get: operation('domainsV2.get'),
		getPrivacyForwarding: operation('domainsV2.getPrivacyForwarding'),
		patchPrivacyForwarding: operation('domainsV2.patchPrivacyForwarding'),
		postTransferOut: operation('domainsV2.postTransferOut'),
		postTransferOutAccept: operation('domainsV2.postTransferOutAccept'),
		postTransferOutReject: operation('domainsV2.postTransferOutReject'),
		getActions: operation('domainsV2.getActions'),
		deleteActions: operation('domainsV2.deleteActions'),
		getActionsGet: operation('domainsV2.getActionsGet'),
		domainsForwardsDelete: operation('domainsV2.domainsForwardsDelete'),
		domainsForwardsGet: operation('domainsV2.domainsForwardsGet'),
		domainsForwardsPut: operation('domainsV2.domainsForwardsPut'),
		domainsForwardsPost: operation('domainsV2.domainsForwardsPost'),
		getNotifications: operation('domainsV2.getNotifications'),
		getNotificationsOptIn: operation('domainsV2.getNotificationsOptIn'),
		putNotificationsOptIn: operation('domainsV2.putNotificationsOptIn'),
		getNotificationsSchemas: operation('domainsV2.getNotificationsSchemas'),
		postNotificationsAcknowledge: operation(
			'domainsV2.postNotificationsAcknowledge',
		),
		postRegister: operation('domainsV2.postRegister'),
		getRegisterSchema: operation('domainsV2.getRegisterSchema'),
		postRegisterValidate: operation('domainsV2.postRegisterValidate'),
		getGet: operation('domainsV2.getGet'),
	},
	channels: {
		getChannels: operation('channels.getChannels'),
		getChannelById: operation('channels.getChannelById'),
	},
	customers: {
		customersList: operation('customers.customersList'),
		commerceCustomersCreate: operation('customers.commerceCustomersCreate'),
		commerceCustomersUpdate: operation('customers.commerceCustomersUpdate'),
		fetchCustomer: operation('customers.fetchCustomer'),
	},
	payments: {
		getPaymentRequests: operation('payments.getPaymentRequests'),
		createPaymentRequest: operation('payments.createPaymentRequest'),
		getPaymentRequestById: operation('payments.getPaymentRequestById'),
	},
	orders: { execute: operation('orders.execute') },
	certificates: {
		create: operation('certificates.create'),
		validate: operation('certificates.validate'),
		get: operation('certificates.get'),
		actions: operation('certificates.actions'),
		resend: operation('certificates.resend'),
		addEmail: operation('certificates.addEmail'),
		resendTo: operation('certificates.resendTo'),
		history: operation('certificates.history'),
		removeCallback: operation('certificates.removeCallback'),
		setCallback: operation('certificates.setCallback'),
		cancel: operation('certificates.cancel'),
		download: operation('certificates.download'),
		reissue: operation('certificates.reissue'),
		renew: operation('certificates.renew'),
		revoke: operation('certificates.revoke'),
		siteSeal: operation('certificates.siteSeal'),
		verify: operation('certificates.verify'),
	},
};
