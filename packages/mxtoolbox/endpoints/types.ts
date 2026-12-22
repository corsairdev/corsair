import { z } from 'zod';

// Responses follow https://mxtoolbox.com/restapi.aspx and live calls (12-02).
// Every field is optional and unknown fields pass through: MXToolbox adds
// fields over time (DnsOverageErrors, MultiInformation, RelatedLookups...).

/** All commands the Lookup API accepts (Commands tab of the API reference). */
export const LOOKUP_COMMANDS = [
	'a',
	'aaaa',
	'arin',
	'asn',
	'bimi',
	'blacklist',
	'dkim',
	'dmarc',
	'dns',
	'http',
	'https',
	'mta-sts',
	'mx',
	'ping',
	'ptr',
	'smtp',
	'soa',
	'spf',
	'tcp',
	'tlsrpt',
	'trace',
	'txt',
] as const;
export const LookupCommandSchema = z.enum(LOOKUP_COMMANDS);
export type LookupCommand = z.infer<typeof LookupCommandSchema>;

const nullableString = z.string().nullish();

/** One check in Failed, Warnings, Passed, Timeouts or Errors. */
export const CheckSchema = z
	.object({
		ID: z.number().nullish(),
		Name: nullableString,
		Info: nullableString,
		Url: nullableString,
		PublicDescription: nullableString,
		IsExcludedByUser: z.boolean().nullish(),
	})
	.passthrough();

const checks = z.array(CheckSchema).nullish();

export const LookupResultSchema = z
	.object({
		UID: nullableString,
		ArgumentType: nullableString,
		Command: nullableString,
		IsTransitioned: z.boolean().nullish(),
		CommandArgument: nullableString,
		TimeRecorded: nullableString,
		ReportingNameServer: nullableString,
		TimeToComplete: z.union([z.string(), z.number()]).nullish(),
		RelatedIP: nullableString,
		ResourceRecordType: z.number().nullish(),
		IsEmptySubDomain: z.boolean().nullish(),
		IsEndpoint: z.boolean().nullish(),
		HasSubscriptions: z.boolean().nullish(),
		Failed: checks,
		Warnings: checks,
		Passed: checks,
		Timeouts: checks,
		Errors: checks,
		IsError: z.boolean().nullish(),
		/** Command-specific rows, e.g. MX hosts with Pref, Hostname, IP Address, TTL. */
		Information: z.array(z.record(z.string(), z.unknown())).nullish(),
		MultiInformation: z.array(z.unknown()).nullish(),
		Transcript: z
			.array(z.object({ Transcript: nullableString }).passthrough())
			.nullish(),
		MxRep: z.number().nullish(),
		EmailServiceProvider: nullableString,
		DnsServiceProvider: nullableString,
		RelatedLookups: z
			.array(
				z
					.object({
						Name: nullableString,
						URL: nullableString,
						Command: nullableString,
						CommandArgument: nullableString,
					})
					.passthrough(),
			)
			.nullish(),
	})
	.passthrough();
export type LookupResult = z.infer<typeof LookupResultSchema>;

export const TagSchema = z
	.object({
		Name: nullableString,
		UID: nullableString,
		IsHidden: z.boolean().nullish(),
		IsNegative: z.boolean().nullish(),
		MonitorCount: z.number().nullish(),
	})
	.passthrough();

export const MonitorSchema = z
	.object({
		MonitorUID: nullableString,
		ActionString: nullableString,
		LastTransition: nullableString,
		MxRep: z.union([z.string(), z.number()]).nullish(),
		HistoryUrl: nullableString,
		Name: nullableString,
		TimeElapsed: nullableString,
		RecordCount: z.union([z.string(), z.number()]).nullish(),
		LarUID: nullableString,
		Tags: z.array(TagSchema).nullish(),
		Failing: checks,
		Warnings: checks,
	})
	.passthrough();
export type Monitor = z.infer<typeof MonitorSchema>;

export const MonitorListSchema = z.array(MonitorSchema);
export const TagListSchema = z.array(TagSchema);

export const UsageSchema = z
	.object({
		DnsRequests: z.number().nullish(),
		DnsMax: z.number().nullish(),
		DnsOverageErrors: z.number().nullish(),
		NetworkRequests: z.number().nullish(),
		NetworkMax: z.number().nullish(),
		NetworkOverageErrors: z.number().nullish(),
	})
	.passthrough();

// Inputs

export const UsageGetInputSchema = z.object({});

export const MonitorsListInputSchema = z.object({
	command: LookupCommandSchema.optional().describe(
		'Only monitors of this lookup type, e.g. mx or blacklist.',
	),
	name: z
		.string()
		.min(1)
		.optional()
		.describe('Only monitors of this domain or IP address.'),
	tag: z
		.string()
		.min(1)
		.optional()
		.describe('Only monitors carrying this tag, e.g. production.'),
});

