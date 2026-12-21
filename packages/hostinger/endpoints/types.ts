// https://github.com/hostinger/api/blob/main/openapi.json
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

export const hostingerEndpointInputSchemas = {
	'billing.billingGetCatalogItemListV1': z.strictObject({
		category: z
			.enum(['DOMAIN', 'VPS', 'EMAIL', 'HOSTING', 'MANAGED_APPS'])
			.optional(),
		name: z.string().optional(),
	}),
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
	'billing.billingGetSubscriptionListV1': z.strictObject({}),
	'billing.billingDisableAutoRenewalV1': z.strictObject({
		subscriptionId: pathId,
	}),
	'billing.billingEnableAutoRenewalV1': z.strictObject({
		subscriptionId: pathId,
	}),
	'billing.billingRenewSubscriptionV1': z.strictObject({
		subscriptionId: pathId,
		body: z
			.strictObject({
				payment_method_id: z.number().int().optional(),
				coupons: z.array(z.json()).optional(),
			})
			.optional(),
	}),
	'billing.billingEstimateSubscriptionUpgradeV1': z.strictObject({
		subscriptionId: pathId,
		body: z.strictObject({
			item_price_id: z.string(),
			quantity: z.number().int().optional(),
			coupons: z.array(z.json()).optional(),
		}),
	}),
	'billing.billingUpgradeSubscriptionV1': z.strictObject({
		subscriptionId: pathId,
		body: z.strictObject({
			item_price_id: z.string(),
			quantity: z.number().int().optional(),
			payment_method_id: z.number().int().optional(),
			coupons: z.array(z.json()).optional(),
		}),
	}),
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
	'domains.domainsSuggestDomainNamesFromADescriptionV1': z.strictObject({
		body: z.strictObject({ description: z.string(), limit: z.number().int() }),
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
	'domains.domainsClaimFreeDomainTransferV1': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			auth_code: z.string().optional(),
			domain_contacts: z
				.strictObject({
					owner_id: z.number().int().optional(),
					admin_id: z.number().int().optional(),
					billing_id: z.number().int().optional(),
					tech_id: z.number().int().optional(),
				})
				.optional(),
			should_keep_ns: z.boolean().optional(),
		}),
	}),
	'domains.domainsGetTransferV1': z.strictObject({ domain: pathId }),
	'domains.domainsGetTransferListV1': z.strictObject({}),
	'domains.domainsStartDomainTransferV1': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			auth_code: z.string().optional(),
			domain_contacts: z
				.strictObject({
					owner_id: z.number().int().optional(),
					admin_id: z.number().int().optional(),
					billing_id: z.number().int().optional(),
					tech_id: z.number().int().optional(),
				})
				.optional(),
			should_keep_ns: z.boolean().optional(),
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
	'ecommerce.ecommerceListDiscountsV1': z.strictObject({
		store_id: pathId,
		q: z.string().optional(),
		is_disabled: z.enum(['true', 'false']).optional(),
		page: z.number().int().optional(),
	}),
	'ecommerce.ecommerceCreateADiscountV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			code: z.string(),
			name: z.string().optional(),
			type: z.enum(['percentage', 'fixed', 'free_shipping']),
			value: z.number().int(),
			allocation: z.enum(['total', 'item']).optional(),
			starts_at: z.string().optional(),
			ends_at: z.string().optional(),
			usage_limit: z.number().int().optional(),
			min_cart_value: z.number().int().optional(),
			time_zone: z.string().optional(),
		}),
	}),
	'ecommerce.ecommerceEmailInvoiceArchiveV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			from: z.string(),
			to: z.string(),
			time_zone: z.string().optional(),
		}),
	}),
	'ecommerce.ecommerceGetCustomStorefrontSetupInstructionsV1': z.strictObject(
		{},
	),
	'ecommerce.ecommerceCancelAnOrderV1': z.strictObject({
		store_id: pathId,
		order_id: pathId,
		body: z.strictObject({ notify_customer: z.boolean().optional() }),
	}),
	'ecommerce.ecommerceCreateOrderDownloadsLinkV1': z.strictObject({
		store_id: pathId,
		order_id: pathId,
	}),
	'ecommerce.ecommerceFulfilAnOrderV1': z.strictObject({
		store_id: pathId,
		order_id: pathId,
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						line_item_id: z.string(),
						quantity: z.number().int(),
					}),
				)
				.optional(),
			tracking_number: z.string().optional(),
			tracking_url: z.string().optional(),
			notify_customer: z.boolean().optional(),
		}),
	}),
	'ecommerce.ecommerceListOrderInvoicesV1': z.strictObject({
		store_id: pathId,
		order_id: pathId,
	}),
	'ecommerce.ecommerceListStoreOrdersV1': z.strictObject({
		store_id: pathId,
		status: z
			.array(
				z.enum([
					'pending',
					'completed',
					'archived',
					'canceled',
					'requires_action',
				]),
			)
			.optional(),
		payment_status: z
			.array(
				z.enum([
					'not_paid',
					'awaiting',
					'captured',
					'partially_refunded',
					'refunded',
					'canceled',
					'requires_action',
					'not_required',
				]),
			)
			.optional(),
		fulfillment_status: z
			.array(
				z.enum([
					'not_fulfilled',
					'partially_fulfilled',
					'fulfilled',
					'partially_shipped',
					'shipped',
					'partially_returned',
					'returned',
					'canceled',
					'requires_action',
				]),
			)
			.optional(),
		email: z.string().optional(),
		display_id: z.string().optional(),
		q: z.string().optional(),
		created_at_from: z.string().optional(),
		created_at_to: z.string().optional(),
		page: z.number().int().optional(),
	}),
	'ecommerce.ecommerceMarkAnOrderAsRefundedV1': z.strictObject({
		store_id: pathId,
		order_id: pathId,
		body: z.strictObject({ amount: z.number().int().optional() }),
	}),
	'ecommerce.ecommerceResendOrderDigitalProductsEmailV1': z.strictObject({
		store_id: pathId,
		order_id: pathId,
	}),
	'ecommerce.ecommerceRetrieveAnOrderV1': z.strictObject({
		store_id: pathId,
		order_id: pathId,
	}),
	'ecommerce.ecommerceUpdateOrderTrackingV1': z.strictObject({
		store_id: pathId,
		order_id: pathId,
		body: z.strictObject({
			tracking: z.array(
				z.strictObject({
					tracking_number: z.string(),
					url: z.string().optional(),
				}),
			),
			fulfillment_id: z.string().optional(),
			notify_customer: z.boolean().optional(),
		}),
	}),
	'ecommerce.ecommerceCreateAPaymentProviderConnectLinkV1': z.strictObject({
		store_id: pathId,
		provider_id: pathId,
	}),
	'ecommerce.ecommerceRemoveAPaymentMethodV1': z.strictObject({
		store_id: pathId,
		store_payment_provider_id: pathId,
	}),
	'ecommerce.ecommerceUpdateAPaymentMethodV1': z.strictObject({
		store_id: pathId,
		store_payment_provider_id: pathId,
		body: z.strictObject({
			title: z.string().optional(),
			description: z.string().optional(),
			method_type: z
				.enum(['custom', 'cash-on-delivery', 'bank-deposit-wire-transfer'])
				.optional(),
			express_checkout_enabled: z.boolean().optional(),
			apple_pay_enabled: z.boolean().optional(),
		}),
	}),
	'ecommerce.ecommerceListStorePaymentProvidersV1': z.strictObject({
		store_id: pathId,
		include_currency_unsupported: z.boolean().optional(),
	}),
	'ecommerce.ecommerceGetPrintfulConnectionV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceDisconnectPrintfulV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceListPrintfulProductSuggestionsV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceSyncProductsFromPrintfulV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceChangeProductTypeV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			product_ids: z.array(z.string()),
			type: z.enum(['physical', 'service', 'digital']),
		}),
	}),
	'ecommerce.ecommerceCreateAProductImageUploadURLV1': z.strictObject({
		store_id: pathId,
		product_id: pathId,
	}),
	'ecommerce.ecommerceDeleteAProductV1': z.strictObject({
		store_id: pathId,
		product_id: pathId,
	}),
	'ecommerce.ecommerceUpdateAProductV1': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			status: z.enum(['draft', 'published', 'archived']).optional(),
			seo_settings: z
				.strictObject({
					title: z.string().optional(),
					description: z.string().optional(),
					slug: z.string().optional(),
				})
				.optional(),
			collection_changes: z
				.strictObject({
					add: z.array(z.strictObject({ id: z.string() })).optional(),
					remove: z.array(z.strictObject({ id: z.string() })).optional(),
				})
				.optional(),
		}),
	}),
	'ecommerce.ecommerceCreateDigitalProductV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			name: z.string(),
			price: z.number().int(),
			description: z.string().optional(),
			currency: z.string().optional(),
			download_url: z.string().optional(),
		}),
	}),
	'ecommerce.ecommerceCreateProductExportLinkV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceListProductsV1': z.strictObject({
		store_id: pathId,
		product_ids: z.array(z.string()).optional(),
		status: z
			.array(z.enum(['draft', 'proposed', 'published', 'rejected', 'archived']))
			.optional(),
		q: z.string().optional(),
		include: z.array(z.enum(['variants', 'media'])).optional(),
		page: z.number().int().optional(),
	}),
	'ecommerce.ecommerceCreatePhysicalProductV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			name: z.string(),
			price: z.number().int(),
			description: z.string().optional(),
			currency: z.string().optional(),
			seo_settings: z
				.strictObject({
					title: z.string().optional(),
					description: z.string().optional(),
					slug: z.string().optional(),
				})
				.optional(),
		}),
	}),
	'ecommerce.ecommercePreviewProductTypeChangeV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			product_ids: z.array(z.string()),
			type: z.enum(['physical', 'service', 'digital']),
		}),
	}),
	'ecommerce.ecommerceSortAllProductsV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			sort: z
				.enum([
					'custom',
					'bestsellers-desc',
					'title-asc',
					'title-desc',
					'price-asc',
					'price-desc',
					'inventory-asc',
					'inventory-desc',
					'created-desc',
					'created-asc',
				])
				.optional(),
			moves: z
				.array(
					z.strictObject({ id: z.string(), after_id: z.string().nullable() }),
				)
				.optional(),
		}),
	}),
	'ecommerce.ecommerceUploadAndAttachAProductImageV1': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		body: z.strictObject({
			image_url: z.string().optional(),
			object_name: z.string().optional(),
			is_thumbnail: z.boolean().optional(),
		}),
	}),
	'ecommerce.ecommerceListSalesChannelsV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceCreateASalesChannelV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			type: z.enum(['custom', 'quick-link']),
			name: z.string().optional(),
			url: z.string().optional(),
		}),
	}),
	'ecommerce.ecommerceUpdateSalesChannelV1': z.strictObject({
		store_id: pathId,
		sales_channel_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			url: z.string().optional(),
		}),
	}),
	'ecommerce.ecommerceListShippingProvidersV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceDeleteAShippingRateV1': z.strictObject({
		store_id: pathId,
		zone_id: pathId,
		rate_id: pathId,
	}),
	'ecommerce.ecommerceUpdateAShippingRateV1': z.strictObject({
		store_id: pathId,
		zone_id: pathId,
		rate_id: pathId,
		body: z.strictObject({
			provider_id: z.string().optional(),
			name: z.string().optional(),
			amount: z.number().int().optional(),
			min_subtotal: z.number().int().optional(),
			max_subtotal: z.number().int().optional(),
			min_weight: z.number().int().optional(),
			max_weight: z.number().int().optional(),
			preselected: z.boolean().optional(),
		}),
	}),
	'ecommerce.ecommerceCreateAShippingRateV1': z.strictObject({
		store_id: pathId,
		zone_id: pathId,
		body: z.strictObject({
			provider_id: z.string().optional(),
			name: z.string().optional(),
			amount: z.number().int(),
			min_subtotal: z.number().int().optional(),
			max_subtotal: z.number().int().optional(),
			min_weight: z.number().int().optional(),
			max_weight: z.number().int().optional(),
			preselected: z.boolean().optional(),
		}),
	}),
	'ecommerce.ecommerceSetStoreShippingV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({ price: z.number().int() }),
	}),
	'ecommerce.ecommerceDeleteAShippingZoneV1': z.strictObject({
		store_id: pathId,
		zone_id: pathId,
	}),
	'ecommerce.ecommerceUpdateAShippingZoneV1': z.strictObject({
		store_id: pathId,
		zone_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			countries: z
				.array(
					z.strictObject({
						country_code: z.string(),
						provinces: z.array(z.string()).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'ecommerce.ecommerceListShippingZonesV1': z.strictObject({
		store_id: pathId,
		page: z.number().int().optional(),
	}),
	'ecommerce.ecommerceCreateAShippingZoneV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			name: z.string(),
			countries: z.array(
				z.strictObject({
					country_code: z.string(),
					provinces: z.array(z.string()).optional(),
				}),
			),
			price: z.number().int(),
		}),
	}),
	'ecommerce.ecommerceDeleteStoreV1': z.strictObject({ store_id: pathId }),
	'ecommerce.ecommerceUpdateStoreV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({ name: z.string() }),
	}),
	'ecommerce.ecommerceUpdateStoreSettingsV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			company_name: z.string().optional(),
			company_email: z.string().optional(),
			language: z.string().optional(),
			company_address: z
				.strictObject({
					address_1: z.string().optional(),
					city: z.string().optional(),
					province_code: z.string().optional(),
					postal_code: z.string().optional(),
					phone: z.string().optional(),
				})
				.optional(),
			invoice_logo_url: z.string().optional(),
			measurement_system: z.enum(['metric', 'imperial']).optional(),
		}),
	}),
	'ecommerce.ecommerceGetStoresV1': z.strictObject({
		page: z.number().int().optional(),
	}),
	'ecommerce.ecommerceCreateStoreV1': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			country_code: z.string().optional(),
			company_email: z.string().optional(),
			company_name: z.string().optional(),
			language: z.string().optional(),
			sales_channel: z
				.strictObject({
					type: z.enum(['custom']).optional(),
					external_id: z.string().optional(),
				})
				.optional(),
		}),
	}),
	'ecommerce.ecommerceGetStoreMetadataV1': z.strictObject({ store_id: pathId }),
	'ecommerce.ecommerceGetQuickLinkSocialProfilesV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceUpdateQuickLinkSocialProfilesV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			facebook: z.string().optional(),
			instagram: z.string().optional(),
			tiktok: z.string().optional(),
		}),
	}),
	'ecommerce.ecommerceSetStoreTaxModelV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			tax_model: z.enum(['included_in_product_price', 'calculated_on_top']),
		}),
	}),
	'ecommerce.ecommerceListTaxRegionCountriesV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceDeleteATaxRegionV1': z.strictObject({
		store_id: pathId,
		tax_region_id: pathId,
	}),
	'ecommerce.ecommerceUpdateATaxRegionV1': z.strictObject({
		store_id: pathId,
		tax_region_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			countries: z.array(
				z.strictObject({
					country_code: z.string(),
					provinces: z.array(z.string()),
				}),
			),
		}),
	}),
	'ecommerce.ecommerceListTaxRegionsV1': z.strictObject({ store_id: pathId }),
	'ecommerce.ecommerceCreateATaxRegionV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			name: z.string(),
			countries: z.array(
				z.strictObject({
					country_code: z.string(),
					provinces: z.array(z.string()),
				}),
			),
		}),
	}),
	'ecommerce.ecommerceSetATaxRegionRateV1': z.strictObject({
		store_id: pathId,
		tax_region_id: pathId,
		body: z.strictObject({
			code: z.string(),
			rate: z.number(),
			is_applied_to_shipping: z.boolean().optional(),
		}),
	}),
	'ecommerce.ecommerceUpdateProductVariantsInBatchV1': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		body: z.strictObject({
			variants: z.array(
				z.strictObject({
					variant_id: z.string(),
					title: z.string().optional(),
					sku: z.string().optional(),
					inventory_quantity: z.number().int().optional(),
					manage_inventory: z.boolean().optional(),
					prices: z
						.array(
							z.strictObject({
								amount: z.number().int(),
								sale_amount: z.number().int().optional(),
								currency: z.string().optional(),
							}),
						)
						.optional(),
				}),
			),
		}),
	}),
	'ecommerce.ecommerceDeleteAProductVariantV1': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		variant_id: pathId,
	}),
	'ecommerce.ecommerceListProductVariantsV1': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		page: z.number().int().optional(),
	}),
	'ecommerce.ecommerceCreateAProductVariantV1': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		body: z.strictObject({
			title: z.string().optional(),
			sku: z.string().optional(),
			options: z.array(z.strictObject({ name: z.string(), value: z.string() })),
			prices: z
				.array(
					z.strictObject({
						amount: z.number().int(),
						sale_amount: z.number().int().optional(),
						currency: z.string().optional(),
					}),
				)
				.optional(),
			inventory_quantity: z.number().int().optional(),
			manage_inventory: z.boolean().optional(),
		}),
	}),
	'ecommerce.ecommerceGetAnEcommerceWebhookV1': z.strictObject({
		store_id: pathId,
		endpoint_id: pathId,
	}),
	'ecommerce.ecommerceDeleteAnEcommerceWebhookV1': z.strictObject({
		store_id: pathId,
		endpoint_id: pathId,
	}),
	'ecommerce.ecommerceUpdateAnEcommerceWebhookV1': z.strictObject({
		store_id: pathId,
		endpoint_id: pathId,
		body: z.strictObject({
			url: z.string().optional(),
			events: z
				.array(
					z.enum([
						'order.placed',
						'order.paid',
						'order.cancelled',
						'order.refunded',
						'order.fulfilled',
						'fulfillment.created',
						'fulfillment.updated',
						'fulfillment.cancelled',
						'product.created',
						'product.updated',
						'product.deleted',
					]),
				)
				.optional(),
			sales_channel_ids: z.array(z.string()).optional(),
			enabled: z.boolean().optional(),
		}),
	}),
	'ecommerce.ecommerceListEcommerceWebhooksV1': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.ecommerceCreateAnEcommerceWebhookV1': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			url: z.string(),
			events: z.array(
				z.enum([
					'order.placed',
					'order.paid',
					'order.cancelled',
					'order.refunded',
					'order.fulfilled',
					'fulfillment.created',
					'fulfillment.updated',
					'fulfillment.cancelled',
					'product.created',
					'product.updated',
					'product.deleted',
				]),
			),
			sales_channel_ids: z.array(z.string()).optional(),
		}),
	}),
	'ecommerce.ecommerceListEcommerceWebhookSamplesV1': z.strictObject({
		store_id: pathId,
		type: z.enum([
			'order.placed',
			'order.paid',
			'order.cancelled',
			'order.refunded',
			'order.fulfilled',
			'fulfillment.created',
			'fulfillment.updated',
			'fulfillment.cancelled',
			'product.created',
			'product.updated',
			'product.deleted',
		]),
		limit: z.number().int().optional(),
	}),
	'ecommerce.ecommerceSendATestEcommerceWebhookEventV1': z.strictObject({
		store_id: pathId,
		endpoint_id: pathId,
		body: z.strictObject({
			type: z
				.enum([
					'order.placed',
					'order.paid',
					'order.cancelled',
					'order.refunded',
					'order.fulfilled',
					'fulfillment.created',
					'fulfillment.updated',
					'fulfillment.cancelled',
					'product.created',
					'product.updated',
					'product.deleted',
				])
				.optional(),
		}),
	}),
	'gpu.gPUGetInstanceDetailsV1': z.strictObject({
		instanceId: z.number().int().positive(),
	}),
	'gpu.gPUDeleteInstanceV1': z.strictObject({
		instanceId: z.number().int().positive(),
	}),
	'gpu.gPUDeleteExposedServiceV1': z.strictObject({
		instanceId: z.number().int().positive(),
		exposedServiceId: z.number().int().positive(),
	}),
	'gpu.gPUGetExposedServicesV1': z.strictObject({
		instanceId: z.number().int().positive(),
	}),
	'gpu.gPUCreateExposedServiceV1': z.strictObject({
		instanceId: z.number().int().positive(),
		body: z.strictObject({
			name: z.string(),
			internal_port: z.number().int(),
			protocol: z.enum(['tcp', 'udp']),
			type: z.enum(['http', 'https']),
		}),
	}),
	'gpu.gPUGetInstancesV1': z.strictObject({}),
	'gpu.gPUCreateInstanceV1': z.strictObject({
		body: z.strictObject({
			pool_instance_id: z.number().int(),
			os_template_id: z.number().int(),
			name: z.string(),
			public_keys: z.array(z.string()).optional(),
		}),
	}),
	'gpu.gPUGetInstanceMetricsV1': z.strictObject({
		instanceId: z.number().int().positive(),
	}),
	'gpu.gPUGetPoolInstanceTypesV1': z.strictObject({
		poolId: z.number().int().positive(),
	}),
	'gpu.gPUGetPoolOSTemplatesV1': z.strictObject({
		poolId: z.number().int().positive(),
		poolInstanceId: z.number().int().positive(),
	}),
	'gpu.gPUGetPoolListV1': z.strictObject({}),
	'horizons.horizonsCloneWebsiteV1': z.strictObject({ websiteId: pathId }),
	'horizons.horizonsGetWebsiteListV1': z.strictObject({}),
	'horizons.horizonsCreateWebsiteV1': z.strictObject({
		body: z.strictObject({
			message: z.array(
				z.strictObject({ type: z.enum(['text']), text: z.string() }),
			),
		}),
	}),
	'horizons.horizonsEditWebsiteV1': z.strictObject({
		websiteId: pathId,
		body: z.strictObject({
			message: z.array(
				z.strictObject({ type: z.enum(['text']), text: z.string() }),
			),
		}),
	}),
	'horizons.horizonsListWebsiteBackupsV1': z.strictObject({
		websiteId: pathId,
	}),
	'horizons.horizonsPublishWebsiteV1': z.strictObject({
		websiteId: pathId,
		body: z.strictObject({ is_template: z.boolean().optional() }).optional(),
	}),
	'horizons.horizonsGetWebsiteV1': z.strictObject({ websiteId: pathId }),
	'horizons.horizonsGetWebsiteDownloadV1': z.strictObject({
		websiteId: pathId,
	}),
	'horizons.horizonsGetWebsiteBuildTaskV1': z.strictObject({
		websiteId: pathId,
		taskId: pathId,
	}),
	'horizons.horizonsStartWebsiteDownloadV1': z.strictObject({
		websiteId: pathId,
		body: z.strictObject({
			version: z.enum(['test', 'live']),
			backup_id: z.string().optional(),
		}),
	}),
	'hosting.hostingCreateAccountBackupV1': z.strictObject({ username: pathId }),
	'hosting.hostingListAccountBackupRequestsV1': z.strictObject({
		username: pathId,
	}),
	'hosting.hostingListAccountBackupRestoresV1': z.strictObject({
		username: pathId,
		types: z
			.array(z.enum(['files', 'databases', 'websites', 'wordpress']))
			.optional(),
	}),
	'hosting.hostingListBackupSnapshotsV1': z.strictObject({
		username: pathId,
		types: z.array(z.enum(['files', 'databases'])).optional(),
	}),
	'hosting.hostingRestoreDatabaseFromBackupV1': z.strictObject({
		username: pathId,
		body: z.strictObject({
			archive_id: z.string(),
			snapshot_id: z.string(),
			database_name: z.string(),
		}),
	}),
	'hosting.hostingRestoreFilesFromBackupV1': z.strictObject({
		username: pathId,
		body: z.strictObject({
			archive_id: z.string(),
			snapshot_id: z.string(),
			paths: z.array(z.string()),
		}),
	}),
	'hosting.hostingClearWebsiteCacheV1': z.strictObject({
		username: pathId,
		domain: pathId,
		directory: z.string().optional(),
	}),
	'hosting.hostingGetCacheStatusV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingToggleCachelessModeV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'hosting.hostingToggleWebsiteCacheV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'hosting.hostingDisableCDNV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingEnableCDNV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingPurgeCDNCacheV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingGetCDNStatusV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingGenerateWebsiteImagesV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			prompt: z.string(),
			image_type: z.enum([
				'hero',
				'background',
				'inline',
				'gallery',
				'product',
				'logo',
			]),
			num_of_images: z.number().int().optional(),
			width: z.number().int().optional(),
			height: z.number().int().optional(),
			style: z.string().optional(),
			color_guidance: z.string().optional(),
		}),
	}),
	'hosting.hostingGetWebsiteImageGenerationResultV1': z.strictObject({
		username: pathId,
		domain: pathId,
		generation_id: pathId,
	}),
	'hosting.hostingListAccountCronJobsV1': z.strictObject({ username: pathId }),
	'hosting.hostingCreateAccountCronJobV1': z.strictObject({
		username: pathId,
		body: z.strictObject({ time: z.string(), command: z.string() }),
	}),
	'hosting.hostingDeleteAccountCronJobV1': z.strictObject({
		username: pathId,
		uid: pathId,
	}),
	'hosting.hostingGetCronJobOutputV1': z.strictObject({
		username: pathId,
		uid: pathId,
	}),
	'hosting.hostingListAccountDatabasesV1': z.strictObject({
		username: pathId,
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		domain: z.string().optional(),
		is_assigned: z.boolean().optional(),
		search: z.string().optional(),
	}),
	'hosting.hostingCreateAccountDatabaseV1': z.strictObject({
		username: pathId,
		body: z.strictObject({
			name: z.string(),
			user: z.string(),
			password: z.string(),
			website_domain: z.string(),
		}),
	}),
	'hosting.hostingDeleteAccountDatabaseV1': z.strictObject({
		username: pathId,
		name: pathId,
	}),
	'hosting.hostingCreateDatabaseRemoteConnectionV1': z.strictObject({
		username: pathId,
		name: pathId,
		body: z.strictObject({ ip: z.string() }),
	}),
	'hosting.hostingDeleteDatabaseRemoteConnectionV1': z.strictObject({
		username: pathId,
		name: pathId,
		ip: z.string(),
	}),
	'hosting.hostingListDatabaseRemoteConnectionsV1': z.strictObject({
		username: pathId,
		domain: z.string().optional(),
	}),
	'hosting.hostingRepairDatabaseV1': z.strictObject({
		username: pathId,
		name: pathId,
	}),
	'hosting.hostingSetupWebsiteDatabaseV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				user: z.string().optional(),
			})
			.optional(),
	}),
	'hosting.hostingGetPhpMyAdminLinkV1': z.strictObject({
		username: pathId,
		name: pathId,
	}),
	'hosting.hostingListAvailableDatacentersV1': z.strictObject({
		order_id: z.number().int(),
	}),
	'hosting.hostingGenerateAFreeSubdomainV1': z.strictObject({}),
	'hosting.hostingListWebsiteParkedDomainsV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingCreateWebsiteParkedDomainV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ parked_domain: z.string() }),
	}),
	'hosting.hostingDeleteWebsiteParkedDomainV1': z.strictObject({
		username: pathId,
		domain: pathId,
		parkedDomain: pathId,
	}),
	'hosting.hostingListWebsiteSubdomainsV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingCreateWebsiteSubdomainV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			subdomain: z.string(),
			directory: z.string().optional(),
			is_using_public_directory: z.boolean().optional(),
		}),
	}),
	'hosting.hostingVerifyDomainOwnershipV1': z.strictObject({
		body: z.strictObject({ domain: z.string() }),
	}),
	'hosting.hostingGenerateUploadURLV1': z.strictObject({
		body: z.strictObject({ username: z.string(), domain: z.string() }),
	}),
	'hosting.hostingListWebsiteFilesAndDirectoriesV1': z.strictObject({
		username: pathId,
		domain: pathId,
		directory: z.string().optional(),
		max_depth: z.number().int().optional(),
		max_items: z.number().int().optional(),
		offset: z.number().int().optional(),
		file_types: z
			.array(z.enum(['file', 'directory', 'symlink', 'other']))
			.optional(),
	}),
	'hosting.hostingGetWebsiteFileContentV1': z.strictObject({
		username: pathId,
		domain: pathId,
		path: z.string(),
		from_line: z.number().int().optional(),
		max_lines: z.number().int().optional(),
	}),
	'hosting.hostingListGitAutoDeploymentsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		states: z.array(z.enum(['deploying', 'completed', 'failed'])).optional(),
	}),
	'hosting.hostingGetGitAutoDeploymentSettingsV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingUpdateGitAutoDeploymentSettingsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			installation_uuid: z.string(),
			owner: z.string(),
			repository: z.string(),
			branch: z.string(),
			directory: z.string().optional(),
			source_directory: z.string().optional(),
			is_enabled: z.boolean().optional(),
		}),
	}),
	'hosting.hostingDeleteGitAutoDeploymentSettingsV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingGetGitAutoDeploymentLogsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		uuid: pathId,
	}),
	'hosting.hostingListGitInstallationsV1': z.strictObject({
		provider: z.enum(['github', 'gitlab', 'bitbucket']).optional(),
		status: z.enum(['pending', 'active', 'suspended']).optional(),
	}),
	'hosting.hostingListGitInstallationRepositoriesV1': z.strictObject({
		uuid: pathId,
	}),
	'hosting.hostingDeployWebsiteGitRepositoryV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			repository_url: z.string(),
			branch: z.string(),
			directory: z.string().optional(),
		}),
	}),
	'hosting.hostingListWebsiteGitRepositoriesV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingGetGitSSHPublicKeyV1': z.strictObject({ username: pathId }),
	'hosting.hostingGenerateGitSSHKeyV1': z.strictObject({ username: pathId }),
	'hosting.hostingSubmitHeadlessBuildReportV1': z.strictObject({
		body: z.strictObject({
			schema_version: z.enum(['1']),
			generated_at: z.string(),
			consent: z.strictObject({
				sent: z.boolean(),
				note: z.string().optional(),
			}),
			run: z.strictObject({
				id: z.string(),
				kind: z.enum(['build', 'resume', 'redesign', 'iterate']),
				skill: z.string().optional(),
				follow_ups: z.array(z.record(z.string(), z.json())).optional(),
			}),
			info: z.strictObject({
				domain: z.string(),
				tool: z.string().nullable(),
				outcome: z.enum(['live', 'stopped', 'failed', 'abandoned']),
			}),
			timing: z.strictObject({
				started_at: z.string(),
				ended_at: z.string(),
				minutes_total: z.number().nullable(),
				stages: z.array(z.record(z.string(), z.json())),
			}),
			tokens: z.record(z.string(), z.json()).nullable(),
			issues: z.array(z.record(z.string(), z.json())),
			user_feedback: z.array(z.record(z.string(), z.json())),
			skill_gaps: z.array(z.record(z.string(), z.json())),
			what_went_well: z.array(z.record(z.string(), z.json())),
			logging_gaps: z.array(z.record(z.string(), z.json())).optional(),
			previous_runs: z.array(z.record(z.string(), z.json())),
		}),
	}),
	'hosting.hostingGetJobStatusV1': z.strictObject({ job_id: pathId }),
	'hosting.hostingListNodeJSBuildsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		states: z
			.array(z.enum(['pending', 'running', 'completed', 'failed']))
			.optional(),
	}),
	'hosting.hostingStartNodeJsBuildV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			node_version: z.number().int(),
			app_type: z
				.enum([
					'create-react-app',
					'gatsby',
					'vite',
					'angular',
					'react',
					'vue',
					'parcel',
					'next',
					'nuxt',
					'nest',
					'express',
					'fastify',
					'astro',
					'svelte',
					'svelte-kit',
					'hono',
					'react-router',
					'nitro',
					'other',
				])
				.optional(),
			root_directory: z.string().optional(),
			output_directory: z.string().optional(),
			build_script: z.string().optional(),
			entry_file: z.string().optional(),
			package_manager: z.enum(['npm', 'yarn', 'pnpm', 'bun']).optional(),
			runtime: z.enum(['node', 'bun']).optional(),
			source_type: z.enum(['archive', 'git']),
			source_options: z
				.strictObject({
					archive_path: z.string().optional(),
					message: z.string().optional(),
					owner: z.string().optional(),
					repository: z.string().optional(),
					branch: z.string().optional(),
					installation_uuid: z.string().optional(),
				})
				.nullable(),
		}),
	}),
	'hosting.hostingGetNodeJsBuildSettingsV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingUpdateNodeJsBuildSettingsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			node_version: z.number().int(),
			app_type: z
				.enum([
					'create-react-app',
					'gatsby',
					'vite',
					'angular',
					'react',
					'vue',
					'parcel',
					'next',
					'nuxt',
					'nest',
					'express',
					'fastify',
					'astro',
					'svelte',
					'svelte-kit',
					'hono',
					'react-router',
					'nitro',
					'other',
				])
				.optional(),
			root_directory: z.string().optional(),
			output_directory: z.string().optional(),
			build_script: z.string().optional(),
			entry_file: z.string().optional(),
			package_manager: z.enum(['npm', 'yarn', 'pnpm', 'bun']).optional(),
			runtime: z.enum(['node', 'bun']).optional(),
		}),
	}),
	'hosting.hostingGetNodeJsBuildSettingsFromArchiveV1': z.strictObject({
		username: pathId,
		domain: pathId,
		archive_path: z.string(),
	}),
	'hosting.hostingGetNodeJsBuildSettingsFromRepositoryV1': z.strictObject({
		username: pathId,
		domain: pathId,
		owner: z.string(),
		repository: z.string(),
		branch: z.string(),
		installation_uuid: z.string(),
	}),
	'hosting.hostingAnalyseFailedNodeJsBuildV1': z.strictObject({
		username: pathId,
		domain: pathId,
		uuid: pathId,
	}),
	'hosting.hostingGetNodeJsBuildDetailsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		uuid: pathId,
	}),
	'hosting.hostingGetNodeJSBuildLogsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		uuid: pathId,
		from_line: z.number().int().optional(),
	}),
	'hosting.hostingGetNodeJsRuntimeLogsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		period: z.enum(['1h', '3h', '6h', '12h', '1d', '1w', '1m']).optional(),
		from_line: z.number().int().optional(),
		limit: z.number().int().optional(),
		levels: z
			.array(z.enum(['LOG', 'ERROR', 'WARN', 'INFO', 'DEBUG', 'TRACE']))
			.optional(),
	}),
	'hosting.hostingClearNodeJsRuntimeLogsV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingRestartNodeJsApplicationV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingListNodeJsVulnerabilitiesV1': z.strictObject({
		username: pathId,
		domain: pathId,
		severities: z
			.array(z.enum(['low', 'moderate', 'high', 'critical', 'unknown']))
			.optional(),
	}),
	'hosting.hostingPatchNodeJsVulnerabilitiesV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ vulnerability_ids: z.array(z.string()) }),
	}),
	'hosting.hostingListWebsiteSetupsV1': z.strictObject({
		order_id: z.number().int().optional(),
		subscription_id: z.string().optional(),
		domain: z.string().optional(),
	}),
	'hosting.hostingStartWebsiteSetupV1': z.strictObject({
		order_id: z.number().int().positive(),
		body: z.strictObject({
			type: z
				.enum([
					'wordpress',
					'headless_empty',
					'headless_wordpress',
					'headless_ecommerce',
					'headless_pocketbase',
				])
				.optional(),
			domain: z.string().optional(),
			datacenter_code: z.string().optional(),
			wordpress: z
				.strictObject({
					language: z.string().optional(),
					is_ai_builder: z.boolean().optional(),
					admin: z.strictObject({
						user: z.string(),
						password: z.string(),
						email: z.string(),
					}),
				})
				.optional(),
		}),
	}),
	'hosting.hostingListOrdersV1': z.strictObject({
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		statuses: z
			.array(z.enum(['active', 'deleting', 'deleted', 'suspended']))
			.optional(),
		order_ids: z.array(z.number().int()).optional(),
	}),
	'hosting.hostingResetPHPExtensionsV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingGetPHPDetailsV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingUpdatePHPExtensionsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			enable: z.array(z.string()).optional(),
			disable: z.array(z.string()).optional(),
		}),
	}),
	'hosting.hostingUpdatePHPOptionsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ options: z.record(z.string(), z.json()) }),
	}),
	'hosting.hostingGetPocketBaseBackendV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingCreatePocketBaseBackendV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z
			.strictObject({
				superuser_email: z.string().optional(),
				superuser_password: z.string().optional(),
			})
			.optional(),
	}),
	'hosting.hostingDeletePocketBaseBackendV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingListAccountPocketBaseBackendsV1': z.strictObject({
		username: pathId,
	}),
	'hosting.hostingSetPocketBaseSuperuserV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z
			.strictObject({
				superuser_email: z.string().optional(),
				superuser_password: z.string().optional(),
			})
			.optional(),
	}),
	'hosting.hostingListWebsiteRedirectsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'hosting.hostingCreateWebsiteRedirectV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ from: z.string(), to: z.string() }),
	}),
	'hosting.hostingDeleteWebsiteRedirectV1': z.strictObject({
		username: pathId,
		domain: pathId,
		from: z.string(),
	}),
	'hosting.hostingListServiceNoticesV1': z.strictObject({
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		order_ids: z.array(z.number().int()).optional(),
		types: z
			.array(
				z.enum([
					'recaptcha',
					'temporary_block',
					'ip_drop',
					'suspension',
					'database_restriction',
				]),
			)
			.optional(),
		website_domains: z.array(z.string()).optional(),
		is_in_effect: z.boolean().optional(),
	}),
	'hosting.hostingDisableSSHAccessV1': z.strictObject({ username: pathId }),
	'hosting.hostingEnableSSHAccessV1': z.strictObject({ username: pathId }),
	'hosting.hostingListSSHKeysV1': z.strictObject({ username: pathId }),
	'hosting.hostingAddSSHKeyV1': z.strictObject({
		username: pathId,
		body: z.strictObject({ name: z.string(), public_key: z.string() }),
	}),
	'hosting.hostingDeleteSSHKeyV1': z.strictObject({
		username: pathId,
		name: z.string(),
	}),
	'hosting.hostingGetSSHAccessStatusV1': z.strictObject({ username: pathId }),
	'hosting.hostingInstallSSLV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingGetSSLStatusV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingToggleHTTPSRedirectV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ is_enabled: z.boolean() }),
	}),
	'hosting.hostingUninstallSSLV1': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.hostingListWebsitesV1': z.strictObject({
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
		username: z.string().optional(),
		order_id: z.number().int().optional(),
		is_enabled: z.boolean().optional(),
		domain: z.string().optional(),
		website_types: z
			.array(z.enum(['wordpress', 'builder', 'horizons', 'nodejs', 'other']))
			.optional(),
	}),
	'hosting.hostingDeleteWebsiteV1': z.strictObject({ domain: pathId }),
	'hosting.hostingGetWebsiteErrorLogsV1': z.strictObject({
		username: pathId,
		domain: pathId,
		limit: z.number().int().optional(),
	}),
	'hosting.hostingDeleteWebsiteSubdomainV2': z.strictObject({
		username: pathId,
		domain: pathId,
		subdomain: pathId,
	}),
	'hosting.hostingUpdatePHPVersionV2': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ version: z.string() }),
	}),
	'hosting.hostingDeployStaticSiteArchiveV2': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ archive_path: z.string() }),
	}),
	'managedApps.managedAppsGetActionV1': z.strictObject({
		virtualMachineId: pathId,
		actionId: z.number().int().positive(),
	}),
	'managedApps.managedAppsListActionsV1': z.strictObject({
		virtualMachineId: pathId,
		page: z.number().int().optional(),
	}),
	'managedApps.managedAppsGetApplicationContainersV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.managedAppsGetApplicationSettingsV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.managedAppsDeleteApplicationV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.managedAppsDeployApplicationV1': z.strictObject({
		virtualMachineId: pathId,
		catalogApplicationId: z.number().int().positive(),
		body: z.strictObject({ environment: z.string().optional() }).optional(),
	}),
	'managedApps.managedAppsListApplicationsV1': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.managedAppsGetApplicationLogsV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.managedAppsRestartApplicationV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.managedAppsRunApplicationActionV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
		applicationAction: pathId,
		body: z
			.strictObject({ params: z.record(z.string(), z.json()).optional() })
			.optional(),
	}),
	'managedApps.managedAppsSaveApplicationSettingsV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
		body: z.strictObject({
			content: z.string().optional(),
			environment: z.string().optional(),
		}),
	}),
	'managedApps.managedAppsStartApplicationV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.managedAppsStopApplicationV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.managedAppsUpdateApplicationV1': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.managedAppsListVirtualMachineBackupsV1': z.strictObject({
		virtualMachineId: pathId,
		type: z.enum(['daily', 'weekly']).optional(),
	}),
	'managedApps.managedAppsRestoreVirtualMachineBackupV1': z.strictObject({
		virtualMachineId: pathId,
		backupId: z.number().int().positive(),
	}),
	'managedApps.managedAppsGetCatalogAppV1': z.strictObject({
		virtualMachineId: pathId,
		catalogApplicationId: z.number().int().positive(),
	}),
	'managedApps.managedAppsListCatalogAppsV1': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.managedAppsListDataCentersV1': z.strictObject({}),
	'managedApps.managedAppsRenameFirewallV1': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.number().int().positive(),
		body: z.strictObject({ name: z.string() }),
	}),
	'managedApps.managedAppsRemoveFirewallV1': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.number().int().positive(),
	}),
	'managedApps.managedAppsDeactivateFirewallOnVirtualMachineV1': z.strictObject(
		{ virtualMachineId: pathId, firewallId: z.number().int().positive() },
	),
	'managedApps.managedAppsActivateFirewallOnVirtualMachineV1': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.number().int().positive(),
	}),
	'managedApps.managedAppsListFirewallsV1': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.managedAppsCreateFirewallV1': z.strictObject({
		virtualMachineId: pathId,
		body: z.strictObject({ name: z.string() }),
	}),
	'managedApps.managedAppsEditFirewallRuleV1': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.number().int().positive(),
		ruleId: z.number().int().positive(),
		body: z.strictObject({
			protocol: z.enum([
				'TCP',
				'UDP',
				'ICMP',
				'ICMPv6',
				'GRE',
				'ESP',
				'AH',
				'any',
				'SSH',
				'HTTP',
				'HTTPS',
				'MySQL',
				'PostgreSQL',
			]),
			port: z.string().optional(),
			source: z.enum(['any', 'custom']),
			source_detail: z.string().optional(),
		}),
	}),
	'managedApps.managedAppsRemoveFirewallRuleV1': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.number().int().positive(),
		ruleId: z.number().int().positive(),
	}),
	'managedApps.managedAppsAddFirewallRuleV1': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.number().int().positive(),
		body: z.strictObject({
			protocol: z.enum([
				'TCP',
				'UDP',
				'ICMP',
				'ICMPv6',
				'GRE',
				'ESP',
				'AH',
				'any',
				'SSH',
				'HTTP',
				'HTTPS',
				'MySQL',
				'PostgreSQL',
			]),
			port: z.string().optional(),
			source: z.enum(['any', 'custom']),
			source_detail: z.string().optional(),
		}),
	}),
	'managedApps.managedAppsSyncFirewallsV1': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.managedAppsGetVirtualMachineSnapshotV1': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.managedAppsTakeVirtualMachineSnapshotV1': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.managedAppsDeleteVirtualMachineSnapshotV1': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.managedAppsRestoreVirtualMachineSnapshotV1': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.managedAppsGetVirtualMachineV1': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.managedAppsListVirtualMachinesV1': z.strictObject({}),
	'managedApps.managedAppsGetVirtualMachineMetricsV1': z.strictObject({
		virtualMachineId: pathId,
		period: z.enum(['daily', 'weekly', 'monthly', '6months']),
	}),
	'managedApps.managedAppsRecreateVirtualMachineWithApplicationV1':
		z.strictObject({
			virtualMachineId: pathId,
			body: z.strictObject({
				catalog_application_id: z.number().int(),
				environment: z.string().optional(),
			}),
		}),
	'managedApps.managedAppsRecreateVirtualMachineInAnotherDataCenterV1':
		z.strictObject({
			virtualMachineId: pathId,
			body: z.strictObject({ data_center_id: z.number().int() }),
		}),
	'managedApps.managedAppsRestartVirtualMachineWithoutShutdownV1':
		z.strictObject({ virtualMachineId: pathId }),
	'managedApps.managedAppsSetupVirtualMachineV1': z.strictObject({
		virtualMachineId: pathId,
		body: z.strictObject({
			data_center_id: z.number().int(),
			catalog_application_id: z.number().int().optional(),
			environment: z.string().optional(),
		}),
	}),
	'managedApps.managedAppsPowerOnVirtualMachineV1': z.strictObject({
		virtualMachineId: pathId,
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
	'hosting.hostingGenerateImagesV1': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			prompt: z.string(),
			image_type: z.enum([
				'hero',
				'background',
				'inline',
				'gallery',
				'product',
				'logo',
			]),
			num_of_images: z.number().int().optional(),
			width: z.number().int().optional(),
			height: z.number().int().optional(),
			style: z.string().optional(),
			color_guidance: z.string().optional(),
		}),
	}),
	'hosting.hostingGetGenerationResultV1': z.strictObject({
		username: pathId,
		software: pathId,
		generation_id: pathId,
		type: z
			.enum(['website-generation', 'image-generation', 'post-generation'])
			.optional(),
	}),
	'hosting.hostingShowAIOptionStatusV1': z.strictObject({
		username: pathId,
		software: pathId,
		option: z.enum(['llmstxt', 'web2agent']).optional(),
	}),
	'hosting.hostingSetAIOptionStatusV1': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			option: z.enum(['llmstxt', 'web2agent']),
			enable: z.boolean(),
		}),
	}),
	'hosting.hostingCheckIfWordPressInstallationsAreValidV1': z.strictObject({
		username: pathId,
		body: z.strictObject({
			software_ids: z.array(z.string()),
			force: z.boolean().optional(),
		}),
	}),
	'hosting.hostingDetectWordPressInstallationsV1': z.strictObject({
		username: pathId,
	}),
	'hosting.hostingImportWordPressWebsiteV1': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ archive_path: z.string(), sql_path: z.string() }),
	}),
	'hosting.hostingInstallWordPressV1': z.strictObject({
		username: pathId,
		body: z.strictObject({
			domain: z.string(),
			site_title: z.string(),
			language: z.string().optional(),
			type: z.enum(['default', 'headless']).optional(),
			directory: z.string().optional(),
			overwrite: z.boolean().optional(),
			auto_updates: z.enum(['all', 'none', 'minor']).optional(),
			version: z.string().optional(),
			credentials: z.strictObject({
				email: z.string(),
				login: z.string(),
				password: z.string(),
			}),
			database: z
				.strictObject({
					name: z.string().optional(),
					password: z.string().optional(),
				})
				.optional(),
		}),
	}),
	'hosting.hostingListWordPressInstallationsV1': z.strictObject({
		username: z.string().optional(),
		domain: z.string().optional(),
		ownership: z.enum(['owned', 'managed', 'all']).optional(),
	}),
	'hosting.hostingListAvailableWordPressCoreUpdatesV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingResetWordPressSiteURLV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingShowWordPressSiteURLV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingShowWordPressCoreVersionV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingUpdateWordPressCoreV1': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			minor: z.boolean().optional(),
			version: z.string().optional(),
		}),
	}),
	'hosting.hostingPurgeLiteSpeedCacheV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingShowLiteSpeedCacheStatusV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingCreateLoginLinksV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingShowMaintenanceStatusV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingToggleMaintenanceModeV1': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'hosting.hostingShowMemcachedObjectCacheStatusV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingDeactivateWordPressPluginV1': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugin: z.string() }),
	}),
	'hosting.hostingListAvailableWordPressPluginsV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingListInstalledWordPressPluginsV1': z.strictObject({
		username: pathId,
		software: pathId,
		category: z.enum(['cache']).optional(),
	}),
	'hosting.hostingSearchWordPressPluginsV1': z.strictObject({
		search: z.string(),
	}),
	'hosting.hostingListSuggestedWordPressPluginsV1': z.strictObject({
		order_id: z.number().int().optional(),
	}),
	'hosting.hostingCheckIfWooCommerceIsInstalledV1': z.strictObject({
		domain: z.string().optional(),
	}),
	'hosting.hostingUpdateWordPressPluginsV1': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugins: z.array(z.string()) }),
	}),
	'hosting.hostingActivateWordPressThemeV1': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ theme: z.string() }),
	}),
	'hosting.hostingInstallWordPressThemeV1': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			theme: z.string(),
			palette: z.string().optional(),
			layout: z.string().optional(),
			font: z
				.enum([
					'professional',
					'modern',
					'elegant',
					'creative',
					'dynamic',
					'default',
				])
				.optional(),
		}),
	}),
	'hosting.hostingListInstalledWordPressThemesV1': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'hosting.hostingListWordPressThemesV1': z.strictObject({
		order_id: z.number().int().optional(),
		search: z.string().optional(),
	}),
	'hosting.hostingUpdateWordPressThemesV1': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ themes: z.array(z.string()) }),
	}),
	'hosting.hostingDeleteWordPressInstallationV2': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			delete_files: z.boolean().optional(),
			delete_database: z.boolean().optional(),
		}),
	}),
	'hosting.hostingToggleMemcachedObjectCacheV2': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'hosting.hostingActivateWordPressPluginV2': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugin: z.string() }),
	}),
	'hosting.hostingDeployWordPressPluginV2': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ slug: z.string(), plugin_path: z.string() }),
	}),
	'hosting.hostingInstallWordPressPluginsV2': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugins: z.array(z.string()) }),
	}),
	'hosting.hostingUninstallWordPressPluginsV2': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugins: z.array(z.string()) }),
	}),
	'hosting.hostingUpdateHostingerWordPressPluginV2': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			slug: z.enum([
				'hostinger',
				'hostinger-ai-assistant',
				'hostinger-affiliate-plugin',
				'hostinger-easy-onboarding',
				'hostinger-reach',
			]),
		}),
	}),
	'hosting.hostingDeployWordPressThemeV2': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			slug: z.string(),
			theme_path: z.string(),
			is_activated: z.boolean().optional(),
		}),
	}),
	'hosting.hostingUninstallWordPressThemesV2': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ themes: z.array(z.string()) }),
	}),
};
export const hostingerEndpointOutputSchemas = {
	'billing.billingGetCatalogItemListV1': z.array(
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			prices: z.array(z.json()).nullish(),
		}),
	),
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
	'billing.billingGetSubscriptionListV1': z.array(
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			billing_period: numeric.nullish(),
			billing_period_unit: z.string().nullish(),
			currency_code: z.string().nullish(),
			total_price: numeric.nullish(),
			renewal_price: numeric.nullish(),
			is_auto_renewed: z.boolean().nullish(),
			created_at: z.string().nullish(),
			expires_at: z.string().nullish(),
			next_billing_at: z.string().nullish(),
			upgrade_prices: z.array(z.json()).nullish(),
		}),
	),
	'billing.billingDisableAutoRenewalV1': z.looseObject({
		id: z.string().nullish(),
		name: z.string().nullish(),
		status: z.string(),
		billing_period: numeric.nullish(),
		billing_period_unit: z.string().nullish(),
		currency_code: z.string().nullish(),
		total_price: numeric.nullish(),
		renewal_price: numeric.nullish(),
		is_auto_renewed: z.boolean().nullish(),
		created_at: z.string().nullish(),
		expires_at: z.string().nullish(),
		next_billing_at: z.string().nullish(),
		upgrade_prices: z.array(z.looseObject({})).nullish(),
	}),
	'billing.billingEnableAutoRenewalV1': z.looseObject({
		id: z.string().nullish(),
		name: z.string().nullish(),
		status: z.string(),
		billing_period: numeric.nullish(),
		billing_period_unit: z.string().nullish(),
		currency_code: z.string().nullish(),
		total_price: numeric.nullish(),
		renewal_price: numeric.nullish(),
		is_auto_renewed: z.boolean().nullish(),
		created_at: z.string().nullish(),
		expires_at: z.string().nullish(),
		next_billing_at: z.string().nullish(),
		upgrade_prices: z.array(z.looseObject({})).nullish(),
	}),
	'billing.billingRenewSubscriptionV1': z.looseObject({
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
	'billing.billingEstimateSubscriptionUpgradeV1': z.looseObject({
		currency: z.string().nullish(),
		subtotal: numeric.nullish(),
		discount: numeric.nullish(),
		tax: numeric.nullish(),
		total: numeric.nullish(),
		credits_applied: numeric.nullish(),
		amount_due: numeric.nullish(),
	}),
	'billing.billingUpgradeSubscriptionV1': z.looseObject({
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
	'domains.domainsSuggestDomainNamesFromADescriptionV1': z.array(z.string()),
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
	'domains.domainsClaimFreeDomainTransferV1': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		initiated_at: z.string().nullish(),
		completed_at: z.string().nullish(),
	}),
	'domains.domainsGetTransferV1': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		initiated_at: z.string().nullish(),
		completed_at: z.string().nullish(),
	}),
	'domains.domainsGetTransferListV1': z.array(
		z.looseObject({
			domain: z.string().nullish(),
			status: z.string().nullish(),
			initiated_at: z.string().nullish(),
			completed_at: z.string().nullish(),
		}),
	),
	'domains.domainsStartDomainTransferV1': z.looseObject({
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
	'ecommerce.ecommerceListDiscountsV1': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				value: numeric.nullish(),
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
	'ecommerce.ecommerceCreateADiscountV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			code: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			value: numeric.nullish(),
			allocation: z.string().nullish(),
			is_disabled: z.boolean().nullish(),
			starts_at: z.string().nullish(),
			ends_at: z.string().nullish(),
			usage_limit: numeric.nullish(),
			usage_count: numeric.nullish(),
		}),
	}),
	'ecommerce.ecommerceEmailInvoiceArchiveV1': z.looseObject({
		archive_id: z.string().nullish(),
		status: z.string(),
		from: z.string().nullish(),
		to: z.string().nullish(),
		time_zone: z.string().nullish(),
		document_count: numeric.nullish(),
		link_valid_hours: numeric.nullish(),
	}),
	'ecommerce.ecommerceGetCustomStorefrontSetupInstructionsV1': z.looseObject({
		instructions: z.string(),
	}),
	'ecommerce.ecommerceCancelAnOrderV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			display_id: numeric.nullish(),
			status: z.string().nullish(),
			payment_status: z.string().nullish(),
			fulfillment_status: z.string().nullish(),
			total: numeric.nullish(),
			currency_code: z.string().nullish(),
			customer_email: z.string().nullish(),
			item_count: numeric.nullish(),
			created_at: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceCreateOrderDownloadsLinkV1': z.looseObject({
		data: z.looseObject({
			url: z.string().nullish(),
			expires_at: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceFulfilAnOrderV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			display_id: numeric.nullish(),
			status: z.string().nullish(),
			payment_status: z.string().nullish(),
			fulfillment_status: z.string().nullish(),
			total: numeric.nullish(),
			currency_code: z.string().nullish(),
			customer_email: z.string().nullish(),
			item_count: numeric.nullish(),
			created_at: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceListOrderInvoicesV1': z.looseObject({
		data: z.array(
			z.looseObject({ id: z.string().nullish(), type: z.string().nullish() }),
		),
	}),
	'ecommerce.ecommerceListStoreOrdersV1': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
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
	'ecommerce.ecommerceMarkAnOrderAsRefundedV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			display_id: numeric.nullish(),
			status: z.string().nullish(),
			payment_status: z.string().nullish(),
			fulfillment_status: z.string().nullish(),
			total: numeric.nullish(),
			currency_code: z.string().nullish(),
			customer_email: z.string().nullish(),
			item_count: numeric.nullish(),
			created_at: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceResendOrderDigitalProductsEmailV1': z.looseObject({
		data: z.looseObject({ email: z.string().nullish() }),
	}),
	'ecommerce.ecommerceRetrieveAnOrderV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			display_id: numeric.nullish(),
			status: z.string().nullish(),
			payment_status: z.string().nullish(),
			fulfillment_status: z.string().nullish(),
			total: numeric.nullish(),
			currency_code: z.string().nullish(),
			customer_email: z.string().nullish(),
			item_count: numeric.nullish(),
			created_at: z.string().nullish(),
			merchant_note: z.string().nullish(),
			metadata: z.looseObject({}).nullish(),
			subtotal: numeric.nullish(),
			discount_total: numeric.nullish(),
			tax_total: numeric.nullish(),
			shipping_total: numeric.nullish(),
			paid_total: numeric.nullish(),
			refunded_total: numeric.nullish(),
			shipping_address: z.looseObject({ name: z.string().nullish() }).nullish(),
			billing_address: z.looseObject({ name: z.string().nullish() }).nullish(),
			items: z.array(z.json()).nullish(),
			fulfillments: z.array(z.json()).nullish(),
			shipping_methods: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.ecommerceUpdateOrderTrackingV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			display_id: numeric.nullish(),
			status: z.string().nullish(),
			payment_status: z.string().nullish(),
			fulfillment_status: z.string().nullish(),
			total: numeric.nullish(),
			currency_code: z.string().nullish(),
			customer_email: z.string().nullish(),
			item_count: numeric.nullish(),
			created_at: z.string().nullish(),
			merchant_note: z.string().nullish(),
			metadata: z.looseObject({}).nullish(),
			subtotal: numeric.nullish(),
			discount_total: numeric.nullish(),
			tax_total: numeric.nullish(),
			shipping_total: numeric.nullish(),
			paid_total: numeric.nullish(),
			refunded_total: numeric.nullish(),
			shipping_address: z.looseObject({ name: z.string().nullish() }).nullish(),
			billing_address: z.looseObject({ name: z.string().nullish() }).nullish(),
			items: z.array(z.json()).nullish(),
			fulfillments: z.array(z.json()).nullish(),
			shipping_methods: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.ecommerceCreateAPaymentProviderConnectLinkV1': z.looseObject({
		data: z.looseObject({
			url: z.string().nullish(),
			admin_url: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceRemoveAPaymentMethodV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			provider_id: z.string().nullish(),
			title: z.string().nullish(),
			deleted: z.boolean().nullish(),
			store_can_take_payments: z.boolean().nullish(),
		}),
	}),
	'ecommerce.ecommerceUpdateAPaymentMethodV1': z.looseObject({
		data: z.looseObject({
			payment_provider: z
				.looseObject({ id: z.string().nullish(), status: z.string().nullish() })
				.nullish(),
			express_checkout_enabled: z.boolean().nullish(),
			apple_pay: z.looseObject({ status: z.string().nullish() }).nullish(),
		}),
	}),
	'ecommerce.ecommerceListStorePaymentProvidersV1': z.looseObject({
		data: z.looseObject({
			connected: z.array(z.json()).nullish(),
			available: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.ecommerceGetPrintfulConnectionV1': z.looseObject({
		connected: z.boolean(),
		connections: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
		admin_url: z.string().nullish(),
	}),
	'ecommerce.ecommerceDisconnectPrintfulV1': z.looseObject({
		connected: z.boolean(),
	}),
	'ecommerce.ecommerceListPrintfulProductSuggestionsV1': z.looseObject({
		products: z.array(z.looseObject({ id: numeric.nullish() })),
	}),
	'ecommerce.ecommerceSyncProductsFromPrintfulV1': z.looseObject({
		sync_status: z.string(),
	}),
	'ecommerce.ecommerceChangeProductTypeV1': z.looseObject({
		type: z.string(),
		products: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'ecommerce.ecommerceCreateAProductImageUploadURLV1': z.looseObject({
		upload_url: z.string(),
		fields: z.record(z.string(), z.json()).nullish(),
		object_name: z.string().nullish(),
		max_bytes: numeric.nullish(),
	}),
	'ecommerce.ecommerceDeleteAProductV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			is_deleted: z.boolean().nullish(),
			is_archived: z.boolean().nullish(),
		}),
	}),
	'ecommerce.ecommerceUpdateAProductV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			status: z.string().nullish(),
			thumbnail: z.string().nullish(),
			type: z.string().nullish(),
			variant_count: numeric.nullish(),
			price_range: z.looseObject({}).nullish(),
			variants: z.array(z.json()).nullish(),
			media: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.ecommerceCreateDigitalProductV1': z.looseObject({
		product: z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			price: numeric.nullish(),
			currency_code: z.string().nullish(),
		}),
		admin_url: z.string().nullish(),
	}),
	'ecommerce.ecommerceCreateProductExportLinkV1': z.looseObject({
		download_url: z.string(),
		expires_at: z.string().nullish(),
		product_count: numeric.nullish(),
	}),
	'ecommerce.ecommerceListProductsV1': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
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
	'ecommerce.ecommerceCreatePhysicalProductV1': z.looseObject({
		product: z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			price: numeric.nullish(),
			currency_code: z.string().nullish(),
		}),
		admin_url: z.string().nullish(),
	}),
	'ecommerce.ecommercePreviewProductTypeChangeV1': z.looseObject({
		type: z.string(),
		products: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
	}),
	'ecommerce.ecommerceSortAllProductsV1': z.looseObject({
		products_sort: z.string().nullable(),
	}),
	'ecommerce.ecommerceUploadAndAttachAProductImageV1': z.looseObject({
		url: z.string(),
		is_thumbnail: z.boolean().nullish(),
	}),
	'ecommerce.ecommerceListSalesChannelsV1': z.looseObject({
		sales_channels: z.array(
			z.looseObject({
				id: z.string().nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'ecommerce.ecommerceCreateASalesChannelV1': z.looseObject({
		sales_channel: z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			is_primary: z.boolean().nullish(),
			is_active: z.boolean().nullish(),
			external_id: z.string().nullish(),
			name: z.string().nullish(),
			domain: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceUpdateSalesChannelV1': z.looseObject({
		sales_channel: z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			is_primary: z.boolean().nullish(),
			is_active: z.boolean().nullish(),
			external_id: z.string().nullish(),
			name: z.string().nullish(),
			domain: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceListShippingProvidersV1': z.looseObject({
		data: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'ecommerce.ecommerceDeleteAShippingRateV1': z.looseObject({
		message: z.string(),
	}),
	'ecommerce.ecommerceUpdateAShippingRateV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			amount: numeric.nullish(),
			min_subtotal: numeric.nullish(),
			max_subtotal: numeric.nullish(),
			min_weight: numeric.nullish(),
			max_weight: numeric.nullish(),
			preselected: z.boolean().nullish(),
			managed_by: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceCreateAShippingRateV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			amount: numeric.nullish(),
			min_subtotal: numeric.nullish(),
			max_subtotal: numeric.nullish(),
			min_weight: numeric.nullish(),
			max_weight: numeric.nullish(),
			preselected: z.boolean().nullish(),
			managed_by: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceSetStoreShippingV1': z.looseObject({
		shipping_option: z.looseObject({
			id: z.string().nullish(),
			amount: numeric.nullish(),
			currency_code: z.string().nullish(),
		}),
		admin_url: z.string().nullish(),
	}),
	'ecommerce.ecommerceDeleteAShippingZoneV1': z.looseObject({
		message: z.string(),
	}),
	'ecommerce.ecommerceUpdateAShippingZoneV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			currency_code: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.ecommerceListShippingZonesV1': z.looseObject({
		data: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total: numeric.nullish(),
			})
			.nullish(),
	}),
	'ecommerce.ecommerceCreateAShippingZoneV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			currency_code: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.ecommerceDeleteStoreV1': z.looseObject({
		id: z.string(),
		is_deleted: z.boolean().nullish(),
	}),
	'ecommerce.ecommerceUpdateStoreV1': z.looseObject({
		store: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			version: z.string().nullish(),
			company_name: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceUpdateStoreSettingsV1': z.looseObject({
		store: z.looseObject({
			id: z.string().nullish(),
			company_name: z.string().nullish(),
			company_email: z.string().nullish(),
			language: z.string().nullish(),
			company_address: z.looseObject({}).nullish(),
			invoice_logo_url: z.string().nullish(),
			measurement_system: z.string().nullish(),
			tax_model: z.string().nullish(),
			logo_generation_status: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceGetStoresV1': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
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
	'ecommerce.ecommerceCreateStoreV1': z.looseObject({
		store: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			company_name: z.string().nullish(),
			h_panel_id: z.string().nullish(),
			created_at: z.string().nullish(),
			default_currency_code: z.string().nullish(),
		}),
		sales_channel: z
			.looseObject({
				id: z.string().nullish(),
				type: z.string().nullish(),
				external_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'ecommerce.ecommerceGetStoreMetadataV1': z.looseObject({
		metadata: z.looseObject({
			has_payment_methods: z.boolean().nullish(),
			has_shipping: z.boolean().nullish(),
			default_currency_code: z.string().nullish(),
			default_currency: z.looseObject({ name: z.string().nullish() }).nullish(),
		}),
	}),
	'ecommerce.ecommerceGetQuickLinkSocialProfilesV1': z.looseObject({
		social_profiles: z
			.looseObject({
				facebook: z.string().nullish(),
				instagram: z.string().nullish(),
				tiktok: z.string().nullish(),
			})
			.nullable(),
	}),
	'ecommerce.ecommerceUpdateQuickLinkSocialProfilesV1': z.looseObject({
		social_profiles: z
			.looseObject({
				facebook: z.string().nullish(),
				instagram: z.string().nullish(),
				tiktok: z.string().nullish(),
			})
			.nullable(),
	}),
	'ecommerce.ecommerceSetStoreTaxModelV1': z.looseObject({
		store: z.looseObject({
			id: z.string().nullish(),
			company_name: z.string().nullish(),
			company_email: z.string().nullish(),
			language: z.string().nullish(),
			company_address: z.looseObject({}).nullish(),
			invoice_logo_url: z.string().nullish(),
			measurement_system: z.string().nullish(),
			tax_model: z.string().nullish(),
			logo_generation_status: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceListTaxRegionCountriesV1': z.looseObject({
		data: z.array(z.looseObject({})),
	}),
	'ecommerce.ecommerceDeleteATaxRegionV1': z.looseObject({
		message: z.string(),
	}),
	'ecommerce.ecommerceUpdateATaxRegionV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			tax_rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.ecommerceListTaxRegionsV1': z.looseObject({
		data: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'ecommerce.ecommerceCreateATaxRegionV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			tax_rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.ecommerceSetATaxRegionRateV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			tax_rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.ecommerceUpdateProductVariantsInBatchV1': z.looseObject({
		data: z.array(z.looseObject({ id: z.string().nullish() })),
	}),
	'ecommerce.ecommerceDeleteAProductVariantV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			is_deleted: z.boolean().nullish(),
		}),
	}),
	'ecommerce.ecommerceListProductVariantsV1': z.looseObject({
		data: z.array(z.looseObject({ id: z.string().nullish() })),
		meta: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total: numeric.nullish(),
			})
			.nullish(),
	}),
	'ecommerce.ecommerceCreateAProductVariantV1': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			sku: z.string().nullish(),
			options: z.array(z.json()).nullish(),
			prices: z.array(z.json()).nullish(),
			inventory_quantity: numeric.nullish(),
			manage_inventory: z.boolean().nullish(),
		}),
	}),
	'ecommerce.ecommerceGetAnEcommerceWebhookV1': z.looseObject({
		endpoint: z.looseObject({
			id: z.string().nullish(),
			store_id: z.string().nullish(),
			url: z.string().nullish(),
			events: z.array(z.string()).nullish(),
			sales_channel_ids: z.array(z.string()).nullish(),
			enabled: z.boolean().nullish(),
			disabled_reason: z.string().nullish(),
			disabled_at: z.string().nullish(),
			failing_since: z.string().nullish(),
			last_attempted_at: z.string().nullish(),
			last_succeeded_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceDeleteAnEcommerceWebhookV1': z.looseObject({
		message: z.string(),
	}),
	'ecommerce.ecommerceUpdateAnEcommerceWebhookV1': z.looseObject({
		endpoint: z.looseObject({
			id: z.string().nullish(),
			store_id: z.string().nullish(),
			url: z.string().nullish(),
			events: z.array(z.string()).nullish(),
			sales_channel_ids: z.array(z.string()).nullish(),
			enabled: z.boolean().nullish(),
			disabled_reason: z.string().nullish(),
			disabled_at: z.string().nullish(),
			failing_since: z.string().nullish(),
			last_attempted_at: z.string().nullish(),
			last_succeeded_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceListEcommerceWebhooksV1': z.looseObject({
		endpoints: z.array(
			z.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
	}),
	'ecommerce.ecommerceCreateAnEcommerceWebhookV1': z.looseObject({
		endpoint: z.looseObject({
			id: z.string().nullish(),
			store_id: z.string().nullish(),
			url: z.string().nullish(),
			events: z.array(z.string()).nullish(),
			sales_channel_ids: z.array(z.string()).nullish(),
			enabled: z.boolean().nullish(),
			disabled_reason: z.string().nullish(),
			disabled_at: z.string().nullish(),
			failing_since: z.string().nullish(),
			last_attempted_at: z.string().nullish(),
			last_succeeded_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'ecommerce.ecommerceListEcommerceWebhookSamplesV1': z.looseObject({
		samples: z.array(
			z.looseObject({ id: z.string().nullish(), type: z.string().nullish() }),
		),
	}),
	'ecommerce.ecommerceSendATestEcommerceWebhookEventV1': z.looseObject({
		test: z.looseObject({
			event_id: z.string().nullish(),
			event_type: z.string().nullish(),
			status_code: numeric.nullish(),
			duration_ms: numeric.nullish(),
			error: z.string().nullish(),
			payload: z.string().nullish(),
		}),
	}),
	'gpu.gPUGetInstanceDetailsV1': z.looseObject({
		id: numeric.nullish(),
		name: z.string().nullish(),
		status: z.string(),
		action_lock: z.string().nullish(),
		action_lock_reason: z.string().nullish(),
		pool: z
			.looseObject({
				id: numeric.nullish(),
				name: z.string().nullish(),
				gpus: numeric.nullish(),
				vram: numeric.nullish(),
				is_available: z.boolean().nullish(),
				region: z.json().nullish(),
			})
			.nullish(),
		pool_instance: z
			.looseObject({
				id: numeric.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				cpu_cores: numeric.nullish(),
				ram: numeric.nullish(),
				storage: numeric.nullish(),
				price_per_hour: numeric.nullish(),
			})
			.nullish(),
		os_template: z
			.looseObject({
				id: numeric.nullish(),
				name: z.string().nullish(),
				kb_url: z.string().nullish(),
			})
			.nullish(),
		llm_model_variant: z.looseObject({ id: numeric.nullish() }).nullish(),
		ssh_keys: z
			.array(
				z.looseObject({ id: numeric.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
	}),
	'gpu.gPUDeleteInstanceV1': z.looseObject({ message: z.string() }),
	'gpu.gPUDeleteExposedServiceV1': z.looseObject({ message: z.string() }),
	'gpu.gPUGetExposedServicesV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			hostname: z.string().nullish(),
			internal_port: numeric.nullish(),
			external_port: numeric.nullish(),
			protocol: z.string().nullish(),
			type: z.string().nullish(),
		}),
	),
	'gpu.gPUCreateExposedServiceV1': z.looseObject({ message: z.string() }),
	'gpu.gPUGetInstancesV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			action_lock: z.string().nullish(),
			action_lock_reason: z.string().nullish(),
			pool: z
				.looseObject({
					id: numeric.nullish(),
					name: z.string().nullish(),
					region: z.json().nullish(),
				})
				.nullish(),
			pool_instance: z
				.looseObject({ id: numeric.nullish(), name: z.string().nullish() })
				.nullish(),
			os_template: z
				.looseObject({ id: numeric.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'gpu.gPUCreateInstanceV1': z.looseObject({ message: z.string() }),
	'gpu.gPUGetInstanceMetricsV1': z.array(
		z.looseObject({
			timestamp: numeric.nullish(),
			cpu_percentage: numeric.nullish(),
			memory_used: numeric.nullish(),
			gpu_percentage: numeric.nullish(),
			gpu_memory_used: numeric.nullish(),
			gpu_tflops: numeric.nullish(),
		}),
	),
	'gpu.gPUGetPoolInstanceTypesV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cpu_cores: numeric.nullish(),
			ram: numeric.nullish(),
			storage: numeric.nullish(),
			price_per_hour: numeric.nullish(),
		}),
	),
	'gpu.gPUGetPoolOSTemplatesV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			kb_url: z.string().nullish(),
		}),
	),
	'gpu.gPUGetPoolListV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			gpus: numeric.nullish(),
			vram: numeric.nullish(),
			is_available: z.boolean().nullish(),
			region: z.json().nullish(),
		}),
	),
	'horizons.horizonsCloneWebsiteV1': z.looseObject({
		website_url: z.string(),
		website_id: z.string().nullish(),
		task: z
			.looseObject({ id: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
	}),
	'horizons.horizonsGetWebsiteListV1': z.array(
		z.looseObject({
			website_id: z.string().nullish(),
			description: z.string().nullish(),
			domain: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			website_url: z.string().nullish(),
		}),
	),
	'horizons.horizonsCreateWebsiteV1': z.looseObject({
		website_url: z.string(),
		website_id: z.string().nullish(),
		task: z
			.looseObject({ id: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
	}),
	'horizons.horizonsEditWebsiteV1': z.looseObject({
		website_url: z.string(),
		website_id: z.string().nullish(),
		task: z
			.looseObject({ id: z.string().nullish(), state: z.string().nullish() })
			.nullish(),
	}),
	'horizons.horizonsListWebsiteBackupsV1': z.array(
		z.looseObject({
			id: z.string().nullish(),
			created_at: z.string().nullish(),
			size_bytes: numeric.nullish(),
		}),
	),
	'horizons.horizonsPublishWebsiteV1': z.looseObject({
		status: z.string(),
		published_url: z.string().nullish(),
		website_url: z.string().nullish(),
		website_id: z.string().nullish(),
	}),
	'horizons.horizonsGetWebsiteV1': z.looseObject({
		website_url: z.string().nullish(),
		published_at: z.string().nullish(),
		is_template: z.boolean().nullish(),
		is_in_progress: z.boolean().nullish(),
		is_generating: z.boolean().nullish(),
		actions_in_progress: z.array(z.string()).nullish(),
		has_ecommerce_store: z.boolean().nullish(),
	}),
	'horizons.horizonsGetWebsiteDownloadV1': z.looseObject({
		download: z.looseObject({ status: z.string().nullish() }).nullable(),
		next_live_download_at: z.string().nullish(),
	}),
	'horizons.horizonsGetWebsiteBuildTaskV1': z.looseObject({
		id: z.string(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		reason_code: z.string().nullish(),
		message: z.string().nullish(),
		summary: z.string().nullish(),
	}),
	'horizons.horizonsStartWebsiteDownloadV1': z.looseObject({
		version: z.string().nullish(),
		status: z.string(),
		step: z.string().nullish(),
		started_at: z.string().nullish(),
		url: z.string().nullish(),
		size_bytes: numeric.nullish(),
		expires_at: z.string().nullish(),
		error_code: z.string().nullish(),
		backup_id: z.string().nullish(),
		backup_created_at: z.string().nullish(),
	}),
	'hosting.hostingCreateAccountBackupV1': z.looseObject({
		id: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		error: z.string().nullish(),
		archive_id: z.string().nullish(),
		snapshot_id: z.string().nullish(),
	}),
	'hosting.hostingListAccountBackupRequestsV1': z.array(
		z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			error: z.string().nullish(),
			archive_id: z.string().nullish(),
			snapshot_id: z.string().nullish(),
		}),
	),
	'hosting.hostingListAccountBackupRestoresV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			snapshot_name: z.string().nullish(),
			domain: z.string().nullish(),
			paths: z.array(z.string()).nullish(),
			database_name: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			error: z.string().nullish(),
			error_code: z.string().nullish(),
			created_at: z.string().nullish(),
			completed_at: z.string().nullish(),
			children: z.array(z.json()).nullish(),
		}),
	),
	'hosting.hostingListBackupSnapshotsV1': z.array(
		z.looseObject({
			archive_id: z.string().nullish(),
			snapshot_id: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			origin: z.string().nullish(),
			created_at: z.string().nullish(),
			size_bytes: numeric.nullish(),
		}),
	),
	'hosting.hostingRestoreDatabaseFromBackupV1': z.looseObject({ id: numeric }),
	'hosting.hostingRestoreFilesFromBackupV1': z.looseObject({ id: numeric }),
	'hosting.hostingClearWebsiteCacheV1': z.looseObject({ message: z.string() }),
	'hosting.hostingGetCacheStatusV1': z.looseObject({
		is_enabled: z.boolean(),
		is_cacheless_mode_enabled: z.boolean().nullish(),
	}),
	'hosting.hostingToggleCachelessModeV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingToggleWebsiteCacheV1': z.looseObject({ message: z.string() }),
	'hosting.hostingDisableCDNV1': z.looseObject({ message: z.string() }),
	'hosting.hostingEnableCDNV1': z.looseObject({ message: z.string() }),
	'hosting.hostingPurgeCDNCacheV1': z.looseObject({ message: z.string() }),
	'hosting.hostingGetCDNStatusV1': z.looseObject({ is_enabled: z.boolean() }),
	'hosting.hostingGenerateWebsiteImagesV1': z.looseObject({
		generation_id: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string(),
		result: z.looseObject({}).nullish(),
	}),
	'hosting.hostingGetWebsiteImageGenerationResultV1': z.looseObject({
		generation_id: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string(),
		result: z.looseObject({}).nullish(),
	}),
	'hosting.hostingListAccountCronJobsV1': z.array(
		z.looseObject({
			uid: z.string().nullish(),
			username: z.string().nullish(),
			time: z.string().nullish(),
			command: z.string().nullish(),
		}),
	),
	'hosting.hostingCreateAccountCronJobV1': z.looseObject({
		uid: z.string(),
		username: z.string().nullish(),
		time: z.string().nullish(),
		command: z.string().nullish(),
	}),
	'hosting.hostingDeleteAccountCronJobV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingGetCronJobOutputV1': z.looseObject({ output: z.string() }),
	'hosting.hostingListAccountDatabasesV1': z.looseObject({
		data: z.array(
			z.looseObject({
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
	'hosting.hostingCreateAccountDatabaseV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingDeleteAccountDatabaseV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingCreateDatabaseRemoteConnectionV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingDeleteDatabaseRemoteConnectionV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingListDatabaseRemoteConnectionsV1': z.array(
		z.looseObject({
			database_name: z.string().nullish(),
			database_user: z.string().nullish(),
			ip: z.string().nullish(),
		}),
	),
	'hosting.hostingRepairDatabaseV1': z.looseObject({ message: z.string() }),
	'hosting.hostingSetupWebsiteDatabaseV1': z.looseObject({
		database: z.looseObject({
			name: z.string().nullish(),
			user: z.string().nullish(),
			host: z.string().nullish(),
			port: numeric.nullish(),
		}),
		env_var_keys: z.array(z.string()).nullish(),
	}),
	'hosting.hostingGetPhpMyAdminLinkV1': z.looseObject({ link: z.string() }),
	'hosting.hostingListAvailableDatacentersV1': z.array(
		z.looseObject({
			title: z.string().nullish(),
			code: z.string().nullish(),
			coordinates: z.looseObject({}).nullish(),
		}),
	),
	'hosting.hostingGenerateAFreeSubdomainV1': z.looseObject({
		domain: z.string(),
	}),
	'hosting.hostingListWebsiteParkedDomainsV1': z.array(
		z.looseObject({
			username: z.string().nullish(),
			domain: z.string().nullish(),
			parent_domain: z.string().nullish(),
			root_directory: z.string().nullish(),
			type: z.string().nullish(),
		}),
	),
	'hosting.hostingCreateWebsiteParkedDomainV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingDeleteWebsiteParkedDomainV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingListWebsiteSubdomainsV1': z.array(
		z.looseObject({
			username: z.string().nullish(),
			domain: z.string().nullish(),
			parent_domain: z.string().nullish(),
			root_directory: z.string().nullish(),
			subdomain: z.string().nullish(),
		}),
	),
	'hosting.hostingCreateWebsiteSubdomainV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingVerifyDomainOwnershipV1': z.looseObject({
		domain: z.string(),
		is_accessible: z.boolean().nullish(),
		txt_to_verify: z.string().nullish(),
	}),
	'hosting.hostingGenerateUploadURLV1': z.looseObject({ url: z.string() }),
	'hosting.hostingListWebsiteFilesAndDirectoriesV1': z.looseObject({
		path: z.string().nullish(),
		items: z.array(
			z.looseObject({ name: z.string().nullish(), type: z.string().nullish() }),
		),
		total_items: numeric.nullish(),
		total_items_current_page: numeric.nullish(),
		offset: numeric.nullish(),
	}),
	'hosting.hostingGetWebsiteFileContentV1': z.looseObject({
		path: z.string().nullish(),
		content: z.string().nullish(),
		from_line: numeric.nullish(),
		total_lines: numeric.nullish(),
		size_bytes: numeric.nullish(),
	}),
	'hosting.hostingListGitAutoDeploymentsV1': z.looseObject({
		data: z.array(
			z.looseObject({
				uuid: z.string().nullish(),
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
	'hosting.hostingGetGitAutoDeploymentSettingsV1': z.looseObject({
		installation_uuid: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		owner: z.string().nullish(),
		repository: z.string().nullish(),
		branch: z.string().nullish(),
		directory: z.string().nullish(),
		source_directory: z.string().nullish(),
	}),
	'hosting.hostingUpdateGitAutoDeploymentSettingsV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingDeleteGitAutoDeploymentSettingsV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingGetGitAutoDeploymentLogsV1': z.looseObject({
		logs: z.string().nullable(),
		lines: numeric.nullish(),
	}),
	'hosting.hostingListGitInstallationsV1': z.array(
		z.looseObject({
			uuid: z.string().nullish(),
			provider: z.string().nullish(),
			account_login: z.string().nullish(),
			account_type: z.string().nullish(),
			account_avatar_url: z.string().nullish(),
			status: z.string().nullish(),
			installed_at: z.string().nullish(),
			created_at: z.string().nullish(),
			has_oauth: z.boolean().nullish(),
		}),
	),
	'hosting.hostingListGitInstallationRepositoriesV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			full_name: z.string().nullish(),
			owner: z.string().nullish(),
			is_private: z.boolean().nullish(),
			html_url: z.string().nullish(),
			clone_url: z.string().nullish(),
			default_branch: z.string().nullish(),
		}),
	),
	'hosting.hostingDeployWebsiteGitRepositoryV1': z.looseObject({
		is_success: z.boolean(),
		output: z.string().nullish(),
	}),
	'hosting.hostingListWebsiteGitRepositoriesV1': z.array(
		z.looseObject({
			repository_url: z.string().nullish(),
			branch: z.string().nullish(),
			directory: z.string().nullish(),
			webhook: z.looseObject({}).nullish(),
		}),
	),
	'hosting.hostingGetGitSSHPublicKeyV1': z.looseObject({
		public_key: z.string().nullable(),
	}),
	'hosting.hostingGenerateGitSSHKeyV1': z.looseObject({
		public_key: z.string().nullable(),
	}),
	'hosting.hostingSubmitHeadlessBuildReportV1': z.looseObject({
		id: numeric,
		run_id: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'hosting.hostingGetJobStatusV1': z.looseObject({
		id: z.string().nullish(),
		operation_name: z.string().nullish(),
		status: z.string(),
		error: z.looseObject({ message: z.string().nullish() }).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'hosting.hostingListNodeJSBuildsV1': z.looseObject({
		data: z.array(
			z.looseObject({
				uuid: z.string().nullish(),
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
	'hosting.hostingStartNodeJsBuildV1': z.looseObject({
		uuid: z.string(),
		state: z.string().nullish(),
		options: z.looseObject({}).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'hosting.hostingGetNodeJsBuildSettingsV1': z.looseObject({
		node_version: numeric.nullish(),
		app_type: z.string().nullish(),
		root_directory: z.string().nullish(),
		output_directory: z.string().nullish(),
		build_script: z.string().nullish(),
		entry_file: z.string().nullish(),
		package_manager: z.string().nullish(),
		runtime: z.string().nullish(),
	}),
	'hosting.hostingUpdateNodeJsBuildSettingsV1': z.looseObject({
		node_version: numeric.nullish(),
		app_type: z.string().nullish(),
		root_directory: z.string().nullish(),
		output_directory: z.string().nullish(),
		build_script: z.string().nullish(),
		entry_file: z.string().nullish(),
		package_manager: z.string().nullish(),
		runtime: z.string().nullish(),
	}),
	'hosting.hostingGetNodeJsBuildSettingsFromArchiveV1': z.looseObject({
		app_type: z.string().nullish(),
		node_version: numeric.nullish(),
		root_directory: z.string().nullish(),
		output_directory: z.string().nullish(),
		build_script: z.string().nullish(),
		entry_file: z.string().nullish(),
		package_manager: z.string().nullish(),
		runtime: z.string().nullish(),
		available_scripts: z.array(z.string()).nullish(),
	}),
	'hosting.hostingGetNodeJsBuildSettingsFromRepositoryV1': z.looseObject({
		app_type: z.string().nullish(),
		node_version: numeric.nullish(),
		root_directory: z.string().nullish(),
		output_directory: z.string().nullish(),
		build_script: z.string().nullish(),
		entry_file: z.string().nullish(),
		package_manager: z.string().nullish(),
		runtime: z.string().nullish(),
		available_scripts: z.array(z.string()).nullish(),
	}),
	'hosting.hostingAnalyseFailedNodeJsBuildV1': z.looseObject({
		analysis: z.string().nullable(),
		solution: z.string().nullish(),
	}),
	'hosting.hostingGetNodeJsBuildDetailsV1': z.looseObject({
		uuid: z.string(),
		state: z.string().nullish(),
		options: z.looseObject({}).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'hosting.hostingGetNodeJSBuildLogsV1': z.looseObject({
		logs: z.string().nullable(),
		lines: numeric.nullish(),
	}),
	'hosting.hostingGetNodeJsRuntimeLogsV1': z.looseObject({
		logs: z.array(z.looseObject({})),
		started_at: z.string().nullish(),
		total_lines: numeric.nullish(),
		last_deployed_at: z.string().nullish(),
	}),
	'hosting.hostingClearNodeJsRuntimeLogsV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingRestartNodeJsApplicationV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingListNodeJsVulnerabilitiesV1': z.array(
		z.looseObject({
			package_name: z.string().nullish(),
			installed_version: z.string().nullish(),
			is_direct: z.boolean().nullish(),
			is_patchable: z.boolean().nullish(),
			fix_version: z.string().nullish(),
			vulnerability_id: z.string().nullish(),
			severity: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			cvss_score: numeric.nullish(),
			cve: z.string().nullish(),
			cwe: z.string().nullish(),
			url: z.string().nullish(),
			published_at: z.string().nullish(),
			is_patching_in_progress: z.boolean().nullish(),
		}),
	),
	'hosting.hostingPatchNodeJsVulnerabilitiesV1': z.looseObject({
		pr_url: z.string(),
		pr_number: numeric.nullish(),
		head_branch: z.string().nullish(),
		patched_vulnerability_ids: z.array(z.string()).nullish(),
	}),
	'hosting.hostingListWebsiteSetupsV1': z.array(
		z.looseObject({
			domain: z.string().nullish(),
			username: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			error: z.json().nullish(),
		}),
	),
	'hosting.hostingStartWebsiteSetupV1': z.looseObject({
		domain: z.string().nullish(),
		username: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		error: z.looseObject({}).nullish(),
	}),
	'hosting.hostingListOrdersV1': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
				created_at: z.string().nullish(),
				status: z.string().nullish(),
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
	'hosting.hostingResetPHPExtensionsV1': z.looseObject({ message: z.string() }),
	'hosting.hostingGetPHPDetailsV1': z.looseObject({
		php_version: z.string().nullish(),
		php_version_full: z.string().nullish(),
		php_versions: z
			.looseObject({
				supported: z.record(z.string(), z.json()).nullish(),
				unsupported: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		options: z.record(z.string(), z.json()).nullish(),
		extensions: z.record(z.string(), z.json()).nullish(),
		conflicting_extensions: z.array(z.array(z.string())).nullish(),
	}),
	'hosting.hostingUpdatePHPExtensionsV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingUpdatePHPOptionsV1': z.looseObject({ message: z.string() }),
	'hosting.hostingGetPocketBaseBackendV1': z.looseObject({
		instance_id: z.string().nullish(),
		domain: z.string().nullish(),
		api_url: z.string().nullish(),
		admin_url: z.string().nullish(),
		state: z.string().nullish(),
		failure_reason: z.string().nullish(),
		retry_after_seconds: numeric.nullish(),
		version: z.string().nullish(),
		next_steps: z.array(z.string()).nullish(),
	}),
	'hosting.hostingCreatePocketBaseBackendV1': z.looseObject({
		instance_id: z.string().nullish(),
		domain: z.string().nullish(),
		api_url: z.string().nullish(),
		admin_url: z.string().nullish(),
		superuser_email: z.string().nullish(),
		state: z.string().nullish(),
		version: z.string().nullish(),
		next_steps: z.array(z.string()).nullish(),
	}),
	'hosting.hostingDeletePocketBaseBackendV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingListAccountPocketBaseBackendsV1': z.array(
		z.looseObject({
			instance_id: z.string().nullish(),
			domain: z.string().nullish(),
			api_url: z.string().nullish(),
			admin_url: z.string().nullish(),
			state: z.string().nullish(),
			failure_reason: z.string().nullish(),
			retry_after_seconds: numeric.nullish(),
			version: z.string().nullish(),
			disk_usage_kb: numeric.nullish(),
		}),
	),
	'hosting.hostingSetPocketBaseSuperuserV1': z.looseObject({
		domain: z.string(),
		superuser_email: z.string().nullish(),
	}),
	'hosting.hostingListWebsiteRedirectsV1': z.looseObject({
		data: z.array(z.looseObject({})),
		meta: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total: numeric.nullish(),
			})
			.nullish(),
	}),
	'hosting.hostingCreateWebsiteRedirectV1': z.looseObject({
		from: z.string(),
		to: z.string().nullish(),
	}),
	'hosting.hostingDeleteWebsiteRedirectV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingListServiceNoticesV1': z.looseObject({
		data: z.array(
			z.looseObject({ type: z.string().nullish(), ip: z.string().nullish() }),
		),
		meta: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total: numeric.nullish(),
			})
			.nullish(),
	}),
	'hosting.hostingDisableSSHAccessV1': z.looseObject({ message: z.string() }),
	'hosting.hostingEnableSSHAccessV1': z.looseObject({ message: z.string() }),
	'hosting.hostingListSSHKeysV1': z.array(
		z.looseObject({
			name: z.string().nullish(),
			public_key: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'hosting.hostingAddSSHKeyV1': z.looseObject({
		name: z.string(),
		public_key: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'hosting.hostingDeleteSSHKeyV1': z.looseObject({ message: z.string() }),
	'hosting.hostingGetSSHAccessStatusV1': z.looseObject({
		is_enabled: z.boolean(),
	}),
	'hosting.hostingInstallSSLV1': z.looseObject({ message: z.string() }),
	'hosting.hostingGetSSLStatusV1': z.looseObject({
		status: z.string(),
		provider: z.string().nullish(),
		is_lifetime: z.boolean().nullish(),
		is_https_redirect_enabled: z.boolean().nullish(),
		expires_at: z.string().nullish(),
		last_error: z.string().nullish(),
	}),
	'hosting.hostingToggleHTTPSRedirectV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingUninstallSSLV1': z.looseObject({ message: z.string() }),
	'hosting.hostingListWebsitesV1': z.looseObject({
		data: z.array(z.looseObject({ created_at: z.string().nullish() })),
		meta: z
			.looseObject({
				current_page: numeric.nullish(),
				per_page: numeric.nullish(),
				total: numeric.nullish(),
			})
			.nullish(),
	}),
	'hosting.hostingDeleteWebsiteV1': z.looseObject({ message: z.string() }),
	'hosting.hostingGetWebsiteErrorLogsV1': z.looseObject({
		logs: z.array(z.string()),
	}),
	'hosting.hostingDeleteWebsiteSubdomainV2': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingUpdatePHPVersionV2': z.looseObject({ job_id: z.string() }),
	'hosting.hostingDeployStaticSiteArchiveV2': z.looseObject({
		job_id: z.string(),
	}),
	'managedApps.managedAppsGetActionV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsListActionsV1': z.looseObject({
		data: z.array(
			z.looseObject({
				id: numeric.nullish(),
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
	'managedApps.managedAppsGetApplicationContainersV1': z.array(
		z.looseObject({
			service: z.string().nullish(),
			state: z.string().nullish(),
			health: z.string().nullish(),
			is_main: z.boolean().nullish(),
		}),
	),
	'managedApps.managedAppsGetApplicationSettingsV1': z.looseObject({
		project_name: z.string(),
		content: z.string().nullish(),
		environment: z.string().nullish(),
	}),
	'managedApps.managedAppsDeleteApplicationV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsDeployApplicationV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsListApplicationsV1': z.array(
		z.looseObject({
			project_name: z.string().nullish(),
			state: z.string().nullish(),
			application: z
				.looseObject({ id: numeric.nullish(), name: z.string().nullish() })
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'managedApps.managedAppsGetApplicationLogsV1': z.array(
		z.looseObject({
			service: z.string().nullish(),
			entries: z.array(z.json()).nullish(),
		}),
	),
	'managedApps.managedAppsRestartApplicationV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsRunApplicationActionV1': z.record(
		z.string(),
		z.json(),
	),
	'managedApps.managedAppsSaveApplicationSettingsV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsStartApplicationV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsStopApplicationV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsUpdateApplicationV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsListVirtualMachineBackupsV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			type: z.string().nullish(),
			state: z.string().nullish(),
			size: numeric.nullish(),
			created_at: z.string().nullish(),
			completed_at: z.string().nullish(),
		}),
	),
	'managedApps.managedAppsRestoreVirtualMachineBackupV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsGetCatalogAppV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		slug: z.string().nullish(),
		category: z.string().nullish(),
		family: z.string().nullish(),
		channels: z.array(z.looseObject({})).nullish(),
		login_username: z.string().nullish(),
		version: z.string().nullish(),
		documentation_url: z.string().nullish(),
		kb_url: z.string().nullish(),
		is_recommended: z.boolean().nullish(),
		variables: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'managedApps.managedAppsListCatalogAppsV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			category: z.string().nullish(),
			family: z.string().nullish(),
			channels: z.array(z.json()).nullish(),
			login_username: z.string().nullish(),
			version: z.string().nullish(),
			documentation_url: z.string().nullish(),
			kb_url: z.string().nullish(),
			is_recommended: z.boolean().nullish(),
		}),
	),
	'managedApps.managedAppsListDataCentersV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			code: z.string().nullish(),
			name: z.string().nullish(),
			city: z.string().nullish(),
			location: z.string().nullish(),
			continent: z.string().nullish(),
		}),
	),
	'managedApps.managedAppsRenameFirewallV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		is_synced: z.boolean().nullish(),
		rules_count: numeric.nullish(),
		rules: z
			.array(
				z.looseObject({
					id: numeric.nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.managedAppsRemoveFirewallV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsDeactivateFirewallOnVirtualMachineV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsActivateFirewallOnVirtualMachineV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsListFirewallsV1': z.array(
		z.looseObject({
			id: numeric.nullish(),
			name: z.string().nullish(),
			is_enabled: z.boolean().nullish(),
			is_synced: z.boolean().nullish(),
			rules_count: numeric.nullish(),
			rules: z.array(z.json()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'managedApps.managedAppsCreateFirewallV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		is_synced: z.boolean().nullish(),
		rules_count: numeric.nullish(),
		rules: z
			.array(
				z.looseObject({
					id: numeric.nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.managedAppsEditFirewallRuleV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		is_synced: z.boolean().nullish(),
		rules_count: numeric.nullish(),
		rules: z
			.array(
				z.looseObject({
					id: numeric.nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.managedAppsRemoveFirewallRuleV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		is_synced: z.boolean().nullish(),
		rules_count: numeric.nullish(),
		rules: z
			.array(
				z.looseObject({
					id: numeric.nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.managedAppsAddFirewallRuleV1': z.looseObject({
		id: numeric,
		name: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		is_synced: z.boolean().nullish(),
		rules_count: numeric.nullish(),
		rules: z
			.array(
				z.looseObject({
					id: numeric.nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.managedAppsSyncFirewallsV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsGetVirtualMachineSnapshotV1': z.looseObject({
		id: numeric,
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		expires_at: z.string().nullish(),
	}),
	'managedApps.managedAppsTakeVirtualMachineSnapshotV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsDeleteVirtualMachineSnapshotV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsRestoreVirtualMachineSnapshotV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsGetVirtualMachineV1': z.looseObject({
		id: z.string(),
		hostname: z.string().nullish(),
		data_center: z
			.looseObject({ id: numeric.nullish(), name: z.string().nullish() })
			.nullish(),
		state: z.string().nullish(),
		action_lock: z.string().nullish(),
		domains: z.array(z.looseObject({ state: z.string().nullish() })).nullish(),
		ip_addresses: z.array(z.string()).nullish(),
		cpu_count: numeric.nullish(),
		memory_bytes: numeric.nullish(),
		disk_bytes: numeric.nullish(),
		bandwidth_bytes: numeric.nullish(),
		applications: z
			.array(
				z.looseObject({
					state: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsListVirtualMachinesV1': z.array(
		z.looseObject({
			id: z.string().nullish(),
			hostname: z.string().nullish(),
			data_center: z.json().nullish(),
			state: z.string().nullish(),
			action_lock: z.string().nullish(),
			domains: z.array(z.json()).nullish(),
			ip_addresses: z.array(z.string()).nullish(),
			cpu_count: numeric.nullish(),
			memory_bytes: numeric.nullish(),
			disk_bytes: numeric.nullish(),
			bandwidth_bytes: numeric.nullish(),
			applications: z.array(z.json()).nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'managedApps.managedAppsGetVirtualMachineMetricsV1': z.looseObject({
		period: z.string(),
		resolution: z.string().nullish(),
		points: z.array(z.looseObject({})).nullish(),
	}),
	'managedApps.managedAppsRecreateVirtualMachineWithApplicationV1':
		z.looseObject({
			id: numeric,
			virtual_machine_id: z.string().nullish(),
			action: z.string().nullish(),
			state: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	'managedApps.managedAppsRecreateVirtualMachineInAnotherDataCenterV1':
		z.looseObject({
			id: numeric,
			virtual_machine_id: z.string().nullish(),
			action: z.string().nullish(),
			state: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	'managedApps.managedAppsRestartVirtualMachineWithoutShutdownV1':
		z.looseObject({
			id: numeric,
			virtual_machine_id: z.string().nullish(),
			action: z.string().nullish(),
			state: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	'managedApps.managedAppsSetupVirtualMachineV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.managedAppsPowerOnVirtualMachineV1': z.looseObject({
		id: numeric,
		virtual_machine_id: z.string().nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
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
	'hosting.hostingGenerateImagesV1': z.looseObject({
		generation_id: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string(),
		result: z
			.union([
				z.looseObject({}),
				z.looseObject({}),
				z.record(z.string(), z.json()),
			])
			.nullish(),
	}),
	'hosting.hostingGetGenerationResultV1': z.looseObject({
		generation_id: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string(),
		result: z
			.union([
				z.looseObject({}),
				z.looseObject({}),
				z.record(z.string(), z.json()),
			])
			.nullish(),
	}),
	'hosting.hostingShowAIOptionStatusV1': z.looseObject({
		is_llmstxt_enabled: z.boolean().nullable(),
		is_web2agent_enabled: z.boolean().nullish(),
	}),
	'hosting.hostingSetAIOptionStatusV1': z.looseObject({ message: z.string() }),
	'hosting.hostingCheckIfWordPressInstallationsAreValidV1': z.array(
		z.looseObject({
			software_id: z.string().nullish(),
			is_valid: z.boolean().nullish(),
		}),
	),
	'hosting.hostingDetectWordPressInstallationsV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingImportWordPressWebsiteV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingInstallWordPressV1': z.looseObject({ message: z.string() }),
	'hosting.hostingListWordPressInstallationsV1': z.array(
		z.looseObject({
			id: z.string().nullish(),
			username: z.string().nullish(),
			domain: z.string().nullish(),
			site_title: z.string().nullish(),
			url: z.string().nullish(),
			directory: z.string().nullish(),
			language: z.string().nullish(),
			login: z.string().nullish(),
			email: z.string().nullish(),
			is_valid: z.boolean().nullish(),
			validation_error: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'hosting.hostingListAvailableWordPressCoreUpdatesV1': z.array(
		z.looseObject({
			version: z.string().nullish(),
			type: z.string().nullish(),
			url: z.string().nullish(),
		}),
	),
	'hosting.hostingResetWordPressSiteURLV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingShowWordPressSiteURLV1': z.looseObject({
		site_url: z.string().nullable(),
		home: z.string().nullish(),
	}),
	'hosting.hostingShowWordPressCoreVersionV1': z.looseObject({
		version: z.string(),
		vulnerabilities: z.array(z.looseObject({})).nullish(),
	}),
	'hosting.hostingUpdateWordPressCoreV1': z.looseObject({ job_id: z.string() }),
	'hosting.hostingPurgeLiteSpeedCacheV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingShowLiteSpeedCacheStatusV1': z.looseObject({
		is_installed: z.boolean(),
		is_active: z.boolean().nullish(),
	}),
	'hosting.hostingCreateLoginLinksV1': z.looseObject({
		login: z.string().nullable(),
		fallback: z.string().nullish(),
		default: z.string().nullish(),
	}),
	'hosting.hostingShowMaintenanceStatusV1': z.looseObject({
		status: z.string(),
	}),
	'hosting.hostingToggleMaintenanceModeV1': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingShowMemcachedObjectCacheStatusV1': z.looseObject({
		status: z.string(),
	}),
	'hosting.hostingDeactivateWordPressPluginV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingListAvailableWordPressPluginsV1': z.array(
		z.looseObject({
			slug: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			onboarding_description_slug: z.string().nullish(),
			recommended_description_slug: z.string().nullish(),
			link: z.string().nullish(),
			version: z.string().nullish(),
			required_wordpress_version: z.string().nullish(),
			required_php_version: z.string().nullish(),
			is_plan_upgrade_needed: z.boolean().nullish(),
		}),
	),
	'hosting.hostingListInstalledWordPressPluginsV1': z.array(
		z.looseObject({
			name: z.string().nullish(),
			title: z.string().nullish(),
			version: z.string().nullish(),
			status: z.string().nullish(),
			update: z.string().nullish(),
			vulnerabilities: z.array(z.json()).nullish(),
		}),
	),
	'hosting.hostingSearchWordPressPluginsV1': z.array(
		z.looseObject({
			slug: z.string().nullish(),
			title: z.string().nullish(),
			icons: z.looseObject({}).nullish(),
			description: z.string().nullish(),
		}),
	),
	'hosting.hostingListSuggestedWordPressPluginsV1': z.array(
		z.looseObject({
			website_type: z.string().nullish(),
			plugins: z.array(z.json()).nullish(),
		}),
	),
	'hosting.hostingCheckIfWooCommerceIsInstalledV1': z.looseObject({
		is_installed: z.boolean(),
	}),
	'hosting.hostingUpdateWordPressPluginsV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingActivateWordPressThemeV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingInstallWordPressThemeV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingListInstalledWordPressThemesV1': z.array(
		z.looseObject({
			name: z.string().nullish(),
			title: z.string().nullish(),
			version: z.string().nullish(),
			status: z.string().nullish(),
			update: z.string().nullish(),
			vulnerabilities: z.array(z.json()).nullish(),
		}),
	),
	'hosting.hostingListWordPressThemesV1': z.array(
		z.looseObject({
			slug: z.string().nullish(),
			title: z.string().nullish(),
			url: z.string().nullish(),
			featured_image_url: z.string().nullish(),
			full_image_url: z.string().nullish(),
			description: z.string().nullish(),
			logo_url: z.string().nullish(),
			is_plan_upgrade_needed: z.boolean().nullish(),
		}),
	),
	'hosting.hostingUpdateWordPressThemesV1': z.looseObject({
		message: z.string(),
	}),
	'hosting.hostingDeleteWordPressInstallationV2': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingToggleMemcachedObjectCacheV2': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingActivateWordPressPluginV2': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingDeployWordPressPluginV2': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingInstallWordPressPluginsV2': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingUninstallWordPressPluginsV2': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingUpdateHostingerWordPressPluginV2': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingDeployWordPressThemeV2': z.looseObject({
		job_id: z.string(),
	}),
	'hosting.hostingUninstallWordPressThemesV2': z.looseObject({
		job_id: z.string(),
	}),
};
