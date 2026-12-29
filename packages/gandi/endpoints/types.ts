import { z } from 'zod';

/** One part of a path: refuses what would leave the part or is encoded already, such as a slash, ".." or %2F. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|\[set\]|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** The reply of a change that may also stay blank. It has to carry one of the names the API documents. */
const told = <S extends z.ZodRawShape>(shape: S) =>
	z
		.looseObject(shape)
		.refine(
			(value) => Object.keys(shape).some((name) => name in value),
			'Not a documented reply',
		);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const DAY_TIME = z.iso.datetime({ offset: true });
/** True when at least one field beside the names in the path has a value. */
const changes = (value: object, path: readonly string[]) =>
	Object.entries(value).some(
		([name, one]) =>
			![...path, 'sharing_id', 'dry_run'].includes(name) && one !== undefined,
	);
const ANY = 'Give at least one value to change';
const recordType = () =>
	z.enum([
		'A',
		'AAAA',
		'ALIAS',
		'CAA',
		'CDS',
		'CNAME',
		'DNAME',
		'DS',
		'HTTPS',
		'KEY',
		'LOC',
		'MX',
		'NAPTR',
		'NS',
		'OPENPGPKEY',
		'PTR',
		'RP',
		'SOA',
		'SPF',
		'SRV',
		'SSHFP',
		'SVCB',
		'TLSA',
		'TXT',
		'WKS',
	]);
/** One page of a list, with the number of rows on all pages when Gandi says it. */
const counted = <T extends z.ZodType>(items: T) =>
	z.object({ items, total: z.number().nullable() });

