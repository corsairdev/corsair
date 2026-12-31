import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { GandiContext } from '../index';
import type { Route } from '../transport';
import { where } from '../transport';
import { routes } from './routes';
import {
	gandiEndpointInputSchemas as inputs,
	gandiEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Every field name in a schema. */
// A JSON schema can hold anything at any depth.
function names(node: unknown, found = new Set<string>()): Set<string> {
	if (typeof node !== 'object' || !node) return found;
	for (const [key, inner] of Object.entries(node)) {
		if (key === 'properties')
			for (const name of Object.keys(inner)) found.add(name);
		names(inner, found);
	}
	return found;
}

/** Where a value is wrong. A name the schema does not have came from a person and can be personal, so it stays out. */
function place(schema: z.ZodType, path: readonly PropertyKey[]) {
	const known = names(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return path
		.map((part) =>
			typeof part === 'number' || known.has(String(part)) ? String(part) : '…',
		)
		.join('.');
}

/** What is wrong with an argument, without its value. */
function reason(issue: z.core.$ZodIssue | undefined) {
	if (issue?.code !== 'unrecognized_keys')
		return issue?.message ?? 'not accepted';
	// Only what looks like a field name is repeated: a key can also be an address or a phone number.
	const typed = issue.keys.filter((name) => /^[A-Za-z_]\w{0,39}$/.test(name));
	return `there is no such field${typed.length ? `: ${typed.join(', ')}` : ''}`;
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<GandiContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Gandi ${id} input at ${place(inputs[id], issue?.path ?? []) || 'request'}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		// An answer nobody documented is no proof that a change is done.
		if (!output.success) {
			const { riskLevel }: Route = routes[id];
			const at =
				place(outputs[id], output.error.issues[0]?.path ?? []) ||
				'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Gandi ${id} answered in a shape this operation does not know, at ${at}.`
					: `Gandi accepted ${id}, but its reply has a shape this operation does not know, at ${at}.${where(Object(raw).location, [JSON.parse(ctx.key).key])} Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	acme: {
		getPrices: operation('acme.getPrices'),
		quote: operation('acme.quote'),
		listSubscriptions: operation('acme.listSubscriptions'),
		createSubscription: operation('acme.createSubscription'),
		getSubscription: operation('acme.getSubscription'),
		renameSubscription: operation('acme.renameSubscription'),
		deleteSubscription: operation('acme.deleteSubscription'),
		listAccounts: operation('acme.listAccounts'),
		getAccount: operation('acme.getAccount'),
		listDomains: operation('acme.listDomains'),
		updateDomains: operation('acme.updateDomains'),
		getDomain: operation('acme.getDomain'),
	},
	billing: {
		get: operation('billing.get'),
		getForOrganization: operation('billing.getForOrganization'),
		getPrices: operation('billing.getPrices'),
	},
	certificates: {
		previewValidation: operation('certificates.previewValidation'),
		list: operation('certificates.list'),
		create: operation('certificates.create'),
		get: operation('certificates.get'),
		renew: operation('certificates.renew'),
		update: operation('certificates.update'),
		revoke: operation('certificates.revoke'),
		listTags: operation('certificates.listTags'),
		addTag: operation('certificates.addTag'),
		replaceTags: operation('certificates.replaceTags'),
		updateTags: operation('certificates.updateTags'),
		removeTags: operation('certificates.removeTags'),
		getText: operation('certificates.getText'),
		resendValidation: operation('certificates.resendValidation'),
		setValidationMethod: operation('certificates.setValidationMethod'),
		getValidation: operation('certificates.getValidation'),
	},
	certificatePackages: {
		list: operation('certificatePackages.list'),
		get: operation('certificatePackages.get'),
		getIntermediate: operation('certificatePackages.getIntermediate'),
		getIntermediateFile: operation('certificatePackages.getIntermediateFile'),
	},
	comments: {
		get: operation('comments.get'),
		set: operation('comments.set'),
		delete: operation('comments.delete'),
	},
	domains: {
		list: operation('domains.list'),
		register: operation('domains.register'),
		get: operation('domains.get'),
		delete: operation('domains.delete'),
		resetTransferCode: operation('domains.resetTransferCode'),
		setAutorenew: operation('domains.setAutorenew'),
		getClaims: operation('domains.getClaims'),
		acceptClaims: operation('domains.acceptClaims'),
		getOrderStatus: operation('domains.getOrderStatus'),
		getRenewal: operation('domains.getRenewal'),
		renew: operation('domains.renew'),
		getRestore: operation('domains.getRestore'),
		restore: operation('domains.restore'),
		listTags: operation('domains.listTags'),
		addTag: operation('domains.addTag'),
		replaceTags: operation('domains.replaceTags'),
		updateTags: operation('domains.updateTags'),
		removeTags: operation('domains.removeTags'),
		setTransferLock: operation('domains.setTransferLock'),
		resendReachabilityEmail: operation('domains.resendReachabilityEmail'),
		checkAvailability: operation('domains.checkAvailability'),
	},
	domainContacts: {
		get: operation('domainContacts.get'),
		update: operation('domainContacts.update'),
		updateOwner: operation('domainContacts.updateOwner'),
	},
	dnssecKeys: {
		list: operation('dnssecKeys.list'),
		create: operation('dnssecKeys.create'),
		replaceAll: operation('dnssecKeys.replaceAll'),
		delete: operation('dnssecKeys.delete'),
	},
	glueRecords: {
		list: operation('glueRecords.list'),
		create: operation('glueRecords.create'),
		get: operation('glueRecords.get'),
		update: operation('glueRecords.update'),
		delete: operation('glueRecords.delete'),
	},
	nameservers: {
		getLivednsStatus: operation('nameservers.getLivednsStatus'),
		useLivedns: operation('nameservers.useLivedns'),
		get: operation('nameservers.get'),
		replace: operation('nameservers.replace'),
	},
	livednsDnssec: {
		getStatus: operation('livednsDnssec.getStatus'),
		enable: operation('livednsDnssec.enable'),
		disable: operation('livednsDnssec.disable'),
	},
	webRedirects: {
		list: operation('webRedirects.list'),
		create: operation('webRedirects.create'),
		get: operation('webRedirects.get'),
		update: operation('webRedirects.update'),
		delete: operation('webRedirects.delete'),
	},
	domainTransfers: {
		answerOutgoing: operation('domainTransfers.answerOutgoing'),
		start: operation('domainTransfers.start'),
		get: operation('domainTransfers.get'),
		restart: operation('domainTransfers.restart'),
		check: operation('domainTransfers.check'),
		resendApproval: operation('domainTransfers.resendApproval'),
		setCode: operation('domainTransfers.setCode'),
	},
	tlds: { list: operation('tlds.list'), get: operation('tlds.get') },
	domainOwner: {
		getChange: operation('domainOwner.getChange'),
		change: operation('domainOwner.change'),
		resendApproval: operation('domainOwner.resendApproval'),
	},
	linkedZones: {
		listDomains: operation('linkedZones.listDomains'),
		getDomain: operation('linkedZones.getDomain'),
		unlinkDomains: operation('linkedZones.unlinkDomains'),
		listTasks: operation('linkedZones.listTasks'),
		getTask: operation('linkedZones.getTask'),
		list: operation('linkedZones.list'),
		create: operation('linkedZones.create'),
		get: operation('linkedZones.get'),
		deploy: operation('linkedZones.deploy'),
		update: operation('linkedZones.update'),
		delete: operation('linkedZones.delete'),
		linkDomains: operation('linkedZones.linkDomains'),
	},
	dnsZones: {
		list: operation('dnsZones.list'),
		create: operation('dnsZones.create'),
		get: operation('dnsZones.get'),
		setAutomaticSnapshots: operation('dnsZones.setAutomaticSnapshots'),
		getNameservers: operation('dnsZones.getNameservers'),
		getDefaultNameservers: operation('dnsZones.getDefaultNameservers'),
	},
	dnsRecords: {
		list: operation('dnsRecords.list'),
		create: operation('dnsRecords.create'),
		replaceAll: operation('dnsRecords.replaceAll'),
		deleteAll: operation('dnsRecords.deleteAll'),
		listByName: operation('dnsRecords.listByName'),
		createForName: operation('dnsRecords.createForName'),
		replaceByName: operation('dnsRecords.replaceByName'),
		deleteByName: operation('dnsRecords.deleteByName'),
		get: operation('dnsRecords.get'),
		createForType: operation('dnsRecords.createForType'),
		replace: operation('dnsRecords.replace'),
		changeValues: operation('dnsRecords.changeValues'),
		delete: operation('dnsRecords.delete'),
		addVerification: operation('dnsRecords.addVerification'),
		listTypes: operation('dnsRecords.listTypes'),
	},
	zoneKeys: {
		list: operation('zoneKeys.list'),
		create: operation('zoneKeys.create'),
		get: operation('zoneKeys.get'),
		restore: operation('zoneKeys.restore'),
		delete: operation('zoneKeys.delete'),
	},
	secondaryServers: {
		list: operation('secondaryServers.list'),
		add: operation('secondaryServers.add'),
		remove: operation('secondaryServers.remove'),
	},
	tsigKeys: {
		listForDomain: operation('tsigKeys.listForDomain'),
		attach: operation('tsigKeys.attach'),
		detach: operation('tsigKeys.detach'),
		list: operation('tsigKeys.list'),
		create: operation('tsigKeys.create'),
		get: operation('tsigKeys.get'),
	},
	dnsSnapshots: {
		list: operation('dnsSnapshots.list'),
		create: operation('dnsSnapshots.create'),
		get: operation('dnsSnapshots.get'),
		rename: operation('dnsSnapshots.rename'),
		delete: operation('dnsSnapshots.delete'),
	},
	mailDomains: {
		list: operation('mailDomains.list'),
		get: operation('mailDomains.get'),
		validate: operation('mailDomains.validate'),
	},
	mailForwards: {
		list: operation('mailForwards.list'),
		create: operation('mailForwards.create'),
		update: operation('mailForwards.update'),
		delete: operation('mailForwards.delete'),
	},
	mailboxes: {
		list: operation('mailboxes.list'),
		create: operation('mailboxes.create'),
		get: operation('mailboxes.get'),
		update: operation('mailboxes.update'),
		delete: operation('mailboxes.delete'),
		renew: operation('mailboxes.renew'),
	},
	mailSlots: {
		listProducts: operation('mailSlots.listProducts'),
		buy: operation('mailSlots.buy'),
		getUsage: operation('mailSlots.getUsage'),
		list: operation('mailSlots.list'),
		get: operation('mailSlots.get'),
	},
	organizations: {
		getUser: operation('organizations.getUser'),
		list: operation('organizations.list'),
		create: operation('organizations.create'),
		get: operation('organizations.get'),
		update: operation('organizations.update'),
		delete: operation('organizations.delete'),
	},
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		get: operation('customers.get'),
		update: operation('customers.update'),
		delete: operation('customers.delete'),
		release: operation('customers.release'),
	},
	hostingApps: {
		list: operation('hostingApps.list'),
		get: operation('hostingApps.get'),
	},
	hosting: {
		list: operation('hosting.list'),
		create: operation('hosting.create'),
		get: operation('hosting.get'),
		update: operation('hosting.update'),
		delete: operation('hosting.delete'),
		runAction: operation('hosting.runAction'),
		getUsage: operation('hosting.getUsage'),
	},
	hostingSites: {
		list: operation('hostingSites.list'),
		create: operation('hostingSites.create'),
		get: operation('hostingSites.get'),
		update: operation('hostingSites.update'),
		delete: operation('hostingSites.delete'),
		clearCache: operation('hostingSites.clearCache'),
	},
	domainTemplates: {
		list: operation('domainTemplates.list'),
		create: operation('domainTemplates.create'),
		get: operation('domainTemplates.get'),
		apply: operation('domainTemplates.apply'),
		update: operation('domainTemplates.update'),
		delete: operation('domainTemplates.delete'),
		getRun: operation('domainTemplates.getRun'),
	},
};
