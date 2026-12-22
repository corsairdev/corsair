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

// Only visit callback fields on the operations that own them. Other URLs are customer content.
function callbackAddress(data: unknown, path: string, writing = false): void {
	if (Array.isArray(data)) {
		for (const item of data) callbackAddress(item, path, writing);
		return;
	}
	if (!data || typeof data !== 'object') return;
	const [key, ...rest] = path.split('.');
	if (!key || !Object.hasOwn(data, key)) return;
	// Only string leaves at the configured path are callback URLs.
	const field: unknown = Reflect.get(data, key);
	if (rest.length) {
		callbackAddress(field, rest.join('.'), writing);
		return;
	}
	if (typeof field !== 'string') return;
	// Limit credential parsing to the authority. Keep path and query bytes intact.
	const scheme = /^https?:\/\//i.exec(field);
	if (!scheme) return;
	const start = scheme[0].length;
	const authority = /^[^/?#]*/.exec(field.slice(start))![0];
	const end = authority.lastIndexOf('@');
	const colon = authority.indexOf(':');
	if (colon < 0 || end <= colon + 1) return;
	const password = authority.slice(colon + 1, end);
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(password))
			throw new Error('Enter the real callback password in ' + key);
		return;
	}
	Reflect.set(
		data,
		key,
		field.slice(0, start + colon + 1) + '***' + field.slice(start + end),
	);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<GoDaddyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid GoDaddy ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		if (id.startsWith('payments.') || id.startsWith('certificates.'))
			for (const path of ['body.callbackConfig.url', 'callbackUrl'])
				callbackAddress(input.data, path, true);
		// The transport enumerates the validated fields of different operation inputs.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		if (id.startsWith('payments.') || id.startsWith('certificates.'))
			for (const path of [
				'callbackConfig.url',
				'callbackUrl',
				'items.callbackConfig.url',
			])
				callbackAddress(raw, path);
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
	domains: {
		suggest: operation('domains.suggest'),
		checkAvailability: operation('domains.checkAvailability'),
		checkBulkAvailability: operation('domains.checkBulkAvailability'),
		list: operation('domains.list'),
		get: operation('domains.get'),
		updateNameservers: operation('domains.updateNameservers'),
		setAutoRenew: operation('domains.setAutoRenew'),
		setTransferLock: operation('domains.setTransferLock'),
	},
	registrations: {
		quote: operation('registrations.quote'),
		create: operation('registrations.create'),
		get: operation('registrations.get'),
	},
	profileSchemas: { get: operation('profileSchemas.get') },
	renewals: {
		quote: operation('renewals.quote'),
		create: operation('renewals.create'),
		get: operation('renewals.get'),
	},
	zones: {
		listRecords: operation('zones.listRecords'),
		createRecord: operation('zones.createRecord'),
		replaceRecord: operation('zones.replaceRecord'),
		deleteRecord: operation('zones.deleteRecord'),
	},
	operations: { get: operation('operations.get') },
	domainsV1: {
		list: operation('domainsV1.list'),
		getAgreement: operation('domainsV1.getAgreement'),
		checkAvailability: operation('domainsV1.checkAvailability'),
		checkBulkAvailability: operation('domainsV1.checkBulkAvailability'),
		validateContacts: operation('domainsV1.validateContacts'),
		purchase: operation('domainsV1.purchase'),
		getPurchaseSchema: operation('domainsV1.getPurchaseSchema'),
		validatePurchase: operation('domainsV1.validatePurchase'),
		suggest: operation('domainsV1.suggest'),
		listTlds: operation('domainsV1.listTlds'),
		cancel: operation('domainsV1.cancel'),
		get: operation('domainsV1.get'),
		update: operation('domainsV1.update'),
		updateContacts: operation('domainsV1.updateContacts'),
		addRecords: operation('domainsV1.addRecords'),
		replaceRecords: operation('domainsV1.replaceRecords'),
		listRecords: operation('domainsV1.listRecords'),
		replaceRecordsByName: operation('domainsV1.replaceRecordsByName'),
		deleteRecordsByName: operation('domainsV1.deleteRecordsByName'),
		replaceRecordsByType: operation('domainsV1.replaceRecordsByType'),
		renew: operation('domainsV1.renew'),
		transferIn: operation('domainsV1.transferIn'),
		verifyEmail: operation('domainsV1.verifyEmail'),
	},
	domainsV2: {
		cancelRegistrantChange: operation('domainsV2.cancelRegistrantChange'),
		getRegistrantChange: operation('domainsV2.getRegistrantChange'),
		replaceNameservers: operation('domainsV2.replaceNameservers'),
		requestTransfer: operation('domainsV2.requestTransfer'),
		acceptTransferIn: operation('domainsV2.acceptTransferIn'),
		cancelTransferIn: operation('domainsV2.cancelTransferIn'),
		restartTransferIn: operation('domainsV2.restartTransferIn'),
		retryTransferIn: operation('domainsV2.retryTransferIn'),
		get: operation('domainsV2.get'),
		getPrivacyForwarding: operation('domainsV2.getPrivacyForwarding'),
		updatePrivacyForwarding: operation('domainsV2.updatePrivacyForwarding'),
		transferOut: operation('domainsV2.transferOut'),
		acceptTransferOut: operation('domainsV2.acceptTransferOut'),
		rejectTransferOut: operation('domainsV2.rejectTransferOut'),
		listActions: operation('domainsV2.listActions'),
		cancelAction: operation('domainsV2.cancelAction'),
		getAction: operation('domainsV2.getAction'),
		deleteForwarding: operation('domainsV2.deleteForwarding'),
		getForwarding: operation('domainsV2.getForwarding'),
		replaceForwarding: operation('domainsV2.replaceForwarding'),
		createForwarding: operation('domainsV2.createForwarding'),
		listNotifications: operation('domainsV2.listNotifications'),
		getNotificationPreferences: operation(
			'domainsV2.getNotificationPreferences',
		),
		setNotificationPreferences: operation(
			'domainsV2.setNotificationPreferences',
		),
		getNotificationSchema: operation('domainsV2.getNotificationSchema'),
		acknowledgeNotification: operation('domainsV2.acknowledgeNotification'),
		register: operation('domainsV2.register'),
		getRegistrationSchema: operation('domainsV2.getRegistrationSchema'),
		validateRegistration: operation('domainsV2.validateRegistration'),
		getUsage: operation('domainsV2.getUsage'),
	},
	channels: {
		list: operation('channels.list'),
		get: operation('channels.get'),
	},
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		update: operation('customers.update'),
		get: operation('customers.get'),
	},
	payments: {
		list: operation('payments.list'),
		create: operation('payments.create'),
		get: operation('payments.get'),
	},
	orders: { execute: operation('orders.execute') },
	certificates: {
		create: operation('certificates.create'),
		validate: operation('certificates.validate'),
		get: operation('certificates.get'),
		listActions: operation('certificates.listActions'),
		resendEmail: operation('certificates.resendEmail'),
		addEmail: operation('certificates.addEmail'),
		resendToAddress: operation('certificates.resendToAddress'),
		getEmailHistory: operation('certificates.getEmailHistory'),
		removeCallback: operation('certificates.removeCallback'),
		setCallback: operation('certificates.setCallback'),
		cancel: operation('certificates.cancel'),
		download: operation('certificates.download'),
		reissue: operation('certificates.reissue'),
		renew: operation('certificates.renew'),
		revoke: operation('certificates.revoke'),
		getSiteSeal: operation('certificates.getSiteSeal'),
		verifyDomainControl: operation('certificates.verifyDomainControl'),
	},
	shoppers: {
		getCustomerId: operation('shoppers.getCustomerId'),
	},
};