const domainsDomainContactCreateInput = z.strictObject({
	brand_number: z.string().min(1).optional(),
	city: z.string().min(1).optional(),
	country: z.string().min(1).describe('Two-letter country code, such as FR'),
	data_obfuscated: z
		.boolean()
		.optional()
		.describe(
			'Hide the details in the public WHOIS. Gandi hides them if you leave it out',
		),
	email: z.email(),
	extra_parameters: map
		.optional()
		.describe('More values that some domain endings need. tlds.get shows them'),
	fax: z.string().min(1).optional(),
	jo_announce_number: z.string().min(1).optional(),
	jo_announce_page: z.string().min(1).optional(),
	jo_declaration_date: z.string().min(1).optional(),
	jo_publication_date: z.string().min(1).optional(),
	mail_obfuscated: z
		.boolean()
		.optional()
		.describe('Hide the email address in the public WHOIS'),
	mobile: z.string().min(1).optional(),
	phone: z.string().min(1).optional(),
	siren: z.string().min(1).optional(),
	state: z
		.string()
		.min(1)
		.optional()
		.describe('State or region as ISO 3166-2 code, such as FR-IDF'),
	streetaddr: z.string().min(1).describe('Street and number'),
	zip: z.string().min(1).optional().describe('Postal code'),
	family: z.string().min(1).describe('Last name'),
	given: z.string().min(1).describe('First name'),
	orgname: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Legal name of the company, association or public body. Not for an individual',
		),
	type: z.enum(['individual', 'company', 'association', 'publicbody']),
	lang: z.enum(['en', 'es', 'fr', 'ja', 'zh-hans', 'zh-hant']).optional(),
});
const domainsDnsKeyCreateInput = z.strictObject({
	algorithm: z.number().int().min(0).max(255).describe('Algorithm'),
	public_key: z.string().min(1).describe('Public Key'),
	type: z.enum(['none', 'zsk', 'ksk']).describe('Key Type'),
});
const domainsContactChangeOwnerInput = z.strictObject({
	brand_number: z.string().min(1).optional(),
	city: z.string().min(1).optional(),
	country: z.string().min(1).describe('Two-letter country code, such as FR'),
	data_obfuscated: z
		.boolean()
		.optional()
		.describe(
			'Hide the details in the public WHOIS. Gandi hides them if you leave it out',
		),
	email: z.email(),
	extra_parameters: map
		.optional()
		.describe('More values that some domain endings need. tlds.get shows them'),
	fax: z.string().min(1).optional(),
	jo_announce_number: z.string().min(1).optional(),
	jo_announce_page: z.string().min(1).optional(),
	jo_declaration_date: z.string().min(1).optional(),
	jo_publication_date: z.string().min(1).optional(),
	mail_obfuscated: z
		.boolean()
		.optional()
		.describe('Hide the email address in the public WHOIS'),
	mobile: z.string().min(1).optional(),
	phone: z.string().min(1).optional(),
	siren: z.string().min(1).optional(),
	state: z
		.string()
		.min(1)
		.optional()
		.describe('State or region as ISO 3166-2 code, such as FR-IDF'),
	streetaddr: z.string().min(1).describe('Street and number'),
	zip: z.string().min(1).optional().describe('Postal code'),
	family: z.string().min(1).describe('Last name'),
	given: z.string().min(1).describe('First name'),
	lang: z.enum(['en', 'es', 'fr', 'ja', 'zh-hans', 'zh-hant']).optional(),
	icann_contract_accept: z
		.boolean()
		.optional()
		.describe(
			'The contact allows Gandi to confirm the change of its details in its name. Gandi needs true to change the email address. Set it only if the contact agrees',
		),
	orgname: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Legal name of the company, association or public body. Not for an individual',
		),
	type: z.enum([
		'individual',
		'company',
		'association',
		'publicbody',
		'reseller',
	]),
});
const dnsRecordInput = z.strictObject({
	rrset_ttl: z
		.number()
		.int()
		.min(300)
		.max(2592000)
		.optional()
		.describe(
			'The time in seconds that DNS resolvers should cache this record',
		),
	rrset_values: z
		.array(z.string().min(1))
		.min(1)
		.describe('A list of values for this record'),
	rrset_type: z.enum([
		'A',
		'AAAA',
		'ALIAS',
		'CAA',
		'CDS',
		'CNAME',
		'DNAME',
		'DS',
		'HTTPS',
		'KEY',
		'LOC',
		'MX',
		'NAPTR',
		'NS',
		'OPENPGPKEY',
		'PTR',
		'RP',
		'SOA',
		'SPF',
		'SRV',
		'SSHFP',
		'SVCB',
		'TLSA',
		'TXT',
		'WKS',
	]),
	rrset_name: z.string().min(1).describe('Name of the record'),
});
const dnsRecordWithTypeInput = z.strictObject({
	rrset_ttl: z
		.number()
		.int()
		.min(300)
		.max(2592000)
		.optional()
		.describe(
			'The time in seconds that DNS resolvers should cache this record',
		),
	rrset_values: z
		.array(z.string().min(1))
		.min(1)
		.describe('A list of values for this record'),
	rrset_type: z.enum([
		'A',
		'AAAA',
		'ALIAS',
		'CAA',
		'CDS',
		'CNAME',
		'DNAME',
		'DS',
		'HTTPS',
		'KEY',
		'LOC',
		'MX',
		'NAPTR',
		'NS',
		'OPENPGPKEY',
		'PTR',
		'RP',
		'SOA',
		'SPF',
		'SRV',
		'SSHFP',
		'SVCB',
		'TLSA',
		'TXT',
		'WKS',
	]),
});
const mailboxMailboxAutorenewInput = z.strictObject({
	activated: z
		.boolean()
		.describe('Specify true to enable autorenew, false to disable it.'),
	duration: z
		.union([z.literal(1), z.literal(12)])
		.describe('Duration for autorenew in month(s).'),
});
const mailboxResponderInput = z.strictObject({
	activated: z
		.boolean()
		.describe('default false / true is the responder is activated'),
	message: z.string().min(1).optional().describe('responder message'),
	starts_at: DAY_TIME.optional().describe('responder start date'),
	ends_at: DAY_TIME.optional().describe('responder end date'),
});
const simplehostingApplicationBaseInput = z.strictObject({
	name: z.string().min(1),
	parameters: map.optional(),
});
const simplehostingInstanceDomainDomainContactCreateInput = z.strictObject({
	brand_number: z.string().min(1).optional(),
	city: z.string().min(1).optional(),
	country: z.string().min(1).describe('Two-letter country code, such as FR'),
	data_obfuscated: z
		.boolean()
		.optional()
		.describe(
			'Hide the details in the public WHOIS. Gandi hides them if you leave it out',
		),
	email: z.email(),
	extra_parameters: map
		.optional()
		.describe('More values that some domain endings need. tlds.get shows them'),
	fax: z.string().min(1).optional(),
	jo_announce_number: z.string().min(1).optional(),
	jo_announce_page: z.string().min(1).optional(),
	jo_declaration_date: z.string().min(1).optional(),
	jo_publication_date: z.string().min(1).optional(),
	mail_obfuscated: z
		.boolean()
		.optional()
		.describe('Hide the email address in the public WHOIS'),
	mobile: z.string().min(1).optional(),
	phone: z.string().min(1).optional(),
	siren: z.string().min(1).optional(),
	state: z
		.string()
		.min(1)
		.optional()
		.describe('State or region as ISO 3166-2 code, such as FR-IDF'),
	streetaddr: z.string().min(1).describe('Street and number'),
	zip: z.string().min(1).optional().describe('Postal code'),
	family: z.string().min(1).describe('Last name'),
	given: z.string().min(1).describe('First name'),
	orgname: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Legal name of the company, association or public body. Not for an individual',
		),
	type: z.enum(['individual', 'company', 'association', 'publicbody']),
	lang: z.enum(['en', 'es', 'fr', 'ja', 'zh-hans', 'zh-hant']).optional(),
});
const templatePayloadInput = z.strictObject({
	'domain:nameservers': z
		.strictObject({
			addresses: z
				.array(z.string().min(1))
				.describe(
					'List of nameserver hosts. Leave it empty when you set the service to livedns.',
				),
			service: z
				.enum(['custom', 'livedns'])
				.describe(
					"Type of nameserver service to use. livedns will automatically configure your name servers to Gandi's LiveDNS nameservers. custom lets you specify your own nameservers.",
				),
		})
		.optional()
		.describe(
			'This namespace defines the nameservers that must be set on a domain.',
		),
	'dns:records': z
		.strictObject({
			default: z
				.boolean()
				.optional()
				.describe("When set to true, use Gandi's default DNS records."),
			records: z
				.array(
					z.strictObject({
						name: z
							.string()
							.max(255)
							.regex(/^(?:(?!-)[-_*@a-zA-Z0-9]{1,63}(?<!-)(\.|$))*(?<!\.)$/),
						ttl: z.number().int().min(300).max(2592000).optional(),
						type: z.enum([
							'A',
							'AAAA',
							'ALIAS',
							'CAA',
							'CDS',
							'CNAME',
							'DNAME',
							'DS',
							'HTTPS',
							'KEY',
							'LOC',
							'MX',
							'NAPTR',
							'NS',
							'OPENPGPKEY',
							'PTR',
							'RP',
							'SOA',
							'SPF',
							'SRV',
							'SSHFP',
							'SVCB',
							'TLSA',
							'TXT',
							'WKS',
						]),
						values: z.array(z.string().min(1)).min(1),
					}),
				)
				.min(1)
				.optional(),
		})
		.optional()
		.describe(
			"This namespace defines the DNS records that will be set on a domain. It is only usefull when the domain is using LiveDNS. Even though it is not required, it's best to combine it with the domain:namservers namespace and set its service to livedns. Both properties default and record are mutually exclusive and you must set one and one only.",
		),
	'domain:mailboxes': z
		.strictObject({
			values: z
				.array(z.strictObject({ login: z.string().min(1) }))
				.min(1)
				.max(2),
		})
		.optional()
		.describe(
			"This namespace defines, at most, 2 mailboxes that will be added to the domain if they don't already exist.",
		),
	'domain:webredirs': z
		.strictObject({
			values: z
				.array(
					z.strictObject({
						host: z.string().min(1).optional(),
						override: z.boolean().optional(),
						protocol: z.enum(['http', 'https', 'httpsonly']).optional(),
						type: z.enum(['cloak', 'http301', 'http302']),
						url: z.url({ protocol: /^https?$/ }),
					}),
				)
				.min(1),
		})
		.optional()
		.describe('This namespace defines web redirection to add to the a domain.'),
});
const billingPrepaidInfosReply = z.looseObject({
	amount: count.nullish(),
	currency: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	warning_threshold: count.nullish(),
});
const billingAccountInfosReply = z.looseObject({
	annual_balance: count.nullish(),
	grid: text.nullish(),
	outstanding_amount: count.nullish(),
	prepaid: billingPrepaidInfosReply.nullish(),
	prepaid_monthly_invoice: flag.nullish(),
});
const billingProductTaxReply = z.looseObject({
	name: text.nullish(),
	name_label: text.nullish(),
	rate: count.nullish(),
	type: text.nullish(),
});
const billingProductPhaseReply = z.looseObject({
	ends_at: text.nullish(),
	starts_at: text.nullish(),
	name: text.nullish(),
});
const billingFeatureReply = z.looseObject({
	name: text.nullish(),
	name_label: text.nullish(),
	type: text.nullish(),
	value: text.nullish(),
	value_label: text.nullish(),
});
const billingPriceOptionReply = z.looseObject({
	addresses: text.nullish(),
	addresses_label: text.nullish(),
	commitment: flag.nullish(),
	cores: count.nullish(),
	duration_change: text.nullish(),
	duration_change_label: text.nullish(),
	extension: text.nullish(),
	force_registration_display: flag.nullish(),
	memory: count.nullish(),
	name_label: text.nullish(),
	offer: text.nullish(),
	offer_label: text.nullish(),
	phase: text.nullish(),
	sgc: flag.nullish(),
	sgc_label: text.nullish(),
	size: text.nullish(),
	size_label: text.nullish(),
	trial: flag.nullish(),
	value: text.nullish(),
	warranty: text.nullish(),
	warranty_label: text.nullish(),
});
const billingPriceReply = z.looseObject({
	discount: flag.nullish(),
	duration_unit: text.nullish(),
	features: z.array(billingFeatureReply).nullish(),
	max_duration: count.nullish(),
	min_duration: count.nullish(),
	normal_price_after_taxes: count.nullish(),
	normal_price_before_taxes: count.nullish(),
	options: billingPriceOptionReply.nullish(),
	price_after_taxes: count.nullish(),
	price_before_taxes: count.nullish(),
	type: text.nullish(),
});
const billingProductReply = z.looseObject({
	name: text.nullish(),
	phases: z.array(billingProductPhaseReply).nullish(),
	process: text.nullish(),
	status: text.nullish(),
	taxes: z.array(billingProductTaxReply).nullish(),
	prices: z.array(billingPriceReply).nullish(),
});
const certCertInfoReply = z.looseObject({
	altnames: z.array(text).nullish(),
	altnames_unicode: z.array(text).nullish(),
	assumed_name: text.nullish(),
	business_category: text.nullish(),
	card_pay_trustlogo: flag.nullish(),
	cert: text.nullish(),
	cn: text.nullish(),
	cn_unicode: text.nullish(),
	contact: z
		.looseObject({
			city: text.nullish(),
			country: text.nullish(),
			email: text.nullish(),
			family: text.nullish(),
			given: text.nullish(),
			orgname: text.nullish(),
			state: text.nullish(),
			streetaddr: text.nullish(),
			zip: text.nullish(),
		})
		.nullish(),
	csr: text.nullish(),
	dates: z
		.looseObject({
			created_at: text.nullish(),
			ends_at: text.nullish(),
			started_at: text.nullish(),
			subscription_ends_at: text.nullish(),
			updated_at: text.nullish(),
		})
		.nullish(),
	dcv_method: text.nullish(),
	error_msg: text.nullish(),
	href: text.nullish(),
	ida: z
		.looseObject({
			email: text.nullish(),
			fax: text.nullish(),
			tel: text.nullish(),
		})
		.nullish(),
	intermediate: text.nullish(),
	joi: z
		.looseObject({
			country: text.nullish(),
			locality: text.nullish(),
			state: text.nullish(),
		})
		.nullish(),
	middleman: z
		.looseObject({
			city: text.nullish(),
			country: text.nullish(),
			email: text.nullish(),
			family: text.nullish(),
			given: text.nullish(),
			orgname: text.nullish(),
			state: text.nullish(),
			streetaddr: text.nullish(),
			zip: text.nullish(),
		})
		.nullish(),
	owner: text.nullish(),
	package: z
		.looseObject({
			href: text.nullish(),
			max_domains: count.nullish(),
			name: text.nullish(),
			name_label: text.nullish(),
			type: text.nullish(),
			type_label: text.nullish(),
			wildcard: flag.nullish(),
		})
		.nullish(),
	reissuable: flag.nullish(),
	renewable: flag.nullish(),
	sha_version: count.nullish(),
	sharing_id: text.nullish(),
	software: count.nullish(),
	state: text.nullish(),
	state_detail: text.nullish(),
	status: text.nullish(),
	step_nb: count.nullish(),
	stored: flag.nullish(),
	tags: z.array(text).nullish(),
	trustlogo: flag.nullish(),
	trustlogo_token: map.nullish(),
	id: text.nullish(),
	provider: text.nullish(),
});
const certPackageInfoReply = z.looseObject({
	category: z.looseObject({ name: text.nullish() }).nullish(),
	href: text.nullish(),
	max_domains: count.nullish(),
	min_domains: count.nullish(),
	name: text.nullish(),
	sgc: flag.nullish(),
	trustlogo: flag.nullish(),
	warranty: count.nullish(),
	wildcard: flag.nullish(),
	provider: text.nullish(),
});
const noteNoteContactReply = z.looseObject({
	sharing_id: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
});
const domainsDomainDatesReply = z.looseObject({
	created_at: text.nullish(),
	deletes_at: text.nullish(),
	hold_begins_at: text.nullish(),
	hold_ends_at: text.nullish(),
	pending_delete_ends_at: text.nullish(),
	registry_created_at: text.nullish(),
	registry_ends_at: text.nullish(),
	renew_begins_at: text.nullish(),
	restore_ends_at: text.nullish(),
	updated_at: text.nullish(),
	authinfo_expires_at: text.nullish(),
});
const domainsDomainContactsReply = z.looseObject({
	owner: z
		.looseObject({
			brand_number: text.nullish(),
			city: text.nullish(),
			country: text.nullish(),
			data_obfuscated: flag.nullish(),
			email: text.nullish(),
			extra_parameters: map.nullish(),
			fax: text.nullish(),
			jo_announce_number: text.nullish(),
			jo_announce_page: text.nullish(),
			jo_declaration_date: text.nullish(),
			jo_publication_date: text.nullish(),
			mail_obfuscated: flag.nullish(),
			mobile: text.nullish(),
			phone: text.nullish(),
			siren: text.nullish(),
			state: text.nullish(),
			streetaddr: text.nullish(),
			zip: text.nullish(),
			reachability: text.nullish(),
			sharing_id: text.nullish(),
			family: text.nullish(),
			given: text.nullish(),
			orgname: text.nullish(),
			type: text.nullish(),
		})
		.nullish(),
	admin: z
		.looseObject({
			brand_number: text.nullish(),
			city: text.nullish(),
			country: text.nullish(),
			data_obfuscated: flag.nullish(),
			email: text.nullish(),
			extra_parameters: map.nullish(),
			fax: text.nullish(),
			jo_announce_number: text.nullish(),
			jo_announce_page: text.nullish(),
			jo_declaration_date: text.nullish(),
			jo_publication_date: text.nullish(),
			mail_obfuscated: flag.nullish(),
			mobile: text.nullish(),
			phone: text.nullish(),
			siren: text.nullish(),
			state: text.nullish(),
			streetaddr: text.nullish(),
			zip: text.nullish(),
			reachability: text.nullish(),
			sharing_id: text.nullish(),
			family: text.nullish(),
			given: text.nullish(),
			orgname: text.nullish(),
			type: text.nullish(),
			same_as_owner: flag.nullish(),
		})
		.nullish(),
	tech: z
		.looseObject({
			brand_number: text.nullish(),
			city: text.nullish(),
			country: text.nullish(),
			data_obfuscated: flag.nullish(),
			email: text.nullish(),
			extra_parameters: map.nullish(),
			fax: text.nullish(),
			jo_announce_number: text.nullish(),
			jo_announce_page: text.nullish(),
			jo_declaration_date: text.nullish(),
			jo_publication_date: text.nullish(),
			mail_obfuscated: flag.nullish(),
			mobile: text.nullish(),
			phone: text.nullish(),
			siren: text.nullish(),
			state: text.nullish(),
			streetaddr: text.nullish(),
			zip: text.nullish(),
			reachability: text.nullish(),
			sharing_id: text.nullish(),
			family: text.nullish(),
			given: text.nullish(),
			orgname: text.nullish(),
			type: text.nullish(),
			same_as_owner: flag.nullish(),
		})
		.nullish(),
	bill: z
		.looseObject({
			brand_number: text.nullish(),
			city: text.nullish(),
			country: text.nullish(),
			data_obfuscated: flag.nullish(),
			email: text.nullish(),
			extra_parameters: map.nullish(),
			fax: text.nullish(),
			jo_announce_number: text.nullish(),
			jo_announce_page: text.nullish(),
			jo_declaration_date: text.nullish(),
			jo_publication_date: text.nullish(),
			mail_obfuscated: flag.nullish(),
			mobile: text.nullish(),
			phone: text.nullish(),
			siren: text.nullish(),
			state: text.nullish(),
			streetaddr: text.nullish(),
			zip: text.nullish(),
			reachability: text.nullish(),
			sharing_id: text.nullish(),
			family: text.nullish(),
			given: text.nullish(),
			orgname: text.nullish(),
			type: text.nullish(),
			same_as_owner: flag.nullish(),
		})
		.nullish(),
});
const domainsDomainClaimsContactReply = z.looseObject({
	name: text.nullish(),
	org: text.nullish(),
	street: text.nullish(),
	city: text.nullish(),
	sp: text.nullish(),
	pc: text.nullish(),
	cc: text.nullish(),
	phone: text.nullish(),
	fax: text.nullish(),
	email: text.nullish(),
});
const domainsDomainsSingleClaimReply = z.looseObject({
	mark_name: text.nullish(),
	jurisdiction_country: text.nullish(),
	goods_and_services: text.nullish(),
	contacts: z.array(domainsDomainClaimsContactReply).nullish(),
	holders: z.array(domainsDomainClaimsContactReply).nullish(),
	jurisdiction_classes: z.array(count).nullish(),
});
const domainsDomainCreateStatusReply = z.looseObject({
	step: text.nullish(),
	step_nb: count.nullish(),
	errortype: text.nullish(),
	errortype_label: text.nullish(),
});
const domainsDnsKeyInfoReply = z.looseObject({
	algorithm: count.nullish(),
	digest: text.nullish(),
	digest_type: count.nullish(),
	id: count.nullish(),
	keytag: count.nullish(),
	public_key: text.nullish(),
	type: text.nullish(),
	href: text.nullish(),
});
const domainsDomainHostInfoReply = z.looseObject({
	fqdn: text.nullish(),
	fqdn_unicode: text.nullish(),
	ips: z.array(text).nullish(),
	name: text.nullish(),
	href: text.nullish(),
});
const domainsDomainRenewInfoReply = z.looseObject({
	begins_at: text.nullish(),
	durations: z.array(count).nullish(),
	ends_at: text.nullish(),
	in_renew_period: flag.nullish(),
	maximum: count.nullish(),
	minimum: count.nullish(),
	prohibited: flag.nullish(),
});
const domainsDomainRestoreInfoReply = z.looseObject({
	contracts: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				href: text.nullish(),
				registry_contract_href: text.nullish(),
			}),
		)
		.nullish(),
	restorable: flag.nullish(),
});
const domainsWebredirInfoReply = z.looseObject({
	protocol: text.nullish(),
	type: text.nullish(),
	url: text.nullish(),
	cert_status: text.nullish(),
	cert_uuid: text.nullish(),
	created_at: text.nullish(),
	host: text.nullish(),
	updated_at: text.nullish(),
});
const pricesProductTaxReply = z.looseObject({
	name: text.nullish(),
	type: text.nullish(),
	rate: count.nullish(),
});
const pricesUnitPriceReturnReply = z.looseObject({
	duration_unit: text.nullish(),
	min_duration: count.nullish(),
	max_duration: count.nullish(),
	type: text.nullish(),
	price_before_taxes: count.nullish(),
	price_after_taxes: count.nullish(),
	discount: flag.nullish(),
	normal_price_before_taxes: count.nullish(),
	normal_price_after_taxes: count.nullish(),
	options: z.looseObject({ period: text.nullish() }).nullish(),
});
const pricesProductPeriodReply = z.looseObject({
	name: text.nullish(),
	starts_at: text.nullish(),
	ends_at: text.nullish(),
});
const pricesBaseProductReturnReply = z.looseObject({
	name: text.nullish(),
	status: text.nullish(),
	process: text.nullish(),
	prices: z.array(pricesUnitPriceReturnReply).nullish(),
	periods: z.array(pricesProductPeriodReply).nullish(),
	taxes: z.array(pricesProductTaxReply).nullish(),
});
const domainsTldSummaryReply = z.looseObject({
	name: text.nullish(),
	href: text.nullish(),
});
const domainsTldInfoReply = z.looseObject({
	name: text.nullish(),
	href: text.nullish(),
	authinfo_for_transfer: flag.nullish(),
	category: text.nullish(),
	change_owner: flag.nullish(),
	corporate: flag.nullish(),
	ext_trade: flag.nullish(),
	full_tld: text.nullish(),
	lock: flag.nullish(),
});
const domainsDomainTransferInStatusReply = z.looseObject({
	created_at: text.nullish(),
	regac_at: text.nullish(),
	start_at: text.nullish(),
	updated_at: text.nullish(),
	errortype: text.nullish(),
	errortype_label: text.nullish(),
	foa: z
		.array(z.looseObject({ answer: text.nullish(), email: text.nullish() }))
		.nullish(),
	inner_step: text.nullish(),
	owner_contact: text.nullish(),
	params: z
		.looseObject({
			domain: text.nullish(),
			duration: count.nullish(),
			reseller: text.nullish(),
			tld: text.nullish(),
			version: count.nullish(),
		})
		.nullish(),
	step: text.nullish(),
	step_nb: count.nullish(),
	transfer_link: text.nullish(),
	transfer_procedure: text.nullish(),
});
const domainsDomainTransferAvailableReply = z.looseObject({
	available: flag.nullish(),
	corporate: flag.nullish(),
	durations: z.array(count).nullish(),
	fqdn: text.nullish(),
	fqdn_alabel: text.nullish(),
	fqdn_ulabel: text.nullish(),
	internal: flag.nullish(),
	maximum_duration: count.nullish(),
	minimum_duration: count.nullish(),
	msg: text.nullish(),
});
const domainsChangeOwnerOperParamReply = z.looseObject({
	inner_step: text.nullish(),
	old_owner_email: text.nullish(),
	answer_old_owner: text.nullish(),
	new_owner_email: text.nullish(),
	answer_new_owner: text.nullish(),
	old_admin_email: text.nullish(),
});
const domainsChangeOwnerInfoReply = z.looseObject({
	step: text.nullish(),
	step_nb: count.nullish(),
	inner_step: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	date_start: text.nullish(),
	params: domainsChangeOwnerOperParamReply.nullish(),
	foa: z
		.array(z.looseObject({ answer: text.nullish(), email: text.nullish() }))
		.nullish(),
	errortype: text.nullish(),
	errortype_label: text.nullish(),
});
const linkedzonesZoneSummaryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	status: text.nullish(),
});
const linkedzonesDomainLinkedToAzoneReply = z.looseObject({
	id: text.nullish(),
	deployed: flag.nullish(),
	name: text.nullish(),
	owner: text.nullish(),
	zone: linkedzonesZoneSummaryReply.nullish(),
});
const linkedzonesTaskReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	status: text.nullish(),
	zone_id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	ending_at: text.nullish(),
	result: z
		.looseObject({
			succeeded: z.array(text).nullish(),
			errored: z
				.array(
					z.looseObject({
						domain: text.nullish(),
						message: text.nullish(),
						type: text.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const linkedzonesZoneReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	default_records: flag.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	domain_count: count.nullish(),
	domains: z.array(text).nullish(),
	sharing_space: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
	records: z
		.array(
			z.looseObject({
				name: text.nullish(),
				type: text.nullish(),
				ttl: count.nullish(),
				values: z.array(text).nullish(),
			}),
		)
		.nullish(),
	record_text: text.nullish(),
});
const dnsDomainSummaryReply = z.looseObject({
	fqdn: text.nullish(),
	domain_href: text.nullish(),
	domain_records_href: text.nullish(),
});
const dnsDomainInfoReply = z.looseObject({
	fqdn: text.nullish(),
	domain_href: text.nullish(),
	domain_records_href: text.nullish(),
	domain_keys_href: text.nullish(),
	automatic_snapshots: flag.nullish(),
});
const dnsRecordReturnReply = z.looseObject({
	rrset_ttl: count.nullish(),
	rrset_values: z.array(text).nullish(),
	rrset_type: text.nullish(),
	rrset_name: text.nullish(),
	rrset_href: text.nullish(),
});
const dnsDnskeyBaseReply = z.looseObject({
	id: text.nullish(),
	fqdn: text.nullish(),
	key_href: text.nullish(),
	ds: text.nullish(),
	algorithm: count.nullish(),
	algorithm_name: text.nullish(),
	flags: count.nullish(),
	status: text.nullish(),
	deleted: flag.nullish(),
});
const dnsTsigkeyBaseReply = z.looseObject({
	id: text.nullish(),
	key_name: text.nullish(),
	href: text.nullish(),
});
const dnsSnapshotBaseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	automatic: flag.nullish(),
	created_at: text.nullish(),
	href: text.nullish(),
});
const dnsRecordReply = z.looseObject({
	rrset_ttl: count.nullish(),
	rrset_values: z.array(text).nullish(),
	rrset_type: text.nullish(),
	rrset_name: text.nullish(),
});
const dnsTsigkeyListBaseReply = z.looseObject({
	id: text.nullish(),
	key_name: text.nullish(),
	href: text.nullish(),
	secret: text.nullish(),
});
const mailboxOwnerMailboxSaReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const mailboxDomainConfigurationReply = z.looseObject({
	key: text.nullish(),
	values: z.array(text).nullish(),
});
const mailboxAutorenewDetailReply = z.looseObject({
	duration: count.nullish(),
	duration_type: text.nullish(),
	sharing_id: text.nullish(),
});
const mailboxConfigMailboxReply = z.looseObject({
	uuid: text.nullish(),
	name: text.nullish(),
	quota_kb: count.nullish(),
	label: text.nullish(),
});
const mailboxResponderMailboxSaReply = z.looseObject({
	message: text.nullish(),
	starts_at: text.nullish(),
	ends_at: text.nullish(),
});
const mailboxMailboxDetailSaReply = z.looseObject({
	uuid: text.nullish(),
	local_part: text.nullish(),
	domain_part: text.nullish(),
	address: text.nullish(),
	internal_domain: flag.nullish(),
	antispam: flag.nullish(),
	autorenew: mailboxAutorenewDetailReply.nullish(),
	created_at: text.nullish(),
	data_access: flag.nullish(),
	expires_at: text.nullish(),
	last_paid_duration: count.nullish(),
	config: mailboxConfigMailboxReply.nullish(),
	quota: count.nullish(),
	quota_used: count.nullish(),
	updated_at: text.nullish(),
	issues: z.array(open).nullish(),
	responder: mailboxResponderMailboxSaReply.nullish(),
	aliases: z.array(text).nullish(),
	owner: mailboxOwnerMailboxSaReply.nullish(),
});
const mailboxProductDetailsReply = z.looseObject({
	uuid: text.nullish(),
	taxes: z
		.array(
			z.looseObject({
				name: text.nullish(),
				name_label: text.nullish(),
				rate: count.nullish(),
				type: text.nullish(),
			}),
		)
		.nullish(),
	prices: z
		.array(
			z.looseObject({
				currency: text.nullish(),
				duration_unit: text.nullish(),
				max_duration: count.nullish(),
				min_duration: count.nullish(),
				normal_price_after_taxes: count.nullish(),
				normal_price_before_taxes: count.nullish(),
				price_after_taxes: count.nullish(),
				price_before_taxes: count.nullish(),
			}),
		)
		.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	config_name: text.nullish(),
	config: z
		.array(
			z.looseObject({
				label: text.nullish(),
				name: text.nullish(),
				uuid: text.nullish(),
			}),
		)
		.nullish(),
});
const mailboxQuotaUsedDetailReply = z.looseObject({
	available: count.nullish(),
	used: count.nullish(),
	total: count.nullish(),
});
const mailboxQuotaDetailReply = z.looseObject({
	config_name: text.nullish(),
	monthly: mailboxQuotaUsedDetailReply.nullish(),
	annually: mailboxQuotaUsedDetailReply.nullish(),
	quota: text.nullish(),
	label: text.nullish(),
});
const mailboxSlotAutorenewReply = z.looseObject({
	duration_month: count.nullish(),
	sharing_id: text.nullish(),
});
const mailboxConfigDetailReply = z.looseObject({
	uuid: text.nullish(),
	label: text.nullish(),
	name: text.nullish(),
});
const mailboxRefundInfoReply = z.looseObject({
	currency: text.nullish(),
	price: count.nullish(),
	refund_expires_at: text.nullish(),
});
const mailboxSlotDetailsReply = z.looseObject({
	autorenew: mailboxSlotAutorenewReply.nullish(),
	config: mailboxConfigDetailReply.nullish(),
	uuid: text.nullish(),
	expires_at: text.nullish(),
	last_paid_duration: count.nullish(),
	refundable: flag.nullish(),
	webhosting_pack: flag.nullish(),
	refund_info: mailboxRefundInfoReply.nullish(),
});
const simplehostingApplicationTypeElementReply = z.looseObject({
	name: text.nullish(),
	status: text.nullish(),
	version: text.nullish(),
});
const simplehostingApplicationTypeLanguageReply = z.looseObject({
	name: text.nullish(),
	status: text.nullish(),
	version: text.nullish(),
	single_application: flag.nullish(),
});
const simplehostingApplicationSummaryReply = z.looseObject({
	name: text.nullish(),
	name_label: text.nullish(),
	requirements: z
		.array(
			z.looseObject({
				database: simplehostingApplicationTypeElementReply.nullish(),
				language: simplehostingApplicationTypeLanguageReply.nullish(),
				instance_minimum_size: text.nullish(),
			}),
		)
		.nullish(),
});
const simplehostingAutorenewBaseReply = z.looseObject({
	duration: count.nullish(),
	duration_type: text.nullish(),
});
const simplehostingDatacenterReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
	region: text.nullish(),
});
const simplehostingDiskSizeReply = z.looseObject({
	unit: text.nullish(),
	value: count.nullish(),
});
const simplehostingSharingSpaceReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const simplehostingInstanceBaseReply = z.looseObject({
	autorenew: simplehostingAutorenewBaseReply.nullish(),
	available_upgrade: flag.nullish(),
	created_at: text.nullish(),
	database: simplehostingApplicationTypeElementReply.nullish(),
	datacenter: simplehostingDatacenterReply.nullish(),
	storage: z
		.looseObject({
			additional: simplehostingDiskSizeReply.nullish(),
			base: simplehostingDiskSizeReply.nullish(),
			total: simplehostingDiskSizeReply.nullish(),
		})
		.nullish(),
	expire_at: text.nullish(),
	id: text.nullish(),
	language: simplehostingApplicationTypeLanguageReply.nullish(),
	name: text.nullish(),
	password_updated_at: text.nullish(),
	sharing_space: simplehostingSharingSpaceReply.nullish(),
	size: text.nullish(),
	snapshot_enabled: flag.nullish(),
	status: text.nullish(),
	domain: text.nullish(),
	subscription_cancelled: flag.nullish(),
});
const simplehostingApplicationBaseReply = z.looseObject({
	name: text.nullish(),
	parameters: map.nullish(),
});
const simplehostingInstanceVhostReferenceReply = z.looseObject({
	fqdn: text.nullish(),
	href: text.nullish(),
});
const simplehostingInstanceVhostBaseZoneReply = z.looseObject({
	allow_alteration: flag.nullish(),
	last_checked_at: text.nullish(),
	last_checked_status: text.nullish(),
});
const simplehostingInstanceVhostSummaryReply = z.looseObject({
	fqdn: text.nullish(),
	application: simplehostingApplicationBaseReply.nullish(),
	is_a_test_vhost: flag.nullish(),
	created_at: text.nullish(),
	https_strategy: text.nullish(),
	status: text.nullish(),
	linked_dns_zone: simplehostingInstanceVhostBaseZoneReply.nullish(),
	tls_validated_at: text.nullish(),
});
const simplehostingInstanceVhostUpdateReply = z.looseObject({
	fqdn: text.nullish(),
	status: text.nullish(),
	linked_dns_zone: z
		.looseObject({
			allow_alteration: flag.nullish(),
			last_checked_status: text.nullish(),
		})
		.nullish(),
	https_strategy: text.nullish(),
});
const simplehostingApplicationInstalledReply = z.looseObject({
	name: text.nullish(),
	parameters: map.nullish(),
	status: text.nullish(),
});
const simplehostingInstanceVhostDetailsReply = z.looseObject({
	fqdn: text.nullish(),
	application: simplehostingApplicationInstalledReply.nullish(),
	is_a_test_vhost: flag.nullish(),
	created_at: text.nullish(),
	https_strategy: text.nullish(),
	status: text.nullish(),
	linked_dns_zone: z
		.looseObject({
			allow_alteration: flag.nullish(),
			last_checked_at: text.nullish(),
			last_checked_status: text.nullish(),
			cname: text.nullish(),
			key: text.nullish(),
			ipv4: text.nullish(),
			ipv6: text.nullish(),
			txt: text.nullish(),
			domain: text.nullish(),
			is_root: flag.nullish(),
			is_alterable: flag.nullish(),
		})
		.nullish(),
	tls_validated_at: text.nullish(),
	deployment: z
		.looseObject({
			sftp: z
				.looseObject({
					directory: text.nullish(),
					document_root: text.nullish(),
					server: text.nullish(),
					url: text.nullish(),
				})
				.nullish(),
			git: z
				.looseObject({
					deploy_command: text.nullish(),
					remote_command: text.nullish(),
					url: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const templateTemplateSummaryReply = z.looseObject({
	description: text.nullish(),
	editable: flag.nullish(),
	href: text.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	namespaces: z.array(text).nullish(),
	orgname: text.nullish(),
	sharing_space: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			reseller: flag.nullish(),
			sharing_space: z
				.looseObject({ id: text.nullish(), name: text.nullish() })
				.nullish(),
		})
		.nullish(),
});
const templatePayloadReply = z.looseObject({
	'domain:nameservers': z
		.looseObject({
			addresses: z.array(text).nullish(),
			service: text.nullish(),
		})
		.nullish(),
	'dns:records': z
		.looseObject({
			default: flag.nullish(),
			records: z
				.array(
					z.looseObject({
						name: text.nullish(),
						ttl: count.nullish(),
						type: text.nullish(),
						values: z.array(text).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	'domain:mailboxes': z
		.looseObject({
			values: z.array(z.looseObject({ login: text.nullish() })).nullish(),
		})
		.nullish(),
	'domain:webredirs': z
		.looseObject({
			values: z
				.array(
					z.looseObject({
						host: text.nullish(),
						override: flag.nullish(),
						protocol: text.nullish(),
						type: text.nullish(),
						url: text.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});

export const gandiEndpointInputSchemas = {
	'acme.getPrices': z.strictObject({
		country: z.string().min(1),
		currency: z.string().min(1),
		duration: z.string().min(1),
		grid: z.string().min(1),
		process: z.string().min(1),
		provider: z.string().min(1),
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		validation_type: z.string().min(1),
	}),
	'acme.quote': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		provider: z.string().min(1),
		validation_type: z.string().min(1),
		grid: z.string().min(1),
		currency: z.string().min(1),
		process: z.string().min(1),
		duration: z.string().min(1),
		country: z.string().min(1),
		domains: z.array(z.string().min(1)).min(1),
	}),
	'acme.listSubscriptions': z.strictObject({
		created_at: z.string().min(1).optional(),
		ends_at: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		provider: z.string().min(1).optional(),
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		status: z.string().min(1).optional(),
		validation_type: z.string().min(1).optional(),
		years: z.string().min(1).optional(),
	}),
	'acme.createSubscription': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		name: z.string().min(1).max(200),
		provider: z
			.enum(['sectigo', 'digicert'])
			.describe('ACME providers enumeration'),
		validation_type: z.enum(['dv', 'ov']),
		grid: z.string().min(1),
		currency: z.string().min(1),
		duration: z.number().int().min(1).describe('Years to pay for'),
		country: z.string().min(1),
		domains: z.array(z.string().min(1)).min(1),
	}),
	'acme.getSubscription': z.strictObject({
		subscription_id: segment,
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'acme.renameSubscription': z.strictObject({
		subscription_id: segment,
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
		name: z.string().min(1).max(200),
	}),
	'acme.deleteSubscription': z.strictObject({
		subscription_id: segment,
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
	}),
	'acme.listAccounts': z.strictObject({
		subscription_id: segment,
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'acme.getAccount': z.strictObject({
		subscription_id: segment,
		account_id: segment,
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'acme.listDomains': z.strictObject({
		subscription_id: segment,
		domain: z.string().min(1).optional(),
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'acme.updateDomains': z
		.strictObject({
			subscription_id: segment,
			sharing_id: z
				.string()
				.min(1)
				.describe(
					'Organization ID, from organizations.list. The organization that owns the record',
				),
			grid: z.string().min(1),
			provider: z.string().min(1),
			validation_type: z.string().min(1),
			currency: z.string().min(1),
			country: z.string().min(1),
			domains_to_add: z.array(z.string().min(1)),
			domains_to_delete: z.array(z.string().min(1)),
		})
		.refine(
			(value) =>
				value.domains_to_add.length + value.domains_to_delete.length > 0,
			'Give at least one domain to add or delete',
		),
	'acme.getDomain': z.strictObject({
		subscription_id: segment,
		domain_id: segment,
		sharing_id: z
			.string()
			.min(1)
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'billing.get': z.strictObject({}),
	'billing.getForOrganization': z.strictObject({
		sharing_id: segment.describe('target organization id'),
	}),
	'billing.getPrices': z.strictObject({
		type: z.enum([
			'cloud',
			'domain',
			'domain_option',
			'issued-cert',
			'mailboxv2',
			'openstack',
			'phone_advisory',
			'simple-hosting',
			'tmch',
		]),
		active_phase: z.boolean().optional().describe('active phase'),
		country: z.string().min(1).optional().describe('country'),
		currency: z.string().min(1).optional().describe('currency'),
		discounts: z.array(z.string().min(1)).min(1).optional(),
		duration_unit: z.string().min(1).optional().describe('duration unit'),
		extension: z.string().min(1).optional().describe('extension'),
		features: z.boolean().optional().describe('features'),
		grid: z.string().min(1).optional().describe('grid'),
		lang: z.string().min(1).optional().describe('lang'),
		max_duration: z.number().int().optional().describe('max duration'),
		name: z.array(z.string().min(1)).min(1),
		prices_at: DAY_TIME.optional().describe('pricing date'),
		processes: z.array(z.string().min(1)).min(1),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'certificates.previewValidation': z.strictObject({
		altnames: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Alt Name list, when the certificate package permits it'),
		csr: z.string().min(1).optional().describe('Certificate Signing Request'),
		dcv_method: z
			.enum(['email', 'dns', 'file', 'http', 'https'])
			.optional()
			.describe('The certificate validation method'),
		package: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Certificate package name as returned in the package list route.',
			),
	}),
	'certificates.list': z.strictObject({
		cn: z
			.string()
			.min(1)
			.optional()
			.describe('Filters the list by CN, with optional patterns.'),
		cn__eq: z
			.string()
			.min(1)
			.optional()
			.describe('Filters the list by CN with an exact match (for wildcards)'),
		covered_cn: z
			.string()
			.min(1)
			.optional()
			.describe('Filters the list by certificates valid for a given CN.'),
		package: z
			.string()
			.min(1)
			.optional()
			.describe('Name of the certificate package.'),
		sort_by: z
			.enum([
				'created_at',
				'-created_at',
				'updated_at',
				'-updated_at',
				'started_at',
				'-started_at',
				'ends_at',
				'-ends_at',
				'subscription_ends_at',
				'-subscription_ends_at',
			])
			.optional()
			.describe('Used to specify how you want the results sorted.'),
		status: z
			.enum([
				'pending',
				'valid',
				'revoked',
				'replaced',
				'replaced_rev',
				'expired',
			])
			.optional(),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'certificates.create': z
		.strictObject({
			sharing_id: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Organization ID, from organizations.list. This organization owns the result and pays for it',
				),
			altnames: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Alt Name list, when the certificate package permits it'),
			apex_only: z
				.boolean()
				.optional()
				.describe(
					"Whether it's a certificate with apex or both apex and www (Digicert only)",
				),
			cn: z.string().min(1).max(64).optional().describe('Common Name'),
			csr: z.string().min(1).optional().describe('Certificate Signing Request'),
			dcv_method: z
				.enum(['email', 'dns', 'file', 'http', 'https'])
				.optional()
				.describe('The certificate validation method'),
			duration: z.number().int().min(1).optional(),
			package: z
				.string()
				.min(1)
				.describe(
					'Certificate package name as returned in the package list route.',
				),
			resellee_id: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Customer id that will own the certificate. (See customer API] This useful for pro and business certificates where a validation will be made on the company name',
				),
			dry_run: z
				.boolean()
				.optional()
				.describe(
					'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
				),
		})
		.refine(
			(value) => Boolean(value.cn) !== Boolean(value.csr),
			'Give cn or csr, not both',
		),
	'certificates.get': z.strictObject({
		id: segment.describe('Certificate ID'),
	}),
	'certificates.renew': z.strictObject({
		id: segment.describe('Certificate ID'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		csr: z.string().min(1).optional(),
		dcv_method: z.enum(['email', 'dns', 'file', 'http', 'https']).optional(),
		duration: z.number().int().optional(),
		dry_run: z
			.boolean()
			.optional()
			.describe(
				'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
			),
	}),
	'certificates.update': z
		.strictObject({
			id: segment.describe('Certificate ID'),
			sharing_id: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Organization ID, from organizations.list. The organization that owns the record',
				),
			altnames: z.array(z.string().min(1)).min(1).optional(),
			csr: z.string().min(1).optional(),
			dcv_method: z.enum(['email', 'dns', 'file', 'http', 'https']).optional(),
			dry_run: z
				.boolean()
				.optional()
				.describe(
					'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
				),
		})
		.refine((value) => changes(value, ['id']), ANY),
	'certificates.revoke': z.strictObject({
		id: segment.describe('Certificate ID'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
	}),
	'certificates.listTags': z.strictObject({
		id: segment.describe('Certificate ID'),
	}),
	'certificates.addTag': z.strictObject({
		id: segment.describe('Certificate ID'),
		tag: z.string().min(1),
	}),
	'certificates.replaceTags': z.strictObject({
		id: segment.describe('Certificate ID'),
		tags: z.array(z.string().min(1)).min(1),
	}),
	'certificates.updateTags': z
		.strictObject({
			id: segment.describe('Certificate ID'),
			add: z.array(z.string().min(1)),
			remove: z.array(z.string().min(1)),
		})
		.refine(
			(value) => value.add.length + value.remove.length > 0,
			'Give at least one tag to add or remove',
		),
	'certificates.removeTags': z.strictObject({
		id: segment.describe('Certificate ID'),
	}),
	'certificates.getText': z.strictObject({
		id: segment.describe('Certificate ID'),
	}),
	'certificates.resendValidation': z.strictObject({
		id: segment.describe('Certificate ID'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
	}),
	'certificates.setValidationMethod': z.strictObject({
		id: segment.describe('Certificate ID'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
		method: z.enum(['email', 'dns', 'file', 'http', 'https']),
	}),
	'certificates.getValidation': z.strictObject({
		id: segment.describe('Certificate ID'),
		csr: z.string().min(1).optional().describe('Certificate Signing Request'),
		dcv_method: z
			.enum(['email', 'dns', 'file', 'http', 'https'])
			.optional()
			.describe('The certificate validation method'),
		package: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Certificate package name as returned in the package list route.',
			),
	}),
	'certificatePackages.list': z.strictObject({
		category: z.string().min(1).optional(),
		max_domains: z.number().int().optional(),
		min_domains: z.number().int().optional(),
		trustlogo: z.boolean().optional(),
		warranty: z.number().int().optional(),
		wildcard: z.boolean().optional(),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'certificatePackages.get': z.strictObject({
		name: segment.describe('Package name, see this list for possible values'),
	}),
	'certificatePackages.getIntermediate': z.strictObject({
		type: z.enum(['cert_std', 'cert_pro']).describe('Certificate type'),
		provider: z
			.enum(['Sectigo', 'Digicert'])
			.optional()
			.describe('Provider of this certificate'),
	}),
	'certificatePackages.getIntermediateFile': z.strictObject({
		filename: segment.describe('Filename'),
	}),
	'comments.get': z.strictObject({
		id: segment.describe('The gandi product entity_id'),
	}),
	'comments.set': z.strictObject({
		id: segment.describe('The gandi product entity_id'),
		content: z.string().min(1).describe('The note content.'),
		dry_run: z
			.boolean()
			.optional()
			.describe(
				'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
			),
	}),
	'comments.delete': z.strictObject({
		id: segment.describe('The gandi product entity_id'),
	}),
	'domains.list': z.strictObject({
		fqdn: z
			.string()
			.min(1)
			.optional()
			.describe('Filters the list by domain name, with optional patterns.'),
		sort_by: z
			.string()
			.min(1)
			.optional()
			.describe('Used to specify how you want the results sorted.'),
		tld: z
			.string()
			.min(1)
			.optional()
			.describe('Used to filter by just the extension.'),
		resellee_id: z
			.string()
			.min(1)
			.optional()
			.describe('Filter the list by resellee_id, from the Organization API'),
		nameserver: z
			.enum(['abc', 'livedns', 'other'])
			.optional()
			.describe('Used to filter the type of nameservers'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'domains.register': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		admin: domainsDomainContactCreateInput.optional(),
		bill: domainsDomainContactCreateInput.optional(),
		currency: z.enum(['EUR', 'USD', 'GBP', 'TWD', 'CNY']).optional(),
		duration: z
			.number()
			.int()
			.min(1)
			.max(10)
			.optional()
			.describe('Years to pay for'),
		enforce_premium: z
			.boolean()
			.optional()
			.describe(
				'Must be true for a premium name. Such a name costs more: read its price in domains.checkAvailability first',
			),
		extra_parameters: map
			.optional()
			.describe(
				'Extra parameters needed for some extensions. See this list for possible values.',
			),
		fqdn: z.string().min(1),
		nameservers_ips: z
			.record(z.string(), z.array(z.union([z.ipv4(), z.ipv6()])).min(1))
			.optional()
			.describe(
				'Only for glue records: the IP addresses of each nameserver under this domain',
			),
		owner: domainsDomainContactCreateInput,
		resellee_id: z.string().min(1).optional(),
		tech: domainsDomainContactCreateInput.optional(),
		template_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Template applied when the process is done. It must be a template ID as you can retrieve it using the Template API.',
			),
		mailbox_optin: z
			.boolean()
			.optional()
			.describe(
				'True adds two mailboxes, which are free for the first year only. Left out, this plugin asks for none',
			),
		claims: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The value of the notice_id returned by the claims route. Warning Make sure your customer did read the notice information about the trademark owner',
			),
		lang: z
			.string()
			.min(1)
			.optional()
			.describe(
				'ISO-639-2 language code of the domain, required for some IDN domains.',
			),
		smd: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Contents of a Signed Mark Data file (used for newgtld sunrises, tld_period must be sunrise)',
			),
		tld_period: z
			.enum([
				'sunrise',
				'landrush',
				'eap1',
				'eap2',
				'eap3',
				'eap4',
				'eap5',
				'eap6',
				'eap7',
				'eap8',
				'eap9',
				'golive',
			])
			.optional()
			.describe('Learn more about new GTLD and Early Access Periods.'),
		nameservers: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				"List of nameservers. Gandi's LiveDNS nameservers are used if omitted.",
			),
		dry_run: z
			.boolean()
			.optional()
			.describe(
				'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
			),
	}),
	'domains.get': z.strictObject({ domain: segment.describe('Domain name.') }),
	'domains.delete': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domains.resetTransferCode': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domains.setAutorenew': z.strictObject({
		domain: segment.describe('Domain name.'),
		enabled: z.boolean(),
		duration: z
			.number()
			.int()
			.min(1)
			.max(9)
			.optional()
			.describe('Years of each renewal, 1 if you leave it out'),
	}),
	'domains.getClaims': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domains.acceptClaims': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domainContacts.get': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domainContacts.update': z
		.strictObject({
			domain: segment.describe('Domain name.'),
			admin: z
				.strictObject({
					brand_number: z.string().min(1).optional(),
					city: z.string().min(1).optional(),
					country: z
						.string()
						.min(1)
						.describe('Two-letter country code, such as FR'),
					data_obfuscated: z
						.boolean()
						.optional()
						.describe(
							'Hide the details in the public WHOIS. Gandi hides them if you leave it out',
						),
					email: z.email(),
					extra_parameters: map
						.optional()
						.describe(
							'More values that some domain endings need. tlds.get shows them',
						),
					fax: z.string().min(1).optional(),
					jo_announce_number: z.string().min(1).optional(),
					jo_announce_page: z.string().min(1).optional(),
					jo_declaration_date: z.string().min(1).optional(),
					jo_publication_date: z.string().min(1).optional(),
					mail_obfuscated: z
						.boolean()
						.optional()
						.describe('Hide the email address in the public WHOIS'),
					mobile: z.string().min(1).optional(),
					phone: z.string().min(1).optional(),
					siren: z.string().min(1).optional(),
					state: z
						.string()
						.min(1)
						.optional()
						.describe('State or region as ISO 3166-2 code, such as FR-IDF'),
					streetaddr: z.string().min(1).describe('Street and number'),
					zip: z.string().min(1).optional().describe('Postal code'),
					family: z.string().min(1).describe('Last name'),
					given: z.string().min(1).describe('First name'),
					lang: z
						.enum(['en', 'es', 'fr', 'ja', 'zh-hans', 'zh-hant'])
						.optional(),
					icann_contract_accept: z
						.boolean()
						.optional()
						.describe(
							'The contact allows Gandi to confirm the change of its details in its name. Gandi needs true to change the email address. Set it only if the contact agrees',
						),
					orgname: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Legal name of the company, association or public body. Not for an individual',
						),
					type: z.enum(['individual', 'company', 'association', 'publicbody']),
				})
				.optional(),
			bill: z
				.strictObject({
					brand_number: z.string().min(1).optional(),
					city: z.string().min(1).optional(),
					country: z
						.string()
						.min(1)
						.describe('Two-letter country code, such as FR'),
					data_obfuscated: z
						.boolean()
						.optional()
						.describe(
							'Hide the details in the public WHOIS. Gandi hides them if you leave it out',
						),
					email: z.email(),
					extra_parameters: map
						.optional()
						.describe(
							'More values that some domain endings need. tlds.get shows them',
						),
					fax: z.string().min(1).optional(),
					jo_announce_number: z.string().min(1).optional(),
					jo_announce_page: z.string().min(1).optional(),
					jo_declaration_date: z.string().min(1).optional(),
					jo_publication_date: z.string().min(1).optional(),
					mail_obfuscated: z
						.boolean()
						.optional()
						.describe('Hide the email address in the public WHOIS'),
					mobile: z.string().min(1).optional(),
					phone: z.string().min(1).optional(),
					siren: z.string().min(1).optional(),
					state: z
						.string()
						.min(1)
						.optional()
						.describe('State or region as ISO 3166-2 code, such as FR-IDF'),
					streetaddr: z.string().min(1).describe('Street and number'),
					zip: z.string().min(1).optional().describe('Postal code'),
					family: z.string().min(1).describe('Last name'),
					given: z.string().min(1).describe('First name'),
					lang: z
						.enum(['en', 'es', 'fr', 'ja', 'zh-hans', 'zh-hant'])
						.optional(),
					icann_contract_accept: z
						.boolean()
						.optional()
						.describe(
							'The contact allows Gandi to confirm the change of its details in its name. Gandi needs true to change the email address. Set it only if the contact agrees',
						),
					orgname: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Legal name of the company, association or public body. Not for an individual',
						),
					type: z.enum(['individual', 'company', 'association', 'publicbody']),
				})
				.optional(),
			tech: z
				.strictObject({
					brand_number: z.string().min(1).optional(),
					city: z.string().min(1).optional(),
					country: z
						.string()
						.min(1)
						.describe('Two-letter country code, such as FR'),
					data_obfuscated: z
						.boolean()
						.optional()
						.describe(
							'Hide the details in the public WHOIS. Gandi hides them if you leave it out',
						),
					email: z.email(),
					extra_parameters: map
						.optional()
						.describe(
							'More values that some domain endings need. tlds.get shows them',
						),
					fax: z.string().min(1).optional(),
					jo_announce_number: z.string().min(1).optional(),
					jo_announce_page: z.string().min(1).optional(),
					jo_declaration_date: z.string().min(1).optional(),
					jo_publication_date: z.string().min(1).optional(),
					mail_obfuscated: z
						.boolean()
						.optional()
						.describe('Hide the email address in the public WHOIS'),
					mobile: z.string().min(1).optional(),
					phone: z.string().min(1).optional(),
					siren: z.string().min(1).optional(),
					state: z
						.string()
						.min(1)
						.optional()
						.describe('State or region as ISO 3166-2 code, such as FR-IDF'),
					streetaddr: z.string().min(1).describe('Street and number'),
					zip: z.string().min(1).optional().describe('Postal code'),
					family: z.string().min(1).describe('Last name'),
					given: z.string().min(1).describe('First name'),
					lang: z
						.enum(['en', 'es', 'fr', 'ja', 'zh-hans', 'zh-hant'])
						.optional(),
					icann_contract_accept: z
						.boolean()
						.optional()
						.describe(
							'The contact allows Gandi to confirm the change of its details in its name. Gandi needs true to change the email address. Set it only if the contact agrees',
						),
					orgname: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Legal name of the company, association or public body. Not for an individual',
						),
					type: z.enum(['individual', 'company', 'association', 'publicbody']),
				})
				.optional(),
		})
		.refine((value) => changes(value, ['domain']), ANY),
	'domainContacts.updateOwner': z.strictObject({
		domain: segment.describe('Domain name.'),
		brand_number: z.string().min(1).optional(),
		city: z.string().min(1).optional(),
		country: z.string().min(1).describe('Two-letter country code, such as FR'),
		data_obfuscated: z
			.boolean()
			.optional()
			.describe(
				'Hide the details in the public WHOIS. Gandi hides them if you leave it out',
			),
		email: z.email(),
		extra_parameters: map
			.optional()
			.describe(
				'More values that some domain endings need. tlds.get shows them',
			),
		fax: z.string().min(1).optional(),
		jo_announce_number: z.string().min(1).optional(),
		jo_announce_page: z.string().min(1).optional(),
		jo_declaration_date: z.string().min(1).optional(),
		jo_publication_date: z.string().min(1).optional(),
		mail_obfuscated: z
			.boolean()
			.optional()
			.describe('Hide the email address in the public WHOIS'),
		mobile: z.string().min(1).optional(),
		phone: z.string().min(1).optional(),
		siren: z.string().min(1).optional(),
		state: z
			.string()
			.min(1)
			.optional()
			.describe('State or region as ISO 3166-2 code, such as FR-IDF'),
		streetaddr: z.string().min(1).describe('Street and number'),
		zip: z.string().min(1).optional().describe('Postal code'),
		family: z.string().min(1).optional().describe('Last name'),
		given: z.string().min(1).optional().describe('First name'),
		lang: z.enum(['en', 'es', 'fr', 'ja', 'zh-hans', 'zh-hant']).optional(),
		icann_contract_accept: z
			.boolean()
			.optional()
			.describe(
				'The contact allows Gandi to confirm the change of its details in its name. Gandi needs true to change the email address. Set it only if the contact agrees',
			),
		dry_run: z
			.boolean()
			.optional()
			.describe(
				'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
			),
	}),
	'domains.getOrderStatus': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'dnssecKeys.list': z.strictObject({
		domain: segment.describe('Domain name.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'dnssecKeys.create': z.strictObject({
		domain: segment.describe('Domain name.'),
		algorithm: z.number().int().min(0).max(255).describe('Algorithm'),
		public_key: z.string().min(1).describe('Public Key'),
		type: z.enum(['none', 'zsk', 'ksk']).describe('Key Type'),
	}),
	'dnssecKeys.replaceAll': z.strictObject({
		domain: segment.describe('Domain name.'),
		keys: z.array(domainsDnsKeyCreateInput).min(1),
	}),
	'dnssecKeys.delete': z.strictObject({
		domain: segment.describe('Domain name.'),
		id: segment.describe('Key ID'),
	}),
	'glueRecords.list': z.strictObject({
		domain: segment.describe('Domain name.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'glueRecords.create': z.strictObject({
		domain: segment.describe('Domain name.'),
		ips: z
			.array(z.union([z.ipv4(), z.ipv6()]))
			.min(1)
			.describe('List of IP addresses.'),
		name: z.string().min(1).describe('Host name of the glue record.'),
	}),
	'glueRecords.get': z.strictObject({
		domain: segment.describe('Domain name.'),
		name: segment.describe('Host name.'),
	}),
	'glueRecords.update': z.strictObject({
		domain: segment.describe('Domain name.'),
		name: segment.describe('Host name.'),
		ips: z
			.array(z.union([z.ipv4(), z.ipv6()]))
			.min(1)
			.describe('List of IP addresses.'),
	}),
	'glueRecords.delete': z.strictObject({
		domain: segment.describe('Domain name.'),
		name: segment.describe('Host name.'),
	}),
	'nameservers.getLivednsStatus': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'nameservers.useLivedns': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'livednsDnssec.getStatus': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'livednsDnssec.enable': z.strictObject({
		domain: segment.describe('Domain name.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
	}),
	'livednsDnssec.disable': z.strictObject({
		domain: segment.describe('Domain name.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
	}),
	'nameservers.get': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'nameservers.replace': z.strictObject({
		domain: segment.describe('Domain name.'),
		nameservers: z.array(z.string().min(1)).min(1).describe('List of FQDNs.'),
	}),
	'domains.getRenewal': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domains.renew': z.strictObject({
		domain: segment.describe('Domain name.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		duration: z
			.number()
			.int()
			.min(1)
			.max(9)
			.optional()
			.describe('Years to add, 1 if you leave it out'),
		dry_run: z
			.boolean()
			.optional()
			.describe(
				'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
			),
	}),
	'domains.getRestore': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domains.restore': z.strictObject({
		domain: segment.describe('Domain name.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
	}),
	'domains.listTags': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domains.addTag': z.strictObject({
		domain: segment.describe('Domain name.'),
		tag: z.string().min(1),
	}),
	'domains.replaceTags': z.strictObject({
		domain: segment.describe('Domain name.'),
		tags: z.array(z.string().min(1)).min(1),
	}),
	'domains.updateTags': z
		.strictObject({
			domain: segment.describe('Domain name.'),
			add: z.array(z.string().min(1)),
			remove: z.array(z.string().min(1)),
		})
		.refine(
			(value) => value.add.length + value.remove.length > 0,
			'Give at least one tag to add or remove',
		),
	'domains.removeTags': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domains.setTransferLock': z.strictObject({
		domain: segment.describe('Domain name.'),
		clientTransferProhibited: z.boolean(),
	}),
	'webRedirects.list': z.strictObject({
		domain: segment.describe('Domain name.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'webRedirects.create': z.strictObject({
		domain: segment.describe('Domain name.'),
		protocol: z.enum(['http', 'https', 'httpsonly']),
		type: z
			.enum(['cloak', 'http301', 'http302'])
			.describe('Type of redirection'),
		url: z.url({ protocol: /^https?$/ }).describe('Target URL'),
		host: z
			.string()
			.min(1)
			.describe('Source hostname (including the domain name)'),
		override: z
			.boolean()
			.describe(
				'When you create a redirection on a domain a DNS record is created if it does not exist. When the record already exists and this parameter is set to true it will overwrite the record. Otherwise it will trigger an error.',
			),
	}),
	'webRedirects.get': z.strictObject({
		domain: segment.describe('Domain name.'),
		host: segment.describe('Host name'),
	}),
	'webRedirects.update': z
		.strictObject({
			domain: segment.describe('Domain name.'),
			host: segment.describe('Host name'),
			override: z
				.boolean()
				.optional()
				.describe(
					'If true, a DNS record will be created. When the value is false and no matching DNS record exists, it will trigger an error.',
				),
			protocol: z.enum(['http', 'https', 'httpsonly']).optional(),
			type: z
				.enum(['cloak', 'http301', 'http302'])
				.optional()
				.describe('Type of redirection'),
			url: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('Target URL'),
		})
		.refine((value) => changes(value, ['domain', 'host', 'override']), ANY),
	'webRedirects.delete': z.strictObject({
		domain: segment.describe('Domain name.'),
		host: segment.describe('Host name'),
	}),
	'domains.resendReachabilityEmail': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domainTransfers.answerOutgoing': z.strictObject({
		domain: segment.describe('Domain name.'),
		authinfo: z.string().min(1),
		accept: z.boolean(),
	}),
	'domains.checkAvailability': z.strictObject({
		lang: z.string().min(1).optional().describe('language code'),
		grid: z
			.string()
			.min(1)
			.optional()
			.describe('request price for a specific rate'),
		currency: z
			.string()
			.min(1)
			.optional()
			.describe('request price for a specific ISO currency code'),
		max_duration: z
			.number()
			.int()
			.optional()
			.describe('set a limit on the duration range for returned prices'),
		duration_unit: z
			.string()
			.min(1)
			.optional()
			.describe('define the unit for max_duration'),
		country: z
			.string()
			.min(1)
			.optional()
			.describe('ISO country code for which taxes are to be applied'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		extension: z
			.string()
			.min(1)
			.optional()
			.describe('query a specific extension for product options'),
		name: z.string().min(1).describe('domain name to query'),
		processes: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('list of at least 1 process for which pricing is to be made'),
		period: z
			.string()
			.min(1)
			.optional()
			.describe('specific registration period to query'),
	}),
	'tlds.list': z.strictObject({
		category: z
			.enum(['ccTLD', 'gTLD'])
			.optional()
			.describe('Category of the TLD'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'tlds.get': z.strictObject({
		name: segment.describe('Name of the TLD, or a FQDN.'),
	}),
	'domainTransfers.start': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		admin: domainsDomainContactCreateInput.optional(),
		bill: domainsDomainContactCreateInput.optional(),
		currency: z.enum(['EUR', 'USD', 'GBP', 'TWD', 'CNY']).optional(),
		duration: z
			.number()
			.int()
			.min(1)
			.max(10)
			.optional()
			.describe('Years to pay for'),
		enforce_premium: z
			.boolean()
			.optional()
			.describe(
				'Must be true for a premium name. Such a name costs more: read its price in domains.checkAvailability first',
			),
		extra_parameters: map
			.optional()
			.describe(
				'Extra parameters needed for some extensions. See this list for possible values.',
			),
		fqdn: z.string().min(1),
		nameservers_ips: z
			.record(z.string(), z.array(z.union([z.ipv4(), z.ipv6()])).min(1))
			.optional()
			.describe(
				'Only for glue records: the IP addresses of each nameserver under this domain',
			),
		owner: domainsDomainContactCreateInput,
		resellee_id: z.string().min(1).optional(),
		tech: domainsDomainContactCreateInput.optional(),
		template_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Template applied when the process is done. It must be a template ID as you can retrieve it using the Template API.',
			),
		mailbox_optin: z
			.boolean()
			.optional()
			.describe(
				'True adds two mailboxes, which are free for the first year only. Left out, this plugin asks for none',
			),
		authinfo: z.string().min(1).optional(),
		nameservers: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'List of new nameservers. Keep the current nameservers if omitted.',
			),
		dry_run: z
			.boolean()
			.optional()
			.describe(
				'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
			),
	}),
	'domainTransfers.get': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domainTransfers.restart': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'domainTransfers.check': z.strictObject({
		domain: segment.describe('Domain name.'),
		authinfo: z.string().min(1).optional(),
	}),
	'domainTransfers.resendApproval': z.strictObject({
		domain: segment.describe('Domain name.'),
		email: z.email(),
	}),
	'domainTransfers.setCode': z.strictObject({
		domain: segment.describe('Domain name.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
		authinfo: z.string().min(1),
	}),
	'domainOwner.getChange': z.strictObject({
		domain: segment,
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'domainOwner.change': z.strictObject({
		domain: segment,
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		admin: domainsContactChangeOwnerInput.optional(),
		bill: domainsContactChangeOwnerInput.optional(),
		tech: domainsContactChangeOwnerInput.optional(),
		owner: domainsContactChangeOwnerInput,
		dry_run: z
			.boolean()
			.optional()
			.describe(
				'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
			),
	}),
	'domainOwner.resendApproval': z.strictObject({
		domain: segment,
		email: z.email(),
	}),
	'linkedZones.listDomains': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe(
				'To search for a domain pattern. This parameter can be used more than once. You can also use special characters ? and * for pattern matching filters. ? represents a single character search and * means at least one character. For example, fo?.com will find foo.com but not foobar.com and fo*.com will find foo.com and foobar.com.',
			),
		zone_id: z
			.string()
			.min(1)
			.optional()
			.describe('The identifier of the zone resource.'),
	}),
	'linkedZones.getDomain': z.strictObject({
		domain: segment.describe('Domain name.'),
	}),
	'linkedZones.unlinkDomains': z.strictObject({
		domains: z.array(z.string().min(1)).min(1),
	}),
	'linkedZones.listTasks': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'linkedZones.getTask': z.strictObject({
		task_id: segment.describe('The identifier of the task resource.'),
	}),
	'linkedZones.list': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'linkedZones.create': z
		.strictObject({
			record_list: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						type: z.enum([
							'A',
							'AAAA',
							'ALIAS',
							'CAA',
							'CDS',
							'CNAME',
							'DNAME',
							'DS',
							'HTTPS',
							'KEY',
							'LOC',
							'MX',
							'NAPTR',
							'NS',
							'OPENPGPKEY',
							'PTR',
							'RP',
							'SOA',
							'SPF',
							'SRV',
							'SSHFP',
							'SVCB',
							'TLSA',
							'TXT',
							'WKS',
						]),
						ttl: z.number().int().min(300).max(2592000),
						values: z
							.array(
								z
									.string()
									.max(16384)
									.regex(/^[\x20-\x7E]+$/),
							)
							.min(1),
					}),
				)
				.min(1)
				.optional(),
			record_text: z
				.string()
				.min(1)
				.optional()
				.describe(
					'A text representation of the DNS zone file described in the RFC 1035.',
				),
			default_records: z.boolean().optional(),
			name: z.string().min(1).describe('Name of a zone.'),
		})
		.refine(
			(value) => !(value.record_list && value.record_text),
			'Give record_list or record_text, not both',
		),
	'linkedZones.get': z.strictObject({
		zone_id: segment.describe('The identifier of the zone resource.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'linkedZones.deploy': z.strictObject({
		zone_id: segment.describe('The identifier of the zone resource.'),
		deploy: z.boolean().describe('Deploy or deactivate the specified zone.'),
	}),
	'linkedZones.update': z
		.strictObject({
			zone_id: segment.describe('The identifier of the zone resource.'),
			name: z.string().min(1).optional().describe('Name of a zone.'),
			default_records: z
				.boolean()
				.optional()
				.describe(
					'Apply default values for DNS settings. This default records are applied when a new zone is created.',
				),
			record_text: z
				.string()
				.min(1)
				.optional()
				.describe(
					'A text representation of the DNS zone file described in the RFC 1035.',
				),
			record_list: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						type: z.enum([
							'A',
							'AAAA',
							'ALIAS',
							'CAA',
							'CDS',
							'CNAME',
							'DNAME',
							'DS',
							'HTTPS',
							'KEY',
							'LOC',
							'MX',
							'NAPTR',
							'NS',
							'OPENPGPKEY',
							'PTR',
							'RP',
							'SOA',
							'SPF',
							'SRV',
							'SSHFP',
							'SVCB',
							'TLSA',
							'TXT',
							'WKS',
						]),
						ttl: z.number().int().min(300).max(2592000),
						values: z
							.array(
								z
									.string()
									.max(16384)
									.regex(/^[\x20-\x7E]+$/),
							)
							.min(1),
					}),
				)
				.min(1)
				.optional(),
		})
		.refine((value) => changes(value, ['zone_id']), ANY)
		.refine(
			(value) => !(value.record_list && value.record_text),
			'Give record_list or record_text, not both',
		),
	'linkedZones.delete': z.strictObject({
		zone_id: segment.describe('The identifier of the zone resource.'),
	}),
	'linkedZones.linkDomains': z.strictObject({
		zone_id: segment.describe('The identifier of the zone resource.'),
		domains: z.array(z.string().min(1)).min(1),
	}),
	'dnsZones.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'dnsZones.create': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		fqdn: z.string().min(1).describe('The domain name'),
		zone: z
			.strictObject({
				items: z.array(dnsRecordInput).min(1).optional(),
				ttl: z
					.number()
					.int()
					.min(300)
					.max(2592000)
					.optional()
					.describe(
						'The TTL of the SOA record. Note that this is not a default TTL that will be used for the records in the zone.',
					),
			})
			.optional(),
	}),
	'dnsZones.get': z.strictObject({ fqdn: segment.describe('Domain name.') }),
	'dnsZones.setAutomaticSnapshots': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		automatic_snapshots: z
			.boolean()
			.describe(
				'Enable or disable the automatic creation of new snapshots when records are changed. Disabling this will improve performance of modifications for domains with a large number of records',
			),
	}),
	'dnsRecords.list': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
		rrset_type: z
			.enum([
				'A',
				'AAAA',
				'ALIAS',
				'CAA',
				'CDS',
				'CNAME',
				'DNAME',
				'DS',
				'HTTPS',
				'KEY',
				'LOC',
				'MX',
				'NAPTR',
				'NS',
				'OPENPGPKEY',
				'PTR',
				'RP',
				'SOA',
				'SPF',
				'SRV',
				'SSHFP',
				'SVCB',
				'TLSA',
				'TXT',
				'WKS',
			])
			.optional()
			.describe('Filter records by type'),
		sort_by: z.string().min(1).optional(),
	}),
	'dnsRecords.create': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_ttl: z
			.number()
			.int()
			.min(300)
			.max(2592000)
			.optional()
			.describe(
				'The time in seconds that DNS resolvers should cache this record',
			),
		rrset_values: z
			.array(z.string().min(1))
			.min(1)
			.describe('A list of values for this record'),
		rrset_type: z.enum([
			'A',
			'AAAA',
			'ALIAS',
			'CAA',
			'CDS',
			'CNAME',
			'DNAME',
			'DS',
			'HTTPS',
			'KEY',
			'LOC',
			'MX',
			'NAPTR',
			'NS',
			'OPENPGPKEY',
			'PTR',
			'RP',
			'SOA',
			'SPF',
			'SRV',
			'SSHFP',
			'SVCB',
			'TLSA',
			'TXT',
			'WKS',
		]),
		rrset_name: z.string().min(1).describe('Name of the record'),
	}),
	'dnsRecords.replaceAll': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		items: z.array(dnsRecordInput).min(1),
		remove_apex_ns: z
			.boolean()
			.optional()
			.describe(
				'The default behavior is to keep the NS records on @ if they already exist and no NS where provided in the body. Setting remove_apex_ns to true will remove the NS records in all cases. (Note that having no NS record is a valid configuration, the default ones will be used by the current nameservers)',
			),
	}),
	'dnsRecords.deleteAll': z.strictObject({
		fqdn: segment.describe('Domain name.'),
	}),
	'dnsRecords.listByName': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_name: segment.describe('Name of the record.'),
	}),
	'dnsRecords.createForName': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_name: segment.describe('Name of the record.'),
		rrset_ttl: z
			.number()
			.int()
			.min(300)
			.max(2592000)
			.optional()
			.describe(
				'The time in seconds that DNS resolvers should cache this record',
			),
		rrset_values: z
			.array(z.string().min(1))
			.min(1)
			.describe('A list of values for this record'),
		rrset_type: z.enum([
			'A',
			'AAAA',
			'ALIAS',
			'CAA',
			'CDS',
			'CNAME',
			'DNAME',
			'DS',
			'HTTPS',
			'KEY',
			'LOC',
			'MX',
			'NAPTR',
			'NS',
			'OPENPGPKEY',
			'PTR',
			'RP',
			'SOA',
			'SPF',
			'SRV',
			'SSHFP',
			'SVCB',
			'TLSA',
			'TXT',
			'WKS',
		]),
	}),
	'dnsRecords.replaceByName': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_name: segment.describe('Name of the record.'),
		items: z.array(dnsRecordWithTypeInput).min(1),
	}),
	'dnsRecords.deleteByName': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_name: segment.describe('Name of the record.'),
	}),
	'dnsRecords.get': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_name: segment.describe('Name of the record.'),
		rrset_type: recordType().describe('Type of the record'),
	}),
	'dnsRecords.createForType': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_name: segment.describe('Name of the record.'),
		rrset_type: recordType().describe('Type of the record'),
		rrset_ttl: z
			.number()
			.int()
			.min(300)
			.max(2592000)
			.optional()
			.describe(
				'The time in seconds that DNS resolvers should cache this record',
			),
		rrset_values: z
			.array(z.string().min(1))
			.min(1)
			.describe('A list of values for this record'),
	}),
	'dnsRecords.replace': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_name: segment.describe('Name of the record.'),
		rrset_type: recordType().describe('Type of the record'),
		rrset_ttl: z
			.number()
			.int()
			.min(300)
			.max(2592000)
			.optional()
			.describe(
				'The time in seconds that DNS resolvers should cache this record',
			),
		rrset_values: z
			.array(z.string().min(1))
			.min(1)
			.describe('A list of values for this record'),
	}),
	'dnsRecords.changeValues': z
		.strictObject({
			fqdn: segment.describe('Domain name.'),
			rrset_name: segment.describe('Name of the record.'),
			rrset_type: recordType().describe('Type of the record'),
			add_rrset_values: z
				.array(
					z
						.string()
						.max(16384)
						.regex(/^[\x20-\x7E]+$/),
				)
				.optional()
				.describe('Resource record set values to add in a DNS zone.'),
			remove_rrset_values: z
				.array(
					z
						.string()
						.max(16384)
						.regex(/^[\x20-\x7E]+$/),
				)
				.optional()
				.describe('Resource record set values to remove from a DNS zone.'),
			rrset_ttl: z
				.number()
				.int()
				.min(300)
				.max(2592000)
				.optional()
				.describe(
					'The time in seconds that DNS resolvers should cache this record.',
				),
		})
		.refine(
			(value) => changes(value, ['fqdn', 'rrset_name', 'rrset_type']),
			ANY,
		)
		.refine(
			(value) =>
				!value.add_rrset_values?.some((one) =>
					value.remove_rrset_values?.includes(one),
				),
			'A value is in both lists',
		),
	'dnsRecords.delete': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_name: segment.describe('Name of the record.'),
		rrset_type: recordType().describe('Type of the record'),
	}),
	'dnsZones.getNameservers': z.strictObject({
		fqdn: segment.describe('Domain name.'),
	}),
	'zoneKeys.list': z.strictObject({ fqdn: segment.describe('Domain name.') }),
	'zoneKeys.create': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		flags: z
			.union([z.literal(256), z.literal(257)])
			.describe('Key flags (ZSK=256, KSK=257)'),
	}),
	'zoneKeys.get': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		id: segment.describe('Key identifier'),
	}),
	'zoneKeys.restore': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		id: segment.describe('Key identifier'),
	}),
	'zoneKeys.delete': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		id: segment.describe('Key identifier'),
	}),
	'secondaryServers.list': z.strictObject({
		fqdn: segment.describe('Domain name.'),
	}),
	'secondaryServers.add': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		ip: z.union([z.ipv4(), z.ipv6()]).describe('IP address (v4 or v6)'),
	}),
	'secondaryServers.remove': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		ip: z.union([z.ipv4(), z.ipv6()]).describe('IP address (v4 or v6)'),
	}),
	'tsigKeys.listForDomain': z.strictObject({
		fqdn: segment.describe('Domain name.'),
	}),
	'tsigKeys.attach': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		id: segment.describe('TSIG identifier'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
	}),
	'tsigKeys.detach': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		id: segment.describe('TSIG identifier'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
	}),
	'dnsSnapshots.list': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
		automatic: z
			.boolean()
			.optional()
			.describe('Only list automatic/non-automatic snapshots'),
		sort_by: z
			.enum(['date_created', '-date_created'])
			.optional()
			.describe(
				'Allow sorting result by creation date or reverse creation date',
			),
	}),
	'dnsSnapshots.create': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Optional name for the snapshot. When not specified, the name will be today's date with an incremental number added to it",
			),
	}),
	'dnsSnapshots.get': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		id: segment.describe('Snapshot identifier'),
	}),
	'dnsSnapshots.rename': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		id: segment.describe('Snapshot identifier'),
		name: z.string().min(1).describe('New snapshot name'),
	}),
	'dnsSnapshots.delete': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		id: segment.describe('Snapshot identifier'),
	}),
	'dnsRecords.addVerification': z.strictObject({
		fqdn: segment.describe('Domain name.'),
		rrset_name: segment.describe(
			'The name of the validation record (e.g., _acme-challenge)',
		),
		rrset_type: z
			.enum(['TXT', 'CNAME'])
			.describe('The type of the validation record'),
		rrset_values: z
			.array(z.string().min(1))
			.min(1)
			.describe('List of values to add to the record.'),
	}),
	'tsigKeys.list': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'tsigKeys.create': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
	}),
	'tsigKeys.get': z.strictObject({
		id: segment,
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'dnsZones.getDefaultNameservers': z.strictObject({
		fqdn: segment.describe('Domain name.'),
	}),
	'dnsRecords.listTypes': z.strictObject({}),
	'mailDomains.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'mailDomains.get': z.strictObject({ domain: segment.describe('The domain') }),
	'mailDomains.validate': z.strictObject({
		domain: segment.describe('The domain'),
		records_to_validate: z
			.array(z.string().min(1))
			.min(1)
			.describe('List of elements to validate'),
	}),
	'mailForwards.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Filter the list by source or destination.'),
		sort_by: z
			.enum(['source', '-source'])
			.optional()
			.describe('Result sorting field.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'mailForwards.create': z.strictObject({
		source: z.email().describe('The source email address.'),
		destinations: z
			.array(z.email())
			.min(1)
			.describe('A list of email addresses.'),
	}),
	'mailForwards.update': z.strictObject({
		source: segment,
		destinations: z
			.array(z.email())
			.min(1)
			.describe('A list of email addresses.'),
	}),
	'mailForwards.delete': z.strictObject({ source: segment }),
	'mailboxes.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Search by login, complete email or domain name.'),
		domain_part: z.string().min(1).optional().describe('Filter by exact fqdn'),
		local_part: z.string().min(1).optional().describe('Filter by exact login'),
		address: z.string().min(1).optional().describe('Filter by exact login'),
		sort_by: z
			.enum([
				'id',
				'-id',
				'local_part',
				'-local_part',
				'config_name',
				'-config_name',
				'expire_at',
				'-expire_at',
				'quota',
				'-quota',
				'autorenew',
				'-autorenew',
			])
			.optional()
			.describe('Result sorting field.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'mailboxes.create': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		config_name: z
			.string()
			.min(1)
			.describe(
				'Specify the config of the product (standard/premium/business).',
			),
		duration_month: z
			.union([z.literal(1), z.literal(12)])
			.optional()
			.describe('The duration of the subscription 1 or 12 month(s).'),
		email: z.email(),
		password: z.string().min(8).max(200).describe('Password of the mailbox.'),
		aliases: z
			.array(z.string().min(1))
			.optional()
			.describe(
				'Other names before the @, such as info. * catches every address of the domain that nobody else has',
			),
	}),
	'mailboxes.get': z.strictObject({
		email: segment.describe('The email address'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'mailboxes.update': z
		.strictObject({
			email: segment.describe('The email address'),
			config_name: z
				.enum(['standard', 'premium'])
				.optional()
				.describe(
					'You can change the offer of your mailbox updating your config_name it can be standard (10GB) or premium (50 GB).',
				),
			password: z
				.string()
				.min(8)
				.max(200)
				.optional()
				.describe(
					'New password: 8 to 200 characters with an upper-case letter, 3 numbers and a special character. The old one stops working',
				),
			aliases: z
				.array(z.string().min(1))
				.optional()
				.describe(
					'Other names before the @ of this mailbox, such as info. * catches every address that nobody else has. Give the whole list from mailboxes.get with your change, since Gandi does not say what happens to names left out',
				),
			autorenew: mailboxMailboxAutorenewInput.optional(),
			responder: mailboxResponderInput.optional(),
			antispam: z.boolean().optional().describe('Enable or disable antispam.'),
		})
		.refine((value) => changes(value, ['email']), ANY)
		.refine(
			(value) =>
				!value.responder?.starts_at ||
				!value.responder.ends_at ||
				Date.parse(value.responder.starts_at) <
					Date.parse(value.responder.ends_at),
			'responder.ends_at is before starts_at',
		),
	'mailboxes.delete': z.strictObject({
		email: segment.describe('The email address'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. The organization that owns the record',
			),
	}),
	'mailboxes.renew': z.strictObject({
		email: segment.describe('The email address'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		duration: z
			.union([z.literal(1), z.literal(12)])
			.describe('Months to add. You pay for them'),
		dry_run: z
			.boolean()
			.optional()
			.describe(
				'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
			),
	}),
	'mailSlots.listProducts': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'mailSlots.buy': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		config_name: z
			.enum(['standard', 'premium'])
			.describe('standard has 10 GB, premium 50 GB'),
		duration_month: z
			.union([z.literal(1), z.literal(12)])
			.describe('The duration of the subscription 1 or 12 month(s).'),
		quantity: z
			.number()
			.int()
			.min(1)
			.describe('The quantity of slots to purchase.'),
		autorenew: z
			.boolean()
			.optional()
			.describe('true to enable the autorenewal.'),
	}),
	'mailSlots.getUsage': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
	}),
	'mailSlots.list': z.strictObject({
		webhosting_pack: z
			.boolean()
			.optional()
			.describe('Filter the list by slot linked to a webhosting pack'),
		refundable: z
			.enum(['true', 'false'])
			.optional()
			.describe('Filter the list by slots that are refundable'),
		config_name: z
			.string()
			.min(1)
			.optional()
			.describe('Filter the list by configuration name'),
		last_paid_duration: z
			.union([z.literal(1), z.literal(12)])
			.optional()
			.describe('Filters the list by last paid duration'),
		expires_at_gte: DAY_TIME.optional().describe('Slot expiration date.'),
		expires_at_lte: DAY_TIME.optional().describe('Slot expiration date.'),
		sort_by: z
			.enum(['refund_expires_at', '-refund_expires_at'])
			.optional()
			.describe('Used to specify how you want the results sorted.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'mailSlots.get': z.strictObject({
		slot_id: segment.describe('Identifier of the slot, an uuid.'),
	}),
	'organizations.getUser': z.strictObject({}),
	'organizations.list': z.strictObject({
		permission: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filters the list by the permission the authenticated user has on that organization and products in it.',
			),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Filters the list by exact name.'),
		type: z
			.enum(['individual', 'company', 'association', 'publicbody'])
			.optional()
			.describe('Filters the list by type of organization.'),
		sort_by: z
			.enum(['name', 'type', 'id'])
			.optional()
			.describe('Used to specify how you want the results sorted.'),
	}),
	'organizations.create': z.strictObject({
		name: z.string().min(1).describe('Unique name of the organization.'),
		type: z
			.enum(['company', 'association', 'publicbody'])
			.describe('The type of the organization.'),
		orgname: z
			.string()
			.min(1)
			.describe(
				'The company, association, or public body name of the organization.',
			),
		email: z.email().describe('The email address of the organization.'),
		firstname: z
			.string()
			.min(1)
			.describe('The first name of the organization.'),
		lastname: z.string().min(1).describe('The last name of the organization.'),
		phone: z.string().min(1).describe('phone number.'),
		streetaddr: z
			.string()
			.min(1)
			.describe('the street address of the organization.'),
		streetaddr2: z
			.string()
			.min(1)
			.optional()
			.describe('additional street address info of the organization.'),
		city: z.string().min(1).describe('the city name of the address.'),
		zip: z.string().min(1).optional().describe('zip code of the address.'),
		state: z
			.string()
			.min(1)
			.optional()
			.describe('state ISO code of the address.'),
		country: z
			.string()
			.min(1)
			.optional()
			.describe('country ISO code of the address.'),
		fax: z.string().min(1).optional().describe('fax number.'),
		lang: z
			.string()
			.min(1)
			.optional()
			.describe('language of the organization for emails.'),
		siren: z
			.string()
			.min(1)
			.optional()
			.describe('The siren number of the organization.'),
		vat_number: z
			.string()
			.min(1)
			.optional()
			.describe('The VAT number of the organization.'),
		reseller: z
			.boolean()
			.optional()
			.describe('Flag to set the organization as reseller.'),
		reference: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Optional text to display on the invoice, such as your own reference info.',
			),
	}),
	'organizations.get': z.strictObject({
		org_id: segment.describe('Organization ID.'),
	}),
	'organizations.update': z
		.strictObject({
			org_id: segment.describe('Organization ID.'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Unique name of the organization.'),
			email: z
				.email()
				.optional()
				.describe('The email address of the organization.'),
			firstname: z
				.string()
				.min(1)
				.optional()
				.describe('The first name of the organization.'),
			lastname: z
				.string()
				.min(1)
				.optional()
				.describe('The last name of the organization.'),
			phone: z.string().min(1).optional().describe('phone number.'),
			streetaddr: z
				.string()
				.min(1)
				.optional()
				.describe('the street address of the organization.'),
			streetaddr2: z
				.string()
				.min(1)
				.optional()
				.describe('additional street address info of the organization.'),
			city: z
				.string()
				.min(1)
				.optional()
				.describe('the city name of the address.'),
			zip: z
				.string()
				.min(1)
				.optional()
				.describe('zip (postal) code of the address.'),
			state: z
				.string()
				.min(1)
				.optional()
				.describe('Country subdivisions(ISO 3166-2) of the address.'),
			country: z
				.string()
				.min(1)
				.optional()
				.describe('country (ISO 3166-1 alpha-2) code of the address.'),
			fax: z.string().min(1).optional().describe('fax number.'),
			lang: z
				.enum(['en', 'es', 'fr', 'ja', 'zh-hans', 'zh-hant'])
				.optional()
				.describe('language code of the organization for emails.'),
			siren: z
				.string()
				.min(1)
				.optional()
				.describe('The siren number of the organization.'),
			vat_number: z
				.string()
				.min(1)
				.optional()
				.describe('The VAT number of the organization.'),
			reseller: z
				.boolean()
				.optional()
				.describe(
					'Set the organization as reseller if true, cannot be set to false.',
				),
			reference: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Optional text to display on the invoice, such as your own reference info.',
				),
		})
		.refine((value) => changes(value, ['org_id']), ANY),
	'organizations.delete': z.strictObject({
		org_id: segment.describe('Organization ID.'),
	}),
	'customers.list': z.strictObject({
		org_id: segment.describe('Organization ID.'),
		permission: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filters the list by the permission the authenticated user has on that organization and products in it.',
			),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Filters the list by name, with optional patterns.'),
		sort_by: z
			.enum(['name', 'type', 'id'])
			.optional()
			.describe('Used to specify how you want the results sorted.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'customers.create': z.strictObject({
		org_id: segment.describe('Organization ID.'),
		type: z
			.enum(['individual', 'company', 'association', 'publicbody'])
			.describe('Type of the customer organization.'),
		firstname: z.string().min(1).describe('First name.'),
		lastname: z.string().min(1).describe('Last name.'),
		orgname: z.string().min(1).optional().describe('Organization legal name.'),
		email: z.email(),
		streetaddr: z.string().min(1).describe('Street address.'),
		streetaddr2: z
			.string()
			.min(1)
			.optional()
			.describe('Apt. number, suite, building, etc.'),
		zip: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Postal (zip) code, see also https://en.wikipedia.org/wiki/List_of_postal_codes.',
			),
		city: z.string().min(1),
		country: z.string().min(1).describe('Country code.'),
		state: z.string().min(1).optional().describe('State/Province/Region.'),
		phone: z.string().min(1),
		fax: z.string().min(1).optional(),
		reference: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Optional text to display on the invoice, such as your own customer reference info.',
			),
	}),
	'customers.get': z.strictObject({
		org_id: segment.describe('Organization ID.'),
		id: segment.describe('Customer ID.'),
	}),
	'customers.update': z
		.strictObject({
			org_id: segment.describe('Organization ID.'),
			id: segment.describe('Customer ID.'),
			email: z
				.email()
				.optional()
				.describe('The email address of the customer.'),
			sync_contact_email: z
				.enum(['never', 'match', 'always'])
				.optional()
				.describe(
					"If the customer owns domains, the update of the email can automatically propagate the update of the email of the owners of domains. By default, the change is not propagated. If 'match' is chosen, the domains' owners that have the same email are updated, if 'always' is chosen, then the email is always updated.",
				),
			firstname: z
				.string()
				.min(1)
				.optional()
				.describe(
					"The first name of the customer; clients with type 'individual' cannot update their firstname.",
				),
			lastname: z
				.string()
				.min(1)
				.optional()
				.describe(
					"The last name of the customer; clients with type 'individual' cannot update their lastname.",
				),
			phone: z
				.string()
				.min(1)
				.optional()
				.describe('phone number of the customer.'),
			streetaddr: z
				.string()
				.min(1)
				.optional()
				.describe('the street address of the customer.'),
			streetaddr2: z
				.string()
				.min(1)
				.optional()
				.describe('additional street address info of the customer.'),
			city: z
				.string()
				.min(1)
				.optional()
				.describe('the city name of the address.'),
			zip: z
				.string()
				.min(1)
				.optional()
				.describe('zip (postal) code of the address.'),
			state: z
				.string()
				.min(1)
				.optional()
				.describe('Country subdivisions (ISO 3166-2) of the address.'),
			country: z
				.string()
				.min(1)
				.optional()
				.describe('country (ISO 3166-1 alpha-2) code of the address.'),
			fax: z.string().min(1).optional().describe('fax number.'),
			lang: z
				.enum(['en', 'es', 'fr', 'ja', 'zh-hans', 'zh-hant'])
				.optional()
				.describe('language code of the organization for emails.'),
			siren: z
				.string()
				.min(1)
				.optional()
				.describe('The siren number of the organization.'),
			vat_number: z
				.string()
				.min(1)
				.optional()
				.describe('The VAT number of the organization.'),
			reference: z
				.string()
				.min(1)
				.optional()
				.describe('reference field written on every invoice.'),
		})
		.refine(
			(value) => changes(value, ['org_id', 'id', 'sync_contact_email']),
			ANY,
		),
	'customers.delete': z.strictObject({
		org_id: segment.describe('Organization ID.'),
		id: segment.describe('Customer ID.'),
	}),
	'customers.release': z.strictObject({
		org_id: segment.describe('Organization ID.'),
		customer_id: id.describe('Customer ID, from customers.list'),
	}),
	'hostingApps.list': z.strictObject({
		database: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filters the list with the database they can use, with optional patterns.',
			),
		language: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filters the list by the language they use, with optional patterns.',
			),
		name: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filters the list by application name, with optional patterns.',
			),
		sort_by: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Indicate the field used to sort the results. The field's name may start with - to reverse the order.",
			),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'hostingApps.get': z.strictObject({
		application_name: segment.describe('Name of an application.'),
	}),
	'hosting.list': z.strictObject({
		fqdn: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filters the list by vhost domain name, with optional patterns.\\ The FQDN must be encoded in ASCII form (Punycode).',
			),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Filters the list by instance name, with optional patterns.'),
		size: z
			.enum([
				's',
				's+',
				'm',
				'l',
				'xl',
				'xxl',
				'starter',
				'advanced',
				'pro',
				'business',
			])
			.optional()
			.describe('Filters the list by instance size.'),
		sort_by: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Indicate the field used to sort the results. The field's name may start with - to reverse the order.",
			),
		status: z
			.enum([
				'waiting_bill',
				'being_created',
				'active',
				'paused',
				'locked',
				'being_deleted',
			])
			.optional()
			.describe('Filters the list by instance status.'),
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. Give it for records of another organization',
			),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'hosting.create': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		type: z
			.strictObject({
				database: z.strictObject({
					name: z.enum(['mysql', 'pgsql']),
					version: z.string().min(1).optional(),
				}),
				language: z.strictObject({
					name: z.enum(['php', 'python', 'nodejs', 'ruby']),
					version: z.string().min(1).optional(),
				}),
			})
			.describe(
				'The database and language to use for the Web Hosting instance.',
			),
		snapshot_enabled: z
			.boolean()
			.optional()
			.describe(
				"If true, automatic snapshots will be enabled for this instance. Please note that a snapshot doesn't replace a proper backup.",
			),
		duration: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'The duration your instance will be created for in duration_unit. If none given the instance will be created for a month.',
			),
		storage_additional_size: z
			.number()
			.int()
			.min(0)
			.max(1004)
			.optional()
			.describe('Additional storage amount for the instance in GB'),
		size: z
			.enum(['starter', 'advanced', 'pro', 'business'])
			.describe('The size of the instance'),
		vhosts: z
			.array(
				z.strictObject({
					fqdn: z.string().min(1),
					linked_dns_zone: z
						.strictObject({
							allow_alteration: z.boolean().optional(),
							allow_alteration_override: z.boolean().optional(),
						})
						.optional(),
					with_free_ssl: z.boolean().optional(),
					https_strategy: z
						.enum([
							'HTTP_only',
							'allow_HTTP_and_HTTPS',
							'redirect_HTTP_to_HTTPS',
						])
						.optional(),
					application: simplehostingApplicationBaseInput.optional(),
				}),
			)
			.min(1)
			.optional()
			.describe('Creates the described vhosts on the instance on creation'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The name of the instance, if none is given a name will be generated.',
			),
		autorenew: z
			.boolean()
			.optional()
			.describe(
				'If true, the instance will automatically be renewed upon expiration, ensure you have set up a payment method linked to your prepaid or that your prepaid has enough money.',
			),
		location: z
			.enum(['FR', 'LU'])
			.describe('Indicates where the instance will be created.'),
		authentication: z
			.strictObject({
				password: z
					.string()
					.min(1)
					.describe(
						'The password for sftp, git and advanced control panel access. Hashed passwords are not accepted.',
					),
				ssh_keys: z
					.array(z.string().min(1))
					.min(1)
					.optional()
					.describe(
						'SSH public keys for sftp and git access in OpenSSH format.',
					),
				keys: z
					.array(z.string().min(1))
					.min(1)
					.optional()
					.describe(
						'IDs of SSH public keys registered through our SSH keys API.',
					),
			})
			.optional()
			.describe(
				'If this field is absent, instance storage cannot be accessed through sftp and the advanced control panel will be unavailable until a password is set. Username and hostname to connect to will be available in instance details once created.',
			),
		domain: z
			.strictObject({
				fqdn: z.string().min(1),
				extra_parameters: map
					.optional()
					.describe(
						'Extra parameters needed for some extensions. See this list for possible values.',
					),
				lang: z
					.string()
					.min(1)
					.optional()
					.describe(
						'ISO-639-2 language code of the domain, required for some IDN domains.',
					),
				admin: simplehostingInstanceDomainDomainContactCreateInput.optional(),
				bill: simplehostingInstanceDomainDomainContactCreateInput.optional(),
				owner: simplehostingInstanceDomainDomainContactCreateInput,
				tech: simplehostingInstanceDomainDomainContactCreateInput.optional(),
			})
			.optional()
			.describe(
				'To register a free domain name that will be linked to Web Hosting instance.',
			),
		dry_run: z
			.boolean()
			.optional()
			.describe(
				'If true, Gandi only checks the values and does not do it. The answer then has status and errors',
			),
	}),
	'hosting.get': z.strictObject({
		instance_id: segment.describe('UUID of an instance.'),
	}),
	'hosting.update': z
		.strictObject({
			instance_id: segment.describe('UUID of an instance.'),
			name: z.string().min(1).optional(),
			password: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The password for sftp, git and advanced control panel access. Hashed passwords are not accepted.',
				),
			snapshot_enabled: z
				.boolean()
				.optional()
				.describe(
					'If true, automatic snapshots will be enabled for this instance.',
				),
			size: z
				.enum(['s+', 'm', 'l', 'xxl'])
				.optional()
				.describe(
					'Resize the instance (triggering a payment). Only supported for s, s+, m, l, xl, and xxl instances.',
				),
			storage_additional_size: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('More storage in GB. It costs money and can only grow'),
			language_id: z
				.string()
				.min(1)
				.optional()
				.describe(
					'UUID of the language to upgrade to. This value can be found in the upgrade_to field of the return of a GET of this instance (which lists the available upgrades).',
				),
			booster: z.boolean().optional(),
			booster_options: z
				.strictObject({
					size: z
						.enum([
							's',
							's+',
							'm',
							'l',
							'xl',
							'xxl',
							'starter',
							'advanced',
							'pro',
							'business',
							'boosted',
						])
						.optional(),
				})
				.optional(),
		})
		.refine((value) => changes(value, ['instance_id']), ANY),
	'hosting.delete': z.strictObject({
		instance_id: segment.describe('UUID of an instance.'),
	}),
	'hosting.runAction': z.strictObject({
		instance_id: segment.describe('UUID of an instance.'),
		action: z.enum(['restart', 'console', 'reset_database_password']),
	}),
	'hosting.getUsage': z.strictObject({
		instance_id: segment.describe('UUID of an instance.'),
	}),
	'hostingSites.list': z.strictObject({
		instance_id: segment.describe('UUID of an instance.'),
		fqdn: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filters the list by vhost domain name, with optional patterns.\\ The FQDN must be encoded in ASCII form (Punycode).',
			),
		sort_by: z
			.string()
			.min(1)
			.optional()
			.describe(
				"Indicate the field used to sort the results. The field's name may start with - to reverse the order.",
			),
		status: z
			.enum([
				'being_created',
				'running',
				'being_deleted',
				'locked',
				'waiting_ownership',
				'ownership_validated',
				'validation_failed',
			])
			.optional()
			.describe('Filters the list by vhost status.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'hostingSites.create': z.strictObject({
		instance_id: segment.describe('UUID of an instance.'),
		fqdn: z.string().min(1).describe('fqdn of the vhost.'),
		linked_dns_zone: z
			.strictObject({
				allow_alteration: z
					.boolean()
					.describe(
						'True if you authorized Gandi to modify your DNS zone so that your vhost points to our Web Hosting public endpoints. If set to True and your DNS zone is managed by our liveDNS platform, you will not have to manually change your DNS configuration to validate your vhost ownership. Check last_checked_status to validate.',
					),
				allow_alteration_override: z
					.boolean()
					.optional()
					.describe(
						'True to override your DNS zone if there already is a record on your vhost fqdn.',
					),
			})
			.optional(),
		application: simplehostingApplicationBaseInput.optional(),
	}),
	'hostingSites.get': z.strictObject({
		instance_id: segment.describe('UUID of an instance.'),
		vhost_fqdn: segment.describe('fqdn of a vhost.'),
	}),
	'hostingSites.update': z
		.strictObject({
			instance_id: segment.describe('UUID of an instance.'),
			vhost_fqdn: segment.describe('fqdn of a vhost.'),
			application: simplehostingApplicationBaseInput.optional(),
			https_strategy: z
				.enum(['HTTP_only', 'allow_HTTP_and_HTTPS', 'redirect_HTTP_to_HTTPS'])
				.optional()
				.describe(
					'Describes the strategy used regarding secure connection to your vhost (HTTP/HTTPS). This field is only present if you have a certificate.',
				),
			linked_dns_zone: z
				.strictObject({
					allow_alteration: z
						.boolean()
						.describe(
							'True if you authorized Gandi to modify your DNS zone so that your vhost points to our Web Hosting public endpoints. If set to True and your DNS zone is managed by our liveDNS platform, you will not have to manually change your DNS configuration to validate your vhost ownership. Check last_checked_status to validate.',
						),
					allow_alteration_override: z
						.boolean()
						.optional()
						.describe(
							'True to override your DNS zone if there already is a record to link your instance to your vhost fqdn.',
						),
				})
				.optional(),
		})
		.refine((value) => changes(value, ['instance_id', 'vhost_fqdn']), ANY),
	'hostingSites.delete': z.strictObject({
		instance_id: segment.describe('UUID of an instance.'),
		vhost_fqdn: segment.describe('fqdn of a vhost.'),
	}),
	'hostingSites.clearCache': z.strictObject({
		instance_id: segment.describe('UUID of an instance.'),
		vhost_fqdn: segment.describe('fqdn of a vhost.'),
	}),
	'domainTemplates.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		per_page: z.number().int().min(1).optional().describe('Rows on a page'),
	}),
	'domainTemplates.create': z.strictObject({
		sharing_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Organization ID, from organizations.list. This organization owns the result and pays for it',
			),
		name: z
			.string()
			.min(1)
			.describe(
				"Template's name. Please note that this name must be unique within an organization.",
			),
		description: z.string().min(1).optional().describe('Template description.'),
		payload: templatePayloadInput.describe(
			'The payload is the actual "recipe" of your template. Each property, or namespace, is optional.',
		),
	}),
	'domainTemplates.get': z.strictObject({
		id: segment.describe('Template ID.'),
	}),
	'domainTemplates.apply': z.strictObject({
		id: segment.describe('Template ID.'),
		object_id: z
			.string()
			.min(1)
			.describe('The id of the domain from domains.list, not its name'),
	}),
	'domainTemplates.update': z
		.strictObject({
			id: segment.describe('Template ID.'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe(
					"Template's name. Please note that this name must be unique within an organization.",
				),
			description: z
				.string()
				.min(1)
				.optional()
				.describe('Template description.'),
			payload: templatePayloadInput
				.optional()
				.describe(
					'The payload is the actual "recipe" of your template. Each property, or namespace, is optional.',
				),
		})
		.refine((value) => changes(value, ['id']), ANY),
	'domainTemplates.delete': z.strictObject({
		id: segment.describe('Template ID.'),
	}),
	'domainTemplates.getRun': z.strictObject({
		id: segment.describe('Dispatch ID.'),
	}),
};

