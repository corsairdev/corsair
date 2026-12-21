// https://developer.godaddy.com/openapi/domains-v3.json
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

export const godaddyEndpointInputSchemas = {
	'suggestions.suggestDomains': z.strictObject({
		query: z.string().optional(),
		tlds: z.array(z.string()).optional(),
		lengthMax: z.number().int().optional(),
		lengthMin: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		sources: z
			.array(z.enum(['CC_TLD', 'EXTENSION', 'KEYWORD_SPIN', 'PREMIUM']))
			.optional(),
	}),
	'checkAvailability.getDomainAvailability': z.strictObject({
		domain: z.string(),
		optimizeFor: z.enum(['SPEED', 'ACCURACY']).optional(),
		iscCode: z.string().optional(),
	}),
	'checkAvailability.checkAvailability': z.strictObject({
		body: z.strictObject({
			domains: z.array(z.string()),
			optimizeFor: z.enum(['SPEED', 'ACCURACY']).optional(),
			iscCode: z.string().optional(),
		}),
	}),
	'registrations.getRegistration': z.strictObject({ registrationId: pathId }),
	'profileSchemas.getProfileSchema': z.strictObject({ tld: pathId }),
	'renewals.getRenewal': z.strictObject({ renewalId: pathId }),
	'domains.list': z.strictObject({
		pageToken: z.string().optional(),
		pageTokenDirection: z.enum(['backward', 'forward']).optional(),
		pageSize: z.number().int().optional(),
		statuses: z
			.array(
				z.enum([
					'ACTIVE',
					'EXPIRED',
					'CANCELLED',
					'CANCELLED_REDEEMABLE',
					'PENDING_TRANSFER',
					'TRANSFERRED_OUT',
					'LOCKED',
				]),
			)
			.optional(),
		lifecycleGroups: z.array(z.string()).optional(),
		updatedAfter: z.string().optional(),
		expiresBefore: z.string().optional(),
	}),
	'domainNames.getDomain': z.strictObject({ 'domain-name': pathId }),
	'domainNames.updateNameservers': z.strictObject({
		'domain-name': pathId,
		idempotencyKey: z
			.string()
			.min(16)
			.max(64)
			.regex(/^[!-~]+$/),
		body: z.array(z.string().min(1)).min(2).max(13),
	}),
	'domainNames.setAutoRenew': z.strictObject({
		'domain-name': pathId,
		idempotencyKey: z
			.string()
			.min(16)
			.max(64)
			.regex(/^[!-~]+$/),
		body: z.boolean(),
	}),
	'domainNames.setTransferLock': z.strictObject({
		'domain-name': pathId,
		idempotencyKey: z
			.string()
			.min(16)
			.max(64)
			.regex(/^[!-~]+$/),
		body: z.boolean(),
	}),
	'zones.listDNSRecords': z.strictObject({
		zone: pathId,
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		totalRequired: z.boolean().optional(),
		fields: z.string().optional(),
		type: z
			.enum(['A', 'AAAA', 'CNAME', 'MX', 'TXT', 'NS', 'SRV', 'SOA', 'CAA'])
			.optional(),
		name: z.string().optional(),
	}),
	'zones.createDNSRecord': z.strictObject({
		zone: pathId,
		body: z.strictObject({
			name: z.string(),
			type: z.enum([
				'A',
				'AAAA',
				'CNAME',
				'MX',
				'TXT',
				'NS',
				'SRV',
				'SOA',
				'CAA',
			]),
			data: z.string(),
			ttl: z.number().int(),
			priority: z.number().int().optional(),
			service: z.string().optional(),
			port: z.number().int().optional(),
			weight: z.number().int().optional(),
			protocol: z.string().optional(),
			flag: z.number().int().optional(),
			tag: z.string().optional(),
		}),
	}),
	'zones.replaceDNSRecord': z.strictObject({
		zone: pathId,
		recordId: pathId,
		body: z.strictObject({
			name: z.string(),
			type: z.enum([
				'A',
				'AAAA',
				'CNAME',
				'MX',
				'TXT',
				'NS',
				'SRV',
				'SOA',
				'CAA',
			]),
			data: z.string(),
			ttl: z.number().int(),
			priority: z.number().int().optional(),
			service: z.string().optional(),
			port: z.number().int().optional(),
			weight: z.number().int().optional(),
			protocol: z.string().optional(),
			flag: z.number().int().optional(),
			tag: z.string().optional(),
		}),
	}),
	'zones.deleteDNSRecord': z.strictObject({ zone: pathId, recordId: pathId }),
	'operations.getOperation': z.strictObject({ operationId: pathId }),
};
export const godaddyEndpointOutputSchemas = {
	'suggestions.suggestDomains': z.looseObject({
		items: z.array(z.looseObject({})),
	}),
	'checkAvailability.getDomainAvailability': z.looseObject({
		domain: z.string().nullish(),
		unicodeDomain: z.string().nullish(),
		available: z.boolean().nullish(),
		definitive: z.boolean().nullish(),
		inventory: z.string().nullish(),
		prices: z.array(z.looseObject({})).nullish(),
		error: z
			.looseObject({
				name: z.string().nullish(),
				correlationId: z.string().nullish(),
				message: z.string().nullish(),
				informationLink: z.string().nullish(),
				details: z.array(z.json()).nullish(),
				links: z.array(z.json()).nullish(),
			})
			.nullish(),
	}),
	'checkAvailability.checkAvailability': z.looseObject({
		items: z.array(z.looseObject({})),
	}),
	'registrations.getRegistration': z.looseObject({
		registrationId: z.string().nullish(),
		domain: z.string().nullish(),
		period: numeric.nullish(),
		profileId: z.string().nullish(),
		profile: z
			.looseObject({
				contacts: z.looseObject({}).nullish(),
				autoRenew: z.boolean().nullish(),
				privacy: z.boolean().nullish(),
				nameServers: z.array(z.string()).nullish(),
			})
			.nullish(),
		consent: z
			.looseObject({
				agreementTypes: z.array(z.string()).nullish(),
				agreedAt: z.string().nullish(),
				acknowledgedFees: z.array(z.json()).nullish(),
				agreedBy: z
					.looseObject({ type: z.string().nullish(), ip: z.string().nullish() })
					.nullish(),
			})
			.nullish(),
		price: z
			.looseObject({
				currencyCode: z.string().nullish(),
				value: numeric.nullish(),
			})
			.nullish(),
		fees: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
		status: z.string(),
		operationId: z.string().nullish(),
		expiresAt: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		links: z.array(z.looseObject({})).nullish(),
	}),
	'profileSchemas.getProfileSchema': z.record(z.string(), z.json()),
	'renewals.getRenewal': z.looseObject({
		renewalId: z.string().nullish(),
		domain: z.string().nullish(),
		orderId: z.string().nullish(),
		period: numeric.nullish(),
		price: z
			.looseObject({
				currencyCode: z.string().nullish(),
				value: numeric.nullish(),
			})
			.nullish(),
		consent: z
			.looseObject({
				agreedAt: z.string().nullish(),
				agreedBy: z
					.looseObject({ type: z.string().nullish(), ip: z.string().nullish() })
					.nullish(),
			})
			.nullish(),
		status: z.string(),
		operationId: z.string().nullish(),
		expiresAt: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		links: z.array(z.looseObject({})).nullish(),
	}),
	'domains.list': z.looseObject({
		items: z.array(z.looseObject({ status: z.string().nullish() })),
		links: z.array(z.looseObject({})).nullish(),
	}),
	'domainNames.getDomain': z.looseObject({
		domain: z.string().nullish(),
		idnDomain: z.string().nullish(),
		status: z.string(),
		expiresAt: z.string().nullish(),
		createdAt: z.string().nullish(),
		renewBy: z.string().nullish(),
		updatedAt: z.string().nullish(),
		autoRenew: z.boolean().nullish(),
		privacy: z.boolean().nullish(),
		transferLock: z.boolean().nullish(),
		nameServers: z.array(z.string()).nullish(),
		links: z.array(z.looseObject({})).nullish(),
	}),
	'domainNames.updateNameservers': z.looseObject({
		operationId: z.string().nullish(),
		type: z.string().nullish(),
		domain: z.string().nullish(),
		status: z.string(),
		result: z
			.looseObject({
				expiresAt: z.string().nullish(),
				orderId: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.nullish(),
		error: z
			.looseObject({
				name: z.string().nullish(),
				correlationId: z.string().nullish(),
				message: z.string().nullish(),
				informationLink: z.string().nullish(),
				details: z.array(z.json()).nullish(),
				links: z.array(z.json()).nullish(),
			})
			.nullish(),
		links: z.array(z.looseObject({})).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'domainNames.setAutoRenew': z.looseObject({
		operationId: z.string().nullish(),
		type: z.string().nullish(),
		domain: z.string().nullish(),
		status: z.string(),
		result: z
			.looseObject({
				expiresAt: z.string().nullish(),
				orderId: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.nullish(),
		error: z
			.looseObject({
				name: z.string().nullish(),
				correlationId: z.string().nullish(),
				message: z.string().nullish(),
				informationLink: z.string().nullish(),
				details: z.array(z.json()).nullish(),
				links: z.array(z.json()).nullish(),
			})
			.nullish(),
		links: z.array(z.looseObject({})).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'domainNames.setTransferLock': z.looseObject({
		operationId: z.string().nullish(),
		type: z.string().nullish(),
		domain: z.string().nullish(),
		status: z.string(),
		result: z
			.looseObject({
				expiresAt: z.string().nullish(),
				orderId: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.nullish(),
		error: z
			.looseObject({
				name: z.string().nullish(),
				correlationId: z.string().nullish(),
				message: z.string().nullish(),
				informationLink: z.string().nullish(),
				details: z.array(z.json()).nullish(),
				links: z.array(z.json()).nullish(),
			})
			.nullish(),
		links: z.array(z.looseObject({})).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'zones.listDNSRecords': z.looseObject({
		items: z.array(
			z.looseObject({ name: z.string().nullish(), type: z.string().nullish() }),
		),
		totalItems: numeric.nullish(),
		totalPages: numeric.nullish(),
		links: z.array(z.looseObject({})).nullish(),
	}),
	'zones.createDNSRecord': z.looseObject({
		recordId: z.string().nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		data: z.string(),
		ttl: numeric.nullish(),
		priority: numeric.nullish(),
		service: z.string().nullish(),
		port: numeric.nullish(),
		weight: numeric.nullish(),
		protocol: z.string().nullish(),
		flag: numeric.nullish(),
		tag: z.string().nullish(),
	}),
	'zones.replaceDNSRecord': z.looseObject({
		recordId: z.string().nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		data: z.string(),
		ttl: numeric.nullish(),
		priority: numeric.nullish(),
		service: z.string().nullish(),
		port: numeric.nullish(),
		weight: numeric.nullish(),
		protocol: z.string().nullish(),
		flag: numeric.nullish(),
		tag: z.string().nullish(),
	}),
	'zones.deleteDNSRecord': z.null(),
	'operations.getOperation': z.looseObject({
		operationId: z.string().nullish(),
		type: z.string().nullish(),
		domain: z.string().nullish(),
		status: z.string(),
		result: z
			.looseObject({
				expiresAt: z.string().nullish(),
				orderId: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.nullish(),
		error: z
			.looseObject({
				name: z.string().nullish(),
				correlationId: z.string().nullish(),
				message: z.string().nullish(),
				informationLink: z.string().nullish(),
				details: z.array(z.json()).nullish(),
				links: z.array(z.json()).nullish(),
			})
			.nullish(),
		links: z.array(z.looseObject({})).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
};
