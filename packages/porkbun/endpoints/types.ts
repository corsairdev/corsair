// https://porkbun.com/api/json/v3/spec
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

export const porkbunEndpointInputSchemas = {
	'ping.ping': z.strictObject({}),
	'ping.pingGet': z.strictObject({}),
	'ip.ipPost': z.strictObject({}),
	'ip.getIp': z.strictObject({}),
	'pricing.getPricing': z.strictObject({
		body: z
			.strictObject({
				tld: z.string().optional(),
				tlds: z.union([z.array(z.string()), z.string()]).optional(),
			})
			.optional(),
	}),
	'pricing.getPricingGet': z.strictObject({
		tld: z.string().optional(),
		tlds: z.string().optional(),
	}),
	'domain.domainCheckDomainBulk': z.strictObject({
		body: z.strictObject({ domains: z.array(z.string()) }),
	}),
	'domain.domainCheckDomain': z.strictObject({ domain: pathId }),
	'domain.domainCreate': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			cost: z.number().int(),
			agreeToTerms: z.enum(['yes', '1']),
			idnLanguage: z.string().optional(),
			whoisPrivacy: z.boolean().optional(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.string().optional(),
			cardPaymentId: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'domain.domainRenew': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			cost: z.number().int(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.string().optional(),
			cardPaymentId: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'domain.transferDomain': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			authCode: z.string(),
			cost: z.number().int(),
			holdForDnsSetup: z.boolean().optional(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.string().optional(),
			cardPaymentId: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'domain.domainGetTransferSetup': z.strictObject({ domain: pathId }),
	'domain.domainPrepareTransfer': z.strictObject({ domain: pathId }),
	'domain.domainStartTransfer': z.strictObject({
		domain: pathId,
		body: z.strictObject({ force: z.boolean().optional() }).optional(),
	}),
	'domain.domainCancelTransfer': z.strictObject({ domain: pathId }),
	'domain.domainUpdateTransferAuthCode': z.strictObject({
		domain: pathId,
		body: z.strictObject({ authCode: z.string() }),
	}),
	'domain.getTransferGet': z.strictObject({ domain: pathId }),
	'domain.listTransfersGet': z.strictObject({}),
	'domain.listDomains': z.strictObject({
		body: z.strictObject({
			start: z.number().int().optional(),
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
	}),
	'domain.list': z.strictObject({
		start: z.number().int().optional(),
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
	'domain.getDomain': z.strictObject({
		domain: pathId,
		includeLabels: z.enum(['yes', 'no']).optional(),
	}),
	'domain.domainUpdateAutoRenew': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			status: z.enum(['on', 'off']),
			domains: z.array(z.string()).optional(),
		}),
	}),
	'domain.domainGetNs': z.strictObject({ domain: pathId }),
	'domain.getDomainNs': z.strictObject({ domain: pathId }),
	'domain.domainUpdateNs': z.strictObject({
		domain: pathId,
		body: z.strictObject({ ns: z.array(z.string()) }),
	}),
	'domain.domainGetGlue': z.strictObject({ domain: pathId }),
	'domain.getDomainGlue': z.strictObject({ domain: pathId }),
	'domain.domainCreateGlue': z.strictObject({
		domain: pathId,
		subdomain: pathId,
		body: z.strictObject({ ips: z.array(z.string()) }),
	}),
	'domain.domainUpdateGlue': z.strictObject({
		domain: pathId,
		subdomain: pathId,
		body: z.strictObject({ ips: z.array(z.string()) }),
	}),
	'domain.domainDeleteGlue': z.strictObject({
		domain: pathId,
		subdomain: pathId,
	}),
	'domain.domainGetUrlForwarding': z.strictObject({ domain: pathId }),
	'domain.getDomainUrlForwarding': z.strictObject({ domain: pathId }),
	'domain.domainAddUrlForward': z.strictObject({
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
	'domain.domainDeleteUrlForward': z.strictObject({
		domain: pathId,
		id: pathId,
	}),
	'domain.domainGetContacts': z.strictObject({ domain: pathId }),
	'domain.domainUpdateContacts': z.strictObject({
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
	'dns.dnsRetrieve': z.strictObject({ domain: pathId }),
	'dns.getDnsRecords': z.strictObject({ domain: pathId }),
	'dns.dnsRetrieveById': z.strictObject({ domain: pathId, id: pathId }),
	'dns.getDnsRecordById': z.strictObject({ domain: pathId, id: pathId }),
	'dns.dnsRetrieveByNameType': z.strictObject({
		domain: pathId,
		type: pathId,
		subdomain: pathId.optional(),
	}),
	'dns.getDnsRecordsByNameType': z.strictObject({
		domain: pathId,
		type: pathId,
		subdomain: pathId.optional(),
	}),
	'dns.dnsCreate': z.strictObject({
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
			ttl: z.number().int().optional(),
			prio: z.number().int().optional(),
			notes: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'dns.dnsEdit': z.strictObject({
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
			ttl: z.number().int().optional(),
			prio: z.number().int().optional(),
			notes: z.string().optional(),
		}),
	}),
	'dns.dnsEditByNameType': z.strictObject({
		domain: pathId,
		type: pathId,
		subdomain: pathId.optional(),
		body: z.strictObject({
			content: z.string(),
			ttl: z.number().int().optional(),
			prio: z.number().int().optional(),
			notes: z.string().optional(),
		}),
	}),
	'dns.dnsDelete': z.strictObject({ domain: pathId, id: pathId }),
	'dns.dnsDeleteByNameType': z.strictObject({
		domain: pathId,
		type: pathId,
		subdomain: pathId.optional(),
	}),
	'closeout.closeoutSearch': z.strictObject({
		query: z.string().optional(),
		tld: z.string().optional(),
		nameLength: z.number().int().optional(),
		ageMin: z.number().int().optional(),
		ageMax: z.number().int().optional(),
		priceMin: z.number().int().optional(),
		priceMax: z.number().int().optional(),
		sortName: z.string().optional(),
		sortDirection: z.string().optional(),
		start: z.number().int().optional(),
		limit: z.number().int().optional(),
	}),
	'closeout.closeoutGet': z.strictObject({ domain: pathId }),
	'closeout.closeoutBuy': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			cost: z.number().int(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.string().optional(),
			cardPaymentId: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'aftermarket.aftermarketSearch': z.strictObject({
		query: z.string(),
		tld: z.string().optional(),
		saleType: z.enum(['buy_now', 'make_offer', 'auction']).optional(),
		priceMin: z.number().int().optional(),
		priceMax: z.number().int().optional(),
		limit: z.number().int().optional(),
	}),
	'dns.dnsPreflight': z.strictObject({
		domain: pathId,
		intent: z
			.enum(['general', 'move-nameservers', 'transfer-out', 'enable-dnssec'])
			.optional(),
	}),
	'dns.dnsHistory': z.strictObject({ domain: pathId }),
	'dns.dnsDiff': z.strictObject({
		domain: pathId,
		snapshotId: z.number().int().positive(),
	}),
	'dns.dnsRestore': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			snapshotId: z.number().int(),
			prune: z.boolean().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'dns.dnsImport': z.strictObject({
		domain: pathId,
		body: z
			.strictObject({
				records: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							type: z.string().optional(),
							content: z.string().optional(),
							ttl: z.number().int().optional(),
							prio: z.number().int().optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'dns.dnsGetDnssecRecords': z.strictObject({ domain: pathId }),
	'dns.getDnssecRecords': z.strictObject({ domain: pathId }),
	'dns.dnsCreateDnssecRecord': z.strictObject({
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
	'dns.dnsDeleteDnssecRecord': z.strictObject({
		domain: pathId,
		keytag: pathId,
	}),
	'hosting.hostingPlans': z.strictObject({}),
	'hosting.hostingCreate': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			sku: z.string().min(1).describe('Current SKU from hosting.hostingPlans'),
			acknowledgedCost: z.number().int(),
			agreeToTerms: z.enum(['yes']),
			agreeToNameserverChange: z.boolean().optional(),
			confirmDnsChanges: z.boolean().optional(),
			payWith: z.enum(['usdc', 'card']).optional(),
			usdcCheckoutId: z.string().optional(),
			cardPaymentId: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'hosting.hostingGet': z.strictObject({ domain: pathId }),
	'hosting.hostingDeploy': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			files: z.array(
				z.strictObject({
					path: z.string().optional(),
					content: z.string().optional(),
					text: z.string().optional(),
				}),
			),
		}),
	}),
	'hosting.hostingFiles': z.strictObject({ domain: pathId }),
	'hosting.hostingGetFile': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			path: z.string().optional(),
			paths: z.array(z.string()).optional(),
		}),
	}),
	'hosting.hostingDeleteFile': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			path: z.string(),
			recursive: z.boolean().optional(),
		}),
	}),
	'hosting.hostingDelete': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			confirm: z.string(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'email.emailGetForwards': z.strictObject({ domain: pathId }),
	'email.getEmailForwards': z.strictObject({ domain: pathId }),
	'email.emailAddForward': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			address: z.string(),
			forwardTo: z.string(),
			confirmDnsChanges: z.boolean().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'email.emailDeleteForward': z.strictObject({
		domain: pathId,
		body: z.strictObject({ address: z.string(), forwardTo: z.string() }),
	}),
	'email.emailGetMailboxes': z.strictObject({ domain: pathId }),
	'email.getEmailMailboxes': z.strictObject({ domain: pathId }),
	'email.emailSetupMailbox': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			address: z.string(),
			password: z.string().optional(),
			confirmDnsChanges: z.boolean().optional(),
			dryRun: z.boolean().optional(),
			mailboxId: z.number().int().optional(),
		}),
	}),
	'email.emailCreateMailbox': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			address: z.string(),
			password: z.string().optional(),
			confirmDnsChanges: z.boolean().optional(),
			dryRun: z.boolean().optional(),
			cost: z.number().int(),
			agreeToTerms: z.enum(['yes']),
			payWith: z.enum(['card', 'usdc']).optional(),
			cardPaymentId: z.string().optional(),
			usdcCheckoutId: z.string().optional(),
		}),
	}),
	'email.emailRenewMailbox': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			mailboxId: z.number().int().optional(),
			address: z.string().optional(),
			cost: z.number().int(),
			agreeToTerms: z.enum(['yes']),
			payWith: z.enum(['card', 'usdc']).optional(),
			cardPaymentId: z.string().optional(),
			usdcCheckoutId: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'email.emailSetPassword': z.strictObject({
		body: z.strictObject({ emailAddress: z.string(), password: z.string() }),
	}),
	'marketplace.listMarketplaceListingsGet': z.strictObject({
		query: z.string().optional(),
		tlds: z.array(z.string()).optional(),
		sldLengthMin: z.number().int().optional(),
		sldLengthMax: z.number().int().optional(),
		sortName: z.enum(['domain', 'tld', 'price', 'sld_length']).optional(),
		sortDirection: z.enum(['asc', 'desc']).optional(),
		start: z.number().int().optional(),
		limit: z.number().int().optional(),
	}),
	'marketplace.listMarketplaceListings': z.strictObject({
		body: z.strictObject({
			start: z.number().int().optional(),
			limit: z.number().int().optional(),
			query: z.string().optional(),
			tlds: z.array(z.string()).optional(),
			sldLengthMin: z.number().int().optional(),
			sldLengthMax: z.number().int().optional(),
			sortName: z.enum(['domain', 'tld', 'price', 'sld_length']).optional(),
			sortDirection: z.enum(['asc', 'desc']).optional(),
		}),
	}),
	'account.getAutoTopup': z.strictObject({}),
	'account.setAutoTopup': z.strictObject({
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
	'account.topupAccountCredit': z.strictObject({
		body: z.strictObject({
			amount: z.number().int().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'account.createAccountInvite': z.strictObject({
		body: z.strictObject({
			email: z.string().optional(),
			returnUrl: z.string().optional(),
		}),
	}),
	'account.getAccountInviteStatus': z.strictObject({ token: z.string() }),
	'account.getBalance': z.strictObject({}),
	'account.listInvoices': z.strictObject({
		year: z.number().int().optional(),
		start: z.number().int().optional(),
		limit: z.number().int().optional(),
	}),
	'account.getInvoice': z.strictObject({
		orderId: z.number().int().positive(),
	}),
	'account.getInvoicePdf': z.strictObject({
		orderId: z.number().int().positive(),
	}),
	'account.topupCrypto': z.strictObject({
		body: z.strictObject({
			amount: z.number().int(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'account.topupCryptoStatus': z.strictObject({ checkoutId: pathId }),
	'webhook.webhookEventTypes': z.strictObject({}),
	'webhook.webhookList': z.strictObject({}),
	'webhook.webhookGet': z.strictObject({ id: z.number().int().positive() }),
	'webhook.webhookCreate': z.strictObject({
		body: z.strictObject({
			url: z.string(),
			events: z.array(z.string()).optional(),
		}),
	}),
	'webhook.webhookUpdate': z.strictObject({
		body: z.strictObject({
			id: z.number().int(),
			url: z.string().optional(),
			events: z.array(z.string()).optional(),
			status: z.enum(['ACTIVE', 'DISABLED']).optional(),
		}),
	}),
	'webhook.webhookTest': z.strictObject({
		body: z.strictObject({ id: z.number().int() }),
	}),
	'webhook.webhookDelete': z.strictObject({
		body: z.strictObject({ id: z.number().int() }),
	}),
	'webhook.webhookDeliveries': z.strictObject({
		endpointId: z.number().int().optional(),
		status: z.enum(['PENDING', 'PROCESSING', 'DELIVERED', 'FAILED']).optional(),
		start: z.number().int().optional(),
		limit: z.number().int().optional(),
	}),
	'webhook.webhookDelivery': z.strictObject({
		id: z.number().int().positive(),
	}),
	'webhook.webhookResend': z.strictObject({
		body: z.strictObject({ id: z.number().int() }),
	}),
	'domain.domainGetRegistrationRequirements': z.strictObject({ tld: pathId }),
	'hosting.hostingMakeDir': z.strictObject({
		domain: pathId,
		body: z.strictObject({ path: z.string() }),
	}),
	'hosting.hostingWpUploadMedia': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			url: z.string().optional(),
			data: z.string().optional(),
			filename: z.string().optional(),
			title: z.string().optional(),
			altText: z.string().optional(),
			caption: z.string().optional(),
			postId: z.number().int().optional(),
			asAdministrator: z.boolean().optional(),
			acknowledgeFullAccess: z.boolean().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'hosting.hostingDeleteWpCredentials': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			uuid: z.string().optional(),
			all: z.boolean().optional(),
			wpUser: z.string().optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.cloudflareGetConnection': z.strictObject({}),
	'cloudflare.cloudflareInventory': z.strictObject({}),
	'cloudflare.cloudflareConnect': z.strictObject({
		body: z.strictObject({
			domains: z.array(z.string()),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.cloudflareGetQueue': z.strictObject({}),
	'cloudflare.cloudflareGet': z.strictObject({ domain: pathId }),
	'cloudflare.cloudflareRetry': z.strictObject({ domain: pathId }),
	'cloudflare.cloudflareRollback': z.strictObject({ domain: pathId }),
	'cloudflare.cloudflareDisconnect': z.strictObject({}),
	'cloudflare.cloudflareSetProxy': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			enabled: z.boolean(),
			records: z.array(z.string()).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.cloudflareGetRecords': z.strictObject({ domain: pathId }),
	'cloudflare.cloudflarePreview': z.strictObject({ domain: pathId }),
	'cloudflare.cloudflareGetZone': z.strictObject({ domain: pathId }),
	'cloudflare.cloudflareGetZoneSettings': z.strictObject({ domain: pathId }),
	'cloudflare.cloudflareSetZoneSettings': z.strictObject({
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
	'cloudflare.cloudflareCreateRecord': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			type: z.string(),
			name: z.string().optional(),
			content: z.string().optional(),
			ttl: z.number().int().optional(),
			priority: z.number().int().optional(),
			proxied: z.boolean().optional(),
			comment: z.string().optional(),
			data: z.record(z.string(), z.json()).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.cloudflareEditRecord': z.strictObject({
		domain: pathId,
		recordId: pathId,
		body: z.strictObject({
			type: z.string().optional(),
			name: z.string().optional(),
			content: z.string().optional(),
			ttl: z.number().int().optional(),
			priority: z.number().int().optional(),
			proxied: z.boolean().optional(),
			comment: z.string().optional(),
			data: z.record(z.string(), z.json()).optional(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'cloudflare.cloudflareDeleteRecord': z.strictObject({
		domain: pathId,
		recordId: pathId,
		body: z.strictObject({ dryRun: z.boolean().optional() }).optional(),
	}),
	'linkinbio.linkInBioGet': z.strictObject({ domain: pathId }),
	'linkinbio.linkInBioGetPost': z.strictObject({ domain: pathId }),
	'linkinbio.linkInBioCreate': z.strictObject({
		domain: pathId,
		body: z.strictObject({ agreeToNameserverChange: z.boolean().optional() }),
	}),
	'linkinbio.linkInBioUpdateProfile': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			title: z.string().optional(),
			bio: z.string().optional(),
			avatar: z.string().optional(),
		}),
	}),
	'linkinbio.linkInBioAddLink': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			type: z.enum(['link', 'featured', 'category']).optional(),
			title: z.string(),
			url: z.string().optional(),
			enabled: z.boolean().optional(),
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			animation: z.enum(['pulse', 'bounce', 'shake']).optional(),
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
	'linkinbio.linkInBioEditLink': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			type: z.enum(['link', 'featured', 'category']).optional(),
			title: z.string().optional(),
			url: z.string().optional(),
			enabled: z.boolean().optional(),
			startDate: z.string().optional(),
			endDate: z.string().optional(),
			animation: z.enum(['pulse', 'bounce', 'shake']).optional(),
			protection: z
				.strictObject({
					type: z.enum(['code', 'birthday', 'sensitive']).optional(),
					value: z.string().optional(),
					explanation: z.string().optional(),
				})
				.optional(),
			id: z.number().int(),
		}),
	}),
	'linkinbio.linkInBioDeleteLink': z.strictObject({
		domain: pathId,
		body: z.strictObject({ id: z.number().int() }),
	}),
	'linkinbio.linkInBioReorderLinks': z.strictObject({
		domain: pathId,
		body: z.strictObject({ ids: z.array(z.number().int()) }),
	}),
	'linkinbio.linkInBioUpdateSocials': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			location: z.enum(['top', 'bottom']).optional(),
			socials: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'linkinbio.linkInBioUpdateAppearance': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			preset: z
				.enum(['classic', 'ocean', 'midnight', 'paper', 'forest', 'sunset'])
				.optional(),
			fontFamily: z
				.enum(['inter', 'poppins', 'lora', 'mono', 'serif'])
				.optional(),
			buttonStyle: z
				.enum(['classic', 'pill', 'floating', 'hardShadow'])
				.optional(),
			radius: z.number().int().optional(),
			pageBackgroundMode: z.enum(['solid', 'gradient']).optional(),
			textAlign: z.enum(['left', 'center', 'right']).optional(),
			pageBackgroundColor: z.string().optional(),
			pageBackgroundColor2: z.string().optional(),
			pageColor: z.string().optional(),
			boxBackgroundColor: z.string().optional(),
			borderColor: z.string().optional(),
		}),
	}),
	'linkinbio.linkInBioUpdateSettings': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			sensitiveContent: z.enum(['generic', '18', '21', '25']).optional(),
			analytics: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'hosting.hostingUpdateAutoRenew': z.strictObject({
		domain: pathId,
		body: z.strictObject({ autoRenew: z.boolean() }),
	}),
	'hosting.hostingSetPhpVersion': z.strictObject({
		domain: pathId,
		body: z.strictObject({ version: z.string() }),
	}),
	'hosting.hostingSetWordPressVersion': z.strictObject({
		domain: pathId,
		body: z.strictObject({ version: z.enum(['latest', 'previous']) }),
	}),
	'hosting.hostingReissueSsl': z.strictObject({ domain: pathId }),
	'hosting.hostingSetSearchVisibility': z.strictObject({
		domain: pathId,
		body: z.strictObject({ visible: z.boolean() }),
	}),
	'hosting.hostingBackupsGet': z.strictObject({
		domain: pathId,
		staging: z.boolean().optional(),
		limit: z.number().int().optional(),
		type: z.enum(['files', 'database']).optional(),
	}),
	'hosting.hostingBackups': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			staging: z.boolean().optional(),
			limit: z.number().int().optional(),
			type: z.enum(['files', 'database']).optional(),
		}),
	}),
	'hosting.hostingCreateBackup': z.strictObject({
		domain: pathId,
		body: z.strictObject({ staging: z.boolean().optional() }),
	}),
	'hosting.hostingDeleteBackup': z.strictObject({
		domain: pathId,
		body: z.strictObject({ staging: z.boolean().optional(), id: z.string() }),
	}),
	'hosting.hostingRestoreBackup': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			staging: z.boolean().optional(),
			fsId: z.string(),
			dbId: z.string(),
		}),
	}),
	'hosting.hostingGetStagingGet': z.strictObject({ domain: pathId }),
	'hosting.hostingGetStaging': z.strictObject({ domain: pathId }),
	'hosting.hostingCreateStaging': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			fsId: z.string().optional(),
			dbId: z.string().optional(),
		}),
	}),
	'hosting.hostingResetStaging': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			fsId: z.string().optional(),
			dbId: z.string().optional(),
		}),
	}),
	'hosting.hostingPublishStaging': z.strictObject({ domain: pathId }),
	'hosting.hostingDeleteStaging': z.strictObject({ domain: pathId }),
	'hosting.hostingSetStagingGate': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			enabled: z.boolean().optional(),
			password: z.string().optional(),
		}),
	}),
	'hosting.hostingSetStagingGuard': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			blockEmail: z.boolean().optional(),
			blockApiRequests: z.boolean().optional(),
		}),
	}),
	'hosting.hostingSetStagingEnvironment': z.strictObject({
		domain: pathId,
		body: z.strictObject({ type: z.enum(['staging', 'production']) }),
	}),
	'ans.ansRegister': z.strictObject({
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
	'ans.ansAdvance': z.strictObject({
		agentId: pathId,
		body: z.strictObject({ dryRun: z.boolean().optional() }),
	}),
	'ans.ansListAllGet': z.strictObject({}),
	'ans.ansListAll': z.strictObject({}),
	'ans.ansGetGet': z.strictObject({ agentId: pathId }),
	'ans.ansGet': z.strictObject({ agentId: pathId }),
	'ans.ansCheckGet': z.strictObject({ agentId: pathId }),
	'ans.ansCheck': z.strictObject({ agentId: pathId }),
	'ans.ansRevoke': z.strictObject({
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
	'ans.ansEnableDnssec': z.strictObject({
		agentId: pathId,
		body: z.strictObject({ dryRun: z.boolean().optional() }),
	}),
	'ans.ansSearch': z.strictObject({
		body: z.strictObject({
			query: z.string(),
			tags: z.array(z.string()).optional(),
			capabilities: z.array(z.string()).optional(),
			pageSize: z.number().int().optional(),
			pageToken: z.string().optional(),
		}),
	}),
	'ans.ansRotateIdentity': z.strictObject({
		agentId: pathId,
		body: z.strictObject({
			identityCsrPEM: z.string(),
			dryRun: z.boolean().optional(),
		}),
	}),
	'ans.ansCertificates': z.strictObject({ agentId: pathId }),
	'hosting.hostingManifest': z.strictObject({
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
					id: z.string().optional(),
					description: z.string().optional(),
					ttl: z.number().int().optional(),
				}),
			),
			entity: z.record(z.string(), z.json()).optional(),
			policy: z.record(z.string(), z.json()).optional(),
			endpoints: z.array(z.record(z.string(), z.json())).optional(),
			notes: z.string().optional(),
			markArtifacts: z.boolean().optional(),
		}),
	}),
	'hosting.hostingPublishManifest': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			signature: z.string(),
			manifestId: z.string().optional(),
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
};
export const porkbunEndpointOutputSchemas = {
	'ping.ping': z.looseObject({
		status: z.literal('SUCCESS'),
		yourIp: z.string().nullish(),
		xForwardedFor: z.string().nullish(),
		credentialsValid: z.boolean().nullish(),
		account: z.string().nullish(),
		scopes: z.array(z.string()).nullish(),
		domains: z.array(z.string()).nullish(),
	}),
	'ping.pingGet': z.looseObject({
		status: z.literal('SUCCESS'),
		yourIp: z.string().nullish(),
		xForwardedFor: z.string().nullish(),
		credentialsValid: z.boolean().nullish(),
		account: z.string().nullish(),
		scopes: z.array(z.string()).nullish(),
	}),
	'ip.ipPost': z.looseObject({
		status: z.literal('SUCCESS'),
		yourIp: z.string().nullish(),
		xForwardedFor: z.string().nullish(),
	}),
	'ip.getIp': z.looseObject({
		status: z.literal('SUCCESS'),
		yourIp: z.string().nullish(),
		xForwardedFor: z.string().nullish(),
	}),
	'pricing.getPricing': z.looseObject({
		status: z.literal('SUCCESS'),
		unsupported: z.array(z.string()).nullish(),
		pricing: z.record(z.string(), z.json()).nullish(),
	}),
	'pricing.getPricingGet': z.looseObject({
		status: z.literal('SUCCESS'),
		unsupported: z.array(z.string()).nullish(),
		pricing: z.record(z.string(), z.json()).nullish(),
	}),
	'domain.domainCheckDomainBulk': z.looseObject({
		status: z.literal('SUCCESS'),
		checked: numeric.nullish(),
		domains: z.record(z.string(), z.json()).nullish(),
		unresolved: z.array(z.string()).nullish(),
		invalid: z.array(z.record(z.string(), z.json())).nullish(),
		limits: z.record(z.string(), z.json()).nullish(),
	}),
	'domain.domainCheckDomain': z.looseObject({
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
	'domain.domainCreate': z.union([
		z.looseObject({
			status: z.string().nullish(),
			domain: z.string().nullish(),
			cost: numeric.nullish(),
			orderId: numeric.nullish(),
			limits: z.looseObject({}).nullish(),
			balance: numeric.nullish(),
			ttlRemaining: numeric.nullish(),
			requestId: z.string().nullish(),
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
			requestId: z.string().nullish(),
		}),
	]),
	'domain.domainRenew': z.union([
		z.looseObject({
			status: z.string().nullish(),
			domain: z.string().nullish(),
			expirationDate: z.string().nullish(),
			cost: numeric.nullish(),
			orderId: numeric.nullish(),
			limits: z.looseObject({}).nullish(),
			balance: numeric.nullish(),
			ttlRemaining: numeric.nullish(),
			requestId: z.string().nullish(),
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
			requestId: z.string().nullish(),
		}),
	]),
	'domain.transferDomain': z.union([
		z.looseObject({
			status: z.string().nullish(),
			domain: z.string().nullish(),
			orderId: numeric.nullish(),
			transferId: numeric.nullish(),
			message: z.string().nullish(),
			balance: numeric.nullish(),
			ttlRemaining: numeric.nullish(),
			limits: z.looseObject({}).nullish(),
			requestId: z.string().nullish(),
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
			requestId: z.string().nullish(),
		}),
	]),
	'domain.domainGetTransferSetup': z.looseObject({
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
	'domain.domainPrepareTransfer': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		zoneReady: z.boolean().nullish(),
		recordCount: numeric.nullish(),
		message: z.string().nullish(),
		porkbunNameservers: z.array(z.string()).nullish(),
	}),
	'domain.domainStartTransfer': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'domain.domainCancelTransfer': z.looseObject({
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
		orderId: numeric.nullish(),
		message: z.string().nullish(),
	}),
	'domain.domainUpdateTransferAuthCode': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		authCodeValid: z.boolean().nullish(),
		previousStatus: z.string().nullish(),
		transferStatus: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'domain.getTransferGet': z.looseObject({
		status: z.literal('SUCCESS'),
		transfer: z
			.looseObject({
				domain: z.string().nullish(),
				status: z.string().nullish(),
				statusDescription: z.string().nullish(),
				transferDate: z.string().nullish(),
				orderId: numeric.nullish(),
			})
			.nullish(),
	}),
	'domain.listTransfersGet': z.looseObject({
		status: z.literal('SUCCESS'),
		transfers: z
			.array(z.looseObject({ status: z.string().nullish() }))
			.nullish(),
	}),
	'domain.listDomains': z.looseObject({
		status: z.literal('SUCCESS'),
		count: numeric.nullish(),
		domains: z
			.array(
				z.looseObject({
					status: z.string().nullish(),
					labels: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'domain.list': z.looseObject({
		status: z.literal('SUCCESS'),
		count: numeric.nullish(),
		domains: z
			.array(
				z.looseObject({
					status: z.string().nullish(),
					labels: z.json().nullish(),
				}),
			)
			.nullish(),
	}),
	'domain.getDomain': z.looseObject({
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
	'domain.domainUpdateAutoRenew': z.looseObject({
		status: z.literal('SUCCESS'),
		results: z.record(z.string(), z.json()).nullish(),
	}),
	'domain.domainGetNs': z.looseObject({
		status: z.literal('SUCCESS'),
		ns: z.array(z.string()).nullish(),
	}),
	'domain.getDomainNs': z.looseObject({
		status: z.literal('SUCCESS'),
		ns: z.array(z.string()).nullish(),
	}),
	'domain.domainUpdateNs': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.domainGetGlue': z.looseObject({
		status: z.literal('SUCCESS'),
		hosts: z.array(z.array(z.json())).nullish(),
		glue: z.array(z.looseObject({})).nullish(),
	}),
	'domain.getDomainGlue': z.looseObject({
		status: z.literal('SUCCESS'),
		hosts: z.array(z.array(z.json())).nullish(),
		glue: z.array(z.looseObject({})).nullish(),
	}),
	'domain.domainCreateGlue': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.domainUpdateGlue': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.domainDeleteGlue': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.domainGetUrlForwarding': z.looseObject({
		status: z.literal('SUCCESS'),
		forwards: z
			.array(
				z.looseObject({ id: z.string().nullish(), type: z.string().nullish() }),
			)
			.nullish(),
	}),
	'domain.getDomainUrlForwarding': z.looseObject({
		status: z.literal('SUCCESS'),
		forwards: z
			.array(
				z.looseObject({ id: z.string().nullish(), type: z.string().nullish() }),
			)
			.nullish(),
	}),
	'domain.domainAddUrlForward': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.domainDeleteUrlForward': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'domain.domainGetContacts': z.looseObject({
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
	'domain.domainUpdateContacts': z.looseObject({
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		registrantChanged: z.boolean().nullish(),
	}),
	'dns.dnsRetrieve': z.looseObject({
		status: z.literal('SUCCESS'),
		cloudflare: z.string().nullish(),
		records: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'dns.getDnsRecords': z.looseObject({
		status: z.literal('SUCCESS'),
		cloudflare: z.string().nullish(),
		records: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'dns.dnsRetrieveById': z.looseObject({
		status: z.literal('SUCCESS'),
		cloudflare: z.string().nullish(),
		records: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'dns.getDnsRecordById': z.looseObject({
		status: z.literal('SUCCESS'),
		cloudflare: z.string().nullish(),
		records: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'dns.dnsRetrieveByNameType': z.looseObject({
		status: z.literal('SUCCESS'),
		cloudflare: z.string().nullish(),
		records: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'dns.getDnsRecordsByNameType': z.looseObject({
		status: z.literal('SUCCESS'),
		cloudflare: z.string().nullish(),
		records: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'dns.dnsCreate': z.looseObject({
		status: z.literal('SUCCESS'),
		id: numeric.nullish(),
		warnings: z.array(z.string()).nullish(),
	}),
	'dns.dnsEdit': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'dns.dnsEditByNameType': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'dns.dnsDelete': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'dns.dnsDeleteByNameType': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'closeout.closeoutSearch': z.looseObject({
		status: z.literal('SUCCESS'),
		count: numeric.nullish(),
		totalAvailable: numeric.nullish(),
		start: numeric.nullish(),
		limit: numeric.nullish(),
		closeouts: z.array(z.looseObject({})).nullish(),
	}),
	'closeout.closeoutGet': z.looseObject({
		status: z.literal('SUCCESS'),
		available: z.boolean().nullish(),
		closeout: z
			.looseObject({
				closeoutId: numeric.nullish(),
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
	'closeout.closeoutBuy': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		orderId: numeric.nullish(),
		closeoutId: numeric.nullish(),
		closeoutPrice: numeric.nullish(),
		renewalPrice: numeric.nullish(),
		totalPrice: numeric.nullish(),
		message: z.string().nullish(),
	}),
	'aftermarket.aftermarketSearch': z.looseObject({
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
	}),
	'dns.dnsPreflight': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		intent: z.string().nullish(),
		safe: z.boolean().nullish(),
		blockers: z.array(z.string()).nullish(),
		warnings: z.array(z.string()).nullish(),
		checks: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
	}),
	'dns.dnsHistory': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		restorePoints: z.array(z.looseObject({ id: numeric.nullish() })).nullish(),
	}),
	'dns.dnsDiff': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		snapshot: z
			.looseObject({
				id: numeric.nullish(),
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
	'dns.dnsRestore': z.looseObject({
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
	'dns.dnsImport': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		created: numeric.nullish(),
		skipped: numeric.nullish(),
		failed: numeric.nullish(),
		failures: z.array(z.record(z.string(), z.json())).nullish(),
		warnings: z.array(z.string()).nullish(),
	}),
	'dns.dnsGetDnssecRecords': z.looseObject({
		status: z.literal('SUCCESS'),
		records: z.record(z.string(), z.json()).nullish(),
	}),
	'dns.getDnssecRecords': z.looseObject({
		status: z.literal('SUCCESS'),
		records: z.record(z.string(), z.json()).nullish(),
	}),
	'dns.dnsCreateDnssecRecord': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'dns.dnsDeleteDnssecRecord': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'hosting.hostingPlans': z.looseObject({
		status: z.literal('SUCCESS'),
		plans: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
	}),
	'hosting.hostingCreate': z.looseObject({
		status: z.literal('SUCCESS'),
		orderId: numeric.nullish(),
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
	'hosting.hostingGet': z.looseObject({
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
	'hosting.hostingDeploy': z.looseObject({
		status: z.literal('SUCCESS'),
		deployed: z.array(z.string()).nullish(),
		skipped: z.array(z.looseObject({})).nullish(),
	}),
	'hosting.hostingFiles': z.looseObject({
		status: z.literal('SUCCESS'),
		path: z.string().nullish(),
		files: z.array(z.string()).nullish(),
	}),
	'hosting.hostingGetFile': z.looseObject({
		status: z.literal('SUCCESS'),
		files: z.array(z.looseObject({})).nullish(),
	}),
	'hosting.hostingDeleteFile': z.looseObject({
		status: z.literal('SUCCESS'),
		deleted: z.string().nullish(),
	}),
	'hosting.hostingDelete': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'email.emailGetForwards': z.looseObject({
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
	}),
	'email.getEmailForwards': z.looseObject({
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
	}),
	'email.emailAddForward': z.looseObject({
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
	'email.emailDeleteForward': z.looseObject({
		status: z.literal('SUCCESS'),
		address: z.string().nullish(),
		forwardTo: z.string().nullish(),
		dnsRecordsRemoved: z.boolean().nullish(),
	}),
	'email.emailGetMailboxes': z.looseObject({
		status: z.literal('SUCCESS'),
		mailboxes: z
			.array(
				z.looseObject({
					id: numeric.nullish(),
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
	}),
	'email.getEmailMailboxes': z.looseObject({
		status: z.literal('SUCCESS'),
		mailboxes: z
			.array(
				z.looseObject({
					id: numeric.nullish(),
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
	}),
	'email.emailSetupMailbox': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		mailbox: z
			.looseObject({
				id: numeric.nullish(),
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
		orderId: numeric.nullish(),
		charged: numeric.nullish(),
		message: z.string().nullish(),
	}),
	'email.emailCreateMailbox': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		mailbox: z
			.looseObject({
				id: numeric.nullish(),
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
		orderId: numeric.nullish(),
		charged: numeric.nullish(),
		message: z.string().nullish(),
	}),
	'email.emailRenewMailbox': z.looseObject({
		status: z.literal('SUCCESS'),
		mailbox: z.record(z.string(), z.json()).nullish(),
		orderId: numeric.nullish(),
		charged: numeric.nullish(),
		message: z.string().nullish(),
	}),
	'email.emailSetPassword': z.looseObject({
		warnings: z.array(z.string()).nullish(),
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
		code: z.string().nullish(),
	}),
	'marketplace.listMarketplaceListingsGet': z.looseObject({
		status: z.literal('SUCCESS'),
		count: numeric.nullish(),
		filtered: z.boolean().nullish(),
		domains: z.array(z.looseObject({})).nullish(),
	}),
	'marketplace.listMarketplaceListings': z.looseObject({
		status: z.literal('SUCCESS'),
		count: numeric.nullish(),
		filtered: z.boolean().nullish(),
		domains: z.array(z.looseObject({})).nullish(),
	}),
	'account.getAutoTopup': z.looseObject({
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
	'account.setAutoTopup': z.looseObject({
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
	'account.topupAccountCredit': z.looseObject({
		status: z.literal('SUCCESS'),
		charged: numeric.nullish(),
		chargedDisplay: z.string().nullish(),
		balance: numeric.nullish(),
		balanceDisplay: z.string().nullish(),
		orderId: numeric.nullish(),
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
	'account.createAccountInvite': z.looseObject({
		status: z.literal('SUCCESS'),
		inviteToken: z.string().nullish(),
		inviteUrl: z.string().nullish(),
		expires: z.string().nullish(),
	}),
	'account.getAccountInviteStatus': z.looseObject({
		status: z.literal('SUCCESS'),
		inviteStatus: z.string().nullish(),
		newAccountId: numeric.nullish(),
	}),
	'account.getBalance': z.looseObject({
		status: z.literal('SUCCESS'),
		balance: numeric.nullish(),
		display: z.string().nullish(),
	}),
	'account.listInvoices': z.looseObject({
		status: z.literal('SUCCESS'),
		invoices: z
			.array(
				z.looseObject({ id: numeric.nullish(), state: z.string().nullish() }),
			)
			.nullish(),
		total: numeric.nullish(),
		start: numeric.nullish(),
		limit: numeric.nullish(),
		years: z.array(numeric).nullish(),
	}),
	'account.getInvoice': z.looseObject({
		status: z.literal('SUCCESS'),
		invoice: z
			.looseObject({
				id: numeric.nullish(),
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
	'account.getInvoicePdf': z.looseObject({
		status: z.literal('SUCCESS'),
		filename: z.string().nullish(),
		contentType: z.string().nullish(),
		sizeBytes: numeric.nullish(),
		contentBase64: z.string().nullish(),
		downloadUrl: z.string().nullish(),
		downloadExpires: z.string().nullish(),
	}),
	'account.topupCrypto': z.looseObject({
		status: z.literal('SUCCESS'),
		checkoutId: z.string().nullish(),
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
	'account.topupCryptoStatus': z.looseObject({
		status: z.literal('SUCCESS'),
		checkoutId: z.string().nullish(),
		state: z.string().nullish(),
		credited: z.boolean().nullish(),
		balance_cents: numeric.nullish(),
		balance: z.string().nullish(),
	}),
	'webhook.webhookEventTypes': z.looseObject({
		status: z.literal('SUCCESS'),
		eventTypes: z.array(z.string()).nullish(),
	}),
	'webhook.webhookList': z.looseObject({
		status: z.literal('SUCCESS'),
		endpoints: z
			.array(
				z.looseObject({ id: numeric.nullish(), status: z.string().nullish() }),
			)
			.nullish(),
	}),
	'webhook.webhookGet': z.looseObject({
		status: z.literal('SUCCESS'),
		endpoint: z
			.looseObject({
				id: numeric.nullish(),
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
	'webhook.webhookCreate': z.looseObject({
		status: z.literal('SUCCESS'),
		endpoint: z
			.looseObject({
				id: numeric.nullish(),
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
	'webhook.webhookUpdate': z.looseObject({
		status: z.literal('SUCCESS'),
		endpoint: z
			.looseObject({
				id: numeric.nullish(),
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
	'webhook.webhookTest': z.looseObject({
		status: z.literal('SUCCESS'),
		eventId: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'webhook.webhookDelete': z.looseObject({
		status: z.literal('SUCCESS'),
		message: z.string().nullish(),
	}),
	'webhook.webhookDeliveries': z.looseObject({
		status: z.literal('SUCCESS'),
		deliveries: z
			.array(
				z.looseObject({ id: numeric.nullish(), status: z.string().nullish() }),
			)
			.nullish(),
		total: numeric.nullish(),
		start: numeric.nullish(),
		limit: numeric.nullish(),
		message: z.string().nullish(),
	}),
	'webhook.webhookDelivery': z.looseObject({
		status: z.literal('SUCCESS'),
		delivery: z
			.looseObject({
				id: numeric.nullish(),
				endpointId: numeric.nullish(),
				eventType: z.string().nullish(),
				eventId: z.string().nullish(),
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
	'webhook.webhookResend': z.looseObject({
		status: z.literal('SUCCESS'),
		delivery: z
			.looseObject({
				id: numeric.nullish(),
				endpointId: numeric.nullish(),
				eventType: z.string().nullish(),
				eventId: z.string().nullish(),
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
	'domain.domainGetRegistrationRequirements': z.looseObject({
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
	'hosting.hostingMakeDir': z.looseObject({
		status: z.literal('SUCCESS'),
		created: z.string().nullish(),
	}),
	'hosting.hostingWpUploadMedia': z.looseObject({
		status: z.literal('SUCCESS'),
		media: z
			.looseObject({
				id: numeric.nullish(),
				mimeType: z.string().nullish(),
				title: z.string().nullish(),
				altText: z.string().nullish(),
			})
			.nullish(),
		actsAs: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingDeleteWpCredentials': z.looseObject({
		status: z.literal('SUCCESS'),
		revoked: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'cloudflare.cloudflareGetConnection': z.record(z.string(), z.json()),
	'cloudflare.cloudflareInventory': z.record(z.string(), z.json()),
	'cloudflare.cloudflareConnect': z.record(z.string(), z.json()),
	'cloudflare.cloudflareGetQueue': z.record(z.string(), z.json()),
	'cloudflare.cloudflareGet': z.record(z.string(), z.json()),
	'cloudflare.cloudflareRetry': z.record(z.string(), z.json()),
	'cloudflare.cloudflareRollback': z.record(z.string(), z.json()),
	'cloudflare.cloudflareDisconnect': z.record(z.string(), z.json()),
	'cloudflare.cloudflareSetProxy': z.record(z.string(), z.json()),
	'cloudflare.cloudflareGetRecords': z.record(z.string(), z.json()),
	'cloudflare.cloudflarePreview': z.record(z.string(), z.json()),
	'cloudflare.cloudflareGetZone': z.record(z.string(), z.json()),
	'cloudflare.cloudflareGetZoneSettings': z.record(z.string(), z.json()),
	'cloudflare.cloudflareSetZoneSettings': z.record(z.string(), z.json()),
	'cloudflare.cloudflareCreateRecord': z.record(z.string(), z.json()),
	'cloudflare.cloudflareEditRecord': z.record(z.string(), z.json()),
	'cloudflare.cloudflareDeleteRecord': z.record(z.string(), z.json()),
	'linkinbio.linkInBioGet': z.looseObject({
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
	'linkinbio.linkInBioGetPost': z.looseObject({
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
	'linkinbio.linkInBioCreate': z.looseObject({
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
	'linkinbio.linkInBioUpdateProfile': z.looseObject({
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
	'linkinbio.linkInBioAddLink': z.looseObject({
		status: z.literal('SUCCESS'),
		link: z
			.looseObject({
				id: numeric.nullish(),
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
	'linkinbio.linkInBioEditLink': z.looseObject({
		status: z.literal('SUCCESS'),
		link: z
			.looseObject({
				id: numeric.nullish(),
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
	'linkinbio.linkInBioDeleteLink': z.looseObject({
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
	'linkinbio.linkInBioReorderLinks': z.looseObject({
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
	'linkinbio.linkInBioUpdateSocials': z.looseObject({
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
	'linkinbio.linkInBioUpdateAppearance': z.looseObject({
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
	'linkinbio.linkInBioUpdateSettings': z.looseObject({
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
	'hosting.hostingUpdateAutoRenew': z.looseObject({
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
	'hosting.hostingSetPhpVersion': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingSetWordPressVersion': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingReissueSsl': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingSetSearchVisibility': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingBackupsGet': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		target: z.string().nullish(),
		backups: z
			.array(
				z.looseObject({ id: z.string().nullish(), type: z.string().nullish() }),
			)
			.nullish(),
		count: numeric.nullish(),
		total: numeric.nullish(),
		retention: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingBackups': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		target: z.string().nullish(),
		backups: z
			.array(
				z.looseObject({ id: z.string().nullish(), type: z.string().nullish() }),
			)
			.nullish(),
		count: numeric.nullish(),
		total: numeric.nullish(),
		retention: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingCreateBackup': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingDeleteBackup': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingRestoreBackup': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		target: z.string().nullish(),
		operation: z
			.looseObject({
				id: numeric.nullish(),
				type: z.string().nullish(),
				state: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingGetStagingGet': z.looseObject({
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
	'hosting.hostingGetStaging': z.looseObject({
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
	'hosting.hostingCreateStaging': z.looseObject({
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
	'hosting.hostingResetStaging': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingPublishStaging': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingDeleteStaging': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingSetStagingGate': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		passwordProtection: z
			.looseObject({ enabled: z.boolean().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingSetStagingGuard': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'hosting.hostingSetStagingEnvironment': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		operation: z
			.looseObject({ type: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
		message: z.string().nullish(),
	}),
	'ans.ansRegister': z.looseObject({
		status: z.literal('SUCCESS'),
		agentStatus: z.string().nullish(),
		agentId: z.string().nullish(),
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
	'ans.ansAdvance': z.looseObject({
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
	'ans.ansListAllGet': z.looseObject({
		status: z.literal('SUCCESS'),
		agents: z.array(z.looseObject({ status: z.string().nullish() })).nullish(),
	}),
	'ans.ansListAll': z.looseObject({
		status: z.literal('SUCCESS'),
		agents: z.array(z.looseObject({ status: z.string().nullish() })).nullish(),
	}),
	'ans.ansGetGet': z.looseObject({
		status: z.literal('SUCCESS'),
		agent: z
			.looseObject({
				agentId: z.string().nullish(),
				ansName: z.string().nullish(),
				host: z.string().nullish(),
				version: z.string().nullish(),
				status: z.string().nullish(),
				certExpires: z.string().nullish(),
				createdAt: z.string().nullish(),
			})
			.nullish(),
	}),
	'ans.ansGet': z.looseObject({
		status: z.literal('SUCCESS'),
		agent: z
			.looseObject({
				agentId: z.string().nullish(),
				ansName: z.string().nullish(),
				host: z.string().nullish(),
				version: z.string().nullish(),
				status: z.string().nullish(),
				certExpires: z.string().nullish(),
				createdAt: z.string().nullish(),
			})
			.nullish(),
	}),
	'ans.ansCheckGet': z.looseObject({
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
		checks: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
		warnings: z.array(z.string()).nullish(),
		dnssecOffer: z.string().nullish(),
	}),
	'ans.ansCheck': z.looseObject({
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
		checks: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
		warnings: z.array(z.string()).nullish(),
		dnssecOffer: z.string().nullish(),
	}),
	'ans.ansRevoke': z.looseObject({
		status: z.literal('SUCCESS'),
		agentStatus: z.string().nullish(),
		manualDnsCleanup: z.array(z.string()).nullish(),
		alreadyRevoked: z.boolean().nullish(),
	}),
	'ans.ansEnableDnssec': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'ans.ansSearch': z.looseObject({
		status: z.literal('SUCCESS'),
		results: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
		pageToken: z.string().nullish(),
	}),
	'ans.ansRotateIdentity': z.looseObject({
		status: z.literal('SUCCESS'),
		agentId: z.string().nullish(),
		ansName: z.string().nullish(),
		csrStatus: z.string().nullish(),
		identityCertificates: z.array(z.looseObject({})).nullish(),
		note: z.string().nullish(),
	}),
	'ans.ansCertificates': z.looseObject({
		status: z.literal('SUCCESS'),
		agentId: z.string().nullish(),
		ansName: z.string().nullish(),
		identityRootUrl: z.string().nullish(),
		identityCertificates: z.array(z.looseObject({})).nullish(),
		note: z.string().nullish(),
	}),
	'hosting.hostingManifest': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		ansName: z.string().nullish(),
		manifestId: z.string().nullish(),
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
	'hosting.hostingPublishManifest': z.looseObject({
		status: z.literal('SUCCESS'),
		domain: z.string().nullish(),
		ansName: z.string().nullish(),
		manifestUrl: z.string().nullish(),
		verifyUrl: z.string().nullish(),
		collections: z.array(z.record(z.string(), z.json())).nullish(),
		note: z.string().nullish(),
		manifestSha256: z.string().nullish(),
	}),
};
