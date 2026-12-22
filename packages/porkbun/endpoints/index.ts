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
	const match = /^(https?:\/\/[^:/@?#]*:)([^/@?#]+)(@.*)$/i.exec(field);
	if (!match) return;
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(match[2]!))
			throw new Error('Enter the real callback password in ' + key);
		return;
	}
	Reflect.set(data, key, match[1] + '***' + match[3]);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PorkbunContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Porkbun ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		if (id.startsWith('webhook.'))
			for (const path of ['body.url']) callbackAddress(input.data, path, true);
		// The transport enumerates the validated fields of different operation inputs.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		if (id.startsWith('webhook.'))
			for (const path of ['endpoint.url', 'endpoints.url'])
				callbackAddress(raw, path);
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
	account: {
		ping: operation('account.ping'),
		getIp: operation('account.getIp'),
		getAutoTopUp: operation('account.getAutoTopUp'),
		setAutoTopUp: operation('account.setAutoTopUp'),
		topUp: operation('account.topUp'),
		sendEmailVerification: operation('account.sendEmailVerification'),
		confirmEmailVerification: operation('account.confirmEmailVerification'),
		sendPhoneVerification: operation('account.sendPhoneVerification'),
		confirmPhoneVerification: operation('account.confirmPhoneVerification'),
		getInviteStatus: operation('account.getInviteStatus'),
		getBalance: operation('account.getBalance'),
		listInvoices: operation('account.listInvoices'),
		getInvoice: operation('account.getInvoice'),
		getInvoicePdf: operation('account.getInvoicePdf'),
		fundWithCrypto: operation('account.fundWithCrypto'),
		getCryptoPaymentStatus: operation('account.getCryptoPaymentStatus'),
	},
	pricing: {
		get: operation('pricing.get'),
	},
	domain: {
		checkBulk: operation('domain.checkBulk'),
		check: operation('domain.check'),
		register: operation('domain.register'),
		renew: operation('domain.renew'),
		transfer: operation('domain.transfer'),
		getTransferSetup: operation('domain.getTransferSetup'),
		prepareTransfer: operation('domain.prepareTransfer'),
		startTransfer: operation('domain.startTransfer'),
		cancelTransfer: operation('domain.cancelTransfer'),
		updateTransferCode: operation('domain.updateTransferCode'),
		getTransfer: operation('domain.getTransfer'),
		listTransfers: operation('domain.listTransfers'),
		list: operation('domain.list'),
		get: operation('domain.get'),
		updateAutoRenew: operation('domain.updateAutoRenew'),
		getNameservers: operation('domain.getNameservers'),
		updateNameservers: operation('domain.updateNameservers'),
		getGlue: operation('domain.getGlue'),
		createGlue: operation('domain.createGlue'),
		updateGlue: operation('domain.updateGlue'),
		deleteGlue: operation('domain.deleteGlue'),
		getForwarding: operation('domain.getForwarding'),
		addForwarding: operation('domain.addForwarding'),
		deleteForwarding: operation('domain.deleteForwarding'),
		getContacts: operation('domain.getContacts'),
		updateContacts: operation('domain.updateContacts'),
		getRegistrationRequirements: operation(
			'domain.getRegistrationRequirements',
		),
	},
	dns: {
		listRecords: operation('dns.listRecords'),
		getRecord: operation('dns.getRecord'),
		listByNameType: operation('dns.listByNameType'),
		createRecord: operation('dns.createRecord'),
		updateRecord: operation('dns.updateRecord'),
		updateByNameType: operation('dns.updateByNameType'),
		deleteRecord: operation('dns.deleteRecord'),
		deleteByNameType: operation('dns.deleteByNameType'),
		preflight: operation('dns.preflight'),
		getHistory: operation('dns.getHistory'),
		compareSnapshots: operation('dns.compareSnapshots'),
		restore: operation('dns.restore'),
		importRecords: operation('dns.importRecords'),
		listDnssecRecords: operation('dns.listDnssecRecords'),
		createDnssecRecord: operation('dns.createDnssecRecord'),
		deleteDnssecRecord: operation('dns.deleteDnssecRecord'),
	},
	closeout: {
		search: operation('closeout.search'),
		get: operation('closeout.get'),
		buy: operation('closeout.buy'),
	},
	aftermarket: {
		search: operation('aftermarket.search'),
	},
	hosting: {
		listPlans: operation('hosting.listPlans'),
		create: operation('hosting.create'),
		get: operation('hosting.get'),
		deploy: operation('hosting.deploy'),
		listFiles: operation('hosting.listFiles'),
		getFile: operation('hosting.getFile'),
		deleteFile: operation('hosting.deleteFile'),
		delete: operation('hosting.delete'),
		createDirectory: operation('hosting.createDirectory'),
		uploadWordPressMedia: operation('hosting.uploadWordPressMedia'),
		deleteWordPressCredentials: operation('hosting.deleteWordPressCredentials'),
		updateAutoRenew: operation('hosting.updateAutoRenew'),
		setPhpVersion: operation('hosting.setPhpVersion'),
		setWordPressVersion: operation('hosting.setWordPressVersion'),
		reissueSsl: operation('hosting.reissueSsl'),
		setSearchVisibility: operation('hosting.setSearchVisibility'),
		listBackups: operation('hosting.listBackups'),
		createBackup: operation('hosting.createBackup'),
		deleteBackup: operation('hosting.deleteBackup'),
		restoreBackup: operation('hosting.restoreBackup'),
		getStaging: operation('hosting.getStaging'),
		createStaging: operation('hosting.createStaging'),
		resetStaging: operation('hosting.resetStaging'),
		publishStaging: operation('hosting.publishStaging'),
		deleteStaging: operation('hosting.deleteStaging'),
		setStagingGate: operation('hosting.setStagingGate'),
		setStagingGuard: operation('hosting.setStagingGuard'),
		setStagingEnvironment: operation('hosting.setStagingEnvironment'),
		buildManifest: operation('hosting.buildManifest'),
		publishManifest: operation('hosting.publishManifest'),
	},
	email: {
		listForwards: operation('email.listForwards'),
		addForward: operation('email.addForward'),
		deleteForward: operation('email.deleteForward'),
		listMailboxes: operation('email.listMailboxes'),
		setUpMailbox: operation('email.setUpMailbox'),
		createMailbox: operation('email.createMailbox'),
		renewMailbox: operation('email.renewMailbox'),
		setPassword: operation('email.setPassword'),
	},
	marketplace: {
		list: operation('marketplace.list'),
	},
	webhook: {
		listEventTypes: operation('webhook.listEventTypes'),
		list: operation('webhook.list'),
		get: operation('webhook.get'),
		create: operation('webhook.create'),
		update: operation('webhook.update'),
		sendTest: operation('webhook.sendTest'),
		delete: operation('webhook.delete'),
		listDeliveries: operation('webhook.listDeliveries'),
		getDelivery: operation('webhook.getDelivery'),
		resend: operation('webhook.resend'),
	},
	cloudflare: {
		getConnection: operation('cloudflare.getConnection'),
		getInventory: operation('cloudflare.getInventory'),
		connect: operation('cloudflare.connect'),
		getQueue: operation('cloudflare.getQueue'),
		getStatus: operation('cloudflare.getStatus'),
		retry: operation('cloudflare.retry'),
		rollBack: operation('cloudflare.rollBack'),
		disconnect: operation('cloudflare.disconnect'),
		setProxy: operation('cloudflare.setProxy'),
		listRecords: operation('cloudflare.listRecords'),
		preview: operation('cloudflare.preview'),
		getZone: operation('cloudflare.getZone'),
		getZoneSettings: operation('cloudflare.getZoneSettings'),
		updateZoneSettings: operation('cloudflare.updateZoneSettings'),
		createRecord: operation('cloudflare.createRecord'),
		updateRecord: operation('cloudflare.updateRecord'),
		deleteRecord: operation('cloudflare.deleteRecord'),
	},
	linkinbio: {
		get: operation('linkinbio.get'),
		create: operation('linkinbio.create'),
		updateProfile: operation('linkinbio.updateProfile'),
		addLink: operation('linkinbio.addLink'),
		updateLink: operation('linkinbio.updateLink'),
		deleteLink: operation('linkinbio.deleteLink'),
		reorderLinks: operation('linkinbio.reorderLinks'),
		updateSocials: operation('linkinbio.updateSocials'),
		updateAppearance: operation('linkinbio.updateAppearance'),
		updateSettings: operation('linkinbio.updateSettings'),
		addScheduledLink: operation('linkinbio.addScheduledLink'),
		setLinkVisibility: operation('linkinbio.setLinkVisibility'),
	},
	ans: {
		register: operation('ans.register'),
		advance: operation('ans.advance'),
		list: operation('ans.list'),
		get: operation('ans.get'),
		check: operation('ans.check'),
		revoke: operation('ans.revoke'),
		enableDnssec: operation('ans.enableDnssec'),
		search: operation('ans.search'),
		rotateIdentity: operation('ans.rotateIdentity'),
		listCertificates: operation('ans.listCertificates'),
	},
};
