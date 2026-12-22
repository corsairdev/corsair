// Contracts from https://haveibeenpwned.com/API/v3
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

const account = z
	.string()
	.trim()
	.max(320)
	.regex(/^[^\s@]+@[^\s@]+$/);
const domainName = z
	.string()
	.trim()
	.min(1)
	.max(253)
	.regex(/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/i);

export const haveibeenpwnedEndpointInputSchemas = {
	'subscription.getStatus': z.strictObject({}),
	'domains.list': z.strictObject({}),
	'breaches.list': z.strictObject({
		domain: z.string().min(1).optional(),
		isSpamList: z.boolean().optional(),
		includeUnverified: z.boolean().optional(),
	}),
	'breaches.get': z.strictObject({ name: pathId }),
	'breaches.getLatest': z.strictObject({}),
	'dataClasses.list': z.strictObject({}),
	'dataClasses.listDescriptions': z.strictObject({}),
	'accounts.listBreaches': z.strictObject({
		account: account,
		truncateResponse: z.boolean().optional(),
		domain: z.string().min(1).optional(),
		includeUnverified: z.boolean().optional(),
		v1Api: z.boolean().optional(),
	}),
	'accounts.listPastes': z.strictObject({ account: account }),
	'domains.listBreaches': z.strictObject({ domain: domainName }),
	'accounts.searchRange': z.strictObject({
		prefix: z.string().regex(/^[a-f0-9]{6}$/i),
	}),
	'domains.verifyDns': z.strictObject({
		body: z.strictObject({ DomainName: domainName }),
	}),
	'domains.verifyMeta': z.strictObject({
		body: z.strictObject({ DomainName: domainName }),
	}),
	'domains.sendEmail': z.strictObject({
		body: z.strictObject({
			DomainName: domainName,
			EmailAlias: z.enum([
				'admin',
				'hostmaster',
				'info',
				'security',
				'webmaster',
			]),
		}),
	}),
	'domains.remove': z.strictObject({ domain: domainName }),
	'domains.generateDnsToken': z.strictObject({
		body: z.strictObject({ DomainName: z.string().min(1) }),
	}),
	'domains.generateMetaTag': z.strictObject({
		body: z.strictObject({ DomainName: z.string().min(1) }),
	}),
	'exposures.byEmail': z.strictObject({ email: account }),
	'exposures.byEmailDomain': z.strictObject({ domain: domainName }),
	'exposures.byWebsiteDomain': z.strictObject({ domain: domainName }),
};
export const haveibeenpwnedEndpointOutputSchemas = {
	'subscription.getStatus': z.looseObject({
		SubscriptionName: z.string(),
		Description: z.string(),
		SubscribedUntil: z.string(),
		Rpm: numeric,
		DomainSearchMaxBreachedAccounts: numeric.nullable(),
		MaxBreachedDomains: numeric.nullable(),
		IncludesStealerLogs: z.boolean(),
		IncludesBulkDomainAdd: z.boolean(),
		IncludesAutoSubdomainVerification: z.boolean(),
		IncludesCustomerDomains: z.boolean(),
		IncludesKAnon: z.boolean(),
	}),
	'domains.list': z.union([
		z.array(
			z.looseObject({
				DomainName: z.string(),
				PwnCount: numeric.nullable(),
				PwnCountExcludingSpamLists: numeric.nullable(),
				PwnCountExcludingSpamListsAtLastSubscriptionRenewal: numeric.nullable(),
				NextSubscriptionRenewal: z.string().nullable(),
			}),
		),
		z.strictObject({}).transform(() => []),
	]),
	'breaches.list': z.union([
		z.array(
			z.looseObject({
				Name: z.string(),
				Title: z.string(),
				Domain: z.string(),
				BreachDate: z.string(),
				AddedDate: z.string(),
				ModifiedDate: z.string(),
				PwnCount: numeric,
				Description: z.string(),
				DataClasses: z.array(z.string()),
				IsVerified: z.boolean(),
				IsFabricated: z.boolean(),
				IsSensitive: z.boolean(),
				IsRetired: z.boolean(),
				IsSpamList: z.boolean(),
				IsMalware: z.boolean(),
				IsSubscriptionFree: z.boolean(),
				IsStealerLog: z.boolean(),
				LogoPath: z.string(),
				Attribution: z.string().nullable(),
				DisclosureUrl: z.string().nullable(),
			}),
		),
		z.strictObject({}).transform(() => []),
	]),
	'breaches.get': z.looseObject({
		Name: z.string(),
		Title: z.string(),
		Domain: z.string(),
		BreachDate: z.string(),
		AddedDate: z.string(),
		ModifiedDate: z.string(),
		PwnCount: numeric,
		Description: z.string(),
		DataClasses: z.array(z.string()),
		IsVerified: z.boolean(),
		IsFabricated: z.boolean(),
		IsSensitive: z.boolean(),
		IsRetired: z.boolean(),
		IsSpamList: z.boolean(),
		IsMalware: z.boolean(),
		IsSubscriptionFree: z.boolean(),
		IsStealerLog: z.boolean(),
		LogoPath: z.string(),
		Attribution: z.string().nullable(),
		DisclosureUrl: z.string().nullable(),
	}),
	'breaches.getLatest': z.looseObject({
		Name: z.string(),
		Title: z.string(),
		Domain: z.string(),
		BreachDate: z.string(),
		AddedDate: z.string(),
		ModifiedDate: z.string(),
		PwnCount: numeric,
		Description: z.string(),
		DataClasses: z.array(z.string()),
		IsVerified: z.boolean(),
		IsFabricated: z.boolean(),
		IsSensitive: z.boolean(),
		IsRetired: z.boolean(),
		IsSpamList: z.boolean(),
		IsMalware: z.boolean(),
		IsSubscriptionFree: z.boolean(),
		IsStealerLog: z.boolean(),
		LogoPath: z.string(),
		Attribution: z.string().nullable(),
		DisclosureUrl: z.string().nullable(),
	}),
	'dataClasses.list': z.union([
		z.array(z.string()),
		z.strictObject({}).transform(() => []),
	]),
	'dataClasses.listDescriptions': z.union([
		z.array(
			z.looseObject({
				name: z.string(),
				description: z.string(),
				icons: z.looseObject({ bi: z.string(), mdi: z.string() }),
			}),
		),
		z.strictObject({}).transform(() => []),
	]),
	'accounts.listBreaches': z.union([
		z.union([
			z.array(z.looseObject({ Name: z.string() })),
			z.array(
				z.looseObject({
					Name: z.string(),
					Title: z.string(),
					Domain: z.string(),
					BreachDate: z.string(),
					AddedDate: z.string(),
					ModifiedDate: z.string(),
					PwnCount: numeric,
					Description: z.string(),
					DataClasses: z.array(z.string()),
					IsVerified: z.boolean(),
					IsFabricated: z.boolean(),
					IsSensitive: z.boolean(),
					IsRetired: z.boolean(),
					IsSpamList: z.boolean(),
					IsMalware: z.boolean(),
					IsSubscriptionFree: z.boolean(),
					IsStealerLog: z.boolean(),
					LogoPath: z.string(),
					Attribution: z.string().nullable(),
					DisclosureUrl: z.string().nullable(),
				}),
			),
			z.array(z.string()),
		]),
		z.strictObject({}),
	]),
	'accounts.listPastes': z.union([
		z.array(
			z.looseObject({
				Source: z.string(),
				Id: z.string(),
				Title: z.string().nullable(),
				Date: z.string().nullable(),
				EmailCount: numeric,
			}),
		),
		z.strictObject({}).transform(() => []),
	]),
	'domains.listBreaches': z.union([
		z.record(z.string(), z.array(z.string())),
		z.strictObject({}),
	]),
	'accounts.searchRange': z.union([
		z.array(
			z.looseObject({ hashSuffix: z.string(), websites: z.array(z.string()) }),
		),
		z.strictObject({}).transform(() => []),
	]),
	'domains.verifyDns': z.null(),
	'domains.verifyMeta': z.null(),
	'domains.sendEmail': z.null(),
	'domains.remove': z.null(),
	'domains.generateDnsToken': z.looseObject({ txtRecordValue: z.string() }),
	'domains.generateMetaTag': z.looseObject({ metaTag: z.string() }),
	'exposures.byEmail': z.array(z.string()),
	'exposures.byEmailDomain': z.record(z.string(), z.array(z.string())),
	'exposures.byWebsiteDomain': z.array(z.string()),
};
