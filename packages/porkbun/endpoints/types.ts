import { FileInputSchema, FileOutputSchema } from 'corsair/http';
// https://porkbun.com/api/json/v3/spec
import { z } from 'zod';

const segment = z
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

const pathId = z.union([segment, z.number().int()]);
// A missing collection indicates an unexpected response. An empty collection is valid.
function hasCollection(value: unknown, key: string) {
	return Boolean(
		value &&
			typeof value === 'object' &&
			Array.isArray(Reflect.get(value, key)),
	);
}
// A successful response may have different fields depending on the operation.
function hasResult(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}
export const porkbunEndpointInputSchemas = {
	'account.ping': z.strictObject({}),
	'account.getIp': z.strictObject({}),
	'pricing.get': z.strictObject({
		tld: z.string().optional(),
		tlds: z.string().optional(),
	}),
	'domain.checkBulk': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({ domains: z.array(z.string()) }),
	}),
	'domain.check': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
	}),
	'domain.register': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			cost: z.number().int(),
			agreeToTerms: z.enum(['yes', '1']),
			idnLanguage: z.string().optional(),
			whoisPrivacy: z.boolean().optional(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.union([z.string(), z.number().int()]).optional(),
			cardPaymentId: z.union([z.string(), z.number().int()]).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'domain.renew': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			cost: z.number().int(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.union([z.string(), z.number().int()]).optional(),
			cardPaymentId: z.union([z.string(), z.number().int()]).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'domain.transfer': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			authCode: z.string(),
			cost: z.number().int(),
			holdForDnsSetup: z.boolean().optional(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.union([z.string(), z.number().int()]).optional(),
			cardPaymentId: z.union([z.string(), z.number().int()]).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'domain.getTransferSetup': z.strictObject({ domain: pathId }),
	'domain.prepareTransfer': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
	}),
	'domain.startTransfer': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ force: z.boolean().optional() }).optional(),
	}),
	'domain.cancelTransfer': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
	}),
	'domain.updateTransferCode': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ authCode: z.string() }),
	}),
	'domain.getTransfer': z.strictObject({ domain: pathId }),
	'domain.listTransfers': z.strictObject({}),
	'domain.list': z.strictObject({
		start: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		includeLabels: z.enum(['yes', 'no']).optional(),
		domain: z.string().optional(),
		nameContains: z.string().optional(),
		expiringWithinDays: z.number().int().optional(),
		addedAfter: z.string().optional(),
		addedBefore: z.string().optional(),
		createdAfter: z.string().optional(),
		createdBefore: z.string().optional(),
		expiresAfter: z.string().optional(),
		expiresBefore: z.string().optional(),
		tlds: z.array(z.string()).optional(),
		autoRenew: z.enum(['yes', 'no']).optional(),
		apiAccess: z.enum(['yes', 'no']).optional(),
		sortName: z
			.enum(['domain', 'tld', 'create_date', 'added_date', 'expire_date'])
			.optional(),
		sortDirection: z.enum(['asc', 'desc']).optional(),
	}),
	'domain.get': z.strictObject({
		domain: pathId,
		includeLabels: z.enum(['yes', 'no']).optional(),
	}),
	'domain.updateAutoRenew': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			status: z.enum(['on', 'off']),
			domains: z.array(z.string()).optional(),
		}),
	}),
	'domain.getNameservers': z.strictObject({ domain: pathId }),
	'domain.updateNameservers': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			ns: z.array(z.string().min(1)).min(1),
			dryRun: z.boolean().optional(),
		}),
	}),
	'domain.getGlue': z.strictObject({ domain: pathId }),
	'domain.createGlue': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		subdomain: pathId,
		body: z.strictObject({ ips: z.array(z.string()) }),
	}),
	'domain.updateGlue': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		subdomain: pathId,
		body: z.strictObject({ ips: z.array(z.string()) }),
	}),
	'domain.deleteGlue': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		subdomain: pathId,
	}),
	'domain.getForwarding': z.strictObject({ domain: pathId }),
	'domain.addForwarding': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			subdomain: z.string().optional(),
			location: z.string(),
			type: z.enum(['temporary', 'permanent', 'masked']),
			redirectType: z.enum(['301', '302', '307', 'masked']).optional(),
			includePath: z.enum(['yes', 'no']),
			wildcard: z.enum(['yes', 'no']),
		}),
	}),
	'domain.deleteForwarding': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		id: pathId,
	}),
	'domain.getContacts': z.strictObject({ domain: pathId }),
	'domain.updateContacts': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			contacts: z
				.strictObject({
					registrant: z
						.strictObject({
							firstName: z.string().optional(),
							lastName: z.string().optional(),
							organization: z.string().optional(),
							address1: z.string().optional(),
							address2: z.string().optional(),
							address3: z.string().optional(),
							city: z.string().optional(),
							state: z.string().optional(),
							postalCode: z.string().optional(),
							country: z.string().optional(),
							phone: z.string().optional(),
							phoneCountryCode: z.string().optional(),
							fax: z.string().optional(),
							email: z.string().optional(),
						})
						.optional(),
					admin: z
						.strictObject({
							firstName: z.string().optional(),
							lastName: z.string().optional(),
							organization: z.string().optional(),
							address1: z.string().optional(),
							address2: z.string().optional(),
							address3: z.string().optional(),
							city: z.string().optional(),
							state: z.string().optional(),
							postalCode: z.string().optional(),
							country: z.string().optional(),
							phone: z.string().optional(),
							phoneCountryCode: z.string().optional(),
							fax: z.string().optional(),
							email: z.string().optional(),
						})
						.optional(),
					tech: z
						.strictObject({
							firstName: z.string().optional(),
							lastName: z.string().optional(),
							organization: z.string().optional(),
							address1: z.string().optional(),
							address2: z.string().optional(),
							address3: z.string().optional(),
							city: z.string().optional(),
							state: z.string().optional(),
							postalCode: z.string().optional(),
							country: z.string().optional(),
							phone: z.string().optional(),
							phoneCountryCode: z.string().optional(),
							fax: z.string().optional(),
							email: z.string().optional(),
						})
						.optional(),
					billing: z
						.strictObject({
							firstName: z.string().optional(),
							lastName: z.string().optional(),
							organization: z.string().optional(),
							address1: z.string().optional(),
							address2: z.string().optional(),
							address3: z.string().optional(),
							city: z.string().optional(),
							state: z.string().optional(),
							postalCode: z.string().optional(),
							country: z.string().optional(),
							phone: z.string().optional(),
							phoneCountryCode: z.string().optional(),
							fax: z.string().optional(),
							email: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			contact: z
				.strictObject({
					firstName: z.string().optional(),
					lastName: z.string().optional(),
					organization: z.string().optional(),
					address1: z.string().optional(),
					address2: z.string().optional(),
					address3: z.string().optional(),
					city: z.string().optional(),
					state: z.string().optional(),
					postalCode: z.string().optional(),
					country: z.string().optional(),
					phone: z.string().optional(),
					phoneCountryCode: z.string().optional(),
					fax: z.string().optional(),
					email: z.string().optional(),
				})
				.optional(),
			dryRun: z.boolean().optional(),
			addressValidationChoice: z
				.enum(['accept_suggestion', 'use_as_entered'])
				.optional(),
		}),
	}),
	'dns.listRecords': z.strictObject({ domain: pathId }),
	'dns.getRecord': z.strictObject({ domain: pathId, id: pathId }),
	'dns.listByNameType': z.strictObject({
		domain: pathId,
		type: pathId,
		subdomain: z.union([pathId, z.literal('')]).optional(),
	}),
	'dns.createRecord': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			type: z.enum([
				'A',
				'AAAA',
				'MX',
				'CNAME',
				'ALIAS',
				'TXT',
				'NS',
				'SRV',
				'TLSA',
				'CAA',
				'SSHFP',
				'HTTPS',
				'SVCB',
				'DS',
				'SMIMEA',
				'OPENPGPKEY',
			]),
			content: z.string(),
			ttl: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			prio: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			notes: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'dns.updateRecord': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			type: z
				.enum([
					'A',
					'AAAA',
					'MX',
					'CNAME',
					'ALIAS',
					'TXT',
					'NS',
					'SRV',
					'TLSA',
					'CAA',
					'SSHFP',
					'HTTPS',
					'SVCB',
					'DS',
					'SMIMEA',
					'OPENPGPKEY',
				])
				.optional(),
			content: z.string().optional(),
			ttl: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			prio: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			notes: z.string().nullish(),
		}),
	}),
	'dns.updateByNameType': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		type: pathId,
		subdomain: z.union([pathId, z.literal('')]),
		body: z.strictObject({
			content: z.string(),
			ttl: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			prio: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			notes: z.string().nullish(),
		}),
	}),
	'dns.deleteRecord': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		id: pathId,
		body: z.strictObject({ dryRun: z.boolean().optional() }).optional(),
	}),
	'dns.deleteByNameType': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		type: pathId,
		subdomain: z.union([pathId, z.literal('')]),
	}),
	'closeout.search': z.strictObject({
		query: z.string().optional(),
		tld: z.string().optional(),
		nameLength: z.number().int().optional(),
		ageMin: z.number().int().optional(),
		ageMax: z.number().int().optional(),
		priceMin: z.number().int().optional(),
		priceMax: z.number().int().optional(),
		sortName: z.string().optional(),
		sortDirection: z.string().optional(),
		start: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		limit: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'closeout.get': z.strictObject({ domain: pathId }),
	'closeout.buy': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			cost: z.number().int(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.union([z.string(), z.number().int()]).optional(),
			cardPaymentId: z.union([z.string(), z.number().int()]).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'aftermarket.search': z.strictObject({
		query: z.string(),
		tld: z.string().optional(),
		saleType: z.enum(['buy_now', 'make_offer', 'auction']).optional(),
		priceMin: z.number().int().optional(),
		priceMax: z.number().int().optional(),
		limit: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'dns.preflight': z.strictObject({
		domain: pathId,
		intent: z
			.enum(['general', 'move-nameservers', 'transfer-out', 'enable-dnssec'])
			.optional(),
	}),
	'dns.getHistory': z.strictObject({ domain: pathId }),
	'dns.compareSnapshots': z.strictObject({
		domain: pathId,
		snapshotId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'dns.restore': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			snapshotId: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			prune: z.boolean().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'dns.importRecords': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z
			.strictObject({
				records: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							type: z.string().optional(),
							content: z.string().optional(),
							ttl: z
								.union([
									z.number().int(),
									z
										.string()
										.regex(/^\d+$/)
										.transform(Number)
										.pipe(z.number().int()),
								])
								.optional(),
							prio: z
								.union([
									z.number().int(),
									z
										.string()
										.regex(/^\d+$/)
										.transform(Number)
										.pipe(z.number().int()),
								])
								.optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'dns.listDnssecRecords': z.strictObject({ domain: pathId }),
	'dns.createDnssecRecord': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			keyTag: z.string(),
			alg: z.string(),
			digestType: z.string(),
			digest: z.string(),
			maxSigLife: z.string().optional(),
			keyDataFlags: z.string().optional(),
			keyDataProtocol: z.string().optional(),
			keyDataAlgo: z.string().optional(),
			keyDataPubKey: z.string().optional(),
		}),
	}),
	'dns.deleteDnssecRecord': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		keytag: pathId,
	}),
	'hosting.listPlans': z.strictObject({}),
	'hosting.create': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			sku: z.string().min(1).describe('Current SKU from hosting.listPlans'),
			acknowledgedCost: z.number().int(),
			agreeToTerms: z.enum(['yes']),
			agreeToNameserverChange: z.boolean().optional(),
			confirmDnsChanges: z.boolean().optional(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.union([z.string(), z.number().int()]).optional(),
			cardPaymentId: z.union([z.string(), z.number().int()]).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'hosting.get': z.strictObject({ domain: pathId }),
	'hosting.deploy': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			files: z
				.array(
					z.union([
						z.strictObject({ path: z.string().min(1), text: z.string() }),
						z.strictObject({ path: z.string().min(1), file: FileInputSchema }),
					]),
				)
				.min(1),
		}),
	}),
	'hosting.listFiles': z.strictObject({ domain: pathId }),
	'hosting.getFile': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			path: z.string().optional(),
			paths: z.array(z.string()).optional(),
		}),
	}),
	'hosting.deleteFile': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			path: z.string(),
			recursive: z.boolean().optional(),
		}),
	}),
	'hosting.delete': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			confirm: z.string(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'email.listForwards': z.strictObject({ domain: pathId }),
	'email.addForward': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			address: z.string(),
			forwardTo: z.string(),
			confirmDnsChanges: z.boolean().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'email.deleteForward': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ address: z.string(), forwardTo: z.string() }),
	}),
	'email.listMailboxes': z.strictObject({ domain: pathId }),
	'email.setUpMailbox': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			address: z.string(),
			password: z.string().optional(),
			confirmDnsChanges: z.boolean().optional(),
			dryRun: z.boolean().optional(),
			mailboxId: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
		}),
	}),
	'email.createMailbox': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			address: z.string(),
			password: z.string().optional(),
			confirmDnsChanges: z.boolean().optional(),
			dryRun: z.boolean().optional(),
			cost: z.number().int(),
			agreeToTerms: z.enum(['yes']),
			payWith: z.enum(['card', 'usdc']).optional(),
			cardPaymentId: z.union([z.string(), z.number().int()]).optional(),
			usdcCheckoutId: z.union([z.string(), z.number().int()]).optional(),
		}),
	}),
	'email.renewMailbox': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			mailboxId: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			address: z.string().optional(),
			cost: z.number().int(),
			agreeToTerms: z.enum(['yes']),
			payWith: z.enum(['card', 'usdc']).optional(),
			cardPaymentId: z.union([z.string(), z.number().int()]).optional(),
			usdcCheckoutId: z.union([z.string(), z.number().int()]).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'email.setPassword': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({ emailAddress: z.string(), password: z.string() }),
	}),
	'marketplace.list': z.strictObject({
		query: z.string().optional(),
		tlds: z.array(z.string()).optional(),
		sldLengthMin: z.number().int().optional(),
		sldLengthMax: z.number().int().optional(),
		sortName: z.enum(['domain', 'tld', 'price', 'sld_length']).optional(),
		sortDirection: z.enum(['asc', 'desc']).optional(),
		start: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		limit: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'account.getAutoTopUp': z.strictObject({}),
	'account.setAutoTopUp': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z
			.strictObject({
				enabled: z.boolean().optional(),
				threshold: z.number().int().optional(),
				amount: z.number().int().optional(),
				dryRun: z.boolean().optional(),
			})
			.refine(
				(x) => x.enabled !== undefined || x.amount !== undefined,
				'Specify an amount or enabled',
			),
	}),
	'account.topUp': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			amount: z.number().int().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'account.sendEmailVerification': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
	}),
	'account.confirmEmailVerification': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({ code: z.string().min(1) }),
	}),
	'account.sendPhoneVerification': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z
			.strictObject({
				channel: z.enum(['sms', 'call']).optional(),
				dryRun: z.boolean().optional(),
			})
			.optional(),
	}),
	'account.confirmPhoneVerification': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({ code: z.string().min(1) }),
	}),
	'account.getInviteStatus': z.strictObject({ token: z.string() }),
	'account.getBalance': z.strictObject({}),
	'account.listInvoices': z.strictObject({
		year: z.number().int().optional(),
		start: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		limit: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'account.getInvoice': z.strictObject({
		orderId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'account.getInvoicePdf': z.strictObject({
		orderId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'account.fundWithCrypto': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			amount: z.number().int(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'account.getCryptoPaymentStatus': z.strictObject({ checkoutId: pathId }),
	'webhook.listEventTypes': z.strictObject({}),
	'webhook.list': z.strictObject({}),
	'webhook.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'webhook.create': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			url: z.string(),
			events: z.array(z.string()).optional(),
		}),
	}),
	'webhook.update': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			url: z.string().optional(),
			events: z.array(z.string()).optional(),
			status: z.enum(['ACTIVE', 'DISABLED']).optional(),
		}),
	}),
	'webhook.sendTest': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
		}),
	}),
	'webhook.delete': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
		}),
	}),
	'webhook.listDeliveries': z.strictObject({
		endpointId: z
			.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			])
			.optional(),
		status: z.enum(['PENDING', 'PROCESSING', 'DELIVERED', 'FAILED']).optional(),
		start: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		limit: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'webhook.getDelivery': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'webhook.resend': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
		}),
	}),
	'domain.getRegistrationRequirements': z.strictObject({ tld: pathId }),
	'hosting.createDirectory': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ path: z.string() }),
	}),
	'hosting.uploadWordPressMedia': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			file: FileInputSchema,

			filename: z.string().optional(),
			title: z.string().optional(),
			altText: z.string().optional(),
			caption: z.string().optional(),
			postId: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			asAdministrator: z.boolean().optional(),
			acknowledgeFullAccess: z.boolean().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'hosting.deleteWordPressCredentials': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			uuid: z.union([z.string(), z.number().int()]).optional(),
			all: z.boolean().optional(),
			wpUser: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.getConnection': z.strictObject({}),
	'cloudflare.getInventory': z.strictObject({}),
	'cloudflare.connect': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			domains: z.array(z.string()),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.getQueue': z.strictObject({}),
	'cloudflare.getStatus': z.strictObject({ domain: pathId }),
	'cloudflare.retry': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
	}),
	'cloudflare.rollBack': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
	}),
	'cloudflare.disconnect': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
	}),
	'cloudflare.setProxy': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			enabled: z.boolean(),
			records: z.array(z.string()).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.listRecords': z.strictObject({ domain: pathId }),
	'cloudflare.preview': z.strictObject({ domain: pathId }),
	'cloudflare.getZone': z.strictObject({ domain: pathId }),
	'cloudflare.getZoneSettings': z.strictObject({ domain: pathId }),
	'cloudflare.updateZoneSettings': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			ssl: z.enum(['off', 'flexible', 'full', 'strict']).optional(),
			always_use_https: z.enum(['on', 'off']).optional(),
			automatic_https_rewrites: z.enum(['on', 'off']).optional(),
			min_tls_version: z.enum(['1.0', '1.1', '1.2', '1.3']).optional(),
			development_mode: z.enum(['on', 'off']).optional(),
			cache_level: z.enum(['aggressive', 'basic', 'simplified']).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.createRecord': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			type: z.string(),
			name: z.string().optional(),
			content: z.string().optional(),
			ttl: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			priority: z.number().int().optional(),
			proxied: z.boolean().optional(),
			comment: z.string().optional(),
			data: z.record(z.string(), z.json()).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.updateRecord': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		recordId: pathId,
		body: z.strictObject({
			type: z.string().optional(),
			name: z.string().optional(),
			content: z.string().optional(),
			ttl: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			priority: z.number().int().optional(),
			proxied: z.boolean().optional(),
			comment: z.string().optional(),
			data: z.record(z.string(), z.json()).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.deleteRecord': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		recordId: pathId,
		body: z.strictObject({ dryRun: z.boolean().optional() }).optional(),
	}),
	'linkinbio.get': z.strictObject({ domain: pathId }),
	'linkinbio.create': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ agreeToNameserverChange: z.boolean().optional() }),
	}),
	'linkinbio.updateProfile': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			title: z.string().optional(),
			bio: z.string().optional(),
			avatar: FileInputSchema.nullish(),
		}),
	}),
	'linkinbio.addLink': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			type: z.enum(['link', 'featured', 'category']).optional(),
			title: z.string(),
			url: z.string().optional(),
			animation: z.enum(['pulse', 'bounce', 'shake']).optional(),
			position: z.enum(['top', 'bottom']).optional(),
		}),
	}),
	'linkinbio.updateLink': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			id: pathId,
			type: z.enum(['link', 'featured', 'category']).optional(),
			title: z.string().optional(),
			url: z.string().optional(),
			animation: z.enum(['pulse', 'bounce', 'shake']).optional(),
			position: z.enum(['top', 'bottom']).optional(),
		}),
	}),
	'linkinbio.deleteLink': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
		}),
	}),
	'linkinbio.reorderLinks': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ ids: z.array(z.number().int()) }),
	}),
	'linkinbio.updateSocials': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			location: z.enum(['top', 'bottom']).optional(),
			socials: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'linkinbio.updateAppearance': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			preset: z
				.enum(['classic', 'ocean', 'midnight', 'paper', 'forest', 'sunset'])
				.nullish(),
			fontFamily: z
				.enum(['inter', 'poppins', 'lora', 'mono', 'serif'])
				.nullish(),
			buttonStyle: z
				.enum(['classic', 'pill', 'floating', 'hardShadow'])
				.nullish(),
			radius: z.number().int().nullish(),
			pageBackgroundMode: z.enum(['solid', 'gradient']).nullish(),
			textAlign: z.enum(['left', 'center', 'right']).nullish(),
			pageBackgroundColor: z.string().nullish(),
			pageBackgroundColor2: z.string().nullish(),
			pageColor: z.string().nullish(),
			boxBackgroundColor: z.string().nullish(),
			borderColor: z.string().nullish(),
		}),
	}),
	'linkinbio.updateSettings': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			sensitiveContent: z.enum(['generic', '18', '21', '25']).nullish(),
			analytics: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'hosting.updateAutoRenew': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ autoRenew: z.boolean() }),
	}),
	'hosting.setPhpVersion': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ version: z.string() }),
	}),
	'hosting.setWordPressVersion': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ version: z.enum(['latest', 'previous']) }),
	}),
	'hosting.reissueSsl': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
	}),
	'hosting.setSearchVisibility': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ visible: z.boolean() }),
	}),
	'hosting.listBackups': z.strictObject({
		domain: pathId,
		staging: z.boolean().optional(),
		limit: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		type: z.enum(['files', 'database']).optional(),
	}),
	'hosting.createBackup': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ staging: z.boolean().optional() }),
	}),
	'hosting.deleteBackup': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			staging: z.boolean().optional(),
			id: z.union([z.string(), z.number().int()]),
		}),
	}),
	'hosting.restoreBackup': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			staging: z.boolean().optional(),
			fsId: z.union([z.string(), z.number().int()]),
			dbId: z.union([z.string(), z.number().int()]),
		}),
	}),
	'hosting.getStaging': z.strictObject({ domain: pathId }),
	'hosting.createStaging': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			fsId: z.union([z.string(), z.number().int()]).optional(),
			dbId: z.union([z.string(), z.number().int()]).optional(),
		}),
	}),
	'hosting.resetStaging': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			fsId: z.union([z.string(), z.number().int()]).optional(),
			dbId: z.union([z.string(), z.number().int()]).optional(),
		}),
	}),
	'hosting.publishStaging': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
	}),
	'hosting.deleteStaging': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
	}),
	'hosting.setStagingGate': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			enabled: z.boolean().optional(),
			password: z.string().optional(),
		}),
	}),
	'hosting.setStagingGuard': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			blockEmail: z.boolean().optional(),
			blockApiRequests: z.boolean().optional(),
		}),
	}),
	'hosting.setStagingEnvironment': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({ type: z.enum(['staging', 'production']) }),
	}),
	'ans.register': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			endpointUrl: z.string(),
			identityCsrPEM: z.string(),
			version: z.string().optional(),
			protocol: z.enum(['MCP', 'A2A', 'HTTP-API']).optional(),
			displayName: z.string().optional(),
			description: z.string().optional(),
			capabilities: z
				.union([
					z.array(
						z.union([
							z.string(),
							z.strictObject({
								name: z.string().optional(),
								tags: z.json().optional(),
							}),
						]),
					),
					z.string(),
				])
				.optional(),
			metaDataUrl: z.string().optional(),
			transports: z.union([z.array(z.string()), z.string()]).optional(),
			agentHost: z.string().optional(),
			serverCertificatePEM: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'ans.advance': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		agentId: pathId,
		body: z.strictObject({ dryRun: z.boolean().optional() }),
	}),
	'ans.list': z.strictObject({}),
	'ans.get': z.strictObject({ agentId: pathId }),
	'ans.check': z.strictObject({ agentId: pathId }),
	'ans.revoke': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		agentId: pathId,
		body: z.strictObject({
			reason: z
				.enum([
					'CESSATION_OF_OPERATION',
					'KEY_COMPROMISE',
					'AFFILIATION_CHANGED',
					'SUPERSEDED',
					'PRIVILEGE_WITHDRAWN',
				])
				.optional(),
			comments: z.string().optional(),
			dryRun: z.boolean().optional(),
			confirm: z.enum(['revoke']),
		}),
	}),
	'ans.enableDnssec': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		agentId: pathId,
		body: z.strictObject({ dryRun: z.boolean().optional() }),
	}),
	'ans.search': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		body: z.strictObject({
			query: z.string(),
			tags: z.array(z.string()).optional(),
			capabilities: z.array(z.string()).optional(),
			pageSize: z.number().int().optional(),
			pageToken: z.string().optional(),
		}),
	}),
	'ans.rotateIdentity': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		agentId: pathId,
		body: z.strictObject({
			identityCsrPEM: z.string(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'ans.listCertificates': z.strictObject({ agentId: pathId }),
	'hosting.buildManifest': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			artifacts: z.array(
				z.strictObject({
					path: z.string(),
					name: z.string().optional(),
					type: z.string().optional(),
					format: z.string().optional(),
					schema: z.string().optional(),
					source: z.string().optional(),
					updated: z.string().optional(),
					id: z.union([z.string(), z.number().int()]).optional(),
					description: z.string().optional(),
					ttl: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
				}),
			),
			entity: z.record(z.string(), z.json()).optional(),
			policy: z.record(z.string(), z.json()).optional(),
			endpoints: z.array(z.record(z.string(), z.json())).optional(),
			notes: z.string().optional(),
		}),
	}),
	'hosting.publishManifest': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			signature: z.string(),
			manifestId: z.union([z.string(), z.number().int()]).optional(),
			artifacts: z
				.array(
					z.strictObject({
						path: z.string(),
						name: z.string().optional(),
						type: z.string().optional(),
						format: z.string().optional(),
					}),
				)
				.optional(),
			dryRun: z.boolean().optional(),
			entity: z.record(z.string(), z.json()).optional(),
			policy: z.record(z.string(), z.json()).optional(),
			endpoints: z.array(z.record(z.string(), z.json())).optional(),
			notes: z.string().optional(),
		}),
	}),
	'linkinbio.addScheduledLink': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			type: z.enum(['link', 'featured', 'category']).optional(),
			title: z.string(),
			url: z.string().optional(),
			enabled: z.boolean().optional(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			animation: z.enum(['pulse', 'bounce', 'shake']).nullish(),
			protection: z
				.strictObject({
					type: z.enum(['code', 'birthday', 'sensitive']).optional(),
					value: z.string().optional(),
					explanation: z.string().optional(),
				})
				.optional(),
			position: z.enum(['bottom', 'top']).optional(),
		}),
	}),
	'linkinbio.setLinkVisibility': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(255)
			.regex(/^[!-~]+$/)
			.optional(),
		domain: pathId,
		body: z.strictObject({
			type: z.enum(['link', 'featured', 'category']).optional(),
			title: z.string().optional(),
			url: z.string().optional(),
			enabled: z.boolean().optional(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			animation: z.enum(['pulse', 'bounce', 'shake']).nullish(),
			protection: z
				.strictObject({
					type: z.enum(['code', 'birthday', 'sensitive']).optional(),
					value: z.string().optional(),
					explanation: z.string().optional(),
				})
				.optional(),
			id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
		}),
	}),
};
const paymentRequired = z.object({
	status: z.literal('PAYMENT_REQUIRED'),
	charged: z.literal(false),
	method: z.enum(['card', 'usdc']),
	payUrl: z.string().nullish(),
	x402Url: z.string().nullish(),
	cardPaymentId: z.union([z.string(), z.number()]).optional(),
	usdcCheckoutId: z.union([z.string(), z.number()]).optional(),
	checkoutId: z.union([z.string(), z.number()]).optional(),
	paymentRequired: z.string().optional(),
	expiresAt: z.string().nullish(),
});
export const porkbunEndpointOutputSchemas = {
	'account.ping': z.looseObject({
		status: z.literal('SUCCESS'),
		yourIp: z.string().nullish(),
		xForwardedFor: z.string().nullish(),
		credentialsValid: z.boolean().nullish(),
		account: z.string().nullish(),
		scopes: z.array(z.string()).nullish(),
	}),
	'account.getIp': z.looseObject({
		status: z.literal('SUCCESS'),
		yourIp: z.string().nullish(),
		xForwardedFor: z.string().nullish(),
	}),
	'pricing.get': z.looseObject({
		status: z.literal('SUCCESS'),
		unsupported: z.array(z.string()).nullish(),
		pricing: z.record(z.string(), z.json()).nullish(),
	}),
	'domain.checkBulk': z.looseObject({
		status: z.literal('SUCCESS'),
		checked: numeric.nullish(),
		domains: z.record(z.string(), z.json()).nullish(),
		unresolved: z.array(z.string()).nullish(),
		invalid: z.array(z.record(z.string(), z.json())).nullish(),
		limits: z.record(z.string(), z.json()).nullish(),
	}),
	'domain.check': z.looseObject({
		status: z.literal('SUCCESS'),
		response: z
			.looseObject({
				avail: z.string().nullish(),
				type: z.string().nullish(),
				price: z.string().nullish(),
				firstYearPromo: z.string().nullish(),
				regularPrice: z.string().nullish(),
				premium: z.string().nullish(),
				minDuration: numeric.nullish(),
				idnLanguages: z.array(z.json()).nullish(),
				inYourAccount: z.boolean().nullish(),
				aftermarketSearch: z.string().nullish(),
				note: z.string().nullish(),
				additional: z.looseObject({}).nullish(),
			})
			.nullish(),
		limits: z
			.looseObject({
				TTL: numeric.nullish(),
				limit: numeric.nullish(),
				used: numeric.nullish(),
				naturalLanguage: z.string().nullish(),
			})
			.nullish(),
		ttlRemaining: numeric.nullish(),
	}),
	'domain.register': z.union([
		paymentRequired,
		z
			.union([
				z.looseObject({
					status: z.string().nullish(),
					domain: z.string().nullish(),
					cost: numeric.nullish(),
					orderId: z.union([z.string(), z.number()]).nullish(),
					limits: z.looseObject({}).nullish(),
					balance: numeric.nullish(),
					ttlRemaining: numeric.nullish(),
					requestId: z.union([z.string(), z.number()]).nullish(),
				}),
				z.looseObject({
					status: z.string().nullish(),
					dryRun: z.boolean().nullish(),
					wouldSucceed: z.boolean().nullish(),
					operation: z.string().nullish(),
					domain: z.string().nullish(),
					tld: z.string().nullish(),
					available: z.string().nullish(),
					premium: z.boolean().nullish(),
					duration: numeric.nullish(),
					cost: numeric.nullish(),
					costDisplay: z.string().nullish(),
					balance: numeric.nullish(),
					sufficientFunds: z.boolean().nullish(),
					monthlySpendLimit: numeric.nullish(),
					monthlySpendSoFar: numeric.nullish(),
					withinMonthlySpendLimit: z.boolean().nullish(),
					message: z.string().nullish(),
					requestId: z.union([z.string(), z.number()]).nullish(),
				}),
			])
			.refine(hasResult, 'Missing response fields'),
	]),
	'domain.renew': z.union([
		paymentRequired,
		z
			.union([
				z.looseObject({
					status: z.string().nullish(),
					domain: z.string().nullish(),
					expirationDate: z.string().nullish(),
					cost: numeric.nullish(),
					orderId: z.union([z.string(), z.number()]).nullish(),
					limits: z.looseObject({}).nullish(),
					balance: numeric.nullish(),
					ttlRemaining: numeric.nullish(),
					requestId: z.union([z.string(), z.number()]).nullish(),
				}),
				z.looseObject({
					status: z.string().nullish(),
					dryRun: z.boolean().nullish(),
					wouldSucceed: z.boolean().nullish(),
					operation: z.string().nullish(),
					domain: z.string().nullish(),
					tld: z.string().nullish(),
					available: z.string().nullish(),
					premium: z.boolean().nullish(),
					duration: numeric.nullish(),
					cost: numeric.nullish(),
					costDisplay: z.string().nullish(),
					balance: numeric.nullish(),
					sufficientFunds: z.boolean().nullish(),
					monthlySpendLimit: numeric.nullish(),
					monthlySpendSoFar: numeric.nullish(),
					withinMonthlySpendLimit: z.boolean().nullish(),
					message: z.string().nullish(),
					requestId: z.union([z.string(), z.number()]).nullish(),
				}),
			])
			.refine(hasResult, 'Missing response fields'),
	]),
	'domain.transfer': z.union([
		paymentRequired,
		z
			.union([
				z.looseObject({
					status: z.string().nullish(),
					domain: z.string().nullish(),
					orderId: z.union([z.string(), z.number()]).nullish(),
					transferId: z.union([z.string(), z.number()]).nullish(),
					message: z.string().nullish(),
					balance: numeric.nullish(),
					ttlRemaining: numeric.nullish(),
					limits: z.looseObject({}).nullish(),
					requestId: z.union([z.string(), z.number()]).nullish(),
				}),
				z.looseObject({
					status: z.string().nullish(),
					dryRun: z.boolean().nullish(),
					wouldSucceed: z.boolean().nullish(),
					operation: z.string().nullish(),
					domain: z.string().nullish(),
					tld: z.string().nullish(),
					available: z.string().nullish(),
					premium: z.boolean().nullish(),
					duration: numeric.nullish(),
					cost: numeric.nullish(),
					costDisplay: z.string().nullish(),
					balance: numeric.nullish(),
					sufficientFunds: z.boolean().nullish(),
					monthlySpendLimit: numeric.nullish(),
					monthlySpendSoFar: numeric.nullish(),
					withinMonthlySpendLimit: z.boolean().nullish(),
					message: z.string().nullish(),
					requestId: z.union([z.string(), z.number()]).nullish(),
				}),
			])
			.refine(hasResult, 'Missing response fields'),
	]),
	'domain.getTransferSetup': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		transfer: z.record(z.string(), z.json()).nullish(),
		held: numeric.nullish(),
		zoneReady: numeric.nullish(),
		recordCount: numeric.nullish(),
		delegation: z.record(z.string(), z.json()).nullish(),
		dnssec: numeric.nullish(),
		nextStep: z.record(z.string(), z.json()).nullish(),
		porkbunNameservers: z.array(z.string()).nullish(),
	}),
	'domain.prepareTransfer': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		zoneReady: z.boolean().nullish(),
		recordCount: numeric.nullish(),
		message: z.string().nullish(),
		porkbunNameservers: z.array(z.string()).nullish(),
	}),
	'domain.startTransfer': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'domain.cancelTransfer': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		cancelled: z.boolean().nullish(),
		previousStatus: z.string().nullish(),
		transferStatus: z.string().nullish(),
		withdrawnAtRegistry: z.boolean().nullish(),
		registryResultCode: z.string().nullish(),
		registryCode: z.string().nullish(),
		refunded: z.boolean().nullish(),
		refundAmount: numeric.nullish(),
		orderId: z.union([z.string(), z.number()]).nullish(),
		message: z.string().nullish(),
	}),
	'domain.updateTransferCode': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		authCodeValid: z.boolean().nullish(),
		previousStatus: z.string().nullish(),
		transferStatus: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'domain.getTransfer': z.looseObject({
		status: z.literal('SUCCESS'),
		transfer: z
			.looseObject({
				domain: z.string().nullish(),
				status: z.string().nullish(),
				statusDescription: z.string().nullish(),
				transferDate: z.string().nullish(),
				orderId: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
	}),
	'domain.listTransfers': z
		.looseObject({
			status: z.literal('SUCCESS'),
			transfers: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'transfers'),
			'Expected transfers collection',
		),
	'domain.list': z
		.looseObject({
			status: z.literal('SUCCESS'),
			count: numeric.nullish(),
			domains: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						domain: z.string().nullish(),
						tld: z.string().nullish(),
						createDate: z.string().nullish(),
						addedDate: z.string().nullish(),
						expireDate: z.string().nullish(),
						autoRenew: numeric.nullish(),
						securityLock: numeric.nullish(),
						whoisPrivacy: numeric.nullish(),
						apiAccess: numeric.nullish(),
						notLocal: numeric.nullish(),
						labels: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'domains'),
			'Expected domains collection',
		),
	'domain.get': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z
			.looseObject({
				domain: z.string().nullish(),
				status: z.string().nullish(),
				tld: z.string().nullish(),
				createDate: z.string().nullish(),
				expireDate: z.string().nullish(),
				securityLock: numeric.nullish(),
				whoisPrivacy: numeric.nullish(),
				autoRenew: numeric.nullish(),
				apiAccess: numeric.nullish(),
				notLocal: numeric.nullish(),
			})
			.nullish(),
	}),
	'domain.updateAutoRenew': z.looseObject({
		status: z.literal('SUCCESS'),
		results: z.record(z.string(), z.json()).nullish(),
	}),
	'domain.getNameservers': z.looseObject({
		status: z.literal('SUCCESS'),
		ns: z.array(z.string()).nullish(),
	}),
	'domain.updateNameservers': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.getGlue': z.looseObject({
		status: z.literal('SUCCESS'),
		hosts: z.array(z.array(z.json())).nullish(),
		glue: z.array(z.looseObject({})).nullish(),
	}),
	'domain.createGlue': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.updateGlue': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.deleteGlue': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.getForwarding': z.looseObject({
		status: z.literal('SUCCESS'),
		forwards: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'domain.addForwarding': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.deleteForwarding': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.getContacts': z.looseObject({
		status: z.literal('SUCCESS'),
		contacts: z
			.looseObject({
				registrant: z.looseObject({ state: z.string().nullish() }).nullish(),
				admin: z.looseObject({ state: z.string().nullish() }).nullish(),
				tech: z.looseObject({ state: z.string().nullish() }).nullish(),
				billing: z.looseObject({ state: z.string().nullish() }).nullish(),
			})
			.nullish(),
	}),
	'domain.updateContacts': z.looseObject({
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		registrantChanged: z.boolean().nullish(),
	}),
	'dns.listRecords': z
		.looseObject({
			status: z.literal('SUCCESS'),
			cloudflare: z.string().nullish(),
			records: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						content: z.string().nullish(),
						ttl: numeric.nullish(),
						prio: numeric.nullish(),
						notes: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'records'),
			'Expected records collection',
		),
	'dns.getRecord': z.looseObject({
		status: z.literal('SUCCESS'),
		cloudflare: z.string().nullish(),
		records: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'dns.listByNameType': z
		.looseObject({
			status: z.literal('SUCCESS'),
			cloudflare: z.string().nullish(),
			records: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'records'),
			'Expected records collection',
		),
	'dns.createRecord': z.looseObject({
		status: z.literal('SUCCESS'),
		id: z.union([z.string(), z.number()]).nullish(),
		warnings: z.array(z.string()).nullish(),
	}),
	'dns.updateRecord': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'dns.updateByNameType': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'dns.deleteRecord': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'dns.deleteByNameType': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'closeout.search': z
		.looseObject({
			status: z.literal('SUCCESS'),
			count: numeric.nullish(),
			totalAvailable: numeric.nullish(),
			start: numeric.nullish(),
			limit: numeric.nullish(),
			closeouts: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'closeout.get': z.looseObject({
		status: z.literal('SUCCESS'),
		available: z.boolean().nullish(),
		closeout: z
			.looseObject({
				closeoutId: z.union([z.string(), z.number()]).nullish(),
				domain: z.string().nullish(),
				tld: z.string().nullish(),
				price: numeric.nullish(),
				providerRenewalPrice: numeric.nullish(),
				renewalPrice: numeric.nullish(),
				totalPrice: numeric.nullish(),
				localDomain: z.boolean().nullish(),
				age: numeric.nullish(),
				registrationDate: z.string().nullish(),
				endTime: z.string().nullish(),
				nameLength: numeric.nullish(),
				isIdn: z.boolean().nullish(),
				estibotAppraisal: numeric.nullish(),
				monthlyVisitors: numeric.nullish(),
				inboundLinks: numeric.nullish(),
				expiredRevenue: numeric.nullish(),
				otherTldCount: numeric.nullish(),
			})
			.nullish(),
	}),
	'closeout.buy': z.union([
		paymentRequired,
		z.looseObject({
			status: z.literal('SUCCESS'),
			domain: z.string().nullish(),
			orderId: z.union([z.string(), z.number()]).nullish(),
			closeoutId: z.union([z.string(), z.number()]).nullish(),
			closeoutPrice: numeric.nullish(),
			renewalPrice: numeric.nullish(),
			totalPrice: numeric.nullish(),
			message: z.string().nullish(),
		}),
	]),
	'aftermarket.search': z
		.looseObject({
			status: z.literal('SUCCESS'),
			query: z.string().nullish(),
			exactMatch: z
				.looseObject({
					domain: z.string().nullish(),
					tld: z.string().nullish(),
					price: numeric.nullish(),
					priceDisplay: z.string().nullish(),
					priceMeaning: z.string().nullish(),
					saleType: z.string().nullish(),
					source: z.string().nullish(),
					fastTransfer: z.boolean().nullish(),
					buyUrl: z.string().nullish(),
				})
				.nullish(),
			listings: z.array(z.looseObject({})).nullish(),
			count: numeric.nullish(),
			total: numeric.nullish(),
			sourcesUnavailable: z.array(z.string()).nullish(),
			note: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'dns.preflight': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		intent: z.string().nullish(),
		safe: z.boolean().nullish(),
		blockers: z.array(z.string()).nullish(),
		warnings: z.array(z.string()).nullish(),
		checks: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'dns.getHistory': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		restorePoints: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'dns.compareSnapshots': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		snapshot: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				takenAt: z.string().nullish(),
				reason: z.string().nullish(),
			})
			.nullish(),
		missing: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		extra: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		inSync: z.boolean().nullish(),
	}),
	'dns.restore': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		restoredFrom: numeric.nullish(),
		previousStateSavedAs: numeric.nullish(),
		restored: numeric.nullish(),
		removed: numeric.nullish(),
		failed: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'dns.importRecords': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		created: numeric.nullish(),
		skipped: numeric.nullish(),
		failed: numeric.nullish(),
		failures: z.array(z.record(z.string(), z.json())).nullish(),
		warnings: z.array(z.string()).nullish(),
	}),
	'dns.listDnssecRecords': z.looseObject({
		status: z.literal('SUCCESS'),
		records: z.record(z.string(), z.json()).nullish(),
	}),
	'dns.createDnssecRecord': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'dns.deleteDnssecRecord': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'hosting.listPlans': z
		.looseObject({
			status: z.literal('SUCCESS'),
			plans: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'plans'),
			'Expected plans collection',
		),
	'hosting.create': z.union([
		paymentRequired,
		z.looseObject({
			status: z.literal('SUCCESS'),
			orderId: z.union([z.string(), z.number()]).nullish(),
			hosting: z
				.looseObject({
					domain: z.string().nullish(),
					product: z.string().nullish(),
					plan: z.string().nullish(),
					server: z.string().nullish(),
					status: z.string().nullish(),
					trial: z.boolean().nullish(),
					trialEndsAt: z.string().nullish(),
					autoRenew: z.boolean().nullish(),
					sku: z.string().nullish(),
				})
				.nullish(),
			charged: numeric.nullish(),
			cost: z
				.looseObject({
					amount: numeric.nullish(),
					formatted: z.string().nullish(),
					interval: z.string().nullish(),
				})
				.nullish(),
			message: z.string().nullish(),
		}),
	]),
	'hosting.get': z.looseObject({
		status: z.literal('SUCCESS'),
		hosting: z
			.looseObject({
				domain: z.string().nullish(),
				product: z.string().nullish(),
				status: z.string().nullish(),
				plan: z.string().nullish(),
				server: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				autoRenew: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				pendingRetire: z.boolean().nullish(),
				cost: z.record(z.string(), z.json()).nullish(),
				wordpress: z.looseObject({}).nullish(),
			})
			.nullish(),
	}),
	'hosting.deploy': z.looseObject({
		status: z.literal('SUCCESS'),
		deployed: z.array(z.string()).nullish(),
		skipped: z
			.array(z.looseObject({ path: z.string(), reason: z.string() }))
			.nullish(),
	}),
	'hosting.listFiles': z
		.looseObject({
			status: z.literal('SUCCESS'),
			path: z.string().nullish(),
			files: z.array(z.string()).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'files'),
			'Expected files collection',
		),
	'hosting.getFile': z.looseObject({
		status: z.literal('SUCCESS'),
		files: z.array(
			z.union([
				z.object({ path: z.string(), file: FileOutputSchema }),
				z.object({ path: z.string(), error: z.string() }),
			]),
		),
	}),
	'hosting.deleteFile': z.looseObject({
		status: z.literal('SUCCESS'),
		deleted: z.string().nullish(),
	}),
	'hosting.delete': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'email.listForwards': z
		.looseObject({
			status: z.literal('SUCCESS'),
			domain: z.string().nullish(),
			forwards: z
				.array(
					z.looseObject({
						address: z.string().nullish(),
						created: z.string().nullish(),
					}),
				)
				.nullish(),
			limits: z
				.looseObject({ used: numeric.nullish(), max: numeric.nullish() })
				.nullish(),
			dnsConfigured: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'forwards'),
			'Expected forwards collection',
		),
	'email.addForward': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		address: z.string().nullish(),
		forwardTo: z.string().nullish(),
		dnsChanges: z
			.looseObject({
				mxRecordsRemoved: z.array(z.json()).nullish(),
				spf: z.string().nullish(),
				spfBefore: z.string().nullish(),
				spfAfter: z.string().nullish(),
			})
			.nullish(),
		limits: z
			.looseObject({ used: numeric.nullish(), max: numeric.nullish() })
			.nullish(),
	}),
	'email.deleteForward': z.looseObject({
		status: z.literal('SUCCESS'),
		address: z.string().nullish(),
		forwardTo: z.string().nullish(),
		dnsRecordsRemoved: z.boolean().nullish(),
	}),
	'email.listMailboxes': z
		.looseObject({
			status: z.literal('SUCCESS'),
			mailboxes: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						address: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			price: z
				.looseObject({
					amount: numeric.nullish(),
					formatted: z.string().nullish(),
					interval: z.string().nullish(),
				})
				.nullish(),
			clientSettings: z.record(z.string(), z.json()).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'mailboxes'),
			'Expected mailboxes collection',
		),
	'email.setUpMailbox': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		mailbox: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				address: z.string().nullish(),
				status: z.string().nullish(),
				trial: z.boolean().nullish(),
				expires: z.string().nullish(),
				quota: z.string().nullish(),
				autoRenews: z.boolean().nullish(),
				renewalPrice: numeric.nullish(),
			})
			.nullish(),
		dnsChanges: z.record(z.string(), z.json()).nullish(),
		clientSettings: z.record(z.string(), z.json()).nullish(),
		orderId: z.union([z.string(), z.number()]).nullish(),
		charged: numeric.nullish(),
		message: z.string().nullish(),
	}),
	'email.createMailbox': z.union([
		paymentRequired,
		z.looseObject({
			status: z.literal('SUCCESS'),
			domain: z.string().nullish(),
			mailbox: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					address: z.string().nullish(),
					status: z.string().nullish(),
					trial: z.boolean().nullish(),
					expires: z.string().nullish(),
					quota: z.string().nullish(),
					autoRenews: z.boolean().nullish(),
					renewalPrice: numeric.nullish(),
				})
				.nullish(),
			dnsChanges: z.record(z.string(), z.json()).nullish(),
			clientSettings: z.record(z.string(), z.json()).nullish(),
			orderId: z.union([z.string(), z.number()]).nullish(),
			charged: numeric.nullish(),
			message: z.string().nullish(),
		}),
	]),
	'email.renewMailbox': z.union([
		paymentRequired,
		z.looseObject({
			status: z.literal('SUCCESS'),
			mailbox: z.record(z.string(), z.json()).nullish(),
			orderId: z.union([z.string(), z.number()]).nullish(),
			charged: numeric.nullish(),
			message: z.string().nullish(),
		}),
	]),
	'email.setPassword': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'marketplace.list': z
		.looseObject({
			status: z.literal('SUCCESS'),
			count: numeric.nullish(),
			filtered: z.boolean().nullish(),
			domains: z.array(z.looseObject({})).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'domains'),
			'Expected domains collection',
		),
	'account.getAutoTopUp': z.looseObject({
		status: z.literal('SUCCESS'),
		enabled: z.boolean().nullish(),
		threshold: numeric.nullish(),
		amount: numeric.nullish(),
		effectiveAmount: numeric.nullish(),
		defaultAmount: numeric.nullish(),
		paymentMethodOnFile: z.boolean().nullish(),
		cards: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		balance: numeric.nullish(),
		chargesToday: numeric.nullish(),
		chargesThisMonth: numeric.nullish(),
		maxChargesPerDay: numeric.nullish(),
		maxChargesPerMonth: numeric.nullish(),
		warnings: z.array(z.string()).nullish(),
	}),
	'account.setAutoTopUp': z.looseObject({
		status: z.literal('SUCCESS'),
		enabled: z.boolean().nullish(),
		threshold: numeric.nullish(),
		amount: numeric.nullish(),
		effectiveAmount: numeric.nullish(),
		defaultAmount: numeric.nullish(),
		paymentMethodOnFile: z.boolean().nullish(),
		cards: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		balance: numeric.nullish(),
		chargesToday: numeric.nullish(),
		chargesThisMonth: numeric.nullish(),
		maxChargesPerDay: numeric.nullish(),
		maxChargesPerMonth: numeric.nullish(),
		warnings: z.array(z.string()).nullish(),
	}),
	'account.topUp': z.looseObject({
		status: z.literal('SUCCESS'),
		charged: numeric.nullish(),
		chargedDisplay: z.string().nullish(),
		balance: numeric.nullish(),
		balanceDisplay: z.string().nullish(),
		orderId: z.union([z.string(), z.number()]).nullish(),
		usedDefaultAmount: z.boolean().nullish(),
		chargesToday: numeric.nullish(),
		chargesThisMonth: numeric.nullish(),
		simulated: z.boolean().nullish(),
		message: z.string().nullish(),
		card: z
			.looseObject({
				type: z.string().nullish(),
				brand: z.string().nullish(),
				last4: z.string().nullish(),
				expMonth: numeric.nullish(),
				expYear: numeric.nullish(),
				nickname: z.string().nullish(),
				usedBackup: z.boolean().nullish(),
			})
			.nullish(),
		usedBackup: z.boolean().nullish(),
		declinedFirst: z
			.array(z.looseObject({ type: z.string().nullish() }))
			.nullish(),
	}),
	'account.sendEmailVerification': z.looseObject({
		status: z.string(),
		sent: z.boolean().nullish(),
		codeAlreadySent: z.boolean().nullish(),
		alreadyVerified: z.boolean().nullish(),
		sentTo: z.string().nullish(),
		expiresInMinutes: numeric.nullish(),
		retryAfterSeconds: numeric.nullish(),
		message: z.string().nullish(),
		phoneVerified: z.boolean().nullish(),
	}),
	'account.confirmEmailVerification': z.looseObject({
		status: z.string(),
		verified: z.boolean().nullish(),
		alreadyVerified: z.boolean().nullish(),
		message: z.string().nullish(),
		phoneVerified: z.boolean().nullish(),
	}),
	'account.sendPhoneVerification': z.looseObject({
		status: z.string(),
		sent: z.boolean().nullish(),
		codeAlreadySent: z.boolean().nullish(),
		alreadyVerified: z.boolean().nullish(),
		channel: z.string().nullish(),
		sentTo: z.string().nullish(),
		expiresInMinutes: numeric.nullish(),
		retryAfterSeconds: numeric.nullish(),
		message: z.string().nullish(),
	}),
	'account.confirmPhoneVerification': z.looseObject({
		status: z.string(),
		verified: z.boolean().nullish(),
		alreadyVerified: z.boolean().nullish(),
		emailVerified: z.boolean().nullish(),
		message: z.string().nullish(),
	}),
	'account.getInviteStatus': z.looseObject({
		status: z.literal('SUCCESS'),
		inviteStatus: z.string().nullish(),
		newAccountId: z.union([z.string(), z.number()]).nullish(),
	}),
	'account.getBalance': z.looseObject({
		status: z.literal('SUCCESS'),
		balance: numeric.nullish(),
		display: z.string().nullish(),
	}),
	'account.listInvoices': z
		.looseObject({
			status: z.literal('SUCCESS'),
			invoices: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
			total: numeric.nullish(),
			start: numeric.nullish(),
			limit: numeric.nullish(),
			years: z.array(numeric).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'invoices'),
			'Expected invoices collection',
		),
	'account.getInvoice': z.looseObject({
		status: z.literal('SUCCESS'),
		invoice: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				date: z.string().nullish(),
				state: z.string().nullish(),
				billTo: z
					.looseObject({
						name: z.string().nullish(),
						address: z.string().nullish(),
					})
					.nullish(),
				paymentMethods: z.array(z.string()).nullish(),
				items: z.array(z.json()).nullish(),
				gross_cents: numeric.nullish(),
				refunded_cents: numeric.nullish(),
				total_cents: numeric.nullish(),
				total: z.string().nullish(),
				currency: z.string().nullish(),
				pdfUrl: z.string().nullish(),
				downloadUrl: z.string().nullish(),
				downloadExpires: z.string().nullish(),
			})
			.nullish(),
	}),
	'account.getInvoicePdf': FileOutputSchema,
	'account.fundWithCrypto': z.looseObject({
		status: z.literal('SUCCESS'),
		checkoutId: z.union([z.string(), z.number()]).nullish(),
		amount_cents: numeric.nullish(),
		estimatedFee_cents: numeric.nullish(),
		estimatedCredit_cents: numeric.nullish(),
		currency: z.string().nullish(),
		network: z.string().nullish(),
		payUrl: z.string().nullish(),
		x402Url: z.string().nullish(),
		expiresAt: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'account.getCryptoPaymentStatus': z.looseObject({
		status: z.literal('SUCCESS'),
		checkoutId: z.union([z.string(), z.number()]).nullish(),
		state: z.string().nullish(),
		credited: z.boolean().nullish(),
		balance_cents: numeric.nullish(),
		balance: z.string().nullish(),
	}),
	'webhook.listEventTypes': z
		.looseObject({
			status: z.literal('SUCCESS'),
			eventTypes: z.array(z.string()).nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'eventTypes'),
			'Expected eventTypes collection',
		),
	'webhook.list': z
		.looseObject({
			status: z.literal('SUCCESS'),
			endpoints: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'endpoints'),
			'Expected endpoints collection',
		),
	'webhook.get': z.looseObject({
		status: z.literal('SUCCESS'),
		endpoint: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				events: z.array(z.string()).nullish(),
				status: z.string().nullish(),
				consecutiveFailures: numeric.nullish(),
				lastSuccessDate: z.string().nullish(),
				lastFailureDate: z.string().nullish(),
				lastError: z.string().nullish(),
				createDate: z.string().nullish(),
			})
			.nullish(),
	}),
	'webhook.create': z.looseObject({
		status: z.literal('SUCCESS'),
		endpoint: z
			.looseObject({
				secret: z.string().optional(),
				id: z.union([z.string(), z.number()]).nullish(),
				events: z.array(z.string()).nullish(),
				status: z.string().nullish(),
				consecutiveFailures: numeric.nullish(),
				lastSuccessDate: z.string().nullish(),
				lastFailureDate: z.string().nullish(),
				lastError: z.string().nullish(),
				createDate: z.string().nullish(),
			})
			.nullish(),
	}),
	'webhook.update': z.looseObject({
		status: z.literal('SUCCESS'),
		endpoint: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				events: z.array(z.string()).nullish(),
				status: z.string().nullish(),
				consecutiveFailures: numeric.nullish(),
				lastSuccessDate: z.string().nullish(),
				lastFailureDate: z.string().nullish(),
				lastError: z.string().nullish(),
				createDate: z.string().nullish(),
			})
			.nullish(),
	}),
	'webhook.sendTest': z.looseObject({
		status: z.literal('SUCCESS'),
		eventId: z.union([z.string(), z.number()]).nullish(),
		message: z.string().nullish(),
	}),
	'webhook.delete': z.looseObject({
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
	}),
	'webhook.listDeliveries': z
		.looseObject({
			status: z.literal('SUCCESS'),
			deliveries: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			total: numeric.nullish(),
			start: numeric.nullish(),
			limit: numeric.nullish(),
			message: z.string().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'deliveries'),
			'Expected deliveries collection',
		),
	'webhook.getDelivery': z.looseObject({
		status: z.literal('SUCCESS'),
		delivery: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				endpointId: z.union([z.string(), z.number()]).nullish(),
				eventType: z.string().nullish(),
				eventId: z.union([z.string(), z.number()]).nullish(),
				status: z.string().nullish(),
				attempts: numeric.nullish(),
				maxAttempts: numeric.nullish(),
				httpStatus: numeric.nullish(),
				lastError: z.string().nullish(),
				nextAttemptAt: z.string().nullish(),
				createDate: z.string().nullish(),
				deliveredDate: z.string().nullish(),
				payload: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	'webhook.resend': z.looseObject({
		status: z.literal('SUCCESS'),
		delivery: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				endpointId: z.union([z.string(), z.number()]).nullish(),
				eventType: z.string().nullish(),
				eventId: z.union([z.string(), z.number()]).nullish(),
				status: z.string().nullish(),
				attempts: numeric.nullish(),
				maxAttempts: numeric.nullish(),
				httpStatus: numeric.nullish(),
				lastError: z.string().nullish(),
				nextAttemptAt: z.string().nullish(),
				createDate: z.string().nullish(),
				deliveredDate: z.string().nullish(),
				payload: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
	}),
	'domain.getRegistrationRequirements': z.looseObject({
		status: z.literal('SUCCESS'),
		tld: z.string().nullish(),
		apiRegisterable: z.boolean().nullish(),
		registrationDurationYears: numeric.nullish(),
		maxRegistrationYears: numeric.nullish(),
		whoisPrivacySupported: z.boolean().nullish(),
		requiresValidatedAddress: z.boolean().nullish(),
		registrantOnly: z.boolean().nullish(),
		requestSchema: z.record(z.string(), z.json()).nullish(),
		registryRequirements: z.record(z.string(), z.json()).nullish(),
		notApiRegisterableReason: z.string().nullish(),
	}),
	'hosting.createDirectory': z.looseObject({
		status: z.literal('SUCCESS'),
		created: z.string().nullish(),
	}),
	'hosting.uploadWordPressMedia': z.looseObject({
		status: z.literal('SUCCESS'),
		media: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				mimeType: z.string().nullish(),
				title: z.string().nullish(),
				altText: z.string().nullish(),
			})
			.nullish(),
		actsAs: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.deleteWordPressCredentials': z.looseObject({
		status: z.literal('SUCCESS'),
		revoked: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'cloudflare.getConnection': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.getInventory': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.connect': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.getQueue': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.getStatus': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.retry': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.rollBack': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.disconnect': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.setProxy': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.listRecords': z
		.record(z.string(), z.json())
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'records'),
			'Expected records collection',
		),
	'cloudflare.preview': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.getZone': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.getZoneSettings': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.updateZoneSettings': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.createRecord': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.updateRecord': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'cloudflare.deleteRecord': z
		.record(z.string(), z.json())
		.refine(hasResult, 'Missing response fields'),
	'linkinbio.get': z.looseObject({
		status: z.literal('SUCCESS'),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.create': z.looseObject({
		status: z.literal('SUCCESS'),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.updateProfile': z.looseObject({
		status: z.literal('SUCCESS'),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.addLink': z.looseObject({
		status: z.literal('SUCCESS'),
		link: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				type: z.string().nullish(),
				title: z.string().nullish(),
				enabled: z.boolean().nullish(),
				position: numeric.nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				animation: z.string().nullish(),
				protection: z
					.looseObject({
						type: z.string().nullish(),
						value: z.string().nullish(),
					})
					.nullish(),
				imageUrl: z.string().nullish(),
			})
			.nullish(),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.updateLink': z.looseObject({
		status: z.literal('SUCCESS'),
		link: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				type: z.string().nullish(),
				title: z.string().nullish(),
				enabled: z.boolean().nullish(),
				position: numeric.nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				animation: z.string().nullish(),
				protection: z
					.looseObject({
						type: z.string().nullish(),
						value: z.string().nullish(),
					})
					.nullish(),
				imageUrl: z.string().nullish(),
			})
			.nullish(),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.deleteLink': z.looseObject({
		status: z.literal('SUCCESS'),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.reorderLinks': z.looseObject({
		status: z.literal('SUCCESS'),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.updateSocials': z.looseObject({
		status: z.literal('SUCCESS'),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.updateAppearance': z.looseObject({
		status: z.literal('SUCCESS'),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.updateSettings': z.looseObject({
		status: z.literal('SUCCESS'),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'hosting.updateAutoRenew': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		product: z.string().nullish(),
		autoRenew: z.boolean().nullish(),
		isTrial: z.boolean().nullish(),
		expireDate: z.string().nullish(),
		cost: z
			.looseObject({
				amount: numeric.nullish(),
				formatted: z.string().nullish(),
				interval: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.setPhpVersion': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.setWordPressVersion': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.reissueSsl': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.setSearchVisibility': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.listBackups': z
		.looseObject({
			status: z.literal('SUCCESS'),
			domain: z.string().nullish(),
			target: z.string().nullish(),
			backups: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			count: numeric.nullish(),
			total: numeric.nullish(),
			retention: z.string().nullish(),
			message: z.string().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'backups'),
			'Expected backups collection',
		),
	'hosting.createBackup': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.deleteBackup': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.restoreBackup': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		target: z.string().nullish(),
		operation: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				type: z.string().nullish(),
				state: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.getStaging': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		staging: z
			.looseObject({
				status: z.string().nullish(),
				operation: z.string().nullish(),
				operationState: z.string().nullish(),
				builtFromBackup: z.looseObject({}).nullish(),
				passwordProtection: z.looseObject({}).nullish(),
				outbound: z.looseObject({}).nullish(),
				environment: z.string().nullish(),
				ssl: z.looseObject({}).nullish(),
				createdAt: z.string().nullish(),
			})
			.nullish(),
	}),
	'hosting.createStaging': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		staging: z
			.looseObject({
				status: z.string().nullish(),
				operation: z.string().nullish(),
				operationState: z.string().nullish(),
				builtFromBackup: z.looseObject({}).nullish(),
				passwordProtection: z.looseObject({}).nullish(),
				outbound: z.looseObject({}).nullish(),
				environment: z.string().nullish(),
				ssl: z.looseObject({}).nullish(),
				createdAt: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.resetStaging': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.publishStaging': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.deleteStaging': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.setStagingGate': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		passwordProtection: z
			.looseObject({ enabled: z.boolean().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.setStagingGuard': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.setStagingEnvironment': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'ans.register': z.looseObject({
		status: z.literal('SUCCESS'),
		agentStatus: z.string().nullish(),
		agentId: z.union([z.string(), z.number()]).nullish(),
		ansName: z.string().nullish(),
		dnsResults: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'ans.advance': z.looseObject({
		status: z.literal('SUCCESS'),
		agentStatus: z.string().nullish(),
		dnsResults: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'ans.list': z
		.looseObject({
			status: z.literal('SUCCESS'),
			agents: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'agents'),
			'Expected agents collection',
		),
	'ans.get': z.looseObject({
		status: z.literal('SUCCESS'),
		agent: z
			.looseObject({
				agentId: z.union([z.string(), z.number()]).nullish(),
				ansName: z.string().nullish(),
				host: z.string().nullish(),
				version: z.string().nullish(),
				status: z.string().nullish(),
				certExpires: z.string().nullish(),
				createdAt: z.string().nullish(),
			})
			.nullish(),
	}),
	'ans.check': z.looseObject({
		status: z.literal('SUCCESS'),
		verdict: z.string().nullish(),
		proofs: z
			.looseObject({
				identity: z.string().nullish(),
				liveness: z.string().nullish(),
				possession: z.string().nullish(),
			})
			.nullish(),
		log: z
			.looseObject({
				host: z.string().nullish(),
				registry: z.string().nullish(),
			})
			.nullish(),
		checks: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
		warnings: z.array(z.string()).nullish(),
		dnssecOffer: z.string().nullish(),
	}),
	'ans.revoke': z.looseObject({
		status: z.literal('SUCCESS'),
		agentStatus: z.string().nullish(),
		manualDnsCleanup: z.array(z.string()).nullish(),
		alreadyRevoked: z.boolean().nullish(),
	}),
	'ans.enableDnssec': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'ans.search': z
		.looseObject({
			status: z.literal('SUCCESS'),
			results: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			pageToken: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'ans.rotateIdentity': z.looseObject({
		status: z.literal('SUCCESS'),
		agentId: z.union([z.string(), z.number()]).nullish(),
		ansName: z.string().nullish(),
		csrStatus: z.string().nullish(),
		identityCertificates: z.array(z.looseObject({})).nullish(),
		note: z.string().nullish(),
	}),
	'ans.listCertificates': z
		.looseObject({
			status: z.literal('SUCCESS'),
			agentId: z.union([z.string(), z.number()]).nullish(),
			ansName: z.string().nullish(),
			identityRootUrl: z.string().nullish(),
			identityCertificates: z.array(z.looseObject({})).nullish(),
			note: z.string().nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'identityCertificates'),
			'Expected identityCertificates collection',
		),
	'hosting.buildManifest': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		ansName: z.string().nullish(),
		manifestId: z.union([z.string(), z.number()]).nullish(),
		manifest: z.record(z.string(), z.json()).nullish(),
		manifestPath: z.string().nullish(),
		signingInput: z.string().nullish(),
		signWith: z
			.looseObject({
				alg: z.string().nullish(),
				keyType: z.string().nullish(),
				fingerprint: z.string().nullish(),
				validTo: z.string().nullish(),
			})
			.nullish(),
		howToSign: z.string().nullish(),
		note: z.string().nullish(),
		markedArtifacts: z.array(z.string()).nullish(),
		unmarkedArtifacts: z.array(z.looseObject({})).nullish(),
	}),
	'hosting.publishManifest': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		ansName: z.string().nullish(),
		manifestUrl: z.string().nullish(),
		verifyUrl: z.string().nullish(),
		collections: z.array(z.record(z.string(), z.json())).nullish(),
		note: z.string().nullish(),
		manifestSha256: z.string().nullish(),
	}),
	'linkinbio.addScheduledLink': z.looseObject({
		status: z.literal('SUCCESS'),
		link: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				type: z.string().nullish(),
				title: z.string().nullish(),
				enabled: z.boolean().nullish(),
				position: numeric.nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				animation: z.string().nullish(),
				protection: z
					.looseObject({
						type: z.string().nullish(),
						value: z.string().nullish(),
					})
					.nullish(),
				imageUrl: z.string().nullish(),
			})
			.nullish(),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
	'linkinbio.setLinkVisibility': z.looseObject({
		status: z.literal('SUCCESS'),
		link: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				type: z.string().nullish(),
				title: z.string().nullish(),
				enabled: z.boolean().nullish(),
				position: numeric.nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				animation: z.string().nullish(),
				protection: z
					.looseObject({
						type: z.string().nullish(),
						value: z.string().nullish(),
					})
					.nullish(),
				imageUrl: z.string().nullish(),
			})
			.nullish(),
		linkInBio: z
			.looseObject({
				domain: z.string().nullish(),
				delivery: z.string().nullish(),
				plan: z.looseObject({ name: z.string().nullish() }).nullish(),
				status: z.string().nullish(),
				isTrial: z.boolean().nullish(),
				expireDate: z.string().nullish(),
				features: z.looseObject({}).nullish(),
				linkCount: numeric.nullish(),
				profile: z.looseObject({}).nullish(),
				links: z.array(z.json()).nullish(),
				socials: z.looseObject({}).nullish(),
				appearance: z.looseObject({}).nullish(),
				settings: z.looseObject({}).nullish(),
				editorUrl: z.string().nullish(),
			})
			.nullish(),
	}),
};
