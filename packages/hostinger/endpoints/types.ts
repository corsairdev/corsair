import { FileInputSchema, FileOutputSchema } from 'corsair/http';
// https://github.com/hostinger/api/blob/main/openapi.json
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
function hasResult(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}
export const hostingerEndpointInputSchemas = {
	'billing.listCatalogItems': z.strictObject({
		category: z
			.enum(['DOMAIN', 'VPS', 'EMAIL', 'HOSTING', 'MANAGED_APPS'])
			.optional(),
		name: z.string().optional(),
	}),
	'billing.createPurchaseOrder': z.strictObject({
		body: z.strictObject({
			payment_method_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			items: z.array(
				z.strictObject({
					item_id: z.union([z.string(), z.number().int()]),
					quantity: z.number().int().optional(),
					metadata: z
						.strictObject({ domain: z.string().optional() })
						.optional(),
				}),
			),
			coupons: z.array(z.json()).optional(),
		}),
	}),
	'billing.claimPromotion': z.strictObject({ promotionCode: pathId }),
	'billing.listPromotions': z.strictObject({}),
	'billing.listSubscriptions': z.strictObject({}),
	'billing.disableAutoRenewal': z.strictObject({
		subscriptionId: pathId,
	}),
	'billing.enableAutoRenewal': z.strictObject({
		subscriptionId: pathId,
	}),
	'billing.renewSubscription': z.strictObject({
		subscriptionId: pathId,
		body: z
			.strictObject({
				payment_method_id: z
					.union([
						z.number().int(),
						z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
					])
					.optional(),
				coupons: z.array(z.json()).optional(),
			})
			.optional(),
	}),
	'billing.estimateUpgrade': z.strictObject({
		subscriptionId: pathId,
		body: z.strictObject({
			item_price_id: z.union([z.string(), z.number().int()]),
			quantity: z.number().int().optional(),
			coupons: z.array(z.json()).optional(),
		}),
	}),
	'billing.upgradeSubscription': z.strictObject({
		subscriptionId: pathId,
		body: z.strictObject({
			item_price_id: z.union([z.string(), z.number().int()]),
			quantity: z.number().int().optional(),
			payment_method_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			coupons: z.array(z.json()).optional(),
		}),
	}),
	'dns.checkPropagation': z.strictObject({
		domain: pathId,
		type: pathId,
	}),
	'dns.getSnapshot': z.strictObject({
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
	'dns.listSnapshots': z.strictObject({ domain: pathId }),
	'dns.restoreSnapshot': z.strictObject({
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
	'dns.listRecords': z.strictObject({ domain: pathId }),
	'dns.deleteRecords': z.strictObject({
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
	'dns.addRecord': z.strictObject({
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
	'dns.updateRecord': z.strictObject({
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
	'dns.resetRecords': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			sync: z.boolean().optional(),
			reset_email_records: z.boolean().optional(),
			whitelisted_record_types: z.array(z.string()).optional(),
		}),
	}),
	'dns.validateRecords': z.strictObject({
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
	'domains.suggestNamesFromDescription': z.strictObject({
		body: z.strictObject({ description: z.string(), limit: z.number().int() }),
	}),
	'domains.suggestNamesFromDomain': z.strictObject({
		body: z.strictObject({ domain: z.string(), limit: z.number().int() }),
	}),
	'domains.checkAvailability': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			tlds: z.array(z.string()),
			with_alternatives: z.boolean().optional(),
		}),
	}),
	'domains.deleteFolder': z.strictObject({
		folderId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'domains.updateFolder': z.strictObject({
		folderId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string().optional(),
			sort_order: z.number().int().optional(),
		}),
	}),
	'domains.addToFolder': z.strictObject({
		folderId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ domains: z.array(z.string()) }),
	}),
	'domains.removeFromFolder': z.strictObject({
		folderId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ domains: z.array(z.string()) }),
	}),
	'domains.listFolders': z.strictObject({}),
	'domains.createFolder': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			sort_order: z.number().int().optional(),
		}),
	}),
	'domains.getForwarding': z.strictObject({ domain: pathId }),
	'domains.updateForwarding': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			redirect_type: z.enum(['301', '302']),
			redirect_url: z.string(),
		}),
	}),
	'domains.deleteForwarding': z.strictObject({ domain: pathId }),
	'domains.createForwarding': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			redirect_type: z.enum(['301', '302']),
			redirect_url: z.string(),
		}),
	}),
	'domains.getPendingVerification': z.strictObject({
		domain: pathId,
	}),
	'domains.cancelVerification': z.strictObject({
		domain: pathId,
	}),
	'domains.getIncomingMove': z.strictObject({
		domain: pathId,
		force_sync: z.boolean().optional(),
	}),
	'domains.acceptMove': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			domain_contacts: z.strictObject({
				owner_id: z.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				]),
				admin_id: z.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				]),
				billing_id: z.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				]),
				tech_id: z.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				]),
			}),
		}),
	}),
	'domains.rejectMove': z.strictObject({
		domain: pathId,
	}),
	'domains.listIncomingMoves': z.strictObject({}),
	'domains.getOutgoingMove': z.strictObject({ domain: pathId }),
	'domains.startMove': z.strictObject({
		domain: pathId,
		body: z.strictObject({ new_customer_email: z.string() }),
	}),
	'domains.cancelMove': z.strictObject({
		domain: pathId,
	}),
	'domains.listOutgoingMoves': z.strictObject({}),
	'domains.claimFreeDomain': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			domain_contacts: z
				.strictObject({
					owner_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					admin_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					billing_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					tech_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
				})
				.optional(),
			additional_details: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'domains.enableLock': z.strictObject({ domain: pathId }),
	'domains.disableLock': z.strictObject({ domain: pathId }),
	'domains.get': z.strictObject({ domain: pathId }),
	'domains.list': z.strictObject({}),
	'domains.purchase': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			item_id: z.union([z.string(), z.number().int()]),
			payment_method_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			domain_contacts: z
				.strictObject({
					owner_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					admin_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					billing_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					tech_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
				})
				.optional(),
			additional_details: z.record(z.string(), z.json()).optional(),
			coupons: z.array(z.json()).optional(),
		}),
	}),
	'domains.enablePrivacy': z.strictObject({
		domain: pathId,
	}),
	'domains.disablePrivacy': z.strictObject({
		domain: pathId,
	}),
	'domains.getRenewalInfo': z.strictObject({
		domain: pathId,
	}),
	'domains.completeSetup': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			domain_contacts: z
				.strictObject({
					owner_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					admin_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					billing_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					tech_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
				})
				.optional(),
			additional_details: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'domains.updateNameservers': z.strictObject({
		domain: pathId,
		body: z.strictObject({
			ns1: z.string(),
			ns2: z.string(),
			ns3: z.string().optional(),
			ns4: z.string().optional(),
		}),
	}),
	'domains.claimFreeTransfer': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			auth_code: z.string().nullish(),
			domain_contacts: z
				.strictObject({
					owner_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					admin_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					billing_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					tech_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
				})
				.optional(),
			should_keep_ns: z.boolean().optional(),
		}),
	}),
	'domains.getTransfer': z.strictObject({ domain: pathId }),
	'domains.listTransfers': z.strictObject({}),
	'domains.startTransfer': z.strictObject({
		body: z.strictObject({
			domain: z.string(),
			auth_code: z.string().nullish(),
			domain_contacts: z
				.strictObject({
					owner_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					admin_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					billing_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
					tech_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^\d+$/)
								.transform(Number)
								.pipe(z.number().int()),
						])
						.optional(),
				})
				.optional(),
			should_keep_ns: z.boolean().optional(),
		}),
	}),
	'domains.changeWhoisProfile': z.strictObject({
		body: z.strictObject({
			new_whois_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			domain: z.string(),
			change_for: z.array(z.enum(['owner', 'admin', 'billing', 'tech'])),
		}),
	}),
	'domains.setDefaultWhoisProfile': z.strictObject({
		whoisId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'domains.clearDefaultWhoisProfile': z.strictObject({
		whoisId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'domains.getWhoisProfile': z.strictObject({
		whoisId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'domains.deleteWhoisProfile': z.strictObject({
		whoisId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'domains.listWhoisProfiles': z.strictObject({
		tld: z.string().optional(),
	}),
	'domains.createWhoisProfile': z.strictObject({
		body: z.strictObject({
			tld: z.string(),
			country: z.string(),
			entity_type: z.enum(['individual', 'organization']),
			tld_details: z.record(z.string(), z.json()).optional(),
			whois_details: z.record(z.string(), z.json()),
		}),
	}),
	'domains.getWhoisProfileUsage': z.strictObject({
		whoisId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'ecommerce.listDiscounts': z.strictObject({
		store_id: pathId,
		q: z.string().optional(),
		is_disabled: z.enum(['true', 'false']).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'ecommerce.createDiscount': z.strictObject({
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
	'ecommerce.emailInvoiceArchive': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			from: z.string(),
			to: z.string(),
			time_zone: z.string().optional(),
		}),
	}),
	'ecommerce.getStorefrontInstructions': z.strictObject({}),
	'ecommerce.cancelOrder': z.strictObject({
		store_id: pathId,
		order_id: pathId,
		body: z.strictObject({ notify_customer: z.boolean().optional() }),
	}),
	'ecommerce.fulfillOrder': z.strictObject({
		store_id: pathId,
		order_id: pathId,
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						line_item_id: z.union([z.string(), z.number().int()]),
						quantity: z.number().int(),
					}),
				)
				.optional(),
			tracking_number: z.string().optional(),
			tracking_url: z.string().optional(),
			notify_customer: z.boolean().optional(),
		}),
	}),
	'ecommerce.listOrderInvoices': z.strictObject({
		store_id: pathId,
		order_id: pathId,
	}),
	'ecommerce.listOrders': z.strictObject({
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
		display_id: z.union([z.string(), z.number().int()]).optional(),
		q: z.string().optional(),
		created_at_from: z.string().optional(),
		created_at_to: z.string().optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'ecommerce.markOrderRefunded': z.strictObject({
		store_id: pathId,
		order_id: pathId,
		body: z.strictObject({ amount: z.number().int().optional() }),
	}),
	'ecommerce.resendOrderEmail': z.strictObject({
		store_id: pathId,
		order_id: pathId,
	}),
	'ecommerce.getOrder': z.strictObject({
		store_id: pathId,
		order_id: pathId,
	}),
	'ecommerce.updateOrderTracking': z.strictObject({
		store_id: pathId,
		order_id: pathId,
		body: z.strictObject({
			tracking: z.array(
				z.strictObject({
					tracking_number: z.string(),
					url: z.string().nullish(),
				}),
			),
			fulfillment_id: z.union([z.string(), z.number().int()]).optional(),
			notify_customer: z.boolean().optional(),
		}),
	}),
	'ecommerce.removePaymentMethod': z.strictObject({
		store_id: pathId,
		store_payment_provider_id: pathId,
	}),
	'ecommerce.updatePaymentMethod': z.strictObject({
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
	'ecommerce.listPaymentProviders': z.strictObject({
		store_id: pathId,
		include_currency_unsupported: z.boolean().optional(),
	}),
	'ecommerce.getPrintfulConnection': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.disconnectPrintful': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.listPrintfulSuggestions': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.syncPrintfulProducts': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.changeProductType': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			product_ids: z.array(z.string()),
			type: z.enum(['physical', 'service', 'digital']),
		}),
	}),
	'ecommerce.deleteProduct': z.strictObject({
		store_id: pathId,
		product_id: pathId,
	}),
	'ecommerce.updateProduct': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			seo_settings: z
				.strictObject({
					title: z.string().optional(),
					description: z.string().optional(),
					slug: z.string().optional(),
				})
				.optional(),
			collection_changes: z
				.strictObject({
					add: z
						.array(
							z.strictObject({ id: z.union([z.string(), z.number().int()]) }),
						)
						.optional(),
					remove: z
						.array(
							z.strictObject({ id: z.union([z.string(), z.number().int()]) }),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'ecommerce.createDigitalProduct': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			name: z.string(),
			price: z.number().int(),
			description: z.string().nullish(),
			currency: z.string().nullish(),
			download_url: z.string().nullish(),
		}),
	}),
	'ecommerce.listProducts': z.strictObject({
		store_id: pathId,
		product_ids: z.array(z.string()).optional(),
		status: z
			.array(z.enum(['draft', 'proposed', 'published', 'rejected', 'archived']))
			.optional(),
		q: z.string().optional(),
		include: z.array(z.enum(['variants', 'media'])).optional(),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'ecommerce.createPhysicalProduct': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			name: z.string(),
			price: z.number().int(),
			description: z.string().nullish(),
			currency: z.string().nullish(),
			seo_settings: z
				.strictObject({
					title: z.string().optional(),
					description: z.string().nullish(),
					slug: z.string().optional(),
				})
				.optional(),
		}),
	}),
	'ecommerce.previewProductTypeChange': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			product_ids: z.array(z.string()),
			type: z.enum(['physical', 'service', 'digital']),
		}),
	}),
	'ecommerce.sortProducts': z.strictObject({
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
					z.strictObject({
						id: z.union([z.string(), z.number().int()]),
						after_id: z.union([z.string(), z.number().int()]).nullable(),
					}),
				)
				.optional(),
		}),
	}),
	'ecommerce.attachProductImage': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		body: z.strictObject({
			image_url: z.string().optional(),
			object_name: z.string().optional(),
			is_thumbnail: z.boolean().nullish(),
		}),
	}),
	'ecommerce.listSalesChannels': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.createSalesChannel': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			type: z.enum(['custom', 'quick-link']),
			name: z.string().optional(),
			url: z.string().nullish(),
		}),
	}),
	'ecommerce.updateSalesChannel': z.strictObject({
		store_id: pathId,
		sales_channel_id: pathId,
		body: z.strictObject({
			name: z.string().nullish(),
		}),
	}),
	'ecommerce.listShippingProviders': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.deleteShippingRate': z.strictObject({
		store_id: pathId,
		zone_id: pathId,
		rate_id: pathId,
	}),
	'ecommerce.updateShippingRate': z.strictObject({
		store_id: pathId,
		zone_id: pathId,
		rate_id: pathId,
		body: z.strictObject({
			provider_id: z.union([z.string(), z.number().int()]).optional(),
			name: z.string().optional(),
			amount: z.number().int().optional(),
			min_subtotal: z.number().int().nullish(),
			max_subtotal: z.number().int().nullish(),
			min_weight: z.number().int().nullish(),
			max_weight: z.number().int().nullish(),
			preselected: z.boolean().optional(),
		}),
	}),
	'ecommerce.createShippingRate': z.strictObject({
		store_id: pathId,
		zone_id: pathId,
		body: z.strictObject({
			provider_id: z.union([z.string(), z.number().int()]).optional(),
			name: z.string().optional(),
			amount: z.number().int(),
			min_subtotal: z.number().int().nullish(),
			max_subtotal: z.number().int().nullish(),
			min_weight: z.number().int().nullish(),
			max_weight: z.number().int().nullish(),
			preselected: z.boolean().optional(),
		}),
	}),
	'ecommerce.setShipping': z.strictObject({
		store_id: pathId,
		body: z.strictObject({ price: z.number().int() }),
	}),
	'ecommerce.deleteShippingZone': z.strictObject({
		store_id: pathId,
		zone_id: pathId,
	}),
	'ecommerce.updateShippingZone': z.strictObject({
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
	'ecommerce.listShippingZones': z.strictObject({
		store_id: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'ecommerce.createShippingZone': z.strictObject({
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
	'ecommerce.deleteStore': z.strictObject({ store_id: pathId }),
	'ecommerce.renameStore': z.strictObject({
		store_id: pathId,
		body: z.strictObject({ name: z.string() }),
	}),
	'ecommerce.updateStoreSettings': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			company_name: z.string().optional(),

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
			invoice_logo_url: z.string().nullish(),
			measurement_system: z.enum(['metric', 'imperial']).optional(),
		}),
	}),
	'ecommerce.setOrderNotificationEmail': z.strictObject({
		store_id: pathId,
		body: z.strictObject({ company_email: z.string().email() }),
	}),
	'ecommerce.listStores': z.strictObject({
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'ecommerce.createStore': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			country_code: z.string().optional(),
			company_email: z.string().optional(),
			company_name: z.string().optional(),
			language: z.string().optional(),
			sales_channel: z
				.strictObject({
					type: z.enum(['custom']).optional(),
					external_id: z.union([z.string(), z.number().int()]).optional(),
				})
				.optional(),
		}),
	}),
	'ecommerce.getStoreMetadata': z.strictObject({ store_id: pathId }),
	'ecommerce.getSocialProfiles': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.updateSocialProfiles': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			facebook: z.string().nullish(),
			instagram: z.string().nullish(),
			tiktok: z.string().nullish(),
		}),
	}),
	'ecommerce.setTaxModel': z.strictObject({
		store_id: pathId,
		body: z.strictObject({
			tax_model: z.enum(['included_in_product_price', 'calculated_on_top']),
		}),
	}),
	'ecommerce.listTaxRegionCountries': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.deleteTaxRegion': z.strictObject({
		store_id: pathId,
		tax_region_id: pathId,
	}),
	'ecommerce.updateTaxRegion': z.strictObject({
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
	'ecommerce.listTaxRegions': z.strictObject({ store_id: pathId }),
	'ecommerce.createTaxRegion': z.strictObject({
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
	'ecommerce.setTaxRate': z.strictObject({
		store_id: pathId,
		tax_region_id: pathId,
		body: z.strictObject({
			code: z.string(),
			rate: z.number(),
			is_applied_to_shipping: z.boolean().optional(),
		}),
	}),
	'ecommerce.updateVariants': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		body: z.strictObject({
			variants: z
				.array(
					z.strictObject({
						variant_id: pathId,
						title: z.string().optional(),
						sku: z.string().optional(),
					}),
				)
				.min(1)
				.max(100),
		}),
	}),
	'ecommerce.deleteVariant': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		variant_id: pathId,
	}),
	'ecommerce.listVariants': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'ecommerce.createVariant': z.strictObject({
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
	'ecommerce.getWebhook': z.strictObject({
		store_id: pathId,
		endpoint_id: pathId,
	}),
	'ecommerce.deleteWebhook': z.strictObject({
		store_id: pathId,
		endpoint_id: pathId,
	}),
	'ecommerce.updateWebhook': z.strictObject({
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
			sales_channel_ids: z.array(z.string()).nullish(),
			enabled: z.boolean().optional(),
		}),
	}),
	'ecommerce.listWebhooks': z.strictObject({
		store_id: pathId,
	}),
	'ecommerce.createWebhook': z.strictObject({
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
	'ecommerce.listWebhookSamples': z.strictObject({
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
	'ecommerce.sendWebhookTest': z.strictObject({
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
	'gpu.getInstance': z.strictObject({
		instanceId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'gpu.deleteInstance': z.strictObject({
		instanceId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'gpu.deleteExposedService': z.strictObject({
		instanceId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		exposedServiceId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'gpu.listExposedServices': z.strictObject({
		instanceId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'gpu.exposeService': z.strictObject({
		instanceId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			name: z.string(),
			internal_port: z.number().int(),
			protocol: z.enum(['tcp', 'udp']),
			type: z.enum(['http', 'https']),
		}),
	}),
	'gpu.listInstances': z.strictObject({}),
	'gpu.createInstance': z.strictObject({
		body: z.strictObject({
			pool_instance_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			os_template_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			name: z.string(),
			public_keys: z.array(z.string()).optional(),
		}),
	}),
	'gpu.getMetrics': z.strictObject({
		instanceId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'gpu.listInstanceTypes': z.strictObject({
		poolId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'gpu.listOsTemplates': z.strictObject({
		poolId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		poolInstanceId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'gpu.listPools': z.strictObject({}),
	'horizons.cloneWebsite': z.strictObject({ websiteId: pathId }),
	'horizons.listWebsites': z.strictObject({}),
	'horizons.createWebsite': z.strictObject({
		body: z.strictObject({
			message: z.array(
				z.strictObject({ type: z.enum(['text']), text: z.string() }),
			),
		}),
	}),
	'horizons.editWebsite': z.strictObject({
		websiteId: pathId,
		body: z.strictObject({
			message: z.array(
				z.strictObject({ type: z.enum(['text']), text: z.string() }),
			),
		}),
	}),
	'horizons.listBackups': z.strictObject({
		websiteId: pathId,
	}),
	'horizons.publishWebsite': z.strictObject({
		websiteId: pathId,
		body: z.strictObject({ is_template: z.boolean().optional() }).optional(),
	}),
	'horizons.getWebsite': z.strictObject({ websiteId: pathId }),
	'horizons.getBuildTask': z.strictObject({
		websiteId: pathId,
		taskId: pathId,
	}),
	'hosting.createBackup': z.strictObject({ username: pathId }),
	'hosting.listBackupRequests': z.strictObject({
		username: pathId,
	}),
	'hosting.listRestores': z.strictObject({
		username: pathId,
		types: z
			.array(z.enum(['files', 'databases', 'websites', 'wordpress']))
			.optional(),
	}),
	'hosting.listBackupSnapshots': z.strictObject({
		username: pathId,
		types: z.array(z.enum(['files', 'databases'])).optional(),
	}),
	'hosting.restoreDatabase': z.strictObject({
		username: pathId,
		body: z.strictObject({
			archive_id: z.union([z.string(), z.number().int()]),
			snapshot_id: z.union([z.string(), z.number().int()]),
			database_name: z.string(),
		}),
	}),
	'hosting.restoreFiles': z.strictObject({
		username: pathId,
		body: z.strictObject({
			archive_id: z.union([z.string(), z.number().int()]),
			snapshot_id: z.union([z.string(), z.number().int()]),
			paths: z.array(z.string()),
		}),
	}),
	'hosting.clearCache': z.strictObject({
		username: pathId,
		domain: pathId,
		directory: z.string().optional(),
	}),
	'hosting.getCacheStatus': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.toggleCachelessMode': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'hosting.toggleCache': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'hosting.disableCdn': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.enableCdn': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.purgeCdnCache': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.getCdnStatus': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.generateWebsiteImages': z.strictObject({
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
			width: z.number().int().nullish(),
			height: z.number().int().nullish(),
			style: z.string().nullish(),
			color_guidance: z.string().nullish(),
		}),
	}),
	'hosting.getWebsiteImages': z.strictObject({
		username: pathId,
		domain: pathId,
		generation_id: pathId,
	}),
	'hosting.listCronJobs': z.strictObject({ username: pathId }),
	'hosting.createCronJob': z.strictObject({
		username: pathId,
		body: z.strictObject({ time: z.string(), command: z.string() }),
	}),
	'hosting.deleteCronJob': z.strictObject({
		username: pathId,
		uid: pathId,
	}),
	'hosting.getCronJobOutput': z.strictObject({
		username: pathId,
		uid: pathId,
	}),
	'hosting.listDatabases': z.strictObject({
		username: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		domain: z.string().optional(),
		is_assigned: z.boolean().optional(),
		search: z.string().optional(),
	}),
	'hosting.createDatabase': z.strictObject({
		username: pathId,
		body: z.strictObject({
			name: z.string(),
			user: z.string(),
			password: z.string(),
			website_domain: z.string(),
		}),
	}),
	'hosting.deleteDatabase': z.strictObject({
		username: pathId,
		name: pathId,
	}),
	'hosting.createRemoteConnection': z.strictObject({
		username: pathId,
		name: pathId,
		body: z.strictObject({ ip: z.string() }),
	}),
	'hosting.deleteRemoteConnection': z.strictObject({
		username: pathId,
		name: pathId,
		ip: z.string(),
	}),
	'hosting.listRemoteConnections': z.strictObject({
		username: pathId,
		domain: z.string().optional(),
	}),
	'hosting.repairDatabase': z.strictObject({
		username: pathId,
		name: pathId,
	}),
	'hosting.setUpDatabase': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z
			.strictObject({
				name: z.string().optional(),
				user: z.string().optional(),
			})
			.optional(),
	}),
	'hosting.listDataCenters': z.strictObject({
		order_id: z.union([
			z.number().int(),
			z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
		]),
	}),
	'hosting.generateFreeSubdomain': z.strictObject({}),
	'hosting.listParkedDomains': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.parkDomain': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ parked_domain: z.string() }),
	}),
	'hosting.removeParkedDomain': z.strictObject({
		username: pathId,
		domain: pathId,
		parkedDomain: pathId,
	}),
	'hosting.listSubdomains': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.createSubdomain': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			subdomain: z.string(),
			directory: z.string().nullish(),
			is_using_public_directory: z.boolean().optional(),
		}),
	}),
	'hosting.verifyDomainOwnership': z.strictObject({
		body: z.strictObject({ domain: z.string() }),
	}),
	'hosting.listFiles': z.strictObject({
		username: pathId,
		domain: pathId,
		directory: z.string().optional(),
		max_depth: z.number().int().optional(),
		max_items: z.number().int().optional(),
		offset: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		file_types: z
			.array(z.enum(['file', 'directory', 'symlink', 'other']))
			.optional(),
	}),
	'hosting.getFileContent': z.strictObject({
		username: pathId,
		domain: pathId,
		path: z.string(),
		from_line: z.number().int().optional(),
		max_lines: z.number().int().optional(),
	}),
	'hosting.listGitDeployments': z.strictObject({
		username: pathId,
		domain: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		states: z.array(z.enum(['deploying', 'completed', 'failed'])).optional(),
	}),
	'hosting.getGitDeploymentSettings': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.updateGitDeploymentSettings': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			installation_uuid: z.union([z.string(), z.number().int()]),
			owner: z.string(),
			repository: z.string(),
			branch: z.string(),
			directory: z.string().nullish(),
			source_directory: z.string().nullish(),
			is_enabled: z.boolean().optional(),
		}),
	}),
	'hosting.deleteGitDeploymentSettings': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.getGitDeploymentLogs': z.strictObject({
		username: pathId,
		domain: pathId,
		uuid: pathId,
	}),
	'hosting.listGitInstallations': z.strictObject({
		provider: z.enum(['github', 'gitlab', 'bitbucket']).optional(),
		status: z.enum(['pending', 'active', 'suspended']).optional(),
	}),
	'hosting.listInstallationRepositories': z.strictObject({
		uuid: pathId,
	}),
	'hosting.deployGitRepository': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			repository_url: z.string(),
			branch: z.string(),
			directory: z.string().nullish(),
		}),
	}),
	'hosting.listGitRepositories': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.getGitPublicKey': z.strictObject({ username: pathId }),
	'hosting.generateGitKey': z.strictObject({ username: pathId }),

	'hosting.getJob': z.strictObject({ job_id: pathId }),
	'hosting.listNodeBuilds': z.strictObject({
		username: pathId,
		domain: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		states: z
			.array(z.enum(['pending', 'running', 'completed', 'failed']))
			.optional(),
	}),
	'hosting.startNodeBuild': z.strictObject({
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
			root_directory: z.string().nullish(),
			output_directory: z.string().nullish(),
			build_script: z.string().nullish(),
			entry_file: z.string().nullish(),
			package_manager: z.enum(['npm', 'yarn', 'pnpm', 'bun']).nullish(),
			runtime: z.enum(['node', 'bun']).nullish(),
			source_type: z.enum(['archive', 'git']),
			source_options: z
				.strictObject({
					archive_path: z.string().optional(),
					message: z.string().optional(),
					owner: z.string().optional(),
					repository: z.string().optional(),
					branch: z.string().optional(),
					installation_uuid: z.union([z.string(), z.number().int()]).optional(),
				})
				.nullable(),
		}),
	}),
	'hosting.getNodeBuildSettings': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.replaceNodeBuildSettings': z.strictObject({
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
			root_directory: z.string().nullish(),
			output_directory: z.string().nullish(),
			build_script: z.string().nullish(),
			entry_file: z.string().nullish(),
			package_manager: z.enum(['npm', 'yarn', 'pnpm', 'bun']).nullish(),
			runtime: z.enum(['node', 'bun']).nullish(),
		}),
	}),
	'hosting.getArchiveBuildSettings': z.strictObject({
		username: pathId,
		domain: pathId,
		archive_path: z.string(),
	}),
	'hosting.getRepositoryBuildSettings': z.strictObject({
		username: pathId,
		domain: pathId,
		owner: z.string(),
		repository: z.string(),
		branch: z.string(),
		installation_uuid: z.union([z.string(), z.number().int()]),
	}),
	'hosting.analyzeBuildFailure': z.strictObject({
		username: pathId,
		domain: pathId,
		uuid: pathId,
	}),
	'hosting.getNodeBuild': z.strictObject({
		username: pathId,
		domain: pathId,
		uuid: pathId,
	}),
	'hosting.getNodeBuildLogs': z.strictObject({
		username: pathId,
		domain: pathId,
		uuid: pathId,
		from_line: z.number().int().optional(),
	}),
	'hosting.getNodeRuntimeLogs': z.strictObject({
		username: pathId,
		domain: pathId,
		period: z.enum(['1h', '3h', '6h', '12h', '1d', '1w', '1m']).optional(),
		from_line: z.number().int().optional(),
		limit: z.number().int().optional(),
		levels: z
			.array(z.enum(['LOG', 'ERROR', 'WARN', 'INFO', 'DEBUG', 'TRACE']))
			.optional(),
	}),
	'hosting.clearRuntimeLogs': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.restartNodeApp': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.listNodeVulnerabilities': z.strictObject({
		username: pathId,
		domain: pathId,
		severities: z
			.array(z.enum(['low', 'moderate', 'high', 'critical', 'unknown']))
			.optional(),
	}),
	'hosting.patchNodeVulnerabilities': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ vulnerability_ids: z.array(z.string()) }),
	}),
	'hosting.listWebsiteSetups': z.strictObject({
		order_id: z
			.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			])
			.optional(),
		subscription_id: z.union([z.string(), z.number().int()]).optional(),
		domain: z.string().optional(),
	}),
	'hosting.startWebsiteSetup': z.strictObject({
		order_id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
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
			domain: z.string().nullish(),
			datacenter_code: z.string().nullish(),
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
	'hosting.listOrders': z.strictObject({
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		statuses: z
			.array(z.enum(['active', 'deleting', 'deleted', 'suspended']))
			.optional(),
		order_ids: z.array(z.number().int()).optional(),
	}),
	'hosting.resetPhpExtensions': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.getPhpDetails': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.updatePhpExtensions': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			enable: z.array(z.string()).optional(),
			disable: z.array(z.string()).optional(),
		}),
	}),
	'hosting.updatePhpOptions': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ options: z.record(z.string(), z.json()) }),
	}),
	'hosting.getPocketBase': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.createPocketBase': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z
			.strictObject({
				superuser_email: z.string().nullish(),
				superuser_password: z.string().nullish(),
			})
			.optional(),
	}),
	'hosting.deletePocketBase': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.listPocketBaseBackends': z.strictObject({
		username: pathId,
	}),
	'hosting.setPocketBaseSuperuser': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z
			.strictObject({
				superuser_email: z.string().nullish(),
				superuser_password: z.string().nullish(),
			})
			.optional(),
	}),
	'hosting.listRedirects': z.strictObject({
		username: pathId,
		domain: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'hosting.createRedirect': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ from: z.string(), to: z.string() }),
	}),
	'hosting.deleteRedirect': z.strictObject({
		username: pathId,
		domain: pathId,
		from: z.string(),
	}),
	'hosting.listNotices': z.strictObject({
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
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
	'hosting.disableSsh': z.strictObject({ username: pathId }),
	'hosting.enableSsh': z.strictObject({ username: pathId }),
	'hosting.listSshKeys': z.strictObject({ username: pathId }),
	'hosting.addSshKey': z.strictObject({
		username: pathId,
		body: z.strictObject({ name: z.string(), public_key: z.string() }),
	}),
	'hosting.deleteSshKey': z.strictObject({
		username: pathId,
		name: z.string(),
	}),
	'hosting.getSshStatus': z.strictObject({ username: pathId }),
	'hosting.installSsl': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.getSslStatus': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.toggleHttpsRedirect': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ is_enabled: z.boolean() }),
	}),
	'hosting.uninstallSsl': z.strictObject({
		username: pathId,
		domain: pathId,
	}),
	'hosting.listWebsites': z.strictObject({
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		per_page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
		username: z.string().optional(),
		order_id: z
			.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			])
			.optional(),
		is_enabled: z.boolean().optional(),
		domain: z.string().optional(),
		website_types: z
			.array(z.enum(['wordpress', 'builder', 'horizons', 'nodejs', 'other']))
			.optional(),
	}),
	'hosting.deleteWebsite': z.strictObject({ domain: pathId }),
	'hosting.getErrorLogs': z.strictObject({
		username: pathId,
		domain: pathId,
		limit: z.number().int().optional(),
	}),
	'hosting.deleteSubdomain': z.strictObject({
		username: pathId,
		domain: pathId,
		subdomain: pathId,
	}),
	'hosting.updatePhpVersion': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ version: z.string() }),
	}),
	'hosting.deployStaticArchive': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ archive_path: z.string() }),
	}),
	'managedApps.getAction': z.strictObject({
		virtualMachineId: pathId,
		actionId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'managedApps.listActions': z.strictObject({
		virtualMachineId: pathId,
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),

	'managedApps.delete': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.deploy': z.strictObject({
		virtualMachineId: pathId,
		catalogApplicationId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ environment: z.string().nullish() }).optional(),
	}),
	'managedApps.list': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.getLogs': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.restart': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),

	'managedApps.start': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.stop': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.update': z.strictObject({
		virtualMachineId: pathId,
		projectName: pathId,
	}),
	'managedApps.listBackups': z.strictObject({
		virtualMachineId: pathId,
		type: z.enum(['daily', 'weekly']).optional(),
	}),
	'managedApps.restoreBackup': z.strictObject({
		virtualMachineId: pathId,
		backupId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),

	'managedApps.listCatalogItems': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.listDataCenters': z.strictObject({}),

	'managedApps.removeFirewall': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'managedApps.deactivateFirewall': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'managedApps.activateFirewall': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'managedApps.listFirewalls': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.createFirewall': z.strictObject({
		virtualMachineId: pathId,
		body: z.strictObject({ name: z.string() }),
	}),
	'managedApps.editFirewallRule': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		ruleId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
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
			port: z.string().nullish(),
			source: z.enum(['any', 'custom']),
			source_detail: z.string().nullish(),
		}),
	}),
	'managedApps.removeFirewallRule': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		ruleId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'managedApps.addFirewallRule': z.strictObject({
		virtualMachineId: pathId,
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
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
			port: z.string().nullish(),
			source: z.enum(['any', 'custom']),
			source_detail: z.string().nullish(),
		}),
	}),
	'managedApps.syncFirewalls': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.getSnapshot': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.takeSnapshot': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.deleteSnapshot': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.restoreSnapshot': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.getVirtualMachine': z.strictObject({
		virtualMachineId: pathId,
	}),
	'managedApps.listVirtualMachines': z.strictObject({}),

	'managedApps.recreateWithApp': z.strictObject({
		virtualMachineId: pathId,
		body: z.strictObject({
			catalog_application_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			environment: z.string().nullish(),
		}),
	}),
	'managedApps.moveToDataCenter': z.strictObject({
		virtualMachineId: pathId,
		body: z.strictObject({
			data_center_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
		}),
	}),

	'managedApps.setUpVirtualMachine': z.strictObject({
		virtualMachineId: pathId,
		body: z.strictObject({
			data_center_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			catalog_application_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			environment: z.string().nullish(),
		}),
	}),
	'managedApps.powerOn': z.strictObject({
		virtualMachineId: pathId,
	}),
	'vps.listDataCenters': z.strictObject({}),
	'vps.activateFirewall': z.strictObject({
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.deactivateFirewall': z.strictObject({
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.getFirewall': z.strictObject({
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.deleteFirewall': z.strictObject({
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.listFirewalls': z.strictObject({
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'vps.createFirewall': z.strictObject({
		body: z.strictObject({ name: z.string() }),
	}),
	'vps.updateFirewallRule': z.strictObject({
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		ruleId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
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
	'vps.deleteFirewallRule': z.strictObject({
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		ruleId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.replaceFirewallRules': z.strictObject({
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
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
	'vps.createFirewallRule': z.strictObject({
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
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
	'vps.syncFirewall': z.strictObject({
		firewallId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.getTemplate': z.strictObject({
		templateId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.listTemplates': z.strictObject({}),
	'vps.getAction': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		actionId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.listActions': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'vps.getOngoingAction': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.deleteBackup': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		backupId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.listBackups': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		page: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
	}),
	'vps.restoreBackup': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		backupId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.removeCpuLimit': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.listCpuSnapshots': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.setHostname': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ hostname: z.string() }),
	}),
	'vps.resetHostname': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.get': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.list': z.strictObject({}),
	'vps.purchase': z.strictObject({
		body: z.strictObject({
			item_id: z.union([z.string(), z.number().int()]),
			payment_method_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			setup: z.strictObject({
				template_id: z.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				]),
				data_center_id: z.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				]),
				post_install_script_id: z
					.union([
						z.number().int(),
						z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
					])
					.optional(),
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
	'vps.getScanMetrics': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.installMonarx': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.uninstallMonarx': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.setNameservers': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			ns1: z.string(),
			ns2: z.string().nullish(),
			ns3: z.string().nullish(),
		}),
	}),
	'vps.createPtrRecord': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		ipAddressId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({ domain: z.string() }),
	}),
	'vps.deletePtrRecord': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		ipAddressId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.recreate': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			template_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			password: z.string().optional(),
			panel_password: z.string().optional(),
			post_install_script_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
			ssh_keys: z.array(z.string()).optional(),
		}),
	}),
	'vps.restart': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.setUp': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		body: z.strictObject({
			template_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			data_center_id: z.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			]),
			post_install_script_id: z
				.union([
					z.number().int(),
					z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
				])
				.optional(),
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
	'vps.getSnapshot': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.createSnapshot': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.deleteSnapshot': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.restoreSnapshot': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.start': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.stop': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
	}),
	'vps.getMetrics': z.strictObject({
		virtualMachineId: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^\d+$/)
				.transform(Number)
				.pipe(z.number().int().positive()),
		]),
		period: z.enum(['daily', 'weekly', 'monthly', '6months']),
	}),
	'wordpress.generateImages': z.strictObject({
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
			width: z.number().int().nullish(),
			height: z.number().int().nullish(),
			style: z.string().nullish(),
			color_guidance: z.string().nullish(),
		}),
	}),
	'wordpress.getGenerationResult': z.strictObject({
		username: pathId,
		software: pathId,
		generation_id: pathId,
		type: z
			.enum(['website-generation', 'image-generation', 'post-generation'])
			.optional(),
	}),
	'wordpress.getAiStatus': z.strictObject({
		username: pathId,
		software: pathId,
		option: z.enum(['llmstxt', 'web2agent']).optional(),
	}),
	'wordpress.setAiStatus': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			option: z.enum(['llmstxt', 'web2agent']),
			enable: z.boolean(),
		}),
	}),
	'wordpress.validateInstallations': z.strictObject({
		username: pathId,
		body: z.strictObject({
			software_ids: z.array(z.string()),
			force: z.boolean().optional(),
		}),
	}),
	'wordpress.detectInstallations': z.strictObject({
		username: pathId,
	}),
	'wordpress.importWebsite': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ archive_path: z.string(), sql_path: z.string() }),
	}),
	'wordpress.install': z.strictObject({
		username: pathId,
		body: z.strictObject({
			domain: z.string(),
			site_title: z.string(),
			language: z.string().nullish(),
			type: z.enum(['default', 'headless']).nullish(),
			directory: z.string().nullish(),
			overwrite: z.boolean().nullish(),
			auto_updates: z.enum(['all', 'none', 'minor']).nullish(),
			version: z.string().nullish(),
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
	'wordpress.listInstallations': z.strictObject({
		username: z.string().optional(),
		domain: z.string().optional(),
		ownership: z.enum(['owned', 'managed', 'all']).optional(),
	}),
	'wordpress.listCoreUpdates': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.resetSiteUrl': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.getSiteUrl': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.getCoreVersion': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.updateCore': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			minor: z.boolean().optional(),
			version: z.string().nullish(),
		}),
	}),
	'wordpress.purgeLiteSpeedCache': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.getLiteSpeedStatus': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.getMaintenanceStatus': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.toggleMaintenance': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'wordpress.getMemcachedStatus': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.deactivatePlugin': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugin: z.string() }),
	}),
	'wordpress.listAvailablePlugins': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.listInstalledPlugins': z.strictObject({
		username: pathId,
		software: pathId,
		category: z.enum(['cache']).optional(),
	}),
	'wordpress.searchPlugins': z.strictObject({
		search: z.string(),
	}),
	'wordpress.listSuggestedPlugins': z.strictObject({
		order_id: z
			.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			])
			.optional(),
	}),
	'wordpress.checkWooCommerce': z.strictObject({
		domain: z.string().optional(),
	}),
	'wordpress.updatePlugins': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugins: z.array(z.string()) }),
	}),
	'wordpress.activateTheme': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ theme: z.string() }),
	}),
	'wordpress.installTheme': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			theme: z.string(),
			palette: z.string().nullish(),
			layout: z.string().nullish(),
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
	'wordpress.listInstalledThemes': z.strictObject({
		username: pathId,
		software: pathId,
	}),
	'wordpress.listThemes': z.strictObject({
		order_id: z
			.union([
				z.number().int(),
				z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
			])
			.optional(),
		search: z.string().optional(),
	}),
	'wordpress.updateThemes': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ themes: z.array(z.string()) }),
	}),
	'wordpress.deleteInstallation': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({
			delete_files: z.boolean().optional(),
			delete_database: z.boolean().optional(),
		}),
	}),
	'wordpress.toggleMemcached': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ enabled: z.boolean() }),
	}),
	'wordpress.activatePlugin': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugin: z.string() }),
	}),
	'wordpress.deployPlugin': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({ slug: z.string(), plugin_path: z.string() }),
	}),
	'wordpress.installPlugins': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugins: z.array(z.string()) }),
	}),
	'wordpress.uninstallPlugins': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ plugins: z.array(z.string()) }),
	}),
	'wordpress.updateHostingerPlugin': z.strictObject({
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
	'wordpress.deployTheme': z.strictObject({
		username: pathId,
		domain: pathId,
		body: z.strictObject({
			slug: z.string(),
			theme_path: z.string(),
			is_activated: z.boolean().nullish(),
		}),
	}),
	'wordpress.uninstallThemes': z.strictObject({
		username: pathId,
		software: pathId,
		body: z.strictObject({ themes: z.array(z.string()) }),
	}),
	'ecommerce.setProductStatus': z.strictObject({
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
					add: z
						.array(
							z.strictObject({ id: z.union([z.string(), z.number().int()]) }),
						)
						.optional(),
					remove: z
						.array(
							z.strictObject({ id: z.union([z.string(), z.number().int()]) }),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'ecommerce.setChannelUrl': z.strictObject({
		store_id: pathId,
		sales_channel_id: pathId,
		body: z.strictObject({
			name: z.string().nullish(),
			url: z.string().nullish(),
		}),
	}),
	'ecommerce.replaceVariantPrices': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		body: z.strictObject({
			variants: z.array(
				z.strictObject({
					variant_id: z.union([z.string(), z.number().int()]),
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
	'hosting.uploadFile': z.strictObject({
		body: z.strictObject({ username: z.string(), domain: z.string() }),
		path: z.string().min(1),
		file: FileInputSchema,
	}),
	'ecommerce.uploadProductImage': z.strictObject({
		store_id: pathId,
		product_id: pathId,
		file: FileInputSchema,
	}),
	'ecommerce.exportProducts': z.strictObject({
		store_id: pathId,
	}),
	'reach.listProfiles': z.strictObject({}),
	'reach.listTemplates': z.strictObject({ profileUuid: pathId }),
	'contacts.list': z.strictObject({
		profileUuid: pathId,
		subscription_status: z
			.enum(['subscribed', 'unsubscribed', 'confirmed', 'pending'])
			.optional(),
		tag_uuid: z.union([z.string(), z.number().int()]).optional(),
		search: z.string().max(255).optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'contacts.get': z.strictObject({ profileUuid: pathId, contactUuid: pathId }),
	'contacts.create': z.strictObject({
		profileUuid: pathId,
		body: z.strictObject({
			email: z.string(),
			name: z.string().nullable().optional(),
			surname: z.string().nullable().optional(),
			phone: z.string().max(20).nullable().optional(),
			note: z.string().max(75).nullable().optional(),
			tag_uuids: z.array(z.string()).optional(),
			fields: z
				.array(
					z.strictObject({
						uuid: z.union([z.string(), z.number().int()]),
						value: z.string().nullable().optional(),
						selected_option_uuids: z.array(z.string()).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'contacts.createBulk': z.strictObject({
		profileUuid: pathId,
		body: z.strictObject({
			contacts: z
				.array(
					z.strictObject({
						email: z.string(),
						name: z.string().nullable().optional(),
						surname: z.string().nullable().optional(),
						phone: z.string().max(20).nullable().optional(),
						fields: z
							.array(
								z.strictObject({
									uuid: z.union([z.string(), z.number().int()]),
									value: z.string().nullable().optional(),
									selected_option_uuids: z.array(z.string()).optional(),
								}),
							)
							.optional(),
					}),
				)
				.max(1000),
			tag_uuids: z.array(z.string()).optional(),
			note: z.string().max(75).nullable().optional(),
		}),
	}),
	'contacts.update': z.strictObject({
		profileUuid: pathId,
		contactUuid: pathId,
		body: z.strictObject({
			email: z.string().nullable().optional(),
			name: z.string().nullable().optional(),
			surname: z.string().nullable().optional(),
			phone: z.string().max(20).nullable().optional(),
			subscription_status: z
				.enum(['subscribed', 'unsubscribed', 'confirmed', 'pending'])
				.nullable()
				.optional(),
			note: z.string().max(75).nullable().optional(),
			fields: z
				.array(
					z.strictObject({
						uuid: z.union([z.string(), z.number().int()]),
						value: z.string().nullable().optional(),
						selected_option_uuids: z.array(z.string()).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'contacts.delete': z.strictObject({
		profileUuid: pathId,
		contactUuid: pathId,
	}),
	'contacts.listFields': z.strictObject({ profileUuid: pathId }),
	'segments.list': z.strictObject({
		profileUuid: pathId,
		count_type: z.enum(['all', 'subscribed']).optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'segments.get': z.strictObject({ profileUuid: pathId, segmentUuid: pathId }),
	'segments.create': z.strictObject({
		profileUuid: pathId,
		body: z.strictObject({
			name: z.string().max(255),
			conditions: z
				.array(
					z.strictObject({
						attribute: z.string(),
						operator: z.enum([
							'equals',
							'not_equals',
							'contains',
							'not_contains',
							'gte',
							'lte',
							'exists',
							'within_last_days',
							'not_within_last_days',
							'older_than_days',
							'processed',
							'not_processed',
							'delivered',
							'not_delivered',
							'dropped',
							'not_dropped',
							'bounced',
							'not_bounced',
							'soft_bounced',
							'not_soft_bounced',
							'opened',
							'not_opened',
							'clicked',
							'not_clicked',
							'unsubscribed',
							'not_unsubscribed',
						]),
						value: z.string(),
					}),
				)
				.max(5),
			logic: z.enum(['AND', 'OR']),
		}),
	}),
	'segments.update': z.strictObject({
		profileUuid: pathId,
		segmentUuid: pathId,
		body: z.strictObject({
			name: z.string().max(255),
			conditions: z
				.array(
					z.strictObject({
						attribute: z.string(),
						operator: z.enum([
							'equals',
							'not_equals',
							'contains',
							'not_contains',
							'gte',
							'lte',
							'exists',
							'within_last_days',
							'not_within_last_days',
							'older_than_days',
							'processed',
							'not_processed',
							'delivered',
							'not_delivered',
							'dropped',
							'not_dropped',
							'bounced',
							'not_bounced',
							'soft_bounced',
							'not_soft_bounced',
							'opened',
							'not_opened',
							'clicked',
							'not_clicked',
							'unsubscribed',
							'not_unsubscribed',
						]),
						value: z.string(),
					}),
				)
				.max(5)
				.optional(),
			logic: z.enum(['AND', 'OR']).optional(),
		}),
	}),
	'segments.delete': z.strictObject({
		profileUuid: pathId,
		segmentUuid: pathId,
	}),
	'segments.listContacts': z.strictObject({
		profileUuid: pathId,
		segmentUuid: pathId,
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'segments.count': z.strictObject({
		profileUuid: pathId,
		segmentUuid: pathId,
	}),
	'segments.listAttributes': z.strictObject({ profileUuid: pathId }),
	'tags.list': z.strictObject({ profileUuid: pathId }),
	'tags.create': z.strictObject({
		profileUuid: pathId,
		body: z.strictObject({ names: z.array(z.string().max(255)).max(100) }),
	}),
	'tags.update': z.strictObject({
		profileUuid: pathId,
		tagUuid: pathId,
		body: z.strictObject({ value: z.string().max(255) }),
	}),
	'tags.delete': z.strictObject({ profileUuid: pathId, tagUuid: pathId }),
	'tags.assign': z.strictObject({
		profileUuid: pathId,
		tagUuid: pathId,
		contactUuid: pathId,
	}),
	'tags.remove': z.strictObject({
		profileUuid: pathId,
		tagUuid: pathId,
		contactUuid: pathId,
	}),
	'campaigns.list': z.strictObject({
		profileUuid: pathId,
		status: z
			.enum(['draft', 'scheduled', 'sending', 'publish', 'failed'])
			.optional(),
		type: z.enum(['campaign', 'automation', 'double_opt_in']).optional(),
		sort_direction: z.enum(['asc', 'desc']).optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'campaigns.get': z.strictObject({
		profileUuid: pathId,
		campaignUuid: pathId,
	}),
	'campaigns.create': z.strictObject({
		profileUuid: pathId,
		body: z.strictObject({
			sender_name: z.string().max(50),
			sender_email: z.string(),
			title: z.string().optional(),
			subject: z.string().optional(),
			template_uuid: z.union([z.string(), z.number().int()]).optional(),
			metadata: z
				.strictObject({
					preheader: z.string().max(255).optional(),
					source: z.string().max(255).optional(),
				})
				.nullable()
				.optional(),
		}),
	}),
	'campaigns.update': z.strictObject({
		profileUuid: pathId,
		campaignUuid: pathId,
		body: z
			.strictObject({
				title: z.string().max(255).optional(),
				subject: z.string().max(255).optional(),
				sender_name: z.string().max(50).optional(),
				sender_email: z.string().optional(),
				template_uuid: z.union([z.string(), z.number().int()]).optional(),
				all_contacts: z.boolean().optional(),
				segment_uuids: z.array(z.string()).optional(),
				excluded_segment_uuids: z.array(z.string()).optional(),
				metadata: z
					.strictObject({
						preheader: z.string().max(255).optional(),
						source: z.string().max(255).optional(),
					})
					.nullable()
					.optional(),
			})
			.refine(
				(value) =>
					value.all_contacts !== undefined ||
					(value.segment_uuids === undefined &&
						value.excluded_segment_uuids === undefined),
				{
					path: ['all_contacts'],
					message: 'Supply all_contacts when changing segment lists',
				},
			)
			.refine(
				(value) =>
					value.excluded_segment_uuids === undefined ||
					value.all_contacts === true,
				{
					path: ['excluded_segment_uuids'],
					message: 'Excluded segments require all_contacts to be true',
				},
			),
	}),
	'campaigns.send': z.strictObject({
		profileUuid: pathId,
		campaignUuid: pathId,
	}),
	'billing.listPaymentMethods': z.strictObject({}),
	'vps.setRootPassword': z.strictObject({
		virtualMachineId: pathId,
		body: z.strictObject({ password: z.string().min(12).max(50) }),
	}),
	'reach.createTemplate': z.strictObject({
		profileUuid: pathId,
		body: z.strictObject({
			template_content: z.string(),
			title: z.string().max(255).nullable().optional(),
		}),
	}),
	'reach.getTemplate': z.strictObject({
		profileUuid: pathId,
		templateUuid: pathId,
	}),
	'reach.listDomainVerifications': z.strictObject({ profileUuid: pathId }),
	'reach.getSenderDomain': z.strictObject({ profileUuid: pathId }),
	'managedApps.getCatalogItem': z.strictObject({
		virtualMachineId: pathId,
		catalogApplicationId: pathId,
	}),
};
const domainVerification = z.looseObject({
	domain: z.string(),
	verifications: z
		.array(
			z.looseObject({
				type: z.string(),
				records: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
export const hostingerEndpointOutputSchemas = {
	'billing.listCatalogItems': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			category: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			prices: z.array(z.json()).nullish(),
		}),
	),
	'billing.createPurchaseOrder': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		subscription_id: z.union([z.string(), z.number()]).nullish(),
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
	'billing.claimPromotion': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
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
	'billing.listPromotions': z.array(
		z.looseObject({
			code: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			item: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			trial_type: z.string().nullish(),
			trial_duration_days: numeric.nullish(),
			expires_at: z.string().nullish(),
		}),
	),
	'billing.listSubscriptions': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'billing.disableAutoRenewal': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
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
	'billing.enableAutoRenewal': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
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
	'billing.renewSubscription': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		subscription_id: z.union([z.string(), z.number()]).nullish(),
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
	'billing.estimateUpgrade': z
		.looseObject({
			currency: z.string().nullish(),
			subtotal: numeric.nullish(),
			discount: numeric.nullish(),
			tax: numeric.nullish(),
			total: numeric.nullish(),
			credits_applied: numeric.nullish(),
			amount_due: numeric.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'billing.upgradeSubscription': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		subscription_id: z.union([z.string(), z.number()]).nullish(),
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
	'dns.checkPropagation': z.looseObject({
		authoritative: z.looseObject({
			zone: z.string().nullish(),
			nameservers: z.array(z.json()).nullish(),
		}),
		vantage_points: z
			.array(z.looseObject({ ip: z.string().nullish() }))
			.nullish(),
	}),
	'dns.getSnapshot': z.looseObject({
		id: z.union([z.string(), z.number()]),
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
	'dns.listSnapshots': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			reason: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'dns.restoreSnapshot': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'dns.listRecords': z.array(
		z.looseObject({
			name: z.string().nullish(),
			records: z.array(z.json()).nullish(),
			ttl: numeric.nullish(),
			type: z.string().nullish(),
		}),
	),
	'dns.deleteRecords': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'dns.addRecord': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'dns.updateRecord': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'dns.resetRecords': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'dns.validateRecords': z.looseObject({ message: z.string() }),
	'domains.suggestNamesFromDescription': z.array(z.string()),
	'domains.suggestNamesFromDomain': z.array(z.string()),
	'domains.checkAvailability': z.array(
		z.looseObject({
			domain: z.string().nullish(),
			is_available: z.boolean().nullish(),
			is_alternative: z.boolean().nullish(),
			is_premium: z.boolean().nullish(),
			restriction: z.string().nullish(),
		}),
	),
	'domains.deleteFolder': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'domains.updateFolder': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		sort_order: numeric.nullish(),
		domains_count: numeric.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.addToFolder': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		sort_order: numeric.nullish(),
		domains_count: numeric.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.removeFromFolder': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		sort_order: numeric.nullish(),
		domains_count: numeric.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.listFolders': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			sort_order: numeric.nullish(),
			domains_count: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'domains.createFolder': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		sort_order: numeric.nullish(),
		domains_count: numeric.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.getForwarding': z
		.looseObject({
			domain: z.string().nullish(),
			redirect_type: z.string().nullish(),
			redirect_url: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.updateForwarding': z
		.looseObject({
			domain: z.string().nullish(),
			redirect_type: z.string().nullish(),
			redirect_url: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.deleteForwarding': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.createForwarding': z
		.looseObject({
			domain: z.string().nullish(),
			redirect_type: z.string().nullish(),
			redirect_url: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.getPendingVerification': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		old_confirmed_at: z.string().nullish(),
		new_confirmed_at: z.string().nullish(),
		old_whois_profile_email: z.string().nullish(),
		new_whois_profile_email: z.string().nullish(),
		expires_at: z.string().nullish(),
	}),
	'domains.cancelVerification': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.getIncomingMove': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.acceptMove': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.rejectMove': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.listIncomingMoves': z.array(
		z.looseObject({
			domain: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'domains.getOutgoingMove': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.startMove': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.cancelMove': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.listOutgoingMoves': z.array(
		z.looseObject({
			domain: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'domains.claimFreeDomain': z.looseObject({
		domain: z.string().nullable(),
		status: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'domains.enableLock': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'domains.disableLock': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'domains.get': z.looseObject({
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
		child_name_servers: z
			.union([z.array(z.array(z.string())), z.record(z.string(), z.json())])
			.nullish(),
		domain_contacts: z
			.looseObject({
				admin_id: z.union([z.string(), z.number()]).nullish(),
				owner_id: z.union([z.string(), z.number()]).nullish(),
				billing_id: z.union([z.string(), z.number()]).nullish(),
				tech_id: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		'60_days_lock_expires_at': z.string().nullish(),
		registered_at: z.string().nullish(),
		expires_at: z.string().nullish(),
		contact_verification: z.looseObject({}).nullish(),
	}),
	'domains.list': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			domain: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			expires_at: z.string().nullish(),
			verification: z.json().nullish(),
			folders: z.array(z.json()).nullish(),
		}),
	),
	'domains.purchase': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		subscription_id: z.union([z.string(), z.number()]).nullish(),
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
	'domains.enablePrivacy': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.disablePrivacy': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.getRenewalInfo': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		expires_at: z.string().nullish(),
		is_grace_period: z.boolean().nullish(),
		grace_period_ends_at: z.string().nullish(),
		is_redemption_period: z.boolean().nullish(),
		redemption_period_ends_at: z.string().nullish(),
		is_renewable: z.boolean().nullish(),
	}),
	'domains.completeSetup': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.updateNameservers': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.claimFreeTransfer': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		initiated_at: z.string().nullish(),
		completed_at: z.string().nullish(),
	}),
	'domains.getTransfer': z.looseObject({
		domain: z.string().nullish(),
		status: z.string(),
		initiated_at: z.string().nullish(),
		completed_at: z.string().nullish(),
	}),
	'domains.listTransfers': z.array(
		z.looseObject({
			domain: z.string().nullish(),
			status: z.string().nullish(),
			initiated_at: z.string().nullish(),
			completed_at: z.string().nullish(),
		}),
	),
	'domains.startTransfer': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.changeWhoisProfile': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.setDefaultWhoisProfile': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.clearDefaultWhoisProfile': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.getWhoisProfile': z.looseObject({
		id: z.union([z.string(), z.number()]),
		tld: z.string().nullish(),
		country: z.string().nullish(),
		entity_type: z.string().nullish(),
		is_default: z.boolean().nullish(),
		whois_details: z.record(z.string(), z.json()).nullish(),
		tld_details: z.record(z.string(), z.json()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.deleteWhoisProfile': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.listWhoisProfiles': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'domains.createWhoisProfile': z.looseObject({
		id: z.union([z.string(), z.number()]),
		tld: z.string().nullish(),
		country: z.string().nullish(),
		entity_type: z.string().nullish(),
		is_default: z.boolean().nullish(),
		whois_details: z.record(z.string(), z.json()).nullish(),
		tld_details: z.record(z.string(), z.json()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'domains.getWhoisProfileUsage': z.array(z.string()),
	'ecommerce.listDiscounts': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.createDiscount': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.emailInvoiceArchive': z.looseObject({
		archive_id: z.union([z.string(), z.number()]).nullish(),
		status: z.string(),
		from: z.string().nullish(),
		to: z.string().nullish(),
		time_zone: z.string().nullish(),
		document_count: numeric.nullish(),
		link_valid_hours: numeric.nullish(),
	}),
	'ecommerce.getStorefrontInstructions': z.looseObject({
		instructions: z.string(),
	}),
	'ecommerce.cancelOrder': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			display_id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.fulfillOrder': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			display_id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.listOrderInvoices': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.listOrders': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.markOrderRefunded': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			display_id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.resendOrderEmail': z.looseObject({
		data: z.looseObject({ email: z.string().nullish() }),
	}),
	'ecommerce.getOrder': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			display_id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.updateOrderTracking': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			display_id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.removePaymentMethod': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			provider_id: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			deleted: z.boolean().nullish(),
			store_can_take_payments: z.boolean().nullish(),
		}),
	}),
	'ecommerce.updatePaymentMethod': z.looseObject({
		data: z.looseObject({
			payment_provider: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			express_checkout_enabled: z.boolean().nullish(),
			apple_pay: z.looseObject({ status: z.string().nullish() }).nullish(),
		}),
	}),
	'ecommerce.listPaymentProviders': z
		.looseObject({
			data: z.looseObject({
				connected: z.array(z.json()).nullish(),
				available: z.array(z.json()).nullish(),
			}),
		})
		.refine(hasResult, 'Missing response fields'),
	'ecommerce.getPrintfulConnection': z.looseObject({
		connected: z.boolean(),
		connections: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
		admin_url: z.string().nullish(),
	}),
	'ecommerce.disconnectPrintful': z
		.looseObject({
			connected: z.boolean().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'ecommerce.listPrintfulSuggestions': z
		.looseObject({
			products: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'products'),
			'Expected products collection',
		),
	'ecommerce.syncPrintfulProducts': z.looseObject({
		sync_status: z.string(),
	}),
	'ecommerce.changeProductType': z
		.looseObject({
			type: z.string().nullish(),
			products: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'ecommerce.deleteProduct': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			is_deleted: z.boolean().nullish(),
			is_archived: z.boolean().nullish(),
		}),
	}),
	'ecommerce.updateProduct': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.createDigitalProduct': z.looseObject({
		product: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			price: numeric.nullish(),
			currency_code: z.string().nullish(),
		}),
		admin_url: z.string().nullish(),
	}),
	'ecommerce.listProducts': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.createPhysicalProduct': z.looseObject({
		product: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			price: numeric.nullish(),
			currency_code: z.string().nullish(),
		}),
		admin_url: z.string().nullish(),
	}),
	'ecommerce.previewProductTypeChange': z.looseObject({
		type: z.string(),
		products: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'ecommerce.sortProducts': z.looseObject({
		products_sort: z.string().nullable(),
	}),
	'ecommerce.attachProductImage': z
		.looseObject({
			url: z.string().nullish(),
			is_thumbnail: z.boolean().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'ecommerce.listSalesChannels': z
		.looseObject({
			sales_channels: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'sales_channels'),
			'Expected sales_channels collection',
		),
	'ecommerce.createSalesChannel': z.looseObject({
		sales_channel: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			is_primary: z.boolean().nullish(),
			is_active: z.boolean().nullish(),
			external_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			domain: z.string().nullish(),
		}),
	}),
	'ecommerce.updateSalesChannel': z.looseObject({
		sales_channel: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			is_primary: z.boolean().nullish(),
			is_active: z.boolean().nullish(),
			external_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			domain: z.string().nullish(),
		}),
	}),
	'ecommerce.listShippingProviders': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.deleteShippingRate': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'ecommerce.updateShippingRate': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.createShippingRate': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.setShipping': z.looseObject({
		shipping_option: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			amount: numeric.nullish(),
			currency_code: z.string().nullish(),
		}),
		admin_url: z.string().nullish(),
	}),
	'ecommerce.deleteShippingZone': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'ecommerce.updateShippingZone': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			currency_code: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.listShippingZones': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			meta: z
				.looseObject({
					current_page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.createShippingZone': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			currency_code: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.deleteStore': z.looseObject({
		id: z.union([z.string(), z.number()]),
		is_deleted: z.boolean().nullish(),
	}),
	'ecommerce.renameStore': z.looseObject({
		store: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			version: z.string().nullish(),
			company_name: z.string().nullish(),
		}),
	}),
	'ecommerce.updateStoreSettings': z.looseObject({
		store: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.setOrderNotificationEmail': z.looseObject({
		store: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.listStores': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.createStore': z.looseObject({
		store: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			company_name: z.string().nullish(),
			h_panel_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			default_currency_code: z.string().nullish(),
		}),
		sales_channel: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				type: z.string().nullish(),
				external_id: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
	}),
	'ecommerce.getStoreMetadata': z.looseObject({
		metadata: z.looseObject({
			has_payment_methods: z.boolean().nullish(),
			has_shipping: z.boolean().nullish(),
			default_currency_code: z.string().nullish(),
			default_currency: z.looseObject({ name: z.string().nullish() }).nullish(),
		}),
	}),
	'ecommerce.getSocialProfiles': z.looseObject({
		social_profiles: z
			.looseObject({
				facebook: z.string().nullish(),
				instagram: z.string().nullish(),
				tiktok: z.string().nullish(),
			})
			.nullable(),
	}),
	'ecommerce.updateSocialProfiles': z.looseObject({
		social_profiles: z
			.looseObject({
				facebook: z.string().nullish(),
				instagram: z.string().nullish(),
				tiktok: z.string().nullish(),
			})
			.nullable(),
	}),
	'ecommerce.setTaxModel': z.looseObject({
		store: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.listTaxRegionCountries': z
		.looseObject({
			data: z.array(z.looseObject({})),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.deleteTaxRegion': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'ecommerce.updateTaxRegion': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			tax_rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.listTaxRegions': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.createTaxRegion': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			tax_rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.setTaxRate': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			countries: z.array(z.json()).nullish(),
			tax_rates: z.array(z.json()).nullish(),
		}),
	}),
	'ecommerce.updateVariants': z.looseObject({
		data: z.array(
			z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
		),
	}),
	'ecommerce.deleteVariant': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			is_deleted: z.boolean().nullish(),
		}),
	}),
	'ecommerce.listVariants': z
		.looseObject({
			data: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			meta: z
				.looseObject({
					current_page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'ecommerce.createVariant': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			sku: z.string().nullish(),
			options: z.array(z.json()).nullish(),
			prices: z.array(z.json()).nullish(),
			inventory_quantity: numeric.nullish(),
			manage_inventory: z.boolean().nullish(),
		}),
	}),
	'ecommerce.getWebhook': z.looseObject({
		endpoint: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.deleteWebhook': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'ecommerce.updateWebhook': z.looseObject({
		endpoint: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.listWebhooks': z
		.looseObject({
			endpoints: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'endpoints'),
			'Expected endpoints collection',
		),
	'ecommerce.createWebhook': z.looseObject({
		endpoint: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.listWebhookSamples': z
		.looseObject({
			samples: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
				}),
			),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'samples'),
			'Expected samples collection',
		),
	'ecommerce.sendWebhookTest': z.looseObject({
		test: z.looseObject({
			event_id: z.union([z.string(), z.number()]).nullish(),
			event_type: z.string().nullish(),
			status_code: numeric.nullish(),
			duration_ms: numeric.nullish(),
			error: z.string().nullish(),
			payload: z.string().nullish(),
		}),
	}),
	'gpu.getInstance': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		status: z.string(),
		action_lock: z.string().nullish(),
		action_lock_reason: z.string().nullish(),
		pool: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				gpus: numeric.nullish(),
				vram: numeric.nullish(),
				is_available: z.boolean().nullish(),
				region: z.json().nullish(),
			})
			.nullish(),
		pool_instance: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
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
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				kb_url: z.string().nullish(),
			})
			.nullish(),
		llm_model_variant: z
			.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
			.nullish(),
		ssh_keys: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'gpu.deleteInstance': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'gpu.deleteExposedService': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'gpu.listExposedServices': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			hostname: z.string().nullish(),
			internal_port: numeric.nullish(),
			external_port: numeric.nullish(),
			protocol: z.string().nullish(),
			type: z.string().nullish(),
		}),
	),
	'gpu.exposeService': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'gpu.listInstances': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			action_lock: z.string().nullish(),
			action_lock_reason: z.string().nullish(),
			pool: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					region: z.json().nullish(),
				})
				.nullish(),
			pool_instance: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			os_template: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'gpu.createInstance': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'gpu.getMetrics': z.array(
		z.looseObject({
			timestamp: numeric.nullish(),
			cpu_percentage: numeric.nullish(),
			memory_used: numeric.nullish(),
			gpu_percentage: numeric.nullish(),
			gpu_memory_used: numeric.nullish(),
			gpu_tflops: numeric.nullish(),
		}),
	),
	'gpu.listInstanceTypes': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			cpu_cores: numeric.nullish(),
			ram: numeric.nullish(),
			storage: numeric.nullish(),
			price_per_hour: numeric.nullish(),
		}),
	),
	'gpu.listOsTemplates': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			kb_url: z.string().nullish(),
		}),
	),
	'gpu.listPools': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			gpus: numeric.nullish(),
			vram: numeric.nullish(),
			is_available: z.boolean().nullish(),
			region: z.json().nullish(),
		}),
	),
	'horizons.cloneWebsite': z
		.looseObject({
			website_url: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			task: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'horizons.listWebsites': z.array(
		z.looseObject({
			website_id: z.union([z.string(), z.number()]).nullish(),
			description: z.string().nullish(),
			domain: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			website_url: z.string().nullish(),
		}),
	),
	'horizons.createWebsite': z
		.looseObject({
			website_url: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			task: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'horizons.editWebsite': z
		.looseObject({
			website_url: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			task: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					state: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'horizons.listBackups': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			size_bytes: numeric.nullish(),
		}),
	),
	'horizons.publishWebsite': z.looseObject({
		status: z.string(),
		published_url: z.string().nullish(),
		website_url: z.string().nullish(),
		website_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'horizons.getWebsite': z
		.looseObject({
			website_url: z.string().nullish(),
			published_at: z.string().nullish(),
			is_template: z.boolean().nullish(),
			is_in_progress: z.boolean().nullish(),
			is_generating: z.boolean().nullish(),
			actions_in_progress: z.array(z.string()).nullish(),
			has_ecommerce_store: z.boolean().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'horizons.getBuildTask': z.looseObject({
		id: z.union([z.string(), z.number()]),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		reason_code: z.string().nullish(),
		message: z.string().nullish(),
		summary: z.string().nullish(),
	}),
	'hosting.createBackup': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		type: z.string().nullish(),
		status: z.string(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		error: z.string().nullish(),
		archive_id: z.union([z.string(), z.number()]).nullish(),
		snapshot_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'hosting.listBackupRequests': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			error: z.string().nullish(),
			archive_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'hosting.listRestores': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'hosting.listBackupSnapshots': z.array(
		z.looseObject({
			archive_id: z.union([z.string(), z.number()]).nullish(),
			snapshot_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			origin: z.string().nullish(),
			created_at: z.string().nullish(),
			size_bytes: numeric.nullish(),
		}),
	),
	'hosting.restoreDatabase': z.looseObject({
		id: z.union([z.string(), z.number()]),
	}),
	'hosting.restoreFiles': z.looseObject({
		id: z.union([z.string(), z.number()]),
	}),
	'hosting.clearCache': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.getCacheStatus': z.looseObject({
		is_enabled: z.boolean(),
		is_cacheless_mode_enabled: z.boolean().nullish(),
	}),
	'hosting.toggleCachelessMode': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.toggleCache': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.disableCdn': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.enableCdn': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.purgeCdnCache': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.getCdnStatus': z.looseObject({ is_enabled: z.boolean() }),
	'hosting.generateWebsiteImages': z.looseObject({
		generation_id: z.union([z.string(), z.number()]).nullish(),
		type: z.string().nullish(),
		status: z.string(),
		result: z.looseObject({}).nullish(),
	}),
	'hosting.getWebsiteImages': z.looseObject({
		generation_id: z.union([z.string(), z.number()]).nullish(),
		type: z.string().nullish(),
		status: z.string(),
		result: z
			.looseObject({
				failed: z
					.array(
						z.object({
							index: z.number().int(),
							code: z.literal('IMAGE_DOWNLOAD_FAILED'),
						}),
					)
					.optional(),
				images: z
					.array(
						z.object({
							index: z.number().int(),
							width: numeric.nullish(),
							height: numeric.nullish(),
							file: FileOutputSchema,
						}),
					)
					.optional(),
			})
			.nullish(),
	}),
	'hosting.listCronJobs': z.array(
		z.looseObject({
			uid: z.union([z.string(), z.number()]).nullish(),
			username: z.string().nullish(),
			time: z.string().nullish(),
			command: z.string().nullish(),
		}),
	),
	'hosting.createCronJob': z.looseObject({
		uid: z.union([z.string(), z.number()]),
		username: z.string().nullish(),
		time: z.string().nullish(),
		command: z.string().nullish(),
	}),
	'hosting.deleteCronJob': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.getCronJobOutput': z.looseObject({ output: z.string() }),
	'hosting.listDatabases': z
		.looseObject({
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'hosting.createDatabase': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.deleteDatabase': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.createRemoteConnection': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.deleteRemoteConnection': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.listRemoteConnections': z.array(
		z.looseObject({
			database_name: z.string().nullish(),
			database_user: z.string().nullish(),
			ip: z.string().nullish(),
		}),
	),
	'hosting.repairDatabase': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.setUpDatabase': z.looseObject({
		database: z.looseObject({
			name: z.string().nullish(),
			user: z.string().nullish(),
			host: z.string().nullish(),
			port: numeric.nullish(),
		}),
		env_var_keys: z.array(z.string()).nullish(),
	}),
	'hosting.listDataCenters': z.array(
		z.looseObject({
			title: z.string().nullish(),
			code: z.string().nullish(),
			coordinates: z.looseObject({}).nullish(),
		}),
	),
	'hosting.generateFreeSubdomain': z
		.looseObject({
			domain: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.listParkedDomains': z.array(
		z.looseObject({
			username: z.string().nullish(),
			domain: z.string().nullish(),
			parent_domain: z.string().nullish(),
			root_directory: z.string().nullish(),
			type: z.string().nullish(),
		}),
	),
	'hosting.parkDomain': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.removeParkedDomain': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.listSubdomains': z.array(
		z.looseObject({
			username: z.string().nullish(),
			domain: z.string().nullish(),
			parent_domain: z.string().nullish(),
			root_directory: z.string().nullish(),
			subdomain: z.string().nullish(),
		}),
	),
	'hosting.createSubdomain': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.verifyDomainOwnership': z.looseObject({
		domain: z.string(),
		is_accessible: z.boolean().nullish(),
		txt_to_verify: z.string().nullish(),
	}),
	'hosting.listFiles': z
		.looseObject({
			path: z.string().nullish(),
			items: z.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			total_items: numeric.nullish(),
			total_items_current_page: numeric.nullish(),
			offset: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'items'),
			'Expected items collection',
		),
	'hosting.getFileContent': z.looseObject({
		path: z.string().nullish(),
		file: FileOutputSchema,
	}),
	'hosting.listGitDeployments': z
		.looseObject({
			data: z.array(
				z.looseObject({
					uuid: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'hosting.getGitDeploymentSettings': z
		.looseObject({
			installation_uuid: z.union([z.string(), z.number()]).nullish(),
			is_enabled: z.boolean().nullish(),
			owner: z.string().nullish(),
			repository: z.string().nullish(),
			branch: z.string().nullish(),
			directory: z.string().nullish(),
			source_directory: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.updateGitDeploymentSettings': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.deleteGitDeploymentSettings': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.getGitDeploymentLogs': z.looseObject({
		logs: z.string().nullable(),
		lines: numeric.nullish(),
	}),
	'hosting.listGitInstallations': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number()]).nullish(),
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
	'hosting.listInstallationRepositories': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			full_name: z.string().nullish(),
			owner: z.string().nullish(),
			is_private: z.boolean().nullish(),
			html_url: z.string().nullish(),
			clone_url: z.string().nullish(),
			default_branch: z.string().nullish(),
		}),
	),
	'hosting.deployGitRepository': z.looseObject({
		is_success: z.boolean(),
		output: z.string().nullish(),
	}),
	'hosting.listGitRepositories': z.array(
		z.looseObject({
			repository_url: z.string().nullish(),
			branch: z.string().nullish(),
			directory: z.string().nullish(),
			webhook: z.looseObject({}).nullish(),
		}),
	),
	'hosting.getGitPublicKey': z.looseObject({
		public_key: z.string().nullable(),
	}),
	'hosting.generateGitKey': z.looseObject({
		public_key: z.string().nullable(),
	}),

	'hosting.getJob': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		operation_name: z.string().nullish(),
		status: z.string(),
		error: z.looseObject({ message: z.string().nullish() }).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'hosting.listNodeBuilds': z
		.looseObject({
			data: z.array(
				z.looseObject({
					uuid: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'hosting.startNodeBuild': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		state: z.string().nullish(),
		options: z.looseObject({}).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'hosting.getNodeBuildSettings': z
		.looseObject({
			node_version: numeric.nullish(),
			app_type: z.string().nullish(),
			root_directory: z.string().nullish(),
			output_directory: z.string().nullish(),
			build_script: z.string().nullish(),
			entry_file: z.string().nullish(),
			package_manager: z.string().nullish(),
			runtime: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.replaceNodeBuildSettings': z
		.looseObject({
			node_version: numeric.nullish(),
			app_type: z.string().nullish(),
			root_directory: z.string().nullish(),
			output_directory: z.string().nullish(),
			build_script: z.string().nullish(),
			entry_file: z.string().nullish(),
			package_manager: z.string().nullish(),
			runtime: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.getArchiveBuildSettings': z
		.looseObject({
			app_type: z.string().nullish(),
			node_version: numeric.nullish(),
			root_directory: z.string().nullish(),
			output_directory: z.string().nullish(),
			build_script: z.string().nullish(),
			entry_file: z.string().nullish(),
			package_manager: z.string().nullish(),
			runtime: z.string().nullish(),
			available_scripts: z.array(z.string()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.getRepositoryBuildSettings': z
		.looseObject({
			app_type: z.string().nullish(),
			node_version: numeric.nullish(),
			root_directory: z.string().nullish(),
			output_directory: z.string().nullish(),
			build_script: z.string().nullish(),
			entry_file: z.string().nullish(),
			package_manager: z.string().nullish(),
			runtime: z.string().nullish(),
			available_scripts: z.array(z.string()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.analyzeBuildFailure': z.looseObject({
		analysis: z.string().nullable(),
		solution: z.string().nullish(),
	}),
	'hosting.getNodeBuild': z.looseObject({
		uuid: z.union([z.string(), z.number()]),
		state: z.string().nullish(),
		options: z.looseObject({}).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'hosting.getNodeBuildLogs': z.looseObject({
		logs: z.string().nullable(),
		lines: numeric.nullish(),
	}),
	'hosting.getNodeRuntimeLogs': z.looseObject({
		logs: z.array(z.looseObject({})),
		started_at: z.string().nullish(),
		total_lines: numeric.nullish(),
		last_deployed_at: z.string().nullish(),
	}),
	'hosting.clearRuntimeLogs': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.restartNodeApp': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.listNodeVulnerabilities': z.array(
		z.looseObject({
			package_name: z.string().nullish(),
			installed_version: z.string().nullish(),
			is_direct: z.boolean().nullish(),
			is_patchable: z.boolean().nullish(),
			fix_version: z.string().nullish(),
			vulnerability_id: z.union([z.string(), z.number()]).nullish(),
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
	'hosting.patchNodeVulnerabilities': z
		.looseObject({
			pr_url: z.string().nullish(),
			pr_number: numeric.nullish(),
			head_branch: z.string().nullish(),
			patched_vulnerability_ids: z.array(z.string()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.listWebsiteSetups': z.array(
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
	'hosting.startWebsiteSetup': z.looseObject({
		domain: z.string().nullish(),
		username: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		error: z.looseObject({}).nullish(),
	}),
	'hosting.listOrders': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'hosting.resetPhpExtensions': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.getPhpDetails': z
		.looseObject({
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
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.updatePhpExtensions': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.updatePhpOptions': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.getPocketBase': z
		.looseObject({
			instance_id: z.union([z.string(), z.number()]).nullish(),
			domain: z.string().nullish(),
			api_url: z.string().nullish(),
			admin_url: z.string().nullish(),
			state: z.string().nullish(),
			failure_reason: z.string().nullish(),
			retry_after_seconds: numeric.nullish(),
			version: z.string().nullish(),
			next_steps: z.array(z.string()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.createPocketBase': z
		.looseObject({
			instance_id: z.union([z.string(), z.number()]).nullish(),
			domain: z.string().nullish(),
			api_url: z.string().nullish(),
			admin_url: z.string().nullish(),
			superuser_email: z.string().nullish(),
			state: z.string().nullish(),
			version: z.string().nullish(),
			next_steps: z.array(z.string()).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.deletePocketBase': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.listPocketBaseBackends': z.array(
		z.looseObject({
			instance_id: z.union([z.string(), z.number()]).nullish(),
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
	'hosting.setPocketBaseSuperuser': z
		.looseObject({
			superuser_password: z.string().optional(),
			domain: z.string().nullish(),
			superuser_email: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.listRedirects': z
		.looseObject({
			data: z.array(z.looseObject({})),
			meta: z
				.looseObject({
					current_page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'hosting.createRedirect': z
		.looseObject({
			from: z.string().nullish(),
			to: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.deleteRedirect': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.listNotices': z
		.looseObject({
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'hosting.disableSsh': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.enableSsh': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.listSshKeys': z.array(
		z.looseObject({
			name: z.string().nullish(),
			public_key: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'hosting.addSshKey': z
		.looseObject({
			name: z.string().nullish(),
			public_key: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.deleteSshKey': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.getSshStatus': z.looseObject({
		is_enabled: z.boolean(),
	}),
	'hosting.installSsl': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.getSslStatus': z.looseObject({
		status: z.string(),
		provider: z.string().nullish(),
		is_lifetime: z.boolean().nullish(),
		is_https_redirect_enabled: z.boolean().nullish(),
		expires_at: z.string().nullish(),
		last_error: z.string().nullish(),
	}),
	'hosting.toggleHttpsRedirect': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'hosting.uninstallSsl': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.listWebsites': z
		.looseObject({
			data: z.array(
				z.looseObject({
					domain: z.string().nullish(),
					vhost_type: z.string().nullish(),
					is_enabled: z.boolean().nullish(),
					username: z.string().nullish(),
					client_id: z.union([z.string(), z.number().int()]).nullish(),
					order_id: z.union([z.string(), z.number().int()]).nullish(),
					created_at: z.string().nullish(),
					root_directory: z.string().nullish(),
					parent_domain: z.string().nullish(),
					website_type: z.string().nullish(),
					horizons_uuid: z.union([z.string(), z.number().int()]).nullish(),
				}),
			),
			meta: z
				.looseObject({
					current_page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'hosting.deleteWebsite': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'hosting.getErrorLogs': z.looseObject({
		logs: z.array(z.string()),
	}),
	'hosting.deleteSubdomain': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'hosting.updatePhpVersion': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'hosting.deployStaticArchive': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'managedApps.getAction': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.listActions': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),

	'managedApps.delete': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.deploy': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.list': z.array(
		z.looseObject({
			project_name: z.string().nullish(),
			state: z.string().nullish(),
			application: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'managedApps.getLogs': z.array(
		z.looseObject({
			service: z.string().nullish(),
			entries: z.array(z.json()).nullish(),
		}),
	),
	'managedApps.restart': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),

	'managedApps.start': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.stop': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.update': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.listBackups': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			state: z.string().nullish(),
			size: numeric.nullish(),
			created_at: z.string().nullish(),
			completed_at: z.string().nullish(),
		}),
	),
	'managedApps.restoreBackup': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),

	'managedApps.listCatalogItems': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'managedApps.listDataCenters': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			name: z.string().nullish(),
			city: z.string().nullish(),
			location: z.string().nullish(),
			continent: z.string().nullish(),
		}),
	),

	'managedApps.removeFirewall': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.deactivateFirewall': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.activateFirewall': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.listFirewalls': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			is_enabled: z.boolean().nullish(),
			is_synced: z.boolean().nullish(),
			rules_count: numeric.nullish(),
			rules: z.array(z.json()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'managedApps.createFirewall': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		is_synced: z.boolean().nullish(),
		rules_count: numeric.nullish(),
		rules: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.editFirewallRule': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		is_synced: z.boolean().nullish(),
		rules_count: numeric.nullish(),
		rules: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.removeFirewallRule': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		is_synced: z.boolean().nullish(),
		rules_count: numeric.nullish(),
		rules: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.addFirewallRule': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		is_enabled: z.boolean().nullish(),
		is_synced: z.boolean().nullish(),
		rules_count: numeric.nullish(),
		rules: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.syncFirewalls': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.getSnapshot': z.looseObject({
		id: z.union([z.string(), z.number()]),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		expires_at: z.string().nullish(),
	}),
	'managedApps.takeSnapshot': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.deleteSnapshot': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.restoreSnapshot': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.getVirtualMachine': z.looseObject({
		id: z.union([z.string(), z.number()]),
		hostname: z.string().nullish(),
		data_center: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
			})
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
	'managedApps.listVirtualMachines': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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

	'managedApps.recreateWithApp': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.moveToDataCenter': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),

	'managedApps.setUpVirtualMachine': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'managedApps.powerOn': z.looseObject({
		id: z.union([z.string(), z.number()]),
		virtual_machine_id: z.union([z.string(), z.number()]).nullish(),
		action: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'vps.listDataCenters': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			location: z.string().nullish(),
			city: z.string().nullish(),
			continent: z.string().nullish(),
		}),
	),
	'vps.activateFirewall': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.deactivateFirewall': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.getFirewall': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		is_synced: z.boolean().nullish(),
		rules: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.deleteFirewall': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'vps.listFirewalls': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'vps.createFirewall': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		is_synced: z.boolean().nullish(),
		rules: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.updateFirewallRule': z.looseObject({
		id: z.union([z.string(), z.number()]),
		action: z.string().nullish(),
		protocol: z.string().nullish(),
		port: z.string().nullish(),
		source: z.string().nullish(),
		source_detail: z.string().nullish(),
	}),
	'vps.deleteFirewallRule': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'vps.replaceFirewallRules': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		is_synced: z.boolean().nullish(),
		rules: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.createFirewallRule': z.looseObject({
		id: z.union([z.string(), z.number()]),
		action: z.string().nullish(),
		protocol: z.string().nullish(),
		port: z.string().nullish(),
		source: z.string().nullish(),
		source_detail: z.string().nullish(),
	}),
	'vps.syncFirewall': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vps.getTemplate': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		description: z.string().nullish(),
		documentation: z.string().nullish(),
	}),
	'vps.listTemplates': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			documentation: z.string().nullish(),
		}),
	),
	'vps.getAction': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.listActions': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'vps.getOngoingAction': z.looseObject({
		data: z.looseObject({ name: z.string().nullish() }).nullable(),
		actions_lock: z.string().nullish(),
	}),
	'vps.deleteBackup': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.listBackups': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'data'),
			'Expected data collection',
		),
	'vps.restoreBackup': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.removeCpuLimit': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'vps.listCpuSnapshots': z.array(
		z.looseObject({
			command: z.string().nullish(),
			percentage: numeric.nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'vps.setHostname': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.resetHostname': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.get': z.looseObject({
		id: z.union([z.string(), z.number()]),
		firewall_group_id: z.union([z.string(), z.number()]).nullish(),
		subscription_id: z.union([z.string(), z.number()]).nullish(),
		data_center_id: z.union([z.string(), z.number()]).nullish(),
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
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
	}),
	'vps.list': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			firewall_group_id: z.union([z.string(), z.number()]).nullish(),
			subscription_id: z.union([z.string(), z.number()]).nullish(),
			data_center_id: z.union([z.string(), z.number()]).nullish(),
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
	'vps.purchase': z.union([
		z.looseObject({
			order: z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				subscription_id: z.union([z.string(), z.number()]).nullish(),
				status: z.string().nullish(),
				currency: z.string().nullish(),
				subtotal: numeric.nullish(),
				total: numeric.nullish(),
				billing_address: z
					.looseObject({ state: z.string().nullish() })
					.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
			virtual_machine: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					firewall_group_id: z.union([z.string(), z.number()]).nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					data_center_id: z.union([z.string(), z.number()]).nullish(),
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
		z.looseObject({
			id: z.union([z.string(), z.number()]),
			subscription_id: z.string().nullish(),
			status: z.string().nullish(),
			message: z.string().nullish(),
		}),
	]),
	'vps.getScanMetrics': z
		.looseObject({
			records: numeric.nullish(),
			malicious: numeric.nullish(),
			compromised: numeric.nullish(),
			scanned_files: numeric.nullish(),
			scan_started_at: z.string().nullish(),
			scan_ended_at: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'vps.installMonarx': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.uninstallMonarx': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.setNameservers': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.createPtrRecord': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.deletePtrRecord': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.recreate': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.restart': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.setUp': z.looseObject({
		id: z.union([z.string(), z.number()]),
		firewall_group_id: z.union([z.string(), z.number()]).nullish(),
		subscription_id: z.union([z.string(), z.number()]).nullish(),
		data_center_id: z.union([z.string(), z.number()]).nullish(),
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
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string().nullish(),
	}),
	'vps.getSnapshot': z.looseObject({
		id: z.union([z.string(), z.number()]),
		restore_time: numeric.nullish(),
		created_at: z.string().nullish(),
		expires_at: z.string().nullish(),
	}),
	'vps.createSnapshot': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.deleteSnapshot': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.restoreSnapshot': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.start': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.stop': z.looseObject({
		id: z.union([z.string(), z.number()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'vps.getMetrics': z.looseObject({
		period: z.string(),
		resolution: z.string().nullish(),
		points: z.array(z.looseObject({})).nullish(),
	}),
	'wordpress.generateImages': z.looseObject({
		generation_id: z.union([z.string(), z.number()]).nullish(),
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
	'wordpress.getGenerationResult': z.looseObject({
		generation_id: z.union([z.string(), z.number()]).nullish(),
		type: z.string().nullish(),
		status: z.string(),
		result: z
			.looseObject({
				failed: z
					.array(
						z.object({
							index: z.number().int(),
							code: z.literal('IMAGE_DOWNLOAD_FAILED'),
						}),
					)
					.optional(),
				images: z
					.array(
						z.object({
							index: z.number().int(),
							width: numeric.nullish(),
							height: numeric.nullish(),
							file: FileOutputSchema,
						}),
					)
					.optional(),
			})
			.nullish(),
	}),
	'wordpress.getAiStatus': z.looseObject({
		is_llmstxt_enabled: z.boolean().nullable(),
		is_web2agent_enabled: z.boolean().nullish(),
	}),
	'wordpress.setAiStatus': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'wordpress.validateInstallations': z.array(
		z.looseObject({
			software_id: z.union([z.string(), z.number()]).nullish(),
			is_valid: z.boolean().nullish(),
		}),
	),
	'wordpress.detectInstallations': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'wordpress.importWebsite': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'wordpress.install': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasResult, 'Missing response fields'),
	'wordpress.listInstallations': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'wordpress.listCoreUpdates': z.array(
		z.looseObject({
			version: z.string().nullish(),
			type: z.string().nullish(),
			url: z.string().nullish(),
		}),
	),
	'wordpress.resetSiteUrl': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'wordpress.getSiteUrl': z.looseObject({
		site_url: z.string().nullable(),
		home: z.string().nullish(),
	}),
	'wordpress.getCoreVersion': z.looseObject({
		version: z.string(),
		vulnerabilities: z.array(z.looseObject({})).nullish(),
	}),
	'wordpress.updateCore': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.purgeLiteSpeedCache': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'wordpress.getLiteSpeedStatus': z.looseObject({
		is_installed: z.boolean(),
		is_active: z.boolean().nullish(),
	}),
	'wordpress.getMaintenanceStatus': z.looseObject({
		status: z.string(),
	}),
	'wordpress.toggleMaintenance': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.getMemcachedStatus': z.looseObject({
		status: z.string(),
	}),
	'wordpress.deactivatePlugin': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'wordpress.listAvailablePlugins': z.array(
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
	'wordpress.listInstalledPlugins': z.array(
		z.looseObject({
			name: z.string().nullish(),
			title: z.string().nullish(),
			version: z.string().nullish(),
			status: z.string().nullish(),
			update: z.string().nullish(),
			vulnerabilities: z.array(z.json()).nullish(),
		}),
	),
	'wordpress.searchPlugins': z.array(
		z.looseObject({
			slug: z.string().nullish(),
			title: z.string().nullish(),
			icons: z.looseObject({}).nullish(),
			description: z.string().nullish(),
		}),
	),
	'wordpress.listSuggestedPlugins': z.array(
		z.looseObject({
			website_type: z.string().nullish(),
			plugins: z.array(z.json()).nullish(),
		}),
	),
	'wordpress.checkWooCommerce': z.looseObject({
		is_installed: z.boolean(),
	}),
	'wordpress.updatePlugins': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'wordpress.activateTheme': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'wordpress.installTheme': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'wordpress.listInstalledThemes': z.array(
		z.looseObject({
			name: z.string().nullish(),
			title: z.string().nullish(),
			version: z.string().nullish(),
			status: z.string().nullish(),
			update: z.string().nullish(),
			vulnerabilities: z.array(z.json()).nullish(),
		}),
	),
	'wordpress.listThemes': z.array(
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
	'wordpress.updateThemes': z
		.looseObject({
			message: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'wordpress.deleteInstallation': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.toggleMemcached': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.activatePlugin': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.deployPlugin': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.installPlugins': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.uninstallPlugins': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.updateHostingerPlugin': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.deployTheme': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'wordpress.uninstallThemes': z.looseObject({
		job_id: z.union([z.string(), z.number()]),
	}),
	'ecommerce.setProductStatus': z.looseObject({
		data: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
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
	'ecommerce.setChannelUrl': z.looseObject({
		sales_channel: z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			is_primary: z.boolean().nullish(),
			is_active: z.boolean().nullish(),
			external_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			domain: z.string().nullish(),
		}),
	}),
	'ecommerce.replaceVariantPrices': z.looseObject({
		data: z.array(
			z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
		),
	}),
	'hosting.uploadFile': z.object({ path: z.string(), byteLength: z.number() }),
	'ecommerce.uploadProductImage': z.object({ object_name: z.string() }),
	'ecommerce.exportProducts': FileOutputSchema,
	'reach.listProfiles': z.array(
		z.looseObject({
			limits: z
				.looseObject({
					ai_messages_limit: numeric.nullish(),
					subscribers_limit: numeric.nullish(),
					emails_monthly_limit: numeric.nullish(),
					ai_messages_additional: numeric.nullish(),
					profiles_limit: numeric.nullish(),
				})
				.nullish(),
			is_trial: z.boolean().nullish(),
			expires_at: z.string().nullish(),
			resource_id: z.union([z.string(), z.number().int()]).nullish(),
			status: z.string().nullish(),
			profiles: z
				.array(
					z.looseObject({
						uuid: z.json().nullish(),
						name: z.json().nullish(),
						domain: z.json().nullish(),
						created_at: z.json().nullish(),
						updated_at: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'reach.listTemplates': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number().int()]).nullish(),
			title: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'contacts.list': z.looseObject({
		data: z.array(
			z.looseObject({
				uuid: z.union([z.string(), z.number().int()]).nullish(),
				name: z.string().nullish(),
				surname: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
				subscription_status: z.string().nullish(),
				subscribed_at: z.string().nullish(),
				unsubscribed_at: z.string().nullish(),
				source: z.string().nullish(),
				note: z.string().nullish(),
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
	'contacts.get': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		email: z.string().nullish(),
		name: z.string().nullish(),
		surname: z.string().nullish(),
		phone: z.string().nullish(),
		subscription_status: z.string().nullish(),
		subscribed_at: z.string().nullish(),
		unsubscribed_at: z.string().nullish(),
		created_at: z.string().nullish(),
		domain: z.string().nullish(),
		source: z.string().nullish(),
		note: z.string().nullish(),
		tags: z
			.array(
				z.looseObject({
					uuid: z.union([z.string(), z.number().int()]).nullish(),
					type: z.string().nullish(),
					value: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		fields: z
			.array(
				z.looseObject({
					uuid: z.union([z.string(), z.number().int()]).nullish(),
					type: z.string().nullish(),
					label: z.string().nullish(),
					slug: z.string().nullish(),
					value: z.string().nullish(),
					selected_option_uuids: z.array(z.json()).nullish(),
					options: z.array(z.json()).nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.create': z.looseObject({ message: z.string() }),
	'contacts.createBulk': z.looseObject({ message: z.string() }),
	'contacts.update': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		name: z.string().nullish(),
		surname: z.string().nullish(),
		email: z.string().nullish(),
		phone: z.string().nullish(),
		subscription_status: z.string().nullish(),
		subscribed_at: z.string().nullish(),
		unsubscribed_at: z.string().nullish(),
	}),
	'contacts.delete': z.looseObject({ message: z.string() }),
	'contacts.listFields': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number().int()]).nullish(),
			type: z.string().nullish(),
			label: z.string().nullish(),
			slug: z.string().nullish(),
			options: z
				.array(
					z.looseObject({
						uuid: z.json().nullish(),
						label: z.json().nullish(),
						sort_order: z.json().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'segments.list': z.looseObject({
		data: z.array(
			z.looseObject({
				uuid: z.union([z.string(), z.number().int()]).nullish(),
				name: z.string().nullish(),
				contacts_count: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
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
	'segments.get': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		name: z.string().nullish(),
		query: z.array(z.json()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'segments.create': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		name: z.string().nullish(),
		query: z.array(z.json()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'segments.update': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		name: z.string().nullish(),
		query: z.array(z.json()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'segments.delete': z.looseObject({ message: z.string() }),
	'segments.listContacts': z.looseObject({
		data: z.array(
			z.looseObject({
				uuid: z.union([z.string(), z.number().int()]).nullish(),
				name: z.string().nullish(),
				surname: z.string().nullish(),
				email: z.string().nullish(),
				subscription_status: z.string().nullish(),
				subscribed_at: z.string().nullish(),
				source: z.string().nullish(),
				note: z.string().nullish(),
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
	'segments.count': z.looseObject({ count: numeric }),
	'segments.listAttributes': z.looseObject({
		attributes: z.record(z.string(), z.json()),
		logic_operators: z.record(z.string(), z.json()).nullish(),
	}),
	'tags.list': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number().int()]).nullish(),
			type: z.string().nullish(),
			value: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'tags.create': z.array(
		z.looseObject({
			uuid: z.union([z.string(), z.number().int()]).nullish(),
			type: z.string().nullish(),
			value: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	'tags.update': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		type: z.string().nullish(),
		value: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'tags.delete': z.looseObject({ message: z.string() }),
	'tags.assign': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		type: z.string().nullish(),
		value: z.string().nullish(),
		created_at: z.string().nullish(),
	}),
	'tags.remove': z.looseObject({ message: z.string() }),
	'campaigns.list': z.looseObject({
		data: z.array(
			z.looseObject({
				uuid: z.union([z.string(), z.number().int()]).nullish(),
				title: z.string().nullish(),
				subject: z.string().nullish(),
				sender_name: z.string().nullish(),
				sender_email: z.string().nullish(),
				template_uuid: z.union([z.string(), z.number().int()]).nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				sent_at: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				statistics: z
					.looseObject({
						total_sent: z.json().nullish(),
						open_rate: z.json().nullish(),
						click_rate: z.json().nullish(),
						click_to_open_rate: z.json().nullish(),
					})
					.nullish(),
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
	'campaigns.get': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		title: z.string().nullish(),
		subject: z.string().nullish(),
		sender_name: z.string().nullish(),
		sender_email: z.string().nullish(),
		template_uuid: z.union([z.string(), z.number().int()]).nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
		failure_reason: z.string().nullish(),
		is_smart_send: z.boolean().nullish(),
		is_all_contacts: z.boolean().nullish(),
		delivery: z
			.looseObject({
				total_sent: numeric.nullish(),
				estimated_total_recipients: numeric.nullish(),
				subscribers_count: numeric.nullish(),
			})
			.nullish(),
		segment_uuids: z.array(z.string()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		sent_at: z.string().nullish(),
		scheduled_at: z.string().nullish(),
	}),
	'campaigns.create': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		title: z.string().nullish(),
		subject: z.string().nullish(),
		sender_name: z.string().nullish(),
		sender_email: z.string().nullish(),
		template_uuid: z.union([z.string(), z.number().int()]).nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
		is_all_contacts: z.boolean().nullish(),
		metadata: z.union([z.record(z.string(), z.json()), z.tuple([])]).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'campaigns.update': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		title: z.string().nullish(),
		subject: z.string().nullish(),
		sender_name: z.string().nullish(),
		sender_email: z.string().nullish(),
		template_uuid: z.union([z.string(), z.number().int()]).nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
		is_all_contacts: z.boolean().nullish(),
		metadata: z.union([z.record(z.string(), z.json()), z.tuple([])]).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'campaigns.send': z.looseObject({ message: z.string() }),
	'billing.listPaymentMethods': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number().int()]).nullish(),
			name: z.string().nullish(),
			identifier: z.string().nullish(),
			payment_method: z.string().nullish(),
			is_default: z.boolean().nullish(),
			is_expired: z.boolean().nullish(),
			is_suspended: z.boolean().nullish(),
			created_at: z.string().nullish(),
			expires_at: z.string().nullish(),
			suspended_at: z.string().nullish(),
		}),
	),
	'vps.setRootPassword': z.looseObject({
		id: z.union([z.string(), z.number().int()]),
		name: z.string().nullish(),
		state: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'reach.createTemplate': z.looseObject({
		uuid: pathId.nullable(),
		title: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'reach.getTemplate': z.looseObject({
		uuid: z.union([z.string(), z.number().int()]),
		title: z.string().nullish(),
		template_content: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'reach.listDomainVerifications': z.object({
		pending: z.array(domainVerification),
		verified: z.array(domainVerification),
	}),
	'reach.getSenderDomain': z.looseObject({
		domain: z.string().nullable(),
		status: z.string().nullable(),
		suspended_sender_emails: z.array(z.string()).nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'managedApps.getCatalogItem': z.looseObject({
		id: pathId,
		name: z.string().nullish(),
		slug: z.string().nullish(),
		category: z.string().nullish(),
		version: z.string().nullish(),
		variables: z
			.array(
				z.looseObject({
					name: z.string(),
					label: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
					is_input_visible: z.boolean().nullish(),
					is_required: z.boolean().nullish(),
					role: z.string().nullish(),
					provider: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
};