export const MonitorsGetInputSchema = z.object({
	monitorUid: z.string().min(1).describe('MonitorUID from monitors.list.'),
});

export const LookupArgumentInputSchema = z.object({
	argument: z
		.string()
		.min(1)
		.describe('Domain name or IP address to look up, e.g. example.com.'),
	port: z
		.string()
		.regex(/^\d{1,5}$/)
		.optional()
		.describe('Port for the lookup, e.g. 80 or 443.'),
});

export const LookupRunInputSchema = LookupArgumentInputSchema.extend({
	command: LookupCommandSchema.describe(
		'Lookup type, e.g. mx, spf, dns. tcp needs port; dkim needs argument domain:selector.',
	),
}).superRefine((value, issue) => {
	// MXToolbox can't run these without the extra value, but still counts the call.
	if (value.command === 'tcp' && !value.port) {
		issue.addIssue({
			code: z.ZodIssueCode.custom,
			path: ['port'],
			message: 'tcp needs a port, e.g. 25 or 443.',
		});
	}
	if (value.command === 'dkim' && !/^[^:]+:[^:]+$/.test(value.argument)) {
		issue.addIssue({
			code: z.ZodIssueCode.custom,
			path: ['argument'],
			message: 'dkim needs domain:selector, e.g. example.com:google.',
		});
	}
});

export const LookupDkimInputSchema = z.object({
	domain: z.string().min(1).describe('Domain to check, e.g. example.com.'),
	selector: z
		.string()
		.min(1)
		.regex(/^[^:]+$/)
		.describe('DKIM selector, e.g. default or google.'),
});

export const LookupTcpInputSchema = z.object({
	argument: z.string().min(1).describe('Domain name or IP address.'),
	port: z
		.string()
		.regex(/^\d{1,5}$/)
		.describe('Port to connect to; required for tcp.'),
});

export const EndpointInputSchemas = {
	'usage.get': UsageGetInputSchema,
	'monitors.list': MonitorsListInputSchema,
	'monitors.get': MonitorsGetInputSchema,
	'monitors.listTags': MonitorsGetInputSchema,
	'lookup.run': LookupRunInputSchema,
	'lookup.a': LookupArgumentInputSchema,
	'lookup.aaaa': LookupArgumentInputSchema,
	'lookup.arin': LookupArgumentInputSchema,
	'lookup.asn': LookupArgumentInputSchema,
	'lookup.bimi': LookupArgumentInputSchema,
	'lookup.blacklist': LookupArgumentInputSchema,
	'lookup.dkim': LookupDkimInputSchema,
	'lookup.dmarc': LookupArgumentInputSchema,
	'lookup.dns': LookupArgumentInputSchema,
	'lookup.http': LookupArgumentInputSchema,
	'lookup.https': LookupArgumentInputSchema,
	'lookup.mtaSts': LookupArgumentInputSchema,
	'lookup.mx': LookupArgumentInputSchema,
	'lookup.ping': LookupArgumentInputSchema,
	'lookup.ptr': LookupArgumentInputSchema,
	'lookup.smtp': LookupArgumentInputSchema,
	'lookup.soa': LookupArgumentInputSchema,
	'lookup.spf': LookupArgumentInputSchema,
	'lookup.tcp': LookupTcpInputSchema,
	'lookup.tlsrpt': LookupArgumentInputSchema,
	'lookup.trace': LookupArgumentInputSchema,
	'lookup.txt': LookupArgumentInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'usage.get': UsageSchema,
	'monitors.list': MonitorListSchema,
	'monitors.get': MonitorListSchema,
	'monitors.listTags': TagListSchema,
	'lookup.run': LookupResultSchema,
	'lookup.a': LookupResultSchema,
	'lookup.aaaa': LookupResultSchema,
	'lookup.arin': LookupResultSchema,
	'lookup.asn': LookupResultSchema,
	'lookup.bimi': LookupResultSchema,
	'lookup.blacklist': LookupResultSchema,
	'lookup.dkim': LookupResultSchema,
	'lookup.dmarc': LookupResultSchema,
	'lookup.dns': LookupResultSchema,
	'lookup.http': LookupResultSchema,
	'lookup.https': LookupResultSchema,
	'lookup.mtaSts': LookupResultSchema,
	'lookup.mx': LookupResultSchema,
	'lookup.ping': LookupResultSchema,
	'lookup.ptr': LookupResultSchema,
	'lookup.smtp': LookupResultSchema,
	'lookup.soa': LookupResultSchema,
	'lookup.spf': LookupResultSchema,
	'lookup.tcp': LookupResultSchema,
	'lookup.tlsrpt': LookupResultSchema,
	'lookup.trace': LookupResultSchema,
	'lookup.txt': LookupResultSchema,
} as const;
