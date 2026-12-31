import { z } from 'zod';

/**
 * Shapes follow https://oti-labs.com/openapi.json and recorded answers.
 *
 * Objects are loose and fields nullish: registries leave fields out (.de gives
 * no registrar or dates), and a part that could not be read has an `error`
 * string in place of its data, inside a 200.
 */

const text = z.string().nullish();
const texts = z.array(z.string()).nullish();
const count = z.number().int().nullish();

// ── Input ───────────────────────────────────────────────────────────────────

/**
 * Two or more labels of letters, digits and inner hyphens. The last one starts
 * with a letter, which keeps IP addresses out.
 */
const DOMAIN =
	/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

const DomainSchema = z
	.string()
	.trim()
	.toLowerCase()
	.max(253)
	.regex(
		DOMAIN,
		'Use a bare domain such as example.com, without https:// or a path, and not an IP address. Write international names in their xn-- form.',
	)
	.describe(
		'Domain such as example.com, or a hostname such as mail.example.com. No https:// or path.',
	);

// Strict, so a misspelled option is named rather than dropped after the lookup is spent.
const DomainInputSchema = z.strictObject({ domain: DomainSchema });

const DomainWaitInputSchema = z.strictObject({
	domain: DomainSchema,
	wait: z
		.boolean()
		.optional()
		.describe(
			'Wait for every subdomain source, up to about 25 seconds. By default the answer comes after about 3 seconds and slower sources finish in the background.',
		),
});

const AccountUsageInputSchema = z.strictObject({});

// ── Parts ───────────────────────────────────────────────────────────────────

/** Fields any part can carry. The first four come only with a failure. */
const common = {
	error: text.describe('Why this part could not be read'),
	source: text.describe('With `error`: the part that failed'),
	timeout_seconds: z
		.number()
		.nullish()
		.describe('With `error: "timeout"`: how long it was given'),
	attempts: texts.describe('With a WHOIS `error`: what each source answered'),
	registered: z
		.boolean()
		.nullish()
		.describe('false when the domain is not registered, otherwise left out'),
	note: text.describe(
		'Set when the domain is not registered, or is a hostname below one that is',
	),
	report_url: text.describe("The domain's full report as a web page"),
};

const network = {
	asn: count.describe('Autonomous system number, such as 13335'),
	as_name: text.describe('Short name of that system, such as CLOUDFLARENET'),
	network: text.describe('Organisation that announces the address'),
};

const WhoisSchema = z
	.object({
		...common,
		registrar: text.describe('Company the domain is registered through'),
		created: text.describe(
			'Registration date as the registry gives it, usually ISO 8601',
		),
		updated: text.describe('Last change to the registration'),
		expires: text.describe('Date the registration runs out'),
		nameservers: texts.describe('Nameservers on file at the registry'),
		status: texts.describe(
			'Registry status codes, such as client transfer prohibited',
		),
		dnssec: z
			.boolean()
			.nullish()
			.describe(
				'Whether the domain is signed. null when the registry does not say',
			),
		abuse_email: text.describe("The registrar's abuse address"),
		abuse_phone: text.describe("The registrar's abuse phone number"),
		handle: text.describe("The registry's own ID for the domain"),
		ldhName: text.describe('The domain as the registry writes it'),
		registered_domain: text.describe(
			'For a hostname: the registered domain this record belongs to',
		),
		_source: text.describe('RDAP or WHOIS server that answered'),
	})
	.loose();

const DnsSchema = z
	.object({
		...common,
		A: texts.describe('IPv4 addresses'),
		AAAA: texts.describe('IPv6 addresses'),
		MX: texts.describe('Mail servers, as "priority host"'),
		TXT: texts.describe('Text records, in quotes'),
		NS: texts.describe('Nameservers in DNS'),
		CAA: texts.describe('Certificate authorities allowed to issue'),
		SOA: texts.describe('Start of authority'),
		networks: z
			.record(z.string(), z.object(network).loose())
			.nullish()
			.describe('The network that announces each A and AAAA address'),
	})
	.loose();

const SslSchema = z
	.object({
		...common,
		issuer: text.describe('Certificate authority, as a distinguished name'),
		subject: text.describe('Who it was issued to, as a distinguished name'),
		valid_from: text,
		valid_to: text,
		days_until_expiry: count.describe('Negative once expired'),
		serial_number: text,
		sans: texts.describe('Every DNS name the certificate covers'),
		signature_algorithm: text,
	})
	.loose();

const SubdomainsSchema = z
	.object({
		...common,
		count: count.describe('Every name found'),
		returned: count.describe('Names in this answer, 2,000 at most'),
		subdomains: texts.describe('Names, those that resolve now first'),
		live_count: count.describe(
			'Names that resolve now. null until that check has run',
		),
		live: z
			.array(
				z
					.object({
						host: z.string(),
						ip: text.describe('IP address, or the CNAME target'),
						...network,
					})
					.loose(),
			)
			.nullish()
			.describe(
				'Names that resolve now, with where they point. Left out until that check has run',
			),
		pools: z
			.array(
				z
					.object({
						zone: text.describe('Such as *.ns.cloudflare.com'),
						count: count.describe('Names in it'),
					})
					.loose(),
			)
			.nullish()
			.describe('Large shared-infrastructure zones, collapsed'),
		sources_used: texts.describe(
			'What each source found. "enriching" means it is still running',
		),
		warnings: texts.describe(
			'Set when few names were found and some sources failed',
		),
	})
	.loose();

