import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

function hasSensitiveSetting(value: unknown, names: RegExp): boolean {
	if (!value || typeof value !== 'object') return false;
	return Object.entries(value).some(
		([k, v]) =>
			v !== undefined &&
			![
				'meta',
				'metadata',
				'variables',
				'data',
				'properties',
				'customData',
			].includes(k) &&
			(names.test(k) ||
				(k === 'attribute_code' && typeof v === 'string' && names.test(v)) ||
				hasSensitiveSetting(v, names)),
	);
}
// An absent response payload is different from a collection with zero entries.
function hasPayload(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}

export const adobecommerceEndpointInputSchemas = {
	'products.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'customerGroups.getDefault': z.strictObject({
		storeId: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
	}),
	'directory.getCurrency': z.strictObject({}),
	'products.create': z
		.strictObject({
			body: z.strictObject({
				product: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					sku: z.string().min(1),
					name: z.string().min(1).optional(),
					attribute_set_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					price: z.number().optional(),
					status: z.number().int().optional(),
					visibility: z.number().int().optional(),
					type_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					created_at: z.string().min(1).optional(),
					updated_at: z.string().min(1).optional(),
					weight: z.number().optional(),
					extension_attributes: z
						.strictObject({
							website_ids: z.array(z.json()).optional(),
							category_links: z
								.array(z.record(z.string(), z.json()))
								.optional(),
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
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use products.createWithVisibility for live settings.',
		)
		.transform((v) => ({
			...v,
			body: { ...v.body, product: { ...v.body.product, status: 2 } },
		})),
	'addresses.delete': z.strictObject({
		addressId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'attributeMetadata.listCustomerFields': z.strictObject({}),
	'attributeMetadata.getCustomerField': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'attributeMetadata.listCustomCustomerFields': z.strictObject({
		dataInterfaceName: z.string().min(1).optional(),
	}),
	'attributeMetadata.getCustomerForm': z.strictObject({
		formCode: z.string().min(1),
	}),
	'attributeMetadata.listAddressFields': z.strictObject({}),
	'attributeMetadata.getAddressField': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'attributeMetadata.listCustomAddressFields': z.strictObject({
		dataInterfaceName: z.string().min(1).optional(),
	}),
	'attributeMetadata.getAddressForm': z.strictObject({
		formCode: z.string().min(1),
	}),
	'bundleProducts.addOption': z.strictObject({
		body: z.strictObject({
			option: z.strictObject({
				option_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'bundleProducts.listOptionTypes': z.strictObject({}),
	'bundleProducts.updateOption': z.strictObject({
		optionId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			option: z.strictObject({
				option_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'bundleProducts.listChildren': z.strictObject({
		productSku: z.string().min(1),
		optionId: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
	}),
	'bundleProducts.updateLink': z.strictObject({
		sku: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			linkedProduct: z.strictObject({
				id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				sku: z.string().min(1).optional(),
				option_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'bundleProducts.addLink': z.strictObject({
		sku: z.string().min(1),
		optionId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			linkedProduct: z.strictObject({
				id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				sku: z.string().min(1).optional(),
				option_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'bundleProducts.listOptions': z.strictObject({ sku: z.string().min(1) }),
	'bundleProducts.getOption': z.strictObject({
		sku: z.string().min(1),
		optionId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'bundleProducts.deleteOption': z.strictObject({
		sku: z.string().min(1),
		optionId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'bundleProducts.removeChild': z.strictObject({
		sku: z.string().min(1),
		optionId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		childSku: z.string().min(1),
	}),
	'carts.create': z.strictObject({}),
	'carts.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'carts.get': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.applyBalance': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.unapplyBalance': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.getBillingAddress': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.setBillingAddress': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			address: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				region: z.string().min(1),
				region_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				region_code: z.string().min(1),
				country_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				street: z.array(z.string().min(1)),
				company: z.string().min(1).optional(),
				telephone: z.string().min(1),
				fax: z.string().min(1).optional(),
				postcode: z.string().min(1),
				city: z.string().min(1),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				vat_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				email: z.string().min(1),
				same_as_billing: z.number().int().optional(),
				customer_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				save_in_address_book: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						gift_registry_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						pickup_location_code: z.string().min(1).optional(),
					})
					.optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
			useForShipping: z.boolean().optional(),
		}),
	}),
	'carts.getCoupon': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.removeCoupon': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.applyCoupon': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		couponCode: z.string().min(1),
	}),
	'carts.estimateShippingMethods': z.strictObject({
		cartId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			address: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				region: z.string().min(1),
				region_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				region_code: z.string().min(1),
				country_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				street: z.array(z.string().min(1)),
				company: z.string().min(1).optional(),
				telephone: z.string().min(1),
				fax: z.string().min(1).optional(),
				postcode: z.string().min(1),
				city: z.string().min(1),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				vat_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				email: z.string().min(1),
				same_as_billing: z.number().int().optional(),
				customer_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				save_in_address_book: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						gift_registry_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						pickup_location_code: z.string().min(1).optional(),
					})
					.optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'carts.estimateShippingMethodsByAddress': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			addressId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'carts.getGiftMessage': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.setGiftMessage': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			giftMessage: z.strictObject({
				gift_message_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				sender: z.string().min(1),
				recipient: z.string().min(1),
				message: z.string().min(1),
				extension_attributes: z
					.strictObject({
						entity_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						entity_type: z.string().min(1).optional(),
						wrapping_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						wrapping_allow_gift_receipt: z.boolean().optional(),
						wrapping_add_printed_card: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'carts.getItemGiftMessage': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		itemId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.setItemGiftMessage': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		itemId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			giftMessage: z.strictObject({
				gift_message_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				sender: z.string().min(1),
				recipient: z.string().min(1),
				message: z.string().min(1),
				extension_attributes: z
					.strictObject({
						entity_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						entity_type: z.string().min(1).optional(),
						wrapping_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						wrapping_allow_gift_receipt: z.boolean().optional(),
						wrapping_add_printed_card: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'carts.listItems': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.updateItem': z.strictObject({
		cartId: z.union([z.string().min(1), z.number().int().transform(String)]),
		itemId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			cartItem: z.strictObject({
				item_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				sku: z.string().min(1).optional(),
				qty: z.number(),
				name: z.string().min(1).optional(),
				price: z.number().optional(),
				product_type: z.string().min(1).optional(),
				quote_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				product_option: z
					.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				extension_attributes: z
					.strictObject({
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						negotiable_quote_item: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'carts.deleteItem': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		itemId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.placeOrder': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			paymentMethod: z
				.strictObject({
					po_number: z.string().min(1).optional(),
					method: z.string().min(1),
					additional_data: z.array(z.string().min(1)).optional(),
					extension_attributes: z
						.strictObject({ agreement_ids: z.array(z.json()).optional() })
						.optional(),
				})
				.optional(),
		}),
	}),
	'carts.setShippingInformation': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			addressInformation: z.strictObject({
				shipping_address: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					region: z.string().min(1),
					region_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					region_code: z.string().min(1),
					country_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					street: z.array(z.json()),
					company: z.string().min(1).optional(),
					telephone: z.string().min(1),
					fax: z.string().min(1).optional(),
					postcode: z.string().min(1),
					city: z.string().min(1),
					firstname: z.string().min(1),
					lastname: z.string().min(1),
					middlename: z.string().min(1).optional(),
					prefix: z.string().min(1).optional(),
					suffix: z.string().min(1).optional(),
					vat_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					customer_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					email: z.string().min(1),
					same_as_billing: z.number().int().optional(),
					customer_address_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					save_in_address_book: z.number().int().optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
					custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
				}),
				billing_address: z
					.strictObject({
						id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						region: z.string().min(1),
						region_id: z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
						region_code: z.string().min(1),
						country_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						street: z.array(z.json()),
						company: z.string().min(1).optional(),
						telephone: z.string().min(1),
						fax: z.string().min(1).optional(),
						postcode: z.string().min(1),
						city: z.string().min(1),
						firstname: z.string().min(1),
						lastname: z.string().min(1),
						middlename: z.string().min(1).optional(),
						prefix: z.string().min(1).optional(),
						suffix: z.string().min(1).optional(),
						vat_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						customer_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						email: z.string().min(1),
						same_as_billing: z.number().int().optional(),
						customer_address_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						save_in_address_book: z.number().int().optional(),
						extension_attributes: z.record(z.string(), z.json()).optional(),
						custom_attributes: z
							.array(z.record(z.string(), z.json()))
							.optional(),
					})
					.optional(),
				shipping_method_code: z.string().min(1),
				shipping_carrier_code: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'carts.listShippingMethods': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.getTotals': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.calculateTotals': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			addressInformation: z.strictObject({
				address: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					region: z.string().min(1),
					region_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					region_code: z.string().min(1),
					country_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					street: z.array(z.json()),
					company: z.string().min(1).optional(),
					telephone: z.string().min(1),
					fax: z.string().min(1).optional(),
					postcode: z.string().min(1),
					city: z.string().min(1),
					firstname: z.string().min(1),
					lastname: z.string().min(1),
					middlename: z.string().min(1).optional(),
					prefix: z.string().min(1).optional(),
					suffix: z.string().min(1).optional(),
					vat_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					customer_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					email: z.string().min(1),
					same_as_billing: z.number().int().optional(),
					customer_address_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					save_in_address_book: z.number().int().optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
					custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
				}),
				shipping_method_code: z.string().min(1).optional(),
				shipping_carrier_code: z.string().min(1).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'carts.addItem': z.strictObject({
		quoteId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			cartItem: z.strictObject({
				item_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				sku: z.string().min(1).optional(),
				qty: z.number(),
				name: z.string().min(1).optional(),
				price: z.number().optional(),
				product_type: z.string().min(1).optional(),
				quote_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				product_option: z
					.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				extension_attributes: z
					.strictObject({
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						negotiable_quote_item: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'categories.create': z
		.strictObject({
			body: z.strictObject({
				category: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					parent_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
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
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use categories.createWithVisibility for live settings.',
		)
		.transform((v) => ({
			...v,
			body: { ...v.body, category: { ...v.body.category, is_active: false } },
		})),
	'categories.getTree': z.strictObject({
		rootCategoryId: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
		depth: z.number().int().optional(),
	}),
	'categories.listAttributes': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'categories.getAttribute': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'categories.listAttributeOptions': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'categories.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'categories.delete': z.strictObject({
		categoryId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'categories.get': z.strictObject({
		categoryId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		storeId: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
	}),
	'categories.move': z.strictObject({
		categoryId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			parentId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			afterId: z
				.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				])
				.optional(),
		}),
	}),
	'categories.listProducts': z.strictObject({
		categoryId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'categories.addProduct': z.strictObject({
		categoryId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			productLink: z.strictObject({
				sku: z.string().min(1).optional(),
				position: z.number().int().optional(),
				category_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'categories.updateProduct': z.strictObject({
		categoryId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			productLink: z.strictObject({
				sku: z.string().min(1).optional(),
				position: z.number().int().optional(),
				category_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'categories.removeProduct': z.strictObject({
		categoryId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		sku: z.string().min(1),
	}),
	'categories.update': z
		.strictObject({
			id: z.union([z.string().min(1), z.number().int().transform(String)]),
			body: z.strictObject({
				category: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					parent_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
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
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use categories.updateWithVisibility for live settings.',
		),
	'cmsBlocks.create': z
		.strictObject({
			body: z.strictObject({
				block: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					identifier: z.string().min(1),
					title: z.string().min(1).optional(),
					content: z.string().optional(),
					creation_time: z.string().min(1).optional(),
					update_time: z.string().min(1).optional(),
					active: z.boolean().optional(),
				}),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use cmsBlocks.createWithVisibility for live settings.',
		)
		.transform((v) => ({
			...v,
			body: { ...v.body, block: { ...v.body.block, active: false } },
		})),
	'cmsBlocks.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'cmsBlocks.get': z.strictObject({
		blockId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'cmsBlocks.delete': z.strictObject({
		blockId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'cmsBlocks.update': z
		.strictObject({
			id: z.union([z.string().min(1), z.number().int().transform(String)]),
			body: z.strictObject({
				block: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					identifier: z.string().min(1),
					title: z.string().min(1).optional(),
					content: z.string().optional(),
					creation_time: z.string().min(1).optional(),
					update_time: z.string().min(1).optional(),
					active: z.boolean().optional(),
				}),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use cmsBlocks.updateWithVisibility for live settings.',
		),
	'cmsPages.create': z
		.strictObject({
			body: z.strictObject({
				page: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					identifier: z.string().min(1),
					title: z.string().min(1).optional(),
					page_layout: z.string().min(1).optional(),
					meta_title: z.string().min(1).optional(),
					meta_keywords: z.string().min(1).optional(),
					meta_description: z.string().min(1).optional(),
					content_heading: z.string().min(1).optional(),
					content: z.string().optional(),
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
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use cmsPages.createWithVisibility for live settings.',
		)
		.transform((v) => ({
			...v,
			body: { ...v.body, page: { ...v.body.page, active: false } },
		})),
	'cmsPages.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'cmsPages.update': z
		.strictObject({
			id: z.union([z.string().min(1), z.number().int().transform(String)]),
			body: z.strictObject({
				page: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					identifier: z.string().min(1),
					title: z.string().min(1).optional(),
					page_layout: z.string().min(1).optional(),
					meta_title: z.string().min(1).optional(),
					meta_keywords: z.string().min(1).optional(),
					meta_description: z.string().min(1).optional(),
					content_heading: z.string().min(1).optional(),
					content: z.string().optional(),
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
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use cmsPages.updateWithVisibility for live settings.',
		),
	'cmsPages.get': z.strictObject({
		pageId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'cmsPages.delete': z.strictObject({
		pageId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'companies.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'companies.create': z.strictObject({
		body: z.strictObject({
			company: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				status: z.number().int().optional(),
				company_name: z.string().min(1).optional(),
				legal_name: z.string().min(1).optional(),
				company_email: z.string().min(1).optional(),
				vat_tax_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				reseller_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				comment: z.string().min(1).optional(),
				street: z.array(z.string().min(1)),
				city: z.string().min(1).optional(),
				country_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				region: z.string().min(1).optional(),
				region_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				postcode: z.string().min(1).optional(),
				telephone: z.string().min(1).optional(),
				customer_group_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				sales_representative_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				reject_reason: z.string().min(1),
				rejected_at: z.string().min(1),
				super_user_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				extension_attributes: z
					.strictObject({
						quote_config: z.record(z.string(), z.json()).optional(),
						applicable_payment_method: z.number().int().optional(),
						available_payment_methods: z.string().min(1).optional(),
						use_config_settings: z.number().int().optional(),
						is_purchase_order_enabled: z.boolean().optional(),
						applicable_shipping_method: z.number().int().optional(),
						available_shipping_methods: z.string().min(1).optional(),
						use_config_settings_shipping: z.number().int().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'companies.assignRoles': z.strictObject({
		body: z.strictObject({
			userId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			roles: z.array(
				z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					role_name: z.string().min(1).optional(),
					permissions: z.array(z.record(z.string(), z.json())),
					company_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'companies.listRelations': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'companies.listRoles': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'companies.createRole': z.strictObject({
		body: z.strictObject({
			role: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				role_name: z.string().min(1).optional(),
				permissions: z.array(z.record(z.string(), z.json())),
				company_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'companies.updateRole': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			role: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				role_name: z.string().min(1).optional(),
				permissions: z.array(z.record(z.string(), z.json())),
				company_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'companies.getRole': z.strictObject({
		roleId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'companies.deleteRole': z.strictObject({
		roleId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'companies.listRoleUsers': z.strictObject({
		roleId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'companies.get': z.strictObject({
		companyId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'companies.delete': z.strictObject({
		companyId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'companies.update': z.strictObject({
		companyId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			company: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				status: z.number().int().optional(),
				company_name: z.string().min(1).optional(),
				legal_name: z.string().min(1).optional(),
				company_email: z.string().min(1).optional(),
				vat_tax_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				reseller_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				comment: z.string().min(1).optional(),
				street: z.array(z.string().min(1)),
				city: z.string().min(1).optional(),
				country_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				region: z.string().min(1).optional(),
				region_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				postcode: z.string().min(1).optional(),
				telephone: z.string().min(1).optional(),
				customer_group_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				sales_representative_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				reject_reason: z.string().min(1),
				rejected_at: z.string().min(1),
				super_user_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				extension_attributes: z
					.strictObject({
						quote_config: z.record(z.string(), z.json()).optional(),
						applicable_payment_method: z.number().int().optional(),
						available_payment_methods: z.string().min(1).optional(),
						use_config_settings: z.number().int().optional(),
						is_purchase_order_enabled: z.boolean().optional(),
						applicable_shipping_method: z.number().int().optional(),
						available_shipping_methods: z.string().min(1).optional(),
						use_config_settings_shipping: z.number().int().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'companyCredits.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'companyCredits.getForCompany': z.strictObject({
		companyId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'companyCredits.listHistory': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'companyCredits.updateHistory': z.strictObject({
		historyId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			purchaseOrder: z.string().min(1).optional(),
			comment: z.string().min(1).optional(),
		}),
	}),
	'companyCredits.get': z.strictObject({
		creditId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		reload: z.boolean().optional(),
	}),
	'companyCredits.decreaseBalance': z.strictObject({
		creditId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			value: z.number(),
			currency: z.string().min(1),
			operationType: z.number().int(),
			comment: z.string().min(1).optional(),
			options: z
				.strictObject({
					purchase_order: z.string().min(1),
					custom_reference_number: z.string().min(1).optional(),
					order_increment: z.string().min(1),
					currency_display: z.string().min(1),
					currency_base: z.string().min(1),
				})
				.optional(),
		}),
	}),
	'companyCredits.increaseBalance': z.strictObject({
		creditId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			value: z.number(),
			currency: z.string().min(1),
			operationType: z.number().int(),
			comment: z.string().min(1).optional(),
			options: z
				.strictObject({
					purchase_order: z.string().min(1),
					custom_reference_number: z.string().min(1).optional(),
					order_increment: z.string().min(1),
					currency_display: z.string().min(1),
					currency_base: z.string().min(1),
				})
				.optional(),
		}),
	}),
	'companyCredits.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			creditLimit: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				company_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				credit_limit: z.number().optional(),
				balance: z.number().optional(),
				currency_code: z.string().min(1).optional(),
				exceed_limit: z.boolean(),
				available_limit: z.number().optional(),
				credit_comment: z.string().min(1).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'configurableProducts.generateVariation': z.strictObject({
		body: z.strictObject({
			product: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				sku: z.string().min(1),
				name: z.string().min(1).optional(),
				attribute_set_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				price: z.number().optional(),
				status: z.number().int().optional(),
				visibility: z.number().int().optional(),
				type_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					attribute_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					label: z.string().min(1).optional(),
					position: z.number().int().optional(),
					is_use_default: z.boolean().optional(),
					values: z.array(z.record(z.string(), z.json())).optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
					product_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
				}),
			),
		}),
	}),
	'configurableProducts.addChild': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({ childSku: z.string().min(1) }),
	}),
	'configurableProducts.listChildren': z.strictObject({
		sku: z.string().min(1),
	}),
	'configurableProducts.removeChild': z.strictObject({
		sku: z.string().min(1),
		childSku: z.string().min(1),
	}),
	'configurableProducts.addOption': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			option: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				attribute_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				label: z.string().min(1).optional(),
				position: z.number().int().optional(),
				is_use_default: z.boolean().optional(),
				values: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				product_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
			}),
		}),
	}),
	'configurableProducts.listOptions': z.strictObject({
		sku: z.string().min(1),
	}),
	'configurableProducts.getOption': z.strictObject({
		sku: z.string().min(1),
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'configurableProducts.updateOption': z.strictObject({
		sku: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			option: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				attribute_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				label: z.string().min(1).optional(),
				position: z.number().int().optional(),
				is_use_default: z.boolean().optional(),
				values: z.array(z.record(z.string(), z.json())).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				product_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
			}),
		}),
	}),
	'configurableProducts.deleteOption': z.strictObject({
		sku: z.string().min(1),
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'coupons.create': z.strictObject({
		body: z.strictObject({
			coupon: z.strictObject({
				coupon_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				rule_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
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
	'coupons.deleteByCodes': z.strictObject({
		body: z.strictObject({
			codes: z.array(z.string().min(1)),
			ignoreInvalidCoupons: z.boolean().optional(),
		}),
	}),
	'coupons.deleteByIds': z.strictObject({
		body: z.strictObject({
			ids: z.array(z.number().int()),
			ignoreInvalidCoupons: z.boolean().optional(),
		}),
	}),
	'coupons.generate': z.strictObject({
		body: z.strictObject({
			couponSpec: z.strictObject({
				rule_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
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
	'coupons.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'coupons.get': z.strictObject({
		couponId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'coupons.update': z.strictObject({
		couponId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			coupon: z.strictObject({
				coupon_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				rule_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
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
	'coupons.delete': z.strictObject({
		couponId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'creditMemos.create': z.strictObject({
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
				billing_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				created_at: z.string().min(1).optional(),
				creditmemo_status: z.number().int().optional(),
				discount_amount: z.number().optional(),
				discount_description: z.string().min(1).optional(),
				email_sent: z.number().int().optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				global_currency_code: z.string().min(1).optional(),
				grand_total: z.number().optional(),
				discount_tax_compensation_amount: z.number().optional(),
				increment_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				invoice_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				order_currency_code: z.string().min(1).optional(),
				order_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				shipping_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				shipping_amount: z.number().optional(),
				shipping_discount_tax_compensation_amount: z.number().optional(),
				shipping_incl_tax: z.number().optional(),
				shipping_tax_amount: z.number().optional(),
				state: z.number().int().optional(),
				store_currency_code: z.string().min(1).optional(),
				store_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				store_to_base_rate: z.number().optional(),
				store_to_order_rate: z.number().optional(),
				subtotal: z.number().optional(),
				subtotal_incl_tax: z.number().optional(),
				tax_amount: z.number().optional(),
				transaction_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
	'creditMemos.refund': z.strictObject({
		body: z.strictObject({
			creditmemo: z.strictObject({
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
				billing_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				created_at: z.string().min(1).optional(),
				creditmemo_status: z.number().int().optional(),
				discount_amount: z.number().optional(),
				discount_description: z.string().min(1).optional(),
				email_sent: z.number().int().optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				global_currency_code: z.string().min(1).optional(),
				grand_total: z.number().optional(),
				discount_tax_compensation_amount: z.number().optional(),
				increment_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				invoice_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				order_currency_code: z.string().min(1).optional(),
				order_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				shipping_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				shipping_amount: z.number().optional(),
				shipping_discount_tax_compensation_amount: z.number().optional(),
				shipping_incl_tax: z.number().optional(),
				shipping_tax_amount: z.number().optional(),
				state: z.number().int().optional(),
				store_currency_code: z.string().min(1).optional(),
				store_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				store_to_base_rate: z.number().optional(),
				store_to_order_rate: z.number().optional(),
				subtotal: z.number().optional(),
				subtotal_incl_tax: z.number().optional(),
				tax_amount: z.number().optional(),
				transaction_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
			offlineRequested: z.boolean().optional(),
		}),
	}),
	'creditMemos.get': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'creditMemos.listComments': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'creditMemos.addComment': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			entity: z.strictObject({
				comment: z.string().min(1),
				created_at: z.string().min(1).optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				is_customer_notified: z.number().int(),
				is_visible_on_front: z.number().int(),
				parent_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'creditMemos.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'customerGroups.create': z.strictObject({
		body: z.strictObject({
			group: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				code: z.string().min(1),
				tax_class_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				tax_class_name: z.string().min(1).optional(),
				extension_attributes: z
					.strictObject({ exclude_website_ids: z.array(z.json()).optional() })
					.optional(),
			}),
		}),
	}),
	'customerGroups.setDefault': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customerGroups.getStoreDefault': z.strictObject({
		storeId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customerGroups.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'customerGroups.get': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customerGroups.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			group: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				code: z.string().min(1),
				tax_class_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				tax_class_name: z.string().min(1).optional(),
				extension_attributes: z
					.strictObject({ exclude_website_ids: z.array(z.json()).optional() })
					.optional(),
			}),
		}),
	}),
	'customerGroups.delete': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customerGroups.listPermissions': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.create': z.strictObject({
		body: z.strictObject({
			customer: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				group_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				default_billing: z.string().min(1).optional(),
				default_shipping: z.string().min(1).optional(),
				confirmation: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				created_in: z.string().min(1).optional(),
				dob: z.string().min(1).optional(),
				email: z.string().min(1),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				gender: z.number().int().optional(),
				store_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				taxvat: z.string().min(1).optional(),
				website_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				addresses: z.array(z.record(z.string(), z.json())).optional(),
				disable_auto_group_change: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						company_attributes: z.record(z.string(), z.json()).optional(),
						all_company_attributes: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						is_subscribed: z.boolean().optional(),
						assistance_allowed: z.number().int().optional(),
					})
					.optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
			password: z.string().min(1).optional(),
			redirectUrl: z.string().min(1).optional(),
		}),
	}),
	'customers.activate': z.strictObject({
		body: z.strictObject({
			email: z.string().min(1),
			confirmationKey: z.string().min(1),
		}),
	}),
	'customers.getAddress': z.strictObject({
		addressId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.listCompanies': z.strictObject({
		'criteria[filterGroups][0][filters][0][field]': z
			.string()
			.min(1)
			.optional(),
		'criteria[filterGroups][0][filters][0][value]': z
			.string()
			.min(1)
			.optional(),
		'criteria[filterGroups][0][filters][0][conditionType]': z
			.string()
			.min(1)
			.optional(),
		'criteria[sortOrders][0][field]': z.string().min(1).optional(),
		'criteria[sortOrders][0][direction]': z.string().min(1).optional(),
		'criteria[pageSize]': z.number().int().optional(),
		'criteria[currentPage]': z.number().int().optional(),
	}),
	'customers.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'customers.validate': z.strictObject({
		body: z.strictObject({
			customer: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				group_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				default_billing: z.string().min(1).optional(),
				default_shipping: z.string().min(1).optional(),
				confirmation: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				created_in: z.string().min(1).optional(),
				dob: z.string().min(1).optional(),
				email: z.string().min(1),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				gender: z.number().int().optional(),
				store_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				taxvat: z.string().min(1).optional(),
				website_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				addresses: z.array(z.record(z.string(), z.json())).optional(),
				disable_auto_group_change: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						company_attributes: z.record(z.string(), z.json()).optional(),
						all_company_attributes: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						is_subscribed: z.boolean().optional(),
						assistance_allowed: z.number().int().optional(),
					})
					.optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'customers.get': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.update': z.strictObject({
		customerId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			customer: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				group_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				default_billing: z.string().min(1).optional(),
				default_shipping: z.string().min(1).optional(),
				confirmation: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				updated_at: z.string().min(1).optional(),
				created_in: z.string().min(1).optional(),
				dob: z.string().min(1).optional(),
				email: z.string().min(1),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				gender: z.number().int().optional(),
				store_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				taxvat: z.string().min(1).optional(),
				website_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				addresses: z.array(z.record(z.string(), z.json())).optional(),
				disable_auto_group_change: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						company_attributes: z.record(z.string(), z.json()).optional(),
						all_company_attributes: z
							.array(z.record(z.string(), z.json()))
							.optional(),
						is_subscribed: z.boolean().optional(),
						assistance_allowed: z.number().int().optional(),
					})
					.optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
			passwordHash: z.string().min(1).optional(),
		}),
	}),
	'customers.delete': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.getBalance': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		websiteId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.getBillingAddress': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.createCart': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.listAssignedCompanies': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.getAssignedCompany': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		companyId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.getConfirmationStatus': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.getReadOnlyPermissions': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.getShippingAddress': z.strictObject({
		customerId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'directory.listCountries': z.strictObject({}),
	'directory.getCountry': z.strictObject({
		countryId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'eav.createAttributeSet': z.strictObject({
		body: z.strictObject({
			entityTypeCode: z.string().min(1),
			attributeSet: z.strictObject({
				attribute_set_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				attribute_set_name: z.string().min(1),
				sort_order: z.number().int(),
				entity_type_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
			skeletonId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'eav.listAttributeSets': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'eav.getAttributeSet': z.strictObject({
		attributeSetId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'eav.deleteAttributeSet': z.strictObject({
		attributeSetId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'eav.updateAttributeSet': z.strictObject({
		attributeSetId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			attributeSet: z.strictObject({
				attribute_set_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				attribute_set_name: z.string().min(1),
				sort_order: z.number().int(),
				entity_type_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'giftWrappings.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				wrapping_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				design: z.string().min(1),
				status: z.number().int(),
				base_price: z.number(),
				image_name: z.string().min(1).optional(),
				image_base64_content: z.string().min(1).optional(),
				base_currency_code: z.string().min(1).optional(),
				website_ids: z
					.array(
						z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
					)
					.optional(),
				image_url: z.string().min(1).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
			storeId: z
				.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				])
				.optional(),
		}),
	}),
	'giftWrappings.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'giftWrappings.get': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		storeId: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
	}),
	'giftWrappings.delete': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'giftWrappings.update': z.strictObject({
		wrappingId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			data: z.strictObject({
				wrapping_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				design: z.string().min(1),
				status: z.number().int(),
				base_price: z.number(),
				image_name: z.string().min(1).optional(),
				image_base64_content: z.string().min(1).optional(),
				base_currency_code: z.string().min(1).optional(),
				website_ids: z
					.array(
						z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
					)
					.optional(),
				image_url: z.string().min(1).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
			storeId: z
				.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				])
				.optional(),
		}),
	}),
	'hierarchy.get': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'inventory.checkRequestedQuantities': z.strictObject({
		'skuRequests[0][sku]': z.string().min(1).optional(),
		'skuRequests[0][qty]': z.number().optional(),
		stockId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'inventory.checkSalability': z.strictObject({
		skus: z.array(z.string().min(1)),
		stockId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'inventory.assignSources': z.strictObject({
		body: z.strictObject({
			skus: z.array(z.string().min(1)),
			sourceCodes: z.array(z.string().min(1)),
		}),
	}),
	'inventory.transferSources': z.strictObject({
		body: z.strictObject({
			skus: z.array(z.string().min(1)),
			originSource: z.string().min(1),
			destinationSource: z.string().min(1),
			unassignFromOrigin: z.boolean(),
		}),
	}),
	'inventory.unassignSources': z.strictObject({
		body: z.strictObject({
			skus: z.array(z.string().min(1)),
			sourceCodes: z.array(z.string().min(1)),
		}),
	}),
	'inventory.getStockIndex': z.strictObject({
		salesChannelType: z.string().min(1),
		salesChannelCode: z.string().min(1),
	}),
	'inventory.exportSalableQuantity': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'inventory.getDistance': z.strictObject({
		'source[lat]': z.number().optional(),
		'source[lng]': z.number().optional(),
		'destination[lat]': z.number().optional(),
		'destination[lng]': z.number().optional(),
	}),
	'inventory.getDistanceProvider': z.strictObject({}),
	'inventory.geocodeAddress': z.strictObject({
		'address[country]': z.string().min(1).optional(),
		'address[postcode]': z.string().min(1).optional(),
		'address[street]': z.string().min(1).optional(),
		'address[region]': z.string().min(1).optional(),
		'address[city]': z.string().min(1).optional(),
	}),
	'inventory.geocodeAddresses': z.strictObject({
		'address[country]': z.string().min(1).optional(),
		'address[postcode]': z.string().min(1).optional(),
		'address[street]': z.string().min(1).optional(),
		'address[region]': z.string().min(1).optional(),
		'address[city]': z.string().min(1).optional(),
	}),
	'inventory.getSalableQuantity': z.strictObject({
		sku: z.string().min(1),
		stockId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'inventory.listSourcesByPriority': z.strictObject({
		stockId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'inventory.listPickupLocations': z.strictObject({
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
	'inventory.searchPickupLocations': z.strictObject({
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
	'inventory.checkRequestedQuantity': z.strictObject({
		sku: z.string().min(1),
		stockId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		requestedQty: z.number(),
	}),
	'inventory.checkProduct': z.strictObject({
		sku: z.string().min(1),
		stockId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'inventory.getLowStockThreshold': z.strictObject({
		sourceCode: z.string().min(1),
		sku: z.string().min(1),
	}),
	'inventory.listSourceItems': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'inventory.listSelectionAlgorithms': z.strictObject({}),
	'inventory.selectSources': z.strictObject({
		body: z.strictObject({
			inventoryRequest: z.strictObject({
				stock_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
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
	'inventory.listSources': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'inventory.getSource': z.strictObject({ sourceCode: z.string().min(1) }),
	'inventory.resolveStock': z.strictObject({
		type: z.string().min(1),
		code: z.string().min(1),
	}),
	'inventory.listSourceLinks': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'inventory.listStocks': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'inventory.createStock': z.strictObject({
		body: z.strictObject({
			stock: z.strictObject({
				stock_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				name: z.string().min(1).optional(),
				extension_attributes: z
					.strictObject({
						sales_channels: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'inventory.getStock': z.strictObject({
		stockId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'inventory.updateStock': z.strictObject({
		stockId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			stock: z.strictObject({
				stock_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				name: z.string().min(1).optional(),
				extension_attributes: z
					.strictObject({
						sales_channels: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'invoices.refundInvoice': z.strictObject({
		invoiceId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
						order_item_id: z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
						qty: z.number(),
					}),
				)
				.optional(),
			isOnline: z.boolean().optional(),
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
					shipping_amount: z.number().optional(),
					adjustment_positive: z.number().optional(),
					adjustment_negative: z.number().optional(),
					extension_attributes: z
						.strictObject({
							return_to_stock_items: z.array(z.json()).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'invoices.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'invoices.create': z.strictObject({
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
				billing_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				can_void_flag: z.number().int().optional(),
				created_at: z.string().min(1).optional(),
				discount_amount: z.number().optional(),
				discount_description: z.string().min(1).optional(),
				email_sent: z.number().int().optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				global_currency_code: z.string().min(1).optional(),
				grand_total: z.number().optional(),
				discount_tax_compensation_amount: z.number().optional(),
				increment_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				is_used_for_refund: z.number().int().optional(),
				order_currency_code: z.string().min(1).optional(),
				order_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				shipping_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				shipping_amount: z.number().optional(),
				shipping_discount_tax_compensation_amount: z.number().optional(),
				shipping_incl_tax: z.number().optional(),
				shipping_tax_amount: z.number().optional(),
				state: z.number().int().optional(),
				store_currency_code: z.string().min(1).optional(),
				store_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				store_to_base_rate: z.number().optional(),
				store_to_order_rate: z.number().optional(),
				subtotal: z.number().optional(),
				subtotal_incl_tax: z.number().optional(),
				tax_amount: z.number().optional(),
				total_qty: z.number(),
				transaction_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
	'invoices.addComment': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				is_customer_notified: z.number().int(),
				parent_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				comment: z.string().min(1),
				is_visible_on_front: z.number().int(),
				created_at: z.string().min(1).optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
			}),
		}),
	}),
	'invoices.get': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'invoices.capture': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'invoices.listComments': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'invoices.void': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'negotiableCarts.getBillingAddress': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'negotiableCarts.setBillingAddress': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			address: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				region: z.string().min(1),
				region_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				region_code: z.string().min(1),
				country_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				street: z.array(z.string().min(1)),
				company: z.string().min(1).optional(),
				telephone: z.string().min(1),
				fax: z.string().min(1).optional(),
				postcode: z.string().min(1),
				city: z.string().min(1),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				vat_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				email: z.string().min(1),
				same_as_billing: z.number().int().optional(),
				customer_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				save_in_address_book: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						gift_registry_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						pickup_location_code: z.string().min(1).optional(),
					})
					.optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
			useForShipping: z.boolean().optional(),
		}),
	}),
	'negotiableCarts.removeCoupon': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'negotiableCarts.applyCoupon': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		couponCode: z.string().min(1),
	}),
	'negotiableCarts.estimateShippingMethods': z.strictObject({
		cartId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			address: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				region: z.string().min(1),
				region_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				region_code: z.string().min(1),
				country_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				street: z.array(z.string().min(1)),
				company: z.string().min(1).optional(),
				telephone: z.string().min(1),
				fax: z.string().min(1).optional(),
				postcode: z.string().min(1),
				city: z.string().min(1),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				vat_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				email: z.string().min(1),
				same_as_billing: z.number().int().optional(),
				customer_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				save_in_address_book: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						gift_registry_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						pickup_location_code: z.string().min(1).optional(),
					})
					.optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'negotiableCarts.estimateShippingMethodsByAddress': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			addressId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'negotiableCarts.setShippingInformation': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			addressInformation: z.strictObject({
				shipping_address: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					region: z.string().min(1),
					region_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					region_code: z.string().min(1),
					country_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					street: z.array(z.json()),
					company: z.string().min(1).optional(),
					telephone: z.string().min(1),
					fax: z.string().min(1).optional(),
					postcode: z.string().min(1),
					city: z.string().min(1),
					firstname: z.string().min(1),
					lastname: z.string().min(1),
					middlename: z.string().min(1).optional(),
					prefix: z.string().min(1).optional(),
					suffix: z.string().min(1).optional(),
					vat_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					customer_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					email: z.string().min(1),
					same_as_billing: z.number().int().optional(),
					customer_address_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					save_in_address_book: z.number().int().optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
					custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
				}),
				billing_address: z
					.strictObject({
						id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						region: z.string().min(1),
						region_id: z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
						region_code: z.string().min(1),
						country_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						street: z.array(z.json()),
						company: z.string().min(1).optional(),
						telephone: z.string().min(1),
						fax: z.string().min(1).optional(),
						postcode: z.string().min(1),
						city: z.string().min(1),
						firstname: z.string().min(1),
						lastname: z.string().min(1),
						middlename: z.string().min(1).optional(),
						prefix: z.string().min(1).optional(),
						suffix: z.string().min(1).optional(),
						vat_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						customer_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						email: z.string().min(1),
						same_as_billing: z.number().int().optional(),
						customer_address_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						save_in_address_book: z.number().int().optional(),
						extension_attributes: z.record(z.string(), z.json()).optional(),
						custom_attributes: z
							.array(z.record(z.string(), z.json()))
							.optional(),
					})
					.optional(),
				shipping_method_code: z.string().min(1),
				shipping_carrier_code: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'negotiableCarts.getTotals': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'negotiableQuote.decline': z.strictObject({
		body: z.strictObject({
			quoteId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			reason: z.string().min(1),
		}),
	}),
	'negotiableQuote.createDraft': z.strictObject({
		body: z.strictObject({
			customerId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'negotiableQuote.refreshPrices': z.strictObject({
		body: z.strictObject({
			quoteIds: z.array(
				z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
			),
		}),
	}),
	'negotiableQuote.request': z.strictObject({
		body: z.strictObject({
			quoteId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			quoteName: z.string().min(1),
			comment: z.string().min(1).optional(),
			files: z
				.array(
					z.strictObject({
						base64_encoded_data: z.string().min(1),
						type: z.string().min(1),
						name: z.string().min(1),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'negotiableQuote.submitToCustomer': z.strictObject({
		body: z.strictObject({
			quoteId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			comment: z.string().min(1).optional(),
			files: z
				.array(
					z.strictObject({
						base64_encoded_data: z.string().min(1),
						type: z.string().min(1),
						name: z.string().min(1),
						extension_attributes: z.record(z.string(), z.json()).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'negotiableQuote.duplicate': z.strictObject({
		negotiableQuoteId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'negotiableQuote.listComments': z.strictObject({
		quoteId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'negotiableQuote.setShippingMethod': z.strictObject({
		quoteId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({ shippingMethod: z.string().min(1) }),
	}),
	'negotiableQuoteTemplate.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'negotiableQuoteTemplate.createDraft': z.strictObject({
		body: z.strictObject({
			customerId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'negotiableQuoteTemplate.generateQuote': z.strictObject({
		body: z.strictObject({
			templateId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'negotiableQuoteTemplate.listReferenceLinks': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'negotiableQuoteTemplate.getReferenceLink': z.strictObject({
		linkId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'negotiableQuoteTemplate.request': z.strictObject({
		body: z.strictObject({
			quoteId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'negotiableQuoteTemplate.get': z.strictObject({
		templateId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'orders.notifyReadyForPickup': z.strictObject({
		body: z.strictObject({
			orderIds: z.array(
				z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
			),
		}),
	}),
	'orders.createInvoice': z.strictObject({
		orderId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			capture: z.boolean().optional(),
			items: z
				.array(
					z.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
						order_item_id: z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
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
	'orders.refund': z.strictObject({
		orderId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
						order_item_id: z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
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
					shipping_amount: z.number().optional(),
					adjustment_positive: z.number().optional(),
					adjustment_negative: z.number().optional(),
					extension_attributes: z
						.strictObject({
							return_to_stock_items: z.array(z.json()).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'orders.ship': z.strictObject({
		orderId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			items: z
				.array(
					z.strictObject({
						extension_attributes: z.record(z.string(), z.json()).optional(),
						order_item_id: z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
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
	'orders.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'orders.create': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				adjustment_negative: z.number().optional(),
				adjustment_positive: z.number().optional(),
				applied_rule_ids: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
				billing_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				can_ship_partially: z.number().int().optional(),
				can_ship_partially_item: z.number().int().optional(),
				coupon_code: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				customer_dob: z.string().min(1).optional(),
				customer_email: z.string().min(1),
				customer_firstname: z.string().min(1).optional(),
				customer_gender: z.number().int().optional(),
				customer_group_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				ext_customer_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				ext_order_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				forced_shipment_with_invoice: z.number().int().optional(),
				global_currency_code: z.string().min(1).optional(),
				grand_total: z.number(),
				discount_tax_compensation_amount: z.number().optional(),
				discount_tax_compensation_invoiced: z.number().optional(),
				discount_tax_compensation_refunded: z.number().optional(),
				hold_before_state: z.string().min(1).optional(),
				hold_before_status: z.string().min(1).optional(),
				increment_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				is_virtual: z.number().int().optional(),
				order_currency_code: z.string().min(1).optional(),
				original_increment_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				payment_authorization_amount: z.number().optional(),
				payment_auth_expiration: z.number().int().optional(),
				protect_code: z.string().min(1).optional(),
				quote_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				quote_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				relation_child_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				relation_child_real_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				relation_parent_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				relation_parent_real_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
				store_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
						country_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						customer_address_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						customer_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						email: z.string().min(1).optional(),
						entity_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						fax: z.string().min(1).optional(),
						firstname: z.string().min(1),
						lastname: z.string().min(1),
						middlename: z.string().min(1).optional(),
						parent_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						postcode: z.string().min(1),
						prefix: z.string().min(1).optional(),
						region: z.string().min(1).optional(),
						region_code: z.string().min(1).optional(),
						region_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						street: z.array(z.json()).optional(),
						suffix: z.string().min(1).optional(),
						telephone: z.string().min(1),
						vat_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						vat_is_valid: z.number().int().optional(),
						vat_request_date: z.string().min(1).optional(),
						vat_request_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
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
						cc_trans_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						cc_type: z.string().min(1).optional(),
						echeck_account_name: z.string().min(1).optional(),
						echeck_account_type: z.string().min(1).optional(),
						echeck_bank_name: z.string().min(1).optional(),
						echeck_routing_number: z.string().min(1).optional(),
						echeck_type: z.string().min(1).optional(),
						entity_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						last_trans_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						method: z.string().min(1),
						parent_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						po_number: z.string().min(1).optional(),
						protection_eligibility: z.string().min(1).optional(),
						quote_payment_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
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
						gw_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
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
	'orders.place': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				adjustment_negative: z.number().optional(),
				adjustment_positive: z.number().optional(),
				applied_rule_ids: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
				billing_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				can_ship_partially: z.number().int().optional(),
				can_ship_partially_item: z.number().int().optional(),
				coupon_code: z.string().min(1).optional(),
				created_at: z.string().min(1).optional(),
				customer_dob: z.string().min(1).optional(),
				customer_email: z.string().min(1),
				customer_firstname: z.string().min(1).optional(),
				customer_gender: z.number().int().optional(),
				customer_group_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				ext_customer_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				ext_order_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				forced_shipment_with_invoice: z.number().int().optional(),
				global_currency_code: z.string().min(1).optional(),
				grand_total: z.number(),
				discount_tax_compensation_amount: z.number().optional(),
				discount_tax_compensation_invoiced: z.number().optional(),
				discount_tax_compensation_refunded: z.number().optional(),
				hold_before_state: z.string().min(1).optional(),
				hold_before_status: z.string().min(1).optional(),
				increment_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				is_virtual: z.number().int().optional(),
				order_currency_code: z.string().min(1).optional(),
				original_increment_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				payment_authorization_amount: z.number().optional(),
				payment_auth_expiration: z.number().int().optional(),
				protect_code: z.string().min(1).optional(),
				quote_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				quote_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				relation_child_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				relation_child_real_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				relation_parent_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				relation_parent_real_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
				store_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
						country_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						customer_address_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						customer_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						email: z.string().min(1).optional(),
						entity_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						fax: z.string().min(1).optional(),
						firstname: z.string().min(1),
						lastname: z.string().min(1),
						middlename: z.string().min(1).optional(),
						parent_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						postcode: z.string().min(1),
						prefix: z.string().min(1).optional(),
						region: z.string().min(1).optional(),
						region_code: z.string().min(1).optional(),
						region_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						street: z.array(z.json()).optional(),
						suffix: z.string().min(1).optional(),
						telephone: z.string().min(1),
						vat_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						vat_is_valid: z.number().int().optional(),
						vat_request_date: z.string().min(1).optional(),
						vat_request_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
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
						cc_trans_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						cc_type: z.string().min(1).optional(),
						echeck_account_name: z.string().min(1).optional(),
						echeck_account_type: z.string().min(1).optional(),
						echeck_bank_name: z.string().min(1).optional(),
						echeck_routing_number: z.string().min(1).optional(),
						echeck_type: z.string().min(1).optional(),
						entity_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						last_trans_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						method: z.string().min(1),
						parent_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						po_number: z.string().min(1).optional(),
						protection_eligibility: z.string().min(1).optional(),
						quote_payment_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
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
						gw_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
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
	'orders.listItems': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'orders.getItem': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'orders.get': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'orders.cancel': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'orders.addComment': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			statusHistory: z.strictObject({
				comment: z.string().min(1),
				created_at: z.string().min(1).optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				entity_name: z.string().min(1).optional(),
				is_customer_notified: z.number().int(),
				is_visible_on_front: z.number().int(),
				parent_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				status: z.string().min(1).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'orders.listComments': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'orders.hold': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'orders.listStatuses': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'orders.unhold': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'productsRenderInfo.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
		storeId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		currencyCode: z.string().min(1),
	}),
	'products.createAttributeSet': z.strictObject({
		body: z.strictObject({
			attributeSet: z.strictObject({
				attribute_set_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				attribute_set_name: z.string().min(1),
				sort_order: z.number().int(),
				entity_type_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
			skeletonId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'products.assignAttribute': z.strictObject({
		body: z.strictObject({
			attributeSetId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			attributeGroupId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			attributeCode: z.string().min(1),
			sortOrder: z.number().int(),
		}),
	}),
	'products.createAttributeGroup': z.strictObject({
		body: z.strictObject({
			group: z.strictObject({
				attribute_group_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				attribute_group_name: z.string().min(1).optional(),
				attribute_set_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				extension_attributes: z
					.strictObject({
						attribute_group_code: z.string().min(1).optional(),
						sort_order: z.string().min(1).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'products.listAttributeGroups': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'products.deleteAttributeGroup': z.strictObject({
		groupId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'products.listAttributeSets': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'products.getAttributeSet': z.strictObject({
		attributeSetId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'products.deleteAttributeSet': z.strictObject({
		attributeSetId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'products.updateAttributeSet': z.strictObject({
		attributeSetId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			attributeSet: z.strictObject({
				attribute_set_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				attribute_set_name: z.string().min(1),
				sort_order: z.number().int(),
				entity_type_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'products.listSetAttributes': z.strictObject({
		attributeSetId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'products.removeAttributeFromSet': z.strictObject({
		attributeSetId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		attributeCode: z.string().min(1),
	}),
	'products.updateAttributeGroup': z.strictObject({
		attributeSetId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			group: z.strictObject({
				attribute_group_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				attribute_group_name: z.string().min(1).optional(),
				attribute_set_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				extension_attributes: z
					.strictObject({
						attribute_group_code: z.string().min(1).optional(),
						sort_order: z.string().min(1).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'products.listAttributes': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'products.createAttribute': z
		.strictObject({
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
					attribute_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					attribute_code: z.string().min(1),
					frontend_input: z.string().min(1),
					entity_type_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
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
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use products.createAttributeWithVisibility for live settings.',
		),
	'products.listAttributeTypes': z.strictObject({}),
	'products.getAttribute': z.strictObject({ attributeCode: z.string().min(1) }),
	'products.updateAttribute': z
		.strictObject({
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
					attribute_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					attribute_code: z.string().min(1),
					frontend_input: z.string().min(1),
					entity_type_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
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
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use products.updateAttributeWithVisibility for live settings.',
		),
	'products.deleteAttribute': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'products.getFilterability': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'products.setFilterability': z.strictObject({
		attributeCode: z.string().min(1),
		isFilterable: z.number().int(),
	}),
	'products.listAttributeOptions': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'products.addAttributeOption': z.strictObject({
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
	'products.deleteAttributeOption': z.strictObject({
		attributeCode: z.string().min(1),
		optionId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'products.updateAttributeOption': z.strictObject({
		attributeCode: z.string().min(1),
		optionId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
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
	'products.setBasePrices': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					store_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					sku: z.string().min(1),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.getBasePrices': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.setCosts': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					cost: z.number(),
					store_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					sku: z.string().min(1),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.deleteCosts': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.getCosts': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.listLinkTypes': z.strictObject({}),
	'products.listLinkAttributes': z.strictObject({ type: z.string().min(1) }),
	'products.createOption': z.strictObject({
		body: z.strictObject({
			option: z.strictObject({
				product_sku: z.string().min(1),
				option_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'products.listOptionTypes': z.strictObject({}),
	'products.updateOption': z.strictObject({
		optionId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			option: z.strictObject({
				product_sku: z.string().min(1),
				option_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'products.setSpecialPrices': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					store_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					sku: z.string().min(1),
					price_from: z.string().min(1),
					price_to: z.string().min(1),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.deleteSpecialPrices': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					store_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					sku: z.string().min(1),
					price_from: z.string().min(1),
					price_to: z.string().min(1),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.getSpecialPrices': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.setTierPrices': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					price_type: z.string().min(1),
					website_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					sku: z.string().min(1),
					customer_group: z.string().min(1),
					quantity: z.number(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.replaceTierPrices': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					price_type: z.string().min(1),
					website_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					sku: z.string().min(1),
					customer_group: z.string().min(1),
					quantity: z.number(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.deleteTierPrices': z.strictObject({
		body: z.strictObject({
			prices: z.array(
				z.strictObject({
					price: z.number(),
					price_type: z.string().min(1),
					website_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					sku: z.string().min(1),
					customer_group: z.string().min(1),
					quantity: z.number(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'products.getTierPrices': z.strictObject({
		body: z.strictObject({ skus: z.array(z.string().min(1)) }),
	}),
	'products.listTypes': z.strictObject({}),
	'products.updateStockItem': z.strictObject({
		productSku: z.string().min(1),
		itemId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			stockItem: z.strictObject({
				item_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				product_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				stock_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'products.update': z
		.strictObject({
			sku: z.string().min(1),
			body: z.strictObject({
				product: z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					sku: z.string().min(1),
					name: z.string().min(1).optional(),
					attribute_set_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					price: z.number().optional(),
					status: z.number().int().optional(),
					visibility: z.number().int().optional(),
					type_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					created_at: z.string().min(1).optional(),
					updated_at: z.string().min(1).optional(),
					weight: z.number().optional(),
					extension_attributes: z
						.strictObject({
							website_ids: z.array(z.json()).optional(),
							category_links: z
								.array(z.record(z.string(), z.json()))
								.optional(),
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
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(price|special_price|special_from_date|special_to_date|cost|tier_prices|stock_item|website_ids|category_links|category_ids|product_links|options|media_gallery_entries|discounts|bundle_product_options|position|parent_id|children|extension_attributes|apply_to|visibility|status|is_active|active|is_visible|is_visible_on_front|is_visible_in_advanced_search|is_visible_in_grid|is_pagebuilder_enabled|is_wysiwyg_enabled|is_anchor|include_in_menu|store_id|store_ids)$/i,
				),
			'Use products.updateWithVisibility for live settings.',
		),
	'products.delete': z.strictObject({ sku: z.string().min(1) }),
	'products.get': z.strictObject({
		sku: z.string().min(1),
		editMode: z.boolean().optional(),
		storeId: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
		forceReload: z.boolean().optional(),
	}),
	'products.listTierPrices': z.strictObject({
		sku: z.string().min(1),
		customerGroupId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'products.deleteTierPrice': z.strictObject({
		sku: z.string().min(1),
		customerGroupId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		qty: z.number(),
	}),
	'products.setTierPrice': z.strictObject({
		sku: z.string().min(1),
		customerGroupId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		price: z.number(),
		qty: z.number(),
	}),
	'products.addLinks': z.strictObject({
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
	'products.replaceLinks': z.strictObject({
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
	'products.listLinks': z.strictObject({
		sku: z.string().min(1),
		type: z.string().min(1),
	}),
	'products.deleteLink': z.strictObject({
		sku: z.string().min(1),
		type: z.string().min(1),
		linkedProductSku: z.string().min(1),
	}),
	'products.listOptions': z.strictObject({ sku: z.string().min(1) }),
	'products.getOption': z.strictObject({
		sku: z.string().min(1),
		optionId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'products.deleteOption': z.strictObject({
		sku: z.string().min(1),
		optionId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'products.addWebsite': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			productWebsiteLink: z.strictObject({
				sku: z.string().min(1),
				website_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
			}),
		}),
	}),
	'products.replaceWebsites': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			productWebsiteLink: z.strictObject({
				sku: z.string().min(1),
				website_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
			}),
		}),
	}),
	'products.removeWebsite': z.strictObject({
		sku: z.string().min(1),
		websiteId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'purchaseOrderCarts.setBillingAddress': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			address: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				region: z.string().min(1),
				region_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				region_code: z.string().min(1),
				country_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				street: z.array(z.string().min(1)),
				company: z.string().min(1).optional(),
				telephone: z.string().min(1),
				fax: z.string().min(1).optional(),
				postcode: z.string().min(1),
				city: z.string().min(1),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				vat_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				email: z.string().min(1),
				same_as_billing: z.number().int().optional(),
				customer_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				save_in_address_book: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						gift_registry_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						pickup_location_code: z.string().min(1).optional(),
					})
					.optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
			useForShipping: z.boolean().optional(),
		}),
	}),
	'purchaseOrderCarts.estimateShippingMethods': z.strictObject({
		cartId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			address: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				region: z.string().min(1),
				region_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				region_code: z.string().min(1),
				country_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				street: z.array(z.string().min(1)),
				company: z.string().min(1).optional(),
				telephone: z.string().min(1),
				fax: z.string().min(1).optional(),
				postcode: z.string().min(1),
				city: z.string().min(1),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				prefix: z.string().min(1).optional(),
				suffix: z.string().min(1).optional(),
				vat_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				email: z.string().min(1),
				same_as_billing: z.number().int().optional(),
				customer_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				save_in_address_book: z.number().int().optional(),
				extension_attributes: z
					.strictObject({
						discounts: z.array(z.record(z.string(), z.json())).optional(),
						gift_registry_id: z
							.union([
								z.number().int(),
								z
									.string()
									.regex(/^[0-9]+$/)
									.transform(Number),
							])
							.optional(),
						pickup_location_code: z.string().min(1).optional(),
					})
					.optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'purchaseOrderCarts.estimateShippingMethodsByAddress': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			addressId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'purchaseOrderCarts.getTotals': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'requisitionLists.create': z.strictObject({
		body: z.strictObject({
			requisitionList: z.strictObject({
				id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				customer_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				name: z.string().min(1),
				updated_at: z.string().min(1),
				description: z.string().min(1),
				items: z.array(z.record(z.string(), z.json())),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'returns.create': z.strictObject({
		body: z.strictObject({
			rmaDataObject: z.strictObject({
				increment_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				entity_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				order_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				order_increment_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				store_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				customer_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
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
	'returns.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'returns.get': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'returns.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			rmaDataObject: z.strictObject({
				increment_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				entity_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				order_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				order_increment_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				store_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				customer_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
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
	'returns.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			rmaDataObject: z.strictObject({
				increment_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				entity_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				order_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				order_increment_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				store_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				customer_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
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
	'returns.addComment': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			data: z.strictObject({
				comment: z.string().min(1),
				rma_entity_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				created_at: z.string().min(1),
				entity_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				customer_notified: z.boolean(),
				visible_on_front: z.boolean(),
				status: z.string().min(1),
				admin: z.boolean(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'returns.listComments': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'returns.listLabels': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'returns.addTrackingNumber': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			track: z.strictObject({
				entity_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				rma_entity_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				track_number: z.string().min(1),
				carrier_title: z.string().min(1),
				carrier_code: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'returns.listTrackingNumbers': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'returns.deleteTrackingNumber': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		trackId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'returnsAttributeMetadata.list': z.strictObject({}),
	'returnsAttributeMetadata.listCustomFields': z.strictObject({
		dataObjectClassName: z.string().min(1).optional(),
	}),
	'returnsAttributeMetadata.getForm': z.strictObject({
		formCode: z.string().min(1),
	}),
	'returnsAttributeMetadata.get': z.strictObject({
		attributeCode: z.string().min(1),
	}),
	'salesRules.create': z.strictObject({
		body: z.strictObject({
			rule: z.strictObject({
				rule_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				name: z.string().min(1).optional(),
				store_labels: z.array(z.record(z.string(), z.json())).optional(),
				description: z.string().min(1).optional(),
				website_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
				customer_group_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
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
				product_ids: z
					.array(
						z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
					)
					.optional(),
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
	'salesRules.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'salesRules.get': z.strictObject({
		ruleId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'salesRules.update': z.strictObject({
		ruleId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			rule: z.strictObject({
				rule_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				name: z.string().min(1).optional(),
				store_labels: z.array(z.record(z.string(), z.json())).optional(),
				description: z.string().min(1).optional(),
				website_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
				customer_group_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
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
				product_ids: z
					.array(
						z.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						]),
					)
					.optional(),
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
	'salesRules.delete': z.strictObject({
		ruleId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'search.query': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
		'searchCriteria[requestName]': z.string().min(1).optional(),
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
	'sharedCatalog.create': z.strictObject({
		body: z.strictObject({
			sharedCatalog: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				name: z.string().min(1),
				description: z.string().min(1),
				customer_group_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				type: z.number().int(),
				created_at: z.string().min(1),
				created_by: z.number().int(),
				store_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				tax_class_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
			}),
		}),
	}),
	'sharedCatalog.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'sharedCatalog.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			sharedCatalog: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				name: z.string().min(1),
				description: z.string().min(1),
				customer_group_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				type: z.number().int(),
				created_at: z.string().min(1),
				created_by: z.number().int(),
				store_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				tax_class_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
			}),
		}),
	}),
	'sharedCatalog.assignCategories': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			categories: z.array(
				z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					parent_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					name: z.string().min(1).optional(),
					is_active: z.boolean().optional(),
					position: z.number().int().optional(),
					level: z.number().int().optional(),
					children: z.string().min(1).optional(),
					created_at: z.string().min(1).optional(),
					updated_at: z.string().min(1).optional(),
					path: z.string().min(1).optional(),
					available_sort_by: z.array(z.json()).optional(),
					include_in_menu: z.boolean().optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
					custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
				}),
			),
		}),
	}),
	'sharedCatalog.assignProducts': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			products: z.array(
				z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					sku: z.string().min(1),
					name: z.string().min(1).optional(),
					attribute_set_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					price: z.number().optional(),
					status: z.number().int().optional(),
					visibility: z.number().int().optional(),
					type_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					created_at: z.string().min(1).optional(),
					updated_at: z.string().min(1).optional(),
					weight: z.number().optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
					product_links: z.array(z.record(z.string(), z.json())).optional(),
					options: z.array(z.record(z.string(), z.json())).optional(),
					media_gallery_entries: z
						.array(z.record(z.string(), z.json()))
						.optional(),
					tier_prices: z.array(z.record(z.string(), z.json())).optional(),
					custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
				}),
			),
		}),
	}),
	'sharedCatalog.listCategories': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'sharedCatalog.listProducts': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'sharedCatalog.unassignCategories': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			categories: z.array(
				z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					parent_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					name: z.string().min(1).optional(),
					is_active: z.boolean().optional(),
					position: z.number().int().optional(),
					level: z.number().int().optional(),
					children: z.string().min(1).optional(),
					created_at: z.string().min(1).optional(),
					updated_at: z.string().min(1).optional(),
					path: z.string().min(1).optional(),
					available_sort_by: z.array(z.json()).optional(),
					include_in_menu: z.boolean().optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
					custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
				}),
			),
		}),
	}),
	'sharedCatalog.unassignProducts': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			products: z.array(
				z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					sku: z.string().min(1),
					name: z.string().min(1).optional(),
					attribute_set_id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					price: z.number().optional(),
					status: z.number().int().optional(),
					visibility: z.number().int().optional(),
					type_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					created_at: z.string().min(1).optional(),
					updated_at: z.string().min(1).optional(),
					weight: z.number().optional(),
					extension_attributes: z.record(z.string(), z.json()).optional(),
					product_links: z.array(z.record(z.string(), z.json())).optional(),
					options: z.array(z.record(z.string(), z.json())).optional(),
					media_gallery_entries: z
						.array(z.record(z.string(), z.json()))
						.optional(),
					tier_prices: z.array(z.record(z.string(), z.json())).optional(),
					custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
				}),
			),
		}),
	}),
	'sharedCatalog.get': z.strictObject({
		sharedCatalogId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'sharedCatalog.delete': z.strictObject({
		sharedCatalogId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'sharedCatalog.assignCompanies': z.strictObject({
		sharedCatalogId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			companies: z.array(
				z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					status: z.number().int().optional(),
					company_name: z.string().min(1).optional(),
					legal_name: z.string().min(1).optional(),
					company_email: z.string().min(1).optional(),
					vat_tax_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					reseller_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					comment: z.string().min(1).optional(),
					street: z.array(z.json()),
					city: z.string().min(1).optional(),
					country_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					region: z.string().min(1).optional(),
					region_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					postcode: z.string().min(1).optional(),
					telephone: z.string().min(1).optional(),
					customer_group_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					sales_representative_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					reject_reason: z.string().min(1),
					rejected_at: z.string().min(1),
					super_user_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'sharedCatalog.listCompanies': z.strictObject({
		sharedCatalogId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'sharedCatalog.unassignCompanies': z.strictObject({
		sharedCatalogId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			companies: z.array(
				z.strictObject({
					id: z
						.union([
							z.number().int(),
							z
								.string()
								.regex(/^[0-9]+$/)
								.transform(Number),
						])
						.optional(),
					status: z.number().int().optional(),
					company_name: z.string().min(1).optional(),
					legal_name: z.string().min(1).optional(),
					company_email: z.string().min(1).optional(),
					vat_tax_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					reseller_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					comment: z.string().min(1).optional(),
					street: z.array(z.json()),
					city: z.string().min(1).optional(),
					country_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					region: z.string().min(1).optional(),
					region_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					postcode: z.string().min(1).optional(),
					telephone: z.string().min(1).optional(),
					customer_group_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					sales_representative_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					reject_reason: z.string().min(1),
					rejected_at: z.string().min(1),
					super_user_id: z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
					extension_attributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'shipments.create': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				billing_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				created_at: z.string().min(1).optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				email_sent: z.number().int().optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				increment_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				order_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				packages: z.array(z.record(z.string(), z.json())).optional(),
				shipment_status: z.number().int().optional(),
				shipping_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				shipping_label: z.string().min(1).optional(),
				store_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'shipments.addTracking': z.strictObject({
		body: z.strictObject({
			entity: z.strictObject({
				order_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				created_at: z.string().min(1).optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				parent_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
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
	'shipments.deleteTracking': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'shipments.get': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'shipments.listComments': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'shipments.addComment': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			entity: z.strictObject({
				is_customer_notified: z.number().int(),
				parent_id: z.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				]),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				comment: z.string().min(1),
				is_visible_on_front: z.number().int(),
				created_at: z.string().min(1).optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
			}),
		}),
	}),
	'shipments.getLabel': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'shipments.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'stockItems.listLowStock': z.strictObject({
		scopeId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		qty: z.number(),
		currentPage: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'stockItems.get': z.strictObject({
		productSku: z.string().min(1),
		scopeId: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
	}),
	'stockStatuses.get': z.strictObject({
		productSku: z.string().min(1),
		scopeId: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
	}),
	'store.listConfigs': z.strictObject({
		storeCodes: z.array(z.string().min(1)).optional(),
	}),
	'store.listGroups': z.strictObject({}),
	'store.listViews': z.strictObject({}),
	'store.listWebsites': z.strictObject({}),
	'taxClasses.create': z.strictObject({
		body: z.strictObject({
			taxClass: z.strictObject({
				class_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				class_name: z.string().min(1),
				class_type: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxClasses.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'taxClasses.update': z.strictObject({
		classId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			taxClass: z.strictObject({
				class_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				class_name: z.string().min(1),
				class_type: z.string().min(1),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxClasses.get': z.strictObject({
		taxClassId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'taxClasses.delete': z.strictObject({
		taxClassId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'taxRates.create': z.strictObject({
		body: z.strictObject({
			taxRate: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				tax_country_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				tax_region_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'taxRates.update': z.strictObject({
		body: z.strictObject({
			taxRate: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				tax_country_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				tax_region_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'taxRates.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'taxRates.get': z.strictObject({
		rateId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'taxRates.delete': z.strictObject({
		rateId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'taxRules.create': z.strictObject({
		body: z.strictObject({
			rule: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				code: z.string().min(1),
				priority: z.number().int(),
				position: z.number().int(),
				customer_tax_class_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
				product_tax_class_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
				tax_rate_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
				calculate_subtotal: z.boolean().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxRules.update': z.strictObject({
		body: z.strictObject({
			rule: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				code: z.string().min(1),
				priority: z.number().int(),
				position: z.number().int(),
				customer_tax_class_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
				product_tax_class_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
				tax_rate_ids: z.array(
					z.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					]),
				),
				calculate_subtotal: z.boolean().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'taxRules.search': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'taxRules.delete': z.strictObject({
		ruleId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'taxRules.get': z.strictObject({
		ruleId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'team.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'team.get': z.strictObject({
		teamId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'team.update': z.strictObject({
		teamId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			team: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
				custom_attributes: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'transactions.list': z.strictObject({
		filterGroups: z
			.array(
				z
					.array(
						z.strictObject({
							field: z.string().min(1),
							value: z.union([z.number(), z.string()]),
							conditionType: z.string().optional(),
						}),
					)
					.min(1),
			)
			.min(1)
			.optional(),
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
	'transactions.get': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'carts.listCoupons': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'products.createWithVisibility': z.strictObject({
		body: z.strictObject({
			product: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				sku: z.string().min(1),
				name: z.string().min(1).optional(),
				attribute_set_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				price: z.number().optional(),
				status: z.number().int().optional(),
				visibility: z.number().int().optional(),
				type_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
	'categories.createWithVisibility': z.strictObject({
		body: z.strictObject({
			category: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				parent_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'categories.updateWithVisibility': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			category: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				parent_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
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
	'cmsBlocks.createWithVisibility': z.strictObject({
		body: z.strictObject({
			block: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				identifier: z.string().min(1),
				title: z.string().min(1).optional(),
				content: z.string().optional(),
				creation_time: z.string().min(1).optional(),
				update_time: z.string().min(1).optional(),
				active: z.boolean().optional(),
			}),
		}),
	}),
	'cmsBlocks.updateWithVisibility': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			block: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				identifier: z.string().min(1),
				title: z.string().min(1).optional(),
				content: z.string().optional(),
				creation_time: z.string().min(1).optional(),
				update_time: z.string().min(1).optional(),
				active: z.boolean().optional(),
			}),
		}),
	}),
	'cmsPages.createWithVisibility': z.strictObject({
		body: z.strictObject({
			page: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				identifier: z.string().min(1),
				title: z.string().min(1).optional(),
				page_layout: z.string().min(1).optional(),
				meta_title: z.string().min(1).optional(),
				meta_keywords: z.string().min(1).optional(),
				meta_description: z.string().min(1).optional(),
				content_heading: z.string().min(1).optional(),
				content: z.string().optional(),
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
	'cmsPages.updateWithVisibility': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			page: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				identifier: z.string().min(1),
				title: z.string().min(1).optional(),
				page_layout: z.string().min(1).optional(),
				meta_title: z.string().min(1).optional(),
				meta_keywords: z.string().min(1).optional(),
				meta_description: z.string().min(1).optional(),
				content_heading: z.string().min(1).optional(),
				content: z.string().optional(),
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
	'products.createAttributeWithVisibility': z.strictObject({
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
				attribute_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				attribute_code: z.string().min(1),
				frontend_input: z.string().min(1),
				entity_type_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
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
	'products.updateAttributeWithVisibility': z.strictObject({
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
				attribute_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				attribute_code: z.string().min(1),
				frontend_input: z.string().min(1),
				entity_type_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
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
	'products.updateWithVisibility': z.strictObject({
		sku: z.string().min(1),
		body: z.strictObject({
			product: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				sku: z.string().min(1),
				name: z.string().min(1).optional(),
				attribute_set_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				price: z.number().optional(),
				status: z.number().int().optional(),
				visibility: z.number().int().optional(),
				type_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
	'images.download': z.strictObject({
		folder: z.string().min(1),
		subfolder: z.string().min(1),
		filename: z.string().min(1),
	}),
	'images.upload': z.strictObject({
		sku: z.string().min(1),
		body: FileInputSchema,
		label: z.string().min(1).optional(),
		position: z.number().int().nonnegative().optional(),
		disabled: z.boolean().optional(),
	}),
	'orders.updateAddress': z.strictObject({
		parent_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			entity: z.strictObject({
				address_type: z.string().min(1),
				city: z.string().min(1),
				company: z.string().min(1).optional(),
				country_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				customer_address_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				customer_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				email: z.string().min(1).optional(),
				entity_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				fax: z.string().min(1).optional(),
				firstname: z.string().min(1),
				lastname: z.string().min(1),
				middlename: z.string().min(1).optional(),
				parent_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				postcode: z.string().min(1),
				prefix: z.string().min(1).optional(),
				region: z.string().min(1).optional(),
				region_code: z.string().min(1).optional(),
				region_id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				street: z.array(z.string().min(1)).optional(),
				suffix: z.string().min(1).optional(),
				telephone: z.string().min(1),
				vat_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				vat_is_valid: z.number().int().optional(),
				vat_request_date: z.string().min(1).optional(),
				vat_request_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				vat_request_success: z.number().int().optional(),
				extension_attributes: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'creditMemos.cancel': z.strictObject({
		id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'customers.resendConfirmation': z.strictObject({
		body: z.strictObject({
			email: z.string().min(1),
			websiteId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			redirectUrl: z.string().min(1).optional(),
		}),
	}),
	'carts.assignCustomer': z.strictObject({
		cartId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			customerId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			storeId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
		}),
	}),
	'images.list': z.strictObject({ sku: z.string().min(1) }),
	'images.get': z.strictObject({
		sku: z.string().min(1),
		entryId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'images.update': z.strictObject({
		sku: z.string().min(1),
		entryId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			entry: z.strictObject({
				id: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				media_type: z.string().min(1),
				label: z.string().min(1),
				position: z.number().int(),
				disabled: z.boolean(),
				types: z.array(z.string().min(1)),
				file: z.string().min(1).optional(),
				content: z
					.strictObject({
						base64_encoded_data: z.string().min(1),
						type: z.string().min(1),
						name: z.string().min(1),
					})
					.optional(),
				extension_attributes: z
					.strictObject({
						video_content: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'images.remove': z.strictObject({
		sku: z.string().min(1),
		entryId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
};
export const adobecommerceEndpointOutputSchemas = {
	'products.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'customerGroups.getDefault': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			tax_class_id: z.union([z.string(), z.number()]).nullish(),
			tax_class_name: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					exclude_website_ids: z
						.array(z.union([z.string(), z.number()]))
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'directory.getCurrency': z
		.looseObject({
			base_currency_code: z.string().nullish(),
			base_currency_symbol: z.string().nullish(),
			default_display_currency_code: z.string().nullish(),
			default_display_currency_symbol: z.string().nullish(),
			available_currency_codes: z.array(z.string()).nullish(),
			exchange_rates: z.array(z.looseObject({})).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'products.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			name: z.string().nullish(),
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			visibility: z.union([z.string(), z.number()]).nullish(),
			type_id: z.union([z.string(), z.number()]).nullish(),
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
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			tier_prices: z
				.array(
					z.looseObject({ value: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'addresses.delete': z.boolean(),
	'attributeMetadata.listCustomerFields': z
		.array(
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
		)
		.refine(hasPayload),
	'attributeMetadata.getCustomerField': z
		.looseObject({
			frontend_input: z.string().nullish(),
			input_filter: z.string().nullish(),
			store_label: z.string().nullish(),
			validation_rules: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			multiline_count: z.union([z.string(), z.number()]).nullish(),
			visible: z.boolean().nullish(),
			required: z.boolean().nullish(),
			data_model: z.string().nullish(),
			options: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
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
		})
		.refine(hasPayload),
	'attributeMetadata.listCustomCustomerFields': z
		.array(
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
		)
		.refine(hasPayload),
	'attributeMetadata.getCustomerForm': z
		.array(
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
		)
		.refine(hasPayload),
	'attributeMetadata.listAddressFields': z
		.array(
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
		)
		.refine(hasPayload),
	'attributeMetadata.getAddressField': z
		.looseObject({
			frontend_input: z.string().nullish(),
			input_filter: z.string().nullish(),
			store_label: z.string().nullish(),
			validation_rules: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			multiline_count: z.union([z.string(), z.number()]).nullish(),
			visible: z.boolean().nullish(),
			required: z.boolean().nullish(),
			data_model: z.string().nullish(),
			options: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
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
		})
		.refine(hasPayload),
	'attributeMetadata.listCustomAddressFields': z
		.array(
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
		)
		.refine(hasPayload),
	'attributeMetadata.getAddressForm': z
		.array(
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
		)
		.refine(hasPayload),
	'bundleProducts.addOption': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'bundleProducts.listOptionTypes': z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				code: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'bundleProducts.updateOption': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'bundleProducts.listChildren': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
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
		)
		.refine(hasPayload),
	'bundleProducts.updateLink': z.boolean(),
	'bundleProducts.addLink': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'bundleProducts.listOptions': z
		.array(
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
		)
		.refine(hasPayload),
	'bundleProducts.getOption': z
		.looseObject({
			option_id: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			required: z.boolean().nullish(),
			type: z.string().nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			product_links: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'bundleProducts.deleteOption': z.boolean(),
	'bundleProducts.removeChild': z.boolean(),
	'carts.create': z.union([z.string(), z.number()]).refine(hasPayload),
	'carts.search': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'carts.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			converted_at: z.string().nullish(),
			is_active: z.boolean().nullish(),
			is_virtual: z.boolean().nullish(),
			items: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
			items_count: z.union([z.string(), z.number()]).nullish(),
			items_qty: z.union([z.string(), z.number()]).nullish(),
			customer: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					group_id: z.union([z.string(), z.number()]).nullish(),
					default_billing: z.string().nullish(),
					default_shipping: z.string().nullish(),
					confirmation: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					created_in: z.string().nullish(),
					dob: z.string().nullish(),
					email: z.string().nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					middlename: z.string().nullish(),
					prefix: z.string().nullish(),
					suffix: z.string().nullish(),
					gender: z.union([z.string(), z.number()]).nullish(),
					store_id: z.union([z.string(), z.number()]).nullish(),
					taxvat: z.string().nullish(),
					website_id: z.union([z.string(), z.number()]).nullish(),
					addresses: z.array(z.record(z.string(), z.json())).nullish(),
					disable_auto_group_change: z
						.union([z.string(), z.number()])
						.nullish(),
					extension_attributes: z.looseObject({}).nullish(),
					custom_attributes: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			billing_address: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					region_id: z.union([z.string(), z.number()]).nullish(),
					region_code: z.string().nullish(),
					country_id: z.union([z.string(), z.number()]).nullish(),
					street: z.array(z.string()).nullish(),
					company: z.string().nullish(),
					telephone: z.string().nullish(),
					fax: z.string().nullish(),
					postcode: z.string().nullish(),
					city: z.string().nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					middlename: z.string().nullish(),
					prefix: z.string().nullish(),
					suffix: z.string().nullish(),
					vat_id: z.union([z.string(), z.number()]).nullish(),
					customer_id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					same_as_billing: z.union([z.string(), z.number()]).nullish(),
					customer_address_id: z.union([z.string(), z.number()]).nullish(),
					save_in_address_book: z.union([z.string(), z.number()]).nullish(),
					extension_attributes: z.looseObject({}).nullish(),
					custom_attributes: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			reserved_order_id: z.union([z.string(), z.number()]).nullish(),
			orig_order_id: z.union([z.string(), z.number()]).nullish(),
			currency: z
				.looseObject({
					global_currency_code: z.string().nullish(),
					base_currency_code: z.string().nullish(),
					store_currency_code: z.string().nullish(),
					quote_currency_code: z.string().nullish(),
					store_to_base_rate: z.union([z.string(), z.number()]).nullish(),
					store_to_quote_rate: z.union([z.string(), z.number()]).nullish(),
					base_to_global_rate: z.union([z.string(), z.number()]).nullish(),
					base_to_quote_rate: z.union([z.string(), z.number()]).nullish(),
					extension_attributes: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			customer_is_guest: z.boolean().nullish(),
			customer_note: z.string().nullish(),
			customer_note_notify: z.boolean().nullish(),
			customer_tax_class_id: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					shipping_assignments: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					negotiable_quote: z
						.looseObject({ status: z.string().nullish() })
						.nullish(),
					company_id: z.union([z.string(), z.number()]).nullish(),
					coupon_codes: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'carts.applyBalance': z.boolean(),
	'carts.unapplyBalance': z.boolean(),
	'carts.getBillingAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			region_id: z.union([z.string(), z.number()]).nullish(),
			region_code: z.string().nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
			street: z.array(z.string()).nullish(),
			company: z.string().nullish(),
			telephone: z.string().nullish(),
			fax: z.string().nullish(),
			postcode: z.string().nullish(),
			city: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			middlename: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			vat_id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			email: z.string().nullish(),
			same_as_billing: z.union([z.string(), z.number()]).nullish(),
			customer_address_id: z.union([z.string(), z.number()]).nullish(),
			save_in_address_book: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					discounts: z.array(z.record(z.string(), z.json())).nullish(),
					gift_registry_id: z.union([z.string(), z.number()]).nullish(),
					pickup_location_code: z.string().nullish(),
				})
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'carts.setBillingAddress': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'carts.getCoupon': z.string(),
	'carts.removeCoupon': z.boolean(),
	'carts.applyCoupon': z.boolean(),
	'carts.estimateShippingMethods': z
		.array(
			z.looseObject({
				carrier_code: z.string().nullish(),
				method_code: z.string().nullish(),
				carrier_title: z.string().nullish(),
				method_title: z.string().nullish(),
				amount: z.union([z.string(), z.number()]).nullish(),
				base_amount: z.union([z.string(), z.number()]).nullish(),
				available: z.boolean().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
				error_message: z.string().nullish(),
				price_excl_tax: z.union([z.string(), z.number()]).nullish(),
				price_incl_tax: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'carts.estimateShippingMethodsByAddress': z
		.array(
			z.looseObject({
				carrier_code: z.string().nullish(),
				method_code: z.string().nullish(),
				carrier_title: z.string().nullish(),
				method_title: z.string().nullish(),
				amount: z.union([z.string(), z.number()]).nullish(),
				base_amount: z.union([z.string(), z.number()]).nullish(),
				available: z.boolean().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
				error_message: z.string().nullish(),
				price_excl_tax: z.union([z.string(), z.number()]).nullish(),
				price_incl_tax: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'carts.getGiftMessage': z
		.looseObject({
			gift_message_id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			sender: z.string().nullish(),
			recipient: z.string().nullish(),
			message: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					entity_id: z.union([z.string(), z.number()]).nullish(),
					entity_type: z.string().nullish(),
					wrapping_id: z.union([z.string(), z.number()]).nullish(),
					wrapping_allow_gift_receipt: z.boolean().nullish(),
					wrapping_add_printed_card: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'carts.setGiftMessage': z.boolean(),
	'carts.getItemGiftMessage': z
		.looseObject({
			gift_message_id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			sender: z.string().nullish(),
			recipient: z.string().nullish(),
			message: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					entity_id: z.union([z.string(), z.number()]).nullish(),
					entity_type: z.string().nullish(),
					wrapping_id: z.union([z.string(), z.number()]).nullish(),
					wrapping_allow_gift_receipt: z.boolean().nullish(),
					wrapping_add_printed_card: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'carts.setItemGiftMessage': z.boolean(),
	'carts.listItems': z
		.array(
			z.looseObject({
				item_id: z.union([z.string(), z.number()]).nullish(),
				sku: z.string().nullish(),
				qty: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				price: z.union([z.string(), z.number()]).nullish(),
				product_type: z.string().nullish(),
				quote_id: z.union([z.string(), z.number()]).nullish(),
				product_option: z.looseObject({}).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			}),
		)
		.refine(hasPayload),
	'carts.updateItem': z
		.looseObject({
			item_id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			qty: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			product_type: z.string().nullish(),
			quote_id: z.union([z.string(), z.number()]).nullish(),
			product_option: z
				.looseObject({ extension_attributes: z.looseObject({}).nullish() })
				.nullish(),
			extension_attributes: z
				.looseObject({
					discounts: z.array(z.record(z.string(), z.json())).nullish(),
					negotiable_quote_item: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'carts.deleteItem': z.boolean(),
	'carts.placeOrder': z.union([z.string(), z.number()]).refine(hasPayload),
	'carts.setShippingInformation': z
		.looseObject({
			payment_methods: z
				.array(z.looseObject({ title: z.string().nullish() }))
				.nullish(),
			totals: z
				.looseObject({
					grand_total: z.union([z.string(), z.number()]).nullish(),
					base_grand_total: z.union([z.string(), z.number()]).nullish(),
					subtotal: z.union([z.string(), z.number()]).nullish(),
					base_subtotal: z.union([z.string(), z.number()]).nullish(),
					discount_amount: z.union([z.string(), z.number()]).nullish(),
					base_discount_amount: z.union([z.string(), z.number()]).nullish(),
					subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
					base_subtotal_with_discount: z
						.union([z.string(), z.number()])
						.nullish(),
					shipping_amount: z.union([z.string(), z.number()]).nullish(),
					base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
					shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
					base_shipping_discount_amount: z
						.union([z.string(), z.number()])
						.nullish(),
					tax_amount: z.union([z.string(), z.number()]).nullish(),
					base_tax_amount: z.union([z.string(), z.number()]).nullish(),
					weee_tax_applied_amount: z.union([z.string(), z.number()]).nullish(),
					shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
					base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
					subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
					base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
					shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
					base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
					base_currency_code: z.string().nullish(),
					quote_currency_code: z.string().nullish(),
					coupon_code: z.string().nullish(),
					items_qty: z.union([z.string(), z.number()]).nullish(),
					items: z.array(z.record(z.string(), z.json())).nullish(),
					total_segments: z.array(z.record(z.string(), z.json())).nullish(),
					extension_attributes: z.looseObject({}).nullish(),
				})
				.nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'carts.listShippingMethods': z
		.array(
			z.looseObject({
				carrier_code: z.string().nullish(),
				method_code: z.string().nullish(),
				carrier_title: z.string().nullish(),
				method_title: z.string().nullish(),
				amount: z.union([z.string(), z.number()]).nullish(),
				base_amount: z.union([z.string(), z.number()]).nullish(),
				available: z.boolean().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
				error_message: z.string().nullish(),
				price_excl_tax: z.union([z.string(), z.number()]).nullish(),
				price_incl_tax: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'carts.getTotals': z
		.looseObject({
			grand_total: z.union([z.string(), z.number()]).nullish(),
			base_grand_total: z.union([z.string(), z.number()]).nullish(),
			subtotal: z.union([z.string(), z.number()]).nullish(),
			base_subtotal: z.union([z.string(), z.number()]).nullish(),
			discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_discount_amount: z.union([z.string(), z.number()]).nullish(),
			subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
			base_subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
			shipping_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
			shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_discount_amount: z
				.union([z.string(), z.number()])
				.nullish(),
			tax_amount: z.union([z.string(), z.number()]).nullish(),
			base_tax_amount: z.union([z.string(), z.number()]).nullish(),
			weee_tax_applied_amount: z.union([z.string(), z.number()]).nullish(),
			shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
			subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
			shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_currency_code: z.string().nullish(),
			quote_currency_code: z.string().nullish(),
			coupon_code: z.string().nullish(),
			items_qty: z.union([z.string(), z.number()]).nullish(),
			items: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
			total_segments: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						value: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
			extension_attributes: z
				.looseObject({
					coupon_label: z.string().nullish(),
					negotiable_quote_totals: z
						.looseObject({ created_at: z.string().nullish() })
						.nullish(),
					base_customer_balance_amount: z
						.union([z.string(), z.number()])
						.nullish(),
					customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
					coupon_codes: z.array(z.string()).nullish(),
					coupons_labels: z.array(z.string()).nullish(),
					reward_points_balance: z.union([z.string(), z.number()]).nullish(),
					reward_currency_amount: z.union([z.string(), z.number()]).nullish(),
					base_reward_currency_amount: z
						.union([z.string(), z.number()])
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'carts.calculateTotals': z
		.looseObject({
			grand_total: z.union([z.string(), z.number()]).nullish(),
			base_grand_total: z.union([z.string(), z.number()]).nullish(),
			subtotal: z.union([z.string(), z.number()]).nullish(),
			base_subtotal: z.union([z.string(), z.number()]).nullish(),
			discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_discount_amount: z.union([z.string(), z.number()]).nullish(),
			subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
			base_subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
			shipping_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
			shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_discount_amount: z
				.union([z.string(), z.number()])
				.nullish(),
			tax_amount: z.union([z.string(), z.number()]).nullish(),
			base_tax_amount: z.union([z.string(), z.number()]).nullish(),
			weee_tax_applied_amount: z.union([z.string(), z.number()]).nullish(),
			shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
			subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
			shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_currency_code: z.string().nullish(),
			quote_currency_code: z.string().nullish(),
			coupon_code: z.string().nullish(),
			items_qty: z.union([z.string(), z.number()]).nullish(),
			items: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
			total_segments: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						value: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
			extension_attributes: z
				.looseObject({
					coupon_label: z.string().nullish(),
					negotiable_quote_totals: z
						.looseObject({ created_at: z.string().nullish() })
						.nullish(),
					base_customer_balance_amount: z
						.union([z.string(), z.number()])
						.nullish(),
					customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
					coupon_codes: z.array(z.string()).nullish(),
					coupons_labels: z.array(z.string()).nullish(),
					reward_points_balance: z.union([z.string(), z.number()]).nullish(),
					reward_currency_amount: z.union([z.string(), z.number()]).nullish(),
					base_reward_currency_amount: z
						.union([z.string(), z.number()])
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'carts.addItem': z
		.looseObject({
			item_id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			qty: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			product_type: z.string().nullish(),
			quote_id: z.union([z.string(), z.number()]).nullish(),
			product_option: z
				.looseObject({ extension_attributes: z.looseObject({}).nullish() })
				.nullish(),
			extension_attributes: z
				.looseObject({
					discounts: z.array(z.record(z.string(), z.json())).nullish(),
					negotiable_quote_item: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'categories.create': z
		.looseObject({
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'categories.getTree': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			is_active: z.boolean().nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			level: z.union([z.string(), z.number()]).nullish(),
			product_count: z.union([z.string(), z.number()]).nullish(),
			children_data: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'categories.listAttributes': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'categories.getAttribute': z
		.looseObject({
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
			attribute_code: z.string().nullish(),
			frontend_input: z.string().nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			is_required: z.boolean().nullish(),
			options: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
			is_user_defined: z.boolean().nullish(),
			default_frontend_label: z.string().nullish(),
			frontend_labels: z.array(z.looseObject({})).nullish(),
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'categories.listAttributeOptions': z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				value: z.string().nullish(),
				sort_order: z.union([z.string(), z.number()]).nullish(),
				is_default: z.boolean().nullish(),
				store_labels: z.array(z.record(z.string(), z.json())).nullish(),
			}),
		)
		.refine(hasPayload),
	'categories.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'categories.delete': z.boolean(),
	'categories.get': z
		.looseObject({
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'categories.move': z.boolean(),
	'categories.listProducts': z
		.array(
			z.looseObject({
				sku: z.string().nullish(),
				position: z.union([z.string(), z.number()]).nullish(),
				category_id: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'categories.addProduct': z.boolean(),
	'categories.updateProduct': z.boolean(),
	'categories.removeProduct': z.boolean(),
	'categories.update': z
		.looseObject({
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'cmsBlocks.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
			title: z.string().nullish(),
			content: z.string().nullish(),
			creation_time: z.string().nullish(),
			update_time: z.string().nullish(),
			active: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'cmsBlocks.search': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					title: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'cmsBlocks.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
			title: z.string().nullish(),
			content: z.string().nullish(),
			creation_time: z.string().nullish(),
			update_time: z.string().nullish(),
			active: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'cmsBlocks.delete': z.boolean(),
	'cmsBlocks.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
			title: z.string().nullish(),
			content: z.string().nullish(),
			creation_time: z.string().nullish(),
			update_time: z.string().nullish(),
			active: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'cmsPages.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'cmsPages.search': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					title: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'cmsPages.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'cmsPages.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'cmsPages.delete': z.boolean(),
	'companies.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.union([z.string(), z.number()]).nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'companies.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			company_name: z.string().nullish(),
			legal_name: z.string().nullish(),
			company_email: z.string().nullish(),
			vat_tax_id: z.union([z.string(), z.number()]).nullish(),
			reseller_id: z.union([z.string(), z.number()]).nullish(),
			comment: z.string().nullish(),
			street: z.array(z.string()).nullish(),
			city: z.string().nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			region_id: z.union([z.string(), z.number()]).nullish(),
			postcode: z.string().nullish(),
			telephone: z.string().nullish(),
			customer_group_id: z.union([z.string(), z.number()]).nullish(),
			sales_representative_id: z.union([z.string(), z.number()]).nullish(),
			reject_reason: z.string().nullish(),
			rejected_at: z.string().nullish(),
			super_user_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					quote_config: z.looseObject({}).nullish(),
					applicable_payment_method: z
						.union([z.string(), z.number()])
						.nullish(),
					available_payment_methods: z.string().nullish(),
					use_config_settings: z.union([z.string(), z.number()]).nullish(),
					is_purchase_order_enabled: z.boolean().nullish(),
					applicable_shipping_method: z
						.union([z.string(), z.number()])
						.nullish(),
					available_shipping_methods: z.string().nullish(),
					use_config_settings_shipping: z
						.union([z.string(), z.number()])
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'companies.assignRoles': z.boolean(),
	'companies.listRelations': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'companies.listRoles': z
		.looseObject({
			items: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'companies.createRole': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			role_name: z.string().nullish(),
			permissions: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			company_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'companies.updateRole': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			role_name: z.string().nullish(),
			permissions: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			company_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'companies.getRole': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			role_name: z.string().nullish(),
			permissions: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			company_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'companies.deleteRole': z.boolean(),
	'companies.listRoleUsers': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				group_id: z.union([z.string(), z.number()]).nullish(),
				default_billing: z.string().nullish(),
				default_shipping: z.string().nullish(),
				confirmation: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				created_in: z.string().nullish(),
				dob: z.string().nullish(),
				email: z.string().nullish(),
				firstname: z.string().nullish(),
				lastname: z.string().nullish(),
				middlename: z.string().nullish(),
				prefix: z.string().nullish(),
				suffix: z.string().nullish(),
				gender: z.union([z.string(), z.number()]).nullish(),
				store_id: z.union([z.string(), z.number()]).nullish(),
				taxvat: z.string().nullish(),
				website_id: z.union([z.string(), z.number()]).nullish(),
				addresses: z.array(z.record(z.string(), z.json())).nullish(),
				disable_auto_group_change: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
				custom_attributes: z.array(z.record(z.string(), z.json())).nullish(),
			}),
		)
		.refine(hasPayload),
	'companies.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			company_name: z.string().nullish(),
			legal_name: z.string().nullish(),
			company_email: z.string().nullish(),
			vat_tax_id: z.union([z.string(), z.number()]).nullish(),
			reseller_id: z.union([z.string(), z.number()]).nullish(),
			comment: z.string().nullish(),
			street: z.array(z.string()).nullish(),
			city: z.string().nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			region_id: z.union([z.string(), z.number()]).nullish(),
			postcode: z.string().nullish(),
			telephone: z.string().nullish(),
			customer_group_id: z.union([z.string(), z.number()]).nullish(),
			sales_representative_id: z.union([z.string(), z.number()]).nullish(),
			reject_reason: z.string().nullish(),
			rejected_at: z.string().nullish(),
			super_user_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					quote_config: z.looseObject({}).nullish(),
					applicable_payment_method: z
						.union([z.string(), z.number()])
						.nullish(),
					available_payment_methods: z.string().nullish(),
					use_config_settings: z.union([z.string(), z.number()]).nullish(),
					is_purchase_order_enabled: z.boolean().nullish(),
					applicable_shipping_method: z
						.union([z.string(), z.number()])
						.nullish(),
					available_shipping_methods: z.string().nullish(),
					use_config_settings_shipping: z
						.union([z.string(), z.number()])
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'companies.delete': z.boolean(),
	'companies.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			company_name: z.string().nullish(),
			legal_name: z.string().nullish(),
			company_email: z.string().nullish(),
			vat_tax_id: z.union([z.string(), z.number()]).nullish(),
			reseller_id: z.union([z.string(), z.number()]).nullish(),
			comment: z.string().nullish(),
			street: z.array(z.string()).nullish(),
			city: z.string().nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			region_id: z.union([z.string(), z.number()]).nullish(),
			postcode: z.string().nullish(),
			telephone: z.string().nullish(),
			customer_group_id: z.union([z.string(), z.number()]).nullish(),
			sales_representative_id: z.union([z.string(), z.number()]).nullish(),
			reject_reason: z.string().nullish(),
			rejected_at: z.string().nullish(),
			super_user_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					quote_config: z.looseObject({}).nullish(),
					applicable_payment_method: z
						.union([z.string(), z.number()])
						.nullish(),
					available_payment_methods: z.string().nullish(),
					use_config_settings: z.union([z.string(), z.number()]).nullish(),
					is_purchase_order_enabled: z.boolean().nullish(),
					applicable_shipping_method: z
						.union([z.string(), z.number()])
						.nullish(),
					available_shipping_methods: z.string().nullish(),
					use_config_settings_shipping: z
						.union([z.string(), z.number()])
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'companyCredits.list': z
		.looseObject({
			items: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'companyCredits.getForCompany': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			company_id: z.union([z.string(), z.number()]).nullish(),
			credit_limit: z.union([z.string(), z.number()]).nullish(),
			balance: z.union([z.string(), z.number()]).nullish(),
			currency_code: z.string().nullish(),
			exceed_limit: z.boolean().nullish(),
			available_limit: z.union([z.string(), z.number()]).nullish(),
			credit_comment: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'companyCredits.listHistory': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.union([z.string(), z.number()]).nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'companyCredits.updateHistory': z.boolean(),
	'companyCredits.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			company_id: z.union([z.string(), z.number()]).nullish(),
			credit_limit: z.union([z.string(), z.number()]).nullish(),
			balance: z.union([z.string(), z.number()]).nullish(),
			currency_code: z.string().nullish(),
			exceed_limit: z.boolean().nullish(),
			available_limit: z.union([z.string(), z.number()]).nullish(),
			credit_comment: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'companyCredits.decreaseBalance': z.boolean(),
	'companyCredits.increaseBalance': z.boolean(),
	'companyCredits.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			company_id: z.union([z.string(), z.number()]).nullish(),
			credit_limit: z.union([z.string(), z.number()]).nullish(),
			balance: z.union([z.string(), z.number()]).nullish(),
			currency_code: z.string().nullish(),
			exceed_limit: z.boolean().nullish(),
			available_limit: z.union([z.string(), z.number()]).nullish(),
			credit_comment: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'configurableProducts.generateVariation': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				sku: z.string().nullish(),
				name: z.string().nullish(),
				attribute_set_id: z.union([z.string(), z.number()]).nullish(),
				price: z.union([z.string(), z.number()]).nullish(),
				status: z.union([z.string(), z.number()]).nullish(),
				visibility: z.union([z.string(), z.number()]).nullish(),
				type_id: z.union([z.string(), z.number()]).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				weight: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
				product_links: z.array(z.record(z.string(), z.json())).nullish(),
				options: z.array(z.record(z.string(), z.json())).nullish(),
				media_gallery_entries: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				tier_prices: z.array(z.record(z.string(), z.json())).nullish(),
				custom_attributes: z.array(z.record(z.string(), z.json())).nullish(),
			}),
		)
		.refine(hasPayload),
	'configurableProducts.addChild': z.boolean(),
	'configurableProducts.listChildren': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				sku: z.string().nullish(),
				name: z.string().nullish(),
				attribute_set_id: z.union([z.string(), z.number()]).nullish(),
				price: z.union([z.string(), z.number()]).nullish(),
				status: z.union([z.string(), z.number()]).nullish(),
				visibility: z.union([z.string(), z.number()]).nullish(),
				type_id: z.union([z.string(), z.number()]).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				weight: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
				product_links: z.array(z.record(z.string(), z.json())).nullish(),
				options: z.array(z.record(z.string(), z.json())).nullish(),
				media_gallery_entries: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				tier_prices: z.array(z.record(z.string(), z.json())).nullish(),
				custom_attributes: z.array(z.record(z.string(), z.json())).nullish(),
			}),
		)
		.refine(hasPayload),
	'configurableProducts.removeChild': z.boolean(),
	'configurableProducts.addOption': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'configurableProducts.listOptions': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				attribute_id: z.union([z.string(), z.number()]).nullish(),
				label: z.string().nullish(),
				position: z.union([z.string(), z.number()]).nullish(),
				is_use_default: z.boolean().nullish(),
				values: z.array(z.record(z.string(), z.json())).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
				product_id: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'configurableProducts.getOption': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			attribute_id: z.union([z.string(), z.number()]).nullish(),
			label: z.string().nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			is_use_default: z.boolean().nullish(),
			values: z.array(z.looseObject({})).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			product_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'configurableProducts.updateOption': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'configurableProducts.deleteOption': z.boolean(),
	'coupons.create': z
		.looseObject({
			coupon_id: z.union([z.string(), z.number()]).nullish(),
			rule_id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			usage_limit: z.union([z.string(), z.number()]).nullish(),
			usage_per_customer: z.union([z.string(), z.number()]).nullish(),
			times_used: z.union([z.string(), z.number()]).nullish(),
			expiration_date: z.string().nullish(),
			is_primary: z.boolean().nullish(),
			created_at: z.string().nullish(),
			type: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'coupons.deleteByCodes': z
		.looseObject({
			failed_items: z.array(z.string()).nullish(),
			missing_items: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'coupons.deleteByIds': z
		.looseObject({
			failed_items: z.array(z.string()).nullish(),
			missing_items: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'coupons.generate': z.array(z.string()),
	'coupons.search': z
		.looseObject({
			items: z.array(
				z.looseObject({
					created_at: z.string().nullish(),
					type: z.union([z.string(), z.number()]).nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'coupons.get': z
		.looseObject({
			coupon_id: z.union([z.string(), z.number()]).nullish(),
			rule_id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			usage_limit: z.union([z.string(), z.number()]).nullish(),
			usage_per_customer: z.union([z.string(), z.number()]).nullish(),
			times_used: z.union([z.string(), z.number()]).nullish(),
			expiration_date: z.string().nullish(),
			is_primary: z.boolean().nullish(),
			created_at: z.string().nullish(),
			type: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'coupons.update': z
		.looseObject({
			coupon_id: z.union([z.string(), z.number()]).nullish(),
			rule_id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			usage_limit: z.union([z.string(), z.number()]).nullish(),
			usage_per_customer: z.union([z.string(), z.number()]).nullish(),
			times_used: z.union([z.string(), z.number()]).nullish(),
			expiration_date: z.string().nullish(),
			is_primary: z.boolean().nullish(),
			created_at: z.string().nullish(),
			type: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'coupons.delete': z.boolean(),
	'creditMemos.create': z
		.looseObject({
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
			increment_id: z.union([z.string(), z.number()]).nullish(),
			invoice_id: z.union([z.string(), z.number()]).nullish(),
			order_currency_code: z.string().nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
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
			transaction_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'creditMemos.refund': z
		.looseObject({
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
			increment_id: z.union([z.string(), z.number()]).nullish(),
			invoice_id: z.union([z.string(), z.number()]).nullish(),
			order_currency_code: z.string().nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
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
			transaction_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'creditMemos.get': z
		.looseObject({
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
			increment_id: z.union([z.string(), z.number()]).nullish(),
			invoice_id: z.union([z.string(), z.number()]).nullish(),
			order_currency_code: z.string().nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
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
			transaction_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'creditMemos.listComments': z
		.looseObject({
			items: z.array(z.looseObject({ created_at: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'creditMemos.addComment': z
		.looseObject({
			comment: z.string().nullish(),
			created_at: z.string().nullish(),
			entity_id: z.union([z.string(), z.number()]).nullish(),
			is_customer_notified: z.union([z.string(), z.number()]).nullish(),
			is_visible_on_front: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'creditMemos.list': z
		.looseObject({
			items: z.array(z.looseObject({ created_at: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'customerGroups.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			tax_class_id: z.union([z.string(), z.number()]).nullish(),
			tax_class_name: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					exclude_website_ids: z
						.array(z.union([z.string(), z.number()]))
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'customerGroups.setDefault': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'customerGroups.getStoreDefault': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			tax_class_id: z.union([z.string(), z.number()]).nullish(),
			tax_class_name: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					exclude_website_ids: z
						.array(z.union([z.string(), z.number()]))
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'customerGroups.search': z
		.looseObject({
			items: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'customerGroups.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			tax_class_id: z.union([z.string(), z.number()]).nullish(),
			tax_class_name: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					exclude_website_ids: z
						.array(z.union([z.string(), z.number()]))
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'customerGroups.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			tax_class_id: z.union([z.string(), z.number()]).nullish(),
			tax_class_name: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					exclude_website_ids: z
						.array(z.union([z.string(), z.number()]))
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'customerGroups.delete': z.boolean(),
	'customerGroups.listPermissions': z.boolean(),
	'customers.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			group_id: z.union([z.string(), z.number()]).nullish(),
			default_billing: z.string().nullish(),
			default_shipping: z.string().nullish(),
			confirmation: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_in: z.string().nullish(),
			dob: z.string().nullish(),
			email: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			middlename: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			gender: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			taxvat: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			addresses: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			disable_auto_group_change: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					company_attributes: z
						.looseObject({
							status: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					all_company_attributes: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					is_subscribed: z.boolean().nullish(),
					assistance_allowed: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'customers.activate': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			group_id: z.union([z.string(), z.number()]).nullish(),
			default_billing: z.string().nullish(),
			default_shipping: z.string().nullish(),
			confirmation: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_in: z.string().nullish(),
			dob: z.string().nullish(),
			email: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			middlename: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			gender: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			taxvat: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			addresses: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			disable_auto_group_change: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					company_attributes: z
						.looseObject({
							status: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					all_company_attributes: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					is_subscribed: z.boolean().nullish(),
					assistance_allowed: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'customers.getAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			region: z
				.looseObject({
					region_code: z.string().nullish(),
					region: z.string().nullish(),
					region_id: z.union([z.string(), z.number()]).nullish(),
					extension_attributes: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			region_id: z.union([z.string(), z.number()]).nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
			street: z.array(z.string()).nullish(),
			company: z.string().nullish(),
			telephone: z.string().nullish(),
			fax: z.string().nullish(),
			postcode: z.string().nullish(),
			city: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			middlename: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			vat_id: z.union([z.string(), z.number()]).nullish(),
			default_shipping: z.boolean().nullish(),
			default_billing: z.boolean().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'customers.listCompanies': z
		.looseObject({
			items: z.array(
				z.looseObject({ status: z.union([z.string(), z.number()]).nullish() }),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'customers.search': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'customers.validate': z
		.looseObject({
			valid: z.boolean().nullish(),
			messages: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'customers.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			group_id: z.union([z.string(), z.number()]).nullish(),
			default_billing: z.string().nullish(),
			default_shipping: z.string().nullish(),
			confirmation: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_in: z.string().nullish(),
			dob: z.string().nullish(),
			email: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			middlename: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			gender: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			taxvat: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			addresses: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			disable_auto_group_change: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					company_attributes: z
						.looseObject({
							status: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					all_company_attributes: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					is_subscribed: z.boolean().nullish(),
					assistance_allowed: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'customers.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			group_id: z.union([z.string(), z.number()]).nullish(),
			default_billing: z.string().nullish(),
			default_shipping: z.string().nullish(),
			confirmation: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_in: z.string().nullish(),
			dob: z.string().nullish(),
			email: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			middlename: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			gender: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			taxvat: z.string().nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			addresses: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			disable_auto_group_change: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					company_attributes: z
						.looseObject({
							status: z.union([z.string(), z.number()]).nullish(),
						})
						.nullish(),
					all_company_attributes: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					is_subscribed: z.boolean().nullish(),
					assistance_allowed: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'customers.delete': z.boolean(),
	'customers.getBalance': z
		.looseObject({
			balance_id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			website_id: z.union([z.string(), z.number()]).nullish(),
			amount: z.union([z.string(), z.number()]).nullish(),
			base_currency_code: z.string().nullish(),
		})
		.refine(hasPayload),
	'customers.getBillingAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			region: z
				.looseObject({
					region_code: z.string().nullish(),
					region: z.string().nullish(),
					region_id: z.union([z.string(), z.number()]).nullish(),
					extension_attributes: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			region_id: z.union([z.string(), z.number()]).nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
			street: z.array(z.string()).nullish(),
			company: z.string().nullish(),
			telephone: z.string().nullish(),
			fax: z.string().nullish(),
			postcode: z.string().nullish(),
			city: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			middlename: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			vat_id: z.union([z.string(), z.number()]).nullish(),
			default_shipping: z.boolean().nullish(),
			default_billing: z.boolean().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'customers.createCart': z.union([z.string(), z.number()]).refine(hasPayload),
	'customers.listAssignedCompanies': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				status: z.union([z.string(), z.number()]).nullish(),
				company_name: z.string().nullish(),
				legal_name: z.string().nullish(),
				company_email: z.string().nullish(),
				vat_tax_id: z.union([z.string(), z.number()]).nullish(),
				reseller_id: z.union([z.string(), z.number()]).nullish(),
				comment: z.string().nullish(),
				street: z.array(z.string()).nullish(),
				city: z.string().nullish(),
				country_id: z.union([z.string(), z.number()]).nullish(),
				region: z.string().nullish(),
				region_id: z.union([z.string(), z.number()]).nullish(),
				postcode: z.string().nullish(),
				telephone: z.string().nullish(),
				customer_group_id: z.union([z.string(), z.number()]).nullish(),
				sales_representative_id: z.union([z.string(), z.number()]).nullish(),
				reject_reason: z.string().nullish(),
				rejected_at: z.string().nullish(),
				super_user_id: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			}),
		)
		.refine(hasPayload),
	'customers.getAssignedCompany': z
		.looseObject({
			customer_id: z.union([z.string(), z.number()]).nullish(),
			company_id: z.union([z.string(), z.number()]).nullish(),
			job_title: z.string().nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			telephone: z.string().nullish(),
			is_default: z.boolean().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'customers.getConfirmationStatus': z.string(),
	'customers.getReadOnlyPermissions': z.boolean(),
	'customers.getShippingAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			region: z
				.looseObject({
					region_code: z.string().nullish(),
					region: z.string().nullish(),
					region_id: z.union([z.string(), z.number()]).nullish(),
					extension_attributes: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			region_id: z.union([z.string(), z.number()]).nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
			street: z.array(z.string()).nullish(),
			company: z.string().nullish(),
			telephone: z.string().nullish(),
			fax: z.string().nullish(),
			postcode: z.string().nullish(),
			city: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			middlename: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			vat_id: z.union([z.string(), z.number()]).nullish(),
			default_shipping: z.boolean().nullish(),
			default_billing: z.boolean().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'directory.listCountries': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				two_letter_abbreviation: z.string().nullish(),
				three_letter_abbreviation: z.string().nullish(),
				full_name_locale: z.string().nullish(),
				full_name_english: z.string().nullish(),
				available_regions: z.array(z.record(z.string(), z.json())).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'directory.getCountry': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			two_letter_abbreviation: z.string().nullish(),
			three_letter_abbreviation: z.string().nullish(),
			full_name_locale: z.string().nullish(),
			full_name_english: z.string().nullish(),
			available_regions: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'eav.createAttributeSet': z
		.looseObject({
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			attribute_set_name: z.string().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'eav.listAttributeSets': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'eav.getAttributeSet': z
		.looseObject({
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			attribute_set_name: z.string().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'eav.deleteAttributeSet': z.boolean(),
	'eav.updateAttributeSet': z
		.looseObject({
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			attribute_set_name: z.string().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'giftWrappings.create': z
		.looseObject({
			wrapping_id: z.union([z.string(), z.number()]).nullish(),
			design: z.string().nullish(),
			status: z.union([z.string(), z.number()]),
			base_price: z.union([z.string(), z.number()]).nullish(),
			image_name: z.string().nullish(),
			image_base64_content: z.string().nullish(),
			base_currency_code: z.string().nullish(),
			website_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			image_url: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'giftWrappings.list': z
		.looseObject({
			items: z.array(
				z.looseObject({ status: z.union([z.string(), z.number()]).nullish() }),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'giftWrappings.get': z
		.looseObject({
			wrapping_id: z.union([z.string(), z.number()]).nullish(),
			design: z.string().nullish(),
			status: z.union([z.string(), z.number()]),
			base_price: z.union([z.string(), z.number()]).nullish(),
			image_name: z.string().nullish(),
			image_base64_content: z.string().nullish(),
			base_currency_code: z.string().nullish(),
			website_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			image_url: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'giftWrappings.delete': z.boolean(),
	'giftWrappings.update': z
		.looseObject({
			wrapping_id: z.union([z.string(), z.number()]).nullish(),
			design: z.string().nullish(),
			status: z.union([z.string(), z.number()]),
			base_price: z.union([z.string(), z.number()]).nullish(),
			image_name: z.string().nullish(),
			image_base64_content: z.string().nullish(),
			base_currency_code: z.string().nullish(),
			website_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			image_url: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'hierarchy.get': z
		.array(
			z.looseObject({
				structure_id: z.union([z.string(), z.number()]).nullish(),
				entity_id: z.union([z.string(), z.number()]).nullish(),
				entity_type: z.string().nullish(),
				structure_parent_id: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'inventory.checkRequestedQuantities': z
		.array(
			z.looseObject({
				sku: z.string().nullish(),
				stock_id: z.union([z.string(), z.number()]).nullish(),
				salable: z.boolean().nullish(),
				errors: z.array(z.record(z.string(), z.json())).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'inventory.checkSalability': z
		.array(
			z.looseObject({
				sku: z.string().nullish(),
				stock_id: z.union([z.string(), z.number()]).nullish(),
				salable: z.boolean().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'inventory.assignSources': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'inventory.transferSources': z.boolean(),
	'inventory.unassignSources': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'inventory.getStockIndex': z
		.array(
			z.looseObject({
				sku: z.string().nullish(),
				qty: z.union([z.string(), z.number()]).nullish(),
				is_salable: z.boolean().nullish(),
			}),
		)
		.refine(hasPayload),
	'inventory.exportSalableQuantity': z
		.looseObject({
			items: z.array(z.record(z.string(), z.json())),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'inventory.getDistance': z.union([z.string(), z.number()]).refine(hasPayload),
	'inventory.getDistanceProvider': z.string(),
	'inventory.geocodeAddress': z
		.looseObject({
			lat: z.union([z.string(), z.number()]).nullish(),
			lng: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'inventory.geocodeAddresses': z
		.array(
			z.looseObject({
				lat: z.union([z.string(), z.number()]).nullish(),
				lng: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'inventory.getSalableQuantity': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'inventory.listSourcesByPriority': z
		.array(
			z.looseObject({
				source_code: z.string().nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				contact_name: z.string().nullish(),
				enabled: z.boolean().nullish(),
				description: z.string().nullish(),
				latitude: z.union([z.string(), z.number()]).nullish(),
				longitude: z.union([z.string(), z.number()]).nullish(),
				country_id: z.union([z.string(), z.number()]).nullish(),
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
		)
		.refine(hasPayload),
	'inventory.listPickupLocations': z
		.looseObject({
			items: z.array(z.looseObject({ name: z.string().nullish() })),
			search_request: z
				.looseObject({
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
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'inventory.searchPickupLocations': z
		.looseObject({
			items: z.array(z.looseObject({ name: z.string().nullish() })),
			search_request: z
				.looseObject({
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
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'inventory.checkRequestedQuantity': z
		.looseObject({
			salable: z.boolean().nullish(),
			errors: z
				.array(z.looseObject({ message: z.string().nullish() }))
				.nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'inventory.checkProduct': z.boolean(),
	'inventory.getLowStockThreshold': z
		.looseObject({
			source_code: z.string().nullish(),
			notify_stock_qty: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'inventory.listSourceItems': z
		.looseObject({
			items: z.array(
				z.looseObject({ status: z.union([z.string(), z.number()]).nullish() }),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'inventory.listSelectionAlgorithms': z
		.array(
			z.looseObject({
				code: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'inventory.selectSources': z
		.looseObject({
			source_selection_items: z.array(z.looseObject({})).nullish(),
			shippable: z.boolean().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'inventory.listSources': z
		.looseObject({
			items: z.array(z.looseObject({ name: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'inventory.getSource': z
		.looseObject({
			source_code: z.string().nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			contact_name: z.string().nullish(),
			enabled: z.boolean().nullish(),
			description: z.string().nullish(),
			latitude: z.union([z.string(), z.number()]).nullish(),
			longitude: z.union([z.string(), z.number()]).nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'inventory.resolveStock': z
		.looseObject({
			stock_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					sales_channels: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'inventory.listSourceLinks': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'inventory.listStocks': z
		.looseObject({
			items: z.array(z.looseObject({ name: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'inventory.createStock': z.union([z.string(), z.number()]).refine(hasPayload),
	'inventory.getStock': z
		.looseObject({
			stock_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					sales_channels: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'inventory.updateStock': z.union([z.string(), z.number()]).refine(hasPayload),
	'invoices.refundInvoice': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'invoices.list': z
		.looseObject({
			items: z.array(z.looseObject({ created_at: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'invoices.create': z
		.looseObject({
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
			increment_id: z.union([z.string(), z.number()]).nullish(),
			is_used_for_refund: z.union([z.string(), z.number()]).nullish(),
			order_currency_code: z.string().nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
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
			total_qty: z.union([z.string(), z.number()]).nullish(),
			transaction_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'invoices.addComment': z
		.looseObject({
			is_customer_notified: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			comment: z.string().nullish(),
			is_visible_on_front: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			entity_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'invoices.get': z
		.looseObject({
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
			increment_id: z.union([z.string(), z.number()]).nullish(),
			is_used_for_refund: z.union([z.string(), z.number()]).nullish(),
			order_currency_code: z.string().nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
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
			total_qty: z.union([z.string(), z.number()]).nullish(),
			transaction_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'invoices.capture': z.union([z.boolean(), z.string()]).refine(hasPayload),
	'invoices.listComments': z
		.looseObject({
			items: z.array(z.looseObject({ created_at: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'invoices.void': z.boolean(),
	'negotiableCarts.getBillingAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			region: z.string().nullish(),
			region_id: z.union([z.string(), z.number()]).nullish(),
			region_code: z.string().nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
			street: z.array(z.string()).nullish(),
			company: z.string().nullish(),
			telephone: z.string().nullish(),
			fax: z.string().nullish(),
			postcode: z.string().nullish(),
			city: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			middlename: z.string().nullish(),
			prefix: z.string().nullish(),
			suffix: z.string().nullish(),
			vat_id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			email: z.string().nullish(),
			same_as_billing: z.union([z.string(), z.number()]).nullish(),
			customer_address_id: z.union([z.string(), z.number()]).nullish(),
			save_in_address_book: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					discounts: z.array(z.record(z.string(), z.json())).nullish(),
					gift_registry_id: z.union([z.string(), z.number()]).nullish(),
					pickup_location_code: z.string().nullish(),
				})
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'negotiableCarts.setBillingAddress': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'negotiableCarts.removeCoupon': z.boolean(),
	'negotiableCarts.applyCoupon': z.boolean(),
	'negotiableCarts.estimateShippingMethods': z
		.array(
			z.looseObject({
				carrier_code: z.string().nullish(),
				method_code: z.string().nullish(),
				carrier_title: z.string().nullish(),
				method_title: z.string().nullish(),
				amount: z.union([z.string(), z.number()]).nullish(),
				base_amount: z.union([z.string(), z.number()]).nullish(),
				available: z.boolean().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
				error_message: z.string().nullish(),
				price_excl_tax: z.union([z.string(), z.number()]).nullish(),
				price_incl_tax: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'negotiableCarts.estimateShippingMethodsByAddress': z
		.array(
			z.looseObject({
				carrier_code: z.string().nullish(),
				method_code: z.string().nullish(),
				carrier_title: z.string().nullish(),
				method_title: z.string().nullish(),
				amount: z.union([z.string(), z.number()]).nullish(),
				base_amount: z.union([z.string(), z.number()]).nullish(),
				available: z.boolean().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
				error_message: z.string().nullish(),
				price_excl_tax: z.union([z.string(), z.number()]).nullish(),
				price_incl_tax: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'negotiableCarts.setShippingInformation': z
		.looseObject({
			payment_methods: z
				.array(z.looseObject({ title: z.string().nullish() }))
				.nullish(),
			totals: z
				.looseObject({
					grand_total: z.union([z.string(), z.number()]).nullish(),
					base_grand_total: z.union([z.string(), z.number()]).nullish(),
					subtotal: z.union([z.string(), z.number()]).nullish(),
					base_subtotal: z.union([z.string(), z.number()]).nullish(),
					discount_amount: z.union([z.string(), z.number()]).nullish(),
					base_discount_amount: z.union([z.string(), z.number()]).nullish(),
					subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
					base_subtotal_with_discount: z
						.union([z.string(), z.number()])
						.nullish(),
					shipping_amount: z.union([z.string(), z.number()]).nullish(),
					base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
					shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
					base_shipping_discount_amount: z
						.union([z.string(), z.number()])
						.nullish(),
					tax_amount: z.union([z.string(), z.number()]).nullish(),
					base_tax_amount: z.union([z.string(), z.number()]).nullish(),
					weee_tax_applied_amount: z.union([z.string(), z.number()]).nullish(),
					shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
					base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
					subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
					base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
					shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
					base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
					base_currency_code: z.string().nullish(),
					quote_currency_code: z.string().nullish(),
					coupon_code: z.string().nullish(),
					items_qty: z.union([z.string(), z.number()]).nullish(),
					items: z.array(z.record(z.string(), z.json())).nullish(),
					total_segments: z.array(z.record(z.string(), z.json())).nullish(),
					extension_attributes: z.looseObject({}).nullish(),
				})
				.nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'negotiableCarts.getTotals': z
		.looseObject({
			grand_total: z.union([z.string(), z.number()]).nullish(),
			base_grand_total: z.union([z.string(), z.number()]).nullish(),
			subtotal: z.union([z.string(), z.number()]).nullish(),
			base_subtotal: z.union([z.string(), z.number()]).nullish(),
			discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_discount_amount: z.union([z.string(), z.number()]).nullish(),
			subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
			base_subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
			shipping_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
			shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_discount_amount: z
				.union([z.string(), z.number()])
				.nullish(),
			tax_amount: z.union([z.string(), z.number()]).nullish(),
			base_tax_amount: z.union([z.string(), z.number()]).nullish(),
			weee_tax_applied_amount: z.union([z.string(), z.number()]).nullish(),
			shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
			subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
			shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_currency_code: z.string().nullish(),
			quote_currency_code: z.string().nullish(),
			coupon_code: z.string().nullish(),
			items_qty: z.union([z.string(), z.number()]).nullish(),
			items: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
			total_segments: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						value: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
			extension_attributes: z
				.looseObject({
					coupon_label: z.string().nullish(),
					negotiable_quote_totals: z
						.looseObject({ created_at: z.string().nullish() })
						.nullish(),
					base_customer_balance_amount: z
						.union([z.string(), z.number()])
						.nullish(),
					customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
					coupon_codes: z.array(z.string()).nullish(),
					coupons_labels: z.array(z.string()).nullish(),
					reward_points_balance: z.union([z.string(), z.number()]).nullish(),
					reward_currency_amount: z.union([z.string(), z.number()]).nullish(),
					base_reward_currency_amount: z
						.union([z.string(), z.number()])
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'negotiableQuote.decline': z.boolean(),
	'negotiableQuote.createDraft': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'negotiableQuote.refreshPrices': z.boolean(),
	'negotiableQuote.request': z.boolean(),
	'negotiableQuote.submitToCustomer': z.boolean(),
	'negotiableQuote.duplicate': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'negotiableQuote.listComments': z
		.array(
			z.looseObject({
				entity_id: z.union([z.string(), z.number()]).nullish(),
				parent_id: z.union([z.string(), z.number()]).nullish(),
				creator_type: z.union([z.string(), z.number()]).nullish(),
				is_decline: z.union([z.string(), z.number()]).nullish(),
				is_draft: z.union([z.string(), z.number()]).nullish(),
				creator_id: z.union([z.string(), z.number()]).nullish(),
				comment: z.string().nullish(),
				created_at: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
				attachments: z.array(z.record(z.string(), z.json())).nullish(),
			}),
		)
		.refine(hasPayload),
	'negotiableQuote.setShippingMethod': z.boolean(),
	'negotiableQuoteTemplate.list': z
		.looseObject({
			items: z.array(z.record(z.string(), z.json())),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'negotiableQuoteTemplate.createDraft': z
		.looseObject({
			template_id: z.union([z.string(), z.number()]).nullish(),
			parent_quote_id: z.union([z.string(), z.number()]).nullish(),
			template_name: z.string().nullish(),
			status: z.string(),
			expiration_date: z.string().nullish(),
			creator_id: z.union([z.string(), z.number()]).nullish(),
			creator_type: z.union([z.string(), z.number()]).nullish(),
			min_orders: z.union([z.string(), z.number()]).nullish(),
			max_orders: z.union([z.string(), z.number()]).nullish(),
			is_min_max_qty_used: z.boolean().nullish(),
			activated_at: z.string().nullish(),
			last_shared_at: z.string().nullish(),
			inactivated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'negotiableQuoteTemplate.generateQuote': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'negotiableQuoteTemplate.listReferenceLinks': z
		.looseObject({
			items: z.array(z.record(z.string(), z.json())),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'negotiableQuoteTemplate.getReferenceLink': z
		.looseObject({
			link_id: z.union([z.string(), z.number()]).nullish(),
			template_id: z.union([z.string(), z.number()]).nullish(),
			document_name: z.string().nullish(),
			document_identifier: z.string().nullish(),
			reference_document_url: z.string().nullish(),
			created_at: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'negotiableQuoteTemplate.request': z
		.looseObject({
			template_id: z.union([z.string(), z.number()]).nullish(),
			parent_quote_id: z.union([z.string(), z.number()]).nullish(),
			template_name: z.string().nullish(),
			status: z.string(),
			expiration_date: z.string().nullish(),
			creator_id: z.union([z.string(), z.number()]).nullish(),
			creator_type: z.union([z.string(), z.number()]).nullish(),
			min_orders: z.union([z.string(), z.number()]).nullish(),
			max_orders: z.union([z.string(), z.number()]).nullish(),
			is_min_max_qty_used: z.boolean().nullish(),
			activated_at: z.string().nullish(),
			last_shared_at: z.string().nullish(),
			inactivated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'negotiableQuoteTemplate.get': z
		.looseObject({
			template_id: z.union([z.string(), z.number()]).nullish(),
			parent_quote_id: z.union([z.string(), z.number()]).nullish(),
			template_name: z.string().nullish(),
			status: z.string(),
			expiration_date: z.string().nullish(),
			creator_id: z.union([z.string(), z.number()]).nullish(),
			creator_type: z.union([z.string(), z.number()]).nullish(),
			min_orders: z.union([z.string(), z.number()]).nullish(),
			max_orders: z.union([z.string(), z.number()]).nullish(),
			is_min_max_qty_used: z.boolean().nullish(),
			activated_at: z.string().nullish(),
			last_shared_at: z.string().nullish(),
			inactivated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'orders.notifyReadyForPickup': z
		.looseObject({
			successful: z.boolean().nullish(),
			errors: z.array(z.string()).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'orders.createInvoice': z.union([z.string(), z.number()]).refine(hasPayload),
	'orders.refund': z.union([z.string(), z.number()]).refine(hasPayload),
	'orders.ship': z.union([z.string(), z.number()]).refine(hasPayload),
	'orders.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					created_at: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'orders.create': z
		.looseObject({
			adjustment_negative: z.union([z.string(), z.number()]).nullish(),
			adjustment_positive: z.union([z.string(), z.number()]).nullish(),
			applied_rule_ids: z.union([z.string(), z.number()]).nullish(),
			base_adjustment_negative: z.union([z.string(), z.number()]).nullish(),
			base_adjustment_positive: z.union([z.string(), z.number()]).nullish(),
			base_currency_code: z.string().nullish(),
			base_discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_discount_canceled: z.union([z.string(), z.number()]).nullish(),
			base_discount_invoiced: z.union([z.string(), z.number()]).nullish(),
			base_discount_refunded: z.union([z.string(), z.number()]).nullish(),
			base_grand_total: z.union([z.string(), z.number()]).nullish(),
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
			base_shipping_discount_amount: z
				.union([z.string(), z.number()])
				.nullish(),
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
			customer_email: z.string().nullish(),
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
			ext_customer_id: z.union([z.string(), z.number()]).nullish(),
			ext_order_id: z.union([z.string(), z.number()]).nullish(),
			forced_shipment_with_invoice: z.union([z.string(), z.number()]).nullish(),
			global_currency_code: z.string().nullish(),
			grand_total: z.union([z.string(), z.number()]).nullish(),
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
			increment_id: z.union([z.string(), z.number()]).nullish(),
			is_virtual: z.union([z.string(), z.number()]).nullish(),
			order_currency_code: z.string().nullish(),
			original_increment_id: z.union([z.string(), z.number()]).nullish(),
			payment_authorization_amount: z.union([z.string(), z.number()]).nullish(),
			payment_auth_expiration: z.union([z.string(), z.number()]).nullish(),
			quote_address_id: z.union([z.string(), z.number()]).nullish(),
			quote_id: z.union([z.string(), z.number()]).nullish(),
			relation_child_id: z.union([z.string(), z.number()]).nullish(),
			relation_child_real_id: z.union([z.string(), z.number()]).nullish(),
			relation_parent_id: z.union([z.string(), z.number()]).nullish(),
			relation_parent_real_id: z.union([z.string(), z.number()]).nullish(),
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
					country_id: z.union([z.string(), z.number()]).nullish(),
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
					vat_id: z.union([z.string(), z.number()]).nullish(),
					vat_is_valid: z.union([z.string(), z.number()]).nullish(),
					vat_request_date: z.string().nullish(),
					vat_request_id: z.union([z.string(), z.number()]).nullish(),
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
					cc_trans_id: z.union([z.string(), z.number()]).nullish(),
					cc_type: z.string().nullish(),
					echeck_account_name: z.string().nullish(),
					echeck_account_type: z.string().nullish(),
					echeck_bank_name: z.string().nullish(),
					echeck_routing_number: z.string().nullish(),
					echeck_type: z.string().nullish(),
					entity_id: z.union([z.string(), z.number()]).nullish(),
					last_trans_id: z.union([z.string(), z.number()]).nullish(),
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
					shipping_assignments: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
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
					customer_balance_invoiced: z
						.union([z.string(), z.number()])
						.nullish(),
					base_customer_balance_refunded: z
						.union([z.string(), z.number()])
						.nullish(),
					customer_balance_refunded: z
						.union([z.string(), z.number()])
						.nullish(),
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
					gw_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'orders.place': z
		.looseObject({
			adjustment_negative: z.union([z.string(), z.number()]).nullish(),
			adjustment_positive: z.union([z.string(), z.number()]).nullish(),
			applied_rule_ids: z.union([z.string(), z.number()]).nullish(),
			base_adjustment_negative: z.union([z.string(), z.number()]).nullish(),
			base_adjustment_positive: z.union([z.string(), z.number()]).nullish(),
			base_currency_code: z.string().nullish(),
			base_discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_discount_canceled: z.union([z.string(), z.number()]).nullish(),
			base_discount_invoiced: z.union([z.string(), z.number()]).nullish(),
			base_discount_refunded: z.union([z.string(), z.number()]).nullish(),
			base_grand_total: z.union([z.string(), z.number()]).nullish(),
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
			base_shipping_discount_amount: z
				.union([z.string(), z.number()])
				.nullish(),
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
			customer_email: z.string().nullish(),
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
			ext_customer_id: z.union([z.string(), z.number()]).nullish(),
			ext_order_id: z.union([z.string(), z.number()]).nullish(),
			forced_shipment_with_invoice: z.union([z.string(), z.number()]).nullish(),
			global_currency_code: z.string().nullish(),
			grand_total: z.union([z.string(), z.number()]).nullish(),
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
			increment_id: z.union([z.string(), z.number()]).nullish(),
			is_virtual: z.union([z.string(), z.number()]).nullish(),
			order_currency_code: z.string().nullish(),
			original_increment_id: z.union([z.string(), z.number()]).nullish(),
			payment_authorization_amount: z.union([z.string(), z.number()]).nullish(),
			payment_auth_expiration: z.union([z.string(), z.number()]).nullish(),
			quote_address_id: z.union([z.string(), z.number()]).nullish(),
			quote_id: z.union([z.string(), z.number()]).nullish(),
			relation_child_id: z.union([z.string(), z.number()]).nullish(),
			relation_child_real_id: z.union([z.string(), z.number()]).nullish(),
			relation_parent_id: z.union([z.string(), z.number()]).nullish(),
			relation_parent_real_id: z.union([z.string(), z.number()]).nullish(),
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
					country_id: z.union([z.string(), z.number()]).nullish(),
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
					vat_id: z.union([z.string(), z.number()]).nullish(),
					vat_is_valid: z.union([z.string(), z.number()]).nullish(),
					vat_request_date: z.string().nullish(),
					vat_request_id: z.union([z.string(), z.number()]).nullish(),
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
					cc_trans_id: z.union([z.string(), z.number()]).nullish(),
					cc_type: z.string().nullish(),
					echeck_account_name: z.string().nullish(),
					echeck_account_type: z.string().nullish(),
					echeck_bank_name: z.string().nullish(),
					echeck_routing_number: z.string().nullish(),
					echeck_type: z.string().nullish(),
					entity_id: z.union([z.string(), z.number()]).nullish(),
					last_trans_id: z.union([z.string(), z.number()]).nullish(),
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
					shipping_assignments: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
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
					customer_balance_invoiced: z
						.union([z.string(), z.number()])
						.nullish(),
					base_customer_balance_refunded: z
						.union([z.string(), z.number()])
						.nullish(),
					customer_balance_refunded: z
						.union([z.string(), z.number()])
						.nullish(),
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
					gw_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'orders.listItems': z
		.looseObject({
			items: z.array(
				z.looseObject({
					created_at: z.string().nullish(),
					name: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'orders.getItem': z
		.looseObject({
			additional_data: z.string().nullish(),
			amount_refunded: z.union([z.string(), z.number()]).nullish(),
			applied_rule_ids: z.union([z.string(), z.number()]).nullish(),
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
			ext_order_item_id: z.union([z.string(), z.number()]).nullish(),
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
			weee_tax_applied_row_amount: z.union([z.string(), z.number()]).nullish(),
			weee_tax_disposition: z.union([z.string(), z.number()]).nullish(),
			weee_tax_row_disposition: z.union([z.string(), z.number()]).nullish(),
			weight: z.union([z.string(), z.number()]).nullish(),
			parent_item: z
				.looseObject({
					additional_data: z.string().nullish(),
					amount_refunded: z.union([z.string(), z.number()]).nullish(),
					applied_rule_ids: z.union([z.string(), z.number()]).nullish(),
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
					base_weee_tax_disposition: z
						.union([z.string(), z.number()])
						.nullish(),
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
					ext_order_item_id: z.union([z.string(), z.number()]).nullish(),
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
					gw_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'orders.get': z
		.looseObject({
			adjustment_negative: z.union([z.string(), z.number()]).nullish(),
			adjustment_positive: z.union([z.string(), z.number()]).nullish(),
			applied_rule_ids: z.union([z.string(), z.number()]).nullish(),
			base_adjustment_negative: z.union([z.string(), z.number()]).nullish(),
			base_adjustment_positive: z.union([z.string(), z.number()]).nullish(),
			base_currency_code: z.string().nullish(),
			base_discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_discount_canceled: z.union([z.string(), z.number()]).nullish(),
			base_discount_invoiced: z.union([z.string(), z.number()]).nullish(),
			base_discount_refunded: z.union([z.string(), z.number()]).nullish(),
			base_grand_total: z.union([z.string(), z.number()]).nullish(),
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
			base_shipping_discount_amount: z
				.union([z.string(), z.number()])
				.nullish(),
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
			customer_email: z.string().nullish(),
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
			ext_customer_id: z.union([z.string(), z.number()]).nullish(),
			ext_order_id: z.union([z.string(), z.number()]).nullish(),
			forced_shipment_with_invoice: z.union([z.string(), z.number()]).nullish(),
			global_currency_code: z.string().nullish(),
			grand_total: z.union([z.string(), z.number()]).nullish(),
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
			increment_id: z.union([z.string(), z.number()]).nullish(),
			is_virtual: z.union([z.string(), z.number()]).nullish(),
			order_currency_code: z.string().nullish(),
			original_increment_id: z.union([z.string(), z.number()]).nullish(),
			payment_authorization_amount: z.union([z.string(), z.number()]).nullish(),
			payment_auth_expiration: z.union([z.string(), z.number()]).nullish(),
			quote_address_id: z.union([z.string(), z.number()]).nullish(),
			quote_id: z.union([z.string(), z.number()]).nullish(),
			relation_child_id: z.union([z.string(), z.number()]).nullish(),
			relation_child_real_id: z.union([z.string(), z.number()]).nullish(),
			relation_parent_id: z.union([z.string(), z.number()]).nullish(),
			relation_parent_real_id: z.union([z.string(), z.number()]).nullish(),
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
					country_id: z.union([z.string(), z.number()]).nullish(),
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
					vat_id: z.union([z.string(), z.number()]).nullish(),
					vat_is_valid: z.union([z.string(), z.number()]).nullish(),
					vat_request_date: z.string().nullish(),
					vat_request_id: z.union([z.string(), z.number()]).nullish(),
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
					cc_trans_id: z.union([z.string(), z.number()]).nullish(),
					cc_type: z.string().nullish(),
					echeck_account_name: z.string().nullish(),
					echeck_account_type: z.string().nullish(),
					echeck_bank_name: z.string().nullish(),
					echeck_routing_number: z.string().nullish(),
					echeck_type: z.string().nullish(),
					entity_id: z.union([z.string(), z.number()]).nullish(),
					last_trans_id: z.union([z.string(), z.number()]).nullish(),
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
					shipping_assignments: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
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
					customer_balance_invoiced: z
						.union([z.string(), z.number()])
						.nullish(),
					base_customer_balance_refunded: z
						.union([z.string(), z.number()])
						.nullish(),
					customer_balance_refunded: z
						.union([z.string(), z.number()])
						.nullish(),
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
					gw_id: z.union([z.string(), z.number()]).nullish(),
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
		})
		.refine(hasPayload),
	'orders.cancel': z.boolean(),
	'orders.addComment': z.boolean(),
	'orders.listComments': z
		.looseObject({
			items: z.array(
				z.looseObject({
					created_at: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'orders.hold': z.boolean(),
	'orders.listStatuses': z.string(),
	'orders.unhold': z.boolean(),
	'productsRenderInfo.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'products.createAttributeSet': z
		.looseObject({
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			attribute_set_name: z.string().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'products.assignAttribute': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'products.createAttributeGroup': z
		.looseObject({
			attribute_group_id: z.union([z.string(), z.number()]).nullish(),
			attribute_group_name: z.string().nullish(),
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					attribute_group_code: z.string().nullish(),
					sort_order: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'products.listAttributeGroups': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'products.deleteAttributeGroup': z.boolean(),
	'products.listAttributeSets': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'products.getAttributeSet': z
		.looseObject({
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			attribute_set_name: z.string().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'products.deleteAttributeSet': z.boolean(),
	'products.updateAttributeSet': z
		.looseObject({
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			attribute_set_name: z.string().nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'products.listSetAttributes': z
		.array(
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
				entity_type_id: z.union([z.string(), z.number()]).nullish(),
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
		)
		.refine(hasPayload),
	'products.removeAttributeFromSet': z.boolean(),
	'products.updateAttributeGroup': z
		.looseObject({
			attribute_group_id: z.union([z.string(), z.number()]).nullish(),
			attribute_group_name: z.string().nullish(),
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z
				.looseObject({
					attribute_group_code: z.string().nullish(),
					sort_order: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'products.listAttributes': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'products.createAttribute': z
		.looseObject({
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
			attribute_code: z.string().nullish(),
			frontend_input: z.string().nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			is_required: z.boolean().nullish(),
			options: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
			is_user_defined: z.boolean().nullish(),
			default_frontend_label: z.string().nullish(),
			frontend_labels: z.array(z.looseObject({})).nullish(),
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'products.listAttributeTypes': z
		.array(
			z.looseObject({
				value: z.string().nullish(),
				label: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.getAttribute': z
		.looseObject({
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
			attribute_code: z.string().nullish(),
			frontend_input: z.string().nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			is_required: z.boolean().nullish(),
			options: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
			is_user_defined: z.boolean().nullish(),
			default_frontend_label: z.string().nullish(),
			frontend_labels: z.array(z.looseObject({})).nullish(),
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'products.updateAttribute': z
		.looseObject({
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
			attribute_code: z.string().nullish(),
			frontend_input: z.string().nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			is_required: z.boolean().nullish(),
			options: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
			is_user_defined: z.boolean().nullish(),
			default_frontend_label: z.string().nullish(),
			frontend_labels: z.array(z.looseObject({})).nullish(),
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'products.deleteAttribute': z.boolean(),
	'products.getFilterability': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'products.setFilterability': z.boolean(),
	'products.listAttributeOptions': z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				value: z.string().nullish(),
				sort_order: z.union([z.string(), z.number()]).nullish(),
				is_default: z.boolean().nullish(),
				store_labels: z.array(z.record(z.string(), z.json())).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.addAttributeOption': z.string(),
	'products.deleteAttributeOption': z.boolean(),
	'products.updateAttributeOption': z.boolean(),
	'products.setBasePrices': z
		.array(
			z.looseObject({
				message: z.string().nullish(),
				parameters: z.array(z.string()).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.getBasePrices': z
		.array(
			z.looseObject({
				price: z.union([z.string(), z.number()]).nullish(),
				store_id: z.union([z.string(), z.number()]).nullish(),
				sku: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.setCosts': z
		.array(
			z.looseObject({
				message: z.string().nullish(),
				parameters: z.array(z.string()).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.deleteCosts': z.boolean(),
	'products.getCosts': z
		.array(
			z.looseObject({
				cost: z.union([z.string(), z.number()]).nullish(),
				store_id: z.union([z.string(), z.number()]).nullish(),
				sku: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.listLinkTypes': z
		.array(
			z.looseObject({
				code: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.listLinkAttributes': z
		.array(
			z.looseObject({
				code: z.string().nullish(),
				type: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.createOption': z
		.looseObject({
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
			values: z.array(z.looseObject({ title: z.string().nullish() })).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'products.listOptionTypes': z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				code: z.string().nullish(),
				group: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.updateOption': z
		.looseObject({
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
			values: z.array(z.looseObject({ title: z.string().nullish() })).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'products.setSpecialPrices': z
		.array(
			z.looseObject({
				message: z.string().nullish(),
				parameters: z.array(z.string()).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.deleteSpecialPrices': z
		.array(
			z.looseObject({
				message: z.string().nullish(),
				parameters: z.array(z.string()).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.getSpecialPrices': z
		.array(
			z.looseObject({
				price: z.union([z.string(), z.number()]).nullish(),
				store_id: z.union([z.string(), z.number()]).nullish(),
				sku: z.string().nullish(),
				price_from: z.string().nullish(),
				price_to: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.setTierPrices': z
		.array(
			z.looseObject({
				message: z.string().nullish(),
				parameters: z.array(z.string()).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.replaceTierPrices': z
		.array(
			z.looseObject({
				message: z.string().nullish(),
				parameters: z.array(z.string()).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.deleteTierPrices': z
		.array(
			z.looseObject({
				message: z.string().nullish(),
				parameters: z.array(z.string()).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.getTierPrices': z
		.array(
			z.looseObject({
				price: z.union([z.string(), z.number()]).nullish(),
				price_type: z.string().nullish(),
				website_id: z.union([z.string(), z.number()]).nullish(),
				sku: z.string().nullish(),
				customer_group: z.string().nullish(),
				quantity: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.listTypes': z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				label: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.updateStockItem': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'products.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			name: z.string().nullish(),
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			visibility: z.union([z.string(), z.number()]).nullish(),
			type_id: z.union([z.string(), z.number()]).nullish(),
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
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			tier_prices: z
				.array(
					z.looseObject({ value: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'products.delete': z.boolean(),
	'products.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			name: z.string().nullish(),
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			visibility: z.union([z.string(), z.number()]).nullish(),
			type_id: z.union([z.string(), z.number()]).nullish(),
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
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			tier_prices: z
				.array(
					z.looseObject({ value: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'products.listTierPrices': z
		.array(
			z.looseObject({
				customer_group_id: z.union([z.string(), z.number()]).nullish(),
				qty: z.union([z.string(), z.number()]).nullish(),
				value: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.deleteTierPrice': z.boolean(),
	'products.setTierPrice': z.boolean(),
	'products.addLinks': z.boolean(),
	'products.replaceLinks': z.boolean(),
	'products.listLinks': z
		.array(
			z.looseObject({
				sku: z.string().nullish(),
				link_type: z.string().nullish(),
				linked_product_sku: z.string().nullish(),
				linked_product_type: z.string().nullish(),
				position: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			}),
		)
		.refine(hasPayload),
	'products.deleteLink': z.boolean(),
	'products.listOptions': z
		.array(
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
		)
		.refine(hasPayload),
	'products.getOption': z
		.looseObject({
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
			values: z.array(z.looseObject({ title: z.string().nullish() })).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'products.deleteOption': z.boolean(),
	'products.addWebsite': z.boolean(),
	'products.replaceWebsites': z.boolean(),
	'products.removeWebsite': z.boolean(),
	'purchaseOrderCarts.setBillingAddress': z
		.union([z.string(), z.number()])
		.refine(hasPayload),
	'purchaseOrderCarts.estimateShippingMethods': z
		.array(
			z.looseObject({
				carrier_code: z.string().nullish(),
				method_code: z.string().nullish(),
				carrier_title: z.string().nullish(),
				method_title: z.string().nullish(),
				amount: z.union([z.string(), z.number()]).nullish(),
				base_amount: z.union([z.string(), z.number()]).nullish(),
				available: z.boolean().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
				error_message: z.string().nullish(),
				price_excl_tax: z.union([z.string(), z.number()]).nullish(),
				price_incl_tax: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'purchaseOrderCarts.estimateShippingMethodsByAddress': z
		.array(
			z.looseObject({
				carrier_code: z.string().nullish(),
				method_code: z.string().nullish(),
				carrier_title: z.string().nullish(),
				method_title: z.string().nullish(),
				amount: z.union([z.string(), z.number()]).nullish(),
				base_amount: z.union([z.string(), z.number()]).nullish(),
				available: z.boolean().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
				error_message: z.string().nullish(),
				price_excl_tax: z.union([z.string(), z.number()]).nullish(),
				price_incl_tax: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'purchaseOrderCarts.getTotals': z
		.looseObject({
			grand_total: z.union([z.string(), z.number()]).nullish(),
			base_grand_total: z.union([z.string(), z.number()]).nullish(),
			subtotal: z.union([z.string(), z.number()]).nullish(),
			base_subtotal: z.union([z.string(), z.number()]).nullish(),
			discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_discount_amount: z.union([z.string(), z.number()]).nullish(),
			subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
			base_subtotal_with_discount: z.union([z.string(), z.number()]).nullish(),
			shipping_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_amount: z.union([z.string(), z.number()]).nullish(),
			shipping_discount_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_discount_amount: z
				.union([z.string(), z.number()])
				.nullish(),
			tax_amount: z.union([z.string(), z.number()]).nullish(),
			base_tax_amount: z.union([z.string(), z.number()]).nullish(),
			weee_tax_applied_amount: z.union([z.string(), z.number()]).nullish(),
			shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
			base_shipping_tax_amount: z.union([z.string(), z.number()]).nullish(),
			subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_subtotal_incl_tax: z.union([z.string(), z.number()]).nullish(),
			shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_shipping_incl_tax: z.union([z.string(), z.number()]).nullish(),
			base_currency_code: z.string().nullish(),
			quote_currency_code: z.string().nullish(),
			coupon_code: z.string().nullish(),
			items_qty: z.union([z.string(), z.number()]).nullish(),
			items: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
			total_segments: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						value: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
			extension_attributes: z
				.looseObject({
					coupon_label: z.string().nullish(),
					negotiable_quote_totals: z
						.looseObject({ created_at: z.string().nullish() })
						.nullish(),
					base_customer_balance_amount: z
						.union([z.string(), z.number()])
						.nullish(),
					customer_balance_amount: z.union([z.string(), z.number()]).nullish(),
					coupon_codes: z.array(z.string()).nullish(),
					coupons_labels: z.array(z.string()).nullish(),
					reward_points_balance: z.union([z.string(), z.number()]).nullish(),
					reward_currency_amount: z.union([z.string(), z.number()]).nullish(),
					base_reward_currency_amount: z
						.union([z.string(), z.number()])
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'requisitionLists.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
			description: z.string().nullish(),
			items: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'returns.create': z
		.looseObject({
			increment_id: z.union([z.string(), z.number()]).nullish(),
			entity_id: z.union([z.string(), z.number()]).nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
			order_increment_id: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			date_requested: z.string().nullish(),
			customer_custom_email: z.string().nullish(),
			items: z.array(z.looseObject({ status: z.string().nullish() })),
			status: z.string(),
			comments: z
				.array(
					z.looseObject({
						created_at: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			tracks: z.array(z.looseObject({})).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'returns.list': z
		.looseObject({
			items: z.array(z.looseObject({ status: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'returns.get': z
		.looseObject({
			increment_id: z.union([z.string(), z.number()]).nullish(),
			entity_id: z.union([z.string(), z.number()]).nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
			order_increment_id: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			date_requested: z.string().nullish(),
			customer_custom_email: z.string().nullish(),
			items: z.array(z.looseObject({ status: z.string().nullish() })),
			status: z.string(),
			comments: z
				.array(
					z.looseObject({
						created_at: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			tracks: z.array(z.looseObject({})).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'returns.delete': z.boolean(),
	'returns.update': z
		.looseObject({
			increment_id: z.union([z.string(), z.number()]).nullish(),
			entity_id: z.union([z.string(), z.number()]).nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
			order_increment_id: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			date_requested: z.string().nullish(),
			customer_custom_email: z.string().nullish(),
			items: z.array(z.looseObject({ status: z.string().nullish() })),
			status: z.string(),
			comments: z
				.array(
					z.looseObject({
						created_at: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			tracks: z.array(z.looseObject({})).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'returns.addComment': z.boolean(),
	'returns.listComments': z
		.looseObject({
			items: z.array(
				z.looseObject({
					created_at: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'returns.listLabels': z.string(),
	'returns.addTrackingNumber': z.boolean(),
	'returns.listTrackingNumbers': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'returns.deleteTrackingNumber': z.boolean(),
	'returnsAttributeMetadata.list': z
		.array(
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
		)
		.refine(hasPayload),
	'returnsAttributeMetadata.listCustomFields': z
		.array(z.looseObject({ attribute_code: z.string().nullish() }))
		.refine(hasPayload),
	'returnsAttributeMetadata.getForm': z
		.array(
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
		)
		.refine(hasPayload),
	'returnsAttributeMetadata.get': z
		.looseObject({
			frontend_input: z.string().nullish(),
			input_filter: z.string().nullish(),
			store_label: z.string().nullish(),
			validation_rules: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			multiline_count: z.union([z.string(), z.number()]).nullish(),
			visible: z.boolean().nullish(),
			required: z.boolean().nullish(),
			data_model: z.string().nullish(),
			options: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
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
		})
		.refine(hasPayload),
	'salesRules.create': z
		.looseObject({
			rule_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			store_labels: z.array(z.looseObject({})).nullish(),
			description: z.string().nullish(),
			website_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			customer_group_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			from_date: z.string().nullish(),
			to_date: z.string().nullish(),
			uses_per_customer: z.union([z.string(), z.number()]).nullish(),
			is_active: z.boolean().nullish(),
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
			stop_rules_processing: z.boolean().nullish(),
			is_advanced: z.boolean().nullish(),
			product_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			simple_action: z.string().nullish(),
			discount_amount: z.union([z.string(), z.number()]).nullish(),
			discount_qty: z.union([z.string(), z.number()]).nullish(),
			discount_step: z.union([z.string(), z.number()]).nullish(),
			apply_to_shipping: z.boolean().nullish(),
			times_used: z.union([z.string(), z.number()]).nullish(),
			is_rss: z.boolean().nullish(),
			coupon_type: z.string().nullish(),
			use_auto_generation: z.boolean().nullish(),
			uses_per_coupon: z.union([z.string(), z.number()]).nullish(),
			simple_free_shipping: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					reward_points_delta: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'salesRules.search': z
		.looseObject({
			items: z.array(z.looseObject({ name: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'salesRules.get': z
		.looseObject({
			rule_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			store_labels: z.array(z.looseObject({})).nullish(),
			description: z.string().nullish(),
			website_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			customer_group_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			from_date: z.string().nullish(),
			to_date: z.string().nullish(),
			uses_per_customer: z.union([z.string(), z.number()]).nullish(),
			is_active: z.boolean().nullish(),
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
			stop_rules_processing: z.boolean().nullish(),
			is_advanced: z.boolean().nullish(),
			product_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			simple_action: z.string().nullish(),
			discount_amount: z.union([z.string(), z.number()]).nullish(),
			discount_qty: z.union([z.string(), z.number()]).nullish(),
			discount_step: z.union([z.string(), z.number()]).nullish(),
			apply_to_shipping: z.boolean().nullish(),
			times_used: z.union([z.string(), z.number()]).nullish(),
			is_rss: z.boolean().nullish(),
			coupon_type: z.string().nullish(),
			use_auto_generation: z.boolean().nullish(),
			uses_per_coupon: z.union([z.string(), z.number()]).nullish(),
			simple_free_shipping: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					reward_points_delta: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'salesRules.update': z
		.looseObject({
			rule_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			store_labels: z.array(z.looseObject({})).nullish(),
			description: z.string().nullish(),
			website_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			customer_group_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			from_date: z.string().nullish(),
			to_date: z.string().nullish(),
			uses_per_customer: z.union([z.string(), z.number()]).nullish(),
			is_active: z.boolean().nullish(),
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
			stop_rules_processing: z.boolean().nullish(),
			is_advanced: z.boolean().nullish(),
			product_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			sort_order: z.union([z.string(), z.number()]).nullish(),
			simple_action: z.string().nullish(),
			discount_amount: z.union([z.string(), z.number()]).nullish(),
			discount_qty: z.union([z.string(), z.number()]).nullish(),
			discount_step: z.union([z.string(), z.number()]).nullish(),
			apply_to_shipping: z.boolean().nullish(),
			times_used: z.union([z.string(), z.number()]).nullish(),
			is_rss: z.boolean().nullish(),
			coupon_type: z.string().nullish(),
			use_auto_generation: z.boolean().nullish(),
			uses_per_coupon: z.union([z.string(), z.number()]).nullish(),
			simple_free_shipping: z.string().nullish(),
			extension_attributes: z
				.looseObject({
					reward_points_delta: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'salesRules.delete': z.boolean(),
	'search.query': z
		.looseObject({
			items: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			aggregations: z
				.looseObject({
					buckets: z.array(z.record(z.string(), z.json())).nullish(),
					bucket_names: z.array(z.string()).nullish(),
				})
				.nullish(),
			search_criteria: z
				.looseObject({
					request_name: z.string().nullish(),
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'sharedCatalog.create': z.union([z.string(), z.number()]).refine(hasPayload),
	'sharedCatalog.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'sharedCatalog.update': z.union([z.string(), z.number()]).refine(hasPayload),
	'sharedCatalog.assignCategories': z.boolean(),
	'sharedCatalog.assignProducts': z.boolean(),
	'sharedCatalog.listCategories': z.array(z.union([z.string(), z.number()])),
	'sharedCatalog.listProducts': z.array(z.string()),
	'sharedCatalog.unassignCategories': z.boolean(),
	'sharedCatalog.unassignProducts': z.boolean(),
	'sharedCatalog.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			customer_group_id: z.union([z.string(), z.number()]).nullish(),
			type: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			created_by: z.union([z.string(), z.number()]).nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			tax_class_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'sharedCatalog.delete': z.boolean(),
	'sharedCatalog.assignCompanies': z.boolean(),
	'sharedCatalog.listCompanies': z.string(),
	'sharedCatalog.unassignCompanies': z.boolean(),
	'shipments.create': z
		.looseObject({
			billing_address_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			email_sent: z.union([z.string(), z.number()]).nullish(),
			entity_id: z.union([z.string(), z.number()]).nullish(),
			increment_id: z.union([z.string(), z.number()]).nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
			packages: z.array(z.looseObject({})).nullish(),
			shipment_status: z.union([z.string(), z.number()]).nullish(),
			shipping_address_id: z.union([z.string(), z.number()]).nullish(),
			shipping_label: z.string().nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			total_qty: z.union([z.string(), z.number()]).nullish(),
			total_weight: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
			items: z.array(z.looseObject({ name: z.string().nullish() })),
			tracks: z
				.array(
					z.looseObject({
						created_at: z.string().nullish(),
						title: z.string().nullish(),
					}),
				)
				.nullish(),
			comments: z
				.array(z.looseObject({ created_at: z.string().nullish() }))
				.nullish(),
			extension_attributes: z
				.looseObject({ source_code: z.string().nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'shipments.addTracking': z
		.looseObject({
			order_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			entity_id: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
			weight: z.union([z.string(), z.number()]).nullish(),
			qty: z.union([z.string(), z.number()]).nullish(),
			description: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			track_number: z.string().nullish(),
			title: z.string().nullish(),
			carrier_code: z.string().nullish(),
		})
		.refine(hasPayload),
	'shipments.deleteTracking': z.boolean(),
	'shipments.get': z
		.looseObject({
			billing_address_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			customer_id: z.union([z.string(), z.number()]).nullish(),
			email_sent: z.union([z.string(), z.number()]).nullish(),
			entity_id: z.union([z.string(), z.number()]).nullish(),
			increment_id: z.union([z.string(), z.number()]).nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
			packages: z.array(z.looseObject({})).nullish(),
			shipment_status: z.union([z.string(), z.number()]).nullish(),
			shipping_address_id: z.union([z.string(), z.number()]).nullish(),
			shipping_label: z.string().nullish(),
			store_id: z.union([z.string(), z.number()]).nullish(),
			total_qty: z.union([z.string(), z.number()]).nullish(),
			total_weight: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
			items: z.array(z.looseObject({ name: z.string().nullish() })),
			tracks: z
				.array(
					z.looseObject({
						created_at: z.string().nullish(),
						title: z.string().nullish(),
					}),
				)
				.nullish(),
			comments: z
				.array(z.looseObject({ created_at: z.string().nullish() }))
				.nullish(),
			extension_attributes: z
				.looseObject({ source_code: z.string().nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'shipments.listComments': z
		.looseObject({
			items: z.array(z.looseObject({ created_at: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'shipments.addComment': z
		.looseObject({
			is_customer_notified: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			comment: z.string().nullish(),
			is_visible_on_front: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			entity_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'shipments.getLabel': z.string(),
	'shipments.list': z
		.looseObject({
			items: z.array(z.looseObject({ created_at: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'stockItems.listLowStock': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					mapper_interface_name: z.string().nullish(),
					criteria_list: z.array(z.record(z.string(), z.json())).nullish(),
					filters: z.array(z.string()).nullish(),
					orders: z.array(z.string()).nullish(),
					limit: z.array(z.string()).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'stockItems.get': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'stockStatuses.get': z
		.looseObject({
			product_id: z.union([z.string(), z.number()]).nullish(),
			stock_id: z.union([z.string(), z.number()]).nullish(),
			qty: z.union([z.string(), z.number()]).nullish(),
			stock_status: z.union([z.string(), z.number()]).nullish(),
			stock_item: z
				.looseObject({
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
					stock_status_changed_auto: z
						.union([z.string(), z.number()])
						.nullish(),
					extension_attributes: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'store.listConfigs': z
		.array(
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
		)
		.refine(hasPayload),
	'store.listGroups': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				website_id: z.union([z.string(), z.number()]).nullish(),
				root_category_id: z.union([z.string(), z.number()]).nullish(),
				default_store_id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				code: z.string().nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'store.listViews': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				code: z.string().nullish(),
				name: z.string().nullish(),
				website_id: z.union([z.string(), z.number()]).nullish(),
				store_group_id: z.union([z.string(), z.number()]).nullish(),
				is_active: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'store.listWebsites': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				code: z.string().nullish(),
				name: z.string().nullish(),
				default_group_id: z.union([z.string(), z.number()]).nullish(),
				extension_attributes: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.refine(hasPayload),
	'taxClasses.create': z.string(),
	'taxClasses.search': z
		.looseObject({
			items: z.array(z.looseObject({})),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'taxClasses.update': z.string(),
	'taxClasses.get': z
		.looseObject({
			class_id: z.union([z.string(), z.number()]).nullish(),
			class_name: z.string().nullish(),
			class_type: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'taxClasses.delete': z.boolean(),
	'taxRates.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			tax_country_id: z.union([z.string(), z.number()]).nullish(),
			tax_region_id: z.union([z.string(), z.number()]).nullish(),
			region_name: z.string().nullish(),
			tax_postcode: z.string().nullish(),
			zip_is_range: z.union([z.string(), z.number()]).nullish(),
			zip_from: z.union([z.string(), z.number()]).nullish(),
			zip_to: z.union([z.string(), z.number()]).nullish(),
			rate: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			titles: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'taxRates.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			tax_country_id: z.union([z.string(), z.number()]).nullish(),
			tax_region_id: z.union([z.string(), z.number()]).nullish(),
			region_name: z.string().nullish(),
			tax_postcode: z.string().nullish(),
			zip_is_range: z.union([z.string(), z.number()]).nullish(),
			zip_from: z.union([z.string(), z.number()]).nullish(),
			zip_to: z.union([z.string(), z.number()]).nullish(),
			rate: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			titles: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'taxRates.search': z
		.looseObject({
			items: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'taxRates.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			tax_country_id: z.union([z.string(), z.number()]).nullish(),
			tax_region_id: z.union([z.string(), z.number()]).nullish(),
			region_name: z.string().nullish(),
			tax_postcode: z.string().nullish(),
			zip_is_range: z.union([z.string(), z.number()]).nullish(),
			zip_from: z.union([z.string(), z.number()]).nullish(),
			zip_to: z.union([z.string(), z.number()]).nullish(),
			rate: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			titles: z.array(z.looseObject({ value: z.string().nullish() })).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'taxRates.delete': z.boolean(),
	'taxRules.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			priority: z.union([z.string(), z.number()]).nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			customer_tax_class_ids: z
				.array(z.union([z.string(), z.number()]))
				.nullish(),
			product_tax_class_ids: z
				.array(z.union([z.string(), z.number()]))
				.nullish(),
			tax_rate_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			calculate_subtotal: z.boolean().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'taxRules.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			priority: z.union([z.string(), z.number()]).nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			customer_tax_class_ids: z
				.array(z.union([z.string(), z.number()]))
				.nullish(),
			product_tax_class_ids: z
				.array(z.union([z.string(), z.number()]))
				.nullish(),
			tax_rate_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			calculate_subtotal: z.boolean().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'taxRules.search': z
		.looseObject({
			items: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'taxRules.delete': z.boolean(),
	'taxRules.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			code: z.string().nullish(),
			priority: z.union([z.string(), z.number()]).nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			customer_tax_class_ids: z
				.array(z.union([z.string(), z.number()]))
				.nullish(),
			product_tax_class_ids: z
				.array(z.union([z.string(), z.number()]))
				.nullish(),
			tax_rate_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			calculate_subtotal: z.boolean().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'team.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'team.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'team.update': z.boolean(),
	'transactions.list': z
		.looseObject({
			items: z.array(z.looseObject({ created_at: z.string().nullish() })),
			search_criteria: z
				.looseObject({
					filter_groups: z.array(z.record(z.string(), z.json())).nullish(),
					sort_orders: z.array(z.record(z.string(), z.json())).nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
					current_page: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			total_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'transactions.get': z
		.looseObject({
			transaction_id: z.union([z.string(), z.number()]).nullish(),
			parent_id: z.union([z.string(), z.number()]).nullish(),
			order_id: z.union([z.string(), z.number()]).nullish(),
			payment_id: z.union([z.string(), z.number()]).nullish(),
			txn_id: z.union([z.string(), z.number()]).nullish(),
			parent_txn_id: z.union([z.string(), z.number()]).nullish(),
			txn_type: z.string().nullish(),
			is_closed: z.union([z.string(), z.number()]).nullish(),
			additional_information: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			child_transactions: z
				.array(z.looseObject({ created_at: z.string().nullish() }))
				.nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'carts.listCoupons': z.array(z.string()),
	'products.createWithVisibility': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			name: z.string().nullish(),
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			visibility: z.union([z.string(), z.number()]).nullish(),
			type_id: z.union([z.string(), z.number()]).nullish(),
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
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			tier_prices: z
				.array(
					z.looseObject({ value: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'categories.createWithVisibility': z
		.looseObject({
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'categories.updateWithVisibility': z
		.looseObject({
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'cmsBlocks.createWithVisibility': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
			title: z.string().nullish(),
			content: z.string().nullish(),
			creation_time: z.string().nullish(),
			update_time: z.string().nullish(),
			active: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'cmsBlocks.updateWithVisibility': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
			title: z.string().nullish(),
			content: z.string().nullish(),
			creation_time: z.string().nullish(),
			update_time: z.string().nullish(),
			active: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'cmsPages.createWithVisibility': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'cmsPages.updateWithVisibility': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			identifier: z.string().nullish(),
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
		})
		.refine(hasPayload),
	'products.createAttributeWithVisibility': z
		.looseObject({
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
			attribute_code: z.string().nullish(),
			frontend_input: z.string().nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			is_required: z.boolean().nullish(),
			options: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
			is_user_defined: z.boolean().nullish(),
			default_frontend_label: z.string().nullish(),
			frontend_labels: z.array(z.looseObject({})).nullish(),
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'products.updateAttributeWithVisibility': z
		.looseObject({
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
			attribute_code: z.string().nullish(),
			frontend_input: z.string().nullish(),
			entity_type_id: z.union([z.string(), z.number()]).nullish(),
			is_required: z.boolean().nullish(),
			options: z
				.array(z.looseObject({ value: z.string().nullish() }))
				.nullish(),
			is_user_defined: z.boolean().nullish(),
			default_frontend_label: z.string().nullish(),
			frontend_labels: z.array(z.looseObject({})).nullish(),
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
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'products.updateWithVisibility': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sku: z.string().nullish(),
			name: z.string().nullish(),
			attribute_set_id: z.union([z.string(), z.number()]).nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
			status: z.union([z.string(), z.number()]).nullish(),
			visibility: z.union([z.string(), z.number()]).nullish(),
			type_id: z.union([z.string(), z.number()]).nullish(),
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
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			tier_prices: z
				.array(
					z.looseObject({ value: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			custom_attributes: z
				.array(
					z.looseObject({
						attribute_code: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'images.download': FileOutputSchema,
	'images.upload': z.union([z.number(), z.string()]).refine(hasPayload),
	'orders.updateAddress': z
		.looseObject({
			address_type: z.string().nullish(),
			city: z.string().nullish(),
			company: z.string().nullish(),
			country_id: z.union([z.string(), z.number()]).nullish(),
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
			vat_id: z.union([z.string(), z.number()]).nullish(),
			vat_is_valid: z.union([z.string(), z.number()]).nullish(),
			vat_request_date: z.string().nullish(),
			vat_request_id: z.union([z.string(), z.number()]).nullish(),
			vat_request_success: z.union([z.string(), z.number()]).nullish(),
			extension_attributes: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'creditMemos.cancel': z.boolean(),
	'customers.resendConfirmation': z.boolean(),
	'carts.assignCustomer': z.boolean(),
	'images.list': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				media_type: z.string().nullish(),
				label: z.string().nullish(),
				position: z.union([z.string(), z.number()]).nullish(),
				disabled: z.boolean().nullish(),
				types: z.array(z.string()).nullish(),
				file: z.string().nullish(),
				content: z
					.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				extension_attributes: z.looseObject({}).nullish(),
			}),
		)
		.refine(hasPayload),
	'images.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			media_type: z.string().nullish(),
			label: z.string().nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			disabled: z.boolean().nullish(),
			types: z.array(z.string()).nullish(),
			file: z.string().nullish(),
			content: z
				.looseObject({ type: z.string().nullish(), name: z.string().nullish() })
				.nullish(),
			extension_attributes: z
				.looseObject({ video_content: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'images.update': z.boolean(),
	'images.remove': z.boolean(),
};
