// https://github.com/hostinger/api/blob/main/openapi.json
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

export const hostingerEndpointInputSchemas = {
	'billing.billingCreatePurchaseOrderV1': z.strictObject({
		body: z.strictObject({
			payment_method_id: z.number().int().optional(),
			items: z.array(
				z.strictObject({
					item_id: z.string(),
					quantity: z.number().int().optional(),
					metadata: z
						.strictObject({ domain: z.string().optional() })
						.optional(),
				}),
			),
			coupons: z.array(z.json()).optional(),
		}),
	}),
	'billing.billingClaimPromotionV1': z.strictObject({ promotionCode: pathId }),
	'billing.billingGetClaimablePromotionListV1': z.strictObject({}),
	'dns.dNSCheckDNSRecordPropagationV1': z.strictObject({
		domain: pathId,
		type: pathId,
	}),
	'dns.dNSGetDNSSnapshotV1': z.strictObject({
		domain: pathId,
		snapshotId: z.number().int().positive(),
	}),
	'dns.dNSGetDNSSnapshotListV1': z.strictObject({ domain: pathId }),
	'dns.dNSRestoreDNSSnapshotV1': z.strictObject({
		domain: pathId,
		snapshotId: z.number().int().positive(),
	}),
	'dns.dNSGetDNSRecordsV1': z.strictObject({ domain: pathId }),
	'dns.dNSDeleteDNSRecordsV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			filters: z.array(
				z.strictObject({
					name: z.string(),
					type: z.enum([
						'A',
						'AAAA',
						'CNAME',
						'ALIAS',
						'MX',
						'TXT',
						'NS',
						'SOA',
						'SRV',
						'CAA',
					]),
					content: z.string().optional(),
				}),
			),
		}),
	}),
	'dns.dNSAddDNSRecordV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			name: z.string(),
			type: z.enum([
				'A',
				'AAAA',
				'CNAME',
				'ALIAS',
				'MX',
				'TXT',
				'NS',
				'SOA',
				'SRV',
				'CAA',
			]),
			content: z.string(),
			ttl: z.number().int().optional(),
		}),
	}),
	'dns.dNSUpdateOneDNSRecordV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			name: z.string(),
			type: z.enum([
				'A',
				'AAAA',
				'CNAME',
				'ALIAS',
				'MX',
				'TXT',
				'NS',
				'SOA',
				'SRV',
				'CAA',
			]),
			content: z.string(),
			new_content: z.string(),
			ttl: z.number().int().optional(),
		}),
	}),
	'dns.dNSResetDNSRecordsV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			sync: z.boolean().optional(),
			reset_email_records: z.boolean().optional(),
			whitelisted_record_types: z.array(z.string()).optional(),
		}),
	}),
	'dns.dNSValidateDNSRecordsV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			overwrite: z.boolean().optional(),
			zone: z.array(
				z.strictObject({
					name: z.string(),
					records: z.array(z.strictObject({ content: z.string() })),
					ttl: z.number().int().optional(),
					type: z.enum([
						'A',
						'AAAA',
						'CNAME',
						'ALIAS',
						'MX',
						'TXT',
						'NS',
						'SOA',
						'SRV',
						'CAA',
					]),
				}),
			),
		}),
	}),
	'domains.domainsSuggestDomainNamesFromADomainV1': z.strictObject({
		body: z.strictObject({ domain: z.string(), limit: z.number().int() }),
	}),
	'domains.domainsCheckDomainAvailabilityV1': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			tlds: z.array(z.string()),
			with_alternatives: z.boolean().optional(),
		}),
	}),
	'domains.domainsDeleteDomainFolderV1': z.strictObject({
		folderId: z.number().int().positive(),
	}),
	'domains.domainsUpdateDomainFolderV1': z.strictObject({
		folderId: z.number().int().positive(),
		body: z.strictObject({
			name: z.string().optional(),
			sort_order: z.number().int().optional(),
		}),
	}),
	'domains.domainsAddDomainsToFolderV1': z.strictObject({
		folderId: z.number().int().positive(),
		body: z.strictObject({ domains: z.array(z.string()) }),
	}),
	'domains.domainsRemoveDomainsFromFolderV1': z.strictObject({
		folderId: z.number().int().positive(),
		body: z.strictObject({ domains: z.array(z.string()) }),
	}),
	'domains.domainsGetDomainFolderListV1': z.strictObject({}),
	'domains.domainsCreateDomainFolderV1': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			sort_order: z.number().int().optional(),
		}),
	}),
	'domains.domainsGetDomainForwardingV1': z.strictObject({ domain: pathId }),
	'domains.domainsUpdateDomainForwardingV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			redirect_type: z.enum(['301', '302']),
			redirect_url: z.string(),
		}),
	}),
	'domains.domainsDeleteDomainForwardingV1': z.strictObject({ domain: pathId }),
	'domains.domainsCreateDomainForwardingV1': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			redirect_type: z.enum(['301', '302']),
			redirect_url: z.string(),
		}),
	}),
	'domains.domainsGetPendingIRTPVerificationV1': z.strictObject({
		domain: pathId,
	}),
	'domains.domainsCancelPendingIRTPVerificationV1': z.strictObject({
		domain: pathId,
	}),
	'domains.domainsGetIncomingDomainMoveV1': z.strictObject({
		domain: pathId,
		force_sync: z.boolean().optional(),
	}),
	'domains.domainsAcceptIncomingDomainMoveV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			domain_contacts: z.strictObject({
				owner_id: z.number().int(),
				admin_id: z.number().int(),
				billing_id: z.number().int(),
				tech_id: z.number().int(),
			}),
		}),
	}),
	'domains.domainsRejectIncomingDomainMoveV1': z.strictObject({
		domain: pathId,
	}),
	'domains.domainsGetIncomingDomainMoveListV1': z.strictObject({}),
	'domains.domainsGetOutgoingDomainMoveV1': z.strictObject({ domain: pathId }),
	'domains.domainsStartOutgoingDomainMoveV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({ new_customer_email: z.string() }),
	}),
	'domains.domainsCancelOutgoingDomainMoveV1': z.strictObject({
		domain: pathId,
	}),
	'domains.domainsGetOutgoingDomainMoveListV1': z.strictObject({}),
	'domains.domainsClaimFreeDomainV1': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			domain_contacts: z
				.strictObject({
					owner_id: z.number().int().optional(),
					admin_id: z.number().int().optional(),
					billing_id: z.number().int().optional(),
					tech_id: z.number().int().optional(),
				})
				.optional(),
			additional_details: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'domains.domainsEnableDomainLockV1': z.strictObject({ domain: pathId }),
	'domains.domainsDisableDomainLockV1': z.strictObject({ domain: pathId }),
	'domains.domainsGetDomainDetailsV1': z.strictObject({ domain: pathId }),
	'domains.domainsGetDomainListV1': z.strictObject({}),
	'domains.domainsPurchaseNewDomainV1': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			item_id: z.string(),
			payment_method_id: z.number().int().optional(),
			domain_contacts: z
				.strictObject({
					owner_id: z.number().int().optional(),
					admin_id: z.number().int().optional(),
					billing_id: z.number().int().optional(),
					tech_id: z.number().int().optional(),
				})
				.optional(),
			additional_details: z.record(z.string(), z.json()).optional(),
			coupons: z.array(z.json()).optional(),
		}),
	}),
	'domains.domainsEnablePrivacyProtectionV1': z.strictObject({
		domain: pathId,
	}),
	'domains.domainsDisablePrivacyProtectionV1': z.strictObject({
		domain: pathId,
	}),
	'domains.domainsGetDomainRenewalInformationV1': z.strictObject({
		domain: pathId,
	}),
	'domains.domainsCompleteDomainSetupV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			domain_contacts: z
				.strictObject({
					owner_id: z.number().int().optional(),
					admin_id: z.number().int().optional(),
					billing_id: z.number().int().optional(),
					tech_id: z.number().int().optional(),
				})
				.optional(),
			additional_details: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'domains.domainsUpdateDomainNameserversV1': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			ns1: z.string(),
			ns2: z.string(),
			ns3: z.string().optional(),
			ns4: z.string().optional(),
		}),
	}),
	'domains.domainsChangeWHOISProfileForDomainV1': z.strictObject({
		body: z.strictObject({
			new_whois_id: z.number().int(),
			domain: z.string(),
			change_for: z.array(z.enum(['owner', 'admin', 'billing', 'tech'])),
		}),
	}),
	'domains.domainsSetWHOISProfileAsDefaultV1': z.strictObject({
		whoisId: z.number().int().positive(),
	}),
	'domains.domainsUnsetDefaultWHOISProfileV1': z.strictObject({
		whoisId: z.number().int().positive(),
	}),
	'domains.domainsGetWHOISProfileV1': z.strictObject({
		whoisId: z.number().int().positive(),
	}),
	'domains.domainsDeleteWHOISProfileV1': z.strictObject({
		whoisId: z.number().int().positive(),
	}),
	'domains.domainsGetWHOISProfileListV1': z.strictObject({
		tld: z.string().optional(),
	}),
	'domains.domainsCreateWHOISProfileV1': z.strictObject({
		body: z.strictObject({
			tld: z.string(),
			country: z.string(),
			entity_type: z.enum(['individual', 'organization']),
			tld_details: z.record(z.string(), z.json()).optional(),
			whois_details: z.record(z.string(), z.json()),
		}),
	}),
	'domains.domainsGetWHOISProfileUsageV1': z.strictObject({
		whoisId: z.number().int().positive(),
	}),
	'vps.vPSGetDataCenterListV1': z.strictObject({}),
	'vps.vPSActivateFirewallV1': z.strictObject({
		firewallId: z.number().int().positive(),
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSDeactivateFirewallV1': z.strictObject({
		firewallId: z.number().int().positive(),
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSGetFirewallDetailsV1': z.strictObject({
		firewallId: z.number().int().positive(),
	}),
	'vps.vPSDeleteFirewallV1': z.strictObject({
		firewallId: z.number().int().positive(),
	}),
	'vps.vPSGetFirewallListV1': z.strictObject({
		page: z.number().int().optional(),
	}),
	'vps.vPSCreateNewFirewallV1': z.strictObject({
		body: z.strictObject({ name: z.string() }),
	}),
	'vps.vPSUpdateFirewallRuleV1': z.strictObject({
		firewallId: z.number().int().positive(),
		ruleId: z.number().int().positive(),
		body: z.strictObject({
			protocol: z.enum([
				'TCP',
				'UDP',
				'ICMP',
				'GRE',
				'any',
				'ESP',
				'AH',
				'ICMPv6',
				'SSH',
				'HTTP',
				'HTTPS',
				'MySQL',
				'PostgreSQL',
			]),
			port: z.string(),
			source: z.enum(['any', 'custom']),
			source_detail: z.string(),
		}),
	}),
	'vps.vPSDeleteFirewallRuleV1': z.strictObject({
		firewallId: z.number().int().positive(),
		ruleId: z.number().int().positive(),
	}),
	'vps.vPSReplaceAllFirewallRulesInGroupV1': z.strictObject({
		firewallId: z.number().int().positive(),
		body: z.strictObject({
			rules: z.array(
				z.strictObject({
					protocol: z.enum([
						'TCP',
						'UDP',
						'ICMP',
						'GRE',
						'any',
						'ESP',
						'AH',
						'ICMPv6',
						'SSH',
						'HTTP',
						'HTTPS',
						'MySQL',
						'PostgreSQL',
					]),
					port: z.string(),
					source: z.enum(['any', 'custom']),
					source_detail: z.string(),
				}),
			),
			sync: z.boolean().optional(),
		}),
	}),
	'vps.vPSCreateFirewallRuleV1': z.strictObject({
		firewallId: z.number().int().positive(),
		body: z.strictObject({
			protocol: z.enum([
				'TCP',
				'UDP',
				'ICMP',
				'GRE',
				'any',
				'ESP',
				'AH',
				'ICMPv6',
				'SSH',
				'HTTP',
				'HTTPS',
				'MySQL',
				'PostgreSQL',
			]),
			port: z.string(),
			source: z.enum(['any', 'custom']),
			source_detail: z.string(),
		}),
	}),
	'vps.vPSSyncFirewallToAllAssignedVMsV1': z.strictObject({
		firewallId: z.number().int().positive(),
	}),
	'vps.vPSGetTemplateDetailsV1': z.strictObject({
		templateId: z.number().int().positive(),
	}),
	'vps.vPSGetTemplatesV1': z.strictObject({}),
	'vps.vPSGetActionDetailsV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		actionId: z.number().int().positive(),
	}),
	'vps.vPSGetActionsV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		page: z.number().int().optional(),
	}),
	'vps.vPSGetOngoingActionV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSDeleteBackupV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		backupId: z.number().int().positive(),
	}),
	'vps.vPSGetBackupsV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		page: z.number().int().optional(),
	}),
	'vps.vPSRestoreBackupV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		backupId: z.number().int().positive(),
	}),
	'vps.vPSRemoveCPULimitV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSGetCPUUsageProcessSnapshotsV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSSetHostnameV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		body: z.strictObject({ hostname: z.string() }),
	}),
	'vps.vPSResetHostnameV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSGetVirtualMachineDetailsV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.list': z.strictObject({}),
	'vps.vPSPurchaseNewVirtualMachineV1': z.strictObject({
		body: z.strictObject({
			item_id: z.string(),
			payment_method_id: z.number().int().optional(),
			setup: z.strictObject({
				template_id: z.number().int(),
				data_center_id: z.number().int(),
				post_install_script_id: z.number().int().optional(),
				password: z.string().optional(),
				hostname: z.string().optional(),
				install_monarx: z.boolean().optional(),
				enable_backups: z.boolean().optional(),
				ns1: z.string().optional(),
				ns2: z.string().optional(),
				public_key: z
					.strictObject({
						name: z.string().optional(),
						key: z.string().optional(),
					})
					.optional(),
				ssh_keys: z.array(z.string()).optional(),
			}),
			coupons: z.array(z.json()).optional(),
		}),
	}),
	'vps.vPSGetScanMetricsV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSInstallMonarxV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSUninstallMonarxV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSSetNameserversV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		body: z.strictObject({
			ns1: z.string(),
			ns2: z.string().optional(),
			ns3: z.string().optional(),
		}),
	}),
	'vps.vPSCreatePTRRecordV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		ipAddressId: z.number().int().positive(),
		body: z.strictObject({ domain: z.string() }),
	}),
	'vps.vPSDeletePTRRecordV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		ipAddressId: z.number().int().positive(),
	}),
	'vps.vPSRecreateVirtualMachineV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		body: z.strictObject({
			template_id: z.number().int(),
			password: z.string().optional(),
			panel_password: z.string().optional(),
			post_install_script_id: z.number().int().optional(),
			ssh_keys: z.array(z.string()).optional(),
		}),
	}),
	'vps.vPSRestartVirtualMachineV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSSetupPurchasedVirtualMachineV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		body: z.strictObject({
			template_id: z.number().int(),
			data_center_id: z.number().int(),
			post_install_script_id: z.number().int().optional(),
			password: z.string().optional(),
			hostname: z.string().optional(),
			install_monarx: z.boolean().optional(),
			enable_backups: z.boolean().optional(),
			ns1: z.string().optional(),
			ns2: z.string().optional(),
			public_key: z
				.strictObject({
					name: z.string().optional(),
					key: z.string().optional(),
				})
				.optional(),
			ssh_keys: z.array(z.string()).optional(),
		}),
	}),
	'vps.vPSGetSnapshotV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSCreateSnapshotV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSDeleteSnapshotV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSRestoreSnapshotV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSStartVirtualMachineV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSStopVirtualMachineV1': z.strictObject({
		virtualMachineId: z.number().int().positive(),
	}),
	'vps.vPSGetMetricsV2': z.strictObject({
		virtualMachineId: z.number().int().positive(),
		period: z.enum(['daily', 'weekly', 'monthly', '6months']),
	}),
};
export const hostingerEndpointOutputSchemas = {
	'billing.billingCreatePurchaseOrderV1': z.looseObject({
		id: numeric.nullish(),
		subscription_id: z.string().nullish(),
		status: z.string(),
		currency: z.string().nullish(),
		subtotal: numeric.nullish(),
		total: numeric.nullish(),
		billing_address: z
			.looseObject({
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				company: z.string().nullish(),
				address_1: z.string().nullish(),
				address_2: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				zip: z.string().nullish(),
				country: z.string().nullish(),
				phone: z.string().nullish(),
				email: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'billing.billingClaimPromotionV1': z.looseObject({
		id: z.string().nullish(),
		name: z.string().nullish(),
		status: z.string(),
		billing_period: numeric.nullish(),
		billing_period_unit: z.string().nullish(),
		currency_code: z.string().nullish(),
		total_price: numeric.nullish(),
		renewal_price: numeric.nullish(),
		trial_ends_at: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'billing.billingGetClaimablePromotionListV1': z.array(
		z.looseObject({
			code: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			item: z.looseObject({ id: z.string().nullish() }).nullish(),
			trial_type: z.string().nullish(),
			trial_duration_days: numeric.nullish(),
			expires_at: z.string().nullish(),
		}),
	),
	'dns.dNSCheckDNSRecordPropagationV1': z.looseObject({
		authoritative: z.looseObject({
			zone: z.string().nullish(),
			nameservers: z.array(z.json()).nullish(),
		}),
		vantage_points: z
			.array(z.looseObject({ ip: z.string().nullish() }))
			.nullish(),
	}),
	'dns.dNSGetDNSSnapshotV1': z.looseObject({
		id: numeric,
		reason: z.string().nullish(),
		snapshot: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
	}),
	'dns.dNSGetDNSSnapshotListV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			reason: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'dns.dNSRestoreDNSSnapshotV1': z.looseObject({ message: z.string() }),
	'dns.dNSGetDNSRecordsV1': z.array(
		z.looseObject({
			name: z.string().nullish(),
			records: z.array(z.json()).nullish(),
			ttl: numeric.nullish(),
			type: z.string().nullish(),
		}),
	),
	'dns.dNSDeleteDNSRecordsV1': z.looseObject({ message: z.string() }),
	'dns.dNSAddDNSRecordV1': z.looseObject({ message: z.string() }),
	'dns.dNSUpdateOneDNSRecordV1': z.looseObject({ message: z.string() }),
	'dns.dNSResetDNSRecordsV1': z.looseObject({ message: z.string() }),
	'dns.dNSValidateDNSRecordsV1': z.looseObject({ message: z.string() }),
	'domains.domainsSuggestDomainNamesFromADomainV1': z.array(z.string()),
	'domains.domainsCheckDomainAvailabilityV1': z.array(
		z.looseObject({
			domain: z.string().nullish(),
			is_available: z.boolean().nullish(),
			is_alternative: z.boolean().nullish(),
			is_premium: z.boolean().nullish(),
			restriction: z.string().nullish(),
		}),
	),
	'domains.domainsDeleteDomainFolderV1': z.looseObject({ message: z.string() }),
	'domains.domainsUpdateDomainFolderV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		sort_order: numeric.nullish(),
		domains_count: numeric.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsAddDomainsToFolderV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		sort_order: numeric.nullish(),
		domains_count: numeric.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsRemoveDomainsFromFolderV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		sort_order: numeric.nullish(),
		domains_count: numeric.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsGetDomainFolderListV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			sort_order: numeric.nullish(),
			domains_count: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'domains.domainsCreateDomainFolderV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		sort_order: numeric.nullish(),
		domains_count: numeric.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsGetDomainForwardingV1': z.looseObject({
		domain: z.string().nullish(),
		redirect_type: z.string().nullish(),
		redirect_url: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsUpdateDomainForwardingV1': z.looseObject({
		domain: z.string().nullish(),
		redirect_type: z.string().nullish(),
		redirect_url: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsDeleteDomainForwardingV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsCreateDomainForwardingV1': z.looseObject({
		domain: z.string().nullish(),
		redirect_type: z.string().nullish(),
		redirect_url: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsGetPendingIRTPVerificationV1': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		old_confirmed_at: z.string().nullish(),
		new_confirmed_at: z.string().nullish(),
		old_whois_profile_email: z.string().nullish(),
		new_whois_profile_email: z.string().nullish(),
		expires_at: z.string().nullish(),
	}),
	'domains.domainsCancelPendingIRTPVerificationV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsGetIncomingDomainMoveV1': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsAcceptIncomingDomainMoveV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsRejectIncomingDomainMoveV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsGetIncomingDomainMoveListV1': z.array(
		z.looseObject({
			domain: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'domains.domainsGetOutgoingDomainMoveV1': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsStartOutgoingDomainMoveV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsCancelOutgoingDomainMoveV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsGetOutgoingDomainMoveListV1': z.array(
		z.looseObject({
			domain: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'domains.domainsClaimFreeDomainV1': z.looseObject({
		domain: z.string().nullable(),
		status: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'domains.domainsEnableDomainLockV1': z.looseObject({ message: z.string() }),
	'domains.domainsDisableDomainLockV1': z.looseObject({ message: z.string() }),
	'domains.domainsGetDomainDetailsV1': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		message: z.string().nullish(),
		is_privacy_protection_allowed: z.boolean().nullish(),
		is_privacy_protected: z.boolean().nullish(),
		is_lockable: z.boolean().nullish(),
		is_locked: z.boolean().nullish(),
		name_servers: z
			.looseObject({ ns1: z.string().nullish(), ns2: z.string().nullish() })
			.nullish(),
		child_name_servers: z.array(z.array(z.string())).nullish(),
		domain_contacts: z
			.looseObject({
				admin_id: numeric.nullish(),
				owner_id: numeric.nullish(),
				billing_id: numeric.nullish(),
				tech_id: numeric.nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		'60_days_lock_expires_at': z.string().nullish(),
		registered_at: z.string().nullish(),
		expires_at: z.string().nullish(),
		contact_verification: z.looseObject({}).nullish(),
	}),
	'domains.domainsGetDomainListV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			domain: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			expires_at: z.string().nullish(),
			verification: z.json().nullish(),
			folders: z.array(z.json()).nullish(),
		}),
	),
	'domains.domainsPurchaseNewDomainV1': z.looseObject({
		id: numeric.nullish(),
		subscription_id: z.string().nullish(),
		status: z.string(),
		currency: z.string().nullish(),
		subtotal: numeric.nullish(),
		total: numeric.nullish(),
		billing_address: z
			.looseObject({
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				company: z.string().nullish(),
				address_1: z.string().nullish(),
				address_2: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				zip: z.string().nullish(),
				country: z.string().nullish(),
				phone: z.string().nullish(),
				email: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsEnablePrivacyProtectionV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsDisablePrivacyProtectionV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsGetDomainRenewalInformationV1': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		expires_at: z.string().nullish(),
		is_grace_period: z.boolean().nullish(),
		grace_period_ends_at: z.string().nullish(),
		is_redemption_period: z.boolean().nullish(),
		redemption_period_ends_at: z.string().nullish(),
		is_renewable: z.boolean().nullish(),
	}),
	'domains.domainsCompleteDomainSetupV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsUpdateDomainNameserversV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsChangeWHOISProfileForDomainV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsSetWHOISProfileAsDefaultV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsUnsetDefaultWHOISProfileV1': z.looseObject({
		message: z.string(),
	}),
	'domains.domainsGetWHOISProfileV1': z.looseObject({
		id: numeric,
		tld: z.string().nullish(),
		country: z.string().nullish(),
		entity_type: z.string().nullish(),
		is_default: z.boolean().nullish(),
		whois_details: z.record(z.string(), z.json()).nullish(),
		tld_details: z.record(z.string(), z.json()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsDeleteWHOISProfileV1': z.looseObject({ message: z.string() }),
	'domains.domainsGetWHOISProfileListV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			tld: z.string().nullish(),
			country: z.string().nullish(),
			entity_type: z.string().nullish(),
			is_default: z.boolean().nullish(),
			whois_details: z.record(z.string(), z.json()).nullish(),
			tld_details: z.record(z.string(), z.json()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'domains.domainsCreateWHOISProfileV1': z.looseObject({
		id: numeric,
		tld: z.string().nullish(),
		country: z.string().nullish(),
		entity_type: z.string().nullish(),
		is_default: z.boolean().nullish(),
		whois_details: z.record(z.string(), z.json()).nullish(),
		tld_details: z.record(z.string(), z.json()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.domainsGetWHOISProfileUsageV1': z.array(z.string()),
	'vps.vPSGetDataCenterListV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			location: z.string().nullish(),
			city: z.string().nullish(),
			continent: z.string().nullish(),
		}),
	),
	'vps.vPSActivateFirewallV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSDeactivateFirewallV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSGetFirewallDetailsV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		is_synced: z.boolean().nullish(),
		rules: z.array(z.looseObject({ id: numeric.nullish() })).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSDeleteFirewallV1': z.looseObject({ message: z.string() }),
	'vps.vPSGetFirewallListV1': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total: numeric.nullish(),
			})
			.nullish(),
	}),
	'vps.vPSCreateNewFirewallV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		is_synced: z.boolean().nullish(),
		rules: z.array(z.looseObject({ id: numeric.nullish() })).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSUpdateFirewallRuleV1': z.looseObject({
		id: numeric,
		action: z.string().nullish(),
		protocol: z.string().nullish(),
		port: z.string().nullish(),
		source: z.string().nullish(),
		source_detail: z.string().nullish(),
	}),
	'vps.vPSDeleteFirewallRuleV1': z.looseObject({ message: z.string() }),
	'vps.vPSReplaceAllFirewallRulesInGroupV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		is_synced: z.boolean().nullish(),
		rules: z.array(z.looseObject({ id: numeric.nullish() })).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSCreateFirewallRuleV1': z.looseObject({
		id: numeric,
		action: z.string().nullish(),
		protocol: z.string().nullish(),
		port: z.string().nullish(),
		source: z.string().nullish(),
		source_detail: z.string().nullish(),
	}),
	'vps.vPSSyncFirewallToAllAssignedVMsV1': z.looseObject({
		message: z.string(),
	}),
	'vps.vPSGetTemplateDetailsV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		description: z.string().nullish(),
		documentation: z.string().nullish(),
	}),
	'vps.vPSGetTemplatesV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			documentation: z.string().nullish(),
		}),
	),
	'vps.vPSGetActionDetailsV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSGetActionsV1': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				name: z.string().nullish(),
				state: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total: numeric.nullish(),
			})
			.nullish(),
	}),
	'vps.vPSGetOngoingActionV1': z.looseObject({
		data: z.looseObject({ name: z.string().nullish() }).nullable(),
		actions_lock: z.string().nullish(),
	}),
	'vps.vPSDeleteBackupV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSGetBackupsV1': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				created_at: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total: numeric.nullish(),
			})
			.nullish(),
	}),
	'vps.vPSRestoreBackupV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSRemoveCPULimitV1': z.looseObject({ message: z.string() }),
	'vps.vPSGetCPUUsageProcessSnapshotsV1': z.array(
		z.looseObject({
			command: z.string().nullish(),
			percentage: numeric.nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'vps.vPSSetHostnameV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSResetHostnameV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSGetVirtualMachineDetailsV1': z.looseObject({
		id: numeric,
		firewall_group_id: numeric.nullish(),
		subscription_id: z.string().nullish(),
		data_center_id: numeric.nullish(),
		plan: z.string().nullish(),
		hostname: z.string().nullish(),
		state: z.string().nullish(),
		actions_lock: z.string().nullish(),
		cpus: numeric.nullish(),
		memory: numeric.nullish(),
		disk: numeric.nullish(),
		bandwidth: numeric.nullish(),
		ns1: z.string().nullish(),
		ns2: z.string().nullish(),
		ipv4: z.array(z.json()).nullish(),
		ipv6: z.array(z.json()).nullish(),
		template: z
			.looseObject({ id: numeric.nullish(), name: z.string().nullish() })
			.nullish(),
		created_at: z.string().nullish(),
	}),
	'vps.list': z.array(
		z.looseObject({
			id: numeric.nullish(),
			firewall_group_id: numeric.nullish(),
			subscription_id: z.string().nullish(),
			data_center_id: numeric.nullish(),
			plan: z.string().nullish(),
			hostname: z.string().nullish(),
			state: z.string().nullish(),
			actions_lock: z.string().nullish(),
			cpus: numeric.nullish(),
			memory: numeric.nullish(),
			disk: numeric.nullish(),
			bandwidth: numeric.nullish(),
			ns1: z.string().nullish(),
			ns2: z.string().nullish(),
			ipv4: z.json().nullish(),
			ipv6: z.json().nullish(),
			template: z.json().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'vps.vPSPurchaseNewVirtualMachineV1': z.looseObject({
		order: z.looseObject({
			id: numeric.nullish(),
			subscription_id: z.string().nullish(),
			status: z.string().nullish(),
			currency: z.string().nullish(),
			subtotal: numeric.nullish(),
			total: numeric.nullish(),
			billing_address: z.looseObject({ state: z.string().nullish() }).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		virtual_machine: z
			.looseObject({
				id: numeric.nullish(),
				firewall_group_id: numeric.nullish(),
				subscription_id: z.string().nullish(),
				data_center_id: numeric.nullish(),
				plan: z.string().nullish(),
				hostname: z.string().nullish(),
				state: z.string().nullish(),
				actions_lock: z.string().nullish(),
				cpus: numeric.nullish(),
				memory: numeric.nullish(),
				disk: numeric.nullish(),
				bandwidth: numeric.nullish(),
				ns1: z.string().nullish(),
				ns2: z.string().nullish(),
				ipv4: z.json().nullish(),
				ipv6: z.json().nullish(),
				template: z.json().nullish(),
				created_at: z.string().nullish(),
			})
			.nullish(),
	}),
	'vps.vPSGetScanMetricsV1': z.looseObject({
		records: numeric.nullish(),
		malicious: numeric.nullish(),
		compromised: numeric.nullish(),
		scanned_files: numeric.nullish(),
		scan_started_at: z.string().nullish(),
		scan_ended_at: z.string().nullish(),
	}),
	'vps.vPSInstallMonarxV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSUninstallMonarxV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSSetNameserversV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSCreatePTRRecordV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSDeletePTRRecordV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSRecreateVirtualMachineV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSRestartVirtualMachineV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSSetupPurchasedVirtualMachineV1': z.looseObject({
		id: numeric,
		firewall_group_id: numeric.nullish(),
		subscription_id: z.string().nullish(),
		data_center_id: numeric.nullish(),
		plan: z.string().nullish(),
		hostname: z.string().nullish(),
		state: z.string().nullish(),
		actions_lock: z.string().nullish(),
		cpus: numeric.nullish(),
		memory: numeric.nullish(),
		disk: numeric.nullish(),
		bandwidth: numeric.nullish(),
		ns1: z.string().nullish(),
		ns2: z.string().nullish(),
		ipv4: z.array(z.json()).nullish(),
		ipv6: z.array(z.json()).nullish(),
		template: z
			.looseObject({ id: numeric.nullish(), name: z.string().nullish() })
			.nullish(),
		created_at: z.string().nullish(),
	}),
	'vps.vPSGetSnapshotV1': z.looseObject({
		id: numeric,
		restore_time: numeric.nullish(),
		created_at: z.string().nullish(),
		expires_at: z.string().nullish(),
	}),
	'vps.vPSCreateSnapshotV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSDeleteSnapshotV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSRestoreSnapshotV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSStartVirtualMachineV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSStopVirtualMachineV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.vPSGetMetricsV2': z.looseObject({
		period: z.string(),
		resolution: z.string().nullish(),
		points: z.array(z.looseObject({})).nullish(),
	}),
};
