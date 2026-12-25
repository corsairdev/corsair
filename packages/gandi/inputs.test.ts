import type { z } from 'zod';
import { gandiEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	// Each operation has a schema of its own; here they are read as plain ones.
	(inputs[id] as z.ZodType).safeParse(value).success;
const at = { fqdn: 'example.com' };
const one = { ...at, rrset_name: '@', rrset_type: 'A' };
const contact = {
	given: 'Alice',
	family: 'Doe',
	email: 'alice@example.org',
	streetaddr: '5 rue neuve',
	country: 'FR',
	type: 'individual',
};
const subscription = {
	sharing_id: 'a',
	name: 'a',
	provider: 'sectigo',
	validation_type: 'dv',
	grid: 'A',
	currency: 'EUR',
	country: 'FR',
	domains: ['a.com'],
};

test.each([
	['dnsRecords.replace', { ...one, rrset_values: ['192.0.2.1'] }],
	// The same record with a value, so the refusal below is about the empty list.
	[
		'dnsRecords.replaceAll',
		{
			...at,
			items: [
				{ rrset_name: 'www', rrset_type: 'A', rrset_values: ['192.0.2.1'] },
			],
		},
	],
	['dnsRecords.changeValues', { ...one, add_rrset_values: ['192.0.2.1'] }],
	['domains.register', { ...at, owner: contact, duration: 1 }],
	['domains.updateTags', { domain: 'a.com', add: ['a'], remove: [] }],
	// The way to take the last alias away.
	['mailboxes.update', { email: 'a@example.com', aliases: [] }],
	['secondaryServers.add', { ...at, ip: '2001:db8::1' }],
	[
		'mailSlots.buy',
		{ config_name: 'standard', duration_month: 12, quantity: 1 },
	],
	['acme.listSubscriptions', { sharing_id: 'a' }],
	['acme.createSubscription', { ...subscription, duration: 1 }],
	['linkedZones.linkDomains', { zone_id: 'a', domains: ['a.com'] }],
	[
		'dnsRecords.addVerification',
		{ ...one, rrset_type: 'TXT', rrset_values: ['a'] },
	],
	['hosting.update', { instance_id: 'a', storage_additional_size: 5 }],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	// An empty list would wipe the zone, the record or the servers.
	['dnsRecords.replaceAll', { ...at, items: [] }],
	[
		'dnsRecords.replaceAll',
		{
			...at,
			items: [{ rrset_name: 'www', rrset_type: 'A', rrset_values: [] }],
		},
	],
	['dnsRecords.replaceByName', { ...at, rrset_name: 'www', items: [] }],
	['dnsRecords.replace', { ...one, rrset_values: [] }],
	['dnsRecords.replace', { ...one, rrset_type: 'a', rrset_values: ['1'] }],
	['dnsRecords.changeValues', one],
	[
		'dnsRecords.changeValues',
		{ ...one, add_rrset_values: ['a'], remove_rrset_values: ['a'] },
	],
	['dnsRecords.create', { ...one, rrset_values: ['1'], rrset_ttl: 60 }],
	['nameservers.replace', { domain: 'a.com', nameservers: [] }],
	['dnssecKeys.replaceAll', { domain: 'a.com', keys: [] }],
	['glueRecords.update', { domain: 'a.com', name: 'ns1', ips: ['ns1'] }],
	['domains.replaceTags', { domain: 'a.com', tags: [] }],
	['domains.updateTags', { domain: 'a.com', add: [], remove: [] }],
	['domains.register', { ...at, owner: { ...contact, email: undefined } }],
	['domains.register', { ...at, owner: contact, duration: 11 }],
	['domains.get', { domain: 'a.com/renew' }],
	['certificates.create', { package: 'a' }],
	['certificates.create', { package: 'a', cn: 'a.com', csr: 'b' }],
	['certificates.update', { id: 'a', dry_run: true }],
	[
		'linkedZones.create',
		{
			name: 'a',
			record_text: 'a',
			record_list: [{ name: 'a', type: 'A', ttl: 300, values: ['1'] }],
		},
	],
	['mailForwards.update', { source: 'a@example.com', destinations: [] }],
	[
		'mailSlots.buy',
		{ config_name: 'standard', duration_month: 12, quantity: 0 },
	],
	[
		'mailSlots.buy',
		{ config_name: 'standard', duration_month: 6, quantity: 1 },
	],
	['mailboxes.update', { email: 'a@example.com' }],
	[
		'mailboxes.update',
		{
			email: 'a@example.com',
			responder: {
				activated: true,
				starts_at: '2027-02-02T00:00:00Z',
				ends_at: '2027-02-01T00:00:00Z',
			},
		},
	],
	['organizations.update', { org_id: 'a' }],
	['customers.update', { org_id: 'a', id: 'b', sync_contact_email: 'always' }],
	[
		'webRedirects.update',
		{ domain: 'a.com', host: 'www.a.com', override: true },
	],
	['zoneKeys.create', { ...at, flags: 1 }],
	['linkedZones.update', { zone_id: 'a', record_list: [] }],
	['linkedZones.linkDomains', { zone_id: 'a', domains: [] }],
	['linkedZones.unlinkDomains', { domains: [] }],
	['dnsRecords.addVerification', { ...one, rrset_values: ['192.0.2.1'] }],
	['hosting.update', { instance_id: 'a', storage_additional_size: -5 }],
	['acme.createSubscription', { ...subscription, duration: 0 }],
	// Gandi does not say what these do.
	['domains.register', { ...at, owner: contact, price: 12 }],
	['domainTransfers.start', { ...at, owner: contact, change_owner: true }],
	['domains.setAutorenew', { domain: 'a.com', enabled: true, org_id: 'a' }],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