const EmailSecuritySchema = z
	.object({
		...common,
		spf: z
			.object({ present: z.boolean().nullish(), records: texts })
			.loose()
			.nullish()
			.describe('Which servers may send mail for the domain'),
		dmarc: z
			.object({
				present: z
					.boolean()
					.nullish()
					.describe('Whether the name has a record of its own'),
				records: texts,
				policy: text.describe('The policy that applies'),
				inherited_from: text.describe(
					'For a hostname without its own record: the domain whose policy applies',
				),
				inherited_records: texts,
			})
			.loose()
			.nullish()
			.describe(
				'What receivers do with mail that fails: policy none, quarantine or reject',
			),
		dkim: z
			.object({
				found: texts.describe('Common selectors that have a key'),
				records: z
					.array(z.object({ selector: text, records: texts }).loose())
					.nullish(),
				note: text,
			})
			.loose()
			.nullish()
			.describe('Signing keys found on common selectors'),
	})
	.loose();

const LookupSchema = z
	.object({
		domain: z.string().describe('The domain that was looked up'),
		registered: z
			.boolean()
			.nullish()
			.describe(
				'false: not registered. null: could not tell, or a hostname below a registered domain',
			),
		note: text.describe(
			'Set when the domain is not registered, or is a hostname below one that is',
		),
		report_url: text.describe('The same result as a web page'),
		elapsed_ms: count.describe('Time the lookup took'),
		cached: z
			.record(z.string(), z.boolean())
			.nullish()
			.describe('Which parts came from cache'),
		whois: WhoisSchema.describe('Same as domain.whois'),
		dns: DnsSchema.describe('Same as domain.dns'),
		ssl: SslSchema.describe('Same as domain.ssl'),
		subdomains: SubdomainsSchema.describe('Same as domain.subdomains'),
		email_security: EmailSecuritySchema.describe(
			'Same as domain.emailSecurity',
		),
	})
	.loose();

/**
 * Not loose, on purpose: the API also returns a hint of the key and a masked
 * email address, and those stay out of results.
 */
const AccountUsageSchema = z.object({
	status: z.string().describe('active, paused or revoked'),
	unlimited: z.boolean().nullish(),
	credits_remaining: count.describe(
		'Lookups left now, free and paid. null on an unlimited key',
	),
	credits_paid: count.describe('Paid lookups left'),
	free_monthly: count.describe('Free lookups a month on this key'),
	free_left: count.describe('Free lookups left this month'),
	free_renews: text.describe('When the free lookups renew'),
	created_at: text,
	last_used_at: text,
	used_today: count.describe('Lookups used today'),
	used_last_30_days: count.describe('Lookups used in the last 30 days'),
	used_total: count.describe('Lookups used since the key was made'),
	usage: z
		.array(z.object({ day: z.string(), count: z.number().int() }))
		.nullish()
		.describe('Lookups per day for the last 30 days'),
});

// ── Maps ────────────────────────────────────────────────────────────────────

export const OtiLabsEndpointInputSchemas = {
	domainLookup: DomainWaitInputSchema,
	domainWhois: DomainInputSchema,
	domainDns: DomainInputSchema,
	domainSsl: DomainInputSchema,
	domainSubdomains: DomainWaitInputSchema,
	domainEmailSecurity: DomainInputSchema,
	accountUsage: AccountUsageInputSchema,
} as const;

export const OtiLabsEndpointOutputSchemas = {
	domainLookup: LookupSchema,
	domainWhois: WhoisSchema,
	domainDns: DnsSchema,
	domainSsl: SslSchema,
	domainSubdomains: SubdomainsSchema,
	domainEmailSecurity: EmailSecuritySchema,
	accountUsage: AccountUsageSchema,
} as const;

export type OtiLabsEndpointInputs = {
	[K in keyof typeof OtiLabsEndpointInputSchemas]: z.infer<
		(typeof OtiLabsEndpointInputSchemas)[K]
	>;
};

export type OtiLabsEndpointOutputs = {
	[K in keyof typeof OtiLabsEndpointOutputSchemas]: z.infer<
		(typeof OtiLabsEndpointOutputSchemas)[K]
	>;
};

export type DomainLookupInput = OtiLabsEndpointInputs['domainLookup'];
export type DomainLookupResponse = OtiLabsEndpointOutputs['domainLookup'];
export type DomainWhoisInput = OtiLabsEndpointInputs['domainWhois'];
export type DomainWhoisResponse = OtiLabsEndpointOutputs['domainWhois'];
export type DomainDnsInput = OtiLabsEndpointInputs['domainDns'];
export type DomainDnsResponse = OtiLabsEndpointOutputs['domainDns'];
export type DomainSslInput = OtiLabsEndpointInputs['domainSsl'];
export type DomainSslResponse = OtiLabsEndpointOutputs['domainSsl'];
export type DomainSubdomainsInput = OtiLabsEndpointInputs['domainSubdomains'];
export type DomainSubdomainsResponse =
	OtiLabsEndpointOutputs['domainSubdomains'];
export type DomainEmailSecurityInput =
	OtiLabsEndpointInputs['domainEmailSecurity'];
export type DomainEmailSecurityResponse =
	OtiLabsEndpointOutputs['domainEmailSecurity'];
export type AccountUsageInput = OtiLabsEndpointInputs['accountUsage'];
export type AccountUsageResponse = OtiLabsEndpointOutputs['accountUsage'];
