import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.refine((x) => !['.', '..'].includes(x) && !/[\\/\x00-\x1f\x7f]/.test(x));
const pathId = z.union([segment, z.number().int().positive()]);
const numeric = z.union([z.string(), z.number()]);
// TLD attributes, provider settings and service-specific maps are open JSON in the API.
const attributes = z.record(z.string(), z.json());

export const dnsimpleEndpointInputSchemas = {
	'accounts.list': z.strictObject({
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'identity.current': z.strictObject({}),
	'billing.listCharges': z.strictObject({
		account: pathId,
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'domains.list': z.strictObject({
		account: pathId,
		name_like: z.string().optional(),
		registrant_id: z.number().int().optional(),
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'domains.create': z.strictObject({
		account: pathId,
		body: z.strictObject({ name: z.string() }),
	}),
	'domains.get': z.strictObject({ account: pathId, domain: pathId }),
	'domains.delete': z.strictObject({ account: pathId, domain: pathId }),
	'domains.researchStatus': z.strictObject({
		account: pathId,
		domain: z.string(),
	}),
	'dnssec.get': z.strictObject({ account: pathId, domain: pathId }),
	'dnssec.enable': z.strictObject({ account: pathId, domain: pathId }),
	'dnssec.disable': z.strictObject({ account: pathId, domain: pathId }),
	'delegationSigners.list': z.strictObject({
		account: pathId,
		domain: pathId,
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'delegationSigners.create': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z.strictObject({
			algorithm: z.string(),
			digest: z.string().optional(),
			digest_type: z.string().optional(),
			keytag: z.string().optional(),
			public_key: z.string().optional(),
		}),
	}),
	'delegationSigners.get': z.strictObject({
		account: pathId,
		domain: pathId,
		ds: pathId,
	}),
	'delegationSigners.delete': z.strictObject({
		account: pathId,
		domain: pathId,
		ds: pathId,
	}),
	'emailForwards.list': z.strictObject({
		account: pathId,
		domain: pathId,
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'emailForwards.create': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z.strictObject({
			alias_name: z.string(),
			destination_email: z.string(),
		}),
	}),
	'emailForwards.get': z.strictObject({
		account: pathId,
		domain: pathId,
		emailforward: pathId,
	}),
	'emailForwards.delete': z.strictObject({
		account: pathId,
		domain: pathId,
		emailforward: pathId,
	}),
	'pushes.initiate': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z.strictObject({ new_account_identifier: z.string().min(1) }),
	}),
	'pushes.list': z.strictObject({
		account: pathId,
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'pushes.accept': z.strictObject({
		account: pathId,
		push: pathId,
		body: z.strictObject({ contact_id: z.number().int() }),
	}),
	'pushes.reject': z.strictObject({ account: pathId, push: pathId }),
	'certificates.list': z.strictObject({
		account: pathId,
		domain: pathId,
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'certificates.get': z.strictObject({
		account: pathId,
		domain: pathId,
		certificate: pathId,
	}),
	'certificates.download': z.strictObject({
		account: pathId,
		domain: pathId,
		certificate: pathId,
	}),
	'certificates.purchase': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z
			.strictObject({
				auto_renew: z.boolean().optional(),
				name: z.string().optional(),
				alternate_names: z.array(z.string()).optional(),
				signature_algorithm: z.string().optional(),
			})
			.optional(),
	}),
	'certificates.issue': z.strictObject({
		account: pathId,
		domain: pathId,
		purchaseId: pathId,
	}),
	'certificates.purchaseRenewal': z.strictObject({
		account: pathId,
		domain: pathId,
		certificate: pathId,
		body: z
			.strictObject({
				auto_renew: z.boolean().optional(),
				signature_algorithm: z.string().optional(),
			})
			.optional(),
	}),
	'certificates.issueRenewal': z.strictObject({
		account: pathId,
		domain: pathId,
		certificate: pathId,
		renewalId: pathId,
	}),
	'tlds.list': z.strictObject({
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'tlds.get': z.strictObject({ tld: pathId }),
	'tlds.getExtendedAttributes': z.strictObject({ tld: pathId }),
	'registrar.checkAvailability': z.strictObject({
		account: pathId,
		domain: pathId,
	}),
	'registrar.prices': z.strictObject({ account: pathId, domain: pathId }),
	'registrar.register': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z.strictObject({
			registrant_id: z.number().int(),
			whois_privacy: z.boolean().optional(),
			auto_renew: z.boolean().optional(),
			trustee: z.boolean().optional(),
			extended_attributes: attributes.optional(),
			premium_price: z.string().optional(),
			linked_provider: z.string().optional(),
		}),
	}),
	'registrar.getRegistration': z.strictObject({
		account: pathId,
		domain: pathId,
		domainregistration: pathId,
	}),
	'registrar.transfer': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z.strictObject({
			registrant_id: z.number().int(),
			auth_code: z.string(),
			whois_privacy: z.boolean().optional(),
			auto_renew: z.boolean().optional(),
			trustee: z.boolean().optional(),
			extended_attributes: attributes.optional(),
			premium_price: z.string().optional(),
		}),
	}),
	'registrar.getTransfer': z.strictObject({
		account: pathId,
		domain: pathId,
		domaintransfer: pathId,
	}),
	'registrar.cancelTransfer': z.strictObject({
		account: pathId,
		domain: pathId,
		domaintransfer: pathId,
	}),
	'registrar.renew': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z.strictObject({
			period: z.number().int(),
			premium_price: z.string().optional(),
		}),
	}),
	'registrar.getRenewal': z.strictObject({
		account: pathId,
		domain: pathId,
		domainrenewal: pathId,
	}),
	'registrar.restore': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z.strictObject({ premium_price: z.string().optional() }).optional(),
	}),
	'registrar.getRestore': z.strictObject({
		account: pathId,
		domain: pathId,
		domainrestore: pathId,
	}),
	'registrar.authorizeTransferOut': z.strictObject({
		account: pathId,
		domain: pathId,
	}),
	'delegation.get': z.strictObject({ account: pathId, domain: pathId }),
	'delegation.change': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z.array(z.string()),
	}),
	'delegation.changeToVanity': z.strictObject({
		account: pathId,
		domain: pathId,
		body: z.array(z.string()),
	}),
	'delegation.changeFromVanity': z.strictObject({
		account: pathId,
		domain: pathId,
	}),
	'transferLock.get': z.strictObject({ account: pathId, domain: pathId }),
	'transferLock.enable': z.strictObject({ account: pathId, domain: pathId }),
	'transferLock.disable': z.strictObject({ account: pathId, domain: pathId }),
	'autoRenewal.enable': z.strictObject({ account: pathId, domain: pathId }),
	'autoRenewal.disable': z.strictObject({ account: pathId, domain: pathId }),
	'whoisPrivacy.enable': z.strictObject({ account: pathId, domain: pathId }),
	'whoisPrivacy.disable': z.strictObject({ account: pathId, domain: pathId }),
	'primaryServers.list': z.strictObject({
		account: pathId,
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'primaryServers.create': z.strictObject({
		account: pathId,
		body: z.strictObject({
			name: z.string(),
			ip: z.string(),
			port: z.number().int().optional(),
		}),
	}),
	'primaryServers.get': z.strictObject({
		account: pathId,
		primaryserver: pathId,
	}),
	'primaryServers.remove': z.strictObject({
		account: pathId,
		primaryserver: pathId,
	}),
	'primaryServers.link': z.strictObject({
		account: pathId,
		primaryserver: pathId,
		body: z.strictObject({ zone: z.string() }),
	}),
	'primaryServers.unlink': z.strictObject({
		account: pathId,
		primaryserver: pathId,
		body: z.strictObject({ zone: z.string() }),
	}),
	'zones.createSecondary': z.strictObject({
		account: pathId,
		body: z.strictObject({ name: z.string() }),
	}),
	'zones.list': z.strictObject({
		account: pathId,
		name_like: z.string().optional(),
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'zones.get': z.strictObject({ account: pathId, zone: pathId }),
	'zones.getFile': z.strictObject({ account: pathId, zone: pathId }),
	'zones.checkDistribution': z.strictObject({ account: pathId, zone: pathId }),
	'zones.updateNameServers': z.strictObject({
		account: pathId,
		zone: pathId,
		body: z
			.strictObject({
				ns_names: z.array(z.string().min(1)).optional(),
				ns_set_ids: z.array(z.number().int().positive()).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'records.list': z.strictObject({
		account: pathId,
		zone: pathId,
		name_like: z.string().optional(),
		name: z.string().optional(),
		type: z.string().optional(),
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'records.create': z.strictObject({
		account: pathId,
		zone: pathId,
		body: z.strictObject({
			name: z.string(),
			type: z.enum([
				'A',
				'AAAA',
				'ALIAS',
				'CAA',
				'CNAME',
				'DNSKEY',
				'DS',
				'HINFO',
				'MX',
				'NAPTR',
				'NS',
				'POOL',
				'PTR',
				'SOA',
				'SPF',
				'SRV',
				'SSHFP',
				'TXT',
				'URL',
			]),
			content: z.string(),
			ttl: z.number().int().optional(),
			priority: z.number().int().optional(),
			regions: z
				.array(
					z.enum([
						'global',
						'SV1',
						'ORD',
						'IAD',
						'AMS',
						'TKO',
						'SYD',
						'CDG',
						'FRA',
					]),
				)
				.optional(),
			integrated_zones: z
				.array(z.union([z.number().int(), z.string()]))
				.optional(),
		}),
	}),
	'records.get': z.strictObject({
		account: pathId,
		zone: pathId,
		zonerecord: pathId,
	}),
	'records.update': z.strictObject({
		account: pathId,
		zone: pathId,
		zonerecord: pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				content: z.string().optional(),
				ttl: z.number().int().optional(),
				priority: z.number().int().optional(),
				regions: z
					.array(
						z.enum([
							'global',
							'SV1',
							'ORD',
							'IAD',
							'AMS',
							'TKO',
							'SYD',
							'CDG',
							'FRA',
						]),
					)
					.optional(),
				integrated_zones: z
					.array(z.union([z.number().int(), z.string()]))
					.optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'records.delete': z.strictObject({
		account: pathId,
		zone: pathId,
		zonerecord: pathId,
	}),
	'records.batchChange': z.strictObject({
		account: pathId,
		zone: pathId,
		body: z
			.strictObject({
				creates: z
					.array(
						z.strictObject({
							name: z.string(),
							type: z.enum([
								'A',
								'AAAA',
								'ALIAS',
								'CAA',
								'CNAME',
								'DNSKEY',
								'DS',
								'HINFO',
								'MX',
								'NAPTR',
								'NS',
								'POOL',
								'PTR',
								'SOA',
								'SPF',
								'SRV',
								'SSHFP',
								'TXT',
								'URL',
							]),
							content: z.string(),
							ttl: z.number().int().optional(),
							priority: z.number().int().optional(),
							regions: z
								.array(
									z.enum([
										'global',
										'SV1',
										'ORD',
										'IAD',
										'AMS',
										'TKO',
										'SYD',
										'CDG',
										'FRA',
									]),
								)
								.optional(),
						}),
					)
					.optional(),
				updates: z
					.array(
						z.strictObject({
							id: z.number().int(),
							name: z.string().optional(),
							content: z.string().optional(),
							ttl: z.number().int().optional(),
							priority: z.number().int().optional(),
							regions: z
								.array(
									z.enum([
										'global',
										'SV1',
										'ORD',
										'IAD',
										'AMS',
										'TKO',
										'SYD',
										'CDG',
										'FRA',
									]),
								)
								.optional(),
						}),
					)
					.optional(),
				deletes: z.array(z.strictObject({ id: z.number().int() })).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'records.checkDistribution': z.strictObject({
		account: pathId,
		zone: pathId,
		zonerecord: pathId,
	}),
	'zones.activate': z.strictObject({ account: pathId, zone: pathId }),
	'zones.deactivate': z.strictObject({ account: pathId, zone: pathId }),
	'contacts.list': z.strictObject({
		account: pathId,
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'contacts.create': z.strictObject({
		account: pathId,
		body: z.strictObject({
			label: z.string().optional(),
			first_name: z.string(),
			last_name: z.string(),
			address1: z.string(),
			address2: z.string().nullable().optional(),
			city: z.string(),
			state_province: z.string(),
			postal_code: z.string(),
			country: z.string(),
			email: z.string(),
			phone: z.string(),
			fax: z.string().nullable().optional(),
			organization_name: z.string().optional(),
			job_title: z.string().optional(),
		}),
	}),
	'contacts.get': z.strictObject({ account: pathId, contact: pathId }),
	'contacts.update': z.strictObject({
		account: pathId,
		contact: pathId,
		body: z
			.strictObject({
				label: z.string().optional(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				address1: z.string().optional(),
				address2: z.string().nullable().optional(),
				city: z.string().optional(),
				state_province: z.string().optional(),
				postal_code: z.string().optional(),
				country: z.string().optional(),
				email: z.string().optional(),
				phone: z.string().optional(),
				fax: z.string().nullable().optional(),
				organization_name: z.string().optional(),
				job_title: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'contacts.delete': z.strictObject({ account: pathId, contact: pathId }),
	'registrantChanges.list': z.strictObject({
		account: pathId,
		sort: z.string().optional(),
		state: z
			.enum(['new', 'pending', 'completed', 'cancelling', 'cancelled'])
			.optional(),
		domain_id: z.string().optional(),
		contact_id: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'registrantChanges.create': z.strictObject({
		account: pathId,
		body: z.strictObject({
			domain_id: z.union([z.string(), z.number().int()]),
			contact_id: z.union([z.string(), z.number().int()]),
			extended_attributes: attributes.optional(),
		}),
	}),
	'registrantChanges.check': z.strictObject({
		account: pathId,
		body: z.strictObject({
			domain_id: z.union([z.string(), z.number().int()]),
			contact_id: z.union([z.string(), z.number().int()]),
		}),
	}),
	'registrantChanges.get': z.strictObject({
		account: pathId,
		registrantchange: pathId,
	}),
	'registrantChanges.delete': z.strictObject({
		account: pathId,
		registrantchange: pathId,
	}),
	'services.list': z.strictObject({
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'services.get': z.strictObject({ service: pathId }),
	'services.listApplied': z.strictObject({
		account: pathId,
		domain: pathId,
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'services.apply': z.strictObject({
		account: pathId,
		domain: pathId,
		service: pathId,
		body: z.strictObject({ settings: attributes.optional() }).optional(),
	}),
	'services.unapply': z.strictObject({
		account: pathId,
		domain: pathId,
		service: pathId,
	}),
	'templates.list': z.strictObject({
		account: pathId,
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'templates.create': z.strictObject({
		account: pathId,
		body: z.strictObject({
			sid: z.string(),
			name: z.string(),
			description: z.string().optional(),
		}),
	}),
	'templates.get': z.strictObject({ account: pathId, template: pathId }),
	'templates.update': z.strictObject({
		account: pathId,
		template: pathId,
		body: z
			.strictObject({
				sid: z.string().optional(),
				name: z.string().optional(),
				description: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'templates.delete': z.strictObject({ account: pathId, template: pathId }),
	'templateRecords.list': z.strictObject({
		account: pathId,
		template: pathId,
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
	}),
	'templateRecords.create': z.strictObject({
		account: pathId,
		template: pathId,
		body: z.strictObject({
			name: z.string(),
			type: z.string(),
			content: z.string(),
			ttl: z.number().int().optional(),
			priority: z.number().int().optional(),
		}),
	}),
	'templateRecords.get': z.strictObject({
		account: pathId,
		template: pathId,
		templaterecord: pathId,
	}),
	'templateRecords.delete': z.strictObject({
		account: pathId,
		template: pathId,
		templaterecord: pathId,
	}),
	'templates.apply': z.strictObject({
		account: pathId,
		domain: pathId,
		template: pathId,
	}),
	'vanity.enable': z.strictObject({ account: pathId, domain: pathId }),
	'vanity.disable': z.strictObject({ account: pathId, domain: pathId }),
	'webhooks.list': z.strictObject({
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(100).optional(),
		account: pathId,
		sort: z.string().optional(),
	}),
	'webhooks.create': z.strictObject({
		account: pathId,
		body: z.strictObject({ url: z.url({ protocol: /^https$/ }) }),
	}),
	'webhooks.get': z.strictObject({ account: pathId, webhook: pathId }),
	'webhooks.delete': z.strictObject({ account: pathId, webhook: pathId }),
	'analytics.query': z.strictObject({
		account: pathId,
		groupings: z.string().optional(),
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		sort: z.string().optional(),
		page: z.number().int().positive().optional(),
		per_page: z.number().int().positive().max(10000).optional(),
	}),
};
export const dnsimpleEndpointOutputSchemas = {
	'accounts.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				email: z.string().nullish(),
				plan_identifier: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
	}),
	'identity.current': z.looseObject({
		data: z.union([
			z.looseObject({
				account: z
					.looseObject({
						id: numeric.nullish(),
						email: z.string().nullish(),
						plan_identifier: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				user: attributes.nullable().nullish(),
			}),
			z.looseObject({
				user: z
					.looseObject({
						id: numeric.nullish(),
						email: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					})
					.nullish(),
				account: attributes.nullable().nullish(),
			}),
		]),
	}),
	'billing.listCharges': z.looseObject({
		data: z.array(
			z.looseObject({
				invoiced_at: z.string().nullish(),
				total_amount: z.string().nullish(),
				balance_amount: z.string().nullish(),
				reference: z.string().nullish(),
				state: z.string().nullish(),
				items: z
					.array(
						z.looseObject({
							description: z.string().nullish(),
							amount: z.string().nullish(),
							product_id: numeric.nullable().nullish(),
							product_type: z.string().nullish(),
							product_reference: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'domains.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				registrant_id: numeric.nullable().nullish(),
				name: z.string().nullish(),
				unicode_name: z.string().nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				private_whois: z.boolean().nullish(),
				expires_at: z.string().nullable().nullish(),
				trustee: z.boolean().nullish(),
				expires_on: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'domains.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				registrant_id: numeric.nullable().nullish(),
				name: z.string().nullish(),
				unicode_name: z.string().nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				private_whois: z.boolean().nullish(),
				expires_at: z.string().nullable().nullish(),
				trustee: z.boolean().nullish(),
				expires_on: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'domains.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			account_id: numeric.nullish(),
			registrant_id: numeric.nullable().nullish(),
			name: z.string().nullish(),
			unicode_name: z.string().nullish(),
			state: z.string().nullish(),
			auto_renew: z.boolean().nullish(),
			private_whois: z.boolean().nullish(),
			expires_at: z.string().nullable().nullish(),
			trustee: z.boolean().nullish(),
			expires_on: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'domains.delete': z.null(),
	'domains.researchStatus': z.looseObject({
		data: z.looseObject({
			request_id: numeric.nullish(),
			domain: z.string().nullish(),
			availability: z.string().nullish(),
			errors: z.array(z.string()).nullish(),
		}),
	}),
	'dnssec.get': z.looseObject({
		data: z.looseObject({
			enabled: z.boolean().nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'dnssec.enable': z
		.looseObject({
			data: z.looseObject({
				enabled: z.boolean().nullish(),
				active: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'dnssec.disable': z.null(),
	'delegationSigners.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				algorithm: numeric.nullish(),
				digest: z.string().nullish(),
				digest_type: numeric.nullish(),
				keytag: numeric.nullish(),
				public_key: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'delegationSigners.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				algorithm: numeric.nullish(),
				digest: z.string().nullish(),
				digest_type: numeric.nullish(),
				keytag: numeric.nullish(),
				public_key: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'delegationSigners.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			domain_id: numeric.nullish(),
			algorithm: numeric.nullish(),
			digest: z.string().nullish(),
			digest_type: numeric.nullish(),
			keytag: numeric.nullish(),
			public_key: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'delegationSigners.delete': z.null(),
	'emailForwards.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				alias_email: z.string().nullish(),
				destination_email: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'emailForwards.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				alias_email: z.string().nullish(),
				destination_email: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'emailForwards.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			domain_id: numeric.nullish(),
			alias_email: z.string().nullish(),
			destination_email: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'emailForwards.delete': z.null(),
	'pushes.initiate': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				contact_id: numeric.nullish(),
				account_id: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				accepted_at: z.string().nullable().nullish(),
			}),
		})
		.nullable(),
	'pushes.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				contact_id: numeric.nullish(),
				account_id: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				accepted_at: z.string().nullable().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'pushes.accept': z.null(),
	'pushes.reject': z.null(),
	'certificates.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				name: z.string().nullish(),
				common_name: z.string().nullish(),
				years: numeric.nullish(),
				csr: z.string().nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				alternate_names: z.array(z.string()).nullish(),
				authority_identifier: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				expires_at: z.string().nullish(),
				expires_on: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'certificates.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			domain_id: numeric.nullish(),
			name: z.string().nullish(),
			common_name: z.string().nullish(),
			years: numeric.nullish(),
			csr: z.string().nullish(),
			state: z.string().nullish(),
			auto_renew: z.boolean().nullish(),
			alternate_names: z.array(z.string()).nullish(),
			authority_identifier: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			expires_at: z.string().nullish(),
			expires_on: z.string().nullish(),
		}),
	}),
	'certificates.download': z.looseObject({
		data: z.looseObject({
			server: z.string().nullish(),
			root: z.string().nullable().nullish(),
			chain: z.array(z.string()).nullish(),
		}),
	}),
	'certificates.purchase': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				certificate_id: numeric.nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'certificates.issue': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				name: z.string().nullish(),
				common_name: z.string().nullish(),
				years: numeric.nullish(),
				csr: z.string().nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				alternate_names: z.array(z.string()).nullish(),
				authority_identifier: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				expires_at: z.string().nullish(),
				expires_on: z.string().nullish(),
			}),
		})
		.nullable(),
	'certificates.purchaseRenewal': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				old_certificate_id: numeric.nullish(),
				new_certificate_id: numeric.nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'certificates.issueRenewal': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				name: z.string().nullish(),
				common_name: z.string().nullish(),
				years: numeric.nullish(),
				csr: z.string().nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				alternate_names: z.array(z.string()).nullish(),
				authority_identifier: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				expires_at: z.string().nullish(),
				expires_on: z.string().nullish(),
			}),
		})
		.nullable(),
	'tlds.list': z.looseObject({
		data: z.array(
			z.looseObject({
				tld: z.string().nullish(),
				tld_type: numeric.nullish(),
				whois_privacy: z.boolean().nullish(),
				auto_renew_only: z.boolean().nullish(),
				idn: z.boolean().nullish(),
				minimum_registration: numeric.nullish(),
				registration_enabled: z.boolean().nullish(),
				renewal_enabled: z.boolean().nullish(),
				transfer_enabled: z.boolean().nullish(),
				dnssec_interface_type: z.string().nullish(),
				name_server_min: numeric.nullish(),
				name_server_max: numeric.nullish(),
				trustee_service_enabled: z.boolean().nullish(),
				trustee_service_required: z.boolean().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'tlds.get': z.looseObject({
		data: z.looseObject({
			tld: z.string().nullish(),
			tld_type: numeric.nullish(),
			whois_privacy: z.boolean().nullish(),
			auto_renew_only: z.boolean().nullish(),
			idn: z.boolean().nullish(),
			minimum_registration: numeric.nullish(),
			registration_enabled: z.boolean().nullish(),
			renewal_enabled: z.boolean().nullish(),
			transfer_enabled: z.boolean().nullish(),
			dnssec_interface_type: z.string().nullish(),
			name_server_min: numeric.nullish(),
			name_server_max: numeric.nullish(),
			trustee_service_enabled: z.boolean().nullish(),
			trustee_service_required: z.boolean().nullish(),
		}),
	}),
	'tlds.getExtendedAttributes': z.looseObject({
		data: z.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				required: z.boolean().nullish(),
				options: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							value: z.string().nullish(),
							description: z.string().nullish(),
						}),
					)
					.nullish(),
				title: z.string().nullish(),
			}),
		),
	}),
	'registrar.checkAvailability': z.looseObject({
		data: z.looseObject({
			domain: z.string().nullish(),
			available: z.boolean().nullish(),
			premium: z.boolean().nullish(),
			trustee: z.boolean().nullish(),
		}),
	}),
	'registrar.prices': z.looseObject({
		data: z.looseObject({
			domain: z.string().nullish(),
			premium: z.boolean().nullish(),
			registration_price: numeric.nullish(),
			renewal_price: numeric.nullish(),
			transfer_price: numeric.nullish(),
			restore_price: numeric.nullish(),
			trustee_price: numeric.nullish(),
		}),
	}),
	'registrar.register': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				registrant_id: numeric.nullish(),
				period: numeric.nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				whois_privacy: z.boolean().nullish(),
				trustee: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.or(z.strictObject({ status: z.literal('pending') }))
		.nullable(),
	'registrar.getRegistration': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			domain_id: numeric.nullish(),
			registrant_id: numeric.nullish(),
			period: numeric.nullish(),
			state: z.string().nullish(),
			auto_renew: z.boolean().nullish(),
			whois_privacy: z.boolean().nullish(),
			trustee: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'registrar.transfer': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				registrant_id: numeric.nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				whois_privacy: z.boolean().nullish(),
				trustee: z.boolean().nullish(),
				status_description: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.or(z.strictObject({ status: z.literal('pending') }))
		.nullable(),
	'registrar.getTransfer': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			domain_id: numeric.nullish(),
			registrant_id: numeric.nullish(),
			state: z.string().nullish(),
			auto_renew: z.boolean().nullish(),
			whois_privacy: z.boolean().nullish(),
			trustee: z.boolean().nullish(),
			status_description: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'registrar.cancelTransfer': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				registrant_id: numeric.nullish(),
				state: z.string().nullish(),
				auto_renew: z.boolean().nullish(),
				whois_privacy: z.boolean().nullish(),
				trustee: z.boolean().nullish(),
				status_description: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'registrar.renew': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				period: numeric.nullish(),
				state: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.or(z.strictObject({ status: z.literal('pending') }))
		.nullable(),
	'registrar.getRenewal': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			domain_id: numeric.nullish(),
			period: numeric.nullish(),
			state: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'registrar.restore': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				state: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.or(z.strictObject({ status: z.literal('pending') }))
		.nullable(),
	'registrar.getRestore': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			domain_id: numeric.nullish(),
			state: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'registrar.authorizeTransferOut': z.null(),
	'delegation.get': z.looseObject({ data: z.array(z.string()) }),
	'delegation.change': z.looseObject({ data: z.array(z.string()) }).nullable(),
	'delegation.changeToVanity': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric.nullish(),
					name: z.string().nullish(),
					ipv4: z.string().nullish(),
					ipv6: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		})
		.nullable(),
	'delegation.changeFromVanity': z.null(),
	'transferLock.get': z.looseObject({
		data: z.looseObject({ enabled: z.boolean().nullish() }),
	}),
	'transferLock.enable': z
		.looseObject({ data: z.looseObject({ enabled: z.boolean().nullish() }) })
		.nullable(),
	'transferLock.disable': z
		.looseObject({ data: z.looseObject({ enabled: z.boolean().nullish() }) })
		.nullable(),
	'autoRenewal.enable': z.null(),
	'autoRenewal.disable': z.null(),
	'whoisPrivacy.enable': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				enabled: z.boolean().nullish(),
				expires_on: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'whoisPrivacy.disable': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				domain_id: numeric.nullish(),
				enabled: z.boolean().nullish(),
				expires_on: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'primaryServers.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				ip: z.string().nullish(),
				port: numeric.nullish(),
				linked_secondary_zones: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'primaryServers.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				ip: z.string().nullish(),
				port: numeric.nullish(),
				linked_secondary_zones: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'primaryServers.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			account_id: numeric.nullish(),
			name: z.string().nullish(),
			ip: z.string().nullish(),
			port: numeric.nullish(),
			linked_secondary_zones: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'primaryServers.remove': z.null(),
	'primaryServers.link': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				ip: z.string().nullish(),
				port: numeric.nullish(),
				linked_secondary_zones: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'primaryServers.unlink': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				ip: z.string().nullish(),
				port: numeric.nullish(),
				linked_secondary_zones: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'zones.createSecondary': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				reverse: z.boolean().nullish(),
				secondary: z.boolean().nullish(),
				last_transferred_at: z.string().nullable().nullish(),
				active: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				records_count: numeric.nullish(),
				records_limit: numeric.nullish(),
				records_overage: numeric.nullish(),
			}),
		})
		.nullable(),
	'zones.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				reverse: z.boolean().nullish(),
				secondary: z.boolean().nullish(),
				last_transferred_at: z.string().nullable().nullish(),
				active: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				records_count: numeric.nullish(),
				records_limit: numeric.nullish(),
				records_overage: numeric.nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'zones.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			account_id: numeric.nullish(),
			name: z.string().nullish(),
			reverse: z.boolean().nullish(),
			secondary: z.boolean().nullish(),
			last_transferred_at: z.string().nullable().nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			records_count: numeric.nullish(),
			records_limit: numeric.nullish(),
			records_overage: numeric.nullish(),
		}),
	}),
	'zones.getFile': z.looseObject({
		data: z.looseObject({ zone: z.string().nullish() }),
	}),
	'zones.checkDistribution': z.looseObject({
		data: z.looseObject({ distributed: z.boolean().nullish() }),
	}),
	'zones.updateNameServers': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric.nullish(),
					zone_id: numeric.nullish(),
					parent_id: numeric.nullable().nullish(),
					name: z.string().nullish(),
					content: z.string().nullish(),
					ttl: numeric.nullish(),
					priority: numeric.nullable().nullish(),
					type: z.string().nullish(),
					regions: z.array(z.string()).nullish(),
					system_record: z.boolean().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		})
		.nullable(),
	'records.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				zone_id: numeric.nullish(),
				parent_id: numeric.nullable().nullish(),
				name: z.string().nullish(),
				content: z.string().nullish(),
				ttl: numeric.nullish(),
				priority: numeric.nullable().nullish(),
				type: z.string().nullish(),
				regions: z.array(z.string()).nullish(),
				system_record: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'records.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				zone_id: numeric.nullish(),
				parent_id: numeric.nullable().nullish(),
				name: z.string().nullish(),
				content: z.string().nullish(),
				ttl: numeric.nullish(),
				priority: numeric.nullable().nullish(),
				type: z.string().nullish(),
				regions: z.array(z.string()).nullish(),
				system_record: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'records.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			zone_id: numeric.nullish(),
			parent_id: numeric.nullable().nullish(),
			name: z.string().nullish(),
			content: z.string().nullish(),
			ttl: numeric.nullish(),
			priority: numeric.nullable().nullish(),
			type: z.string().nullish(),
			regions: z.array(z.string()).nullish(),
			system_record: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'records.update': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				zone_id: numeric.nullish(),
				parent_id: numeric.nullable().nullish(),
				name: z.string().nullish(),
				content: z.string().nullish(),
				ttl: numeric.nullish(),
				priority: numeric.nullable().nullish(),
				type: z.string().nullish(),
				regions: z.array(z.string()).nullish(),
				system_record: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'records.delete': z.null(),
	'records.batchChange': z
		.looseObject({
			data: z.looseObject({
				creates: z
					.array(
						z.looseObject({
							id: numeric.nullish(),
							zone_id: numeric.nullish(),
							parent_id: numeric.nullable().nullish(),
							name: z.string().nullish(),
							content: z.string().nullish(),
							ttl: numeric.nullish(),
							priority: numeric.nullable().nullish(),
							type: z.string().nullish(),
							regions: z.array(z.string()).nullish(),
							system_record: z.boolean().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					)
					.nullish(),
				updates: z
					.array(
						z.looseObject({
							id: numeric.nullish(),
							zone_id: numeric.nullish(),
							parent_id: numeric.nullable().nullish(),
							name: z.string().nullish(),
							content: z.string().nullish(),
							ttl: numeric.nullish(),
							priority: numeric.nullable().nullish(),
							type: z.string().nullish(),
							regions: z.array(z.string()).nullish(),
							system_record: z.boolean().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					)
					.nullish(),
				deletes: z.array(z.looseObject({ id: numeric.nullish() })).nullish(),
			}),
		})
		.nullable(),
	'records.checkDistribution': z.looseObject({
		data: z.looseObject({ distributed: z.boolean().nullish() }),
	}),
	'zones.activate': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				reverse: z.boolean().nullish(),
				secondary: z.boolean().nullish(),
				last_transferred_at: z.string().nullable().nullish(),
				active: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				records_count: numeric.nullish(),
				records_limit: numeric.nullish(),
				records_overage: numeric.nullish(),
			}),
		})
		.nullable(),
	'zones.deactivate': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				reverse: z.boolean().nullish(),
				secondary: z.boolean().nullish(),
				last_transferred_at: z.string().nullable().nullish(),
				active: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				records_count: numeric.nullish(),
				records_limit: numeric.nullish(),
				records_overage: numeric.nullish(),
			}),
		})
		.nullable(),
	'contacts.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				label: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				organization_name: z.string().nullish(),
				job_title: z.string().nullish(),
				address1: z.string().nullish(),
				address2: z.string().nullish(),
				city: z.string().nullish(),
				state_province: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
				phone: z.string().nullish(),
				fax: z.string().nullish(),
				email: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'contacts.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				label: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				organization_name: z.string().nullish(),
				job_title: z.string().nullish(),
				address1: z.string().nullish(),
				address2: z.string().nullish(),
				city: z.string().nullish(),
				state_province: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
				phone: z.string().nullish(),
				fax: z.string().nullish(),
				email: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'contacts.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			account_id: numeric.nullish(),
			label: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			organization_name: z.string().nullish(),
			job_title: z.string().nullish(),
			address1: z.string().nullish(),
			address2: z.string().nullish(),
			city: z.string().nullish(),
			state_province: z.string().nullish(),
			postal_code: z.string().nullish(),
			country: z.string().nullish(),
			phone: z.string().nullish(),
			fax: z.string().nullish(),
			email: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'contacts.update': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				label: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				organization_name: z.string().nullish(),
				job_title: z.string().nullish(),
				address1: z.string().nullish(),
				address2: z.string().nullish(),
				city: z.string().nullish(),
				state_province: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
				phone: z.string().nullish(),
				fax: z.string().nullish(),
				email: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'contacts.delete': z.null(),
	'registrantChanges.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				contact_id: numeric.nullish(),
				domain_id: numeric.nullish(),
				state: z.string().nullish(),
				extended_attributes: attributes.nullish(),
				registry_owner_change: z.boolean().nullish(),
				irt_lock_lifted_by: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'registrantChanges.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				contact_id: numeric.nullish(),
				domain_id: numeric.nullish(),
				state: z.string().nullish(),
				extended_attributes: attributes.nullish(),
				registry_owner_change: z.boolean().nullish(),
				irt_lock_lifted_by: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'registrantChanges.check': z
		.looseObject({
			data: z.looseObject({
				contact_id: numeric.nullish(),
				domain_id: numeric.nullish(),
				extended_attributes: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							description: z.string().nullish(),
							required: z.boolean().nullish(),
							options: z
								.array(
									z.looseObject({
										title: z.string().nullish(),
										value: z.string().nullish(),
										description: z.string().nullish(),
									}),
								)
								.nullish(),
							title: z.string().nullish(),
						}),
					)
					.nullish(),
				registry_owner_change: z.boolean().nullish(),
			}),
		})
		.nullable(),
	'registrantChanges.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			account_id: numeric.nullish(),
			contact_id: numeric.nullish(),
			domain_id: numeric.nullish(),
			state: z.string().nullish(),
			extended_attributes: attributes.nullish(),
			registry_owner_change: z.boolean().nullish(),
			irt_lock_lifted_by: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'registrantChanges.delete': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				contact_id: numeric.nullish(),
				domain_id: numeric.nullish(),
				state: z.string().nullish(),
				extended_attributes: attributes.nullish(),
				registry_owner_change: z.boolean().nullish(),
				irt_lock_lifted_by: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'services.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				name: z.string().nullish(),
				sid: z.string().nullish(),
				description: z.string().nullish(),
				setup_description: z.string().nullable().nullish(),
				requires_setup: z.boolean().nullish(),
				default_subdomain: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				settings: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							label: z.string().nullish(),
							append: z.string().nullable().nullish(),
							description: z.string().nullish(),
							example: z.string().nullish(),
							password: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'services.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			sid: z.string().nullish(),
			description: z.string().nullish(),
			setup_description: z.string().nullable().nullish(),
			requires_setup: z.boolean().nullish(),
			default_subdomain: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			settings: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						label: z.string().nullish(),
						append: z.string().nullable().nullish(),
						description: z.string().nullish(),
						example: z.string().nullish(),
						password: z.boolean().nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'services.listApplied': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				name: z.string().nullish(),
				sid: z.string().nullish(),
				description: z.string().nullish(),
				setup_description: z.string().nullable().nullish(),
				requires_setup: z.boolean().nullish(),
				default_subdomain: z.string().nullable().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				settings: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							label: z.string().nullish(),
							append: z.string().nullable().nullish(),
							description: z.string().nullish(),
							example: z.string().nullish(),
							password: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'services.apply': z.null(),
	'services.unapply': z.null(),
	'templates.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				sid: z.string().nullish(),
				description: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'templates.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				sid: z.string().nullish(),
				description: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'templates.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			account_id: numeric.nullish(),
			name: z.string().nullish(),
			sid: z.string().nullish(),
			description: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'templates.update': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				account_id: numeric.nullish(),
				name: z.string().nullish(),
				sid: z.string().nullish(),
				description: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'templates.delete': z.null(),
	'templateRecords.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				template_id: numeric.nullish(),
				name: z.string().nullish(),
				content: z.string().nullish(),
				ttl: numeric.nullish(),
				priority: numeric.nullable().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
	'templateRecords.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				template_id: numeric.nullish(),
				name: z.string().nullish(),
				content: z.string().nullish(),
				ttl: numeric.nullish(),
				priority: numeric.nullable().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		})
		.nullable(),
	'templateRecords.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			template_id: numeric.nullish(),
			name: z.string().nullish(),
			content: z.string().nullish(),
			ttl: numeric.nullish(),
			priority: numeric.nullable().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'templateRecords.delete': z.null(),
	'templates.apply': z.null(),
	'vanity.enable': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: numeric.nullish(),
					name: z.string().nullish(),
					ipv4: z.string().nullish(),
					ipv6: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		})
		.nullable(),
	'vanity.disable': z.null(),
	'webhooks.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				url: z.string().nullish(),
				suppressed_at: z.string().nullable().nullish(),
			}),
		),
	}),
	'webhooks.create': z
		.looseObject({
			data: z.looseObject({
				id: numeric.nullish(),
				url: z.string().nullish(),
				suppressed_at: z.string().nullable().nullish(),
			}),
		})
		.nullable(),
	'webhooks.get': z.looseObject({
		data: z.looseObject({
			id: numeric.nullish(),
			url: z.string().nullish(),
			suppressed_at: z.string().nullable().nullish(),
		}),
	}),
	'webhooks.delete': z.null(),
	'analytics.query': z.looseObject({
		data: z.looseObject({
			rows: z.array(z.array(z.union([numeric, z.string()]))).nullish(),
			headers: z.array(z.string()).nullish(),
		}),
		query: z
			.looseObject({
				account_id: numeric.nullish(),
				start_date: z.string().nullable().nullish(),
				end_date: z.string().nullable().nullish(),
				sort: z.string().nullish(),
				groupings: z.string().nullable().nullish(),
				page: numeric.nullish(),
				per_page: numeric.nullish(),
			})
			.nullish(),
		pagination: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total_entries: numeric.nullish(),
				total_pages: numeric.nullish(),
			})
			.nullish(),
	}),
};