export const gandiEndpointOutputSchemas = {
	'acme.getPrices': z.array(
		z.looseObject({
			product: z
				.looseObject({
					name: text.nullish(),
					params: z
						.looseObject({
							provider: text.nullish(),
							validation_type: text.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			process: text.nullish(),
			grid: text.nullish(),
			currency: text.nullish(),
			price_before_taxes: text.nullish(),
			price_after_taxes: text.nullish(),
			min_duration: count.nullish(),
			max_duration: count.nullish(),
			duration_unit: text.nullish(),
			tax_rate: text.nullish(),
			taxes: z
				.array(
					z.looseObject({
						label: text.nullish(),
						name: text.nullish(),
						rate: text.nullish(),
						type: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'acme.quote': z.array(
		z.looseObject({
			product: z
				.looseObject({
					name: text.nullish(),
					params: z
						.looseObject({
							provider: text.nullish(),
							validation_type: text.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			process: text.nullish(),
			grid: text.nullish(),
			currency: text.nullish(),
			price_before_taxes: text.nullish(),
			price_after_taxes: text.nullish(),
			min_duration: count.nullish(),
			max_duration: count.nullish(),
			duration_unit: text.nullish(),
			tax_rate: text.nullish(),
			taxes: z
				.array(
					z.looseObject({
						label: text.nullish(),
						name: text.nullish(),
						rate: text.nullish(),
						type: text.nullish(),
					}),
				)
				.nullish(),
			quantity: count.nullish(),
		}),
	),
	'acme.listSubscriptions': counted(
		z.array(
			z.looseObject({
				subscription_id: text.nullish(),
				provider: text.nullish(),
				validation_type: text.nullish(),
				status: text.nullish(),
				eab_id: text.nullish(),
				eab_hmac: text.nullish(),
				created_at: text.nullish(),
				ends_at: text.nullish(),
				years: text.nullish(),
				name: text.nullish(),
				server_url: text.nullish(),
			}),
		),
	),
	'acme.createSubscription': z.looseObject({ message: text }),
	'acme.getSubscription': z.looseObject({
		subscription_id: text.nullish(),
		provider: text.nullish(),
		validation_type: text.nullish(),
		status: text.nullish(),
		eab_id: text.nullish(),
		eab_hmac: text.nullish(),
		created_at: text.nullish(),
		ends_at: text.nullish(),
		years: text.nullish(),
		name: text.nullish(),
		server_url: text.nullish(),
	}),
	'acme.renameSubscription': z.looseObject({ message: text }),
	'acme.deleteSubscription': z.string().regex(/^$/).nullable(),
	'acme.listAccounts': counted(
		z.array(
			z.looseObject({
				id: text.nullish(),
				external_id: text.nullish(),
				status: text.nullish(),
				created_at: text.nullish(),
				deleted_at: text.nullish(),
				ip: text.nullish(),
				last_activity: text.nullish(),
				subscription_id: text.nullish(),
			}),
		),
	),
	'acme.getAccount': z.looseObject({
		id: text,
		external_id: text.nullish(),
		status: text.nullish(),
		created_at: text.nullish(),
		deleted_at: text.nullish(),
		ip: text.nullish(),
		last_activity: text.nullish(),
		subscription_id: text.nullish(),
	}),
	'acme.listDomains': counted(
		z.array(
			z.looseObject({
				hostname: text.nullish(),
				hostname_ulabel: text.nullish(),
				is_wildcard: text.nullish(),
				status: text.nullish(),
				created_at: text.nullish(),
				deleted_at: text.nullish(),
				subscription_id: text.nullish(),
			}),
		),
	),
	'acme.updateDomains': z.looseObject({ message: text }),
	'acme.getDomain': z.looseObject({
		hostname: text.nullish(),
		hostname_ulabel: text.nullish(),
		is_wildcard: text.nullish(),
		status: text.nullish(),
		created_at: text.nullish(),
		deleted_at: text.nullish(),
		subscription_id: text.nullish(),
	}),
	'billing.get': billingAccountInfosReply,
	'billing.getForOrganization': billingAccountInfosReply,
	'billing.getPrices': z.looseObject({
		currency: text.nullish(),
		grid: text.nullish(),
		taxes: z.array(billingProductTaxReply),
		products: z.array(billingProductReply),
		total: count.nullish(),
	}),
	'certificates.previewValidation': z.looseObject({
		dcv_method: text.nullish(),
		fqdns: z.array(text),
		altnames: z.array(text),
		dns_records: z.array(text).nullish(),
		md5: text.nullish(),
		messages: z.array(text).nullish(),
		raw_messages: z.array(z.array(text)).nullish(),
		sha256: text.nullish(),
	}),
	'certificates.list': counted(z.array(certCertInfoReply)),
	'certificates.create': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'certificates.get': z.looseObject({
		altnames: z.array(text).nullish(),
		altnames_unicode: z.array(text).nullish(),
		assumed_name: text.nullish(),
		business_category: text.nullish(),
		card_pay_trustlogo: flag.nullish(),
		cert: text.nullish(),
		cn: text.nullish(),
		cn_unicode: text.nullish(),
		contact: z
			.looseObject({
				city: text.nullish(),
				country: text.nullish(),
				email: text.nullish(),
				family: text.nullish(),
				given: text.nullish(),
				orgname: text.nullish(),
				state: text.nullish(),
				streetaddr: text.nullish(),
				zip: text.nullish(),
			})
			.nullish(),
		csr: text.nullish(),
		dates: z
			.looseObject({
				created_at: text.nullish(),
				ends_at: text.nullish(),
				started_at: text.nullish(),
				subscription_ends_at: text.nullish(),
				updated_at: text.nullish(),
			})
			.nullish(),
		dcv_method: text.nullish(),
		error_msg: text.nullish(),
		href: text.nullish(),
		ida: z
			.looseObject({
				email: text.nullish(),
				fax: text.nullish(),
				tel: text.nullish(),
			})
			.nullish(),
		intermediate: text.nullish(),
		joi: z
			.looseObject({
				country: text.nullish(),
				locality: text.nullish(),
				state: text.nullish(),
			})
			.nullish(),
		middleman: z
			.looseObject({
				city: text.nullish(),
				country: text.nullish(),
				email: text.nullish(),
				family: text.nullish(),
				given: text.nullish(),
				orgname: text.nullish(),
				state: text.nullish(),
				streetaddr: text.nullish(),
				zip: text.nullish(),
			})
			.nullish(),
		owner: text.nullish(),
		package: z
			.looseObject({
				href: text.nullish(),
				max_domains: count.nullish(),
				name: text.nullish(),
				name_label: text.nullish(),
				type: text.nullish(),
				type_label: text.nullish(),
				wildcard: flag.nullish(),
			})
			.nullish(),
		reissuable: flag.nullish(),
		renewable: flag.nullish(),
		sha_version: count.nullish(),
		sharing_id: text.nullish(),
		software: count.nullish(),
		state: text.nullish(),
		state_detail: text.nullish(),
		status: text.nullish(),
		step_nb: count.nullish(),
		stored: flag.nullish(),
		tags: z.array(text).nullish(),
		trustlogo: flag.nullish(),
		trustlogo_token: map.nullish(),
		id: text,
		provider: text.nullish(),
	}),
	'certificates.renew': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'certificates.update': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'certificates.revoke': z.null(),
	'certificates.listTags': z.array(text),
	'certificates.addTag': z.looseObject({ message: text }),
	'certificates.replaceTags': z.looseObject({ message: text }),
	'certificates.updateTags': z.looseObject({ message: text }),
	'certificates.removeTags': z.looseObject({ message: text }),
	'certificates.getText': z.string(),
	'certificates.resendValidation': z.looseObject({ message: text }),
	'certificates.setValidationMethod': z.looseObject({ message: text }),
	'certificates.getValidation': z.looseObject({
		dcv_method: text.nullish(),
		fqdns: z.array(text),
		altnames: z.array(text),
		dns_records: z.array(text).nullish(),
		md5: text.nullish(),
		messages: z.array(text).nullish(),
		raw_messages: z.array(z.array(text)).nullish(),
		sha256: text.nullish(),
		unique_value: text.nullish(),
	}),
	'certificatePackages.list': counted(z.array(certPackageInfoReply)),
	'certificatePackages.get': certPackageInfoReply,
	'certificatePackages.getIntermediate': z.string(),
	'certificatePackages.getIntermediateFile': z.string(),
	'comments.get': z.looseObject({
		id: text,
		user: noteNoteContactReply.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		content: text.nullish(),
	}),
	'comments.set': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'comments.delete': z.null(),
	'domains.list': counted(
		z.array(
			z.looseObject({
				dates: domainsDomainDatesReply.nullish(),
				fqdn: text.nullish(),
				fqdn_unicode: text.nullish(),
				sharing_id: text.nullish(),
				status: z.array(text).nullish(),
				tags: z.array(text).nullish(),
				tld: text.nullish(),
				href: text.nullish(),
				autorenew: flag.nullish(),
				domain_owner: text.nullish(),
				orga_owner: text.nullish(),
				owner: text.nullish(),
				id: text.nullish(),
				nameserver: z
					.looseObject({
						current: text.nullish(),
						hosts: z.array(text).nullish(),
					})
					.nullish(),
			}),
		),
	),
	'domains.register': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'domains.get': z.looseObject({
		dates: domainsDomainDatesReply.nullish(),
		fqdn: text.nullish(),
		fqdn_unicode: text.nullish(),
		sharing_id: text.nullish(),
		status: z.array(text).nullish(),
		tags: z.array(text).nullish(),
		tld: text.nullish(),
		href: text.nullish(),
		authinfo: text.nullish(),
		autorenew: z
			.looseObject({
				enabled: flag.nullish(),
				dates: z.array(text).nullish(),
				duration: count.nullish(),
				org_id: text.nullish(),
				href: text.nullish(),
			})
			.nullish(),
		can_tld_lock: flag.nullish(),
		contacts: domainsDomainContactsReply.nullish(),
		id: text,
		nameservers: z.array(text).nullish(),
		reachability: text.nullish(),
		services: z.array(text).nullish(),
		sharing_space: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				reseller: flag.nullish(),
				sharing_space: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			})
			.nullish(),
		trustee_roles: z
			.array(
				z.looseObject({
					name: text.nullish(),
					editable: flag.nullish(),
					allow_transferout: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'domains.delete': z.looseObject({ message: text }),
	'domains.resetTransferCode': z.looseObject({ message: text }),
	'domains.setAutorenew': z.looseObject({ message: text }),
	'domains.getClaims': z.looseObject({
		fqdn: text.nullish(),
		fqdn_alabel: text.nullish(),
		fqdn_ulabel: text.nullish(),
		status: text.nullish(),
		created_at: text.nullish(),
		expires_at: text.nullish(),
		notice_id: text.nullish(),
		claims: z.array(domainsDomainsSingleClaimReply),
	}),
	'domains.acceptClaims': z.looseObject({ message: text }),
	'domainContacts.get': domainsDomainContactsReply,
	'domainContacts.update': z.looseObject({ message: text }),
	'domainContacts.updateOwner': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'domains.getOrderStatus': domainsDomainCreateStatusReply,
	'dnssecKeys.list': counted(z.array(domainsDnsKeyInfoReply)),
	'dnssecKeys.create': z.looseObject({ message: text }),
	'dnssecKeys.replaceAll': z.looseObject({ message: text }),
	'dnssecKeys.delete': z.looseObject({ message: text }),
	'glueRecords.list': counted(z.array(domainsDomainHostInfoReply)),
	'glueRecords.create': told({
		message: text.nullish(),
		location: text.nullish(),
	}).nullable(),
	'glueRecords.get': z.looseObject({
		fqdn: text.nullish(),
		fqdn_unicode: text.nullish(),
		ips: z.array(text),
		name: text.nullish(),
		href: text.nullish(),
	}),
	'glueRecords.update': z.looseObject({ message: text }),
	'glueRecords.delete': z.looseObject({ message: text }),
	'nameservers.getLivednsStatus': z.looseObject({
		current: text.nullish(),
		dnssec_available: flag.nullish(),
		livednssec_available: flag.nullish(),
		nameservers: z.array(text),
	}),
	'nameservers.useLivedns': z.looseObject({ message: text }),
	'livednsDnssec.getStatus': z.looseObject({
		error: text.nullish(),
		state: text.nullish(),
	}),
	'livednsDnssec.enable': z.looseObject({ state: text }),
	'livednsDnssec.disable': z.looseObject({ state: text }),
	'nameservers.get': z.array(text),
	'nameservers.replace': z.looseObject({ message: text }),
	'domains.getRenewal': domainsDomainRenewInfoReply,
	'domains.renew': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'domains.getRestore': domainsDomainRestoreInfoReply,
	'domains.restore': z.looseObject({ message: text }),
	'domains.listTags': z.array(text),
	'domains.addTag': z.looseObject({ message: text }),
	'domains.replaceTags': z.looseObject({ message: text }),
	'domains.updateTags': z.looseObject({ message: text }),
	'domains.removeTags': z.looseObject({ message: text }),
	'domains.setTransferLock': z.looseObject({ message: text }),
	'webRedirects.list': counted(z.array(domainsWebredirInfoReply)),
	'webRedirects.create': told({
		message: text.nullish(),
		location: text.nullish(),
	}).nullable(),
	'webRedirects.get': domainsWebredirInfoReply,
	'webRedirects.update': z.looseObject({ message: text }),
	'webRedirects.delete': z.looseObject({ message: text }),
	'domains.resendReachabilityEmail': z.null(),
	'domainTransfers.answerOutgoing': z.looseObject({ message: text }),
	'domains.checkAvailability': z.looseObject({
		grid: text.nullish(),
		currency: text.nullish(),
		taxes: z.array(pricesProductTaxReply),
		products: z.array(pricesBaseProductReturnReply),
	}),
	'tlds.list': counted(z.array(domainsTldSummaryReply)),
	'tlds.get': domainsTldInfoReply,
	'domainTransfers.start': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'domainTransfers.get': domainsDomainTransferInStatusReply,
	'domainTransfers.restart': z.looseObject({ message: text }),
	'domainTransfers.check': domainsDomainTransferAvailableReply,
	'domainTransfers.resendApproval': z.looseObject({ message: text }),
	'domainTransfers.setCode': z.looseObject({ message: text }),
	'domainOwner.getChange': domainsChangeOwnerInfoReply,
	'domainOwner.change': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'domainOwner.resendApproval': z.looseObject({ message: text }),
	'linkedZones.listDomains': counted(
		z.array(linkedzonesDomainLinkedToAzoneReply),
	),
	'linkedZones.getDomain': z.looseObject({
		id: text,
		deployed: flag.nullish(),
		name: text.nullish(),
		owner: text.nullish(),
		zone: linkedzonesZoneSummaryReply.nullish(),
	}),
	'linkedZones.unlinkDomains': z.looseObject({
		succeeded: z.array(text),
		errored: z.array(
			z.looseObject({
				domain: text.nullish(),
				message: text.nullish(),
				type: text.nullish(),
			}),
		),
	}),
	'linkedZones.listTasks': counted(z.array(linkedzonesTaskReply)),
	'linkedZones.getTask': z.looseObject({
		id: text,
		type: text.nullish(),
		status: text.nullish(),
		zone_id: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		ending_at: text.nullish(),
		result: z
			.looseObject({
				succeeded: z.array(text).nullish(),
				errored: z
					.array(
						z.looseObject({
							domain: text.nullish(),
							message: text.nullish(),
							type: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'linkedZones.list': counted(z.array(linkedzonesZoneReply)),
	'linkedZones.create': z.looseObject({ message: text }),
	'linkedZones.get': z.looseObject({
		id: text,
		name: text.nullish(),
		status: text.nullish(),
		default_records: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		domain_count: count.nullish(),
		domains: z.array(text).nullish(),
		sharing_space: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		records: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					ttl: count.nullish(),
					values: z.array(text).nullish(),
				}),
			)
			.nullish(),
		record_text: text.nullish(),
	}),
	'linkedZones.deploy': z.looseObject({ message: text }),
	'linkedZones.update': z.looseObject({ message: text }),
	'linkedZones.delete': z.null(),
	'linkedZones.linkDomains': z.looseObject({
		succeeded: z.array(text),
		errored: z.array(
			z.looseObject({
				domain: text.nullish(),
				message: text.nullish(),
				type: text.nullish(),
			}),
		),
	}),
	'dnsZones.list': counted(z.array(dnsDomainSummaryReply)),
	'dnsZones.create': z.looseObject({ message: text }),
	'dnsZones.get': dnsDomainInfoReply,
	'dnsZones.setAutomaticSnapshots': z.looseObject({ message: text }),
	'dnsRecords.list': counted(z.array(dnsRecordReturnReply)),
	'dnsRecords.create': z.looseObject({ message: text }),
	'dnsRecords.replaceAll': z.looseObject({ message: text }),
	'dnsRecords.deleteAll': z.null(),
	'dnsRecords.listByName': z.array(dnsRecordReturnReply),
	'dnsRecords.createForName': z.looseObject({ message: text }),
	'dnsRecords.replaceByName': z.looseObject({ message: text }),
	'dnsRecords.deleteByName': z.null(),
	'dnsRecords.get': z.looseObject({
		rrset_ttl: count.nullish(),
		rrset_values: z.array(text),
		rrset_type: text.nullish(),
		rrset_name: text.nullish(),
		rrset_href: text.nullish(),
	}),
	'dnsRecords.createForType': z.looseObject({ message: text }),
	'dnsRecords.replace': z.looseObject({ message: text }),
	'dnsRecords.changeValues': told({
		rrset_ttl: count.nullish(),
		rrset_values: z.array(text),
		rrset_type: text.nullish(),
		rrset_name: text.nullish(),
		rrset_href: text.nullish(),
	}).nullable(),
	'dnsRecords.delete': z.null(),
	'dnsZones.getNameservers': z.array(text),
	'zoneKeys.list': z.array(dnsDnskeyBaseReply),
	'zoneKeys.create': z.looseObject({ message: text }),
	'zoneKeys.get': z.looseObject({
		id: text,
		fqdn: text.nullish(),
		key_href: text.nullish(),
		ds: text.nullish(),
		algorithm: count.nullish(),
		algorithm_name: text.nullish(),
		flags: count.nullish(),
		status: text.nullish(),
		deleted: flag.nullish(),
		fingerprint: text.nullish(),
		public_key: text.nullish(),
		tag: count.nullish(),
	}),
	'zoneKeys.restore': z.looseObject({ message: text }),
	'zoneKeys.delete': z.null(),
	'secondaryServers.list': z.array(text),
	'secondaryServers.add': z.looseObject({ message: text }),
	'secondaryServers.remove': z.null(),
	'tsigKeys.listForDomain': z.array(dnsTsigkeyBaseReply),
	'tsigKeys.attach': z.looseObject({ message: text }),
	'tsigKeys.detach': z.null(),
	'dnsSnapshots.list': counted(z.array(dnsSnapshotBaseReply)),
	'dnsSnapshots.create': z.looseObject({ message: text.nullish(), id: text }),
	'dnsSnapshots.get': z.looseObject({
		id: text,
		name: text.nullish(),
		automatic: flag.nullish(),
		created_at: text.nullish(),
		href: text.nullish(),
		zone_data: z.array(dnsRecordReply).nullish(),
	}),
	'dnsSnapshots.rename': z.looseObject({ message: text }),
	'dnsSnapshots.delete': z.null(),
	'dnsRecords.addVerification': z.looseObject({
		rrset_name: text.nullish(),
		rrset_type: text.nullish(),
		rrset_ttl: count.nullish(),
		rrset_values: z.array(text),
	}),
	'tsigKeys.list': z.array(dnsTsigkeyListBaseReply),
	'tsigKeys.create': z.looseObject({
		id: text,
		key_name: text.nullish(),
		href: text.nullish(),
	}),
	'tsigKeys.get': z.looseObject({
		id: text,
		key_name: text.nullish(),
		href: text.nullish(),
		secret: text.nullish(),
		config_samples: z
			.looseObject({
				bind: text.nullish(),
				knot: text.nullish(),
				nsd: text.nullish(),
				powerdns: text.nullish(),
			})
			.nullish(),
	}),
	'dnsZones.getDefaultNameservers': z.array(text),
	'dnsRecords.listTypes': z.array(text),
	'mailDomains.list': counted(
		z.array(
			z.looseObject({
				owner: mailboxOwnerMailboxSaReply.nullish(),
				fqdns: z
					.array(
						z.looseObject({
							fqdn: text.nullish(),
							pending_change_owner: flag.nullish(),
							available_free_slots_count: count.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	),
	'mailDomains.get': z.looseObject({
		dkim: flag.nullish(),
		mx: flag.nullish(),
		spf: flag.nullish(),
		txt: flag.nullish(),
		internal: flag.nullish(),
		antispam: flag.nullish(),
		is_livedns: flag.nullish(),
		date_last_validation: text.nullish(),
		configuration: z.array(mailboxDomainConfigurationReply),
	}),
	'mailDomains.validate': z.looseObject({ message: text }),
	'mailForwards.list': counted(
		z.array(
			z.looseObject({ source: text.nullish(), destinations: text.nullish() }),
		),
	),
	'mailForwards.create': z.looseObject({ message: text }),
	'mailForwards.update': z.looseObject({ message: text }),
	'mailForwards.delete': z.looseObject({ message: text }),
	'mailboxes.list': counted(
		z.array(
			z.looseObject({
				uuid: text.nullish(),
				local_part: text.nullish(),
				domain_part: text.nullish(),
				address: text.nullish(),
				internal_domain: flag.nullish(),
				antispam: flag.nullish(),
				autorenew: mailboxAutorenewDetailReply.nullish(),
				created_at: text.nullish(),
				data_access: flag.nullish(),
				expires_at: text.nullish(),
				last_paid_duration: count.nullish(),
				config: mailboxConfigMailboxReply.nullish(),
				quota: count.nullish(),
				quota_used: count.nullish(),
				updated_at: text.nullish(),
				issues: z.array(text).nullish(),
				responder: mailboxResponderMailboxSaReply.nullish(),
				owner: mailboxOwnerMailboxSaReply.nullish(),
			}),
		),
	),
	'mailboxes.create': z.looseObject({ message: text }),
	'mailboxes.get': mailboxMailboxDetailSaReply,
	'mailboxes.update': z.null(),
	'mailboxes.delete': z.null(),
	'mailboxes.renew': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'mailSlots.listProducts': counted(z.array(mailboxProductDetailsReply)),
	'mailSlots.buy': z.looseObject({ message: text }),
	'mailSlots.getUsage': z.array(mailboxQuotaDetailReply),
	'mailSlots.list': counted(z.array(mailboxSlotDetailsReply)),
	'mailSlots.get': mailboxSlotDetailsReply,
	'organizations.getUser': z.looseObject({
		id: text,
		name: text.nullish(),
		username: text.nullish(),
		email: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		streetaddr: text.nullish(),
		streetaddr2: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		phone: text.nullish(),
		fax: text.nullish(),
		lang: text.nullish(),
	}),
	'organizations.list': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			firstname: text.nullish(),
			lastname: text.nullish(),
			orgname: text.nullish(),
			siren: text.nullish(),
			vat_number: text.nullish(),
			email: text.nullish(),
			reseller: flag.nullish(),
			corporate: flag.nullish(),
		}),
	),
	'organizations.create': z.looseObject({ message: text.nullish(), id: text }),
	'organizations.get': z.looseObject({
		id: text,
		name: text.nullish(),
		type: text.nullish(),
		email: text.nullish(),
		orgname: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		streetaddr: text.nullish(),
		streetaddr2: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		phone: text.nullish(),
		fax: text.nullish(),
		lang: text.nullish(),
		reseller: flag.nullish(),
		corporate: flag.nullish(),
		reference: text.nullish(),
		vat_number: text.nullish(),
	}),
	'organizations.update': z.looseObject({ message: text }),
	'organizations.delete': z.null(),
	'customers.list': counted(
		z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				name: text.nullish(),
				firstname: text.nullish(),
				lastname: text.nullish(),
				orgname: text.nullish(),
				email: text.nullish(),
			}),
		),
	),
	'customers.create': z.looseObject({ message: text.nullish(), id: text }),
	'customers.get': z.looseObject({
		id: text,
		type: text.nullish(),
		name: text.nullish(),
		firstname: text.nullish(),
		lastname: text.nullish(),
		orgname: text.nullish(),
		email: text.nullish(),
		streetaddr: text.nullish(),
		streetaddr2: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		state: text.nullish(),
		country: text.nullish(),
		phone: text.nullish(),
		fax: text.nullish(),
		reference: text.nullish(),
	}),
	'customers.update': z.looseObject({ message: text }),
	'customers.delete': z.null(),
	'customers.release': z.looseObject({ message: text }),
	'hostingApps.list': counted(z.array(simplehostingApplicationSummaryReply)),
	'hostingApps.get': z.looseObject({
		name: text.nullish(),
		name_label: text.nullish(),
		requirements: z.array(
			z.looseObject({
				database: simplehostingApplicationTypeElementReply.nullish(),
				language: simplehostingApplicationTypeLanguageReply.nullish(),
				instance_minimum_size: text.nullish(),
			}),
		),
	}),
	'hosting.list': counted(z.array(simplehostingInstanceBaseReply)),
	'hosting.create': z.looseObject({
		message: text.nullish(),
		status: text.nullish(),
		errors: z.array(open).nullish(),
		id: text.nullish(),
		href: text.nullish(),
		location: text.nullish(),
		warning: text.nullish(),
	}),
	'hosting.get': z.looseObject({
		autorenew: simplehostingAutorenewBaseReply.nullish(),
		available_upgrade: flag.nullish(),
		created_at: text.nullish(),
		database: simplehostingApplicationTypeElementReply.nullish(),
		datacenter: simplehostingDatacenterReply.nullish(),
		storage: z
			.looseObject({
				additional: simplehostingDiskSizeReply.nullish(),
				base: simplehostingDiskSizeReply.nullish(),
				total: simplehostingDiskSizeReply.nullish(),
			})
			.nullish(),
		expire_at: text.nullish(),
		id: text,
		language: simplehostingApplicationTypeLanguageReply.nullish(),
		name: text.nullish(),
		password_updated_at: text.nullish(),
		sharing_space: simplehostingSharingSpaceReply.nullish(),
		size: text.nullish(),
		snapshot_enabled: flag.nullish(),
		status: text.nullish(),
		domain: text.nullish(),
		subscription_cancelled: flag.nullish(),
		access_information: z
			.looseObject({
				admin_url: text.nullish(),
				database: z
					.looseObject({
						admins: z
							.array(
								z.looseObject({
									type: text.nullish(),
									url: text.nullish(),
									username: text.nullish(),
								}),
							)
							.nullish(),
						host: text.nullish(),
						socket: text.nullish(),
						port: count.nullish(),
					})
					.nullish(),
				sftp: z
					.looseObject({ server: text.nullish(), url: text.nullish() })
					.nullish(),
				user: text.nullish(),
			})
			.nullish(),
		compatible_applications: z
			.array(simplehostingApplicationBaseReply)
			.nullish(),
		console: z
			.looseObject({ enabled: flag.nullish(), url: text.nullish() })
			.nullish(),
		upgrade_to: z
			.array(
				z.looseObject({
					name: text.nullish(),
					status: text.nullish(),
					version: text.nullish(),
					type: text.nullish(),
				}),
			)
			.nullish(),
		vhosts: z.array(simplehostingInstanceVhostReferenceReply).nullish(),
		booster: z
			.looseObject({
				current: z
					.looseObject({
						created_at: text.nullish(),
						expires_at: text.nullish(),
						status: text.nullish(),
						size_override: text.nullish(),
						cpu_override: count.nullish(),
						ram_override: simplehostingDiskSizeReply.nullish(),
					})
					.nullish(),
				next: z
					.looseObject({
						available: flag.nullish(),
						available_at: text.nullish(),
						cooldown_days: count.nullish(),
						duration_days: count.nullish(),
						default_cpu_override: count.nullish(),
						default_ram_override: simplehostingDiskSizeReply.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		cpu: count.nullish(),
		ram: simplehostingDiskSizeReply.nullish(),
	}),
	'hosting.update': z.looseObject({ message: text }),
	'hosting.delete': z.null(),
	'hosting.runAction': z.looseObject({ message: text }),
	'hosting.getUsage': z.looseObject({
		disk_size_bytes: count.nullish(),
		disk_used_bytes: count.nullish(),
	}),
	'hostingSites.list': counted(z.array(simplehostingInstanceVhostSummaryReply)),
	'hostingSites.create': simplehostingInstanceVhostUpdateReply,
	'hostingSites.get': simplehostingInstanceVhostDetailsReply,
	'hostingSites.update': simplehostingInstanceVhostUpdateReply,
	'hostingSites.delete': z.null(),
	'hostingSites.clearCache': z.null(),
	'domainTemplates.list': counted(z.array(templateTemplateSummaryReply)),
	'domainTemplates.create': z.looseObject({ message: text }),
	'domainTemplates.get': z.looseObject({
		description: text.nullish(),
		editable: flag.nullish(),
		href: text.nullish(),
		id: text,
		name: text.nullish(),
		namespaces: z.array(text).nullish(),
		orgname: text.nullish(),
		sharing_space: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				reseller: flag.nullish(),
				sharing_space: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			})
			.nullish(),
		payload: templatePayloadReply.nullish(),
		variables: z.array(text).nullish(),
	}),
	'domainTemplates.apply': z.looseObject({
		message: text.nullish(),
		payload: templatePayloadReply.nullish(),
		target_id: text.nullish(),
		target_type: text.nullish(),
		dispatch_href: text.nullish(),
	}),
	'domainTemplates.update': z.null(),
	'domainTemplates.delete': z.null(),
	'domainTemplates.getRun': z.looseObject({
		attempt: count.nullish(),
		created_at: text.nullish(),
		task_updated_at: text.nullish(),
		id: text,
		payload: templatePayloadReply.nullish(),
		sharing_id: text.nullish(),
		state: count.nullish(),
		state_msg: text.nullish(),
		target: z
			.looseObject({ name: text.nullish(), type: text.nullish() })
			.nullish(),
		target_id: text.nullish(),
		task_history: z
			.array(
				z.looseObject({
					namespace: text.nullish(),
					date: text.nullish(),
					message: text.nullish(),
					status: count.nullish(),
				}),
			)
			.nullish(),
		task_status: map.nullish(),
		template_id: text.nullish(),
		template_name: text.nullish(),
	}),
};
