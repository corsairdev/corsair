import { z } from 'zod';

export const adobecommerceEndpointInputSchemas = {
	'products.list': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'products.postAll': z.strictObject({
		body: z.strictObject({
			product: z.strictObject({
				id: z.number().int().optional(),
				sku: z.string().min(1),
				name: z.string().min(1).optional(),
				attribute_set_id: z.number().int().optional(),
				price: z.number().optional(),
				status: z.number().int().optional(),
				visibility: z.number().int().optional(),
				type_id: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				weight: z.number().optional(),
				extension_attributes: z
					.strictObject({
						website_ids: z.array(z.json()).optional(),
						category_links: z.array(z.record(z.string(), z.json())).optional(),
						stock_item: z.record(z.string(), z.json()).optional(),
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						bundle_product_options: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						downloadable_product_links: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						downloadable_product_samples: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						giftcard_amounts: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						configurable_product_options: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						configurable_product_links: z.array(z.json()).optional(),
					})
					.optional(),
				product_links: z.array(z.record(z.string(), z.json())).optional(),
				options: z.array(z.record(z.string(), z.json())).optional(),
				media_gallery_entries: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				tier_prices: z.array(z.record(z.string(), z.json())).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
			saveOptions: z.boolean().optional(),
		}),
	}),
	'bundleProducts.postOptionsAdd': z.strictObject({
		body: z.strictObject({
			option: z.strictObject({
				option_id: z.number().int().optional(),
				title: z.string().min(1).optional(),
				required: z.boolean().optional(),
				type: z.string().min(1).optional(),
				position: z.number().int().optional(),
				sku: z.string().min(1).optional(),
				product_links: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'bundleProducts.getOptionsTypes': z.strictObject({}),
	'bundleProducts.putOptionsOptionId': z.strictObject({
		optionId: z.string().min(1),
		body: z.strictObject({
			option: z.strictObject({
				option_id: z.number().int().optional(),
				title: z.string().min(1).optional(),
				required: z.boolean().optional(),
				type: z.string().min(1).optional(),
				position: z.number().int().optional(),
				sku: z.string().min(1).optional(),
				product_links: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'bundleProducts.getProductSkuChildren': z.strictObject({
		productSku: z.string().min(1),
		optionId: z.number().int().optional(),
	}),
	'bundleProducts.putSkuLinksId': z.strictObject({
		sku: z.string().min(1),
		id: z.string().min(1),
		body: z.strictObject({
			linkedProduct: z.strictObject({
				id: z.string().min(1).optional(),
				sku: z.string().min(1).optional(),
				option_id: z.number().int().optional(),
				qty: z.number().optional(),
				position: z.number().int().optional(),
				is_default: z.boolean(),
				price: z.number(),
				price_type: z.number().int(),
				can_change_quantity: z.number().int().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'bundleProducts.postSkuLinksOptionId': z.strictObject({
		sku: z.string().min(1),
		optionId: z.number().int(),
		body: z.strictObject({
			linkedProduct: z.strictObject({
				id: z.string().min(1).optional(),
				sku: z.string().min(1).optional(),
				option_id: z.number().int().optional(),
				qty: z.number().optional(),
				position: z.number().int().optional(),
				is_default: z.boolean(),
				price: z.number(),
				price_type: z.number().int(),
				can_change_quantity: z.number().int().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'bundleProducts.getSkuOptionsAll': z.strictObject({ sku: z.string().min(1) }),
	'bundleProducts.getSkuOptionsOptionId': z.strictObject({
		sku: z.string().min(1),
		optionId: z.number().int(),
	}),
	'bundleProducts.deleteSkuOptionsOptionId': z.strictObject({
		sku: z.string().min(1),
		optionId: z.number().int(),
	}),
	'bundleProducts.deleteSkuOptionsOptionIdChildrenChildSku': z.strictObject({
		sku: z.string().min(1),
		optionId: z.number().int(),
		childSku: z.string().min(1),
	}),
	'categories.postAll': z.strictObject({
		body: z.strictObject({
			category: z.strictObject({
				id: z.number().int().optional(),
				parent_id: z.number().int().optional(),
				name: z.string().min(1).optional(),
				is_active: z.boolean().optional(),
				position: z.number().int().optional(),
				level: z.number().int().optional(),
				children: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				path: z.string().min(1).optional(),
				available_sort_by: z.array(z.string().min(1)).optional(),
				include_in_menu: z.boolean().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'categories.getAll': z.strictObject({
		rootCategoryId: z.number().int().optional(),
		depth: z.number().int().optional(),
	}),
	'categories.getAttributes': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'categories.getAttributesAttributeCode': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'categories.getAttributesAttributeCodeOptions': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'categories.getList': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'categories.deleteCategoryId': z.strictObject({
		categoryId: z.number().int(),
	}),
	'categories.getCategoryId': z.strictObject({
		categoryId: z.number().int(),
		storeId: z.number().int().optional(),
	}),
	'categories.putCategoryIdMove': z.strictObject({
		categoryId: z.number().int(),
		body: z.strictObject({
			parentId: z.number().int(),
			afterId: z.number().int().optional(),
		}),
	}),
	'categories.getCategoryIdProducts': z.strictObject({
		categoryId: z.number().int(),
	}),
	'categories.postCategoryIdProducts': z.strictObject({
		categoryId: z.string().min(1),
		body: z.strictObject({
			productLink: z.strictObject({
				sku: z.string().min(1).optional(),
				position: z.number().int().optional(),
				category_id: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'categories.putCategoryIdProducts': z.strictObject({
		categoryId: z.string().min(1),
		body: z.strictObject({
			productLink: z.strictObject({
				sku: z.string().min(1).optional(),
				position: z.number().int().optional(),
				category_id: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'categories.deleteCategoryIdProductsSku': z.strictObject({
		categoryId: z.number().int(),
		sku: z.string().min(1),
	}),
	'categories.putId': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			category: z.strictObject({
				id: z.number().int().optional(),
				parent_id: z.number().int().optional(),
				name: z.string().min(1).optional(),
				is_active: z.boolean().optional(),
				position: z.number().int().optional(),
				level: z.number().int().optional(),
				children: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				path: z.string().min(1).optional(),
				available_sort_by: z.array(z.string().min(1)).optional(),
				include_in_menu: z.boolean().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'cmsBlock.postAll': z.strictObject({
		body: z.strictObject({
			block: z.strictObject({
				id: z.number().int().optional(),
				identifier: z.string().min(1),
				title: z.string().min(1).optional(),
				content: z.string().min(1).optional(),
				creation_time: z.string().min(1).optional(),
				update_time: z.string().min(1).optional(),
				active: z.boolean().optional(),
			}),
		}),
	}),
	'cmsBlock.getSearch': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'cmsBlock.getBlockId': z.strictObject({ blockId: z.string().min(1) }),
	'cmsBlock.deleteBlockId': z.strictObject({ blockId: z.string().min(1) }),
	'cmsBlock.putId': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			block: z.strictObject({
				id: z.number().int().optional(),
				identifier: z.string().min(1),
				title: z.string().min(1).optional(),
				content: z.string().min(1).optional(),
				creation_time: z.string().min(1).optional(),
				update_time: z.string().min(1).optional(),
				active: z.boolean().optional(),
			}),
		}),
	}),
	'cmsPage.postAll': z.strictObject({
		body: z.strictObject({
			page: z.strictObject({
				id: z.number().int().optional(),
				identifier: z.string().min(1),
				title: z.string().min(1).optional(),
				page_layout: z.string().min(1).optional(),
				meta_title: z.string().min(1).optional(),
				meta_keywords: z.string().min(1).optional(),
				meta_description: z.string().min(1).optional(),
				content_heading: z.string().min(1).optional(),
				content: z.string().min(1).optional(),
				creation_time: z.string().min(1).optional(),
				update_time: z.string().min(1).optional(),
				sort_order: z.string().min(1).optional(),
				layout_update_xml: z.string().min(1).optional(),
				custom_theme: z.string().min(1).optional(),
				custom_root_template: z.string().min(1).optional(),
				custom_layout_update_xml: z.string().min(1).optional(),
				custom_theme_from: z.string().min(1).optional(),
				custom_theme_to: z.string().min(1).optional(),
				active: z.boolean().optional(),
			}),
		}),
	}),
	'cmsPage.getSearch': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'cmsPage.putId': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			page: z.strictObject({
				id: z.number().int().optional(),
				identifier: z.string().min(1),
				title: z.string().min(1).optional(),
				page_layout: z.string().min(1).optional(),
				meta_title: z.string().min(1).optional(),
				meta_keywords: z.string().min(1).optional(),
				meta_description: z.string().min(1).optional(),
				content_heading: z.string().min(1).optional(),
				content: z.string().min(1).optional(),
				creation_time: z.string().min(1).optional(),
				update_time: z.string().min(1).optional(),
				sort_order: z.string().min(1).optional(),
				layout_update_xml: z.string().min(1).optional(),
				custom_theme: z.string().min(1).optional(),
				custom_root_template: z.string().min(1).optional(),
				custom_layout_update_xml: z.string().min(1).optional(),
				custom_theme_from: z.string().min(1).optional(),
				custom_theme_to: z.string().min(1).optional(),
				active: z.boolean().optional(),
			}),
		}),
	}),
	'cmsPage.getPageId': z.strictObject({ pageId: z.number().int() }),
	'cmsPage.deletePageId': z.strictObject({ pageId: z.number().int() }),
	'configurableProducts.putVariation': z.strictObject({
		body: z.strictObject({
			product: z.strictObject({
				id: z.number().int().optional(),
				sku: z.string().min(1),
				name: z.string().min(1).optional(),
				attribute_set_id: z.number().int().optional(),
				price: z.number().optional(),
				status: z.number().int().optional(),
				visibility: z.number().int().optional(),
				type_id: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				weight: z.number().optional(),
				extension_attributes: z
					.strictObject({
						website_ids: z.array(z.json()).optional(),
						category_links: z.array(z.record(z.string(), z.json())).optional(),
						stock_item: z.record(z.string(), z.json()).optional(),
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						bundle_product_options: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						downloadable_product_links: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						downloadable_product_samples: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						giftcard_amounts: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						configurable_product_options: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						configurable_product_links: z.array(z.json()).optional(),
					})
					.optional(),
				product_links: z.array(z.record(z.string(), z.json())).optional(),
				options: z.array(z.record(z.string(), z.json())).optional(),
				media_gallery_entries: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				tier_prices: z.array(z.record(z.string(), z.json())).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
			options: z.array(
				z.strictObject({
					id: z.number().int().optional(),
					attribute_id: z.string().min(1).optional(),
					label: z.string().min(1).optional(),
					position: z.number().int().optional(),
					is_use_default: z.boolean().optional(),
					values: z.array(z.record(z.string(), z.json())).optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
					product_id: z.number().int().optional(),
				}),
			),
		}),
	}),
	'configurableProducts.postSkuChild': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({ childSku: z.string().min(1) }),
	}),
	'configurableProducts.getSkuChildren': z.strictObject({
		sku: z.string().min(1),
	}),
	'configurableProducts.deleteSkuChildrenChildSku': z.strictObject({
		sku: z.string().min(1),
		childSku: z.string().min(1),
	}),
	'configurableProducts.postSkuOptions': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			option: z.strictObject({
				id: z.number().int().optional(),
				attribute_id: z.string().min(1).optional(),
				label: z.string().min(1).optional(),
				position: z.number().int().optional(),
				is_use_default: z.boolean().optional(),
				values: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				product_id: z.number().int().optional(),
			}),
		}),
	}),
	'configurableProducts.getSkuOptionsAll': z.strictObject({
		sku: z.string().min(1),
	}),
	'configurableProducts.getSkuOptionsId': z.strictObject({
		sku: z.string().min(1),
		id: z.number().int(),
	}),
	'configurableProducts.putSkuOptionsId': z.strictObject({
		sku: z.string().min(1),
		id: z.string().min(1),
		body: z.strictObject({
			option: z.strictObject({
				id: z.number().int().optional(),
				attribute_id: z.string().min(1).optional(),
				label: z.string().min(1).optional(),
				position: z.number().int().optional(),
				is_use_default: z.boolean().optional(),
				values: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				product_id: z.number().int().optional(),
			}),
		}),
	}),
	'configurableProducts.deleteSkuOptionsId': z.strictObject({
		sku: z.string().min(1),
		id: z.number().int(),
	}),
	'coupons.postAll': z.strictObject({
		body: z.strictObject({
			coupon: z.strictObject({
				coupon_id: z.number().int().optional(),
				rule_id: z.number().int(),
				code: z.string().min(1).optional(),
				usage_limit: z.number().int().optional(),
				usage_per_customer: z.number().int().optional(),
				times_used: z.number().int(),
				expiration_date: z.string().min(1).optional(),
				is_primary: z.boolean(),
				created_at: z.string().min(1).optional(),
				type: z.number().int().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'coupons.postDeleteByCodes': z.strictObject({
		body: z.strictObject({
			codes: z.array(z.string().min(1)),
			ignoreInvalidCoupons: z.boolean().optional(),
		}),
	}),
	'coupons.postDeleteByIds': z.strictObject({
		body: z.strictObject({
			ids: z.array(z.number().int()),
			ignoreInvalidCoupons: z.boolean().optional(),
		}),
	}),
	'coupons.postGenerate': z.strictObject({
		body: z.strictObject({
			couponSpec: z.strictObject({
				rule_id: z.number().int(),
				format: z.string().min(1),
				quantity: z.number().int(),
				length: z.number().int(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				delimiter_at_every: z.number().int().optional(),
				delimiter: z.string().min(1).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'coupons.getSearch': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'coupons.getCouponId': z.strictObject({ couponId: z.number().int() }),
	'coupons.putCouponId': z.strictObject({
		couponId: z.string().min(1),
		body: z.strictObject({
			coupon: z.strictObject({
				coupon_id: z.number().int().optional(),
				rule_id: z.number().int(),
				code: z.string().min(1).optional(),
				usage_limit: z.number().int().optional(),
				usage_per_customer: z.number().int().optional(),
				times_used: z.number().int(),
				expiration_date: z.string().min(1).optional(),
				is_primary: z.boolean(),
				created_at: z.string().min(1).optional(),
				type: z.number().int().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'coupons.deleteCouponId': z.strictObject({ couponId: z.number().int() }),
	'creditmemo.postAll': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				adjustment: z.number().optional(),
				adjustment_negative: z.number().optional(),
				adjustment_positive: z.number().optional(),
				base_adjustment: z.number().optional(),
				base_adjustment_negative: z.number().optional(),
				base_adjustment_positive: z.number().optional(),
				base_currency_code: z.string().min(1).optional(),
				base_discount_amount: z.number().optional(),
				base_grand_total: z.number().optional(),
				base_discount_tax_compensation_amount: z.number().optional(),
				base_shipping_amount: z.number().optional(),
				base_shipping_discount_tax_compensation_amnt: z.number().optional(),
				base_shipping_incl_tax: z.number().optional(),
				base_shipping_tax_amount: z.number().optional(),
				base_subtotal: z.number().optional(),
				base_subtotal_incl_tax: z.number().optional(),
				base_tax_amount: z.number().optional(),
				base_to_global_rate: z.number().optional(),
				base_to_order_rate: z.number().optional(),
				billing_address_id: z.number().int().optional(),
				created_at: z.string().min(1).optional(),
				creditmemo_status: z.number().int().optional(),
				discount_amount: z.number().optional(),
				discount_description: z.string().min(1).optional(),
				email_sent: z.number().int().optional(),
				entity_id: z.number().int().optional(),
				global_currency_code: z.string().min(1).optional(),
				grand_total: z.number().optional(),
				discount_tax_compensation_amount: z.number().optional(),
				increment_id: z.string().min(1).optional(),
				invoice_id: z.number().int().optional(),
				order_currency_code: z.string().min(1).optional(),
				order_id: z.number().int(),
				shipping_address_id: z.number().int().optional(),
				shipping_amount: z.number().optional(),
				shipping_discount_tax_compensation_amount: z.number().optional(),
				shipping_incl_tax: z.number().optional(),
				shipping_tax_amount: z.number().optional(),
				state: z.number().int().optional(),
				store_currency_code: z.string().min(1).optional(),
				store_id: z.number().int().optional(),
				store_to_base_rate: z.number().optional(),
				store_to_order_rate: z.number().optional(),
				subtotal: z.number().optional(),
				subtotal_incl_tax: z.number().optional(),
				tax_amount: z.number().optional(),
				transaction_id: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				items: z.array(z.record(z.string(), z.json())),
				comments: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z
					.strictObject({
						base_customer_balance_amount: z.number().optional(),
						customer_balance_amount: z.number().optional(),
						base_gift_cards_amount: z.number().optional(),
						gift_cards_amount: z.number().optional(),
						gw_base_price: z.string().min(1).optional(),
						gw_price: z.string().min(1).optional(),
						gw_items_base_price: z.string().min(1).optional(),
						gw_items_price: z.string().min(1).optional(),
						gw_card_base_price: z.string().min(1).optional(),
						gw_card_price: z.string().min(1).optional(),
						gw_base_tax_amount: z.string().min(1).optional(),
						gw_tax_amount: z.string().min(1).optional(),
						gw_items_base_tax_amount: z.string().min(1).optional(),
						gw_items_tax_amount: z.string().min(1).optional(),
						gw_card_base_tax_amount: z.string().min(1).optional(),
						gw_card_tax_amount: z.string().min(1).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'creditmemo.putId': z.strictObject({ id: z.number().int() }),
	'creditmemo.getId': z.strictObject({ id: z.number().int() }),
	'creditmemo.getIdComments': z.strictObject({ id: z.number().int() }),
	'creditmemo.postIdComments': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			entity: z.strictObject({
				comment: z.string().min(1),
				created_at: z.string().min(1).optional(),
				entity_id: z.number().int().optional(),
				is_customer_notified: z.number().int(),
				is_visible_on_front: z.number().int(),
				parent_id: z.number().int(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'creditmemos.getAll': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'directory.getCountries': z.strictObject({}),
	'directory.getCountriesCountryId': z.strictObject({
		countryId: z.string().min(1),
	}),
	'directory.getCurrency': z.strictObject({}),
	'inventory.getAreproductsalableforrequestedqty': z.strictObject({
		'skuRequests[0][sku]': z.string().min(1).optional(),
		'skuRequests[0][qty]': z.number().optional(),
		stockId: z.number().int(),
	}),
	'inventory.getAreproductssalable': z.strictObject({
		skus: z.array(z.string().min(1)),
		stockId: z.number().int(),
	}),
	'inventory.postBulkproductsourceassign': z.strictObject({
		body: z.strictObject({
			skus: z.array(z.string().min(1)),
			sourceCodes: z.array(z.string().min(1)),
		}),
	}),
	'inventory.postBulkproductsourcetransfer': z.strictObject({
		body: z.strictObject({
			skus: z.array(z.string().min(1)),
			originSource: z.string().min(1),
			destinationSource: z.string().min(1),
			unassignFromOrigin: z.boolean(),
		}),
	}),
	'inventory.postBulkproductsourceunassign': z.strictObject({
		body: z.strictObject({
			skus: z.array(z.string().min(1)),
			sourceCodes: z.array(z.string().min(1)),
		}),
	}),
	'inventory.getDumpstockindexdataSalesChannelTypeSalesChannelCode':
		z.strictObject({
			salesChannelType: z.string().min(1),
			salesChannelCode: z.string().min(1),
		}),
	'inventory.getExportstocksalableqtySalesChannelTypeSalesChannelCode':
		z.strictObject({
			salesChannelType: z.string().min(1),
			salesChannelCode: z.string().min(1),
			'searchCriteria[filterGroups][0][filters][0][field]': z
				.string()
				.min(1)
				.optional(),
			'searchCriteria[filterGroups][0][filters][0][value]': z
				.string()
				.min(1)
				.optional(),
			'searchCriteria[filterGroups][0][filters][0][conditionType]': z
				.string()
				.min(1)
				.optional(),
			'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
			'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
			'searchCriteria[pageSize]': z.number().int().optional(),
			'searchCriteria[currentPage]': z.number().int().optional(),
		}),
	'inventory.getGetdistance': z.strictObject({
		'source[lat]': z.number().optional(),
		'source[lng]': z.number().optional(),
		'destination[lat]': z.number().optional(),
		'destination[lng]': z.number().optional(),
	}),
	'inventory.getGetdistanceprovidercode': z.strictObject({}),
	'inventory.getGetlatlngfromaddress': z.strictObject({
		'address[country]': z.string().min(1).optional(),
		'address[postcode]': z.string().min(1).optional(),
		'address[street]': z.string().min(1).optional(),
		'address[region]': z.string().min(1).optional(),
		'address[city]': z.string().min(1).optional(),
	}),
	'inventory.getGetlatslngsfromaddress': z.strictObject({
		'address[country]': z.string().min(1).optional(),
		'address[postcode]': z.string().min(1).optional(),
		'address[street]': z.string().min(1).optional(),
		'address[region]': z.string().min(1).optional(),
		'address[city]': z.string().min(1).optional(),
	}),
	'inventory.getGetproductsalablequantitySkuStockId': z.strictObject({
		sku: z.string().min(1),
		stockId: z.number().int(),
	}),
	'inventory.getGetsourcesassignedtostockorderedbypriorityStockId':
		z.strictObject({ stockId: z.number().int() }),
	'inventory.getInstorepickupPickuplocations': z.strictObject({
		'searchRequest[area][radius]': z.number().int().optional(),
		'searchRequest[area][searchTerm]': z.string().min(1).optional(),
		'searchRequest[filters][country][value]': z.string().min(1).optional(),
		'searchRequest[filters][country][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchRequest[filters][postcode][value]': z.string().min(1).optional(),
		'searchRequest[filters][postcode][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchRequest[filters][region][value]': z.string().min(1).optional(),
		'searchRequest[filters][region][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchRequest[filters][regionId][value]': z.string().min(1).optional(),
		'searchRequest[filters][regionId][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchRequest[filters][city][value]': z.string().min(1).optional(),
		'searchRequest[filters][city][conditionType]': z.string().min(1).optional(),
		'searchRequest[filters][street][value]': z.string().min(1).optional(),
		'searchRequest[filters][street][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchRequest[filters][name][value]': z.string().min(1).optional(),
		'searchRequest[filters][name][conditionType]': z.string().min(1).optional(),
		'searchRequest[filters][pickupLocationCode][value]': z
			.string()
			.min(1)
			.optional(),
		'searchRequest[filters][pickupLocationCode][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchRequest[pageSize]': z.number().int().optional(),
		'searchRequest[currentPage]': z.number().int().optional(),
		'searchRequest[scopeType]': z.string().min(1).optional(),
		'searchRequest[scopeCode]': z.string().min(1).optional(),
		'searchRequest[sort][0][field]': z.string().min(1).optional(),
		'searchRequest[sort][0][direction]': z.string().min(1).optional(),
		'searchRequest[extensionAttributes][productsInfo][0][sku]': z
			.string()
			.min(1)
			.optional(),
	}),
	'inventory.postInstorepickupPickuplocations': z.strictObject({
		body: z.strictObject({
			searchRequest: z.strictObject({
				area: z
					.strictObject({
						radius: z.number().int(),
						search_term: z.string().min(1),
					})
					.optional(),
				filters: z
					.strictObject({
						country: z.record(z.string(), z.json()).optional(),
						postcode: z.record(z.string(), z.json()).optional(),
						region: z.record(z.string(), z.json()).optional(),
						region_id: z.record(z.string(), z.json()).optional(),
						city: z.record(z.string(), z.json()).optional(),
						street: z.record(z.string(), z.json()).optional(),
						name: z.record(z.string(), z.json()).optional(),
						pickup_location_code: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				page_size: z.number().int().optional(),
				current_page: z.number().int(),
				scope_type: z.string().min(1),
				scope_code: z.string().min(1),
				sort: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z
					.strictObject({
						products_info: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'inventory.getIsproductsalableforrequestedqtySkuStockIdRequestedQty':
		z.strictObject({
			sku: z.string().min(1),
			stockId: z.number().int(),
			requestedQty: z.number(),
		}),
	'inventory.getIsproductsalableSkuStockId': z.strictObject({
		sku: z.string().min(1),
		stockId: z.number().int(),
	}),
	'inventory.getLowquantitynotificationSourceCodeSku': z.strictObject({
		sourceCode: z.string().min(1),
		sku: z.string().min(1),
	}),
	'inventory.getSourceitems': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'inventory.getSourceselectionalgorithmlist': z.strictObject({}),
	'inventory.postSourceselectionalgorithmresult': z.strictObject({
		body: z.strictObject({
			inventoryRequest: z.strictObject({
				stock_id: z.number().int(),
				items: z.array(z.record(z.string(), z.json())),
				extension_attributes: z
					.strictObject({
						destination_address: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
			algorithmCode: z.string().min(1),
		}),
	}),
	'inventory.getSources': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'inventory.getSourcesSourceCode': z.strictObject({
		sourceCode: z.string().min(1),
	}),
	'inventory.getStockresolverTypeCode': z.strictObject({
		type: z.string().min(1),
		code: z.string().min(1),
	}),
	'inventory.getStocksourcelinks': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'inventory.getStocks': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'inventory.postStocks': z.strictObject({
		body: z.strictObject({
			stock: z.strictObject({
				stock_id: z.number().int().optional(),
				name: z.string().min(1).optional(),
				extension_attributes: z
					.strictObject({
						sales_channels: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'inventory.getStocksStockId': z.strictObject({ stockId: z.number().int() }),
	'inventory.putStocksStockId': z.strictObject({
		stockId: z.string().min(1),
		body: z.strictObject({
			stock: z.strictObject({
				stock_id: z.number().int().optional(),
				name: z.string().min(1).optional(),
				extension_attributes: z
					.strictObject({
						sales_channels: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'invoices.getAll': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'invoices.postAll': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				base_currency_code: z.string().min(1).optional(),
				base_discount_amount: z.number().optional(),
				base_grand_total: z.number().optional(),
				base_discount_tax_compensation_amount: z.number().optional(),
				base_shipping_amount: z.number().optional(),
				base_shipping_discount_tax_compensation_amnt: z.number().optional(),
				base_shipping_incl_tax: z.number().optional(),
				base_shipping_tax_amount: z.number().optional(),
				base_subtotal: z.number().optional(),
				base_subtotal_incl_tax: z.number().optional(),
				base_tax_amount: z.number().optional(),
				base_total_refunded: z.number().optional(),
				base_to_global_rate: z.number().optional(),
				base_to_order_rate: z.number().optional(),
				billing_address_id: z.number().int().optional(),
				can_void_flag: z.number().int().optional(),
				created_at: z.string().min(1).optional(),
				discount_amount: z.number().optional(),
				discount_description: z.string().min(1).optional(),
				email_sent: z.number().int().optional(),
				entity_id: z.number().int().optional(),
				global_currency_code: z.string().min(1).optional(),
				grand_total: z.number().optional(),
				discount_tax_compensation_amount: z.number().optional(),
				increment_id: z.string().min(1).optional(),
				is_used_for_refund: z.number().int().optional(),
				order_currency_code: z.string().min(1).optional(),
				order_id: z.number().int(),
				shipping_address_id: z.number().int().optional(),
				shipping_amount: z.number().optional(),
				shipping_discount_tax_compensation_amount: z.number().optional(),
				shipping_incl_tax: z.number().optional(),
				shipping_tax_amount: z.number().optional(),
				state: z.number().int().optional(),
				store_currency_code: z.string().min(1).optional(),
				store_id: z.number().int().optional(),
				store_to_base_rate: z.number().optional(),
				store_to_order_rate: z.number().optional(),
				subtotal: z.number().optional(),
				subtotal_incl_tax: z.number().optional(),
				tax_amount: z.number().optional(),
				total_qty: z.number(),
				transaction_id: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				items: z.array(z.record(z.string(), z.json())),
				comments: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z
					.strictObject({
						base_customer_balance_amount: z.number().optional(),
						customer_balance_amount: z.number().optional(),
						base_gift_cards_amount: z.number().optional(),
						gift_cards_amount: z.number().optional(),
						gw_base_price: z.string().min(1).optional(),
						gw_price: z.string().min(1).optional(),
						gw_items_base_price: z.string().min(1).optional(),
						gw_items_price: z.string().min(1).optional(),
						gw_card_base_price: z.string().min(1).optional(),
						gw_card_price: z.string().min(1).optional(),
						gw_base_tax_amount: z.string().min(1).optional(),
						gw_tax_amount: z.string().min(1).optional(),
						gw_items_base_tax_amount: z.string().min(1).optional(),
						gw_items_tax_amount: z.string().min(1).optional(),
						gw_card_base_tax_amount: z.string().min(1).optional(),
						gw_card_tax_amount: z.string().min(1).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'invoices.postComments': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				is_customer_notified: z.number().int(),
				parent_id: z.number().int(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				comment: z.string().min(1),
				is_visible_on_front: z.number().int(),
				created_at: z.string().min(1).optional(),
				entity_id: z.number().int().optional(),
			}),
		}),
	}),
	'invoices.getId': z.strictObject({ id: z.number().int() }),
	'invoices.postIdCapture': z.strictObject({ id: z.number().int() }),
	'invoices.getIdComments': z.strictObject({ id: z.number().int() }),
	'invoices.postIdVoid': z.strictObject({ id: z.number().int() }),
	'order.postNotifyordersarereadyforpickup': z.strictObject({
		body: z.strictObject({ orderIds: z.array(z.number().int()) }),
	}),
	'order.postOrderIdInvoice': z.strictObject({
		orderId: z.number().int(),
		body: z.strictObject({
			capture: z.boolean().optional(),
			items: z
				.array(
					z.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
						order_item_id: z.number().int(),
						qty: z.number(),
					}),
				)
				.optional(),
			notify: z.boolean().optional(),
			appendComment: z.boolean().optional(),
			comment: z
				.strictObject({
					extension_attributes: z.record(z.string(), z.json()).optional(),
					comment: z.string().min(1),
					is_visible_on_front: z.number().int(),
				})
				.optional(),
			arguments: z
				.strictObject({
					extension_attributes: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
		}),
	}),
	'order.postOrderIdShip': z.strictObject({
		orderId: z.number().int(),
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
						order_item_id: z.number().int(),
						qty: z.number(),
					}),
				)
				.optional(),
			notify: z.boolean().optional(),
			appendComment: z.boolean().optional(),
			comment: z
				.strictObject({
					extension_attributes: z.record(z.string(), z.json()).optional(),
					comment: z.string().min(1),
					is_visible_on_front: z.number().int(),
				})
				.optional(),
			tracks: z
				.array(
					z.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
						track_number: z.string().min(1),
						title: z.string().min(1),
						carrier_code: z.string().min(1),
					}),
				)
				.optional(),
			packages: z
				.array(
					z.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
					}),
				)
				.optional(),
			arguments: z
				.strictObject({
					extension_attributes: z
						.strictObject({ source_code: z.string().min(1).optional() })
						.optional(),
				})
				.optional(),
		}),
	}),
	'orders.getAll': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'orders.postAll': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				adjustment_negative: z.number().optional(),
				adjustment_positive: z.number().optional(),
				applied_rule_ids: z.string().min(1).optional(),
				base_adjustment_negative: z.number().optional(),
				base_adjustment_positive: z.number().optional(),
				base_currency_code: z.string().min(1).optional(),
				base_discount_amount: z.number().optional(),
				base_discount_canceled: z.number().optional(),
				base_discount_invoiced: z.number().optional(),
				base_discount_refunded: z.number().optional(),
				base_grand_total: z.number(),
				base_discount_tax_compensation_amount: z.number().optional(),
				base_discount_tax_compensation_invoiced: z.number().optional(),
				base_discount_tax_compensation_refunded: z.number().optional(),
				base_shipping_amount: z.number().optional(),
				base_shipping_canceled: z.number().optional(),
				base_shipping_discount_amount: z.number().optional(),
				base_shipping_discount_tax_compensation_amnt: z.number().optional(),
				base_shipping_incl_tax: z.number().optional(),
				base_shipping_invoiced: z.number().optional(),
				base_shipping_refunded: z.number().optional(),
				base_shipping_tax_amount: z.number().optional(),
				base_shipping_tax_refunded: z.number().optional(),
				base_subtotal: z.number().optional(),
				base_subtotal_canceled: z.number().optional(),
				base_subtotal_incl_tax: z.number().optional(),
				base_subtotal_invoiced: z.number().optional(),
				base_subtotal_refunded: z.number().optional(),
				base_tax_amount: z.number().optional(),
				base_tax_canceled: z.number().optional(),
				base_tax_invoiced: z.number().optional(),
				base_tax_refunded: z.number().optional(),
				base_total_canceled: z.number().optional(),
				base_total_due: z.number().optional(),
				base_total_invoiced: z.number().optional(),
				base_total_invoiced_cost: z.number().optional(),
				base_total_offline_refunded: z.number().optional(),
				base_total_online_refunded: z.number().optional(),
				base_total_paid: z.number().optional(),
				base_total_qty_ordered: z.number().optional(),
				base_total_refunded: z.number().optional(),
				base_to_global_rate: z.number().optional(),
				base_to_order_rate: z.number().optional(),
				billing_address_id: z.number().int().optional(),
				can_ship_partially: z.number().int().optional(),
				can_ship_partially_item: z.number().int().optional(),
				coupon_code: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				customer_dob: z.string().min(1).optional(),
				customer_email: z.string().min(1),
				customer_firstname: z.string().min(1).optional(),
				customer_gender: z.number().int().optional(),
				customer_group_id: z.number().int().optional(),
				customer_id: z.number().int().optional(),
				customer_is_guest: z.number().int().optional(),
				customer_lastname: z.string().min(1).optional(),
				customer_middlename: z.string().min(1).optional(),
				customer_note: z.string().min(1).optional(),
				customer_note_notify: z.number().int().optional(),
				customer_prefix: z.string().min(1).optional(),
				customer_suffix: z.string().min(1).optional(),
				customer_taxvat: z.string().min(1).optional(),
				discount_amount: z.number().optional(),
				discount_canceled: z.number().optional(),
				discount_description: z.string().min(1).optional(),
				discount_invoiced: z.number().optional(),
				discount_refunded: z.number().optional(),
				edit_increment: z.number().int().optional(),
				email_sent: z.number().int().optional(),
				entity_id: z.number().int().optional(),
				ext_customer_id: z.string().min(1).optional(),
				ext_order_id: z.string().min(1).optional(),
				forced_shipment_with_invoice: z.number().int().optional(),
				global_currency_code: z.string().min(1).optional(),
				grand_total: z.number(),
				discount_tax_compensation_amount: z.number().optional(),
				discount_tax_compensation_invoiced: z.number().optional(),
				discount_tax_compensation_refunded: z.number().optional(),
				hold_before_state: z.string().min(1).optional(),
				hold_before_status: z.string().min(1).optional(),
				increment_id: z.string().min(1).optional(),
				is_virtual: z.number().int().optional(),
				order_currency_code: z.string().min(1).optional(),
				original_increment_id: z.string().min(1).optional(),
				payment_authorization_amount: z.number().optional(),
				payment_auth_expiration: z.number().int().optional(),
				protect_code: z.string().min(1).optional(),
				quote_address_id: z.number().int().optional(),
				quote_id: z.number().int().optional(),
				relation_child_id: z.string().min(1).optional(),
				relation_child_real_id: z.string().min(1).optional(),
				relation_parent_id: z.string().min(1).optional(),
				relation_parent_real_id: z.string().min(1).optional(),
				remote_ip: z.string().min(1).optional(),
				shipping_amount: z.number().optional(),
				shipping_canceled: z.number().optional(),
				shipping_description: z.string().min(1).optional(),
				shipping_discount_amount: z.number().optional(),
				shipping_discount_tax_compensation_amount: z.number().optional(),
				shipping_incl_tax: z.number().optional(),
				shipping_invoiced: z.number().optional(),
				shipping_refunded: z.number().optional(),
				shipping_tax_amount: z.number().optional(),
				shipping_tax_refunded: z.number().optional(),
				state: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				store_currency_code: z.string().min(1).optional(),
				store_id: z.number().int().optional(),
				store_name: z.string().min(1).optional(),
				store_to_base_rate: z.number().optional(),
				store_to_order_rate: z.number().optional(),
				subtotal: z.number().optional(),
				subtotal_canceled: z.number().optional(),
				subtotal_incl_tax: z.number().optional(),
				subtotal_invoiced: z.number().optional(),
				subtotal_refunded: z.number().optional(),
				tax_amount: z.number().optional(),
				tax_canceled: z.number().optional(),
				tax_invoiced: z.number().optional(),
				tax_refunded: z.number().optional(),
				total_canceled: z.number().optional(),
				total_due: z.number().optional(),
				total_invoiced: z.number().optional(),
				total_item_count: z.number().int().optional(),
				total_offline_refunded: z.number().optional(),
				total_online_refunded: z.number().optional(),
				total_paid: z.number().optional(),
				total_qty_ordered: z.number().optional(),
				total_refunded: z.number().optional(),
				updated_at: z.string().min(1).optional(),
				weight: z.number().optional(),
				x_forwarded_for: z.string().min(1).optional(),
				items: z.array(z.record(z.string(), z.json())),
				billing_address: z
					.strictObject({
						address_type: z.string().min(1),
						city: z.string().min(1),
						company: z.string().min(1).optional(),
						country_id: z.string().min(1),
						customer_address_id: z.number().int().optional(),
						customer_id: z.number().int().optional(),
						email: z.string().min(1).optional(),
						entity_id: z.number().int().optional(),
						fax: z.string().min(1).optional(),
						firstname: z.string().min(1),
						lastname: z.string().min(1),
						middlename: z.string().min(1).optional(),
						parent_id: z.number().int().optional(),
						postcode: z.string().min(1),
						prefix: z.string().min(1).optional(),
						region: z.string().min(1).optional(),
						region_code: z.string().min(1).optional(),
						region_id: z.number().int().optional(),
						street: z.array(z.json()).optional(),
						suffix: z.string().min(1).optional(),
						telephone: z.string().min(1),
						vat_id: z.string().min(1).optional(),
						vat_is_valid: z.number().int().optional(),
						vat_request_date: z.string().min(1).optional(),
						vat_request_id: z.string().min(1).optional(),
						vat_request_success: z.number().int().optional(),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				payment: z
					.strictObject({
						account_status: z.string().min(1),
						additional_data: z.string().min(1).optional(),
						additional_information: z.array(z.json()),
						address_status: z.string().min(1).optional(),
						amount_authorized: z.number().optional(),
						amount_canceled: z.number().optional(),
						amount_ordered: z.number().optional(),
						amount_paid: z.number().optional(),
						amount_refunded: z.number().optional(),
						anet_trans_method: z.string().min(1).optional(),
						base_amount_authorized: z.number().optional(),
						base_amount_canceled: z.number().optional(),
						base_amount_ordered: z.number().optional(),
						base_amount_paid: z.number().optional(),
						base_amount_paid_online: z.number().optional(),
						base_amount_refunded: z.number().optional(),
						base_amount_refunded_online: z.number().optional(),
						base_shipping_amount: z.number().optional(),
						base_shipping_captured: z.number().optional(),
						base_shipping_refunded: z.number().optional(),
						cc_approval: z.string().min(1).optional(),
						cc_avs_status: z.string().min(1).optional(),
						cc_cid_status: z.string().min(1).optional(),
						cc_debug_request_body: z.string().min(1).optional(),
						cc_debug_response_body: z.string().min(1).optional(),
						cc_debug_response_serialized: z.string().min(1).optional(),
						cc_exp_month: z.string().min(1).optional(),
						cc_exp_year: z.string().min(1).optional(),
						cc_last4: z.string().min(1),
						cc_number_enc: z.string().min(1).optional(),
						cc_owner: z.string().min(1).optional(),
						cc_secure_verify: z.string().min(1).optional(),
						cc_ss_issue: z.string().min(1).optional(),
						cc_ss_start_month: z.string().min(1).optional(),
						cc_ss_start_year: z.string().min(1).optional(),
						cc_status: z.string().min(1).optional(),
						cc_status_description: z.string().min(1).optional(),
						cc_trans_id: z.string().min(1).optional(),
						cc_type: z.string().min(1).optional(),
						echeck_account_name: z.string().min(1).optional(),
						echeck_account_type: z.string().min(1).optional(),
						echeck_bank_name: z.string().min(1).optional(),
						echeck_routing_number: z.string().min(1).optional(),
						echeck_type: z.string().min(1).optional(),
						entity_id: z.number().int().optional(),
						last_trans_id: z.string().min(1).optional(),
						method: z.string().min(1),
						parent_id: z.number().int().optional(),
						po_number: z.string().min(1).optional(),
						protection_eligibility: z.string().min(1).optional(),
						quote_payment_id: z.number().int().optional(),
						shipping_amount: z.number().optional(),
						shipping_captured: z.number().optional(),
						shipping_refunded: z.number().optional(),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				status_histories: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z
					.strictObject({
						shipping_assignments: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						payment_additional_info: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						company_order_attributes: z.record(z.string(), z.json()).optional(),
						custom_fees: z.array(z.record(z.string(), z.json())).optional(),
						applied_taxes: z.array(z.record(z.string(), z.json())).optional(),
						item_applied_taxes: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						converting_from_quote: z.boolean().optional(),
						taxes: z.array(z.record(z.string(), z.json())).optional(),
						additional_itemized_taxes: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						base_customer_balance_amount: z.number().optional(),
						customer_balance_amount: z.number().optional(),
						base_customer_balance_invoiced: z.number().optional(),
						customer_balance_invoiced: z.number().optional(),
						base_customer_balance_refunded: z.number().optional(),
						customer_balance_refunded: z.number().optional(),
						base_customer_balance_total_refunded: z.number().optional(),
						customer_balance_total_refunded: z.number().optional(),
						gift_cards: z.array(z.record(z.string(), z.json())).optional(),
						base_gift_cards_amount: z.number().optional(),
						gift_cards_amount: z.number().optional(),
						base_gift_cards_invoiced: z.number().optional(),
						gift_cards_invoiced: z.number().optional(),
						base_gift_cards_refunded: z.number().optional(),
						gift_cards_refunded: z.number().optional(),
						gift_message: z.record(z.string(), z.json()).optional(),
						gw_id: z.string().min(1).optional(),
						gw_allow_gift_receipt: z.string().min(1).optional(),
						gw_add_card: z.string().min(1).optional(),
						gw_base_price: z.string().min(1).optional(),
						gw_price: z.string().min(1).optional(),
						gw_items_base_price: z.string().min(1).optional(),
						gw_items_price: z.string().min(1).optional(),
						gw_card_base_price: z.string().min(1).optional(),
						gw_card_price: z.string().min(1).optional(),
						gw_base_tax_amount: z.string().min(1).optional(),
						gw_tax_amount: z.string().min(1).optional(),
						gw_items_base_tax_amount: z.string().min(1).optional(),
						gw_items_tax_amount: z.string().min(1).optional(),
						gw_card_base_tax_amount: z.string().min(1).optional(),
						gw_card_tax_amount: z.string().min(1).optional(),
						gw_base_price_incl_tax: z.string().min(1).optional(),
						gw_price_incl_tax: z.string().min(1).optional(),
						gw_items_base_price_incl_tax: z.string().min(1).optional(),
						gw_items_price_incl_tax: z.string().min(1).optional(),
						gw_card_base_price_incl_tax: z.string().min(1).optional(),
						gw_card_price_incl_tax: z.string().min(1).optional(),
						gw_base_price_invoiced: z.string().min(1).optional(),
						gw_price_invoiced: z.string().min(1).optional(),
						gw_items_base_price_invoiced: z.string().min(1).optional(),
						gw_items_price_invoiced: z.string().min(1).optional(),
						gw_card_base_price_invoiced: z.string().min(1).optional(),
						gw_card_price_invoiced: z.string().min(1).optional(),
						gw_base_tax_amount_invoiced: z.string().min(1).optional(),
						gw_tax_amount_invoiced: z.string().min(1).optional(),
						gw_items_base_tax_invoiced: z.string().min(1).optional(),
						gw_items_tax_invoiced: z.string().min(1).optional(),
						gw_card_base_tax_invoiced: z.string().min(1).optional(),
						gw_card_tax_invoiced: z.string().min(1).optional(),
						gw_base_price_refunded: z.string().min(1).optional(),
						gw_price_refunded: z.string().min(1).optional(),
						gw_items_base_price_refunded: z.string().min(1).optional(),
						gw_items_price_refunded: z.string().min(1).optional(),
						gw_card_base_price_refunded: z.string().min(1).optional(),
						gw_card_price_refunded: z.string().min(1).optional(),
						gw_base_tax_amount_refunded: z.string().min(1).optional(),
						gw_tax_amount_refunded: z.string().min(1).optional(),
						gw_items_base_tax_refunded: z.string().min(1).optional(),
						gw_items_tax_refunded: z.string().min(1).optional(),
						gw_card_base_tax_refunded: z.string().min(1).optional(),
						gw_card_tax_refunded: z.string().min(1).optional(),
						pickup_location_code: z.string().min(1).optional(),
						notification_sent: z.number().int().optional(),
						send_notification: z.number().int().optional(),
						coupon_codes: z.array(z.json()).optional(),
						coupon_discounts: z.array(z.json()).optional(),
						reward_points_balance: z.number().int().optional(),
						reward_currency_amount: z.number().optional(),
						base_reward_currency_amount: z.number().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'orders.putCreate': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				adjustment_negative: z.number().optional(),
				adjustment_positive: z.number().optional(),
				applied_rule_ids: z.string().min(1).optional(),
				base_adjustment_negative: z.number().optional(),
				base_adjustment_positive: z.number().optional(),
				base_currency_code: z.string().min(1).optional(),
				base_discount_amount: z.number().optional(),
				base_discount_canceled: z.number().optional(),
				base_discount_invoiced: z.number().optional(),
				base_discount_refunded: z.number().optional(),
				base_grand_total: z.number(),
				base_discount_tax_compensation_amount: z.number().optional(),
				base_discount_tax_compensation_invoiced: z.number().optional(),
				base_discount_tax_compensation_refunded: z.number().optional(),
				base_shipping_amount: z.number().optional(),
				base_shipping_canceled: z.number().optional(),
				base_shipping_discount_amount: z.number().optional(),
				base_shipping_discount_tax_compensation_amnt: z.number().optional(),
				base_shipping_incl_tax: z.number().optional(),
				base_shipping_invoiced: z.number().optional(),
				base_shipping_refunded: z.number().optional(),
				base_shipping_tax_amount: z.number().optional(),
				base_shipping_tax_refunded: z.number().optional(),
				base_subtotal: z.number().optional(),
				base_subtotal_canceled: z.number().optional(),
				base_subtotal_incl_tax: z.number().optional(),
				base_subtotal_invoiced: z.number().optional(),
				base_subtotal_refunded: z.number().optional(),
				base_tax_amount: z.number().optional(),
				base_tax_canceled: z.number().optional(),
				base_tax_invoiced: z.number().optional(),
				base_tax_refunded: z.number().optional(),
				base_total_canceled: z.number().optional(),
				base_total_due: z.number().optional(),
				base_total_invoiced: z.number().optional(),
				base_total_invoiced_cost: z.number().optional(),
				base_total_offline_refunded: z.number().optional(),
				base_total_online_refunded: z.number().optional(),
				base_total_paid: z.number().optional(),
				base_total_qty_ordered: z.number().optional(),
				base_total_refunded: z.number().optional(),
				base_to_global_rate: z.number().optional(),
				base_to_order_rate: z.number().optional(),
				billing_address_id: z.number().int().optional(),
				can_ship_partially: z.number().int().optional(),
				can_ship_partially_item: z.number().int().optional(),
				coupon_code: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				customer_dob: z.string().min(1).optional(),
				customer_email: z.string().min(1),
				customer_firstname: z.string().min(1).optional(),
				customer_gender: z.number().int().optional(),
				customer_group_id: z.number().int().optional(),
				customer_id: z.number().int().optional(),
				customer_is_guest: z.number().int().optional(),
				customer_lastname: z.string().min(1).optional(),
				customer_middlename: z.string().min(1).optional(),
				customer_note: z.string().min(1).optional(),
				customer_note_notify: z.number().int().optional(),
				customer_prefix: z.string().min(1).optional(),
				customer_suffix: z.string().min(1).optional(),
				customer_taxvat: z.string().min(1).optional(),
				discount_amount: z.number().optional(),
				discount_canceled: z.number().optional(),
				discount_description: z.string().min(1).optional(),
				discount_invoiced: z.number().optional(),
				discount_refunded: z.number().optional(),
				edit_increment: z.number().int().optional(),
				email_sent: z.number().int().optional(),
				entity_id: z.number().int().optional(),
				ext_customer_id: z.string().min(1).optional(),
				ext_order_id: z.string().min(1).optional(),
				forced_shipment_with_invoice: z.number().int().optional(),
				global_currency_code: z.string().min(1).optional(),
				grand_total: z.number(),
				discount_tax_compensation_amount: z.number().optional(),
				discount_tax_compensation_invoiced: z.number().optional(),
				discount_tax_compensation_refunded: z.number().optional(),
				hold_before_state: z.string().min(1).optional(),
				hold_before_status: z.string().min(1).optional(),
				increment_id: z.string().min(1).optional(),
				is_virtual: z.number().int().optional(),
				order_currency_code: z.string().min(1).optional(),
				original_increment_id: z.string().min(1).optional(),
				payment_authorization_amount: z.number().optional(),
				payment_auth_expiration: z.number().int().optional(),
				protect_code: z.string().min(1).optional(),
				quote_address_id: z.number().int().optional(),
				quote_id: z.number().int().optional(),
				relation_child_id: z.string().min(1).optional(),
				relation_child_real_id: z.string().min(1).optional(),
				relation_parent_id: z.string().min(1).optional(),
				relation_parent_real_id: z.string().min(1).optional(),
				remote_ip: z.string().min(1).optional(),
				shipping_amount: z.number().optional(),
				shipping_canceled: z.number().optional(),
				shipping_description: z.string().min(1).optional(),
				shipping_discount_amount: z.number().optional(),
				shipping_discount_tax_compensation_amount: z.number().optional(),
				shipping_incl_tax: z.number().optional(),
				shipping_invoiced: z.number().optional(),
				shipping_refunded: z.number().optional(),
				shipping_tax_amount: z.number().optional(),
				shipping_tax_refunded: z.number().optional(),
				state: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				store_currency_code: z.string().min(1).optional(),
				store_id: z.number().int().optional(),
				store_name: z.string().min(1).optional(),
				store_to_base_rate: z.number().optional(),
				store_to_order_rate: z.number().optional(),
				subtotal: z.number().optional(),
				subtotal_canceled: z.number().optional(),
				subtotal_incl_tax: z.number().optional(),
				subtotal_invoiced: z.number().optional(),
				subtotal_refunded: z.number().optional(),
				tax_amount: z.number().optional(),
				tax_canceled: z.number().optional(),
				tax_invoiced: z.number().optional(),
				tax_refunded: z.number().optional(),
				total_canceled: z.number().optional(),
				total_due: z.number().optional(),
				total_invoiced: z.number().optional(),
				total_item_count: z.number().int().optional(),
				total_offline_refunded: z.number().optional(),
				total_online_refunded: z.number().optional(),
				total_paid: z.number().optional(),
				total_qty_ordered: z.number().optional(),
				total_refunded: z.number().optional(),
				updated_at: z.string().min(1).optional(),
				weight: z.number().optional(),
				x_forwarded_for: z.string().min(1).optional(),
				items: z.array(z.record(z.string(), z.json())),
				billing_address: z
					.strictObject({
						address_type: z.string().min(1),
						city: z.string().min(1),
						company: z.string().min(1).optional(),
						country_id: z.string().min(1),
						customer_address_id: z.number().int().optional(),
						customer_id: z.number().int().optional(),
						email: z.string().min(1).optional(),
						entity_id: z.number().int().optional(),
						fax: z.string().min(1).optional(),
						firstname: z.string().min(1),
						lastname: z.string().min(1),
						middlename: z.string().min(1).optional(),
						parent_id: z.number().int().optional(),
						postcode: z.string().min(1),
						prefix: z.string().min(1).optional(),
						region: z.string().min(1).optional(),
						region_code: z.string().min(1).optional(),
						region_id: z.number().int().optional(),
						street: z.array(z.json()).optional(),
						suffix: z.string().min(1).optional(),
						telephone: z.string().min(1),
						vat_id: z.string().min(1).optional(),
						vat_is_valid: z.number().int().optional(),
						vat_request_date: z.string().min(1).optional(),
						vat_request_id: z.string().min(1).optional(),
						vat_request_success: z.number().int().optional(),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				payment: z
					.strictObject({
						account_status: z.string().min(1),
						additional_data: z.string().min(1).optional(),
						additional_information: z.array(z.json()),
						address_status: z.string().min(1).optional(),
						amount_authorized: z.number().optional(),
						amount_canceled: z.number().optional(),
						amount_ordered: z.number().optional(),
						amount_paid: z.number().optional(),
						amount_refunded: z.number().optional(),
						anet_trans_method: z.string().min(1).optional(),
						base_amount_authorized: z.number().optional(),
						base_amount_canceled: z.number().optional(),
						base_amount_ordered: z.number().optional(),
						base_amount_paid: z.number().optional(),
						base_amount_paid_online: z.number().optional(),
						base_amount_refunded: z.number().optional(),
						base_amount_refunded_online: z.number().optional(),
						base_shipping_amount: z.number().optional(),
						base_shipping_captured: z.number().optional(),
						base_shipping_refunded: z.number().optional(),
						cc_approval: z.string().min(1).optional(),
						cc_avs_status: z.string().min(1).optional(),
						cc_cid_status: z.string().min(1).optional(),
						cc_debug_request_body: z.string().min(1).optional(),
						cc_debug_response_body: z.string().min(1).optional(),
						cc_debug_response_serialized: z.string().min(1).optional(),
						cc_exp_month: z.string().min(1).optional(),
						cc_exp_year: z.string().min(1).optional(),
						cc_last4: z.string().min(1),
						cc_number_enc: z.string().min(1).optional(),
						cc_owner: z.string().min(1).optional(),
						cc_secure_verify: z.string().min(1).optional(),
						cc_ss_issue: z.string().min(1).optional(),
						cc_ss_start_month: z.string().min(1).optional(),
						cc_ss_start_year: z.string().min(1).optional(),
						cc_status: z.string().min(1).optional(),
						cc_status_description: z.string().min(1).optional(),
						cc_trans_id: z.string().min(1).optional(),
						cc_type: z.string().min(1).optional(),
						echeck_account_name: z.string().min(1).optional(),
						echeck_account_type: z.string().min(1).optional(),
						echeck_bank_name: z.string().min(1).optional(),
						echeck_routing_number: z.string().min(1).optional(),
						echeck_type: z.string().min(1).optional(),
						entity_id: z.number().int().optional(),
						last_trans_id: z.string().min(1).optional(),
						method: z.string().min(1),
						parent_id: z.number().int().optional(),
						po_number: z.string().min(1).optional(),
						protection_eligibility: z.string().min(1).optional(),
						quote_payment_id: z.number().int().optional(),
						shipping_amount: z.number().optional(),
						shipping_captured: z.number().optional(),
						shipping_refunded: z.number().optional(),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				status_histories: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z
					.strictObject({
						shipping_assignments: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						payment_additional_info: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						company_order_attributes: z.record(z.string(), z.json()).optional(),
						custom_fees: z.array(z.record(z.string(), z.json())).optional(),
						applied_taxes: z.array(z.record(z.string(), z.json())).optional(),
						item_applied_taxes: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						converting_from_quote: z.boolean().optional(),
						taxes: z.array(z.record(z.string(), z.json())).optional(),
						additional_itemized_taxes: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						base_customer_balance_amount: z.number().optional(),
						customer_balance_amount: z.number().optional(),
						base_customer_balance_invoiced: z.number().optional(),
						customer_balance_invoiced: z.number().optional(),
						base_customer_balance_refunded: z.number().optional(),
						customer_balance_refunded: z.number().optional(),
						base_customer_balance_total_refunded: z.number().optional(),
						customer_balance_total_refunded: z.number().optional(),
						gift_cards: z.array(z.record(z.string(), z.json())).optional(),
						base_gift_cards_amount: z.number().optional(),
						gift_cards_amount: z.number().optional(),
						base_gift_cards_invoiced: z.number().optional(),
						gift_cards_invoiced: z.number().optional(),
						base_gift_cards_refunded: z.number().optional(),
						gift_cards_refunded: z.number().optional(),
						gift_message: z.record(z.string(), z.json()).optional(),
						gw_id: z.string().min(1).optional(),
						gw_allow_gift_receipt: z.string().min(1).optional(),
						gw_add_card: z.string().min(1).optional(),
						gw_base_price: z.string().min(1).optional(),
						gw_price: z.string().min(1).optional(),
						gw_items_base_price: z.string().min(1).optional(),
						gw_items_price: z.string().min(1).optional(),
						gw_card_base_price: z.string().min(1).optional(),
						gw_card_price: z.string().min(1).optional(),
						gw_base_tax_amount: z.string().min(1).optional(),
						gw_tax_amount: z.string().min(1).optional(),
						gw_items_base_tax_amount: z.string().min(1).optional(),
						gw_items_tax_amount: z.string().min(1).optional(),
						gw_card_base_tax_amount: z.string().min(1).optional(),
						gw_card_tax_amount: z.string().min(1).optional(),
						gw_base_price_incl_tax: z.string().min(1).optional(),
						gw_price_incl_tax: z.string().min(1).optional(),
						gw_items_base_price_incl_tax: z.string().min(1).optional(),
						gw_items_price_incl_tax: z.string().min(1).optional(),
						gw_card_base_price_incl_tax: z.string().min(1).optional(),
						gw_card_price_incl_tax: z.string().min(1).optional(),
						gw_base_price_invoiced: z.string().min(1).optional(),
						gw_price_invoiced: z.string().min(1).optional(),
						gw_items_base_price_invoiced: z.string().min(1).optional(),
						gw_items_price_invoiced: z.string().min(1).optional(),
						gw_card_base_price_invoiced: z.string().min(1).optional(),
						gw_card_price_invoiced: z.string().min(1).optional(),
						gw_base_tax_amount_invoiced: z.string().min(1).optional(),
						gw_tax_amount_invoiced: z.string().min(1).optional(),
						gw_items_base_tax_invoiced: z.string().min(1).optional(),
						gw_items_tax_invoiced: z.string().min(1).optional(),
						gw_card_base_tax_invoiced: z.string().min(1).optional(),
						gw_card_tax_invoiced: z.string().min(1).optional(),
						gw_base_price_refunded: z.string().min(1).optional(),
						gw_price_refunded: z.string().min(1).optional(),
						gw_items_base_price_refunded: z.string().min(1).optional(),
						gw_items_price_refunded: z.string().min(1).optional(),
						gw_card_base_price_refunded: z.string().min(1).optional(),
						gw_card_price_refunded: z.string().min(1).optional(),
						gw_base_tax_amount_refunded: z.string().min(1).optional(),
						gw_tax_amount_refunded: z.string().min(1).optional(),
						gw_items_base_tax_refunded: z.string().min(1).optional(),
						gw_items_tax_refunded: z.string().min(1).optional(),
						gw_card_base_tax_refunded: z.string().min(1).optional(),
						gw_card_tax_refunded: z.string().min(1).optional(),
						pickup_location_code: z.string().min(1).optional(),
						notification_sent: z.number().int().optional(),
						send_notification: z.number().int().optional(),
						coupon_codes: z.array(z.json()).optional(),
						coupon_discounts: z.array(z.json()).optional(),
						reward_points_balance: z.number().int().optional(),
						reward_currency_amount: z.number().optional(),
						base_reward_currency_amount: z.number().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'orders.getItems': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'orders.getItemsId': z.strictObject({ id: z.number().int() }),
	'orders.getId': z.strictObject({ id: z.number().int() }),
	'orders.postIdCancel': z.strictObject({ id: z.number().int() }),
	'orders.postIdComments': z.strictObject({
		id: z.number().int(),
		body: z.strictObject({
			statusHistory: z.strictObject({
				comment: z.string().min(1),
				created_at: z.string().min(1).optional(),
				entity_id: z.number().int().optional(),
				entity_name: z.string().min(1).optional(),
				is_customer_notified: z.number().int(),
				is_visible_on_front: z.number().int(),
				parent_id: z.number().int(),
				status: z.string().min(1).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'orders.getIdComments': z.strictObject({ id: z.number().int() }),
	'orders.postIdHold': z.strictObject({ id: z.number().int() }),
	'orders.getIdStatuses': z.strictObject({ id: z.number().int() }),
	'orders.postIdUnhold': z.strictObject({ id: z.number().int() }),
	'orders.putParentId': z.strictObject({
		parent_id: z.string().min(1),
		body: z.strictObject({
			entity: z.strictObject({
				address_type: z.string().min(1),
				city: z.string().min(1),
				company: z.string().min(1).optional(),
				country_id: z.string().min(1),
				customer_address_id: z.number().int().optional(),
				customer_id: z.number().int().optional(),
				email: z.string().min(1).optional(),
				entity_id: z.number().int().optional(),
				fax: z.string().min(1).optional(),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				parent_id: z.number().int().optional(),
				postcode: z.string().min(1),
				prefix: z.string().min(1).optional(),
				region: z.string().min(1).optional(),
				region_code: z.string().min(1).optional(),
				region_id: z.number().int().optional(),
				street: z.array(z.string().min(1)).optional(),
				suffix: z.string().min(1).optional(),
				telephone: z.string().min(1),
				vat_id: z.string().min(1).optional(),
				vat_is_valid: z.number().int().optional(),
				vat_request_date: z.string().min(1).optional(),
				vat_request_id: z.string().min(1).optional(),
				vat_request_success: z.number().int().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'products.postAttributesets': z.strictObject({
		body: z.strictObject({
			attributeSet: z.strictObject({
				attribute_set_id: z.number().int().optional(),
				attribute_set_name: z.string().min(1),
				sort_order: z.number().int(),
				entity_type_id: z.number().int().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
			skeletonId: z.number().int(),
		}),
	}),
	'products.postAttributesetsAttributes': z.strictObject({
		body: z.strictObject({
			attributeSetId: z.number().int(),
			attributeGroupId: z.number().int(),
			attributeCode: z.string().min(1),
			sortOrder: z.number().int(),
		}),
	}),
	'products.postAttributesetsGroups': z.strictObject({
		body: z.strictObject({
			group: z.strictObject({
				attribute_group_id: z.string().min(1).optional(),
				attribute_group_name: z.string().min(1).optional(),
				attribute_set_id: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						attribute_group_code: z.string().min(1).optional(),
						sort_order: z.string().min(1).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'products.getAttributesetsGroupsList': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'products.deleteAttributesetsGroupsGroupId': z.strictObject({
		groupId: z.number().int(),
	}),
	'products.getAttributesetsSetsList': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'products.getAttributesetsAttributeSetId': z.strictObject({
		attributeSetId: z.number().int(),
	}),
	'products.deleteAttributesetsAttributeSetId': z.strictObject({
		attributeSetId: z.number().int(),
	}),
	'products.putAttributesetsAttributeSetId': z.strictObject({
		attributeSetId: z.string().min(1),
		body: z.strictObject({
			attributeSet: z.strictObject({
				attribute_set_id: z.number().int().optional(),
				attribute_set_name: z.string().min(1),
				sort_order: z.number().int(),
				entity_type_id: z.number().int().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'products.getAttributesetsAttributeSetIdAttributes': z.strictObject({
		attributeSetId: z.string().min(1),
	}),
	'products.deleteAttributesetsAttributeSetIdAttributesAttributeCode':
		z.strictObject({
			attributeSetId: z.string().min(1),
			attributeCode: z.string().min(1),
		}),
	'products.putAttributesetsAttributeSetIdGroups': z.strictObject({
		attributeSetId: z.string().min(1),
		body: z.strictObject({
			group: z.strictObject({
				attribute_group_id: z.string().min(1).optional(),
				attribute_group_name: z.string().min(1).optional(),
				attribute_set_id: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						attribute_group_code: z.string().min(1).optional(),
						sort_order: z.string().min(1).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'products.getAttributes': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'products.postAttributes': z.strictObject({
		body: z.strictObject({
			attribute: z.strictObject({
				extension_attributes: z
					.strictObject({ is_pagebuilder_enabled: z.boolean().optional() })
					.optional(),
				is_wysiwyg_enabled: z.boolean().optional(),
				is_html_allowed_on_front: z.boolean().optional(),
				used_for_sort_by: z.boolean().optional(),
				is_filterable: z.boolean().optional(),
				is_filterable_in_search: z.boolean().optional(),
				is_used_in_grid: z.boolean().optional(),
				is_visible_in_grid: z.boolean().optional(),
				is_filterable_in_grid: z.boolean().optional(),
				position: z.number().int().optional(),
				apply_to: z.array(z.string().min(1)).optional(),
				is_searchable: z.string().min(1).optional(),
				is_visible_in_advanced_search: z.string().min(1).optional(),
				is_comparable: z.string().min(1).optional(),
				is_used_for_promo_rules: z.string().min(1).optional(),
				is_visible_on_front: z.string().min(1).optional(),
				used_in_product_listing: z.string().min(1).optional(),
				is_visible: z.boolean().optional(),
				scope: z.string().min(1).optional(),
				attribute_id: z.number().int().optional(),
				attribute_code: z.string().min(1),
				frontend_input: z.string().min(1),
				entity_type_id: z.string().min(1),
				is_required: z.boolean(),
				options: z.array(z.record(z.string(), z.json())).optional(),
				is_user_defined: z.boolean().optional(),
				default_frontend_label: z.string().min(1).optional(),
				frontend_labels: z.array(z.record(z.string(), z.json())),
				note: z.string().min(1).optional(),
				backend_type: z.string().min(1).optional(),
				backend_model: z.string().min(1).optional(),
				source_model: z.string().min(1).optional(),
				default_value: z.string().min(1).optional(),
				is_unique: z.string().min(1).optional(),
				frontend_class: z.string().min(1).optional(),
				validation_rules: z.array(z.record(z.string(), z.json())).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'products.getAttributesTypes': z.strictObject({}),
	'products.getAttributesAttributeCode': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'products.putAttributesAttributeCode': z.strictObject({
		attributeCode: z.string().min(1),
		body: z.strictObject({
			attribute: z.strictObject({
				extension_attributes: z
					.strictObject({ is_pagebuilder_enabled: z.boolean().optional() })
					.optional(),
				is_wysiwyg_enabled: z.boolean().optional(),
				is_html_allowed_on_front: z.boolean().optional(),
				used_for_sort_by: z.boolean().optional(),
				is_filterable: z.boolean().optional(),
				is_filterable_in_search: z.boolean().optional(),
				is_used_in_grid: z.boolean().optional(),
				is_visible_in_grid: z.boolean().optional(),
				is_filterable_in_grid: z.boolean().optional(),
				position: z.number().int().optional(),
				apply_to: z.array(z.string().min(1)).optional(),
				is_searchable: z.string().min(1).optional(),
				is_visible_in_advanced_search: z.string().min(1).optional(),
				is_comparable: z.string().min(1).optional(),
				is_used_for_promo_rules: z.string().min(1).optional(),
				is_visible_on_front: z.string().min(1).optional(),
				used_in_product_listing: z.string().min(1).optional(),
				is_visible: z.boolean().optional(),
				scope: z.string().min(1).optional(),
				attribute_id: z.number().int().optional(),
				attribute_code: z.string().min(1),
				frontend_input: z.string().min(1),
				entity_type_id: z.string().min(1),
				is_required: z.boolean(),
				options: z.array(z.record(z.string(), z.json())).optional(),
				is_user_defined: z.boolean().optional(),
				default_frontend_label: z.string().min(1).optional(),
				frontend_labels: z.array(z.record(z.string(), z.json())),
				note: z.string().min(1).optional(),
				backend_type: z.string().min(1).optional(),
				backend_model: z.string().min(1).optional(),
				source_model: z.string().min(1).optional(),
				default_value: z.string().min(1).optional(),
				is_unique: z.string().min(1).optional(),
				frontend_class: z.string().min(1).optional(),
				validation_rules: z.array(z.record(z.string(), z.json())).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'products.deleteAttributesAttributeCode': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'products.getAttributesAttributeCodeIsfilterable': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'products.putAttributesAttributeCodeIsfilterableIsFilterable': z.strictObject(
		{ attributeCode: z.string().min(1), isFilterable: z.number().int() },
	),
	'products.getAttributesAttributeCodeOptions': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'products.postAttributesAttributeCodeOptions': z.strictObject({
		attributeCode: z.string().min(1),
		body: z.strictObject({
			option: z.strictObject({
				label: z.string().min(1),
				value: z.string().min(1),
				sort_order: z.number().int().optional(),
				is_default: z.boolean().optional(),
				store_labels: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'products.deleteAttributesAttributeCodeOptionsOptionId': z.strictObject({
		attributeCode: z.string().min(1),
		optionId: z.string().min(1),
	}),
	'products.putAttributesAttributeCodeOptionsOptionId': z.strictObject({
		attributeCode: z.string().min(1),
		optionId: z.number().int(),
		body: z.strictObject({
			option: z.strictObject({
				label: z.string().min(1),
				value: z.string().min(1),
				sort_order: z.number().int().optional(),
				is_default: z.boolean().optional(),
				store_labels: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'products.postBaseprices': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					store_id: z.number().int(),
					sku: z.string().min(1),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.postBasepricesinformation': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.postCost': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					cost: z.number(),
					store_id: z.number().int(),
					sku: z.string().min(1),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.postCostdelete': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.postCostinformation': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.getLinksTypes': z.strictObject({}),
	'products.getLinksTypeAttributes': z.strictObject({
		type: z.string().min(1),
	}),
	'products.postOptions': z.strictObject({
		body: z.strictObject({
			option: z.strictObject({
				product_sku: z.string().min(1),
				option_id: z.number().int().optional(),
				title: z.string().min(1),
				type: z.string().min(1),
				sort_order: z.number().int(),
				is_require: z.boolean(),
				price: z.number().optional(),
				price_type: z.string().min(1).optional(),
				sku: z.string().min(1).optional(),
				file_extension: z.string().min(1).optional(),
				max_characters: z.number().int().optional(),
				image_size_x: z.number().int().optional(),
				image_size_y: z.number().int().optional(),
				values: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'products.getOptionsTypes': z.strictObject({}),
	'products.putOptionsOptionId': z.strictObject({
		optionId: z.string().min(1),
		body: z.strictObject({
			option: z.strictObject({
				product_sku: z.string().min(1),
				option_id: z.number().int().optional(),
				title: z.string().min(1),
				type: z.string().min(1),
				sort_order: z.number().int(),
				is_require: z.boolean(),
				price: z.number().optional(),
				price_type: z.string().min(1).optional(),
				sku: z.string().min(1).optional(),
				file_extension: z.string().min(1).optional(),
				max_characters: z.number().int().optional(),
				image_size_x: z.number().int().optional(),
				image_size_y: z.number().int().optional(),
				values: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'products.postSpecialprice': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					store_id: z.number().int(),
					sku: z.string().min(1),
					price_from: z.string().min(1),
					price_to: z.string().min(1),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.postSpecialpricedelete': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					store_id: z.number().int(),
					sku: z.string().min(1),
					price_from: z.string().min(1),
					price_to: z.string().min(1),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.postSpecialpriceinformation': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.postTierprices': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					price_type: z.string().min(1),
					website_id: z.number().int(),
					sku: z.string().min(1),
					customer_group: z.string().min(1),
					quantity: z.number(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.putTierprices': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					price_type: z.string().min(1),
					website_id: z.number().int(),
					sku: z.string().min(1),
					customer_group: z.string().min(1),
					quantity: z.number(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.postTierpricesdelete': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					price_type: z.string().min(1),
					website_id: z.number().int(),
					sku: z.string().min(1),
					customer_group: z.string().min(1),
					quantity: z.number(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.postTierpricesinformation': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.getTypes': z.strictObject({}),
	'products.putProductSkuStockItemsItemId': z.strictObject({
		productSku: z.string().min(1),
		itemId: z.string().min(1),
		body: z.strictObject({
			stockItem: z.strictObject({
				item_id: z.number().int().optional(),
				product_id: z.number().int().optional(),
				stock_id: z.number().int().optional(),
				qty: z.number(),
				is_in_stock: z.boolean(),
				is_qty_decimal: z.boolean(),
				show_default_notification_message: z.boolean(),
				use_config_min_qty: z.boolean(),
				min_qty: z.number(),
				use_config_min_sale_qty: z.number().int(),
				min_sale_qty: z.number(),
				use_config_max_sale_qty: z.boolean(),
				max_sale_qty: z.number(),
				use_config_backorders: z.boolean(),
				backorders: z.number().int(),
				use_config_notify_stock_qty: z.boolean(),
				notify_stock_qty: z.number(),
				use_config_qty_increments: z.boolean(),
				qty_increments: z.number(),
				use_config_enable_qty_inc: z.boolean(),
				enable_qty_increments: z.boolean(),
				use_config_manage_stock: z.boolean(),
				manage_stock: z.boolean(),
				low_stock_date: z.string().min(1),
				is_decimal_divided: z.boolean(),
				stock_status_changed_auto: z.number().int(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'products.putSku': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			product: z.strictObject({
				id: z.number().int().optional(),
				sku: z.string().min(1),
				name: z.string().min(1).optional(),
				attribute_set_id: z.number().int().optional(),
				price: z.number().optional(),
				status: z.number().int().optional(),
				visibility: z.number().int().optional(),
				type_id: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				weight: z.number().optional(),
				extension_attributes: z
					.strictObject({
						website_ids: z.array(z.json()).optional(),
						category_links: z.array(z.record(z.string(), z.json())).optional(),
						stock_item: z.record(z.string(), z.json()).optional(),
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						bundle_product_options: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						downloadable_product_links: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						downloadable_product_samples: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						giftcard_amounts: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						configurable_product_options: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						configurable_product_links: z.array(z.json()).optional(),
					})
					.optional(),
				product_links: z.array(z.record(z.string(), z.json())).optional(),
				options: z.array(z.record(z.string(), z.json())).optional(),
				media_gallery_entries: z
					.array(z.record(z.string(), z.json()))
					.optional(),
				tier_prices: z.array(z.record(z.string(), z.json())).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
			saveOptions: z.boolean().optional(),
		}),
	}),
	'products.deleteSku': z.strictObject({ sku: z.string().min(1) }),
	'products.getSku': z.strictObject({
		sku: z.string().min(1),
		editMode: z.boolean().optional(),
		storeId: z.number().int().optional(),
		forceReload: z.boolean().optional(),
	}),
	'products.getSkuGrouppricesCustomerGroupIdTiers': z.strictObject({
		sku: z.string().min(1),
		customerGroupId: z.string().min(1),
	}),
	'products.deleteSkuGrouppricesCustomerGroupIdTiersQty': z.strictObject({
		sku: z.string().min(1),
		customerGroupId: z.string().min(1),
		qty: z.number(),
	}),
	'products.postSkuGrouppricesCustomerGroupIdTiersQtyPricePrice':
		z.strictObject({
			sku: z.string().min(1),
			customerGroupId: z.string().min(1),
			price: z.number(),
			qty: z.number(),
		}),
	'products.postSkuLinks': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			items: z.array(
				z.strictObject({
					sku: z.string().min(1),
					link_type: z.string().min(1),
					linked_product_sku: z.string().min(1),
					linked_product_type: z.string().min(1),
					position: z.number().int(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.putSkuLinks': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			entity: z.strictObject({
				sku: z.string().min(1),
				link_type: z.string().min(1),
				linked_product_sku: z.string().min(1),
				linked_product_type: z.string().min(1),
				position: z.number().int(),
				extension_attributes: z
					.strictObject({ qty: z.number().optional() })
					.optional(),
			}),
		}),
	}),
	'products.getSkuLinksType': z.strictObject({
		sku: z.string().min(1),
		type: z.string().min(1),
	}),
	'products.deleteSkuLinksTypeLinkedProductSku': z.strictObject({
		sku: z.string().min(1),
		type: z.string().min(1),
		linkedProductSku: z.string().min(1),
	}),
	'products.getSkuOptions': z.strictObject({ sku: z.string().min(1) }),
	'products.getSkuOptionsOptionId': z.strictObject({
		sku: z.string().min(1),
		optionId: z.number().int(),
	}),
	'products.deleteSkuOptionsOptionId': z.strictObject({
		sku: z.string().min(1),
		optionId: z.number().int(),
	}),
	'products.postSkuWebsites': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			productWebsiteLink: z.strictObject({
				sku: z.string().min(1),
				website_id: z.number().int(),
			}),
		}),
	}),
	'products.putSkuWebsites': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			productWebsiteLink: z.strictObject({
				sku: z.string().min(1),
				website_id: z.number().int(),
			}),
		}),
	}),
	'products.deleteSkuWebsitesWebsiteId': z.strictObject({
		sku: z.string().min(1),
		websiteId: z.number().int(),
	}),
	'returns.postAll': z.strictObject({
		body: z.strictObject({
			rmaDataObject: z.strictObject({
				increment_id: z.string().min(1),
				entity_id: z.number().int(),
				order_id: z.number().int(),
				order_increment_id: z.string().min(1),
				store_id: z.number().int(),
				customer_id: z.number().int(),
				date_requested: z.string().min(1),
				customer_custom_email: z.string().min(1),
				items: z.array(z.record(z.string(), z.json())),
				status: z.string().min(1),
				comments: z.array(z.record(z.string(), z.json())),
				tracks: z.array(z.record(z.string(), z.json())),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'returns.getAll': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'returns.getId': z.strictObject({ id: z.number().int() }),
	'returns.deleteId': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			rmaDataObject: z.strictObject({
				increment_id: z.string().min(1),
				entity_id: z.number().int(),
				order_id: z.number().int(),
				order_increment_id: z.string().min(1),
				store_id: z.number().int(),
				customer_id: z.number().int(),
				date_requested: z.string().min(1),
				customer_custom_email: z.string().min(1),
				items: z.array(z.record(z.string(), z.json())),
				status: z.string().min(1),
				comments: z.array(z.record(z.string(), z.json())),
				tracks: z.array(z.record(z.string(), z.json())),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'returns.putId': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			rmaDataObject: z.strictObject({
				increment_id: z.string().min(1),
				entity_id: z.number().int(),
				order_id: z.number().int(),
				order_increment_id: z.string().min(1),
				store_id: z.number().int(),
				customer_id: z.number().int(),
				date_requested: z.string().min(1),
				customer_custom_email: z.string().min(1),
				items: z.array(z.record(z.string(), z.json())),
				status: z.string().min(1),
				comments: z.array(z.record(z.string(), z.json())),
				tracks: z.array(z.record(z.string(), z.json())),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'returns.postIdComments': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			data: z.strictObject({
				comment: z.string().min(1),
				rma_entity_id: z.number().int(),
				created_at: z.string().min(1),
				entity_id: z.number().int(),
				customer_notified: z.boolean(),
				visible_on_front: z.boolean(),
				status: z.string().min(1),
				admin: z.boolean(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'returns.getIdComments': z.strictObject({ id: z.number().int() }),
	'returns.getIdLabels': z.strictObject({ id: z.number().int() }),
	'returns.postIdTrackingnumbers': z.strictObject({
		id: z.number().int(),
		body: z.strictObject({
			track: z.strictObject({
				entity_id: z.number().int(),
				rma_entity_id: z.number().int(),
				track_number: z.string().min(1),
				carrier_title: z.string().min(1),
				carrier_code: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'returns.getIdTrackingnumbers': z.strictObject({ id: z.number().int() }),
	'returns.deleteIdTrackingnumbersTrackId': z.strictObject({
		id: z.number().int(),
		trackId: z.number().int(),
	}),
	'returnsAttributeMetadata.getAll': z.strictObject({}),
	'returnsAttributeMetadata.getCustom': z.strictObject({
		dataObjectClassName: z.string().min(1).optional(),
	}),
	'returnsAttributeMetadata.getFormFormCode': z.strictObject({
		formCode: z.string().min(1),
	}),
	'returnsAttributeMetadata.getAttributeCode': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'salesRules.postAll': z.strictObject({
		body: z.strictObject({
			rule: z.strictObject({
				rule_id: z.number().int().optional(),
				name: z.string().min(1).optional(),
				store_labels: z.array(z.record(z.string(), z.json())).optional(),
				description: z.string().min(1).optional(),
				website_ids: z.array(z.number().int()),
				customer_group_ids: z.array(z.number().int()),
				from_date: z.string().min(1).optional(),
				to_date: z.string().min(1).optional(),
				uses_per_customer: z.number().int(),
				is_active: z.boolean(),
				condition: z
					.strictObject({
						condition_type: z.string().min(1),
						conditions: z.array(z.record(z.string(), z.json())).optional(),
						aggregator_type: z.string().min(1).optional(),
						operator: z.string().min(1),
						attribute_name: z.string().min(1).optional(),
						value: z.string().min(1),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				action_condition: z
					.strictObject({
						condition_type: z.string().min(1),
						conditions: z.array(z.record(z.string(), z.json())).optional(),
						aggregator_type: z.string().min(1).optional(),
						operator: z.string().min(1),
						attribute_name: z.string().min(1).optional(),
						value: z.string().min(1),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				stop_rules_processing: z.boolean(),
				is_advanced: z.boolean(),
				product_ids: z.array(z.number().int()).optional(),
				sort_order: z.number().int(),
				simple_action: z.string().min(1).optional(),
				discount_amount: z.number(),
				discount_qty: z.number().optional(),
				discount_step: z.number().int(),
				apply_to_shipping: z.boolean(),
				times_used: z.number().int(),
				is_rss: z.boolean(),
				coupon_type: z.string().min(1),
				use_auto_generation: z.boolean(),
				uses_per_coupon: z.number().int(),
				simple_free_shipping: z.string().min(1).optional(),
				extension_attributes: z
					.strictObject({ reward_points_delta: z.number().int().optional() })
					.optional(),
			}),
		}),
	}),
	'salesRules.getSearch': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'salesRules.getRuleId': z.strictObject({ ruleId: z.number().int() }),
	'salesRules.putRuleId': z.strictObject({
		ruleId: z.string().min(1),
		body: z.strictObject({
			rule: z.strictObject({
				rule_id: z.number().int().optional(),
				name: z.string().min(1).optional(),
				store_labels: z.array(z.record(z.string(), z.json())).optional(),
				description: z.string().min(1).optional(),
				website_ids: z.array(z.number().int()),
				customer_group_ids: z.array(z.number().int()),
				from_date: z.string().min(1).optional(),
				to_date: z.string().min(1).optional(),
				uses_per_customer: z.number().int(),
				is_active: z.boolean(),
				condition: z
					.strictObject({
						condition_type: z.string().min(1),
						conditions: z.array(z.record(z.string(), z.json())).optional(),
						aggregator_type: z.string().min(1).optional(),
						operator: z.string().min(1),
						attribute_name: z.string().min(1).optional(),
						value: z.string().min(1),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				action_condition: z
					.strictObject({
						condition_type: z.string().min(1),
						conditions: z.array(z.record(z.string(), z.json())).optional(),
						aggregator_type: z.string().min(1).optional(),
						operator: z.string().min(1),
						attribute_name: z.string().min(1).optional(),
						value: z.string().min(1),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				stop_rules_processing: z.boolean(),
				is_advanced: z.boolean(),
				product_ids: z.array(z.number().int()).optional(),
				sort_order: z.number().int(),
				simple_action: z.string().min(1).optional(),
				discount_amount: z.number(),
				discount_qty: z.number().optional(),
				discount_step: z.number().int(),
				apply_to_shipping: z.boolean(),
				times_used: z.number().int(),
				is_rss: z.boolean(),
				coupon_type: z.string().min(1),
				use_auto_generation: z.boolean(),
				uses_per_coupon: z.number().int(),
				simple_free_shipping: z.string().min(1).optional(),
				extension_attributes: z
					.strictObject({ reward_points_delta: z.number().int().optional() })
					.optional(),
			}),
		}),
	}),
	'salesRules.deleteRuleId': z.strictObject({ ruleId: z.number().int() }),
	'shipment.postAll': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				billing_address_id: z.number().int().optional(),
				created_at: z.string().min(1).optional(),
				customer_id: z.number().int().optional(),
				email_sent: z.number().int().optional(),
				entity_id: z.number().int().optional(),
				increment_id: z.string().min(1).optional(),
				order_id: z.number().int(),
				packages: z.array(z.record(z.string(), z.json())).optional(),
				shipment_status: z.number().int().optional(),
				shipping_address_id: z.number().int().optional(),
				shipping_label: z.string().min(1).optional(),
				store_id: z.number().int().optional(),
				total_qty: z.number().optional(),
				total_weight: z.number().optional(),
				updated_at: z.string().min(1).optional(),
				items: z.array(z.record(z.string(), z.json())),
				tracks: z.array(z.record(z.string(), z.json())),
				comments: z.array(z.record(z.string(), z.json())),
				extension_attributes: z
					.strictObject({ source_code: z.string().min(1).optional() })
					.optional(),
			}),
		}),
	}),
	'shipment.postTrack': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				order_id: z.number().int(),
				created_at: z.string().min(1).optional(),
				entity_id: z.number().int().optional(),
				parent_id: z.number().int(),
				updated_at: z.string().min(1).optional(),
				weight: z.number(),
				qty: z.number(),
				description: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				track_number: z.string().min(1),
				title: z.string().min(1),
				carrier_code: z.string().min(1),
			}),
		}),
	}),
	'shipment.deleteTrackId': z.strictObject({ id: z.number().int() }),
	'shipment.getId': z.strictObject({ id: z.number().int() }),
	'shipment.getIdComments': z.strictObject({ id: z.number().int() }),
	'shipment.postIdComments': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			entity: z.strictObject({
				is_customer_notified: z.number().int(),
				parent_id: z.number().int(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				comment: z.string().min(1),
				is_visible_on_front: z.number().int(),
				created_at: z.string().min(1).optional(),
				entity_id: z.number().int().optional(),
			}),
		}),
	}),
	'shipment.getIdLabel': z.strictObject({ id: z.number().int() }),
	'shipments.getAll': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'stockItems.getLowStock': z.strictObject({
		scopeId: z.number().int(),
		qty: z.number(),
		currentPage: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'stockItems.getProductSku': z.strictObject({
		productSku: z.string().min(1),
		scopeId: z.number().int().optional(),
	}),
	'stockStatuses.getProductSku': z.strictObject({
		productSku: z.string().min(1),
		scopeId: z.number().int().optional(),
	}),
	'store.getStoreConfigs': z.strictObject({
		storeCodes: z.array(z.string().min(1)).optional(),
	}),
	'store.getStoreGroups': z.strictObject({}),
	'store.getStoreViews': z.strictObject({}),
	'store.getWebsites': z.strictObject({}),
	'taxClasses.postAll': z.strictObject({
		body: z.strictObject({
			taxClass: z.strictObject({
				class_id: z.number().int().optional(),
				class_name: z.string().min(1),
				class_type: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxClasses.getSearch': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'taxClasses.putClassId': z.strictObject({
		classId: z.string().min(1),
		body: z.strictObject({
			taxClass: z.strictObject({
				class_id: z.number().int().optional(),
				class_name: z.string().min(1),
				class_type: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxClasses.getTaxClassId': z.strictObject({ taxClassId: z.number().int() }),
	'taxClasses.deleteTaxClassId': z.strictObject({
		taxClassId: z.number().int(),
	}),
	'taxRates.postAll': z.strictObject({
		body: z.strictObject({
			taxRate: z.strictObject({
				id: z.number().int().optional(),
				tax_country_id: z.string().min(1),
				tax_region_id: z.number().int().optional(),
				region_name: z.string().min(1).optional(),
				tax_postcode: z.string().min(1).optional(),
				zip_is_range: z.number().int().optional(),
				zip_from: z.number().int().optional(),
				zip_to: z.number().int().optional(),
				rate: z.number(),
				code: z.string().min(1),
				titles: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxRates.putAll': z.strictObject({
		body: z.strictObject({
			taxRate: z.strictObject({
				id: z.number().int().optional(),
				tax_country_id: z.string().min(1),
				tax_region_id: z.number().int().optional(),
				region_name: z.string().min(1).optional(),
				tax_postcode: z.string().min(1).optional(),
				zip_is_range: z.number().int().optional(),
				zip_from: z.number().int().optional(),
				zip_to: z.number().int().optional(),
				rate: z.number(),
				code: z.string().min(1),
				titles: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxRates.getSearch': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'taxRates.getRateId': z.strictObject({ rateId: z.number().int() }),
	'taxRates.deleteRateId': z.strictObject({ rateId: z.number().int() }),
	'taxRules.postAll': z.strictObject({
		body: z.strictObject({
			rule: z.strictObject({
				id: z.number().int().optional(),
				code: z.string().min(1),
				priority: z.number().int(),
				position: z.number().int(),
				customer_tax_class_ids: z.array(z.number().int()),
				product_tax_class_ids: z.array(z.number().int()),
				tax_rate_ids: z.array(z.number().int()),
				calculate_subtotal: z.boolean().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxRules.putAll': z.strictObject({
		body: z.strictObject({
			rule: z.strictObject({
				id: z.number().int().optional(),
				code: z.string().min(1),
				priority: z.number().int(),
				position: z.number().int(),
				customer_tax_class_ids: z.array(z.number().int()),
				product_tax_class_ids: z.array(z.number().int()),
				tax_rate_ids: z.array(z.number().int()),
				calculate_subtotal: z.boolean().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxRules.getSearch': z.strictObject({
		'searchCriteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'searchCriteria[sortOrders][0][field]': z.string().min(1).optional(),
		'searchCriteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'searchCriteria[pageSize]': z.number().int().optional(),
		'searchCriteria[currentPage]': z.number().int().optional(),
	}),
	'taxRules.deleteRuleId': z.strictObject({ ruleId: z.number().int() }),
	'taxRules.getRuleId': z.strictObject({ ruleId: z.number().int() }),
};
export const adobecommerceEndpointOutputSchemas = {
	'products.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				status: z.union([z.string(), z.number()]).nullish(),
				created_at: z.string().nullish(),
			}),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'products.postAll': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		sku: z.string(),
		name: z.string().nullish(),
		attribute_set_id: z.union([z.string(), z.number()]).nullish(),
		price: z.union([z.string(), z.number()]).nullish(),
		status: z.union([z.string(), z.number()]).nullish(),
		visibility: z.union([z.string(), z.number()]).nullish(),
		type_id: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		weight: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z
			.looseObject({
				website_ids: z.array(z.union([z.string(), z.number()])).nullish(),
				category_links: z.array(z.record(z.string(), z.json())).nullish(),
				stock_item: z.looseObject({}).nullish(),
				discounts: z.array(z.record(z.string(), z.json())).nullish(),
				bundle_product_options: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				downloadable_product_links: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				downloadable_product_samples: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				giftcard_amounts: z.array(z.record(z.string(), z.json())).nullish(),
				configurable_product_options: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				configurable_product_links: z
					.array(z.union([z.string(), z.number()]))
					.nullish(),
			})
			.nullish(),
		product_links: z.array(z.looseObject({})).nullish(),
		options: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		media_gallery_entries: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
		tier_prices: z
			.array(
				z.looseObject({ value: z.union([z.string(), z.number()]).nullish() }),
			)
			.nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'bundleProducts.postOptionsAdd': z.union([z.string(), z.number()]),
	'bundleProducts.getOptionsTypes': z.array(
		z.looseObject({
			label: z.string().nullish(),
			code: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'bundleProducts.putOptionsOptionId': z.union([z.string(), z.number()]),
	'bundleProducts.getProductSkuChildren': z.array(
		z.looseObject({
			id: z.string().nullish(),
			sku: z.string().nullish(),
			option_id: z.union([z.string(), z.number()]).nullish(),
			qty: z.union([z.string(), z.number()]).nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			is_default: z.boolean().nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			price_type: z.union([z.string(), z.number()]).nullish(),
			can_change_quantity: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'bundleProducts.putSkuLinksId': z.boolean(),
	'bundleProducts.postSkuLinksOptionId': z.union([z.string(), z.number()]),
	'bundleProducts.getSkuOptionsAll': z.array(
		z.looseObject({
			option_id: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			required: z.boolean().nullish(),
			type: z.string().nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			product_links: z.array(z.record(z.string(), z.json())).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'bundleProducts.getSkuOptionsOptionId': z.looseObject({
		option_id: z.union([z.string(), z.number()]).nullish(),
		title: z.string().nullish(),
		required: z.boolean().nullish(),
		type: z.string().nullish(),
		position: z.union([z.string(), z.number()]).nullish(),
		sku: z.string().nullish(),
		product_links: z
			.array(z.looseObject({ id: z.string().nullish() }))
			.nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'bundleProducts.deleteSkuOptionsOptionId': z.boolean(),
	'bundleProducts.deleteSkuOptionsOptionIdChildrenChildSku': z.boolean(),
	'categories.postAll': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		parent_id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		is_active: z.boolean().nullish(),
		position: z.union([z.string(), z.number()]).nullish(),
		level: z.union([z.string(), z.number()]).nullish(),
		children: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		path: z.string().nullish(),
		available_sort_by: z.array(z.string()).nullish(),
		include_in_menu: z.boolean().nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'categories.getAll': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		parent_id: z.union([z.string(), z.number()]),
		name: z.string(),
		is_active: z.boolean(),
		position: z.union([z.string(), z.number()]),
		level: z.union([z.string(), z.number()]),
		product_count: z.union([z.string(), z.number()]),
		children_data: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'categories.getAttributes': z.looseObject({
		items: z.array(z.looseObject({})),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'categories.getAttributesAttributeCode': z.looseObject({
		is_wysiwyg_enabled: z.boolean().nullish(),
		is_html_allowed_on_front: z.boolean().nullish(),
		used_for_sort_by: z.boolean().nullish(),
		is_filterable: z.boolean().nullish(),
		is_filterable_in_search: z.boolean().nullish(),
		is_used_in_grid: z.boolean().nullish(),
		is_visible_in_grid: z.boolean().nullish(),
		is_filterable_in_grid: z.boolean().nullish(),
		position: z.union([z.string(), z.number()]).nullish(),
		apply_to: z.array(z.string()).nullish(),
		is_searchable: z.string().nullish(),
		is_visible_in_advanced_search: z.string().nullish(),
		is_comparable: z.string().nullish(),
		is_used_for_promo_rules: z.string().nullish(),
		is_visible_on_front: z.string().nullish(),
		used_in_product_listing: z.string().nullish(),
		is_visible: z.boolean().nullish(),
		scope: z.string().nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		attribute_id: z.union([z.string(), z.number()]).nullish(),
		attribute_code: z.string(),
		frontend_input: z.string(),
		entity_type_id: z.string(),
		is_required: z.boolean(),
		options: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
		is_user_defined: z.boolean().nullish(),
		default_frontend_label: z.string().nullish(),
		frontend_labels: z.array(z.looseObject({})),
		note: z.string().nullish(),
		backend_type: z.string().nullish(),
		backend_model: z.string().nullish(),
		source_model: z.string().nullish(),
		default_value: z.string().nullish(),
		is_unique: z.string().nullish(),
		frontend_class: z.string().nullish(),
		validation_rules: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'categories.getAttributesAttributeCodeOptions': z.array(
		z.looseObject({
			label: z.string().nullish(),
			value: z.string().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			is_default: z.boolean().nullish(),
			store_labels: z.array(z.record(z.string(), z.json())).nullish(),
		}),
	),
	'categories.getList': z.looseObject({
		items: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'categories.deleteCategoryId': z.boolean(),
	'categories.getCategoryId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		parent_id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		is_active: z.boolean().nullish(),
		position: z.union([z.string(), z.number()]).nullish(),
		level: z.union([z.string(), z.number()]).nullish(),
		children: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		path: z.string().nullish(),
		available_sort_by: z.array(z.string()).nullish(),
		include_in_menu: z.boolean().nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'categories.putCategoryIdMove': z.boolean(),
	'categories.getCategoryIdProducts': z.array(
		z.looseObject({
			sku: z.string().nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			category_id: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'categories.postCategoryIdProducts': z.boolean(),
	'categories.putCategoryIdProducts': z.boolean(),
	'categories.deleteCategoryIdProductsSku': z.boolean(),
	'categories.putId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		parent_id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		is_active: z.boolean().nullish(),
		position: z.union([z.string(), z.number()]).nullish(),
		level: z.union([z.string(), z.number()]).nullish(),
		children: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		path: z.string().nullish(),
		available_sort_by: z.array(z.string()).nullish(),
		include_in_menu: z.boolean().nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'cmsBlock.postAll': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		identifier: z.string(),
		title: z.string().nullish(),
		content: z.string().nullish(),
		creation_time: z.string().nullish(),
		update_time: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
	'cmsBlock.getSearch': z.looseObject({
		items: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				title: z.string().nullish(),
			}),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'cmsBlock.getBlockId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		identifier: z.string(),
		title: z.string().nullish(),
		content: z.string().nullish(),
		creation_time: z.string().nullish(),
		update_time: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
	'cmsBlock.deleteBlockId': z.boolean(),
	'cmsBlock.putId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		identifier: z.string(),
		title: z.string().nullish(),
		content: z.string().nullish(),
		creation_time: z.string().nullish(),
		update_time: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
	'cmsPage.postAll': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		identifier: z.string(),
		title: z.string().nullish(),
		page_layout: z.string().nullish(),
		meta_title: z.string().nullish(),
		meta_keywords: z.string().nullish(),
		meta_description: z.string().nullish(),
		content_heading: z.string().nullish(),
		content: z.string().nullish(),
		creation_time: z.string().nullish(),
		update_time: z.string().nullish(),
		sort_order: z.string().nullish(),
		layout_update_xml: z.string().nullish(),
		custom_theme: z.string().nullish(),
		custom_root_template: z.string().nullish(),
		custom_layout_update_xml: z.string().nullish(),
		custom_theme_from: z.string().nullish(),
		custom_theme_to: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
	'cmsPage.getSearch': z.looseObject({
		items: z.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				title: z.string().nullish(),
			}),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'cmsPage.putId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		identifier: z.string(),
		title: z.string().nullish(),
		page_layout: z.string().nullish(),
		meta_title: z.string().nullish(),
		meta_keywords: z.string().nullish(),
		meta_description: z.string().nullish(),
		content_heading: z.string().nullish(),
		content: z.string().nullish(),
		creation_time: z.string().nullish(),
		update_time: z.string().nullish(),
		sort_order: z.string().nullish(),
		layout_update_xml: z.string().nullish(),
		custom_theme: z.string().nullish(),
		custom_root_template: z.string().nullish(),
		custom_layout_update_xml: z.string().nullish(),
		custom_theme_from: z.string().nullish(),
		custom_theme_to: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
	'cmsPage.getPageId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		identifier: z.string(),
		title: z.string().nullish(),
		page_layout: z.string().nullish(),
		meta_title: z.string().nullish(),
		meta_keywords: z.string().nullish(),
		meta_description: z.string().nullish(),
		content_heading: z.string().nullish(),
		content: z.string().nullish(),
		creation_time: z.string().nullish(),
		update_time: z.string().nullish(),
		sort_order: z.string().nullish(),
		layout_update_xml: z.string().nullish(),
		custom_theme: z.string().nullish(),
		custom_root_template: z.string().nullish(),
		custom_layout_update_xml: z.string().nullish(),
		custom_theme_from: z.string().nullish(),
		custom_theme_to: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
	'cmsPage.deletePageId': z.boolean(),
	'configurableProducts.putVariation': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			name: z.string().nullish(),
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			visibility: z.union([z.string(), z.number()]).nullish(),
			type_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			weight: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.looseObject({}).nullish(),
			product_links: z.array(z.record(z.string(), z.json())).nullish(),
			options: z.array(z.record(z.string(), z.json())).nullish(),
			media_gallery_entries: z.array(z.record(z.string(), z.json())).nullish(),
			tier_prices: z.array(z.record(z.string(), z.json())).nullish(),
			custom_attributes: z.array(z.record(z.string(), z.json())).nullish(),
		}),
	),
	'configurableProducts.postSkuChild': z.boolean(),
	'configurableProducts.getSkuChildren': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			name: z.string().nullish(),
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			visibility: z.union([z.string(), z.number()]).nullish(),
			type_id: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			weight: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.looseObject({}).nullish(),
			product_links: z.array(z.record(z.string(), z.json())).nullish(),
			options: z.array(z.record(z.string(), z.json())).nullish(),
			media_gallery_entries: z.array(z.record(z.string(), z.json())).nullish(),
			tier_prices: z.array(z.record(z.string(), z.json())).nullish(),
			custom_attributes: z.array(z.record(z.string(), z.json())).nullish(),
		}),
	),
	'configurableProducts.deleteSkuChildrenChildSku': z.boolean(),
	'configurableProducts.postSkuOptions': z.union([z.string(), z.number()]),
	'configurableProducts.getSkuOptionsAll': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			attribute_id: z.string().nullish(),
			label: z.string().nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			is_use_default: z.boolean().nullish(),
			values: z.array(z.record(z.string(), z.json())).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			product_id: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'configurableProducts.getSkuOptionsId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		attribute_id: z.string().nullish(),
		label: z.string().nullish(),
		position: z.union([z.string(), z.number()]).nullish(),
		is_use_default: z.boolean().nullish(),
		values: z.array(z.looseObject({})).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		product_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'configurableProducts.putSkuOptionsId': z.union([z.string(), z.number()]),
	'configurableProducts.deleteSkuOptionsId': z.boolean(),
	'coupons.postAll': z.looseObject({
		coupon_id: z.union([z.string(), z.number()]).nullish(),
		rule_id: z.union([z.string(), z.number()]),
		code: z.string().nullish(),
		usage_limit: z.union([z.string(), z.number()]).nullish(),
		usage_per_customer: z.union([z.string(), z.number()]).nullish(),
		times_used: z.union([z.string(), z.number()]),
		expiration_date: z.string().nullish(),
		is_primary: z.boolean(),
		created_at: z.string().nullish(),
		type: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'coupons.postDeleteByCodes': z.looseObject({
		failed_items: z.array(z.string()),
		missing_items: z.array(z.string()),
	}),
	'coupons.postDeleteByIds': z.looseObject({
		failed_items: z.array(z.string()),
		missing_items: z.array(z.string()),
	}),
	'coupons.postGenerate': z.array(z.string()),
	'coupons.getSearch': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				type: z.union([z.string(), z.number()]).nullish(),
			}),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'coupons.getCouponId': z.looseObject({
		coupon_id: z.union([z.string(), z.number()]).nullish(),
		rule_id: z.union([z.string(), z.number()]),
		code: z.string().nullish(),
		usage_limit: z.union([z.string(), z.number()]).nullish(),
		usage_per_customer: z.union([z.string(), z.number()]).nullish(),
		times_used: z.union([z.string(), z.number()]),
		expiration_date: z.string().nullish(),
		is_primary: z.boolean(),
		created_at: z.string().nullish(),
		type: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'coupons.putCouponId': z.looseObject({
		coupon_id: z.union([z.string(), z.number()]).nullish(),
		rule_id: z.union([z.string(), z.number()]),
		code: z.string().nullish(),
		usage_limit: z.union([z.string(), z.number()]).nullish(),
		usage_per_customer: z.union([z.string(), z.number()]).nullish(),
		times_used: z.union([z.string(), z.number()]),
		expiration_date: z.string().nullish(),
		is_primary: z.boolean(),
		created_at: z.string().nullish(),
		type: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'coupons.deleteCouponId': z.boolean(),
	'creditmemo.postAll': z.looseObject({
		adjustment: z.union([z.string(), z.number()]).nullish(),
		adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		base_adjustment: z.union([z.string(), z.number()]).nullish(),
		base_adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		base_adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		base_currency_code: z.string().nullish(),
		base_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_grand_total: z.union([z.string(), z.number()]).nullish(),
		base_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_tax_compensation_amnt: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_subtotal: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_to_global_rate: z.union([z.string(), z.number()]).nullish(),
		base_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		billing_address_id: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		creditmemo_status: z.union([z.string(), z.number()]).nullish(),
		discount_amount: z.union([z.string(), z.number()]).nullish(),
		discount_description: z.string().nullish(),
		email_sent: z.union([z.string(), z.number()]).nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		global_currency_code: z.string().nullish(),
		grand_total: z.union([z.string(), z.number()]).nullish(),
		discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		increment_id: z.string().nullish(),
		invoice_id: z.union([z.string(), z.number()]).nullish(),
		order_currency_code: z.string().nullish(),
		order_id: z.union([z.string(), z.number()]),
		shipping_address_id: z.union([z.string(), z.number()]).nullish(),
		shipping_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		state: z.union([z.string(), z.number()]).nullish(),
		store_currency_code: z.string().nullish(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		store_to_base_rate: z.union([z.string(), z.number()]).nullish(),
		store_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		subtotal: z.union([z.string(), z.number()]).nullish(),
		subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		tax_amount: z.union([z.string(), z.number()]).nullish(),
		transaction_id: z.string().nullish(),
		updated_at: z.string().nullish(),
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		comments: z
			.array(z.looseObject({ created_at: z.string().nullish() }))
			.nullish(),
		extension_attributes: z
			.looseObject({
				base_customer_balance_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gw_base_price: z.string().nullish(),
				gw_price: z.string().nullish(),
				gw_items_base_price: z.string().nullish(),
				gw_items_price: z.string().nullish(),
				gw_card_base_price: z.string().nullish(),
				gw_card_price: z.string().nullish(),
				gw_base_tax_amount: z.string().nullish(),
				gw_tax_amount: z.string().nullish(),
				gw_items_base_tax_amount: z.string().nullish(),
				gw_items_tax_amount: z.string().nullish(),
				gw_card_base_tax_amount: z.string().nullish(),
				gw_card_tax_amount: z.string().nullish(),
			})
			.nullish(),
	}),
	'creditmemo.putId': z.boolean(),
	'creditmemo.getId': z.looseObject({
		adjustment: z.union([z.string(), z.number()]).nullish(),
		adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		base_adjustment: z.union([z.string(), z.number()]).nullish(),
		base_adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		base_adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		base_currency_code: z.string().nullish(),
		base_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_grand_total: z.union([z.string(), z.number()]).nullish(),
		base_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_tax_compensation_amnt: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_subtotal: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_to_global_rate: z.union([z.string(), z.number()]).nullish(),
		base_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		billing_address_id: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		creditmemo_status: z.union([z.string(), z.number()]).nullish(),
		discount_amount: z.union([z.string(), z.number()]).nullish(),
		discount_description: z.string().nullish(),
		email_sent: z.union([z.string(), z.number()]).nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		global_currency_code: z.string().nullish(),
		grand_total: z.union([z.string(), z.number()]).nullish(),
		discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		increment_id: z.string().nullish(),
		invoice_id: z.union([z.string(), z.number()]).nullish(),
		order_currency_code: z.string().nullish(),
		order_id: z.union([z.string(), z.number()]),
		shipping_address_id: z.union([z.string(), z.number()]).nullish(),
		shipping_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		state: z.union([z.string(), z.number()]).nullish(),
		store_currency_code: z.string().nullish(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		store_to_base_rate: z.union([z.string(), z.number()]).nullish(),
		store_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		subtotal: z.union([z.string(), z.number()]).nullish(),
		subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		tax_amount: z.union([z.string(), z.number()]).nullish(),
		transaction_id: z.string().nullish(),
		updated_at: z.string().nullish(),
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		comments: z
			.array(z.looseObject({ created_at: z.string().nullish() }))
			.nullish(),
		extension_attributes: z
			.looseObject({
				base_customer_balance_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gw_base_price: z.string().nullish(),
				gw_price: z.string().nullish(),
				gw_items_base_price: z.string().nullish(),
				gw_items_price: z.string().nullish(),
				gw_card_base_price: z.string().nullish(),
				gw_card_price: z.string().nullish(),
				gw_base_tax_amount: z.string().nullish(),
				gw_tax_amount: z.string().nullish(),
				gw_items_base_tax_amount: z.string().nullish(),
				gw_items_tax_amount: z.string().nullish(),
				gw_card_base_tax_amount: z.string().nullish(),
				gw_card_tax_amount: z.string().nullish(),
			})
			.nullish(),
	}),
	'creditmemo.getIdComments': z.looseObject({
		items: z.array(z.looseObject({ created_at: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'creditmemo.postIdComments': z.looseObject({
		comment: z.string(),
		created_at: z.string().nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		is_customer_notified: z.union([z.string(), z.number()]),
		is_visible_on_front: z.union([z.string(), z.number()]),
		parent_id: z.union([z.string(), z.number()]),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'creditmemos.getAll': z.looseObject({
		items: z.array(z.looseObject({ created_at: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'directory.getCountries': z.array(
		z.looseObject({
			id: z.string().nullish(),
			two_letter_abbreviation: z.string().nullish(),
			three_letter_abbreviation: z.string().nullish(),
			full_name_locale: z.string().nullish(),
			full_name_english: z.string().nullish(),
			available_regions: z.array(z.record(z.string(), z.json())).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'directory.getCountriesCountryId': z.looseObject({
		id: z.string(),
		two_letter_abbreviation: z.string(),
		three_letter_abbreviation: z.string(),
		full_name_locale: z.string(),
		full_name_english: z.string(),
		available_regions: z
			.array(
				z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
			)
			.nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'directory.getCurrency': z.looseObject({
		base_currency_code: z.string(),
		base_currency_symbol: z.string(),
		default_display_currency_code: z.string(),
		default_display_currency_symbol: z.string(),
		available_currency_codes: z.array(z.string()),
		exchange_rates: z.array(z.looseObject({})),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'inventory.getAreproductsalableforrequestedqty': z.array(
		z.looseObject({
			sku: z.string().nullish(),
			stock_id: z.union([z.string(), z.number()]).nullish(),
			salable: z.boolean().nullish(),
			errors: z.array(z.record(z.string(), z.json())).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'inventory.getAreproductssalable': z.array(
		z.looseObject({
			sku: z.string().nullish(),
			stock_id: z.union([z.string(), z.number()]).nullish(),
			salable: z.boolean().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'inventory.postBulkproductsourceassign': z.union([z.string(), z.number()]),
	'inventory.postBulkproductsourcetransfer': z.boolean(),
	'inventory.postBulkproductsourceunassign': z.union([z.string(), z.number()]),
	'inventory.getDumpstockindexdataSalesChannelTypeSalesChannelCode': z.array(
		z.looseObject({
			sku: z.string().nullish(),
			qty: z.union([z.string(), z.number()]).nullish(),
			is_salable: z.boolean().nullish(),
		}),
	),
	'inventory.getExportstocksalableqtySalesChannelTypeSalesChannelCode':
		z.looseObject({
			items: z.array(z.record(z.string(), z.json())),
			search_criteria: z.looseObject({
				filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
				sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
				page_size: z.union([z.string(), z.number()]).nullish(),
				current_page: z.union([z.string(), z.number()]).nullish(),
			}),
			total_count: z.union([z.string(), z.number()]),
		}),
	'inventory.getGetdistance': z.union([z.string(), z.number()]),
	'inventory.getGetdistanceprovidercode': z.string(),
	'inventory.getGetlatlngfromaddress': z.looseObject({
		lat: z.union([z.string(), z.number()]),
		lng: z.union([z.string(), z.number()]),
	}),
	'inventory.getGetlatslngsfromaddress': z.array(
		z.looseObject({
			lat: z.union([z.string(), z.number()]).nullish(),
			lng: z.union([z.string(), z.number()]).nullish(),
		}),
	),
	'inventory.getGetproductsalablequantitySkuStockId': z.union([
		z.string(),
		z.number(),
	]),
	'inventory.getGetsourcesassignedtostockorderedbypriorityStockId': z.array(
		z.looseObject({
			source_code: z.string().nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			contact_name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			description: z.string().nullish(),
			latitude: z.union([z.string(), z.number()]).nullish(),
			longitude: z.union([z.string(), z.number()]).nullish(),
			country_id: z.string().nullish(),
			region_id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			city: z.string().nullish(),
			street: z.string().nullish(),
			postcode: z.string().nullish(),
			phone: z.string().nullish(),
			fax: z.string().nullish(),
			use_default_carrier_config: z.boolean().nullish(),
			carrier_links: z.array(z.record(z.string(), z.json())).nullish(),
			extension_attributes: z.looseObject({}).nullish(),
		}),
	),
	'inventory.getInstorepickupPickuplocations': z.looseObject({
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		search_request: z.looseObject({
			area: z.looseObject({}).nullish(),
			filters: z
				.looseObject({ name: z.record(z.string(), z.json()).nullish() })
				.nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
			scope_type: z.string().nullish(),
			scope_code: z.string().nullish(),
			sort: z.array(z.record(z.string(), z.json())).nullish(),
			extension_attributes: z.looseObject({}).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'inventory.postInstorepickupPickuplocations': z.looseObject({
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		search_request: z.looseObject({
			area: z.looseObject({}).nullish(),
			filters: z
				.looseObject({ name: z.record(z.string(), z.json()).nullish() })
				.nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
			scope_type: z.string().nullish(),
			scope_code: z.string().nullish(),
			sort: z.array(z.record(z.string(), z.json())).nullish(),
			extension_attributes: z.looseObject({}).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'inventory.getIsproductsalableforrequestedqtySkuStockIdRequestedQty':
		z.looseObject({
			salable: z.boolean(),
			errors: z.array(z.looseObject({ message: z.string().nullish() })),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	'inventory.getIsproductsalableSkuStockId': z.boolean(),
	'inventory.getLowquantitynotificationSourceCodeSku': z.looseObject({
		source_code: z.string().nullish(),
		notify_stock_qty: z.union([z.string(), z.number()]).nullish(),
		sku: z.string().nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'inventory.getSourceitems': z.looseObject({
		items: z.array(
			z.looseObject({ status: z.union([z.string(), z.number()]).nullish() }),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'inventory.getSourceselectionalgorithmlist': z.array(
		z.looseObject({
			code: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'inventory.postSourceselectionalgorithmresult': z.looseObject({
		source_selection_items: z.array(z.looseObject({})),
		shippable: z.boolean(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'inventory.getSources': z.looseObject({
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'inventory.getSourcesSourceCode': z.looseObject({
		source_code: z.string().nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		contact_name: z.string().nullish(),
		enabled: z.boolean().nullish(),
		description: z.string().nullish(),
		latitude: z.union([z.string(), z.number()]).nullish(),
		longitude: z.union([z.string(), z.number()]).nullish(),
		country_id: z.string().nullish(),
		region_id: z.union([z.string(), z.number()]).nullish(),
		region: z.string().nullish(),
		city: z.string().nullish(),
		street: z.string().nullish(),
		postcode: z.string().nullish(),
		phone: z.string().nullish(),
		fax: z.string().nullish(),
		use_default_carrier_config: z.boolean().nullish(),
		carrier_links: z.array(z.looseObject({})).nullish(),
		extension_attributes: z
			.looseObject({
				is_pickup_location_active: z.boolean().nullish(),
				frontend_name: z.string().nullish(),
				frontend_description: z.string().nullish(),
			})
			.nullish(),
	}),
	'inventory.getStockresolverTypeCode': z.looseObject({
		stock_id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		extension_attributes: z
			.looseObject({
				sales_channels: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.nullish(),
	}),
	'inventory.getStocksourcelinks': z.looseObject({
		items: z.array(z.looseObject({})),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'inventory.getStocks': z.looseObject({
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'inventory.postStocks': z.union([z.string(), z.number()]),
	'inventory.getStocksStockId': z.looseObject({
		stock_id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		extension_attributes: z
			.looseObject({
				sales_channels: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.nullish(),
	}),
	'inventory.putStocksStockId': z.union([z.string(), z.number()]),
	'invoices.getAll': z.looseObject({
		items: z.array(z.looseObject({ created_at: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'invoices.postAll': z.looseObject({
		base_currency_code: z.string().nullish(),
		base_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_grand_total: z.union([z.string(), z.number()]).nullish(),
		base_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_tax_compensation_amnt: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_subtotal: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_total_refunded: z.union([z.string(), z.number()]).nullish(),
		base_to_global_rate: z.union([z.string(), z.number()]).nullish(),
		base_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		billing_address_id: z.union([z.string(), z.number()]).nullish(),
		can_void_flag: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		discount_amount: z.union([z.string(), z.number()]).nullish(),
		discount_description: z.string().nullish(),
		email_sent: z.union([z.string(), z.number()]).nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		global_currency_code: z.string().nullish(),
		grand_total: z.union([z.string(), z.number()]).nullish(),
		discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		increment_id: z.string().nullish(),
		is_used_for_refund: z.union([z.string(), z.number()]).nullish(),
		order_currency_code: z.string().nullish(),
		order_id: z.union([z.string(), z.number()]),
		shipping_address_id: z.union([z.string(), z.number()]).nullish(),
		shipping_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		state: z.union([z.string(), z.number()]).nullish(),
		store_currency_code: z.string().nullish(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		store_to_base_rate: z.union([z.string(), z.number()]).nullish(),
		store_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		subtotal: z.union([z.string(), z.number()]).nullish(),
		subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		tax_amount: z.union([z.string(), z.number()]).nullish(),
		total_qty: z.union([z.string(), z.number()]),
		transaction_id: z.string().nullish(),
		updated_at: z.string().nullish(),
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		comments: z
			.array(z.looseObject({ created_at: z.string().nullish() }))
			.nullish(),
		extension_attributes: z
			.looseObject({
				base_customer_balance_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gw_base_price: z.string().nullish(),
				gw_price: z.string().nullish(),
				gw_items_base_price: z.string().nullish(),
				gw_items_price: z.string().nullish(),
				gw_card_base_price: z.string().nullish(),
				gw_card_price: z.string().nullish(),
				gw_base_tax_amount: z.string().nullish(),
				gw_tax_amount: z.string().nullish(),
				gw_items_base_tax_amount: z.string().nullish(),
				gw_items_tax_amount: z.string().nullish(),
				gw_card_base_tax_amount: z.string().nullish(),
				gw_card_tax_amount: z.string().nullish(),
			})
			.nullish(),
	}),
	'invoices.postComments': z.looseObject({
		is_customer_notified: z.union([z.string(), z.number()]),
		parent_id: z.union([z.string(), z.number()]),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		comment: z.string(),
		is_visible_on_front: z.union([z.string(), z.number()]),
		created_at: z.string().nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'invoices.getId': z.looseObject({
		base_currency_code: z.string().nullish(),
		base_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_grand_total: z.union([z.string(), z.number()]).nullish(),
		base_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_tax_compensation_amnt: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_subtotal: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_total_refunded: z.union([z.string(), z.number()]).nullish(),
		base_to_global_rate: z.union([z.string(), z.number()]).nullish(),
		base_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		billing_address_id: z.union([z.string(), z.number()]).nullish(),
		can_void_flag: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		discount_amount: z.union([z.string(), z.number()]).nullish(),
		discount_description: z.string().nullish(),
		email_sent: z.union([z.string(), z.number()]).nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		global_currency_code: z.string().nullish(),
		grand_total: z.union([z.string(), z.number()]).nullish(),
		discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		increment_id: z.string().nullish(),
		is_used_for_refund: z.union([z.string(), z.number()]).nullish(),
		order_currency_code: z.string().nullish(),
		order_id: z.union([z.string(), z.number()]),
		shipping_address_id: z.union([z.string(), z.number()]).nullish(),
		shipping_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		state: z.union([z.string(), z.number()]).nullish(),
		store_currency_code: z.string().nullish(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		store_to_base_rate: z.union([z.string(), z.number()]).nullish(),
		store_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		subtotal: z.union([z.string(), z.number()]).nullish(),
		subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		tax_amount: z.union([z.string(), z.number()]).nullish(),
		total_qty: z.union([z.string(), z.number()]),
		transaction_id: z.string().nullish(),
		updated_at: z.string().nullish(),
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		comments: z
			.array(z.looseObject({ created_at: z.string().nullish() }))
			.nullish(),
		extension_attributes: z
			.looseObject({
				base_customer_balance_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gw_base_price: z.string().nullish(),
				gw_price: z.string().nullish(),
				gw_items_base_price: z.string().nullish(),
				gw_items_price: z.string().nullish(),
				gw_card_base_price: z.string().nullish(),
				gw_card_price: z.string().nullish(),
				gw_base_tax_amount: z.string().nullish(),
				gw_tax_amount: z.string().nullish(),
				gw_items_base_tax_amount: z.string().nullish(),
				gw_items_tax_amount: z.string().nullish(),
				gw_card_base_tax_amount: z.string().nullish(),
				gw_card_tax_amount: z.string().nullish(),
			})
			.nullish(),
	}),
	'invoices.postIdCapture': z.string(),
	'invoices.getIdComments': z.looseObject({
		items: z.array(z.looseObject({ created_at: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'invoices.postIdVoid': z.boolean(),
	'order.postNotifyordersarereadyforpickup': z.looseObject({
		successful: z.boolean(),
		errors: z.array(z.string()),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'order.postOrderIdInvoice': z.union([z.string(), z.number()]),
	'order.postOrderIdShip': z.union([z.string(), z.number()]),
	'orders.getAll': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'orders.postAll': z.looseObject({
		adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		applied_rule_ids: z.string().nullish(),
		base_adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		base_adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		base_currency_code: z.string().nullish(),
		base_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_discount_canceled: z.union([z.string(), z.number()]).nullish(),
		base_discount_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_discount_refunded: z.union([z.string(), z.number()]).nullish(),
		base_grand_total: z.union([z.string(), z.number()]),
		base_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		base_discount_tax_compensation_invoiced: z
			.union([z.string(), z.number()])
			.nullish(),
		base_discount_tax_compensation_refunded: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_canceled: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_tax_compensation_amnt: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_shipping_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_shipping_refunded: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		base_subtotal: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_canceled: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_refunded: z.union([z.string(), z.number()]).nullish(),
		base_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_tax_canceled: z.union([z.string(), z.number()]).nullish(),
		base_tax_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		base_total_canceled: z.union([z.string(), z.number()]).nullish(),
		base_total_due: z.union([z.string(), z.number()]).nullish(),
		base_total_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_total_invoiced_cost: z.union([z.string(), z.number()]).nullish(),
		base_total_offline_refunded: z.union([z.string(), z.number()]).nullish(),
		base_total_online_refunded: z.union([z.string(), z.number()]).nullish(),
		base_total_paid: z.union([z.string(), z.number()]).nullish(),
		base_total_qty_ordered: z.union([z.string(), z.number()]).nullish(),
		base_total_refunded: z.union([z.string(), z.number()]).nullish(),
		base_to_global_rate: z.union([z.string(), z.number()]).nullish(),
		base_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		billing_address_id: z.union([z.string(), z.number()]).nullish(),
		can_ship_partially: z.union([z.string(), z.number()]).nullish(),
		can_ship_partially_item: z.union([z.string(), z.number()]).nullish(),
		coupon_code: z.string().nullish(),
		created_at: z.string().nullish(),
		customer_dob: z.string().nullish(),
		customer_email: z.string(),
		customer_firstname: z.string().nullish(),
		customer_gender: z.union([z.string(), z.number()]).nullish(),
		customer_group_id: z.union([z.string(), z.number()]).nullish(),
		customer_id: z.union([z.string(), z.number()]).nullish(),
		customer_is_guest: z.union([z.string(), z.number()]).nullish(),
		customer_lastname: z.string().nullish(),
		customer_middlename: z.string().nullish(),
		customer_note: z.string().nullish(),
		customer_note_notify: z.union([z.string(), z.number()]).nullish(),
		customer_prefix: z.string().nullish(),
		customer_suffix: z.string().nullish(),
		customer_taxvat: z.string().nullish(),
		discount_amount: z.union([z.string(), z.number()]).nullish(),
		discount_canceled: z.union([z.string(), z.number()]).nullish(),
		discount_description: z.string().nullish(),
		discount_invoiced: z.union([z.string(), z.number()]).nullish(),
		discount_refunded: z.union([z.string(), z.number()]).nullish(),
		edit_increment: z.union([z.string(), z.number()]).nullish(),
		email_sent: z.union([z.string(), z.number()]).nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		ext_customer_id: z.string().nullish(),
		ext_order_id: z.string().nullish(),
		forced_shipment_with_invoice: z.union([z.string(), z.number()]).nullish(),
		global_currency_code: z.string().nullish(),
		grand_total: z.union([z.string(), z.number()]),
		discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		discount_tax_compensation_invoiced: z
			.union([z.string(), z.number()])
			.nullish(),
		discount_tax_compensation_refunded: z
			.union([z.string(), z.number()])
			.nullish(),
		hold_before_state: z.string().nullish(),
		hold_before_status: z.string().nullish(),
		increment_id: z.string().nullish(),
		is_virtual: z.union([z.string(), z.number()]).nullish(),
		order_currency_code: z.string().nullish(),
		original_increment_id: z.string().nullish(),
		payment_authorization_amount: z.union([z.string(), z.number()]).nullish(),
		payment_auth_expiration: z.union([z.string(), z.number()]).nullish(),
		protect_code: z.string().nullish(),
		quote_address_id: z.union([z.string(), z.number()]).nullish(),
		quote_id: z.union([z.string(), z.number()]).nullish(),
		relation_child_id: z.string().nullish(),
		relation_child_real_id: z.string().nullish(),
		relation_parent_id: z.string().nullish(),
		relation_parent_real_id: z.string().nullish(),
		remote_ip: z.string().nullish(),
		shipping_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_canceled: z.union([z.string(), z.number()]).nullish(),
		shipping_description: z.string().nullish(),
		shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		shipping_invoiced: z.union([z.string(), z.number()]).nullish(),
		shipping_refunded: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		state: z.string().nullish(),
		status: z.string().nullish(),
		store_currency_code: z.string().nullish(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		store_name: z.string().nullish(),
		store_to_base_rate: z.union([z.string(), z.number()]).nullish(),
		store_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		subtotal: z.union([z.string(), z.number()]).nullish(),
		subtotal_canceled: z.union([z.string(), z.number()]).nullish(),
		subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		subtotal_invoiced: z.union([z.string(), z.number()]).nullish(),
		subtotal_refunded: z.union([z.string(), z.number()]).nullish(),
		tax_amount: z.union([z.string(), z.number()]).nullish(),
		tax_canceled: z.union([z.string(), z.number()]).nullish(),
		tax_invoiced: z.union([z.string(), z.number()]).nullish(),
		tax_refunded: z.union([z.string(), z.number()]).nullish(),
		total_canceled: z.union([z.string(), z.number()]).nullish(),
		total_due: z.union([z.string(), z.number()]).nullish(),
		total_invoiced: z.union([z.string(), z.number()]).nullish(),
		total_item_count: z.union([z.string(), z.number()]).nullish(),
		total_offline_refunded: z.union([z.string(), z.number()]).nullish(),
		total_online_refunded: z.union([z.string(), z.number()]).nullish(),
		total_paid: z.union([z.string(), z.number()]).nullish(),
		total_qty_ordered: z.union([z.string(), z.number()]).nullish(),
		total_refunded: z.union([z.string(), z.number()]).nullish(),
		updated_at: z.string().nullish(),
		weight: z.union([z.string(), z.number()]).nullish(),
		x_forwarded_for: z.string().nullish(),
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
		billing_address: z
			.looseObject({
				address_type: z.string().nullish(),
				city: z.string().nullish(),
				company: z.string().nullish(),
				country_id: z.string().nullish(),
				customer_address_id: z.union([z.string(), z.number()]).nullish(),
				customer_id: z.union([z.string(), z.number()]).nullish(),
				email: z.string().nullish(),
				entity_id: z.union([z.string(), z.number()]).nullish(),
				fax: z.string().nullish(),
				firstname: z.string().nullish(),
				lastname: z.string().nullish(),
				middlename: z.string().nullish(),
				parent_id: z.union([z.string(), z.number()]).nullish(),
				postcode: z.string().nullish(),
				prefix: z.string().nullish(),
				region: z.string().nullish(),
				region_code: z.string().nullish(),
				region_id: z.union([z.string(), z.number()]).nullish(),
				street: z.array(z.string()).nullish(),
				suffix: z.string().nullish(),
				telephone: z.string().nullish(),
				vat_id: z.string().nullish(),
				vat_is_valid: z.union([z.string(), z.number()]).nullish(),
				vat_request_date: z.string().nullish(),
				vat_request_id: z.string().nullish(),
				vat_request_success: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		payment: z
			.looseObject({
				account_status: z.string().nullish(),
				additional_data: z.string().nullish(),
				additional_information: z.array(z.string()).nullish(),
				address_status: z.string().nullish(),
				amount_authorized: z.union([z.string(), z.number()]).nullish(),
				amount_canceled: z.union([z.string(), z.number()]).nullish(),
				amount_ordered: z.union([z.string(), z.number()]).nullish(),
				amount_paid: z.union([z.string(), z.number()]).nullish(),
				amount_refunded: z.union([z.string(), z.number()]).nullish(),
				anet_trans_method: z.string().nullish(),
				base_amount_authorized: z.union([z.string(), z.number()]).nullish(),
				base_amount_canceled: z.union([z.string(), z.number()]).nullish(),
				base_amount_ordered: z.union([z.string(), z.number()]).nullish(),
				base_amount_paid: z.union([z.string(), z.number()]).nullish(),
				base_amount_paid_online: z.union([z.string(), z.number()]).nullish(),
				base_amount_refunded: z.union([z.string(), z.number()]).nullish(),
				base_amount_refunded_online: z
					.union([z.string(), z.number()])
					.nullish(),
				base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
				base_shipping_captured: z.union([z.string(), z.number()]).nullish(),
				base_shipping_refunded: z.union([z.string(), z.number()]).nullish(),
				cc_approval: z.string().nullish(),
				cc_avs_status: z.string().nullish(),
				cc_cid_status: z.string().nullish(),
				cc_debug_request_body: z.string().nullish(),
				cc_debug_response_body: z.string().nullish(),
				cc_debug_response_serialized: z.string().nullish(),
				cc_exp_month: z.string().nullish(),
				cc_exp_year: z.string().nullish(),
				cc_last4: z.string().nullish(),
				cc_number_enc: z.string().nullish(),
				cc_owner: z.string().nullish(),
				cc_secure_verify: z.string().nullish(),
				cc_ss_issue: z.string().nullish(),
				cc_ss_start_month: z.string().nullish(),
				cc_ss_start_year: z.string().nullish(),
				cc_status: z.string().nullish(),
				cc_status_description: z.string().nullish(),
				cc_trans_id: z.string().nullish(),
				cc_type: z.string().nullish(),
				echeck_account_name: z.string().nullish(),
				echeck_account_type: z.string().nullish(),
				echeck_bank_name: z.string().nullish(),
				echeck_routing_number: z.string().nullish(),
				echeck_type: z.string().nullish(),
				entity_id: z.union([z.string(), z.number()]).nullish(),
				last_trans_id: z.string().nullish(),
				method: z.string().nullish(),
				parent_id: z.union([z.string(), z.number()]).nullish(),
				po_number: z.string().nullish(),
				protection_eligibility: z.string().nullish(),
				quote_payment_id: z.union([z.string(), z.number()]).nullish(),
				shipping_amount: z.union([z.string(), z.number()]).nullish(),
				shipping_captured: z.union([z.string(), z.number()]).nullish(),
				shipping_refunded: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		status_histories: z
			.array(
				z.looseObject({
					created_at: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		extension_attributes: z
			.looseObject({
				shipping_assignments: z.array(z.record(z.string(), z.json())).nullish(),
				payment_additional_info: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				company_order_attributes: z.looseObject({}).nullish(),
				custom_fees: z.array(z.record(z.string(), z.json())).nullish(),
				applied_taxes: z.array(z.record(z.string(), z.json())).nullish(),
				item_applied_taxes: z.array(z.record(z.string(), z.json())).nullish(),
				converting_from_quote: z.boolean().nullish(),
				taxes: z.array(z.record(z.string(), z.json())).nullish(),
				additional_itemized_taxes: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				base_customer_balance_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
				base_customer_balance_invoiced: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_invoiced: z.union([z.string(), z.number()]).nullish(),
				base_customer_balance_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_refunded: z.union([z.string(), z.number()]).nullish(),
				base_customer_balance_total_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_total_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				gift_cards: z.array(z.record(z.string(), z.json())).nullish(),
				base_gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_invoiced: z.union([z.string(), z.number()]).nullish(),
				gift_cards_invoiced: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_refunded: z.union([z.string(), z.number()]).nullish(),
				gift_cards_refunded: z.union([z.string(), z.number()]).nullish(),
				gift_message: z
					.looseObject({ message: z.string().nullish() })
					.nullish(),
				gw_id: z.string().nullish(),
				gw_allow_gift_receipt: z.string().nullish(),
				gw_add_card: z.string().nullish(),
				gw_base_price: z.string().nullish(),
				gw_price: z.string().nullish(),
				gw_items_base_price: z.string().nullish(),
				gw_items_price: z.string().nullish(),
				gw_card_base_price: z.string().nullish(),
				gw_card_price: z.string().nullish(),
				gw_base_tax_amount: z.string().nullish(),
				gw_tax_amount: z.string().nullish(),
				gw_items_base_tax_amount: z.string().nullish(),
				gw_items_tax_amount: z.string().nullish(),
				gw_card_base_tax_amount: z.string().nullish(),
				gw_card_tax_amount: z.string().nullish(),
				gw_base_price_incl_tax: z.string().nullish(),
				gw_price_incl_tax: z.string().nullish(),
				gw_items_base_price_incl_tax: z.string().nullish(),
				gw_items_price_incl_tax: z.string().nullish(),
				gw_card_base_price_incl_tax: z.string().nullish(),
				gw_card_price_incl_tax: z.string().nullish(),
				gw_base_price_invoiced: z.string().nullish(),
				gw_price_invoiced: z.string().nullish(),
				gw_items_base_price_invoiced: z.string().nullish(),
				gw_items_price_invoiced: z.string().nullish(),
				gw_card_base_price_invoiced: z.string().nullish(),
				gw_card_price_invoiced: z.string().nullish(),
				gw_base_tax_amount_invoiced: z.string().nullish(),
				gw_tax_amount_invoiced: z.string().nullish(),
				gw_items_base_tax_invoiced: z.string().nullish(),
				gw_items_tax_invoiced: z.string().nullish(),
				gw_card_base_tax_invoiced: z.string().nullish(),
				gw_card_tax_invoiced: z.string().nullish(),
				gw_base_price_refunded: z.string().nullish(),
				gw_price_refunded: z.string().nullish(),
				gw_items_base_price_refunded: z.string().nullish(),
				gw_items_price_refunded: z.string().nullish(),
				gw_card_base_price_refunded: z.string().nullish(),
				gw_card_price_refunded: z.string().nullish(),
				gw_base_tax_amount_refunded: z.string().nullish(),
				gw_tax_amount_refunded: z.string().nullish(),
				gw_items_base_tax_refunded: z.string().nullish(),
				gw_items_tax_refunded: z.string().nullish(),
				gw_card_base_tax_refunded: z.string().nullish(),
				gw_card_tax_refunded: z.string().nullish(),
				pickup_location_code: z.string().nullish(),
				notification_sent: z.union([z.string(), z.number()]).nullish(),
				send_notification: z.union([z.string(), z.number()]).nullish(),
				coupon_codes: z.array(z.string()).nullish(),
				coupon_discounts: z.array(z.string()).nullish(),
				reward_points_balance: z.union([z.string(), z.number()]).nullish(),
				reward_currency_amount: z.union([z.string(), z.number()]).nullish(),
				base_reward_currency_amount: z
					.union([z.string(), z.number()])
					.nullish(),
			})
			.nullish(),
	}),
	'orders.putCreate': z.looseObject({
		adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		applied_rule_ids: z.string().nullish(),
		base_adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		base_adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		base_currency_code: z.string().nullish(),
		base_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_discount_canceled: z.union([z.string(), z.number()]).nullish(),
		base_discount_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_discount_refunded: z.union([z.string(), z.number()]).nullish(),
		base_grand_total: z.union([z.string(), z.number()]),
		base_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		base_discount_tax_compensation_invoiced: z
			.union([z.string(), z.number()])
			.nullish(),
		base_discount_tax_compensation_refunded: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_canceled: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_tax_compensation_amnt: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_shipping_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_shipping_refunded: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		base_subtotal: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_canceled: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_refunded: z.union([z.string(), z.number()]).nullish(),
		base_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_tax_canceled: z.union([z.string(), z.number()]).nullish(),
		base_tax_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		base_total_canceled: z.union([z.string(), z.number()]).nullish(),
		base_total_due: z.union([z.string(), z.number()]).nullish(),
		base_total_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_total_invoiced_cost: z.union([z.string(), z.number()]).nullish(),
		base_total_offline_refunded: z.union([z.string(), z.number()]).nullish(),
		base_total_online_refunded: z.union([z.string(), z.number()]).nullish(),
		base_total_paid: z.union([z.string(), z.number()]).nullish(),
		base_total_qty_ordered: z.union([z.string(), z.number()]).nullish(),
		base_total_refunded: z.union([z.string(), z.number()]).nullish(),
		base_to_global_rate: z.union([z.string(), z.number()]).nullish(),
		base_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		billing_address_id: z.union([z.string(), z.number()]).nullish(),
		can_ship_partially: z.union([z.string(), z.number()]).nullish(),
		can_ship_partially_item: z.union([z.string(), z.number()]).nullish(),
		coupon_code: z.string().nullish(),
		created_at: z.string().nullish(),
		customer_dob: z.string().nullish(),
		customer_email: z.string(),
		customer_firstname: z.string().nullish(),
		customer_gender: z.union([z.string(), z.number()]).nullish(),
		customer_group_id: z.union([z.string(), z.number()]).nullish(),
		customer_id: z.union([z.string(), z.number()]).nullish(),
		customer_is_guest: z.union([z.string(), z.number()]).nullish(),
		customer_lastname: z.string().nullish(),
		customer_middlename: z.string().nullish(),
		customer_note: z.string().nullish(),
		customer_note_notify: z.union([z.string(), z.number()]).nullish(),
		customer_prefix: z.string().nullish(),
		customer_suffix: z.string().nullish(),
		customer_taxvat: z.string().nullish(),
		discount_amount: z.union([z.string(), z.number()]).nullish(),
		discount_canceled: z.union([z.string(), z.number()]).nullish(),
		discount_description: z.string().nullish(),
		discount_invoiced: z.union([z.string(), z.number()]).nullish(),
		discount_refunded: z.union([z.string(), z.number()]).nullish(),
		edit_increment: z.union([z.string(), z.number()]).nullish(),
		email_sent: z.union([z.string(), z.number()]).nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		ext_customer_id: z.string().nullish(),
		ext_order_id: z.string().nullish(),
		forced_shipment_with_invoice: z.union([z.string(), z.number()]).nullish(),
		global_currency_code: z.string().nullish(),
		grand_total: z.union([z.string(), z.number()]),
		discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		discount_tax_compensation_invoiced: z
			.union([z.string(), z.number()])
			.nullish(),
		discount_tax_compensation_refunded: z
			.union([z.string(), z.number()])
			.nullish(),
		hold_before_state: z.string().nullish(),
		hold_before_status: z.string().nullish(),
		increment_id: z.string().nullish(),
		is_virtual: z.union([z.string(), z.number()]).nullish(),
		order_currency_code: z.string().nullish(),
		original_increment_id: z.string().nullish(),
		payment_authorization_amount: z.union([z.string(), z.number()]).nullish(),
		payment_auth_expiration: z.union([z.string(), z.number()]).nullish(),
		protect_code: z.string().nullish(),
		quote_address_id: z.union([z.string(), z.number()]).nullish(),
		quote_id: z.union([z.string(), z.number()]).nullish(),
		relation_child_id: z.string().nullish(),
		relation_child_real_id: z.string().nullish(),
		relation_parent_id: z.string().nullish(),
		relation_parent_real_id: z.string().nullish(),
		remote_ip: z.string().nullish(),
		shipping_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_canceled: z.union([z.string(), z.number()]).nullish(),
		shipping_description: z.string().nullish(),
		shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		shipping_invoiced: z.union([z.string(), z.number()]).nullish(),
		shipping_refunded: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		state: z.string().nullish(),
		status: z.string().nullish(),
		store_currency_code: z.string().nullish(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		store_name: z.string().nullish(),
		store_to_base_rate: z.union([z.string(), z.number()]).nullish(),
		store_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		subtotal: z.union([z.string(), z.number()]).nullish(),
		subtotal_canceled: z.union([z.string(), z.number()]).nullish(),
		subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		subtotal_invoiced: z.union([z.string(), z.number()]).nullish(),
		subtotal_refunded: z.union([z.string(), z.number()]).nullish(),
		tax_amount: z.union([z.string(), z.number()]).nullish(),
		tax_canceled: z.union([z.string(), z.number()]).nullish(),
		tax_invoiced: z.union([z.string(), z.number()]).nullish(),
		tax_refunded: z.union([z.string(), z.number()]).nullish(),
		total_canceled: z.union([z.string(), z.number()]).nullish(),
		total_due: z.union([z.string(), z.number()]).nullish(),
		total_invoiced: z.union([z.string(), z.number()]).nullish(),
		total_item_count: z.union([z.string(), z.number()]).nullish(),
		total_offline_refunded: z.union([z.string(), z.number()]).nullish(),
		total_online_refunded: z.union([z.string(), z.number()]).nullish(),
		total_paid: z.union([z.string(), z.number()]).nullish(),
		total_qty_ordered: z.union([z.string(), z.number()]).nullish(),
		total_refunded: z.union([z.string(), z.number()]).nullish(),
		updated_at: z.string().nullish(),
		weight: z.union([z.string(), z.number()]).nullish(),
		x_forwarded_for: z.string().nullish(),
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
		billing_address: z
			.looseObject({
				address_type: z.string().nullish(),
				city: z.string().nullish(),
				company: z.string().nullish(),
				country_id: z.string().nullish(),
				customer_address_id: z.union([z.string(), z.number()]).nullish(),
				customer_id: z.union([z.string(), z.number()]).nullish(),
				email: z.string().nullish(),
				entity_id: z.union([z.string(), z.number()]).nullish(),
				fax: z.string().nullish(),
				firstname: z.string().nullish(),
				lastname: z.string().nullish(),
				middlename: z.string().nullish(),
				parent_id: z.union([z.string(), z.number()]).nullish(),
				postcode: z.string().nullish(),
				prefix: z.string().nullish(),
				region: z.string().nullish(),
				region_code: z.string().nullish(),
				region_id: z.union([z.string(), z.number()]).nullish(),
				street: z.array(z.string()).nullish(),
				suffix: z.string().nullish(),
				telephone: z.string().nullish(),
				vat_id: z.string().nullish(),
				vat_is_valid: z.union([z.string(), z.number()]).nullish(),
				vat_request_date: z.string().nullish(),
				vat_request_id: z.string().nullish(),
				vat_request_success: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		payment: z
			.looseObject({
				account_status: z.string().nullish(),
				additional_data: z.string().nullish(),
				additional_information: z.array(z.string()).nullish(),
				address_status: z.string().nullish(),
				amount_authorized: z.union([z.string(), z.number()]).nullish(),
				amount_canceled: z.union([z.string(), z.number()]).nullish(),
				amount_ordered: z.union([z.string(), z.number()]).nullish(),
				amount_paid: z.union([z.string(), z.number()]).nullish(),
				amount_refunded: z.union([z.string(), z.number()]).nullish(),
				anet_trans_method: z.string().nullish(),
				base_amount_authorized: z.union([z.string(), z.number()]).nullish(),
				base_amount_canceled: z.union([z.string(), z.number()]).nullish(),
				base_amount_ordered: z.union([z.string(), z.number()]).nullish(),
				base_amount_paid: z.union([z.string(), z.number()]).nullish(),
				base_amount_paid_online: z.union([z.string(), z.number()]).nullish(),
				base_amount_refunded: z.union([z.string(), z.number()]).nullish(),
				base_amount_refunded_online: z
					.union([z.string(), z.number()])
					.nullish(),
				base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
				base_shipping_captured: z.union([z.string(), z.number()]).nullish(),
				base_shipping_refunded: z.union([z.string(), z.number()]).nullish(),
				cc_approval: z.string().nullish(),
				cc_avs_status: z.string().nullish(),
				cc_cid_status: z.string().nullish(),
				cc_debug_request_body: z.string().nullish(),
				cc_debug_response_body: z.string().nullish(),
				cc_debug_response_serialized: z.string().nullish(),
				cc_exp_month: z.string().nullish(),
				cc_exp_year: z.string().nullish(),
				cc_last4: z.string().nullish(),
				cc_number_enc: z.string().nullish(),
				cc_owner: z.string().nullish(),
				cc_secure_verify: z.string().nullish(),
				cc_ss_issue: z.string().nullish(),
				cc_ss_start_month: z.string().nullish(),
				cc_ss_start_year: z.string().nullish(),
				cc_status: z.string().nullish(),
				cc_status_description: z.string().nullish(),
				cc_trans_id: z.string().nullish(),
				cc_type: z.string().nullish(),
				echeck_account_name: z.string().nullish(),
				echeck_account_type: z.string().nullish(),
				echeck_bank_name: z.string().nullish(),
				echeck_routing_number: z.string().nullish(),
				echeck_type: z.string().nullish(),
				entity_id: z.union([z.string(), z.number()]).nullish(),
				last_trans_id: z.string().nullish(),
				method: z.string().nullish(),
				parent_id: z.union([z.string(), z.number()]).nullish(),
				po_number: z.string().nullish(),
				protection_eligibility: z.string().nullish(),
				quote_payment_id: z.union([z.string(), z.number()]).nullish(),
				shipping_amount: z.union([z.string(), z.number()]).nullish(),
				shipping_captured: z.union([z.string(), z.number()]).nullish(),
				shipping_refunded: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		status_histories: z
			.array(
				z.looseObject({
					created_at: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		extension_attributes: z
			.looseObject({
				shipping_assignments: z.array(z.record(z.string(), z.json())).nullish(),
				payment_additional_info: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				company_order_attributes: z.looseObject({}).nullish(),
				custom_fees: z.array(z.record(z.string(), z.json())).nullish(),
				applied_taxes: z.array(z.record(z.string(), z.json())).nullish(),
				item_applied_taxes: z.array(z.record(z.string(), z.json())).nullish(),
				converting_from_quote: z.boolean().nullish(),
				taxes: z.array(z.record(z.string(), z.json())).nullish(),
				additional_itemized_taxes: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				base_customer_balance_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
				base_customer_balance_invoiced: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_invoiced: z.union([z.string(), z.number()]).nullish(),
				base_customer_balance_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_refunded: z.union([z.string(), z.number()]).nullish(),
				base_customer_balance_total_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_total_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				gift_cards: z.array(z.record(z.string(), z.json())).nullish(),
				base_gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_invoiced: z.union([z.string(), z.number()]).nullish(),
				gift_cards_invoiced: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_refunded: z.union([z.string(), z.number()]).nullish(),
				gift_cards_refunded: z.union([z.string(), z.number()]).nullish(),
				gift_message: z
					.looseObject({ message: z.string().nullish() })
					.nullish(),
				gw_id: z.string().nullish(),
				gw_allow_gift_receipt: z.string().nullish(),
				gw_add_card: z.string().nullish(),
				gw_base_price: z.string().nullish(),
				gw_price: z.string().nullish(),
				gw_items_base_price: z.string().nullish(),
				gw_items_price: z.string().nullish(),
				gw_card_base_price: z.string().nullish(),
				gw_card_price: z.string().nullish(),
				gw_base_tax_amount: z.string().nullish(),
				gw_tax_amount: z.string().nullish(),
				gw_items_base_tax_amount: z.string().nullish(),
				gw_items_tax_amount: z.string().nullish(),
				gw_card_base_tax_amount: z.string().nullish(),
				gw_card_tax_amount: z.string().nullish(),
				gw_base_price_incl_tax: z.string().nullish(),
				gw_price_incl_tax: z.string().nullish(),
				gw_items_base_price_incl_tax: z.string().nullish(),
				gw_items_price_incl_tax: z.string().nullish(),
				gw_card_base_price_incl_tax: z.string().nullish(),
				gw_card_price_incl_tax: z.string().nullish(),
				gw_base_price_invoiced: z.string().nullish(),
				gw_price_invoiced: z.string().nullish(),
				gw_items_base_price_invoiced: z.string().nullish(),
				gw_items_price_invoiced: z.string().nullish(),
				gw_card_base_price_invoiced: z.string().nullish(),
				gw_card_price_invoiced: z.string().nullish(),
				gw_base_tax_amount_invoiced: z.string().nullish(),
				gw_tax_amount_invoiced: z.string().nullish(),
				gw_items_base_tax_invoiced: z.string().nullish(),
				gw_items_tax_invoiced: z.string().nullish(),
				gw_card_base_tax_invoiced: z.string().nullish(),
				gw_card_tax_invoiced: z.string().nullish(),
				gw_base_price_refunded: z.string().nullish(),
				gw_price_refunded: z.string().nullish(),
				gw_items_base_price_refunded: z.string().nullish(),
				gw_items_price_refunded: z.string().nullish(),
				gw_card_base_price_refunded: z.string().nullish(),
				gw_card_price_refunded: z.string().nullish(),
				gw_base_tax_amount_refunded: z.string().nullish(),
				gw_tax_amount_refunded: z.string().nullish(),
				gw_items_base_tax_refunded: z.string().nullish(),
				gw_items_tax_refunded: z.string().nullish(),
				gw_card_base_tax_refunded: z.string().nullish(),
				gw_card_tax_refunded: z.string().nullish(),
				pickup_location_code: z.string().nullish(),
				notification_sent: z.union([z.string(), z.number()]).nullish(),
				send_notification: z.union([z.string(), z.number()]).nullish(),
				coupon_codes: z.array(z.string()).nullish(),
				coupon_discounts: z.array(z.string()).nullish(),
				reward_points_balance: z.union([z.string(), z.number()]).nullish(),
				reward_currency_amount: z.union([z.string(), z.number()]).nullish(),
				base_reward_currency_amount: z
					.union([z.string(), z.number()])
					.nullish(),
			})
			.nullish(),
	}),
	'orders.getItems': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'orders.getItemsId': z.looseObject({
		additional_data: z.string().nullish(),
		amount_refunded: z.union([z.string(), z.number()]).nullish(),
		applied_rule_ids: z.string().nullish(),
		base_amount_refunded: z.union([z.string(), z.number()]).nullish(),
		base_cost: z.union([z.string(), z.number()]).nullish(),
		base_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_discount_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_discount_refunded: z.union([z.string(), z.number()]).nullish(),
		base_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		base_discount_tax_compensation_invoiced: z
			.union([z.string(), z.number()])
			.nullish(),
		base_discount_tax_compensation_refunded: z
			.union([z.string(), z.number()])
			.nullish(),
		base_original_price: z.union([z.string(), z.number()]).nullish(),
		base_price: z.union([z.string(), z.number()]).nullish(),
		base_price_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_row_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_row_total: z.union([z.string(), z.number()]).nullish(),
		base_row_total_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_tax_before_discount: z.union([z.string(), z.number()]).nullish(),
		base_tax_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		base_weee_tax_applied_amount: z.union([z.string(), z.number()]).nullish(),
		base_weee_tax_applied_row_amnt: z.union([z.string(), z.number()]).nullish(),
		base_weee_tax_disposition: z.union([z.string(), z.number()]).nullish(),
		base_weee_tax_row_disposition: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		discount_amount: z.union([z.string(), z.number()]).nullish(),
		discount_invoiced: z.union([z.string(), z.number()]).nullish(),
		discount_percent: z.union([z.string(), z.number()]).nullish(),
		discount_refunded: z.union([z.string(), z.number()]).nullish(),
		event_id: z.union([z.string(), z.number()]).nullish(),
		ext_order_item_id: z.string().nullish(),
		free_shipping: z.union([z.string(), z.number()]).nullish(),
		gw_base_price: z.union([z.string(), z.number()]).nullish(),
		gw_base_price_invoiced: z.union([z.string(), z.number()]).nullish(),
		gw_base_price_refunded: z.union([z.string(), z.number()]).nullish(),
		gw_base_tax_amount: z.union([z.string(), z.number()]).nullish(),
		gw_base_tax_amount_invoiced: z.union([z.string(), z.number()]).nullish(),
		gw_base_tax_amount_refunded: z.union([z.string(), z.number()]).nullish(),
		gw_id: z.union([z.string(), z.number()]).nullish(),
		gw_price: z.union([z.string(), z.number()]).nullish(),
		gw_price_invoiced: z.union([z.string(), z.number()]).nullish(),
		gw_price_refunded: z.union([z.string(), z.number()]).nullish(),
		gw_tax_amount: z.union([z.string(), z.number()]).nullish(),
		gw_tax_amount_invoiced: z.union([z.string(), z.number()]).nullish(),
		gw_tax_amount_refunded: z.union([z.string(), z.number()]).nullish(),
		discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		discount_tax_compensation_canceled: z
			.union([z.string(), z.number()])
			.nullish(),
		discount_tax_compensation_invoiced: z
			.union([z.string(), z.number()])
			.nullish(),
		discount_tax_compensation_refunded: z
			.union([z.string(), z.number()])
			.nullish(),
		is_qty_decimal: z.union([z.string(), z.number()]).nullish(),
		is_virtual: z.union([z.string(), z.number()]).nullish(),
		item_id: z.union([z.string(), z.number()]).nullish(),
		locked_do_invoice: z.union([z.string(), z.number()]).nullish(),
		locked_do_ship: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		no_discount: z.union([z.string(), z.number()]).nullish(),
		order_id: z.union([z.string(), z.number()]).nullish(),
		original_price: z.union([z.string(), z.number()]).nullish(),
		parent_item_id: z.union([z.string(), z.number()]).nullish(),
		price: z.union([z.string(), z.number()]).nullish(),
		price_incl_tax: z.union([z.string(), z.number()]).nullish(),
		product_id: z.union([z.string(), z.number()]).nullish(),
		product_type: z.string().nullish(),
		qty_backordered: z.union([z.string(), z.number()]).nullish(),
		qty_canceled: z.union([z.string(), z.number()]).nullish(),
		qty_invoiced: z.union([z.string(), z.number()]).nullish(),
		qty_ordered: z.union([z.string(), z.number()]).nullish(),
		qty_refunded: z.union([z.string(), z.number()]).nullish(),
		qty_returned: z.union([z.string(), z.number()]).nullish(),
		qty_shipped: z.union([z.string(), z.number()]).nullish(),
		quote_item_id: z.union([z.string(), z.number()]).nullish(),
		row_invoiced: z.union([z.string(), z.number()]).nullish(),
		row_total: z.union([z.string(), z.number()]).nullish(),
		row_total_incl_tax: z.union([z.string(), z.number()]).nullish(),
		row_weight: z.union([z.string(), z.number()]).nullish(),
		sku: z.string(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		tax_amount: z.union([z.string(), z.number()]).nullish(),
		tax_before_discount: z.union([z.string(), z.number()]).nullish(),
		tax_canceled: z.union([z.string(), z.number()]).nullish(),
		tax_invoiced: z.union([z.string(), z.number()]).nullish(),
		tax_percent: z.union([z.string(), z.number()]).nullish(),
		tax_refunded: z.union([z.string(), z.number()]).nullish(),
		updated_at: z.string().nullish(),
		weee_tax_applied: z.string().nullish(),
		weee_tax_applied_amount: z.union([z.string(), z.number()]).nullish(),
		weee_tax_applied_row_amount: z.union([z.string(), z.number()]).nullish(),
		weee_tax_disposition: z.union([z.string(), z.number()]).nullish(),
		weee_tax_row_disposition: z.union([z.string(), z.number()]).nullish(),
		weight: z.union([z.string(), z.number()]).nullish(),
		parent_item: z
			.looseObject({
				additional_data: z.string().nullish(),
				amount_refunded: z.union([z.string(), z.number()]).nullish(),
				applied_rule_ids: z.string().nullish(),
				base_amount_refunded: z.union([z.string(), z.number()]).nullish(),
				base_cost: z.union([z.string(), z.number()]).nullish(),
				base_discount_amount: z.union([z.string(), z.number()]).nullish(),
				base_discount_invoiced: z.union([z.string(), z.number()]).nullish(),
				base_discount_refunded: z.union([z.string(), z.number()]).nullish(),
				base_discount_tax_compensation_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				base_discount_tax_compensation_invoiced: z
					.union([z.string(), z.number()])
					.nullish(),
				base_discount_tax_compensation_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				base_original_price: z.union([z.string(), z.number()]).nullish(),
				base_price: z.union([z.string(), z.number()]).nullish(),
				base_price_incl_tax: z.union([z.string(), z.number()]).nullish(),
				base_row_invoiced: z.union([z.string(), z.number()]).nullish(),
				base_row_total: z.union([z.string(), z.number()]).nullish(),
				base_row_total_incl_tax: z.union([z.string(), z.number()]).nullish(),
				base_tax_amount: z.union([z.string(), z.number()]).nullish(),
				base_tax_before_discount: z.union([z.string(), z.number()]).nullish(),
				base_tax_invoiced: z.union([z.string(), z.number()]).nullish(),
				base_tax_refunded: z.union([z.string(), z.number()]).nullish(),
				base_weee_tax_applied_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				base_weee_tax_applied_row_amnt: z
					.union([z.string(), z.number()])
					.nullish(),
				base_weee_tax_disposition: z.union([z.string(), z.number()]).nullish(),
				base_weee_tax_row_disposition: z
					.union([z.string(), z.number()])
					.nullish(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				discount_amount: z.union([z.string(), z.number()]).nullish(),
				discount_invoiced: z.union([z.string(), z.number()]).nullish(),
				discount_percent: z.union([z.string(), z.number()]).nullish(),
				discount_refunded: z.union([z.string(), z.number()]).nullish(),
				event_id: z.union([z.string(), z.number()]).nullish(),
				ext_order_item_id: z.string().nullish(),
				free_shipping: z.union([z.string(), z.number()]).nullish(),
				gw_base_price: z.union([z.string(), z.number()]).nullish(),
				gw_base_price_invoiced: z.union([z.string(), z.number()]).nullish(),
				gw_base_price_refunded: z.union([z.string(), z.number()]).nullish(),
				gw_base_tax_amount: z.union([z.string(), z.number()]).nullish(),
				gw_base_tax_amount_invoiced: z
					.union([z.string(), z.number()])
					.nullish(),
				gw_base_tax_amount_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				gw_id: z.union([z.string(), z.number()]).nullish(),
				gw_price: z.union([z.string(), z.number()]).nullish(),
				gw_price_invoiced: z.union([z.string(), z.number()]).nullish(),
				gw_price_refunded: z.union([z.string(), z.number()]).nullish(),
				gw_tax_amount: z.union([z.string(), z.number()]).nullish(),
				gw_tax_amount_invoiced: z.union([z.string(), z.number()]).nullish(),
				gw_tax_amount_refunded: z.union([z.string(), z.number()]).nullish(),
				discount_tax_compensation_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				discount_tax_compensation_canceled: z
					.union([z.string(), z.number()])
					.nullish(),
				discount_tax_compensation_invoiced: z
					.union([z.string(), z.number()])
					.nullish(),
				discount_tax_compensation_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				is_qty_decimal: z.union([z.string(), z.number()]).nullish(),
				is_virtual: z.union([z.string(), z.number()]).nullish(),
				item_id: z.union([z.string(), z.number()]).nullish(),
				locked_do_invoice: z.union([z.string(), z.number()]).nullish(),
				locked_do_ship: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				no_discount: z.union([z.string(), z.number()]).nullish(),
				order_id: z.union([z.string(), z.number()]).nullish(),
				original_price: z.union([z.string(), z.number()]).nullish(),
				parent_item_id: z.union([z.string(), z.number()]).nullish(),
				price: z.union([z.string(), z.number()]).nullish(),
				price_incl_tax: z.union([z.string(), z.number()]).nullish(),
				product_id: z.union([z.string(), z.number()]).nullish(),
				product_type: z.string().nullish(),
				qty_backordered: z.union([z.string(), z.number()]).nullish(),
				qty_canceled: z.union([z.string(), z.number()]).nullish(),
				qty_invoiced: z.union([z.string(), z.number()]).nullish(),
				qty_ordered: z.union([z.string(), z.number()]).nullish(),
				qty_refunded: z.union([z.string(), z.number()]).nullish(),
				qty_returned: z.union([z.string(), z.number()]).nullish(),
				qty_shipped: z.union([z.string(), z.number()]).nullish(),
				quote_item_id: z.union([z.string(), z.number()]).nullish(),
				row_invoiced: z.union([z.string(), z.number()]).nullish(),
				row_total: z.union([z.string(), z.number()]).nullish(),
				row_total_incl_tax: z.union([z.string(), z.number()]).nullish(),
				row_weight: z.union([z.string(), z.number()]).nullish(),
				sku: z.string().nullish(),
				store_id: z.union([z.string(), z.number()]).nullish(),
				tax_amount: z.union([z.string(), z.number()]).nullish(),
				tax_before_discount: z.union([z.string(), z.number()]).nullish(),
				tax_canceled: z.union([z.string(), z.number()]).nullish(),
				tax_invoiced: z.union([z.string(), z.number()]).nullish(),
				tax_percent: z.union([z.string(), z.number()]).nullish(),
				tax_refunded: z.union([z.string(), z.number()]).nullish(),
				updated_at: z.string().nullish(),
				weee_tax_applied: z.string().nullish(),
				weee_tax_applied_amount: z.union([z.string(), z.number()]).nullish(),
				weee_tax_applied_row_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				weee_tax_disposition: z.union([z.string(), z.number()]).nullish(),
				weee_tax_row_disposition: z.union([z.string(), z.number()]).nullish(),
				weight: z.union([z.string(), z.number()]).nullish(),
				parent_item: z
					.looseObject({
						created_at: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				product_option: z.looseObject({}).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		product_option: z
			.looseObject({ extension_attributes: z.looseObject({}).nullish() })
			.nullish(),
		extension_attributes: z
			.looseObject({
				itemized_taxes: z.array(z.record(z.string(), z.json())).nullish(),
				gift_message: z
					.looseObject({ message: z.string().nullish() })
					.nullish(),
				gw_id: z.string().nullish(),
				gw_base_price: z.string().nullish(),
				gw_price: z.string().nullish(),
				gw_base_tax_amount: z.string().nullish(),
				gw_tax_amount: z.string().nullish(),
				gw_base_price_invoiced: z.string().nullish(),
				gw_price_invoiced: z.string().nullish(),
				gw_base_tax_amount_invoiced: z.string().nullish(),
				gw_tax_amount_invoiced: z.string().nullish(),
				gw_base_price_refunded: z.string().nullish(),
				gw_price_refunded: z.string().nullish(),
				gw_base_tax_amount_refunded: z.string().nullish(),
				gw_tax_amount_refunded: z.string().nullish(),
			})
			.nullish(),
	}),
	'orders.getId': z.looseObject({
		adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		applied_rule_ids: z.string().nullish(),
		base_adjustment_negative: z.union([z.string(), z.number()]).nullish(),
		base_adjustment_positive: z.union([z.string(), z.number()]).nullish(),
		base_currency_code: z.string().nullish(),
		base_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_discount_canceled: z.union([z.string(), z.number()]).nullish(),
		base_discount_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_discount_refunded: z.union([z.string(), z.number()]).nullish(),
		base_grand_total: z.union([z.string(), z.number()]),
		base_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		base_discount_tax_compensation_invoiced: z
			.union([z.string(), z.number()])
			.nullish(),
		base_discount_tax_compensation_refunded: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_canceled: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_discount_tax_compensation_amnt: z
			.union([z.string(), z.number()])
			.nullish(),
		base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_shipping_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_shipping_refunded: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_shipping_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		base_subtotal: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_canceled: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_subtotal_refunded: z.union([z.string(), z.number()]).nullish(),
		base_tax_amount: z.union([z.string(), z.number()]).nullish(),
		base_tax_canceled: z.union([z.string(), z.number()]).nullish(),
		base_tax_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		base_total_canceled: z.union([z.string(), z.number()]).nullish(),
		base_total_due: z.union([z.string(), z.number()]).nullish(),
		base_total_invoiced: z.union([z.string(), z.number()]).nullish(),
		base_total_invoiced_cost: z.union([z.string(), z.number()]).nullish(),
		base_total_offline_refunded: z.union([z.string(), z.number()]).nullish(),
		base_total_online_refunded: z.union([z.string(), z.number()]).nullish(),
		base_total_paid: z.union([z.string(), z.number()]).nullish(),
		base_total_qty_ordered: z.union([z.string(), z.number()]).nullish(),
		base_total_refunded: z.union([z.string(), z.number()]).nullish(),
		base_to_global_rate: z.union([z.string(), z.number()]).nullish(),
		base_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		billing_address_id: z.union([z.string(), z.number()]).nullish(),
		can_ship_partially: z.union([z.string(), z.number()]).nullish(),
		can_ship_partially_item: z.union([z.string(), z.number()]).nullish(),
		coupon_code: z.string().nullish(),
		created_at: z.string().nullish(),
		customer_dob: z.string().nullish(),
		customer_email: z.string(),
		customer_firstname: z.string().nullish(),
		customer_gender: z.union([z.string(), z.number()]).nullish(),
		customer_group_id: z.union([z.string(), z.number()]).nullish(),
		customer_id: z.union([z.string(), z.number()]).nullish(),
		customer_is_guest: z.union([z.string(), z.number()]).nullish(),
		customer_lastname: z.string().nullish(),
		customer_middlename: z.string().nullish(),
		customer_note: z.string().nullish(),
		customer_note_notify: z.union([z.string(), z.number()]).nullish(),
		customer_prefix: z.string().nullish(),
		customer_suffix: z.string().nullish(),
		customer_taxvat: z.string().nullish(),
		discount_amount: z.union([z.string(), z.number()]).nullish(),
		discount_canceled: z.union([z.string(), z.number()]).nullish(),
		discount_description: z.string().nullish(),
		discount_invoiced: z.union([z.string(), z.number()]).nullish(),
		discount_refunded: z.union([z.string(), z.number()]).nullish(),
		edit_increment: z.union([z.string(), z.number()]).nullish(),
		email_sent: z.union([z.string(), z.number()]).nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		ext_customer_id: z.string().nullish(),
		ext_order_id: z.string().nullish(),
		forced_shipment_with_invoice: z.union([z.string(), z.number()]).nullish(),
		global_currency_code: z.string().nullish(),
		grand_total: z.union([z.string(), z.number()]),
		discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		discount_tax_compensation_invoiced: z
			.union([z.string(), z.number()])
			.nullish(),
		discount_tax_compensation_refunded: z
			.union([z.string(), z.number()])
			.nullish(),
		hold_before_state: z.string().nullish(),
		hold_before_status: z.string().nullish(),
		increment_id: z.string().nullish(),
		is_virtual: z.union([z.string(), z.number()]).nullish(),
		order_currency_code: z.string().nullish(),
		original_increment_id: z.string().nullish(),
		payment_authorization_amount: z.union([z.string(), z.number()]).nullish(),
		payment_auth_expiration: z.union([z.string(), z.number()]).nullish(),
		protect_code: z.string().nullish(),
		quote_address_id: z.union([z.string(), z.number()]).nullish(),
		quote_id: z.union([z.string(), z.number()]).nullish(),
		relation_child_id: z.string().nullish(),
		relation_child_real_id: z.string().nullish(),
		relation_parent_id: z.string().nullish(),
		relation_parent_real_id: z.string().nullish(),
		remote_ip: z.string().nullish(),
		shipping_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_canceled: z.union([z.string(), z.number()]).nullish(),
		shipping_description: z.string().nullish(),
		shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_discount_tax_compensation_amount: z
			.union([z.string(), z.number()])
			.nullish(),
		shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
		shipping_invoiced: z.union([z.string(), z.number()]).nullish(),
		shipping_refunded: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
		shipping_tax_refunded: z.union([z.string(), z.number()]).nullish(),
		state: z.string().nullish(),
		status: z.string().nullish(),
		store_currency_code: z.string().nullish(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		store_name: z.string().nullish(),
		store_to_base_rate: z.union([z.string(), z.number()]).nullish(),
		store_to_order_rate: z.union([z.string(), z.number()]).nullish(),
		subtotal: z.union([z.string(), z.number()]).nullish(),
		subtotal_canceled: z.union([z.string(), z.number()]).nullish(),
		subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
		subtotal_invoiced: z.union([z.string(), z.number()]).nullish(),
		subtotal_refunded: z.union([z.string(), z.number()]).nullish(),
		tax_amount: z.union([z.string(), z.number()]).nullish(),
		tax_canceled: z.union([z.string(), z.number()]).nullish(),
		tax_invoiced: z.union([z.string(), z.number()]).nullish(),
		tax_refunded: z.union([z.string(), z.number()]).nullish(),
		total_canceled: z.union([z.string(), z.number()]).nullish(),
		total_due: z.union([z.string(), z.number()]).nullish(),
		total_invoiced: z.union([z.string(), z.number()]).nullish(),
		total_item_count: z.union([z.string(), z.number()]).nullish(),
		total_offline_refunded: z.union([z.string(), z.number()]).nullish(),
		total_online_refunded: z.union([z.string(), z.number()]).nullish(),
		total_paid: z.union([z.string(), z.number()]).nullish(),
		total_qty_ordered: z.union([z.string(), z.number()]).nullish(),
		total_refunded: z.union([z.string(), z.number()]).nullish(),
		updated_at: z.string().nullish(),
		weight: z.union([z.string(), z.number()]).nullish(),
		x_forwarded_for: z.string().nullish(),
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
		billing_address: z
			.looseObject({
				address_type: z.string().nullish(),
				city: z.string().nullish(),
				company: z.string().nullish(),
				country_id: z.string().nullish(),
				customer_address_id: z.union([z.string(), z.number()]).nullish(),
				customer_id: z.union([z.string(), z.number()]).nullish(),
				email: z.string().nullish(),
				entity_id: z.union([z.string(), z.number()]).nullish(),
				fax: z.string().nullish(),
				firstname: z.string().nullish(),
				lastname: z.string().nullish(),
				middlename: z.string().nullish(),
				parent_id: z.union([z.string(), z.number()]).nullish(),
				postcode: z.string().nullish(),
				prefix: z.string().nullish(),
				region: z.string().nullish(),
				region_code: z.string().nullish(),
				region_id: z.union([z.string(), z.number()]).nullish(),
				street: z.array(z.string()).nullish(),
				suffix: z.string().nullish(),
				telephone: z.string().nullish(),
				vat_id: z.string().nullish(),
				vat_is_valid: z.union([z.string(), z.number()]).nullish(),
				vat_request_date: z.string().nullish(),
				vat_request_id: z.string().nullish(),
				vat_request_success: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
		payment: z
			.looseObject({
				account_status: z.string().nullish(),
				additional_data: z.string().nullish(),
				additional_information: z.array(z.string()).nullish(),
				address_status: z.string().nullish(),
				amount_authorized: z.union([z.string(), z.number()]).nullish(),
				amount_canceled: z.union([z.string(), z.number()]).nullish(),
				amount_ordered: z.union([z.string(), z.number()]).nullish(),
				amount_paid: z.union([z.string(), z.number()]).nullish(),
				amount_refunded: z.union([z.string(), z.number()]).nullish(),
				anet_trans_method: z.string().nullish(),
				base_amount_authorized: z.union([z.string(), z.number()]).nullish(),
				base_amount_canceled: z.union([z.string(), z.number()]).nullish(),
				base_amount_ordered: z.union([z.string(), z.number()]).nullish(),
				base_amount_paid: z.union([z.string(), z.number()]).nullish(),
				base_amount_paid_online: z.union([z.string(), z.number()]).nullish(),
				base_amount_refunded: z.union([z.string(), z.number()]).nullish(),
				base_amount_refunded_online: z
					.union([z.string(), z.number()])
					.nullish(),
				base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
				base_shipping_captured: z.union([z.string(), z.number()]).nullish(),
				base_shipping_refunded: z.union([z.string(), z.number()]).nullish(),
				cc_approval: z.string().nullish(),
				cc_avs_status: z.string().nullish(),
				cc_cid_status: z.string().nullish(),
				cc_debug_request_body: z.string().nullish(),
				cc_debug_response_body: z.string().nullish(),
				cc_debug_response_serialized: z.string().nullish(),
				cc_exp_month: z.string().nullish(),
				cc_exp_year: z.string().nullish(),
				cc_last4: z.string().nullish(),
				cc_number_enc: z.string().nullish(),
				cc_owner: z.string().nullish(),
				cc_secure_verify: z.string().nullish(),
				cc_ss_issue: z.string().nullish(),
				cc_ss_start_month: z.string().nullish(),
				cc_ss_start_year: z.string().nullish(),
				cc_status: z.string().nullish(),
				cc_status_description: z.string().nullish(),
				cc_trans_id: z.string().nullish(),
				cc_type: z.string().nullish(),
				echeck_account_name: z.string().nullish(),
				echeck_account_type: z.string().nullish(),
				echeck_bank_name: z.string().nullish(),
				echeck_routing_number: z.string().nullish(),
				echeck_type: z.string().nullish(),
				entity_id: z.union([z.string(), z.number()]).nullish(),
				last_trans_id: z.string().nullish(),
				method: z.string().nullish(),
				parent_id: z.union([z.string(), z.number()]).nullish(),
				po_number: z.string().nullish(),
				protection_eligibility: z.string().nullish(),
				quote_payment_id: z.union([z.string(), z.number()]).nullish(),
				shipping_amount: z.union([z.string(), z.number()]).nullish(),
				shipping_captured: z.union([z.string(), z.number()]).nullish(),
				shipping_refunded: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		status_histories: z
			.array(
				z.looseObject({
					created_at: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		extension_attributes: z
			.looseObject({
				shipping_assignments: z.array(z.record(z.string(), z.json())).nullish(),
				payment_additional_info: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				company_order_attributes: z.looseObject({}).nullish(),
				custom_fees: z.array(z.record(z.string(), z.json())).nullish(),
				applied_taxes: z.array(z.record(z.string(), z.json())).nullish(),
				item_applied_taxes: z.array(z.record(z.string(), z.json())).nullish(),
				converting_from_quote: z.boolean().nullish(),
				taxes: z.array(z.record(z.string(), z.json())).nullish(),
				additional_itemized_taxes: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				base_customer_balance_amount: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
				base_customer_balance_invoiced: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_invoiced: z.union([z.string(), z.number()]).nullish(),
				base_customer_balance_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_refunded: z.union([z.string(), z.number()]).nullish(),
				base_customer_balance_total_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				customer_balance_total_refunded: z
					.union([z.string(), z.number()])
					.nullish(),
				gift_cards: z.array(z.record(z.string(), z.json())).nullish(),
				base_gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				gift_cards_amount: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_invoiced: z.union([z.string(), z.number()]).nullish(),
				gift_cards_invoiced: z.union([z.string(), z.number()]).nullish(),
				base_gift_cards_refunded: z.union([z.string(), z.number()]).nullish(),
				gift_cards_refunded: z.union([z.string(), z.number()]).nullish(),
				gift_message: z
					.looseObject({ message: z.string().nullish() })
					.nullish(),
				gw_id: z.string().nullish(),
				gw_allow_gift_receipt: z.string().nullish(),
				gw_add_card: z.string().nullish(),
				gw_base_price: z.string().nullish(),
				gw_price: z.string().nullish(),
				gw_items_base_price: z.string().nullish(),
				gw_items_price: z.string().nullish(),
				gw_card_base_price: z.string().nullish(),
				gw_card_price: z.string().nullish(),
				gw_base_tax_amount: z.string().nullish(),
				gw_tax_amount: z.string().nullish(),
				gw_items_base_tax_amount: z.string().nullish(),
				gw_items_tax_amount: z.string().nullish(),
				gw_card_base_tax_amount: z.string().nullish(),
				gw_card_tax_amount: z.string().nullish(),
				gw_base_price_incl_tax: z.string().nullish(),
				gw_price_incl_tax: z.string().nullish(),
				gw_items_base_price_incl_tax: z.string().nullish(),
				gw_items_price_incl_tax: z.string().nullish(),
				gw_card_base_price_incl_tax: z.string().nullish(),
				gw_card_price_incl_tax: z.string().nullish(),
				gw_base_price_invoiced: z.string().nullish(),
				gw_price_invoiced: z.string().nullish(),
				gw_items_base_price_invoiced: z.string().nullish(),
				gw_items_price_invoiced: z.string().nullish(),
				gw_card_base_price_invoiced: z.string().nullish(),
				gw_card_price_invoiced: z.string().nullish(),
				gw_base_tax_amount_invoiced: z.string().nullish(),
				gw_tax_amount_invoiced: z.string().nullish(),
				gw_items_base_tax_invoiced: z.string().nullish(),
				gw_items_tax_invoiced: z.string().nullish(),
				gw_card_base_tax_invoiced: z.string().nullish(),
				gw_card_tax_invoiced: z.string().nullish(),
				gw_base_price_refunded: z.string().nullish(),
				gw_price_refunded: z.string().nullish(),
				gw_items_base_price_refunded: z.string().nullish(),
				gw_items_price_refunded: z.string().nullish(),
				gw_card_base_price_refunded: z.string().nullish(),
				gw_card_price_refunded: z.string().nullish(),
				gw_base_tax_amount_refunded: z.string().nullish(),
				gw_tax_amount_refunded: z.string().nullish(),
				gw_items_base_tax_refunded: z.string().nullish(),
				gw_items_tax_refunded: z.string().nullish(),
				gw_card_base_tax_refunded: z.string().nullish(),
				gw_card_tax_refunded: z.string().nullish(),
				pickup_location_code: z.string().nullish(),
				notification_sent: z.union([z.string(), z.number()]).nullish(),
				send_notification: z.union([z.string(), z.number()]).nullish(),
				coupon_codes: z.array(z.string()).nullish(),
				coupon_discounts: z.array(z.string()).nullish(),
				reward_points_balance: z.union([z.string(), z.number()]).nullish(),
				reward_currency_amount: z.union([z.string(), z.number()]).nullish(),
				base_reward_currency_amount: z
					.union([z.string(), z.number()])
					.nullish(),
			})
			.nullish(),
	}),
	'orders.postIdCancel': z.boolean(),
	'orders.postIdComments': z.boolean(),
	'orders.getIdComments': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'orders.postIdHold': z.boolean(),
	'orders.getIdStatuses': z.string(),
	'orders.postIdUnhold': z.boolean(),
	'orders.putParentId': z.looseObject({
		address_type: z.string(),
		city: z.string(),
		company: z.string().nullish(),
		country_id: z.string(),
		customer_address_id: z.union([z.string(), z.number()]).nullish(),
		customer_id: z.union([z.string(), z.number()]).nullish(),
		email: z.string().nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		fax: z.string().nullish(),
		firstname: z.string(),
		lastname: z.string(),
		middlename: z.string().nullish(),
		parent_id: z.union([z.string(), z.number()]).nullish(),
		postcode: z.string(),
		prefix: z.string().nullish(),
		region: z.string().nullish(),
		region_code: z.string().nullish(),
		region_id: z.union([z.string(), z.number()]).nullish(),
		street: z.array(z.string()).nullish(),
		suffix: z.string().nullish(),
		telephone: z.string(),
		vat_id: z.string().nullish(),
		vat_is_valid: z.union([z.string(), z.number()]).nullish(),
		vat_request_date: z.string().nullish(),
		vat_request_id: z.string().nullish(),
		vat_request_success: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'products.postAttributesets': z.looseObject({
		attribute_set_id: z.union([z.string(), z.number()]).nullish(),
		attribute_set_name: z.string(),
		sort_order: z.union([z.string(), z.number()]),
		entity_type_id: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'products.postAttributesetsAttributes': z.union([z.string(), z.number()]),
	'products.postAttributesetsGroups': z.looseObject({
		attribute_group_id: z.string().nullish(),
		attribute_group_name: z.string().nullish(),
		attribute_set_id: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z
			.looseObject({
				attribute_group_code: z.string().nullish(),
				sort_order: z.string().nullish(),
			})
			.nullish(),
	}),
	'products.getAttributesetsGroupsList': z.looseObject({
		items: z.array(z.looseObject({})),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'products.deleteAttributesetsGroupsGroupId': z.boolean(),
	'products.getAttributesetsSetsList': z.looseObject({
		items: z.array(z.looseObject({})),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'products.getAttributesetsAttributeSetId': z.looseObject({
		attribute_set_id: z.union([z.string(), z.number()]).nullish(),
		attribute_set_name: z.string(),
		sort_order: z.union([z.string(), z.number()]),
		entity_type_id: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'products.deleteAttributesetsAttributeSetId': z.boolean(),
	'products.putAttributesetsAttributeSetId': z.looseObject({
		attribute_set_id: z.union([z.string(), z.number()]).nullish(),
		attribute_set_name: z.string(),
		sort_order: z.union([z.string(), z.number()]),
		entity_type_id: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'products.getAttributesetsAttributeSetIdAttributes': z.array(
		z.looseObject({
			extension_attributes: z.looseObject({}).nullish(),
			is_wysiwyg_enabled: z.boolean().nullish(),
			is_html_allowed_on_front: z.boolean().nullish(),
			used_for_sort_by: z.boolean().nullish(),
			is_filterable: z.boolean().nullish(),
			is_filterable_in_search: z.boolean().nullish(),
			is_used_in_grid: z.boolean().nullish(),
			is_visible_in_grid: z.boolean().nullish(),
			is_filterable_in_grid: z.boolean().nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			apply_to: z.array(z.string()).nullish(),
			is_searchable: z.string().nullish(),
			is_visible_in_advanced_search: z.string().nullish(),
			is_comparable: z.string().nullish(),
			is_used_for_promo_rules: z.string().nullish(),
			is_visible_on_front: z.string().nullish(),
			used_in_product_listing: z.string().nullish(),
			is_visible: z.boolean().nullish(),
			scope: z.string().nullish(),
			attribute_id: z.union([z.string(), z.number()]).nullish(),
			attribute_code: z.string().nullish(),
			frontend_input: z.string().nullish(),
			entity_type_id: z.string().nullish(),
			is_required: z.boolean().nullish(),
			options: z.array(z.record(z.string(), z.json())).nullish(),
			is_user_defined: z.boolean().nullish(),
			default_frontend_label: z.string().nullish(),
			frontend_labels: z.array(z.record(z.string(), z.json())).nullish(),
			note: z.string().nullish(),
			backend_type: z.string().nullish(),
			backend_model: z.string().nullish(),
			source_model: z.string().nullish(),
			default_value: z.string().nullish(),
			is_unique: z.string().nullish(),
			frontend_class: z.string().nullish(),
			validation_rules: z.array(z.record(z.string(), z.json())).nullish(),
			custom_attributes: z.array(z.record(z.string(), z.json())).nullish(),
		}),
	),
	'products.deleteAttributesetsAttributeSetIdAttributesAttributeCode':
		z.boolean(),
	'products.putAttributesetsAttributeSetIdGroups': z.looseObject({
		attribute_group_id: z.string().nullish(),
		attribute_group_name: z.string().nullish(),
		attribute_set_id: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z
			.looseObject({
				attribute_group_code: z.string().nullish(),
				sort_order: z.string().nullish(),
			})
			.nullish(),
	}),
	'products.getAttributes': z.looseObject({
		items: z.array(z.looseObject({})),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'products.postAttributes': z.looseObject({
		extension_attributes: z
			.looseObject({ is_pagebuilder_enabled: z.boolean().nullish() })
			.nullish(),
		is_wysiwyg_enabled: z.boolean().nullish(),
		is_html_allowed_on_front: z.boolean().nullish(),
		used_for_sort_by: z.boolean().nullish(),
		is_filterable: z.boolean().nullish(),
		is_filterable_in_search: z.boolean().nullish(),
		is_used_in_grid: z.boolean().nullish(),
		is_visible_in_grid: z.boolean().nullish(),
		is_filterable_in_grid: z.boolean().nullish(),
		position: z.union([z.string(), z.number()]).nullish(),
		apply_to: z.array(z.string()).nullish(),
		is_searchable: z.string().nullish(),
		is_visible_in_advanced_search: z.string().nullish(),
		is_comparable: z.string().nullish(),
		is_used_for_promo_rules: z.string().nullish(),
		is_visible_on_front: z.string().nullish(),
		used_in_product_listing: z.string().nullish(),
		is_visible: z.boolean().nullish(),
		scope: z.string().nullish(),
		attribute_id: z.union([z.string(), z.number()]).nullish(),
		attribute_code: z.string(),
		frontend_input: z.string(),
		entity_type_id: z.string(),
		is_required: z.boolean(),
		options: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
		is_user_defined: z.boolean().nullish(),
		default_frontend_label: z.string().nullish(),
		frontend_labels: z.array(z.looseObject({})),
		note: z.string().nullish(),
		backend_type: z.string().nullish(),
		backend_model: z.string().nullish(),
		source_model: z.string().nullish(),
		default_value: z.string().nullish(),
		is_unique: z.string().nullish(),
		frontend_class: z.string().nullish(),
		validation_rules: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'products.getAttributesTypes': z.array(
		z.looseObject({
			value: z.string().nullish(),
			label: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.getAttributesAttributeCode': z.looseObject({
		extension_attributes: z
			.looseObject({ is_pagebuilder_enabled: z.boolean().nullish() })
			.nullish(),
		is_wysiwyg_enabled: z.boolean().nullish(),
		is_html_allowed_on_front: z.boolean().nullish(),
		used_for_sort_by: z.boolean().nullish(),
		is_filterable: z.boolean().nullish(),
		is_filterable_in_search: z.boolean().nullish(),
		is_used_in_grid: z.boolean().nullish(),
		is_visible_in_grid: z.boolean().nullish(),
		is_filterable_in_grid: z.boolean().nullish(),
		position: z.union([z.string(), z.number()]).nullish(),
		apply_to: z.array(z.string()).nullish(),
		is_searchable: z.string().nullish(),
		is_visible_in_advanced_search: z.string().nullish(),
		is_comparable: z.string().nullish(),
		is_used_for_promo_rules: z.string().nullish(),
		is_visible_on_front: z.string().nullish(),
		used_in_product_listing: z.string().nullish(),
		is_visible: z.boolean().nullish(),
		scope: z.string().nullish(),
		attribute_id: z.union([z.string(), z.number()]).nullish(),
		attribute_code: z.string(),
		frontend_input: z.string(),
		entity_type_id: z.string(),
		is_required: z.boolean(),
		options: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
		is_user_defined: z.boolean().nullish(),
		default_frontend_label: z.string().nullish(),
		frontend_labels: z.array(z.looseObject({})),
		note: z.string().nullish(),
		backend_type: z.string().nullish(),
		backend_model: z.string().nullish(),
		source_model: z.string().nullish(),
		default_value: z.string().nullish(),
		is_unique: z.string().nullish(),
		frontend_class: z.string().nullish(),
		validation_rules: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'products.putAttributesAttributeCode': z.looseObject({
		extension_attributes: z
			.looseObject({ is_pagebuilder_enabled: z.boolean().nullish() })
			.nullish(),
		is_wysiwyg_enabled: z.boolean().nullish(),
		is_html_allowed_on_front: z.boolean().nullish(),
		used_for_sort_by: z.boolean().nullish(),
		is_filterable: z.boolean().nullish(),
		is_filterable_in_search: z.boolean().nullish(),
		is_used_in_grid: z.boolean().nullish(),
		is_visible_in_grid: z.boolean().nullish(),
		is_filterable_in_grid: z.boolean().nullish(),
		position: z.union([z.string(), z.number()]).nullish(),
		apply_to: z.array(z.string()).nullish(),
		is_searchable: z.string().nullish(),
		is_visible_in_advanced_search: z.string().nullish(),
		is_comparable: z.string().nullish(),
		is_used_for_promo_rules: z.string().nullish(),
		is_visible_on_front: z.string().nullish(),
		used_in_product_listing: z.string().nullish(),
		is_visible: z.boolean().nullish(),
		scope: z.string().nullish(),
		attribute_id: z.union([z.string(), z.number()]).nullish(),
		attribute_code: z.string(),
		frontend_input: z.string(),
		entity_type_id: z.string(),
		is_required: z.boolean(),
		options: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
		is_user_defined: z.boolean().nullish(),
		default_frontend_label: z.string().nullish(),
		frontend_labels: z.array(z.looseObject({})),
		note: z.string().nullish(),
		backend_type: z.string().nullish(),
		backend_model: z.string().nullish(),
		source_model: z.string().nullish(),
		default_value: z.string().nullish(),
		is_unique: z.string().nullish(),
		frontend_class: z.string().nullish(),
		validation_rules: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'products.deleteAttributesAttributeCode': z.boolean(),
	'products.getAttributesAttributeCodeIsfilterable': z.union([
		z.string(),
		z.number(),
	]),
	'products.putAttributesAttributeCodeIsfilterableIsFilterable': z.boolean(),
	'products.getAttributesAttributeCodeOptions': z.array(
		z.looseObject({
			label: z.string().nullish(),
			value: z.string().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			is_default: z.boolean().nullish(),
			store_labels: z.array(z.record(z.string(), z.json())).nullish(),
		}),
	),
	'products.postAttributesAttributeCodeOptions': z.string(),
	'products.deleteAttributesAttributeCodeOptionsOptionId': z.boolean(),
	'products.putAttributesAttributeCodeOptionsOptionId': z.boolean(),
	'products.postBaseprices': z.array(
		z.looseObject({
			message: z.string().nullish(),
			parameters: z.array(z.string()).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.postBasepricesinformation': z.array(
		z.looseObject({
			price: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.postCost': z.array(
		z.looseObject({
			message: z.string().nullish(),
			parameters: z.array(z.string()).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.postCostdelete': z.boolean(),
	'products.postCostinformation': z.array(
		z.looseObject({
			cost: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.getLinksTypes': z.array(
		z.looseObject({
			code: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.getLinksTypeAttributes': z.array(
		z.looseObject({
			code: z.string().nullish(),
			type: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.postOptions': z.looseObject({
		product_sku: z.string(),
		option_id: z.union([z.string(), z.number()]).nullish(),
		title: z.string(),
		type: z.string(),
		sort_order: z.union([z.string(), z.number()]),
		is_require: z.boolean(),
		price: z.union([z.string(), z.number()]).nullish(),
		price_type: z.string().nullish(),
		sku: z.string().nullish(),
		file_extension: z.string().nullish(),
		max_characters: z.union([z.string(), z.number()]).nullish(),
		image_size_x: z.union([z.string(), z.number()]).nullish(),
		image_size_y: z.union([z.string(), z.number()]).nullish(),
		values: z.array(z.looseObject({ title: z.string().nullish() })).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'products.getOptionsTypes': z.array(
		z.looseObject({
			label: z.string().nullish(),
			code: z.string().nullish(),
			group: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.putOptionsOptionId': z.looseObject({
		product_sku: z.string(),
		option_id: z.union([z.string(), z.number()]).nullish(),
		title: z.string(),
		type: z.string(),
		sort_order: z.union([z.string(), z.number()]),
		is_require: z.boolean(),
		price: z.union([z.string(), z.number()]).nullish(),
		price_type: z.string().nullish(),
		sku: z.string().nullish(),
		file_extension: z.string().nullish(),
		max_characters: z.union([z.string(), z.number()]).nullish(),
		image_size_x: z.union([z.string(), z.number()]).nullish(),
		image_size_y: z.union([z.string(), z.number()]).nullish(),
		values: z.array(z.looseObject({ title: z.string().nullish() })).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'products.postSpecialprice': z.array(
		z.looseObject({
			message: z.string().nullish(),
			parameters: z.array(z.string()).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.postSpecialpricedelete': z.array(
		z.looseObject({
			message: z.string().nullish(),
			parameters: z.array(z.string()).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.postSpecialpriceinformation': z.array(
		z.looseObject({
			price: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			price_from: z.string().nullish(),
			price_to: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.postTierprices': z.array(
		z.looseObject({
			message: z.string().nullish(),
			parameters: z.array(z.string()).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.putTierprices': z.array(
		z.looseObject({
			message: z.string().nullish(),
			parameters: z.array(z.string()).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.postTierpricesdelete': z.array(
		z.looseObject({
			message: z.string().nullish(),
			parameters: z.array(z.string()).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.postTierpricesinformation': z.array(
		z.looseObject({
			price: z.union([z.string(), z.number()]).nullish(),
			price_type: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			customer_group: z.string().nullish(),
			quantity: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.getTypes': z.array(
		z.looseObject({
			name: z.string().nullish(),
			label: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.putProductSkuStockItemsItemId': z.union([z.string(), z.number()]),
	'products.putSku': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		sku: z.string(),
		name: z.string().nullish(),
		attribute_set_id: z.union([z.string(), z.number()]).nullish(),
		price: z.union([z.string(), z.number()]).nullish(),
		status: z.union([z.string(), z.number()]).nullish(),
		visibility: z.union([z.string(), z.number()]).nullish(),
		type_id: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		weight: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z
			.looseObject({
				website_ids: z.array(z.union([z.string(), z.number()])).nullish(),
				category_links: z.array(z.record(z.string(), z.json())).nullish(),
				stock_item: z.looseObject({}).nullish(),
				discounts: z.array(z.record(z.string(), z.json())).nullish(),
				bundle_product_options: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				downloadable_product_links: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				downloadable_product_samples: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				giftcard_amounts: z.array(z.record(z.string(), z.json())).nullish(),
				configurable_product_options: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				configurable_product_links: z
					.array(z.union([z.string(), z.number()]))
					.nullish(),
			})
			.nullish(),
		product_links: z.array(z.looseObject({})).nullish(),
		options: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		media_gallery_entries: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
		tier_prices: z
			.array(
				z.looseObject({ value: z.union([z.string(), z.number()]).nullish() }),
			)
			.nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'products.deleteSku': z.boolean(),
	'products.getSku': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		sku: z.string(),
		name: z.string().nullish(),
		attribute_set_id: z.union([z.string(), z.number()]).nullish(),
		price: z.union([z.string(), z.number()]).nullish(),
		status: z.union([z.string(), z.number()]).nullish(),
		visibility: z.union([z.string(), z.number()]).nullish(),
		type_id: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		weight: z.union([z.string(), z.number()]).nullish(),
		extension_attributes: z
			.looseObject({
				website_ids: z.array(z.union([z.string(), z.number()])).nullish(),
				category_links: z.array(z.record(z.string(), z.json())).nullish(),
				stock_item: z.looseObject({}).nullish(),
				discounts: z.array(z.record(z.string(), z.json())).nullish(),
				bundle_product_options: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				downloadable_product_links: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				downloadable_product_samples: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				giftcard_amounts: z.array(z.record(z.string(), z.json())).nullish(),
				configurable_product_options: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				configurable_product_links: z
					.array(z.union([z.string(), z.number()]))
					.nullish(),
			})
			.nullish(),
		product_links: z.array(z.looseObject({})).nullish(),
		options: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		media_gallery_entries: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
		tier_prices: z
			.array(
				z.looseObject({ value: z.union([z.string(), z.number()]).nullish() }),
			)
			.nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'products.getSkuGrouppricesCustomerGroupIdTiers': z.array(
		z.looseObject({
			customer_group_id: z.union([z.string(), z.number()]).nullish(),
			qty: z.union([z.string(), z.number()]).nullish(),
			value: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.looseObject({}).nullish(),
		}),
	),
	'products.deleteSkuGrouppricesCustomerGroupIdTiersQty': z.boolean(),
	'products.postSkuGrouppricesCustomerGroupIdTiersQtyPricePrice': z.boolean(),
	'products.postSkuLinks': z.boolean(),
	'products.putSkuLinks': z.boolean(),
	'products.getSkuLinksType': z.array(
		z.looseObject({
			sku: z.string().nullish(),
			link_type: z.string().nullish(),
			linked_product_sku: z.string().nullish(),
			linked_product_type: z.string().nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.looseObject({}).nullish(),
		}),
	),
	'products.deleteSkuLinksTypeLinkedProductSku': z.boolean(),
	'products.getSkuOptions': z.array(
		z.looseObject({
			product_sku: z.string().nullish(),
			option_id: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			type: z.string().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			is_require: z.boolean().nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			price_type: z.string().nullish(),
			sku: z.string().nullish(),
			file_extension: z.string().nullish(),
			max_characters: z.union([z.string(), z.number()]).nullish(),
			image_size_x: z.union([z.string(), z.number()]).nullish(),
			image_size_y: z.union([z.string(), z.number()]).nullish(),
			values: z.array(z.record(z.string(), z.json())).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'products.getSkuOptionsOptionId': z.looseObject({
		product_sku: z.string(),
		option_id: z.union([z.string(), z.number()]).nullish(),
		title: z.string(),
		type: z.string(),
		sort_order: z.union([z.string(), z.number()]),
		is_require: z.boolean(),
		price: z.union([z.string(), z.number()]).nullish(),
		price_type: z.string().nullish(),
		sku: z.string().nullish(),
		file_extension: z.string().nullish(),
		max_characters: z.union([z.string(), z.number()]).nullish(),
		image_size_x: z.union([z.string(), z.number()]).nullish(),
		image_size_y: z.union([z.string(), z.number()]).nullish(),
		values: z.array(z.looseObject({ title: z.string().nullish() })).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'products.deleteSkuOptionsOptionId': z.boolean(),
	'products.postSkuWebsites': z.boolean(),
	'products.putSkuWebsites': z.boolean(),
	'products.deleteSkuWebsitesWebsiteId': z.boolean(),
	'returns.postAll': z.looseObject({
		increment_id: z.string(),
		entity_id: z.union([z.string(), z.number()]),
		order_id: z.union([z.string(), z.number()]),
		order_increment_id: z.string(),
		store_id: z.union([z.string(), z.number()]),
		customer_id: z.union([z.string(), z.number()]),
		date_requested: z.string(),
		customer_custom_email: z.string(),
		items: z.array(z.looseObject({ status: z.string().nullish() })),
		status: z.string(),
		comments: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		tracks: z.array(z.looseObject({})),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'returns.getAll': z.looseObject({
		items: z.array(z.looseObject({ status: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'returns.getId': z.looseObject({
		increment_id: z.string(),
		entity_id: z.union([z.string(), z.number()]),
		order_id: z.union([z.string(), z.number()]),
		order_increment_id: z.string(),
		store_id: z.union([z.string(), z.number()]),
		customer_id: z.union([z.string(), z.number()]),
		date_requested: z.string(),
		customer_custom_email: z.string(),
		items: z.array(z.looseObject({ status: z.string().nullish() })),
		status: z.string(),
		comments: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		tracks: z.array(z.looseObject({})),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'returns.deleteId': z.boolean(),
	'returns.putId': z.looseObject({
		increment_id: z.string(),
		entity_id: z.union([z.string(), z.number()]),
		order_id: z.union([z.string(), z.number()]),
		order_increment_id: z.string(),
		store_id: z.union([z.string(), z.number()]),
		customer_id: z.union([z.string(), z.number()]),
		date_requested: z.string(),
		customer_custom_email: z.string(),
		items: z.array(z.looseObject({ status: z.string().nullish() })),
		status: z.string(),
		comments: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		tracks: z.array(z.looseObject({})),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		custom_attributes: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
	}),
	'returns.postIdComments': z.boolean(),
	'returns.getIdComments': z.looseObject({
		items: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'returns.getIdLabels': z.string(),
	'returns.postIdTrackingnumbers': z.boolean(),
	'returns.getIdTrackingnumbers': z.looseObject({
		items: z.array(z.looseObject({})),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'returns.deleteIdTrackingnumbersTrackId': z.boolean(),
	'returnsAttributeMetadata.getAll': z.array(
		z.looseObject({
			frontend_input: z.string().nullish(),
			input_filter: z.string().nullish(),
			store_label: z.string().nullish(),
			validation_rules: z.array(z.record(z.string(), z.json())).nullish(),
			multiline_count: z.union([z.string(), z.number()]).nullish(),
			visible: z.boolean().nullish(),
			required: z.boolean().nullish(),
			data_model: z.string().nullish(),
			options: z.array(z.record(z.string(), z.json())).nullish(),
			frontend_class: z.string().nullish(),
			user_defined: z.boolean().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			frontend_label: z.string().nullish(),
			note: z.string().nullish(),
			system: z.boolean().nullish(),
			backend_type: z.string().nullish(),
			is_used_in_grid: z.boolean().nullish(),
			is_visible_in_grid: z.boolean().nullish(),
			is_filterable_in_grid: z.boolean().nullish(),
			is_searchable_in_grid: z.boolean().nullish(),
			attribute_code: z.string().nullish(),
		}),
	),
	'returnsAttributeMetadata.getCustom': z.array(
		z.looseObject({ attribute_code: z.string().nullish() }),
	),
	'returnsAttributeMetadata.getFormFormCode': z.array(
		z.looseObject({
			frontend_input: z.string().nullish(),
			input_filter: z.string().nullish(),
			store_label: z.string().nullish(),
			validation_rules: z.array(z.record(z.string(), z.json())).nullish(),
			multiline_count: z.union([z.string(), z.number()]).nullish(),
			visible: z.boolean().nullish(),
			required: z.boolean().nullish(),
			data_model: z.string().nullish(),
			options: z.array(z.record(z.string(), z.json())).nullish(),
			frontend_class: z.string().nullish(),
			user_defined: z.boolean().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			frontend_label: z.string().nullish(),
			note: z.string().nullish(),
			system: z.boolean().nullish(),
			backend_type: z.string().nullish(),
			is_used_in_grid: z.boolean().nullish(),
			is_visible_in_grid: z.boolean().nullish(),
			is_filterable_in_grid: z.boolean().nullish(),
			is_searchable_in_grid: z.boolean().nullish(),
			attribute_code: z.string().nullish(),
		}),
	),
	'returnsAttributeMetadata.getAttributeCode': z.looseObject({
		frontend_input: z.string(),
		input_filter: z.string(),
		store_label: z.string(),
		validation_rules: z.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.string().nullish(),
			}),
		),
		multiline_count: z.union([z.string(), z.number()]),
		visible: z.boolean(),
		required: z.boolean(),
		data_model: z.string(),
		options: z.array(z.looseObject({ value: z.string().nullish() })),
		frontend_class: z.string(),
		user_defined: z.boolean(),
		sort_order: z.union([z.string(), z.number()]),
		frontend_label: z.string(),
		note: z.string(),
		system: z.boolean(),
		backend_type: z.string(),
		is_used_in_grid: z.boolean().nullish(),
		is_visible_in_grid: z.boolean().nullish(),
		is_filterable_in_grid: z.boolean().nullish(),
		is_searchable_in_grid: z.boolean().nullish(),
		attribute_code: z.string(),
	}),
	'salesRules.postAll': z.looseObject({
		rule_id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		store_labels: z.array(z.looseObject({})).nullish(),
		description: z.string().nullish(),
		website_ids: z.array(z.union([z.string(), z.number()])),
		customer_group_ids: z.array(z.union([z.string(), z.number()])),
		from_date: z.string().nullish(),
		to_date: z.string().nullish(),
		uses_per_customer: z.union([z.string(), z.number()]),
		is_active: z.boolean(),
		condition: z
			.looseObject({
				condition_type: z.string().nullish(),
				conditions: z.array(z.record(z.string(), z.json())).nullish(),
				aggregator_type: z.string().nullish(),
				operator: z.string().nullish(),
				attribute_name: z.string().nullish(),
				value: z.string().nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		action_condition: z
			.looseObject({
				condition_type: z.string().nullish(),
				conditions: z.array(z.record(z.string(), z.json())).nullish(),
				aggregator_type: z.string().nullish(),
				operator: z.string().nullish(),
				attribute_name: z.string().nullish(),
				value: z.string().nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		stop_rules_processing: z.boolean(),
		is_advanced: z.boolean(),
		product_ids: z.array(z.union([z.string(), z.number()])).nullish(),
		sort_order: z.union([z.string(), z.number()]),
		simple_action: z.string().nullish(),
		discount_amount: z.union([z.string(), z.number()]),
		discount_qty: z.union([z.string(), z.number()]).nullish(),
		discount_step: z.union([z.string(), z.number()]),
		apply_to_shipping: z.boolean(),
		times_used: z.union([z.string(), z.number()]),
		is_rss: z.boolean(),
		coupon_type: z.string(),
		use_auto_generation: z.boolean(),
		uses_per_coupon: z.union([z.string(), z.number()]),
		simple_free_shipping: z.string().nullish(),
		extension_attributes: z
			.looseObject({
				reward_points_delta: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
	}),
	'salesRules.getSearch': z.looseObject({
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'salesRules.getRuleId': z.looseObject({
		rule_id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		store_labels: z.array(z.looseObject({})).nullish(),
		description: z.string().nullish(),
		website_ids: z.array(z.union([z.string(), z.number()])),
		customer_group_ids: z.array(z.union([z.string(), z.number()])),
		from_date: z.string().nullish(),
		to_date: z.string().nullish(),
		uses_per_customer: z.union([z.string(), z.number()]),
		is_active: z.boolean(),
		condition: z
			.looseObject({
				condition_type: z.string().nullish(),
				conditions: z.array(z.record(z.string(), z.json())).nullish(),
				aggregator_type: z.string().nullish(),
				operator: z.string().nullish(),
				attribute_name: z.string().nullish(),
				value: z.string().nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		action_condition: z
			.looseObject({
				condition_type: z.string().nullish(),
				conditions: z.array(z.record(z.string(), z.json())).nullish(),
				aggregator_type: z.string().nullish(),
				operator: z.string().nullish(),
				attribute_name: z.string().nullish(),
				value: z.string().nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		stop_rules_processing: z.boolean(),
		is_advanced: z.boolean(),
		product_ids: z.array(z.union([z.string(), z.number()])).nullish(),
		sort_order: z.union([z.string(), z.number()]),
		simple_action: z.string().nullish(),
		discount_amount: z.union([z.string(), z.number()]),
		discount_qty: z.union([z.string(), z.number()]).nullish(),
		discount_step: z.union([z.string(), z.number()]),
		apply_to_shipping: z.boolean(),
		times_used: z.union([z.string(), z.number()]),
		is_rss: z.boolean(),
		coupon_type: z.string(),
		use_auto_generation: z.boolean(),
		uses_per_coupon: z.union([z.string(), z.number()]),
		simple_free_shipping: z.string().nullish(),
		extension_attributes: z
			.looseObject({
				reward_points_delta: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
	}),
	'salesRules.putRuleId': z.looseObject({
		rule_id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		store_labels: z.array(z.looseObject({})).nullish(),
		description: z.string().nullish(),
		website_ids: z.array(z.union([z.string(), z.number()])),
		customer_group_ids: z.array(z.union([z.string(), z.number()])),
		from_date: z.string().nullish(),
		to_date: z.string().nullish(),
		uses_per_customer: z.union([z.string(), z.number()]),
		is_active: z.boolean(),
		condition: z
			.looseObject({
				condition_type: z.string().nullish(),
				conditions: z.array(z.record(z.string(), z.json())).nullish(),
				aggregator_type: z.string().nullish(),
				operator: z.string().nullish(),
				attribute_name: z.string().nullish(),
				value: z.string().nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		action_condition: z
			.looseObject({
				condition_type: z.string().nullish(),
				conditions: z.array(z.record(z.string(), z.json())).nullish(),
				aggregator_type: z.string().nullish(),
				operator: z.string().nullish(),
				attribute_name: z.string().nullish(),
				value: z.string().nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			})
			.nullish(),
		stop_rules_processing: z.boolean(),
		is_advanced: z.boolean(),
		product_ids: z.array(z.union([z.string(), z.number()])).nullish(),
		sort_order: z.union([z.string(), z.number()]),
		simple_action: z.string().nullish(),
		discount_amount: z.union([z.string(), z.number()]),
		discount_qty: z.union([z.string(), z.number()]).nullish(),
		discount_step: z.union([z.string(), z.number()]),
		apply_to_shipping: z.boolean(),
		times_used: z.union([z.string(), z.number()]),
		is_rss: z.boolean(),
		coupon_type: z.string(),
		use_auto_generation: z.boolean(),
		uses_per_coupon: z.union([z.string(), z.number()]),
		simple_free_shipping: z.string().nullish(),
		extension_attributes: z
			.looseObject({
				reward_points_delta: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
	}),
	'salesRules.deleteRuleId': z.boolean(),
	'shipment.postAll': z.looseObject({
		billing_address_id: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		customer_id: z.union([z.string(), z.number()]).nullish(),
		email_sent: z.union([z.string(), z.number()]).nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		increment_id: z.string().nullish(),
		order_id: z.union([z.string(), z.number()]),
		packages: z.array(z.looseObject({})).nullish(),
		shipment_status: z.union([z.string(), z.number()]).nullish(),
		shipping_address_id: z.union([z.string(), z.number()]).nullish(),
		shipping_label: z.string().nullish(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		total_qty: z.union([z.string(), z.number()]).nullish(),
		total_weight: z.union([z.string(), z.number()]).nullish(),
		updated_at: z.string().nullish(),
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		tracks: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				title: z.string().nullish(),
			}),
		),
		comments: z.array(z.looseObject({ created_at: z.string().nullish() })),
		extension_attributes: z
			.looseObject({ source_code: z.string().nullish() })
			.nullish(),
	}),
	'shipment.postTrack': z.looseObject({
		order_id: z.union([z.string(), z.number()]),
		created_at: z.string().nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		parent_id: z.union([z.string(), z.number()]),
		updated_at: z.string().nullish(),
		weight: z.union([z.string(), z.number()]),
		qty: z.union([z.string(), z.number()]),
		description: z.string(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		track_number: z.string(),
		title: z.string(),
		carrier_code: z.string(),
	}),
	'shipment.deleteTrackId': z.boolean(),
	'shipment.getId': z.looseObject({
		billing_address_id: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		customer_id: z.union([z.string(), z.number()]).nullish(),
		email_sent: z.union([z.string(), z.number()]).nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
		increment_id: z.string().nullish(),
		order_id: z.union([z.string(), z.number()]),
		packages: z.array(z.looseObject({})).nullish(),
		shipment_status: z.union([z.string(), z.number()]).nullish(),
		shipping_address_id: z.union([z.string(), z.number()]).nullish(),
		shipping_label: z.string().nullish(),
		store_id: z.union([z.string(), z.number()]).nullish(),
		total_qty: z.union([z.string(), z.number()]).nullish(),
		total_weight: z.union([z.string(), z.number()]).nullish(),
		updated_at: z.string().nullish(),
		items: z.array(z.looseObject({ name: z.string().nullish() })),
		tracks: z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				title: z.string().nullish(),
			}),
		),
		comments: z.array(z.looseObject({ created_at: z.string().nullish() })),
		extension_attributes: z
			.looseObject({ source_code: z.string().nullish() })
			.nullish(),
	}),
	'shipment.getIdComments': z.looseObject({
		items: z.array(z.looseObject({ created_at: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'shipment.postIdComments': z.looseObject({
		is_customer_notified: z.union([z.string(), z.number()]),
		parent_id: z.union([z.string(), z.number()]),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
		comment: z.string(),
		is_visible_on_front: z.union([z.string(), z.number()]),
		created_at: z.string().nullish(),
		entity_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'shipment.getIdLabel': z.string(),
	'shipments.getAll': z.looseObject({
		items: z.array(z.looseObject({ created_at: z.string().nullish() })),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'stockItems.getLowStock': z.looseObject({
		items: z.array(z.looseObject({})),
		search_criteria: z.looseObject({
			mapper_interface_name: z.string().nullish(),
			criteria_list: z.array(z.record(z.string(), z.json())).nullish(),
			filters: z.array(z.string()).nullish(),
			orders: z.array(z.string()).nullish(),
			limit: z.array(z.string()).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'stockItems.getProductSku': z.looseObject({
		item_id: z.union([z.string(), z.number()]).nullish(),
		product_id: z.union([z.string(), z.number()]).nullish(),
		stock_id: z.union([z.string(), z.number()]).nullish(),
		qty: z.union([z.string(), z.number()]),
		is_in_stock: z.boolean(),
		is_qty_decimal: z.boolean(),
		show_default_notification_message: z.boolean(),
		use_config_min_qty: z.boolean(),
		min_qty: z.union([z.string(), z.number()]),
		use_config_min_sale_qty: z.union([z.string(), z.number()]),
		min_sale_qty: z.union([z.string(), z.number()]),
		use_config_max_sale_qty: z.boolean(),
		max_sale_qty: z.union([z.string(), z.number()]),
		use_config_backorders: z.boolean(),
		backorders: z.union([z.string(), z.number()]),
		use_config_notify_stock_qty: z.boolean(),
		notify_stock_qty: z.union([z.string(), z.number()]),
		use_config_qty_increments: z.boolean(),
		qty_increments: z.union([z.string(), z.number()]),
		use_config_enable_qty_inc: z.boolean(),
		enable_qty_increments: z.boolean(),
		use_config_manage_stock: z.boolean(),
		manage_stock: z.boolean(),
		low_stock_date: z.string(),
		is_decimal_divided: z.boolean(),
		stock_status_changed_auto: z.union([z.string(), z.number()]),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'stockStatuses.getProductSku': z.looseObject({
		product_id: z.union([z.string(), z.number()]),
		stock_id: z.union([z.string(), z.number()]),
		qty: z.union([z.string(), z.number()]),
		stock_status: z.union([z.string(), z.number()]),
		stock_item: z.looseObject({
			item_id: z.union([z.string(), z.number()]).nullish(),
			product_id: z.union([z.string(), z.number()]).nullish(),
			stock_id: z.union([z.string(), z.number()]).nullish(),
			qty: z.union([z.string(), z.number()]).nullish(),
			is_in_stock: z.boolean().nullish(),
			is_qty_decimal: z.boolean().nullish(),
			show_default_notification_message: z.boolean().nullish(),
			use_config_min_qty: z.boolean().nullish(),
			min_qty: z.union([z.string(), z.number()]).nullish(),
			use_config_min_sale_qty: z.union([z.string(), z.number()]).nullish(),
			min_sale_qty: z.union([z.string(), z.number()]).nullish(),
			use_config_max_sale_qty: z.boolean().nullish(),
			max_sale_qty: z.union([z.string(), z.number()]).nullish(),
			use_config_backorders: z.boolean().nullish(),
			backorders: z.union([z.string(), z.number()]).nullish(),
			use_config_notify_stock_qty: z.boolean().nullish(),
			notify_stock_qty: z.union([z.string(), z.number()]).nullish(),
			use_config_qty_increments: z.boolean().nullish(),
			qty_increments: z.union([z.string(), z.number()]).nullish(),
			use_config_enable_qty_inc: z.boolean().nullish(),
			enable_qty_increments: z.boolean().nullish(),
			use_config_manage_stock: z.boolean().nullish(),
			manage_stock: z.boolean().nullish(),
			low_stock_date: z.string().nullish(),
			is_decimal_divided: z.boolean().nullish(),
			stock_status_changed_auto: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'store.getStoreConfigs': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			locale: z.string().nullish(),
			base_currency_code: z.string().nullish(),
			default_display_currency_code: z.string().nullish(),
			timezone: z.string().nullish(),
			weight_unit: z.string().nullish(),
			base_url: z.string().nullish(),
			base_link_url: z.string().nullish(),
			base_static_url: z.string().nullish(),
			base_media_url: z.string().nullish(),
			secure_base_url: z.string().nullish(),
			secure_base_link_url: z.string().nullish(),
			secure_base_static_url: z.string().nullish(),
			secure_base_media_url: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'store.getStoreGroups': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			root_category_id: z.union([z.string(), z.number()]).nullish(),
			default_store_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			code: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'store.getStoreViews': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			name: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			store_group_id: z.union([z.string(), z.number()]).nullish(),
			is_active: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'store.getWebsites': z.array(
		z.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			name: z.string().nullish(),
			default_group_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'taxClasses.postAll': z.string(),
	'taxClasses.getSearch': z.looseObject({
		items: z.array(z.looseObject({})),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'taxClasses.putClassId': z.string(),
	'taxClasses.getTaxClassId': z.looseObject({
		class_id: z.union([z.string(), z.number()]).nullish(),
		class_name: z.string(),
		class_type: z.string(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'taxClasses.deleteTaxClassId': z.boolean(),
	'taxRates.postAll': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		tax_country_id: z.string(),
		tax_region_id: z.union([z.string(), z.number()]).nullish(),
		region_name: z.string().nullish(),
		tax_postcode: z.string().nullish(),
		zip_is_range: z.union([z.string(), z.number()]).nullish(),
		zip_from: z.union([z.string(), z.number()]).nullish(),
		zip_to: z.union([z.string(), z.number()]).nullish(),
		rate: z.union([z.string(), z.number()]),
		code: z.string(),
		titles: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'taxRates.putAll': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		tax_country_id: z.string(),
		tax_region_id: z.union([z.string(), z.number()]).nullish(),
		region_name: z.string().nullish(),
		tax_postcode: z.string().nullish(),
		zip_is_range: z.union([z.string(), z.number()]).nullish(),
		zip_from: z.union([z.string(), z.number()]).nullish(),
		zip_to: z.union([z.string(), z.number()]).nullish(),
		rate: z.union([z.string(), z.number()]),
		code: z.string(),
		titles: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'taxRates.getSearch': z.looseObject({
		items: z.array(
			z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'taxRates.getRateId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		tax_country_id: z.string(),
		tax_region_id: z.union([z.string(), z.number()]).nullish(),
		region_name: z.string().nullish(),
		tax_postcode: z.string().nullish(),
		zip_is_range: z.union([z.string(), z.number()]).nullish(),
		zip_from: z.union([z.string(), z.number()]).nullish(),
		zip_to: z.union([z.string(), z.number()]).nullish(),
		rate: z.union([z.string(), z.number()]),
		code: z.string(),
		titles: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'taxRates.deleteRateId': z.boolean(),
	'taxRules.postAll': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		code: z.string(),
		priority: z.union([z.string(), z.number()]),
		position: z.union([z.string(), z.number()]),
		customer_tax_class_ids: z.array(z.union([z.string(), z.number()])),
		product_tax_class_ids: z.array(z.union([z.string(), z.number()])),
		tax_rate_ids: z.array(z.union([z.string(), z.number()])),
		calculate_subtotal: z.boolean().nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'taxRules.putAll': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		code: z.string(),
		priority: z.union([z.string(), z.number()]),
		position: z.union([z.string(), z.number()]),
		customer_tax_class_ids: z.array(z.union([z.string(), z.number()])),
		product_tax_class_ids: z.array(z.union([z.string(), z.number()])),
		tax_rate_ids: z.array(z.union([z.string(), z.number()])),
		calculate_subtotal: z.boolean().nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
	'taxRules.getSearch': z.looseObject({
		items: z.array(
			z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
		),
		search_criteria: z.looseObject({
			filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
			sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
			page_size: z.union([z.string(), z.number()]).nullish(),
			current_page: z.union([z.string(), z.number()]).nullish(),
		}),
		total_count: z.union([z.string(), z.number()]),
	}),
	'taxRules.deleteRuleId': z.boolean(),
	'taxRules.getRuleId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		code: z.string(),
		priority: z.union([z.string(), z.number()]),
		position: z.union([z.string(), z.number()]),
		customer_tax_class_ids: z.array(z.union([z.string(), z.number()])),
		product_tax_class_ids: z.array(z.union([z.string(), z.number()])),
		tax_rate_ids: z.array(z.union([z.string(), z.number()])),
		calculate_subtotal: z.boolean().nullish(),
		extension_attributes: z.record(z.string(), z.json()).nullish(),
	}),
};
