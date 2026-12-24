import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
const callback = z.url().refine((v) => {
	try {
		return v.startsWith('https://') && new URL(v).password !== '***';
	} catch {
		return false;
	}
}, 'Use an https address and the real password');
const outUserInformation = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	mobile: z.string().nullish(),
	role: z.string().nullish(),
	created_at: z.string().nullish(),
	merchant: z
		.looseObject({
			id: reference.nullish(),
			username: z.string().nullish(),
			name: z.string().nullish(),
			avatar: z.string().nullish(),
			store_location: z.string().nullish(),
			plan: z.string().nullish(),
			status: z.string().nullish(),
			domain: z.string().nullish(),
			tax_number: z.string().nullish(),
			commercial_number: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const outEmployees = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	mobile: z.string().nullish(),
	mobile_code: z.string().nullish(),
	email: z.string().nullish(),
	role: z.string().nullish(),
	status: z.string().nullish(),
});
const outPagination2 = z
	.looseObject({
		count: numeric.nullish(),
		current: numeric.nullish(),
		next: z.string().nullish(),
		total: numeric.nullish(),
		perPage: numeric.nullish(),
		currentPage: numeric.nullish(),
		totalPages: numeric.nullish(),
		links: z
			.union([z.array(z.json()), z.record(z.string(), z.json())])
			.nullish(),
	})
	.nullable();
const outListStoreScopes = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	countries: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				code: z.string().nullish(),
			}),
		)
		.nullish(),
	primary_currency: z
		.looseObject({
			code: z.string().nullish(),
			name: z.string().nullish(),
			symbol: z.string().nullish(),
		})
		.nullish(),
	default_language: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			rtl: z.boolean().nullish(),
			flag: z.string().nullish(),
			iso_code: z.string().nullish(),
			country_code: z.string().nullish(),
			sort_order: numeric.nullish(),
			is_default: z.boolean().nullish(),
			auto_translate: z.boolean().nullish(),
		})
		.nullish(),
	is_default: z.boolean().nullish(),
	domain: z.string().nullish(),
	url: z.string().nullish(),
	status: z.string().nullish(),
	store_id: reference.nullish(),
	theme_customization_id: reference.nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
	branches: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				is_default: z.boolean().nullish(),
				priority: numeric.nullish(),
			}),
		)
		.nullish(),
	supported_languages: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				rtl: z.boolean().nullish(),
				flag: z.string().nullish(),
				iso_code: z.string().nullish(),
				country_code: z.string().nullish(),
				sort_order: numeric.nullish(),
				is_default: z.boolean().nullish(),
				auto_translate: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const outShowStoreScopesDetails = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	countries: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				code: z.string().nullish(),
			}),
		)
		.nullish(),
	cities: z.array(z.string()).nullish(),
	branches: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				is_default: z.boolean().nullish(),
				priority: numeric.nullish(),
			}),
		)
		.nullish(),
	is_default: z.boolean().nullish(),
	primary_currency: z
		.looseObject({
			code: z.string().nullish(),
			name: z.string().nullish(),
			symbol: z.string().nullish(),
		})
		.nullish(),
	supported_currencies: z
		.array(
			z.looseObject({
				code: z.string().nullish(),
				name: z.string().nullish(),
				symbol: z.string().nullish(),
			}),
		)
		.nullish(),
	default_language: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			rtl: z.boolean().nullish(),
			flag: z.string().nullish(),
			iso_code: z.string().nullish(),
			country_code: z.string().nullish(),
			sort_order: numeric.nullish(),
			is_default: z.boolean().nullish(),
			auto_translate: z.boolean().nullish(),
		})
		.nullish(),
	supported_languages: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				rtl: z.boolean().nullish(),
				flag: z.string().nullish(),
				iso_code: z.string().nullish(),
				country_code: z.string().nullish(),
				sort_order: numeric.nullish(),
				is_default: z.boolean().nullish(),
				auto_translate: z.boolean().nullish(),
			}),
		)
		.nullish(),
	domain: z.string().nullish(),
	status: z.boolean().nullish(),
	settings: z
		.looseObject({
			show_product_availability: z.boolean().nullish(),
			stock_deduction_strategy: z.json().nullish(),
			stock_quantity: z.array(z.string()).nullish(),
			shipment_strategy: z
				.looseObject({
					type: z.string().nullish(),
					calculate_method: z.string().nullish(),
					assignment_strategy: z.string().nullish(),
					calculate_method_value: z.string().nullish(),
					assign_free_shipping_orders: z.boolean().nullish(),
					ship_unlimited_products_from_default_branch: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	contacts: z
		.looseObject({
			phone: z.json().nullish(),
			mobile: z.json().nullish(),
			whatsapp: z.json().nullish(),
			phone_country_code: z.json().nullish(),
			mobile_country_code: z.json().nullish(),
			whatsapp_country_code: z.json().nullish(),
		})
		.nullish(),
	store_id: reference.nullish(),
	design_settings: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			avatar: z.string().nullish(),
			is_active: z.boolean().nullish(),
			version: z.string().nullish(),
			version_details: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					theme: numeric.nullish(),
					is_default: z.boolean().nullish(),
					updated_at: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	tax_profile: z
		.looseObject({
			id: reference.nullish(),
			country: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					code: z.string().nullish(),
				})
				.nullish(),
			tax_number: z.string().nullish(),
		})
		.nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
	translations: z
		.looseObject({
			ar: z.looseObject({ name: z.string().nullish() }).nullish(),
			en: z.looseObject({ name: z.string().nullish() }).nullish(),
		})
		.nullish(),
});
const outSettings = z.looseObject({
	slug: z.string().nullish(),
	type: z.string().nullish(),
	value: z
		.union([
			z.string(),
			z.array(z.json()),
			z.boolean(),
			z.record(z.string(), z.json()),
		])
		.nullish(),
});
const inSettingsRequestBody = z.strictObject({
	value: z.union([z.boolean(), z.string(), z.array(z.json())]).optional(),
});
const outProgressActionSuccess = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z
		.looseObject({ message: z.string().nullish(), code: numeric.nullish() })
		.nullish(),
});
const outURLs = z.looseObject({
	customer: z.string().nullish(),
	admin: z.string().nullish(),
	digital_content: z.string().nullish(),
	rating: z.string().nullish(),
	checkout: z.string().nullish(),
});
const outProductValue = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	formatted_price: z.string().nullish(),
	display_value: z.string().nullish(),
	advance: z.boolean().nullish(),
	option_id: reference.nullish(),
	image_url: z.string().nullish(),
	hashed_display_value: z.string().nullish(),
	translations: z
		.looseObject({
			ar: z
				.looseObject({ option_details_name: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	is_default: z.boolean().nullish(),
	is_out_of_stock: z.boolean().nullish(),
	skus: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				price: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				regular_price: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				sale_price: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				stock_quantity: numeric.nullish(),
				barcode: z.string().nullish(),
				sku: z.string().nullish(),
				related_option_values: z.array(numeric).nullish(),
			}),
		)
		.nullish(),
});
const outMiniProductOption = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	required: z.boolean().nullish(),
	associated_with_order_time: numeric.nullish(),
	sort: numeric.nullish(),
	display_type: z.string().nullish(),
	visibility: z.string().nullish(),
	visibility_condition_type: z.string().nullish(),
	visibility_condition_option: numeric.nullish(),
	visibility_condition_value: numeric.nullish(),
	values: z.array(outProductValue).nullish(),
	availability_range: z.boolean().nullish(),
	not_same_day_order: z.boolean().nullish(),
	choose_date_time: z.json().nullish(),
	from_date_time: z.json().nullish(),
	to_date_time: z.json().nullish(),
	advance: z.boolean().nullish(),
	translations: z
		.looseObject({
			ar: z
				.looseObject({
					option_name: z.string().nullish(),
					description: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outDate = z.looseObject({
	date: z.string().nullish(),
	timezone_type: numeric.nullish(),
	timezone: z.string().nullish(),
});
const outProductVariant = z.looseObject({
	id: reference.nullish(),
	price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	regular_price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	cost_price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	sale_price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	has_special_price: z.boolean().nullish(),
	stock_quantity: numeric.nullish(),
	unlimited_quantity: z.boolean().nullish(),
	notify_low: numeric.nullish(),
	barcode: z.string().nullish(),
	sku: z.string().nullish(),
	mpn: z.string().nullish(),
	gtin: z.string().nullish(),
	updated_at: outDate.nullish(),
	related_options: z.array(numeric).nullish(),
	related_option_values: z.array(numeric).nullish(),
	weight: numeric.nullish(),
	weight_type: z.string().nullish(),
	weight_label: z.string().nullish(),
	is_user_subscribed_to_sku: z.boolean().nullish(),
	is_default: z.boolean().nullish(),
});
const outCategory = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	image: z.string().nullish(),
	urls: outURLs.nullish(),
	parent_id: reference.nullish(),
	sort_order: numeric.nullish(),
	product_sort_type: z.string().nullish(),
	status: z.string().nullish(),
	show_in: z
		.looseObject({
			app: z.boolean().nullish(),
			salla_points: z.boolean().nullish(),
		})
		.nullish(),
	has_hidden_products: z.boolean().nullish(),
	update_at: z.union([z.string(), z.record(z.string(), z.json())]).nullish(),
	metadata: z
		.looseObject({
			title: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
	sub_categories: z.array(z.string()).nullish(),
	translations: z
		.union([
			z.looseObject({
				en: z
					.looseObject({
						name: z.string().nullish(),
						metadata: z
							.looseObject({
								title: z.string().nullish(),
								description: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
			z.array(z.json()),
		])
		.nullish(),
	items: z.array(z.json()).nullish(),
});
const outBrand = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	label: z.string().nullish(),
	status: z.boolean().nullish(),
	description: z.string().nullish(),
	banner: z.string().nullish(),
	logo: z.string().nullish(),
	ar_char: z.string().nullish(),
	en_char: z.string().nullish(),
	channels: z.array(z.string()).nullish(),
	metadata: z
		.looseObject({
			title: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
const outProductDetails = z.looseObject({
	id: reference.nullish(),
	promotion: z
		.looseObject({
			title: z.string().nullish(),
			sub_title: z.string().nullish(),
		})
		.nullish(),
	sku: z.string().nullish(),
	mpn: z.string().nullish(),
	gtin: z.string().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	short_link_code: z.string().nullish(),
	urls: outURLs.nullish(),
	price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	taxed_price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	pre_tax_price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	tax: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	description: z.string().nullish(),
	quantity: numeric.nullish(),
	unlimited_quantity: z.boolean().nullish(),
	status: z.string().nullish(),
	is_available: z.boolean().nullish(),
	views: numeric.nullish(),
	sale_price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	sale_end: z.union([z.string(), z.record(z.string(), z.json())]).nullish(),
	require_shipping: z.boolean().nullish(),
	cost_price: numeric.nullish(),
	weight: numeric.nullish(),
	weight_type: z.string().nullish(),
	with_tax: z.boolean().nullish(),
	url: z.string().nullish(),
	images: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				url: z.string().nullish(),
				main: z.boolean().nullish(),
				alt: z.string().nullish(),
				video_url: z.string().nullish(),
				type: z.string().nullish(),
				sort: numeric.nullish(),
				three_d_image_url: z.string().nullish(),
				main_image: z.string().nullish(),
			}),
		)
		.nullish(),
	sold_quantity: numeric.nullish(),
	rating: z
		.looseObject({
			total: numeric.nullish(),
			count: numeric.nullish(),
			rate: numeric.nullish(),
		})
		.nullish(),
	regular_price: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	max_items_per_user: numeric.nullish(),
	maximum_quantity_per_order: numeric.nullish(),
	show_in_app: z.boolean().nullish(),
	notify_quantity: z.string().nullish(),
	hide_quantity: z.boolean().nullish(),
	channels: z.array(z.string()).nullish(),
	managed_by_branches: z.boolean().nullish(),
	service_blocks: z
		.looseObject({
			installments: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						title: z.string().nullish(),
						logo: z.string().nullish(),
						details: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	calories: z.union([z.string(), z.number()]).nullish(),
	starting_price: z
		.union([
			z.looseObject({
				amount: numeric.nullish(),
				currency: z.string().nullish(),
			}),
			z.string(),
		])
		.nullish(),
	allow_attachments: z.boolean().nullish(),
	is_pinned: z.boolean().nullish(),
	pinned_date: z.string().nullish(),
	sort: numeric.nullish(),
	active_advance: z.boolean().nullish(),
	enable_upload_image: z.boolean().nullish(),
	updated_at: z.string().nullish(),
	options: z.array(outMiniProductOption).nullish(),
	skus: z.array(outProductVariant).nullish(),
	metadata: z
		.looseObject({
			title: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
	hs_code: z.string().nullish(),
	booking_details: z
		.looseObject({
			id: reference.nullish(),
			location: z.string().nullish(),
			type: z.string().nullish(),
			session_duration: z.union([z.string(), z.number()]).nullish(),
			session_gap: numeric.nullish(),
			sessions_count: numeric.nullish(),
			time_strict_value: numeric.nullish(),
			time_strict_type: z.string().nullish(),
			availabilities: z
				.array(
					z.looseObject({
						day: z.string().nullish(),
						is_available: z.boolean().nullish(),
						times: z
							.array(
								z.looseObject({
									from: z.string().nullish(),
									to: z.string().nullish(),
								}),
							)
							.nullish(),
						id: reference.nullish(),
					}),
				)
				.nullish(),
			overrides: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
					}),
				)
				.nullish(),
			time_strict: numeric.nullish(),
		})
		.nullish(),
	categories: z.array(outCategory).nullish(),
	brand: outBrand.nullish(),
	tags: z
		.array(
			z.union([
				z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
				z.number(),
			]),
		)
		.nullish(),
	scoped_prices: z
		.union([
			z.looseObject({
				scope_id: reference.nullish(),
				price: numeric.nullish(),
				cost_price: numeric.nullish(),
				sale_price: numeric.nullish(),
				sale_end: z.string().nullish(),
				sale_start: z.string().nullish(),
				currency: z.string().nullish(),
			}),
			z.array(z.json()),
		])
		.nullish(),
	main_image: z.string().nullish(),
	services_blocks: z
		.looseObject({ installments: z.array(z.json()).nullish() })
		.nullish(),
	thumbnail: z.string().nullish(),
	customized_sku_quantity: z.boolean().nullish(),
});
const outDeleteSuccess2 = z.looseObject({
	message: z.string().nullish(),
	code: numeric.nullish(),
});
const outDeleteSuccess = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outDeleteSuccess2.nullish(),
});
const outProductResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outProductDetails.nullish(),
});
const inBulkProductActionsRequestBody = z.strictObject({
	operations: z.array(
		z.strictObject({
			action_name: z
				.enum([
					'duplicate',
					'sale-channels',
					'features',
					'notify-quantity',
					'pricing',
					'restore',
				])
				.optional(),
			value: z
				.strictObject({
					channels: z.array(z.enum(['app', 'web'])).optional(),
					mahly_category_id: identifier.optional(),
					categories: z.array(z.number().int()).optional(),
					brand_id: identifier.optional(),
					tags: z.array(z.number().int()).optional(),
					notify_quantity: z.number().int().optional(),
					minimum_notify_quantity: z.number().int().optional(),
					subscribers_percentage: z.number().int().optional(),
					column: z.enum(['cost_price', 'sale_price', 'price']).optional(),
					formula: z.string().optional(),
					amount: z.number().optional(),
					apply_on: z
						.enum(['product', 'product_and_variants', 'variants'])
						.optional(),
				})
				.optional(),
		}),
	),
	filters: z.strictObject({
		select_all: z.boolean().optional(),
		unselected_ids: z.array(identifier).optional(),
		ids: z.array(identifier).optional(),
		categories: z.array(z.union([z.string(), z.number()])).optional(),
		brands: z.array(z.union([z.string(), z.number()])).optional(),
		wholesale: z.boolean().optional(),
		mahly: z.enum(['linked', 'unlinked']).optional(),
		status: z.array(z.enum(['hidden', 'out', 'sale', 'none'])).optional(),
		types: z
			.array(
				z.enum([
					'product',
					'service',
					'group_products',
					'financial_support',
					'codes',
					'digital',
					'food',
					'donating',
					'booking',
				]),
			)
			.optional(),
	}),
});
const outBulkProductActions = z.looseObject({
	operation_id: reference.nullish(),
	action_name: z.string().nullish(),
	status: z.string().nullish(),
});
const outBulkProductActionsResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.array(outBulkProductActions).nullish(),
});
const outProductQuantities = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	image: z.string().nullish(),
	sku_id: reference.nullish(),
	sku: z.string().nullish(),
	quantity: numeric.nullish(),
	sold_quantity: numeric.nullish(),
	price: z.union([z.string(), z.number()]).nullish(),
	unlimited_quantity: z.boolean().nullish(),
	variant: z.string().nullish(),
});
const outQuantityAudit = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	image: z.string().nullish(),
	sku: z.string().nullish(),
	created_at: z.string().nullish(),
	old_quantity: numeric.nullish(),
	new_quantity: numeric.nullish(),
	unlimited_quantity: z.boolean().nullish(),
	reason: z.string().nullish(),
	user: z
		.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			first_name: z.string().nullish(),
		})
		.nullish(),
});
const inUpdateBulkQuantityRequestBody = z.strictObject({
	products: z.array(
		z.strictObject({
			identifer_type: z.enum(['id', 'variant_id', 'sku']),
			identifer: z.string(),
			quantity: z.number().int(),
			mode: z
				.enum(['overwrite', 'increment', 'decrement'])
				.nullable()
				.optional(),
			unlimited_quantity: z.boolean().optional(),
			branch: z.union([z.number().int(), z.string()]).optional(),
			reason_id: identifier.optional(),
		}),
	),
});
const outProductVariantResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outProductVariant.nullish(),
});
const outProductTag = z.union([
	z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
	z.array(z.json()),
]);
const outProductTagResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.union([outProductTag, z.array(z.json())]).nullish(),
});
const outProductOption = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	required: z.boolean().nullish(),
	associated_with_order_time: numeric.nullish(),
	sort: numeric.nullish(),
	display_type: z.string().nullish(),
	visibility: z.string().nullish(),
	visibility_condition_type: z.string().nullish(),
	visibility_condition_option: numeric.nullish(),
	visibility_condition_value: numeric.nullish(),
	values: z.array(outProductValue).nullish(),
	skus: z.array(outProductVariant).nullish(),
});
const inPostProductOptionRequestBody = z.strictObject({
	name: z.string(),
	type: z
		.enum([
			'radio',
			'textarea',
			'number',
			'checkbox',
			'image',
			'date',
			'time',
			'datetime',
			'map',
			'file',
			'color_picker',
			'splitter',
		])
		.optional(),
	display_type: z.enum(['text', 'image', 'color']).optional(),
	visibility: z.enum(['always', 'on_condition']).optional(),
	visibility_condition_type: z.enum(['=', '!=', '>', '<']).optional(),
	visibility_condition_option: z.union([z.string(), z.number()]).optional(),
	visibility_condition_value: z.union([z.string(), z.number()]).optional(),
	sort: z.number().int().optional(),
	advance: z.string().optional(),
	associated_with_order_time: z.boolean().optional(),
	not_same_day_order: z.boolean().optional(),
	values: z
		.array(
			z.strictObject({
				name: z.string(),
				price: z.union([z.number(), z.string()]).optional(),
				display_value: z.enum(['image', 'color']).optional(),
				is_default: z.boolean().optional(),
			}),
		)
		.optional(),
	required: z.boolean().optional(),
});
const outProductOptionResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outProductOption.nullish(),
});
const inProductOptionRequestBody = z.strictObject({
	name: z.string().optional(),
	required: z.boolean().optional(),
	visibility: z.enum(['always', 'on_condition']).optional(),
	visibility_condition_type: z.enum(['=', '!=', '>', '<']).optional(),
	visibility_condition_option: z.union([z.string(), z.number()]).optional(),
	visibility_condition_value: z.union([z.string(), z.number()]).optional(),
	display_type: z.enum(['text', 'image', 'color']).optional(),
	values: z
		.array(
			z.strictObject({
				name: z.string(),
				price: z.number().optional(),
				quantity: z.number().int().optional(),
				display_value: z.string().optional(),
				is_default: z.boolean().optional(),
			}),
		)
		.optional(),
	sort: z.number().optional(),
	associated_with_order_time: z.boolean().optional(),
	not_same_day_order: z.boolean().optional(),
	availability_range: z.boolean().optional(),
	advance: z.boolean().optional(),
});
const inProductOptionValueRequestBody = z.strictObject({
	name: z.string(),
	price: z.number().optional(),
	quantity: z.number().int().optional(),
	display_value: z.string().optional(),
	is_default: z.boolean().optional(),
});
const outProductValueResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outProductValue.nullish(),
});
const outOptionsTemplate = z.union([
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		display_type: z.string().nullish(),
		translations: z
			.union([
				z.looseObject({
					en: z.looseObject({ name: z.string().nullish() }).nullish(),
					ar: z.looseObject({ name: z.string().nullish() }).nullish(),
					fr: z.looseObject({ name: z.string().nullish() }).nullish(),
				}),
				z.array(z.json()),
			])
			.nullish(),
		feature_type: z.string().nullish(),
	}),
	z.array(z.json()),
]);
const inProductOptionTemplateRequestBody = z.strictObject({
	name: z.string().optional(),
	type: z.enum(['checkbox', 'radio']).optional(),
	display_type: z.enum(['text', 'image', 'color']).optional(),
	translations: z
		.strictObject({
			en: z.strictObject({ name: z.string().optional() }).optional(),
			fr: z.strictObject({ name: z.string().optional() }).optional(),
		})
		.optional(),
	details: z.union([
		z.strictObject({
			id: identifier,
			name: z.string(),
			is_default: z.boolean(),
			display_value: z.string(),
			translation: z.strictObject({
				ar: z.strictObject({ name: z.string().optional() }),
				en: z.strictObject({ name: z.string().optional() }),
				fr: z.strictObject({ name: z.string().optional() }),
			}),
		}),
		z.array(z.json()),
	]),
});
const outProductOptionTemplateResponse = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.union([outOptionsTemplate, z.array(z.json())]).nullish(),
});
const inProductVideoRequestBody = z.strictObject({
	video_url: z.string(),
	default: z.boolean().optional(),
	alt: z.string().optional(),
});
const outProductImagesVideos = z.looseObject({
	id: reference.nullish(),
	image: z
		.looseObject({
			original: z
				.looseObject({
					url: z.string().nullish(),
					width: numeric.nullish(),
					height: numeric.nullish(),
				})
				.nullish(),
			standard_resolution: z
				.looseObject({
					url: z.string().nullish(),
					width: numeric.nullish(),
					height: numeric.nullish(),
				})
				.nullish(),
			low_resolution: z
				.looseObject({
					url: z.string().nullish(),
					width: numeric.nullish(),
					height: numeric.nullish(),
				})
				.nullish(),
			thumbnail: z
				.looseObject({
					url: z.string().nullish(),
					width: numeric.nullish(),
					height: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	sort: numeric.nullish(),
	default: z.boolean().nullish(),
	alt_seo: z.string().nullish(),
	video_url: z.string().nullish(),
	three_d_image_url: z.string().nullish(),
	type: z.string().nullish(),
});
const outProductImagesVideosResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outProductImagesVideos.nullish(),
});
const outPagination3 = z.looseObject({
	count: numeric.nullish(),
	total: numeric.nullish(),
	perPage: numeric.nullish(),
	currentPage: numeric.nullish(),
	totalPages: numeric.nullish(),
	links: z.array(z.string()).nullish(),
});
const outCategoriesProductsResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				image: z.string().nullish(),
				sort: numeric.nullish(),
			}),
		)
		.nullish(),
	pagination: outPagination2.nullish(),
});
const outCategoryResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outCategory.nullish(),
});
const inBrandRquestBody = z.strictObject({
	name: z.string(),
	logo: z.string(),
	banner: z.string().optional(),
	description: z.string().optional(),
	metadata_title: z.string().optional(),
	'metadata_description ': z.string().optional(),
	metadata_url: z.string().optional(),
	translations: z
		.strictObject({
			en: z.strictObject({
				name: z.string(),
				metadata: z
					.strictObject({
						title: z.string().optional(),
						description: z.string().optional(),
						url: z.string().optional(),
					})
					.optional(),
				description: z.string().optional(),
				metadata_title: z.string().optional(),
				metadata_description: z.string().optional(),
				metadata_url: z.string().optional(),
			}),
		})
		.optional(),
	metadata_description: z.string().optional(),
});
const outBrandResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outBrand.nullish(),
});
const outListOrders = z.looseObject({
	id: reference.nullish(),
	external_reference_id: reference.nullish(),
	reference_id: reference.nullish(),
	urls: z
		.looseObject({
			customer: z.string().nullish(),
			admin: z.string().nullish(),
		})
		.nullish(),
	total: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	exchange_rate: z
		.looseObject({
			base_currency: z.string().nullish(),
			exchange_currency: z.string().nullish(),
			rate: z.string().nullish(),
		})
		.nullish(),
	scope_exchange_rate: z.record(z.string(), z.json()).nullish(),
	date: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	source: z.string().nullish(),
	status: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			customized: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	draft: z.boolean().nullish(),
	read: z.boolean().nullish(),
	can_cancel: z.boolean().nullish(),
	can_reorder: z.boolean().nullish(),
	payment_method: z.string().nullish(),
	payment_methods: z
		.array(
			z.looseObject({
				amount: numeric.nullish(),
				payment_method: z.string().nullish(),
				transaction_reference: z.string().nullish(),
			}),
		)
		.nullish(),
	is_pending_payment: z.boolean().nullish(),
	pending_payment_ends_at: numeric.nullish(),
	is_overweighted: z.boolean().nullish(),
	features: z
		.looseObject({
			shippable: z.boolean().nullish(),
			is_international: z.boolean().nullish(),
			internationally_shippable: z.boolean().nullish(),
			digitalable: z.boolean().nullish(),
			pickable: z.boolean().nullish(),
			has_suspicious_alert: z.boolean().nullish(),
			bullet_delivery: z
				.looseObject({
					is_bullet_delivery: z.boolean().nullish(),
					bullet_countdown: numeric.nullish(),
					on_demand_countdown: numeric.nullish(),
					on_demand_delivery: z.boolean().nullish(),
					on_demand_timer: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	gateway: z.record(z.string(), z.json()).nullish(),
	payment_actions: z
		.looseObject({
			refund_action: z
				.looseObject({
					refunded_transactions: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					pending_refund_amount: numeric.nullish(),
					has_refund_amount: z.boolean().nullish(),
					payment_method_label: z.string().nullish(),
					can_print_refund_invoice: z.boolean().nullish(),
					paid_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					refund_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					loyalty_point_programs: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					can_send_sms: z.boolean().nullish(),
					can_send_sms_msg: z.string().nullish(),
					can_refund_loyalty_prize_points: z.boolean().nullish(),
					can_restore_loyalty_buy_from_store_points: z.boolean().nullish(),
					can_refund_to_wallet: z.boolean().nullish(),
				})
				.nullish(),
			remaining_action: z
				.looseObject({
					has_remaining_amount: z.boolean().nullish(),
					payment_method_label: z.string().nullish(),
					paid_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					checkout_url: z.string().nullish(),
					remaining_amount: z
						.union([numeric, z.record(z.string(), z.json())])
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	items: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				quantity: numeric.nullish(),
				thumbnail: z.string().nullish(),
			}),
		)
		.nullish(),
	customer: z
		.looseObject({
			id: reference.nullish(),
			full_name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			mobile: numeric.nullish(),
			mobile_code: z.string().nullish(),
			email: z.string().nullish(),
			urls: z
				.looseObject({
					customer: z.string().nullish(),
					admin: z.string().nullish(),
				})
				.nullish(),
			avatar: z.string().nullish(),
			gender: z.string().nullish(),
			birthday: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			city: z.string().nullish(),
			country: z.string().nullish(),
			country_code: z.string().nullish(),
			currency: z.string().nullish(),
			location: z.string().nullish(),
			lang: z.string().nullish(),
			created_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			updated_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
			groups: z.array(z.record(z.string(), z.json())).nullish(),
		})
		.nullish(),
});
const outPagination = z.looseObject({
	count: numeric.nullish(),
	total: numeric.nullish(),
	perPage: numeric.nullish(),
	currentPage: numeric.nullish(),
	totalPages: numeric.nullish(),
	links: z
		.union([z.looseObject({ next: z.string().nullish() }), z.array(z.json())])
		.nullish(),
});
const outOrderTag = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outOrderDetails = z.looseObject({
	id: reference.nullish(),
	external_order_id: reference.nullish(),
	external_reference_id: reference.nullish(),
	checkout_id: reference.nullish(),
	reference_id: reference.nullish(),
	urls: z
		.looseObject({
			customer: z.string().nullish(),
			admin: z.string().nullish(),
			rating: z.string().nullish(),
			digital_content: z.string().nullish(),
			gift_confirmation: z.string().nullish(),
		})
		.nullish(),
	date: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	updated_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	source: z.string().nullish(),
	draft: z.boolean().nullish(),
	read: z.boolean().nullish(),
	source_details: z
		.looseObject({
			type: z.string().nullish(),
			value: z.string().nullish(),
			device: z.string().nullish(),
			'user-agent': z.string().nullish(),
			utm_source: z.string().nullish(),
			utm_campaign: z.string().nullish(),
			utm_medium: z.string().nullish(),
			utm_term: z.string().nullish(),
			utm_content: z.string().nullish(),
			ip: z.string().nullish(),
		})
		.nullish(),
	status: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			customized: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	payment_method: z.string().nullish(),
	payment_methods: z
		.array(
			z.looseObject({
				amount: z.string().nullish(),
				payment_method: z.string().nullish(),
				transaction_reference: z.string().nullish(),
			}),
		)
		.nullish(),
	receipt_image: z.string().nullish(),
	currency: z.string().nullish(),
	amounts: z
		.looseObject({
			sub_total: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			shipping_cost: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
					original_cost: numeric.nullish(),
					shipping_cost_discount: numeric.nullish(),
				})
				.nullish(),
			cash_on_delivery: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			tax: z
				.looseObject({
					percent: z.string().nullish(),
					amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			discounts: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						type: z.string().nullish(),
						code: z.string().nullish(),
						discount: z.string().nullish(),
						currency: z.string().nullish(),
						discounted_shipping: z.string().nullish(),
						hasMarketing: z.boolean().nullish(),
					}),
				)
				.nullish(),
			total: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	exchange_rate: z
		.looseObject({
			base_currency: z.string().nullish(),
			exchange_currency: z.string().nullish(),
			rate: z.string().nullish(),
		})
		.nullish(),
	scope_exchange_rate: z
		.union([z.record(z.string(), z.json()), z.string()])
		.nullish(),
	campaign: z
		.looseObject({
			medium: z.string().nullish(),
			source: z.string().nullish(),
			campaign: z.string().nullish(),
		})
		.nullish(),
	gateway: z.record(z.string(), z.json()).nullish(),
	show_weight: z.boolean().nullish(),
	shipping_status: z.string().nullish(),
	pending_payment_ends_at: numeric.nullish(),
	total_weight: z.string().nullish(),
	type: z.string().nullish(),
	is_overweighted: z.boolean().nullish(),
	has_customer_session: z.boolean().nullish(),
	features: z
		.looseObject({
			shippable: z.boolean().nullish(),
			is_international: z.boolean().nullish(),
			internationally_shippable: z.boolean().nullish(),
			digitalable: z.boolean().nullish(),
			pickable: z.boolean().nullish(),
			multiple_shipments_supported: z.boolean().nullish(),
			order_type_price_quote: z.boolean().nullish(),
			has_suspicious_alert: z.boolean().nullish(),
			bullet_delivery: z
				.looseObject({
					is_bullet_delivery: z.boolean().nullish(),
					bullet_countdown: numeric.nullish(),
					on_demand_countdown: numeric.nullish(),
					on_demand_delivery: z.boolean().nullish(),
					on_demand_timer: z.boolean().nullish(),
				})
				.nullish(),
			wallet: z.boolean().nullish(),
		})
		.nullish(),
	receiver: z.record(z.string(), z.json()).nullish(),
	actions: z
		.looseObject({
			cancellable: z.boolean().nullish(),
			reorderable: z.boolean().nullish(),
			payable: z.boolean().nullish(),
		})
		.nullish(),
	accepted_payment_methods: z.array(z.string()).nullish(),
	order_branches: z.array(z.record(z.string(), z.json())).nullish(),
	payment_actions: z
		.looseObject({
			refund_action: z
				.looseObject({
					refunded_transactions: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					pending_refund_amount: numeric.nullish(),
					has_refund_amount: z.boolean().nullish(),
					payment_method_label: z.string().nullish(),
					can_print_refund_invoice: z.boolean().nullish(),
					paid_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					refund_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					loyalty_point_programs: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					can_send_sms: z.boolean().nullish(),
					can_send_sms_msg: z.string().nullish(),
					can_refund_loyalty_prize_points: z.boolean().nullish(),
					can_restore_loyalty_buy_from_store_points: z.boolean().nullish(),
					can_refund_to_wallet: z.boolean().nullish(),
				})
				.nullish(),
			remaining_action: z
				.looseObject({
					has_remaining_amount: z.boolean().nullish(),
					payment_method_label: z.string().nullish(),
					paid_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					checkout_url: z.string().nullish(),
					remaining_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	address_incomplete: z.boolean().nullish(),
	customer: z
		.looseObject({
			id: reference.nullish(),
			full_name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			mobile: numeric.nullish(),
			mobile_code: z.string().nullish(),
			email: z.string().nullish(),
			urls: z
				.looseObject({
					customer: z.string().nullish(),
					admin: z.string().nullish(),
				})
				.nullish(),
			avatar: z.string().nullish(),
			gender: z.string().nullish(),
			birthday: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			city: z.string().nullish(),
			country: z.string().nullish(),
			country_code: z.string().nullish(),
			currency: z.string().nullish(),
			location: z.string().nullish(),
			lang: z.string().nullish(),
			created_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			updated_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
			groups: z.array(z.record(z.string(), z.json())).nullish(),
		})
		.nullish(),
	fraud_reasons: z.array(z.record(z.string(), z.json())).nullish(),
	bank: z
		.looseObject({
			id: reference.nullish(),
			bank_name: z.string().nullish(),
			bank_id: reference.nullish(),
			account_name: z.string().nullish(),
			account_number: z.string().nullish(),
			iban_number: z.string().nullish(),
			iban_certificate: z.string().nullish(),
			sbc_certificate: z.string().nullish(),
			certificate_type: z.string().nullish(),
			account_type: z.string().nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	tags: z.array(outOrderTag).nullish(),
	notes: z.json().nullish(),
	cod: z
		.looseObject({
			is_available: z.boolean().nullish(),
			message: z.string().nullish(),
		})
		.nullish(),
	source_device: z.string().nullish(),
	shipping: z
		.looseObject({
			id: reference.nullish(),
			app_id: z.json().nullish(),
			company: z.string().nullish(),
			logo: z.string().nullish(),
			receiver: z
				.looseObject({
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.nullish(),
			shipper: z
				.looseObject({
					name: z.string().nullish(),
					company_name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
				})
				.nullish(),
			pickup_address: z
				.looseObject({
					country: z.string().nullish(),
					country_code: z.string().nullish(),
					city: z.string().nullish(),
					shipping_address: z.string().nullish(),
					street_number: z.string().nullish(),
					block: z.string().nullish(),
					postal_code: z.string().nullish(),
					geo_coordinates: z
						.looseObject({ lat: numeric.nullish(), lng: numeric.nullish() })
						.nullish(),
				})
				.nullish(),
			address: z
				.looseObject({
					country: z.string().nullish(),
					country_code: z.string().nullish(),
					city: z.string().nullish(),
					shipping_address: z.string().nullish(),
					street_number: z.string().nullish(),
					block: z.string().nullish(),
					postal_code: z.string().nullish(),
					geo_coordinates: z
						.looseObject({ lat: numeric.nullish(), lng: numeric.nullish() })
						.nullish(),
				})
				.nullish(),
			shipment: z
				.looseObject({
					id: reference.nullish(),
					pickup_id: z.json().nullish(),
					tracking_link: z.string().nullish(),
					label: z
						.looseObject({
							format: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			policy_options: z.array(z.json()).nullish(),
			shipment_reference: numeric.nullish(),
			branch_id: reference.nullish(),
		})
		.nullish(),
	shipments: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				created_at: z.json().nullish(),
				type: z.string().nullish(),
				courier_id: reference.nullish(),
				courier_name: z.string().nullish(),
				courier_logo: z.string().nullish(),
				shipping_number: z.json().nullish(),
				tracking_number: z.json().nullish(),
				pickup_id: z.json().nullish(),
				trackable: z.boolean().nullish(),
				tracking_link: z.json().nullish(),
				label: z.json().nullish(),
				payment_method: z.string().nullish(),
				source: z.string().nullish(),
				status: z.string().nullish(),
				total: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				cash_on_delivery: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				is_international: z.boolean().nullish(),
				total_weight: z
					.looseObject({
						value: numeric.nullish(),
						units: z.string().nullish(),
					})
					.nullish(),
				packages: z
					.array(
						z.looseObject({
							item_id: reference.nullish(),
							external_id: z.json().nullish(),
							quantity: numeric.nullish(),
							weight: z
								.looseObject({
									value: numeric.nullish(),
									units: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				ship_from: z
					.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						phone: z.string().nullish(),
						country: z.string().nullish(),
						city: z.string().nullish(),
						address_line: z.string().nullish(),
						street_number: z.string().nullish(),
						block: z.string().nullish(),
						postal_code: z.string().nullish(),
						latitude: numeric.nullish(),
						longitude: numeric.nullish(),
						branch_id: reference.nullish(),
					})
					.nullish(),
				ship_to: z
					.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						phone: z.string().nullish(),
						country: z.string().nullish(),
						city: z.string().nullish(),
						address_line: z.string().nullish(),
						street_number: z.string().nullish(),
						block: z.string().nullish(),
						postal_code: z.string().nullish(),
						latitude: numeric.nullish(),
						longitude: numeric.nullish(),
					})
					.nullish(),
				meta: z
					.looseObject({
						app_id: reference.nullish(),
						policy_options: z
							.looseObject({
								dimensions: z
									.looseObject({
										length: z.string().nullish(),
										width: z.string().nullish(),
										height: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	can_cancel: z.boolean().nullish(),
	can_reorder: z.boolean().nullish(),
	is_pending_payment: z.boolean().nullish(),
	shipment_branch: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				is_default: z.boolean().nullish(),
				type: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	items: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				sku: z.string().nullish(),
				quantity: numeric.nullish(),
				currency: z.string().nullish(),
				weight: numeric.nullish(),
				weight_label: z.string().nullish(),
				amounts: z
					.looseObject({
						price_without_tax: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_discount: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						tax: z
							.looseObject({
								percent: z.string().nullish(),
								amount: z
									.looseObject({
										amount: numeric.nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				notes: z.string().nullish(),
				product: z
					.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						promotion: z
							.looseObject({
								title: z.string().nullish(),
								sub_title: z.json().nullish(),
							})
							.nullish(),
						quantity: numeric.nullish(),
						status: z.string().nullish(),
						is_available: z.boolean().nullish(),
						sku: z.string().nullish(),
						name: z.string().nullish(),
						price: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						sale_price: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						currency: z.string().nullish(),
						url: z.string().nullish(),
						thumbnail: z.string().nullish(),
						has_special_price: z.boolean().nullish(),
						regular_price: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						calories: z.json().nullish(),
						mpn: z.string().nullish(),
						gtin: z.string().nullish(),
						description: z.string().nullish(),
						favorite: z.json().nullish(),
						features: z
							.looseObject({
								availability_notify: z
									.looseObject({
										email: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										mobile: z.boolean().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						starting_price: z.json().nullish(),
					})
					.nullish(),
				options: z.array(z.json()).nullish(),
				images: z.array(z.json()).nullish(),
				codes: z.array(z.json()).nullish(),
				files: z.array(z.json()).nullish(),
				weight_type: z.string().nullish(),
				product_type: z.string().nullish(),
				product_thumbnail: z.string().nullish(),
				mpn: z.string().nullish(),
				gtin: z.string().nullish(),
			}),
		)
		.nullish(),
	product_reservations: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				from: z.string().nullish(),
				to: z.string().nullish(),
				date: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inPostOrderRequestBody = z.strictObject({
	customer: z
		.strictObject({
			id: identifier.optional(),
			mobile: z.string().optional(),
			name: z.string().optional(),
			email: z.string().optional(),
		})
		.optional(),
	receiver: z
		.strictObject({
			name: z.string().optional(),
			country: z.string().optional(),
			phone: z.string().optional(),
			email: z.string().optional(),
			notify: z.boolean().optional(),
			country_code: z.string().optional(),
		})
		.optional(),
	payment: z
		.strictObject({
			status: z.enum(['paid', 'pending_payment']),
			method: z
				.enum(['credit_card', 'mada', 'bank', 'cod', 'subscription'])
				.optional(),
			accepted_methods: z
				.enum(['credit_card', 'mada', 'bank', 'cod'])
				.optional(),
			reference_id: identifier.optional(),
			receipt_image_path: z.string().optional(),
			cash_on_delivery: z
				.strictObject({
					amount: z.number().int().optional(),
					currency: z.string().optional(),
				})
				.optional(),
			recurring: z.boolean().optional(),
		})
		.optional(),
	delivery_method: z.enum(['pickup', 'shipping', 'null']).optional(),
	branch_id: identifier.optional(),
	courier_id: identifier.optional(),
	ship_to: z
		.strictObject({
			country: z.number(),
			city: z.number(),
			district: z.number().nullable(),
			block: z.string().nullable(),
			street_number: z.string(),
			address_line: z.string(),
			postal_code: z.number().nullable(),
			short_address: z.string().nullable(),
			building_number: z.string().nullable(),
			additional_number: z.number().nullable(),
			geo_coordinates: z.strictObject({
				lat: z.number().int(),
				lang: z.number().int(),
			}),
		})
		.optional(),
	products: z
		.array(
			z.strictObject({
				identifier_type: z.enum(['id', 'sku']).optional(),
				identifier: z.string().optional(),
				quantity: z.number(),
				options: z
					.array(
						z.strictObject({
							id: identifier.optional(),
							value: z.array(z.string()).optional(),
						}),
					)
					.optional(),
				donating_amount: z.number().int().optional(),
				recurring: z
					.strictObject({
						slug: z.string(),
						interval_unit: z.enum(['day', 'month', 'week', 'year']),
						interval_count: z.number().int(),
						meta: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		)
		.optional(),
	coupon_code: z.string().optional(),
});
const outOrder = z.looseObject({
	id: reference.nullish(),
	external_order_id: reference.nullish(),
	external_reference_id: reference.nullish(),
	checkout_id: reference.nullish(),
	reference_id: reference.nullish(),
	urls: z
		.looseObject({
			customer: z.string().nullish(),
			admin: z.string().nullish(),
			rating: z.string().nullish(),
			digital_content: z.string().nullish(),
			gift_confirmation: z.string().nullish(),
		})
		.nullish(),
	date: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	updated_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	source: z.string().nullish(),
	draft: z.boolean().nullish(),
	read: z.boolean().nullish(),
	source_details: z
		.looseObject({
			type: z.string().nullish(),
			value: z.string().nullish(),
			device: z.string().nullish(),
			'user-agent': z.string().nullish(),
			utm_source: z.string().nullish(),
			utm_campaign: z.string().nullish(),
			utm_medium: z.string().nullish(),
			utm_term: z.string().nullish(),
			utm_content: z.string().nullish(),
			ip: z.string().nullish(),
		})
		.nullish(),
	status: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			customized: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	payment_method: z.string().nullish(),
	payment_methods: z
		.array(
			z.looseObject({
				amount: numeric.nullish(),
				payment_method: z.string().nullish(),
				transaction_reference: z.string().nullish(),
			}),
		)
		.nullish(),
	receipt_image: z.string().nullish(),
	currency: z.string().nullish(),
	amounts: z
		.looseObject({
			sub_total: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			shipping_cost: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
					original_cost: numeric.nullish(),
					shipping_cost_discount: numeric.nullish(),
				})
				.nullish(),
			cash_on_delivery: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			tax: z
				.looseObject({
					percent: z.string().nullish(),
					amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			discounts: z.array(z.record(z.string(), z.json())).nullish(),
			total: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	exchange_rate: z
		.looseObject({
			base_currency: z.string().nullish(),
			exchange_currency: z.string().nullish(),
			rate: z.string().nullish(),
		})
		.nullish(),
	scope_exchange_rate: z.record(z.string(), z.json()).nullish(),
	campaign: z
		.looseObject({
			medium: z.string().nullish(),
			source: z.string().nullish(),
			campaign: z.string().nullish(),
		})
		.nullish(),
	gateway: z.record(z.string(), z.json()).nullish(),
	show_weight: z.boolean().nullish(),
	shipping_status: z.string().nullish(),
	pending_payment_ends_at: numeric.nullish(),
	total_weight: z.string().nullish(),
	type: z.string().nullish(),
	is_overweighted: z.boolean().nullish(),
	has_customer_session: z.boolean().nullish(),
	features: z
		.looseObject({
			shippable: z.boolean().nullish(),
			is_international: z.boolean().nullish(),
			internationally_shippable: z.boolean().nullish(),
			digitalable: z.boolean().nullish(),
			pickable: z.boolean().nullish(),
			multiple_shipments_supported: z.boolean().nullish(),
			order_type_price_quote: z.boolean().nullish(),
			has_suspicious_alert: z.boolean().nullish(),
			bullet_delivery: z
				.looseObject({
					is_bullet_delivery: z.boolean().nullish(),
					bullet_countdown: numeric.nullish(),
					on_demand_countdown: numeric.nullish(),
					on_demand_delivery: z.boolean().nullish(),
					on_demand_timer: z.boolean().nullish(),
				})
				.nullish(),
			wallet: z.boolean().nullish(),
		})
		.nullish(),
	receiver: z.record(z.string(), z.json()).nullish(),
	actions: z
		.looseObject({
			cancellable: z.boolean().nullish(),
			reorderable: z.boolean().nullish(),
			payable: z.boolean().nullish(),
		})
		.nullish(),
	accepted_payment_methods: z.array(z.string()).nullish(),
	payment_actions: z
		.looseObject({
			refund_action: z
				.looseObject({
					refunded_transactions: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					pending_refund_amount: numeric.nullish(),
					has_refund_amount: z.boolean().nullish(),
					payment_method_label: z.string().nullish(),
					can_print_refund_invoice: z.boolean().nullish(),
					paid_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					refund_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					loyalty_point_programs: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
					can_send_sms: z.boolean().nullish(),
					can_send_sms_msg: z.string().nullish(),
					can_refund_loyalty_prize_points: z.boolean().nullish(),
					can_restore_loyalty_buy_from_store_points: z.boolean().nullish(),
					can_refund_to_wallet: z.boolean().nullish(),
				})
				.nullish(),
			remaining_action: z
				.looseObject({
					has_remaining_amount: z.boolean().nullish(),
					payment_method_label: z.string().nullish(),
					paid_amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					checkout_url: z.string().nullish(),
					remaining_amount: z
						.union([numeric, z.record(z.string(), z.json())])
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	address_incomplete: z.boolean().nullish(),
	customer: z
		.looseObject({
			id: reference.nullish(),
			full_name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			mobile: numeric.nullish(),
			mobile_code: z.string().nullish(),
			email: z.string().nullish(),
			urls: z
				.looseObject({
					customer: z.string().nullish(),
					admin: z.string().nullish(),
				})
				.nullish(),
			avatar: z.string().nullish(),
			gender: z.string().nullish(),
			birthday: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			city: z.string().nullish(),
			country: z.string().nullish(),
			country_code: z.string().nullish(),
			currency: z.string().nullish(),
			location: z.string().nullish(),
			lang: z.string().nullish(),
			created_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			updated_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
			groups: z.array(z.record(z.string(), z.json())).nullish(),
		})
		.nullish(),
	notes: z.string().nullish(),
	fraud_reasons: z.array(z.record(z.string(), z.json())).nullish(),
	bank: z.record(z.string(), z.json()).nullish(),
	tags: z.array(z.record(z.string(), z.json())).nullish(),
	is_price_quote: z.boolean().nullish(),
	can_cancel: z.boolean().nullish(),
	can_reorder: z.boolean().nullish(),
	is_pending_payment: z.boolean().nullish(),
	shipping: z.json().nullish(),
	shipments: z.json().nullish(),
	shipment_branch: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				is_default: z.boolean().nullish(),
				type: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.nullish(),
	items: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				sku: z.string().nullish(),
				product_sku_id: z.json().nullish(),
				quantity: numeric.nullish(),
				free_quantity: numeric.nullish(),
				currency: z.string().nullish(),
				weight: numeric.nullish(),
				weight_label: z.string().nullish(),
				weight_type: z.string().nullish(),
				product_type: z.string().nullish(),
				product_thumbnail: z.string().nullish(),
				mpn: z.json().nullish(),
				gtin: z.json().nullish(),
				amounts: z
					.looseObject({
						original_price: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						price_without_tax: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_discount: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						tax: z
							.looseObject({
								percent: z.string().nullish(),
								amount: z
									.looseObject({
										amount: numeric.nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				notes: z.string().nullish(),
				product: z
					.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						promotion: z
							.looseObject({
								title: z.json().nullish(),
								sub_title: z.json().nullish(),
							})
							.nullish(),
						quantity: numeric.nullish(),
						status: z.string().nullish(),
						is_available: z.boolean().nullish(),
						sku: z.string().nullish(),
						name: z.string().nullish(),
						price: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						sale_price: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						currency: z.string().nullish(),
						url: z.string().nullish(),
						thumbnail: z.string().nullish(),
						has_special_price: z.boolean().nullish(),
						regular_price: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						calories: z.json().nullish(),
						mpn: z.json().nullish(),
						gtin: z.json().nullish(),
						description: z.string().nullish(),
						has_preorder_campaign: z.boolean().nullish(),
						preorder: z.json().nullish(),
						favorite: z.json().nullish(),
						features: z
							.looseObject({
								availability_notify: z
									.looseObject({
										email: z.boolean().nullish(),
										sms: z.boolean().nullish(),
										mobile: z.boolean().nullish(),
										whatsapp: z.boolean().nullish(),
									})
									.nullish(),
								show_rating: z.boolean().nullish(),
							})
							.nullish(),
						starting_price: z.json().nullish(),
						activePreorderCampaign: z.json().nullish(),
					})
					.nullish(),
				options: z.array(z.json()).nullish(),
				images: z.array(z.json()).nullish(),
				reservations: z.array(z.json()).nullish(),
				product_reservations: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	store: z
		.looseObject({
			id: reference.nullish(),
			store_id: reference.nullish(),
			user_id: reference.nullish(),
			user_email: z.string().nullish(),
			username: z.string().nullish(),
			name: z
				.looseObject({ ar: z.string().nullish(), en: z.json().nullish() })
				.nullish(),
			avatar: z.string().nullish(),
			plan: z.string().nullish(),
		})
		.nullish(),
});
const outOrderResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outOrder.nullish(),
});
const outDraftedOrderResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z
		.looseObject({ id: reference.nullish(), reference_id: reference.nullish() })
		.nullish(),
});
const inBulkActionsRequestBody = z.strictObject({
	operations: z.array(
		z.strictObject({
			action_name: z.enum([
				'create_shipping_policy',
				'create_return_policy',
				'print_shipping_policy',
				'cancel_policy',
				'assign_users',
				'export',
				'assign_tags',
				'change_status',
				'print_prepare_list',
				'print_invoice',
				'send_invoice',
				'print_invoice_summary',
				'send_payment_link',
				'extend_payment_due',
				'resend_codes',
				'send_rating',
				'mark_as_read',
				'refund',
				'delete',
			]),
			value: z
				.union([
					z.array(
						z.union([
							z.strictObject({
								status: z.string(),
								send_status_sms: z.boolean().optional(),
								return_police: z.boolean().optional(),
								restore_items: z.boolean().optional(),
								note: z.string().optional(),
								branch_id: identifier.optional(),
							}),
							z.array(z.number().int()),
							z.array(z.string()),
							z.number(),
							z.string(),
						]),
					),
					z.record(z.string(), z.json()),
				])
				.optional(),
		}),
	),
	filters: z.strictObject({
		order_ids: z.array(identifier).optional(),
		order_status: z.array(z.number().int()).optional(),
	}),
});
const outBulkActions = z.looseObject({
	operation_id: reference.nullish(),
	action_name: z.string().nullish(),
	status: z.string().nullish(),
	message: z.string().nullish(),
});
const outBulkActionsResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.array(outBulkActions).nullish(),
});
const inRelocateOrderStockRequestBody = z.strictObject({
	source: z.number(),
	destination: z.number(),
	items: z
		.array(z.strictObject({ id: identifier, quantity: z.number().int() }))
		.optional(),
});
const outRelocateOrderStockResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.looseObject({ message: z.string().nullish() }).nullish(),
});
const outListOrderHistories = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	note: z.string().nullish(),
	created_at: outDate.nullish(),
	created_by: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			avatar: z.string().nullish(),
		})
		.nullish(),
	type: z.string().nullish(),
});
const outPOSTOrderHistory = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	customized: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			slug: z.string().nullish(),
			original: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			parent: z.union([z.string(), z.record(z.string(), z.json())]).nullish(),
		})
		.nullish(),
	note: z.string().nullish(),
	created_at: outDate.nullish(),
});
const outPostOrderHistoriesResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outPOSTOrderHistory.nullish(),
});
const outOrderItem = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	sku: z.string().nullish(),
	quantity: numeric.nullish(),
	currency: z.string().nullish(),
	weight: numeric.nullish(),
	weight_label: z.string().nullish(),
	amounts: z
		.looseObject({
			price_without_tax: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_discount: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			tax: z
				.looseObject({
					percent: z.string().nullish(),
					amount: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	notes: z.string().nullish(),
	options: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				product_option_id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				value: z
					.union([
						z.array(
							z.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								price: z
									.looseObject({
										amount: numeric.nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							}),
						),
						z.record(z.string(), z.json()),
					])
					.nullish(),
			}),
		)
		.nullish(),
	images: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				image: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	codes: z
		.array(
			z.looseObject({
				code: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	files: z
		.array(
			z.looseObject({
				url: z.string().nullish(),
				name: z.string().nullish(),
				size: numeric.nullish(),
			}),
		)
		.nullish(),
	reservations: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				from: z.string().nullish(),
				to: z.string().nullish(),
				date: z.string().nullish(),
			}),
		)
		.nullish(),
	branches_quantity: z.array(numeric).nullish(),
	product_reservations: z.array(z.json()).nullish(),
});
const inOrderItemRequestBody = z.strictObject({
	order_id: identifier,
	identifier_type: z.enum(['id', 'sku']).optional(),
	identifier: z.union([z.number().int(), z.string()]).optional(),
	quantity: z.number().int().optional(),
	branch_id: identifier.optional(),
	options: z
		.array(
			z.strictObject({
				id: identifier.optional(),
				value: z.array(z.string()).optional(),
			}),
		)
		.optional(),
	name: z.string().optional(),
	price: z.number().int().optional(),
	cost_price: z.number().int().optional(),
	weight: z.number().int().optional(),
	weight_type: z.string().optional(),
});
const outOrderItemResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.array(outOrderItem).nullish(),
});
const outListOrderStatuses = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	slug: z.string().nullish(),
	sort: numeric.nullish(),
	message: z.string().nullish(),
	icon: z.string().nullish(),
	is_active: z.boolean().nullish(),
	parent: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	original: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
});
const outOrderStatuses = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	slug: z.string().nullish(),
	message: z.string().nullish(),
	color: z.string().nullish(),
	icon: z.string().nullish(),
	sort: numeric.nullish(),
	is_active: z.boolean().nullish(),
	original: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	parent: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	children: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				slug: z.string().nullish(),
				type: z.string().nullish(),
				message: z.string().nullish(),
				color: z.string().nullish(),
				icon: z.string().nullish(),
				sort: numeric.nullish(),
				is_active: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const inPostCustomSubStatusRequestBody = z.strictObject({
	parent_id: identifier,
	name: z.string(),
	message: z.string(),
	icon: z.string().optional(),
	sort: z.number().int().optional(),
	is_active: z.boolean().optional(),
});
const outOrderStatusesResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outOrderStatuses.nullish(),
});
const inPutUpdateStatusesRequestBody = z.strictObject({
	name: z.string().optional(),
	message: z.string().optional(),
	icon: z.string().optional(),
	sort: z.number().int().optional(),
	is_active: z.boolean().optional(),
});
const outOrderTagResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outOrderTag.nullish(),
});
const outOrderOption = z.union([
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		reference_id: reference.nullish(),
		description: z.string().nullish(),
		status: z.boolean().nullish(),
		is_required: z.string().nullish(),
		type: z.string().nullish(),
		length: numeric.nullish(),
		is_multi_choice: z.boolean().nullish(),
		selected_products: z.boolean().nullish(),
		categories: z
			.array(
				z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
		price: numeric.nullish(),
		currency: z.string().nullish(),
		options: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				price: numeric.nullish(),
				cost: numeric.nullish(),
				weight: numeric.nullish(),
				is_default: z.boolean().nullish(),
			})
			.nullish(),
		booking_details: z
			.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				location: z.string().nullish(),
				sessions_count: numeric.nullish(),
				time_strict_value: numeric.nullish(),
				time_strict_type: z.string().nullish(),
				maximum_quantity_per_order: numeric.nullish(),
				availabilities: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							day: z.string().nullish(),
							is_available: z.boolean().nullish(),
							times: z
								.array(
									z.looseObject({
										from: z.string().nullish(),
										to: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				overrides: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							date: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		session_duration: numeric.nullish(),
		session_gap: numeric.nullish(),
	}),
	z.record(z.string(), z.json()),
]);
const inOrderOptionsRequestBody = z.union([
	z.strictObject({
		name: z.string(),
		description: z.string().nullable().optional(),
		is_required: z.string().optional(),
		type: z.enum(['text', 'number', 'checkbox', 'date']),
		length: z.number().int().optional(),
		is_multi_choice: z.boolean().optional(),
		selected_products: z.boolean().optional(),
		categories: z.array(z.number().int()).optional(),
		price: z.number().optional(),
		options: z
			.strictObject({
				name: z.string(),
				price: z.number().int().nullable().optional(),
				cost: z.number().int().nullable().optional(),
				weight: z.number().int().nullable().optional(),
				is_default: z.boolean().optional(),
			})
			.optional(),
		booking_details: z
			.strictObject({
				type: z.enum(['date', 'date_time']),
				location: z.string().optional(),
				sessions_count: z.number().int(),
				time_strict: z.number().int(),
				time_strict_type: z.string(),
				maximum_quantity_per_order: z.number().int().optional(),
				availabilities: z.array(
					z.strictObject({
						day: z.string(),
						is_available: z.boolean(),
						times: z
							.array(z.strictObject({ from: z.string(), to: z.string() }))
							.optional(),
					}),
				),
				overrides: z.array(z.strictObject({ day: z.string() })).optional(),
			})
			.optional(),
	}),
	z.record(z.string(), z.json()),
]);
const outOrderOptions = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	reference_id: reference.nullish(),
	description: z.string().nullish(),
	status: z.boolean().nullish(),
	is_required: z.boolean().nullish(),
	type: z.string().nullish(),
	length: z.string().nullish(),
	is_multi_choice: z.boolean().nullish(),
	selected_products: z.boolean().nullish(),
	categories: z
		.array(
			z.union([
				z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
				z.number(),
			]),
		)
		.nullish(),
	price: numeric.nullish(),
	currency: z.string().nullish(),
	options: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				price: z.union([z.string(), z.number()]).nullish(),
				cost: z.union([z.string(), z.number()]).nullish(),
				weight: z.union([z.string(), z.number()]).nullish(),
				is_default: z.boolean().nullish(),
			}),
		)
		.nullish(),
	booking_details: z
		.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			location: z.string().nullish(),
			sessions_count: numeric.nullish(),
			time_strict: numeric.nullish(),
			time_strict_type: z.string().nullish(),
			maximum_quantity_per_order: numeric.nullish(),
			availabilities: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						day: z.string().nullish(),
						is_available: z.boolean().nullish(),
						times: z
							.array(
								z.looseObject({
									from: z.string().nullish(),
									to: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			overrides: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						date: z.string().nullish(),
					}),
				)
				.nullish(),
			session_duration: numeric.nullish(),
			session_gap: numeric.nullish(),
		})
		.nullish(),
	session_duration: numeric.nullish(),
	session_gap: numeric.nullish(),
});
const outOrderOptionsDetailsResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outOrderOptions.nullish(),
});
const inOrderOptions = z.strictObject({
	id: identifier.optional(),
	name: z.string().optional(),
	reference_id: identifier.optional(),
	description: z.string().optional(),
	status: z.boolean().optional(),
	is_required: z.boolean().optional(),
	type: z.enum(['date', 'checkbox', 'text', 'number', 'date_time']).optional(),
	length: z.string().optional(),
	is_multi_choice: z.boolean().optional(),
	selected_products: z.boolean().optional(),
	categories: z
		.array(
			z.union([
				z.strictObject({ id: identifier, name: z.string() }),
				z.number(),
			]),
		)
		.optional(),
	price: z.number().int().optional(),
	currency: z.string().optional(),
	options: z
		.array(
			z.strictObject({
				id: identifier.optional(),
				name: z.string().optional(),
				price: z.union([z.string(), z.number()]).nullable().optional(),
				cost: z.union([z.string(), z.number()]).nullable().optional(),
				weight: z.union([z.string(), z.number()]).nullable().optional(),
				is_default: z.boolean().optional(),
			}),
		)
		.optional(),
	booking_details: z
		.strictObject({
			id: identifier.optional(),
			type: z.enum(['date', 'date_time']).optional(),
			location: z.string().optional(),
			sessions_count: z.number().int().optional(),
			time_strict: z.number().int().optional(),
			time_strict_type: z.string().optional(),
			maximum_quantity_per_order: z.number().int().optional(),
			availabilities: z
				.array(
					z.strictObject({
						id: identifier,
						day: z.string(),
						is_available: z.boolean(),
						times: z.array(
							z.strictObject({
								from: z.string().nullable(),
								to: z.string().nullable(),
							}),
						),
					}),
				)
				.optional(),
			overrides: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						date: z.string().optional(),
					}),
				)
				.optional(),
			session_duration: z.number().optional(),
			session_gap: z.number().optional(),
		})
		.optional(),
	session_duration: z.number().int().optional(),
	session_gap: z.number().int().optional(),
});
const outOrderAutoAssignment = z.looseObject({
	id: reference.nullish(),
	user_id: reference.nullish(),
	rules: z
		.array(
			z.looseObject({
				entity: z.string().nullish(),
				value: z.string().nullish(),
			}),
		)
		.nullish(),
});
const inOrderAutoAssignmentRequestBody = z.strictObject({
	user_id: identifier.optional(),
	rules: z
		.array(z.strictObject({ entity: z.string(), value: z.string() }))
		.optional(),
});
const outOrderAutoAssignmentResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outOrderAutoAssignment.nullish(),
});
const outOrderAssignedEmployees = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	avatar: z.string().nullish(),
});
const outInvoice = z.looseObject({
	id: reference.nullish(),
	invoice_number: z.string().nullish(),
	uuid: reference.nullish(),
	order_id: reference.nullish(),
	invoice_reference_id: reference.nullish(),
	type: z.string().nullish(),
	date: z.string().nullish(),
	qr_code: z.string().nullish(),
	payment_method: z.string().nullish(),
	sub_total: z
		.looseObject({
			amount: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	shipping_cost: z
		.looseObject({
			amount: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	cod_cost: z
		.looseObject({
			amount: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	discount: z
		.looseObject({
			amount: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	tax: z
		.looseObject({
			percent: z.string().nullish(),
			amount: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	total: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
});
const outInvoiceDetails = z.looseObject({
	id: reference.nullish(),
	invoice_number: z.string().nullish(),
	uuid: reference.nullish(),
	order_id: reference.nullish(),
	invoice_reference_id: reference.nullish(),
	type: z.string().nullish(),
	date: z.string().nullish(),
	qr_code: z.string().nullish(),
	payment_method: z.string().nullish(),
	subtotal: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	shipping_cost: z
		.looseObject({
			amount: z.union([z.string(), z.number()]).nullish(),
			taxable: z.boolean().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	cod_cost: z
		.looseObject({
			amount: numeric.nullish(),
			taxable: z.boolean().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	discount: z
		.looseObject({
			amount: z.union([z.string(), z.number()]).nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	tax: z
		.looseObject({
			percent: numeric.nullish(),
			amount: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	total: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	items: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				item_id: reference.nullish(),
				product_id: reference.nullish(),
				name: z.string().nullish(),
				sku: z.string().nullish(),
				quantity: z.union([z.string(), z.number()]).nullish(),
				type: z.string().nullish(),
				price: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				discount: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				tax: z
					.looseObject({
						percent: numeric.nullish(),
						amount: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				total: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	sub_total: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	url: z.string().nullish(),
});
const inInvoiceRequestBody = z.strictObject({
	order_id: identifier,
	type: z.enum(['tax_invoice', 'credit_note']),
	data_type: z.enum(['data', 'url', 'file', 'order']),
	url: z.string().optional(),
	invoice_number: z.string().optional(),
	sub_total: z.number().optional(),
	total: z.number().optional(),
	shipping_cost: z.number().optional(),
	cash_on_delivery_cost: z.number().optional(),
	tax: z.number().optional(),
	tax_value: z.number().optional(),
});
const outInvoiceResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outInvoiceDetails.nullish(),
});
const outPrintOrderResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.looseObject({ url: z.string().nullish() }).nullish(),
});
const outOrdersMessageResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.looseObject({ message: z.string().nullish() }).nullish(),
	error: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
});
const outReservation = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	type: z.string().nullish(),
	start: z.string().nullish(),
	end: z.string().nullish(),
	weight: numeric.nullish(),
	url: z.string().nullish(),
	created_at: z.string().nullish(),
	seats_count: numeric.nullish(),
});
const outCustomer = z.looseObject({
	id: reference.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	mobile: numeric.nullish(),
	mobile_code: z.string().nullish(),
	email: z.string().nullish(),
	urls: outURLs.nullish(),
	avatar: z.string().nullish(),
	gender: z.string().nullish(),
	birthday: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	city: z.string().nullish(),
	country: z.string().nullish(),
	country_code: z.string().nullish(),
	currency: z.string().nullish(),
	location: z.string().nullish(),
	updated_at: outDate.nullish(),
	groups: z.array(numeric).nullish(),
	full_name: z.string().nullish(),
	lang: z.string().nullish(),
	created_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	stats: z
		.looseObject({
			orders_count: numeric.nullish(),
			orders_amount: numeric.nullish(),
		})
		.nullish(),
	is_orders_rated: z.boolean().nullish(),
	pending_rating_count: numeric.nullish(),
	abandoned_carts_items: z.json().nullish(),
	block_reason: z.json().nullish(),
	country_id: z.json().nullish(),
	current_store_customer: z
		.looseObject({
			id: reference.nullish(),
			approval_status: numeric.nullish(),
			reason: z.json().nullish(),
			created_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			updated_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			last_login_date: z.json().nullish(),
		})
		.nullish(),
	custom_fields: z.array(z.json()).nullish(),
	is_blocked: z.boolean().nullish(),
	is_inactive: z.boolean().nullish(),
	is_notifications_enabled: z.boolean().nullish(),
	latest_purchase: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	orders_average: numeric.nullish(),
	orders_cancel: numeric.nullish(),
	orders_cancel_ratio: numeric.nullish(),
	orders_complete_ratio: numeric.nullish(),
	total_points: numeric.nullish(),
	wallet_balance: numeric.nullish(),
});
const outCustomerResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outCustomer.nullish(),
});
const outCustomerGroup = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	conditions: z
		.looseObject({
			type: z.string().nullish(),
			symbol: z.string().nullish(),
			value: numeric.nullish(),
		})
		.nullish(),
	features: z
		.looseObject({
			payment_method: z.array(z.string()).nullish(),
			shipping: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const outCustomerGroupResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outCustomerGroup.nullish(),
});
const inCustomerGroupRequestBody = z.strictObject({
	name: z.string().optional(),
	conditions: z
		.array(
			z.strictObject({
				type: z.string().optional(),
				symbol: z.enum(['>', '<', 'between']).optional(),
				value: z.number().optional(),
				min_value: z.number().optional(),
				max_value: z.number().optional(),
			}),
		)
		.optional(),
	features: z
		.strictObject({
			payment_method: z.array(z.string()).optional(),
			shipping: z.array(z.string()).optional(),
		})
		.optional(),
});
const inAddCustomerGroupRequestBody = z.strictObject({
	group_id: identifier.optional(),
	customers: z.array(z.number().int()).optional(),
});
const outAddCustomerToGroupCustomersResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.array(z.string()).nullish(),
});
const inUpdateDefaultGroupRequestBody = z.strictObject({
	features: z
		.strictObject({
			payment_method: z.array(z.string()).optional(),
			shipping: z.array(z.string()).optional(),
		})
		.optional(),
});
const outLoyaltyPoints = z.looseObject({
	name: z.string().nullish(),
	points: numeric.nullish(),
	used_points: numeric.nullish(),
	status: z.string().nullish(),
	created_at: outDate.nullish(),
	expiry_date: z.string().nullish(),
	order_id: reference.nullish(),
	reference_id: reference.nullish(),
	used_at: z.union([z.record(z.string(), z.json()), z.string()]).nullish(),
	notes: z.string().nullish(),
});
const outAbandonedCart = z.looseObject({
	id: reference.nullish(),
	total: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	subtotal: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	total_discount: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	checkout_url: z.string().nullish(),
	age_in_minutes: numeric.nullish(),
	created_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	updated_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	customer: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			mobile: z.string().nullish(),
			email: z.string().nullish(),
			avatar: z.string().nullish(),
			country: z.string().nullish(),
			city: z.string().nullish(),
		})
		.nullish(),
	coupon: z
		.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			amount: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			minimum_amount: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			expiry_date: z.string().nullish(),
			created_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	items: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				product_id: reference.nullish(),
				quantity: numeric.nullish(),
				weight: numeric.nullish(),
				amounts: z
					.looseObject({
						price_without_tax: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_discount: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						tax: z
							.looseObject({
								percent: z.string().nullish(),
								amount: z
									.looseObject({
										amount: numeric.nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outAbandonedCartDetails = z.looseObject({
	id: reference.nullish(),
	total: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	subtotal: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	total_discount: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	checkout_url: z.string().nullish(),
	status: z.string().nullish(),
	age_in_minutes: numeric.nullish(),
	created_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	updated_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	customer: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			mobile: z.string().nullish(),
			email: z.string().nullish(),
			avatar: z.string().nullish(),
			country: z.string().nullish(),
			city: z.string().nullish(),
		})
		.nullish(),
	coupon: z
		.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			amount: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			minimum_amount: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			expiry_date: z.string().nullish(),
			created_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	items: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				product_id: reference.nullish(),
				quantity: numeric.nullish(),
				weight: numeric.nullish(),
				amounts: z
					.looseObject({
						price_without_tax: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_discount: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						tax: z
							.looseObject({
								percent: z.string().nullish(),
								amount: z
									.looseObject({
										amount: numeric.nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				notes: z.string().nullish(),
			}),
		)
		.nullish(),
});
const outCoupon = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	is_apply_with_offer: z.boolean().nullish(),
	amount: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	minimum_amount: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	maximum_amount: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	show_maximum_amount: z.boolean().nullish(),
	expiry_date: z.string().nullish(),
	start_date: z.string().nullish(),
	free_shipping: z.boolean().nullish(),
	usage_limit: numeric.nullish(),
	usage_limit_per_user: numeric.nullish(),
	include_product_ids: z.array(reference).nullish(),
	exclude_product_ids: z.array(reference).nullish(),
	is_sale_products_exclude: z.boolean().nullish(),
	include_category_ids: z.array(reference).nullish(),
	exclude_category_ids: z.array(reference).nullish(),
	include_customer_group_ids: z.array(reference).nullish(),
	exclude_customer_group_ids: z.array(reference).nullish(),
	exclude_brands_ids: z.array(reference).nullish(),
	exclude_shipping_ids: z.array(reference).nullish(),
	include_customer_ids: z.array(reference).nullish(),
	include_payment_methods: z.array(z.string()).nullish(),
	applied_in: z.string().nullish(),
	is_group: z.boolean().nullish(),
	group_name: z.string().nullish(),
	group_coupons_count: numeric.nullish(),
	group_coupon_suffix: z.string().nullish(),
	beneficiary_domain: z.string().nullish(),
	created_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	updated_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	marketing_active: z.boolean().nullish(),
	marketing_name: z.string().nullish(),
	marketing_email: z.string().nullish(),
	marketing_type: z.string().nullish(),
	marketing_amount: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	marketing_hide_total_sales: z.boolean().nullish(),
	marketing_show_maximum_amount: z.boolean().nullish(),
	marketing_maximum_amount: numeric.nullish(),
	marketing_info: z.string().nullish(),
	marketing_visits_count: numeric.nullish(),
	marketing_url: z.string().nullish(),
	marketing_statistics_url: z.string().nullish(),
	group_coupons: z.json().nullish(),
	statistics: z
		.looseObject({
			num_of_usage: numeric.nullish(),
			num_of_customers: numeric.nullish(),
			coupon_sales: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outChildCouponCodes = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
});
const inPostCouponRequestBody = z.strictObject({
	code: z.string().optional(),
	type: z
		.enum(['Percentage', 'percentage', 'Fixed', 'fixed', 'F', 'f', 'P', 'p'])
		.optional(),
	amount: z.number().optional(),
	status: z.string().optional(),
	start_date: z.string().optional(),
	expiry_date: z.string().optional(),
	applied_in: z.enum(['all', 'web', 'app']).optional(),
	is_group: z.boolean().optional(),
	is_apply_with_offer: z.boolean().nullable().optional(),
	group_name: z.string().optional(),
	group_coupons_count: z.number().int().optional(),
	group_suffix: z.string().optional(),
	usage_limit: z.number().optional(),
	usage_limit_per_user: z.number().optional(),
	minimum_amount: z.number().optional(),
	maximum_amount: z.number().optional(),
	free_shipping: z.boolean().optional(),
	exclude_sale_products: z.boolean().optional(),
	show_maximum_amount: z.boolean().optional(),
	marketing_show_maximum_amount: z.boolean().optional(),
	marketing_active: z.boolean().optional(),
	marketing_name: z.string().optional(),
	marketing_type: z
		.enum(['Percentage', 'percentage', 'Fixed', 'fixed', 'F', 'f', 'P', 'p'])
		.optional(),
	marketing_amount: z.number().optional(),
	marketing_hide_total_sales: z.boolean().optional(),
	marketing_maximum_amount: z.number().optional(),
	marketing_info: z.string().optional(),
	beneficiary_domain: z.string().optional(),
	products_include: z.array(z.string()).optional(),
	list_include_categories: z.array(z.string()).optional(),
	products_exclude: z.array(z.string()).optional(),
	list_exclude_categories: z.array(z.string()).optional(),
	list_exclude_brands: z.array(z.string()).optional(),
	list_include_groups: z.array(z.string()).optional(),
	list_exclude_groups: z.array(z.string()).optional(),
	list_exclude_shipping: z.array(z.string()).optional(),
	payment_methods: z
		.array(
			z.enum([
				'all',
				'apple_pay',
				'bank',
				'cod',
				'credit_card',
				'knet',
				'mada',
				'paypal',
				'spotii_pay',
				'stc_pay',
				'tabby_installment',
				'tamara_installment',
			]),
		)
		.optional(),
});
const outCouponResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outCoupon.nullish(),
});
const inPutCouponRequestBody = z.strictObject({
	code: z.string().optional(),
	type: z
		.enum(['Percentage', 'percentage', 'Fixed', 'fixed', 'F', 'f', 'P', 'p'])
		.optional(),
	amount: z.number().optional(),
	status: z.string().optional(),
	start_date: z.string().optional(),
	expiry_date: z.string().optional(),
	applied_in: z.enum(['all', 'web', 'app']).optional(),
	usage_limit: z.number().optional(),
	usage_limit_per_user: z.number().optional(),
	minimum_amount: z.number().optional(),
	maximum_amount: z.number().optional(),
	free_shipping: z.boolean().optional(),
	exclude_sale_products: z.boolean().optional(),
	show_maximum_amount: z.boolean().optional(),
	marketing_show_maximum_amount: z.boolean().optional(),
	marketing_active: z.boolean().optional(),
	marketing_name: z.string().optional(),
	marketing_type: z
		.enum(['Percentage', 'percentage', 'Fixed', 'fixed', 'F', 'f', 'P', 'p'])
		.optional(),
	marketing_amount: z.number().optional(),
	marketing_hide_total_sales: z.boolean().optional(),
	marketing_maximum_amount: z.number().optional(),
	marketing_info: z.string().optional(),
	beneficiary_domain: z.string().optional(),
	products_include: z.array(z.string()).optional(),
	products_exclude: z.array(z.string()).optional(),
	list_include_categories: z.array(z.string()).optional(),
	list_exclude_categories: z.array(z.string()).optional(),
	list_exclude_brands: z.array(z.string()).optional(),
	list_include_groups: z.array(z.string()).optional(),
	list_exclude_groups: z.array(z.string()).optional(),
	list_exclude_shipping: z.array(z.string()).optional(),
	payment_methods: z
		.array(
			z.enum([
				'all',
				'apple_pay',
				'bank',
				'cod',
				'credit_card',
				'knet',
				'mada',
				'paypal',
				'spotii_pay',
				'stc_pay',
				'tabby_installment',
				'tamara_installment',
			]),
		)
		.optional(),
	is_apply_with_offer: z.boolean().optional(),
});
const outProductCard = z.union([
	z.looseObject({
		id: reference.nullish(),
		type: z.string().nullish(),
		promotion: z
			.looseObject({
				title: z.string().nullish(),
				sub_title: z.string().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
		is_available: z.boolean().nullish(),
		sku: z.string().nullish(),
		name: z.string().nullish(),
		price: z
			.union([
				z.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				}),
				z.number(),
			])
			.nullish(),
		sale_price: z
			.looseObject({
				amount: numeric.nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		url: z.string().nullish(),
		has_special_price: z.boolean().nullish(),
		regular_price: z
			.looseObject({
				amount: numeric.nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		currency: z.string().nullish(),
		thumbnail: z.string().nullish(),
		calories: z.string().nullish(),
		mpn: z.string().nullish(),
		gtin: z.string().nullish(),
		favorite: z.string().nullish(),
		starting_price: z.union([z.string(), z.number()]).nullish(),
		description: z.json().nullish(),
		options: z.string().nullish(),
		store_id: reference.nullish(),
		brand_id: z.json().nullish(),
		quantity: numeric.nullish(),
		rand_token: z.string().nullish(),
		views: numeric.nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		minimum_order_time: z.string().nullish(),
		maximum_daily_order: z.json().nullish(),
		maximum_quantity_per_order: z.json().nullish(),
		allow_attachments: numeric.nullish(),
		pinned: numeric.nullish(),
		pinned_date: z.string().nullish(),
		sale_end: z.json().nullish(),
		source: z.string().nullish(),
		require_shipping: numeric.nullish(),
		cost_price: z.json().nullish(),
		digital_download_limit: z.json().nullish(),
		digital_download_expiry: z.json().nullish(),
		from_instagram: numeric.nullish(),
		weight: z.json().nullish(),
		with_tax: z.boolean().nullish(),
		hide_quantity: z.boolean().nullish(),
		min_amount_donating: z.json().nullish(),
		max_amount_donating: z.json().nullish(),
		subtitle: z.json().nullish(),
		active_advance: numeric.nullish(),
		enable_upload_image: z.boolean().nullish(),
		searchable_at: z.json().nullish(),
		promotion_title: z.json().nullish(),
		extra_attributes: z
			.looseObject({
				tax_reason_code: z.json().nullish(),
				has_custom_fields: z.boolean().nullish(),
			})
			.nullish(),
		sort: numeric.nullish(),
		enable_note: z.boolean().nullish(),
		thumbnail_alt_seo: z.string().nullish(),
		target_donating_enable: z.boolean().nullish(),
		unlimited_quantity: z.boolean().nullish(),
		managed_by_branches: numeric.nullish(),
		notify_quantity: z.json().nullish(),
		show_in_app: z.boolean().nullish(),
		child: numeric.nullish(),
		customized_sku_quantity: numeric.nullish(),
		custom_url: z.json().nullish(),
		minimum_notify_quantity: z.json().nullish(),
		subscribers_percentage: z.json().nullish(),
		real_weight: z.json().nullish(),
		weight_type: z.string().nullish(),
		show_in_mahly_app: numeric.nullish(),
		mahly_category_id: z.json().nullish(),
		spam_status: numeric.nullish(),
		show_in_web: z.boolean().nullish(),
		minimum_quantity_per_order: numeric.nullish(),
		shipping_international: z.json().nullish(),
		shipping_box_id: z.json().nullish(),
		scoped_prices: z.array(z.json()).nullish(),
		sale_start: z.json().nullish(),
		manufacture_country_id: z.json().nullish(),
		show_in_landing_page: z.boolean().nullish(),
		has_preorder_campaign: z.boolean().nullish(),
		preorder: z.json().nullish(),
		features: z
			.looseObject({
				availability_notify: z.json().nullish(),
				show_rating: z.boolean().nullish(),
			})
			.nullish(),
		activePreorderCampaign: z.json().nullish(),
	}),
	z.number(),
]);
const outCategory2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outSpecialOffer2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	message: z.string().nullish(),
	expiry_date: z.string().nullish(),
	start_date: z.string().nullish(),
	offer_type: z.string().nullish(),
	status: z.string().nullish(),
	show_price_after_discount: z.boolean().nullish(),
	show_discounts_table_message: z.boolean().nullish(),
	countries: z.array(numeric).nullish(),
	customer_groups: z.array(numeric).nullish(),
	select_by: z.string().nullish(),
	applied_to: z.string().nullish(),
	options: z
		.array(
			z.looseObject({
				discount_apply_type: z.string().nullish(),
				condition_threshold: numeric.nullish(),
				max_customer_discount: z.union([z.string(), z.number()]).nullish(),
				discount_amount: z.union([z.string(), z.number()]).nullish(),
				id: reference.nullish(),
			}),
		)
		.nullish(),
	based_on: z.string().nullish(),
	buy: z
		.looseObject({
			type: z.string().nullish(),
			quantity: numeric.nullish(),
			min_amount: numeric.nullish(),
			products: z.array(z.union([outProductCard, z.number()])).nullish(),
			categories: z.array(outCategory2).nullish(),
			min_items: numeric.nullish(),
		})
		.nullish(),
	get: z
		.looseObject({
			type: z.string().nullish(),
			discount_type: z.string().nullish(),
			quantity: numeric.nullish(),
			products: z.array(z.union([outProductCard, z.number()])).nullish(),
			categories: z.array(outCategory2).nullish(),
			discount_amount: z.string().nullish(),
		})
		.nullish(),
	tiers: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				discount: z.string().nullish(),
				min_purchases: z.string().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	apply_type: z.string().nullish(),
	with_current_cart: z.boolean().nullish(),
	special_price: z
		.looseObject({
			quantity: z.union([z.string(), z.number()]).nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
		})
		.nullish(),
	applied_with_coupon: z.boolean().nullish(),
	scopes: z.array(numeric).nullish(),
	exclude_sale_products: z.boolean().nullish(),
	excluded_buy_products_ids: z.array(reference).nullish(),
	excluded_buy_categories_ids: z.array(reference).nullish(),
	discounts_table: z
		.array(
			z.looseObject({
				quantity: z.string().nullish(),
				discount_amount: z.string().nullish(),
				max_discount_amount: numeric.nullish(),
			}),
		)
		.nullish(),
	exclude_sale_items: z.boolean().nullish(),
});
const outCategory1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outSpecialOffer = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	message: z.string().nullish(),
	expiry_date: z.string().nullish(),
	start_date: z.string().nullish(),
	offer_type: z.string().nullish(),
	status: z.string().nullish(),
	show_price_after_discount: z.boolean().nullish(),
	show_discounts_table_message: z.boolean().nullish(),
	countries: z.array(numeric).nullish(),
	customer_groups: z.array(numeric).nullish(),
	select_by: z.string().nullish(),
	applied_to: z.string().nullish(),
	options: z
		.array(
			z.looseObject({
				discount_apply_type: z.string().nullish(),
				condition_threshold: numeric.nullish(),
				max_customer_discount: z.union([z.string(), z.number()]).nullish(),
				discount_amount: z.union([z.string(), z.number()]).nullish(),
				id: reference.nullish(),
				products: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							price: numeric.nullish(),
							image: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	based_on: z.string().nullish(),
	buy: z
		.looseObject({
			type: z.string().nullish(),
			quantity: numeric.nullish(),
			min_amount: numeric.nullish(),
			products: z.array(z.union([outProductCard, z.number()])).nullish(),
			categories: z.array(outCategory1).nullish(),
			min_items: numeric.nullish(),
		})
		.nullish(),
	get: z
		.looseObject({
			type: z.string().nullish(),
			discount_type: z.string().nullish(),
			quantity: numeric.nullish(),
			products: z.array(z.union([outProductCard, z.number()])).nullish(),
			categories: z.array(outCategory1).nullish(),
			discount_amount: z.string().nullish(),
		})
		.nullish(),
	tiers: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				discount: z.union([z.string(), z.number()]).nullish(),
				min_purchases: z.union([z.string(), z.number()]).nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	apply_type: z.string().nullish(),
	with_current_cart: z.boolean().nullish(),
	special_price: z
		.looseObject({
			quantity: z.union([z.string(), z.number()]).nullish(),
			price: z.union([z.string(), z.number()]).nullish(),
		})
		.nullish(),
	applied_with_coupon: z.boolean().nullish(),
	scopes: z.array(numeric).nullish(),
	exclude_sale_products: z.boolean().nullish(),
	excluded_buy_products_ids: z.array(reference).nullish(),
	excluded_buy_categories_ids: z.array(reference).nullish(),
	discounts_table: z
		.array(
			z.looseObject({
				quantity: z.string().nullish(),
				discount_amount: z.string().nullish(),
				max_discount_amount: numeric.nullish(),
			}),
		)
		.nullish(),
	exclude_sale_items: z.boolean().nullish(),
	source: z.json().nullish(),
});
const inProductCard = z.union([
	z.strictObject({
		id: identifier,
		type: z.enum([
			'product',
			'service',
			'group_products',
			'codes',
			'digital',
			'food',
			'donating',
		]),
		promotion: z
			.strictObject({
				title: z.string().nullable(),
				sub_title: z.string().nullable(),
			})
			.optional(),
		status: z.string(),
		is_available: z.boolean().optional(),
		sku: z.string(),
		name: z.string(),
		price: z.union([
			z.strictObject({
				amount: z.number().optional(),
				currency: z.string().optional(),
			}),
			z.number(),
		]),
		sale_price: z
			.strictObject({ amount: z.number(), currency: z.string() })
			.nullable(),
		url: z.string().optional(),
		has_special_price: z.boolean().optional(),
		regular_price: z
			.strictObject({ amount: z.number(), currency: z.string() })
			.optional(),
		currency: z.string(),
		thumbnail: z.string().nullable(),
		calories: z.string().nullable(),
		mpn: z.string().nullable(),
		gtin: z.string().nullable(),
		favorite: z.string().nullable().optional(),
		starting_price: z.union([z.string(), z.number()]).nullable().optional(),
		description: z.json().optional(),
		options: z.string().optional(),
		store_id: identifier.optional(),
		brand_id: z.json().optional(),
		quantity: z.number().nullable().optional(),
		rand_token: z.string().optional(),
		views: z.number().optional(),
		created_at: z.string().optional(),
		updated_at: z.string().optional(),
		minimum_order_time: z.string().optional(),
		maximum_daily_order: z.json().optional(),
		maximum_quantity_per_order: z.json().optional(),
		allow_attachments: z.number().optional(),
		pinned: z.number().optional(),
		pinned_date: z.string().optional(),
		sale_end: z.json().optional(),
		source: z.string().nullable().optional(),
		require_shipping: z.number().optional(),
		cost_price: z.json().optional(),
		digital_download_limit: z.json().optional(),
		digital_download_expiry: z.json().optional(),
		from_instagram: z.number().optional(),
		weight: z.json().optional(),
		with_tax: z.boolean().optional(),
		hide_quantity: z.boolean().optional(),
		min_amount_donating: z.json().optional(),
		max_amount_donating: z.json().optional(),
		subtitle: z.json().optional(),
		active_advance: z.number().optional(),
		enable_upload_image: z.boolean().optional(),
		searchable_at: z.json().optional(),
		promotion_title: z.json().optional(),
		extra_attributes: z
			.strictObject({
				tax_reason_code: z.json().optional(),
				has_custom_fields: z.boolean().optional(),
			})
			.optional(),
		sort: z.number().optional(),
		enable_note: z.boolean().optional(),
		thumbnail_alt_seo: z.string().nullable().optional(),
		target_donating_enable: z.boolean().optional(),
		unlimited_quantity: z.boolean().optional(),
		managed_by_branches: z.number().optional(),
		notify_quantity: z.json().optional(),
		show_in_app: z.boolean().optional(),
		child: z.number().optional(),
		customized_sku_quantity: z.number().optional(),
		custom_url: z.json().optional(),
		minimum_notify_quantity: z.json().optional(),
		subscribers_percentage: z.json().optional(),
		real_weight: z.json().optional(),
		weight_type: z.string().optional(),
		show_in_mahly_app: z.number().optional(),
		mahly_category_id: z.json().optional(),
		spam_status: z.number().optional(),
		show_in_web: z.boolean().optional(),
		minimum_quantity_per_order: z.number().optional(),
		shipping_international: z.json().optional(),
		shipping_box_id: z.json().optional(),
		scoped_prices: z.array(z.json()).optional(),
		sale_start: z.json().optional(),
		manufacture_country_id: z.json().optional(),
		show_in_landing_page: z.boolean().optional(),
		has_preorder_campaign: z.boolean().optional(),
		preorder: z.json().optional(),
		features: z
			.strictObject({
				availability_notify: z.json().optional(),
				show_rating: z.boolean().optional(),
			})
			.optional(),
		activePreorderCampaign: z.json().optional(),
	}),
	z.number(),
]);
const inURLs = z.strictObject({
	customer: z.string().optional(),
	admin: z.string().optional(),
	digital_content: z.string().optional(),
	rating: z.string().optional(),
	checkout: z.string().optional(),
});
const inCategory = z.strictObject({
	id: identifier.optional(),
	name: z.string().optional(),
	image: z.string().nullable().optional(),
	urls: inURLs.optional(),
	parent_id: identifier.optional(),
	sort_order: z.number().int().nullable().optional(),
	product_sort_type: z.string().optional(),
	status: z.enum(['active', 'hidden']).optional(),
	show_in: z
		.strictObject({
			app: z.boolean().optional(),
			salla_points: z.boolean().optional(),
		})
		.optional(),
	has_hidden_products: z.boolean().optional(),
	update_at: z.union([z.string(), z.record(z.string(), z.json())]).optional(),
	metadata: z
		.strictObject({
			title: z.string().optional(),
			description: z.string().optional(),
			url: z.string().optional(),
		})
		.optional(),
	sub_categories: z.array(z.string()).optional(),
	translations: z
		.union([
			z.strictObject({
				en: z
					.strictObject({
						name: z.string().optional(),
						metadata: z
							.strictObject({
								title: z.string().optional(),
								description: z.string().optional(),
								url: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
			z.array(z.json()),
		])
		.optional(),
	items: z.array(z.json()).optional(),
});
const inSpecialOfferRequestBody = z.strictObject({
	name: z.string(),
	message: z.string().optional(),
	applied_channel: z.enum(['browser', 'browser_and_application']),
	offer_type: z.enum([
		'tiered_offer',
		'buy_x_get_y',
		'discounts_table',
		'cart_offer',
		'special_price',
	]),
	applied_to: z
		.enum(['order', 'product', 'category', 'paymentMethod'])
		.optional(),
	start_date: z.string(),
	expiry_date: z.string(),
	min_purchase_amount: z.number().optional(),
	min_items_count: z.number().optional(),
	buy: z
		.strictObject({
			categories: z.array(z.number().int()).optional(),
			products: z.array(z.number().int()).optional(),
			type: z.string().optional(),
			quantity: z.number().optional(),
		})
		.optional(),
	get: z
		.strictObject({
			type: z.string().optional(),
			discount_type: z.enum(['percentage', 'free-product']).optional(),
			discount_amount: z.number().optional(),
			quantity: z.number().int().optional(),
			products: z.array(z.union([inProductCard, z.number()])).optional(),
			categories: z.array(inCategory).optional(),
		})
		.optional(),
	price: z.union([z.string(), z.number()]).optional(),
	quantity: z.union([z.string(), z.number()]).optional(),
	scopes_ids: z.union([identifier, z.array(z.json())]).optional(),
	countries: z.array(z.number().int()).optional(),
	select_by: z.string().optional(),
	customer_groups: z.union([z.string(), z.array(z.json())]).optional(),
	status: z.enum(['active', 'inactive']).optional(),
	applied_with_coupon: z.boolean().optional(),
	discounts_table: z
		.array(
			z.strictObject({
				quantity: z.union([z.string(), z.number()]).optional(),
				discount_amount: z.union([z.string(), z.number()]).optional(),
				max_discount_amount: z.number().nullable().optional(),
			}),
		)
		.optional(),
	based_on: z.enum(['order_amount', 'products_count']).optional(),
	options: z
		.array(
			z.strictObject({
				discount_apply_type: z.enum(['percentage', 'fixed', 'free_product']),
				condition_threshold: z.number(),
				max_customer_discount: z
					.union([z.string(), z.number()])
					.nullable()
					.optional(),
				discount_amount: z.string(),
				products: z.array(z.number()).optional(),
			}),
		)
		.optional(),
	tiers: z
		.array(
			z.strictObject({
				name: z.string(),
				discount: z.union([z.string(), z.number()]),
				min_purchases: z.union([z.string(), z.number()]),
				type: z.enum(['fixed', 'percentage']),
			}),
		)
		.optional(),
	apply_type: z.enum(['min_purchases', 'min_external_purchases']).optional(),
	with_current_cart: z.boolean().optional(),
	exclude_sale_products: z.boolean().optional(),
	excluded_buy_products_ids: z.array(identifier).optional(),
	excluded_buy_categories_ids: z.array(identifier).optional(),
});
const outSpecialOfferResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outSpecialOffer.nullish(),
});
const outAffiliateStatistics = z.looseObject({
	sales: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	visits: numeric.nullish(),
	profit: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	orders_count: numeric.nullish(),
});
const outAffiliateLink = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	marketer: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	link: z.string().nullish(),
	statistics: outAffiliateStatistics.nullish(),
});
const inAffiliateRequestBody = z.strictObject({
	title: z.string(),
	type: z.enum(['public', 'private']),
	apply_to: z.enum(['first-order', 'first-second-order', 'first_order']),
	commission: z.strictObject({
		type: z.enum(['fixed', 'percent']),
		value: z.number(),
		minimum_apply: z.number().nullable().optional(),
	}),
	discount: z.strictObject({
		type: z.enum(['fixed', 'percent']).nullable().optional(),
		value: z.number().optional(),
	}),
	scopes: z.union([
		z.array(
			z.strictObject({
				type: z.enum(['store', 'product', 'category']),
				id: identifier,
				operation: z.enum(['include', 'exclude']),
				thumbnail: z.string().nullable(),
			}),
		),
		z.record(z.string(), z.json()),
	]),
	start_date: z.string(),
	end_date: z.string(),
	status: z.string().optional(),
});
const inOldAffiliateRequestBody = z.strictObject({
	code: z.string().optional(),
	marketer_name: z.string(),
	marketer_city: z.string(),
	commission_type: z.enum(['fixed', 'percentage']),
	amount: z.number(),
	apply_to: z.enum(['first_order', 'all_orders']),
	notes: z.string().optional(),
});
const outAffiliateResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			type: z.string().nullish(),
			apply_to: z.string().nullish(),
			commission: z
				.looseObject({
					type: z.string().nullish(),
					value: numeric.nullish(),
					minimum_apply: numeric.nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({ type: z.string().nullish(), value: numeric.nullish() })
				.nullish(),
			scopes: z
				.union([
					z.array(
						z.looseObject({
							type: z.string().nullish(),
							id: reference.nullish(),
							operation: z.string().nullish(),
							thumbnail: z.string().nullish(),
						}),
					),
					z.record(z.string(), z.json()),
				])
				.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			status: z.string().nullish(),
			hide_total_stats: z.boolean().nullish(),
			statistics: outAffiliateStatistics.nullish(),
		})
		.nullish(),
});
const outAdvertisement = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	type: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			link: z.string().nullish(),
		})
		.nullish(),
	style: z
		.looseObject({
			icon: z.string().nullish(),
			font_color: z.string().nullish(),
			background_color: z.string().nullish(),
		})
		.nullish(),
	expire_date: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	pages: z.array(z.string()).nullish(),
});
const inAdvertismentRequestBody = z.strictObject({
	title: z.string(),
	description: z.string(),
	type: z.strictObject({
		name: z
			.enum([
				'category',
				'page',
				'product',
				'offers',
				'without_url',
				'external_link',
			])
			.optional(),
		id: identifier.optional(),
		link: z.string().nullable().optional(),
	}),
	expire_date: z.string(),
	pages: z.array(
		z.enum(['all', 'cart', 'product', 'payment', 'category', 'home']),
	),
});
const outAdvertisementResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outAdvertisement.nullish(),
});
const outReviews = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	rating: numeric.nullish(),
	content: z.string().nullish(),
	order_id: reference.nullish(),
	is_published: z.boolean().nullish(),
	created_at: z.string().nullish(),
	customer: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			mobile: numeric.nullish(),
			email: z.string().nullish(),
			avatar: z.string().nullish(),
			country: z.string().nullish(),
			city: z.string().nullish(),
		})
		.nullish(),
});
const outReviewResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outReviews.nullish(),
});
const outCountry = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	name_en: z.string().nullish(),
	code: z.string().nullish(),
	mobile_code: z.string().nullish(),
	capital: z.json().nullish(),
});
const outBranch = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	status: z.string().nullish(),
	location: z
		.looseObject({ lat: z.string().nullish(), lng: z.string().nullish() })
		.nullish(),
	country: outCountry.nullish(),
	city: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			name_en: z.string().nullish(),
			country_id: reference.nullish(),
		})
		.nullish(),
	district: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			name_en: z.string().nullish(),
			city_id: reference.nullish(),
		})
		.nullish(),
	region: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			code: z.string().nullish(),
		})
		.nullish(),
	address_description: z.string().nullish(),
	additional_number: z.string().nullish(),
	building_number: numeric.nullish(),
	local: z.string().nullish(),
	short_address: z.string().nullish(),
	postal_code: z.string().nullish(),
	street: z.string().nullish(),
	contacts: z
		.looseObject({
			phone: z.string().nullish(),
			whatsapp: z.string().nullish(),
			telephone: z.string().nullish(),
		})
		.nullish(),
	branch_code: z.string().nullish(),
	is_cod_available: z.boolean().nullish(),
	is_default: z.boolean().nullish(),
	cod_cost: numeric.nullish(),
	pickable: z.boolean().nullish(),
	shippable: z.boolean().nullish(),
	pos: z.boolean().nullish(),
	is_open: z.boolean().nullish(),
	is_stock: z.boolean().nullish(),
	always_open: z.boolean().nullish(),
	closest_time: z
		.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
		.nullish(),
	order_while_closed: z.boolean().nullish(),
	safety_stock: numeric.nullish(),
	users: z
		.array(
			z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
		)
		.nullish(),
	working_hours: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				times: z
					.array(
						z.looseObject({
							from: z.string().nullish(),
							to: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	preparation_time_range: z
		.looseObject({
			from: z
				.looseObject({ value: numeric.nullish(), unit: z.string().nullish() })
				.nullish(),
			to: z
				.looseObject({ value: numeric.nullish(), unit: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	fulfillment_center: z
		.looseObject({
			id: reference.nullish(),
			external_reference: z.string().nullish(),
		})
		.nullish(),
	preparation_time: z.string().nullish(),
	external_reference: z.string().nullish(),
	has_delivery_zone: z.boolean().nullish(),
});
const outBranchResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outBranch.nullish(),
});
const inBranchRequestBody = z.strictObject({
	name: z.string().optional(),
	status: z.enum(['active', 'inactive']).optional(),
	country_id: identifier.optional(),
	city_id: identifier.optional(),
	district_id: identifier.nullable().optional(),
	location: z.string().optional(),
	short_address: z.string().optional(),
	address_description: z.string().optional(),
	additional_number: z.string().optional(),
	building_number: z.number().optional(),
	street: z.string().optional(),
	postal_code: z.string().optional(),
	local: z.string().optional(),
	contacts: z
		.strictObject({
			phone: z.string().optional(),
			whatsapp: z.string().optional(),
			telephone: z.string().optional(),
		})
		.optional(),
	is_cod_available: z.boolean().optional(),
	cod_cost: z.string().optional(),
	type: z.string().optional(),
	is_default: z.boolean().optional(),
	branch_code: z.string().optional(),
	users: z.array(z.number().int()).optional(),
	pickable: z.boolean().optional(),
	shippable: z.boolean().optional(),
	pos: z.boolean().optional(),
	external_reference: z.string().optional(),
	order_while_closed: z.boolean().optional(),
	safety_stock: z.number().int().optional(),
	working_hours: z
		.strictObject({
			sunday: z
				.strictObject({
					enabled: z.enum(['on', 'off']).optional(),
					from: z.array(z.string()).optional(),
					to: z.array(z.string()).optional(),
				})
				.optional(),
			monday: z
				.strictObject({
					enabled: z.enum(['on', 'off']).optional(),
					from: z.array(z.string()).optional(),
					to: z.array(z.string()).optional(),
				})
				.optional(),
			tuesday: z
				.strictObject({
					enabled: z.enum(['on', 'off']).optional(),
					from: z.array(z.string()).optional(),
					to: z.array(z.string()).optional(),
				})
				.optional(),
			wednesday: z
				.strictObject({
					enabled: z.enum(['on', 'off']).optional(),
					from: z.array(z.string()).optional(),
					to: z.array(z.string()).optional(),
				})
				.optional(),
			thursday: z
				.strictObject({
					enabled: z.enum(['on', 'off']).optional(),
					from: z.array(z.string()).optional(),
					to: z.array(z.string()).optional(),
				})
				.optional(),
			friday: z
				.strictObject({
					enabled: z.enum(['on', 'off']).optional(),
					from: z.array(z.string()).optional(),
					to: z.array(z.string()).optional(),
				})
				.optional(),
			saturday: z
				.strictObject({
					enabled: z.enum(['on', 'off']).optional(),
					from: z.array(z.string()).optional(),
					to: z.array(z.string()).optional(),
				})
				.optional(),
		})
		.optional(),
	preparation_time: z.string().optional(),
	preparation_time_range: z
		.strictObject({
			from: z
				.strictObject({
					value: z.number().int().optional(),
					unit: z.enum(['minute', 'hour', 'day']).optional(),
				})
				.optional(),
			to: z
				.strictObject({
					value: z.number().int().optional(),
					unit: z.enum(['minute', 'hour', 'day']).optional(),
				})
				.optional(),
		})
		.optional(),
});
const outAllocationRouteRules = z.looseObject({
	type: z.string().nullish(),
	operator: z.string().nullish(),
	value: z.union([z.array(z.string()), z.string()]).nullish(),
});
const outAllocationRouteAction = z.looseObject({
	type: z.string().nullish(),
	branch_ids: z.array(reference).nullish(),
	strategy: z.string().nullish(),
	single_branch_only: z.boolean().nullish(),
});
const outAllocatedBranch = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	company_id: reference.nullish(),
	priority: numeric.nullish(),
	rules: z.array(outAllocationRouteRules).nullish(),
	action: outAllocationRouteAction.nullish(),
});
const outAllocatedBranch2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	company_id: reference.nullish(),
	priority: numeric.nullish(),
	rules: z.array(outAllocationRouteRules).nullish(),
	action: outAllocationRouteAction.nullish(),
});
const inAllocationRouteRules = z.strictObject({
	type: z.enum([
		'destination_country',
		'destination_city',
		'total_items',
		'total_quantity',
		'product_tags',
		'skus',
		'scope_id',
	]),
	operator: z.enum([
		'>',
		'>=',
		'<',
		'<=',
		'==',
		'!=',
		'in',
		'not_in',
		'any_in',
	]),
	value: z.union([z.array(z.string()), z.string()]),
});
const inAllocationRouteAction = z.strictObject({
	type: z.enum(['branch', 'branches']),
	branch_ids: z.array(identifier).nullable().optional(),
	strategy: z
		.enum(['closest_to_customer', 'most_stock', 'priority'])
		.nullable()
		.optional(),
	single_branch_only: z.boolean().nullable(),
});
const inCreateAllocatedBranchesRequestBody = z.strictObject({
	name: z.string().nullable().optional(),
	company_id: identifier.optional(),
	priority: z.number().int(),
	rules: z.array(inAllocationRouteRules),
	action: inAllocationRouteAction,
});
const outAllocatedBranchResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outAllocatedBranch2.nullish(),
});
const inUpdateAllocatedBranchesRequestBody = z.strictObject({
	name: z.string().nullable().optional(),
	company_id: identifier.nullable().optional(),
	priority: z.number().int().nullable().optional(),
	rules: z.array(inAllocationRouteRules).nullable().optional(),
	action: inAllocationRouteAction.optional(),
});
const inUpdateAllocationSettingsRequestBody = z.strictObject({
	scope_id: identifier.nullable(),
	strategy: z.enum(['closest_to_customer', 'most_stock', 'priority']),
	priorities: z
		.array(
			z.strictObject({ branch_id: identifier, priority: z.number().int() }),
		)
		.nullable(),
});
const outAllocationBranchSettingsResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z
		.looseObject({
			strategy: z.string().nullish(),
			scope_id: reference.nullish(),
		})
		.nullish(),
});
const outBranchDeliveryZone = z.looseObject({
	id: reference.nullish(),
	branch_id: reference.nullish(),
	status: z.boolean().nullish(),
	rules: z
		.looseObject({
			coverage: z
				.looseObject({
					enabled: z.boolean().nullish(),
					method: z.string().nullish(),
					radius_meters: z.json().nullish(),
					coordinates: z
						.array(
							z.looseObject({ lat: numeric.nullish(), lng: numeric.nullish() }),
						)
						.nullish(),
				})
				.nullish(),
			working_hours: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						times: z
							.array(
								z.looseObject({
									from: z.string().nullish(),
									to: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const inCreateBranchDeliveryZoneRequestBody = z.strictObject({
	status: z.union([z.number().int(), z.boolean()]),
	branch_id: identifier,
	rules: z.strictObject({
		coverage: z.strictObject({
			enabled: z.boolean(),
			method: z.string(),
			radius_meters: z.number().int().nullable().optional(),
			coordinates: z
				.array(z.strictObject({ lat: z.number(), lng: z.number() }))
				.nullable(),
		}),
		working_hours: z
			.strictObject({
				day: z
					.strictObject({
						enabled: z.string(),
						from: z.array(z.string()),
						to: z.array(z.string()),
					})
					.optional(),
				sunday: z
					.strictObject({
						enabled: z.string().optional(),
						from: z.array(z.string()).optional(),
						to: z.array(z.string()).optional(),
					})
					.optional(),
				monday: z
					.strictObject({
						enabled: z.string().optional(),
						from: z.array(z.string()).optional(),
						to: z.array(z.string()).optional(),
					})
					.optional(),
			})
			.optional(),
	}),
});
const outBranchDeliveryZoneDetailsResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outBranchDeliveryZone.nullish(),
});
const inUpdateBranchDeliveryZonesRequestBody = z.strictObject({
	status: z.union([z.number().int(), z.boolean()]).nullable().optional(),
	branch_id: identifier.nullable().optional(),
	rules: z
		.strictObject({
			coverage: z
				.strictObject({
					enabled: z.boolean().nullable().optional(),
					method: z.string().nullable().optional(),
					radius_meters: z.number().int().optional(),
					coordinates: z
						.array(z.strictObject({ lat: z.number(), lng: z.number() }))
						.nullable()
						.optional(),
				})
				.nullable()
				.optional(),
			working_hours: z
				.strictObject({
					day: z.strictObject({
						enabled: z.string(),
						from: z.array(z.string()),
						to: z.array(z.string()),
					}),
				})
				.optional(),
		})
		.nullable()
		.optional(),
});
const outShippingAddress = z
	.looseObject({
		country: z.string().nullish(),
		city: z.string().nullish(),
		company: z.string().nullish(),
		branch_id: reference.nullish(),
		address_line: z.string().nullish(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		email: z.json().nullish(),
		phone: z.string().nullish(),
		street_number: z.string().nullish(),
		block: z.string().nullish(),
		postal_code: z.string().nullish(),
		geo_coordinates: z
			.looseObject({ lat: z.string().nullish(), lng: z.string().nullish() })
			.nullish(),
	})
	.nullable();
const outPrice = z.looseObject({
	amount: numeric.nullish(),
	currency: z.string().nullish(),
});
const outShipment = z
	.looseObject({
		tracking_link: z.string().nullish(),
		ship_to: outShippingAddress.nullish(),
		id: reference.nullish(),
		type: z.string().nullish(),
		tags: z.array(outOrderTag).nullish(),
		courier_id: reference.nullish(),
		courier_name: z.string().nullish(),
		courier_logo: z.string().nullish(),
		shipping_number: z.string().nullish(),
		tracking_number: z.string().nullish(),
		pickup_id: reference.nullish(),
		trackable: z.boolean().nullish(),
		payment_method: z.string().nullish(),
		source: z.string().nullish(),
		status: z.union([z.string(), z.record(z.string(), z.json())]).nullish(),
		total: outPrice.nullish(),
		cash_on_delivery: z
			.looseObject({
				amount: numeric.nullish(),
				currency: z.string().nullish(),
			})
			.nullish(),
		is_international: z.boolean().nullish(),
		packages: z
			.array(
				z.looseObject({
					item_id: reference.nullish(),
					external_id: reference.nullish(),
					name: z.string().nullish(),
					sku: z.string().nullish(),
					price: outPrice.nullish(),
					quantity: numeric.nullish(),
					hs_code: z.string().nullish(),
					weight: z
						.looseObject({
							value: z.string().nullish(),
							unit: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		ship_from: outShippingAddress.nullish(),
		translated_status: z.string().nullish(),
		tracking_url: z.string().nullish(),
		driver_info: z
			.looseObject({
				name: z.string().nullish(),
				mobile: z.string().nullish(),
				reference_number: z.string().nullish(),
			})
			.nullish(),
		order_id: reference.nullish(),
		order_reference_id: reference.nullish(),
		reference: z
			.looseObject({
				external_id: z.json().nullish(),
				external_additional_id: z.json().nullish(),
			})
			.nullish(),
		created_at: z
			.looseObject({
				date: z.string().nullish(),
				timezone_type: numeric.nullish(),
				timezone: z.string().nullish(),
			})
			.nullish(),
		courier: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				logo: z.string().nullish(),
			})
			.nullish(),
		external_company_name: z.string().nullish(),
		label: z.array(z.json()).nullish(),
		billing_account: z.string().nullish(),
		description: z.json().nullish(),
		remarks: z.json().nullish(),
		service_types: z.array(z.json()).nullish(),
		shipping_route: z
			.looseObject({ id: reference.nullish(), name: z.string().nullish() })
			.nullish(),
		meta: z
			.looseObject({
				app_id: z.json().nullish(),
				policy_options: z.looseObject({ boxes: numeric.nullish() }).nullish(),
			})
			.nullish(),
	})
	.nullable();
const inShipmentRequestBody = z.strictObject({
	overwrite_exists_pending: z.boolean().optional(),
	courier_id: identifier,
	order_id: identifier.optional(),
	shipment_id: identifier.optional(),
	shipment_type: z.enum(['return', 'shipment']),
	payment_method: z.enum(['cod', 'pre_paid']),
	cash_on_delivery: z
		.strictObject({ amount: z.number(), currency: z.string() })
		.optional(),
	description: z.string().optional(),
	remarks: z.string().optional(),
	external_id: identifier.optional(),
	external_additional_id: identifier.optional(),
	external_company_name: z.string().optional(),
	service_types: z.array(z.string()).optional(),
	policy_options: z.record(z.string(), z.json()).optional(),
	ship_to: z
		.strictObject({
			name: z.string(),
			email: z.string(),
			phone: z.string(),
			country: z.union([z.string(), z.number()]),
			city: z.union([z.string(), z.number()]),
			address_line: z.string(),
			street_number: z.string(),
			block: z.string(),
			short_address: z.string().nullable().optional(),
			building_number: z.string().nullable().optional(),
			additional_number: z.number().nullable().optional(),
			postal_code: z.string().nullable(),
			country_id: identifier.optional(),
			city_id: identifier.optional(),
			geo_coordinates: z.strictObject({
				lat: z.union([z.string(), z.number()]),
				lng: z.union([z.string(), z.number()]),
			}),
		})
		.optional(),
	ship_from: z
		.strictObject({
			type: z.enum(['address', 'branch']),
			branch_id: identifier.optional(),
			name: z.string().optional(),
			email: z.string().optional(),
			phone: z.string().optional(),
			country: z.union([z.string(), z.number()]).optional(),
			city: z.union([z.string(), z.number()]).optional(),
			address_line: z.string().optional(),
			street_number: z.string().optional(),
			block: z.string().optional(),
			short_address: z.string().nullable().optional(),
			building_number: z.string().nullable().optional(),
			additional_number: z.number().nullable().optional(),
			postal_code: z.string().nullable().optional(),
			country_id: identifier.optional(),
			city_id: identifier.optional(),
			geo_coordinates: z
				.strictObject({
					lat: z.string().optional(),
					lng: z.string().optional(),
					latitude: z.array(z.number()).optional(),
					longitude: z.array(z.number()).optional(),
				})
				.optional(),
		})
		.optional(),
	packages: z.array(
		z.strictObject({
			external_id: identifier.nullable().optional(),
			name: z.string().optional(),
			sku: z.string().optional(),
			price: z
				.strictObject({
					amount: z.number().optional(),
					currency: z.string().optional(),
				})
				.optional(),
			quantity: z.number().int().optional(),
			weight: z
				.strictObject({
					value: z.number().int().optional(),
					units: z.enum(['kg', 'g', 'lb', 'oz']).optional(),
				})
				.optional(),
		}),
	),
});
const outShipmentResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outShipment.nullish(),
});
const inPutShipmentDetailsRequestBody = z.strictObject({
	shipment_number: z.string(),
	order_id: identifier.nullable().optional(),
	tracking_number: z.string().nullable().optional(),
	tracking_link: z.string().nullable().optional(),
	tracking_embed_link: z.string().nullable().optional(),
	pdf_label: z.string().nullable().optional(),
	cost: z.number().nullable().optional(),
	weight: z.number().nullable().optional(),
	external_company_name: z.string().nullable().optional(),
	policy_options: z
		.record(z.string(), z.union([z.string(), z.number()]))
		.nullable()
		.optional(),
	compensation: z
		.strictObject({ amount: z.number(), reason: z.string() })
		.nullable()
		.optional(),
	status: z.enum([
		'created',
		'in_progress',
		'shipped',
		'in_transit',
		'received_at_final_hub',
		'driver_assigned',
		'delivering',
		'reattempted',
		'to_be_reattempted',
		'unable_to_deliver',
		'partially_delivered',
		'delivered',
		'return_to_origin',
		'return_in_progress',
		'lost',
		'damaged',
		'cancelled',
		'packed',
		'ready_for_pickup',
		'driver_arrived_pickup',
		'dropped_off',
		'picked_up',
		'pickup_failed',
		'received_at_origin_hub',
		'departed_hub',
		'transferred_to_carrier',
		'delayed',
		'on_hold',
		'delivery_scheduled',
		'driver_arrived_dropoff',
		'ready_for_collection',
		'delivery_refused',
		'returned_to_merchant',
		'disposed',
	]),
	status_note: z.string().nullable().optional(),
	actual_updated_at: z.string().nullable().optional(),
	status_reason: z
		.enum([
			'customer_unreachable',
			'customer_not_available',
			'customer_requested_reschedule',
			'customer_refused',
			'customer_moved',
			'business_closed',
			'package_unclaimed',
			'cod_not_ready',
			'wrong_address',
			'incomplete_address',
			'out_of_service_area',
			'merchant_not_ready',
			'merchant_closed',
			'documents_missing',
			'prohibited_item',
			'capacity',
			'vehicle_issue',
			'sorting_delay',
			'missorted',
			'damaged_in_transit',
			'weather',
			'customs_clearance',
			'force_majeure',
			'other',
			'delivered_to_neighbor',
			'delivered_to_reception',
			'cod_collected',
			'cancelled_by_merchant',
			'cancelled_by_customer',
			'cancelled_by_carrier',
		])
		.optional(),
	attempt_number: z.number().int().nullable().optional(),
	scheduled_at: z.string().nullable().optional(),
	estimated_delivery_at: z.string().nullable().optional(),
	location: z
		.strictObject({
			city: z.string().optional(),
			hub_code: z.string().optional(),
			lat: z.number().nullable().optional(),
			lng: z.number().nullable().optional(),
		})
		.nullable()
		.optional(),
	driver_info: z
		.strictObject({
			name: z.string(),
			mobile: z.string(),
			reference_number: z.string().nullable().optional(),
		})
		.nullable()
		.optional(),
	actual_delivered_at: z.string().nullable().optional(),
	actual_picked_up_at: z.string().nullable().optional(),
});
const outShipmentResponse = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outShipment.nullish(),
});
const outShipmentLabelResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			order_id: reference.nullish(),
			order_reference_id: reference.nullish(),
			reference: z.string().nullish(),
			created_at: z
				.looseObject({
					date: z.string().nullish(),
					timezone_type: numeric.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
			tags: z.array(outOrderTag).nullish(),
			courier_id: reference.nullish(),
			courier_name: z.string().nullish(),
			courier_logo: z.string().nullish(),
			external_company_name: z.string().nullish(),
			shipping_number: z.string().nullish(),
			tracking_number: z.string().nullish(),
			pickup_id: reference.nullish(),
			trackable: z.boolean().nullish(),
			tracking_link: z.string().nullish(),
			tracking_embed_link: z.string().nullish(),
			estimated_delivery_at: z.string().nullish(),
			actual_delivered_at: z.string().nullish(),
			label: z.string().nullish(),
			payment_method: z.string().nullish(),
			source: z.string().nullish(),
			status: z.string().nullish(),
			total: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			cash_on_delivery: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			amounts: z
				.looseObject({
					sub_total: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					shipping_cost: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					cash_on_delivery: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					tax: z
						.looseObject({
							percent: z.string().nullish(),
							amount: z
								.looseObject({
									amount: numeric.nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					discounts: z.array(z.string()).nullish(),
					total: z
						.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			exchange_rate: z
				.looseObject({
					base_currency: z.string().nullish(),
					exchange_currency: z.string().nullish(),
					rate: numeric.nullish(),
				})
				.nullish(),
			is_international: z.boolean().nullish(),
			is_bullet_delivery: z.boolean().nullish(),
			is_mahly_express: z.boolean().nullish(),
			total_weight: z
				.looseObject({ value: numeric.nullish(), units: z.string().nullish() })
				.nullish(),
			billing_account: z.string().nullish(),
			description: z.string().nullish(),
			remarks: z.string().nullish(),
			shipping_route: z.string().nullish(),
			service_types: z.array(z.string()).nullish(),
			packages: z
				.array(
					z.looseObject({
						item_id: reference.nullish(),
						external_id: reference.nullish(),
						name: z.string().nullish(),
						sku: z.string().nullish(),
						price: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						quantity: numeric.nullish(),
						weight: z
							.looseObject({
								value: numeric.nullish(),
								units: z.string().nullish(),
							})
							.nullish(),
						options: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			ship_from: z
				.looseObject({
					type: z.string().nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					country: z.string().nullish(),
					country_id: reference.nullish(),
					country_code: z.string().nullish(),
					region: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							code: z.string().nullish(),
						})
						.nullish(),
					city: z.string().nullish(),
					city_id: reference.nullish(),
					district: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					address_line: z.string().nullish(),
					address_line_two: z.string().nullish(),
					street_number: z.string().nullish(),
					block: z.string().nullish(),
					subblock: z.json().nullish(),
					short_address: z.string().nullish(),
					building_number: z.string().nullish(),
					additional_number: z.string().nullish(),
					postal_code: z.string().nullish(),
					latitude: numeric.nullish(),
					longitude: numeric.nullish(),
					branch_id: reference.nullish(),
				})
				.nullish(),
			ship_to: z
				.looseObject({
					type: z.string().nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					country: z.string().nullish(),
					country_id: reference.nullish(),
					country_code: z.string().nullish(),
					region: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							code: z.string().nullish(),
						})
						.nullish(),
					city: z.string().nullish(),
					city_id: reference.nullish(),
					district: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					address_line: z.string().nullish(),
					address_line_two: z.string().nullish(),
					street_number: z.string().nullish(),
					block: z.string().nullish(),
					subblock: z.string().nullish(),
					short_address: z.string().nullish(),
					building_number: z.string().nullish(),
					additional_number: z.string().nullish(),
					postal_code: z.string().nullish(),
					latitude: numeric.nullish(),
					longitude: numeric.nullish(),
				})
				.nullish(),
			driver_info: z.string().nullish(),
			meta: z
				.looseObject({
					app_id: reference.nullish(),
					policy_options: z.array(z.string()).nullish(),
					commercial_invoice_url: z.json().nullish(),
					delivery_model: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outShippingCompany = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	app_id: reference.nullish(),
	activation_type: z.string().nullish(),
	slug: z.string().nullish(),
});
const outShippingCompanyOptions = z.looseObject({
	name: z.string().nullish(),
	label: z.string().nullish(),
	type: z.string().nullish(),
	format: z.string().nullish(),
	required: z.boolean().nullish(),
	description: z.string().nullish(),
	options: z
		.array(
			z.looseObject({
				value: z.union([z.string(), z.number()]).nullish(),
				label: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.nullish(),
});
const outEstimateRates = z.looseObject({
	id: reference.nullish(),
	company_id: reference.nullish(),
	title: z.string().nullish(),
	logo: z.string().nullish(),
	working_days: z.string().nullish(),
	total: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	services: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				amount: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const outCompanyCity = z.looseObject({
	city: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	country: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
	external_name: z.string().nullish(),
	is_pickup: z.boolean().nullish(),
	is_delivery: z.boolean().nullish(),
	external_region_id: reference.nullish(),
});
const outShippingCompany2 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	app_id: reference.nullish(),
	activation_type: z.string().nullish(),
	slug: z.string().nullish(),
});
const outShippingCompanyResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outShippingCompany2.nullish(),
});
const outShippingZone = z.looseObject({
	id: reference.nullish(),
	zone_code: z.string().nullish(),
	company: z
		.looseObject({ id: reference.nullish(), slug: z.string().nullish() })
		.nullish(),
	country: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			name_en: z.string().nullish(),
			code: z.string().nullish(),
			mobile_code: z.string().nullish(),
		})
		.nullish(),
	city: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			name_en: z.string().nullish(),
		})
		.nullish(),
	cities_excluded: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				name_en: z.string().nullish(),
			}),
		)
		.nullish(),
	fees: z
		.looseObject({
			amount: z.string().nullish(),
			currency: z.string().nullish(),
			type: z.string().nullish(),
			weight_unit: z.string().nullish(),
			up_to_weight: numeric.nullish(),
			amount_per_unit: numeric.nullish(),
			per_unit: numeric.nullish(),
		})
		.nullish(),
	cash_on_delivery: z
		.looseObject({ status: z.boolean().nullish(), fees: z.string().nullish() })
		.nullish(),
	duration: z.string().nullish(),
});
const inShippingZoneRequestBody = z.strictObject({
	company: z.number(),
	shipping: z
		.strictObject({
			country: z.number(),
			city: z.number(),
			cities_excluded: z.array(z.number()).optional(),
			cash_on_delivery: z
				.strictObject({
					fees: z.number().optional(),
					status: z.boolean().optional(),
				})
				.optional(),
			fees: z.strictObject({
				type: z.enum(['rate', 'fixed']).optional(),
				amount: z.number().optional(),
				up_to_weight: z.number().optional(),
				amount_per_unit: z.number().optional(),
				per_unit: z.number().optional(),
			}),
			duration: z.string(),
		})
		.optional(),
});
const outShippingZoneResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outShippingZone.nullish(),
});
const outBrandedRoute = z.looseObject({
	name: z.string().nullish(),
	description: z.string().nullish(),
	logo_url: z.string().nullish(),
	combinable: z.boolean().nullish(),
	pricing: z
		.looseObject({
			type: z.string().nullish(),
			cost: numeric.nullish(),
			amount_per_unit: numeric.nullish(),
			up_to_weight: numeric.nullish(),
			per_unit: numeric.nullish(),
		})
		.nullish(),
});
const outShippingRouteStrategy = z.looseObject({
	type: z.string().nullish(),
	capacity_level: z.string().nullish(),
	alternative_companies: z.array(z.string()).nullish(),
});
const inBrandedRoute = z.strictObject({
	name: z.string(),
	description: z.string(),
	logo_url: z.string(),
	combinable: z.boolean().optional(),
	pricing: z
		.strictObject({
			type: z.enum(['rate', 'fixed']),
			cost: z.number().int(),
			amount_per_unit: z.number().int().optional(),
			up_to_weight: z.number().int().optional(),
			per_unit: z.number().int().optional(),
		})
		.optional(),
});
const inShippingRouteStrategy = z.strictObject({
	type: z.enum(['default', 'manual', 'quota', 'ratio', 'lowest_price']),
	capacity_level: z.string().optional(),
	alternative_companies: z.array(z.string()).optional(),
});
const outShippingRouteResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			priority: numeric.nullish(),
			status: z.boolean().nullish(),
			type: z.string().nullish(),
			branded: outBrandedRoute.nullish(),
			companies: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						priority: numeric.nullish(),
						capacity: numeric.nullish(),
					}),
				)
				.nullish(),
			condition_match: z.string().nullish(),
			conditions: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						operator: z.string().nullish(),
						value: z
							.union([
								z.looseObject({
									days: z.array(z.string()).nullish(),
									time_from: z.string().nullish(),
									time_to: z.string().nullish(),
									quantity: z.union([z.string(), z.number()]).nullish(),
									product_ids: z.array(reference).nullish(),
									products: z
										.array(
											z.looseObject({
												id: reference.nullish(),
												name: z.string().nullish(),
												thumbnail: z.string().nullish(),
											}),
										)
										.nullish(),
								}),
								z.looseObject({
									min: numeric.nullish(),
									max: numeric.nullish(),
								}),
								numeric,
								z.array(z.union([numeric, z.record(z.string(), z.json())])),
								z.array(z.record(z.string(), z.json())),
								z.string(),
							])
							.nullish(),
					}),
				)
				.nullish(),
			strategy: outShippingRouteStrategy.nullish(),
		})
		.nullish(),
});
const outShippingDeliveryZone = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	status: z.boolean().nullish(),
	description: z.string().nullish(),
	locked: z.boolean().nullish(),
	created_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	location: z
		.looseObject({
			country: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			region: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			cities: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	delivery_time: z
		.looseObject({
			from: numeric.nullish(),
			to: numeric.nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
});
const outShippingDeliveryZoneDetails = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	status: z.boolean().nullish(),
	description: z.string().nullish(),
	locked: z.boolean().nullish(),
	created_at: z
		.looseObject({
			date: z.string().nullish(),
			timezone_type: numeric.nullish(),
			timezone: z.string().nullish(),
		})
		.nullish(),
	location: z
		.looseObject({
			country: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			region: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			cities: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	delivery_time: z
		.looseObject({
			from: numeric.nullish(),
			to: numeric.nullish(),
			type: z.string().nullish(),
		})
		.nullish(),
	preparation_time: z
		.looseObject({
			type: z.string().nullish(),
			from: numeric.nullish(),
			to: numeric.nullish(),
		})
		.nullish(),
	visible: z
		.looseObject({
			adjust_by_preparation: z.union([z.string(), z.boolean()]).nullish(),
			from: z.string().nullish(),
			to: z.string().nullish(),
		})
		.nullish(),
	working_days: z
		.union([
			z.looseObject({ name: z.string().nullish(), value: numeric.nullish() }),
			z.array(z.json()),
		])
		.nullish(),
	holidays: z
		.union([
			z.looseObject({
				title: z.string().nullish(),
				date: z.string().nullish(),
				repeats_yearly: z.string().nullish(),
			}),
			z.array(z.json()),
		])
		.nullish(),
	translations: z
		.looseObject({
			Key: z
				.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			en: z
				.looseObject({
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const outPayment = z.looseObject({
	id: reference.nullish(),
	slug: z.string().nullish(),
	name: z.string().nullish(),
});
const outBanks = z.looseObject({
	id: reference.nullish(),
	bank_name: z.string().nullish(),
	account_name: z.string().nullish(),
	status: z.string().nullish(),
});
const outTransaction = z.looseObject({
	id: reference.nullish(),
	customer: z
		.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			mobile: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
		})
		.nullish(),
	references: z
		.looseObject({
			reference_id: reference.nullish(),
			order_id: reference.nullish(),
			cart_id: reference.nullish(),
			transaction: numeric.nullish(),
		})
		.nullish(),
	total: z
		.looseObject({ amount: numeric.nullish(), currency: z.string().nullish() })
		.nullish(),
	payment_method: z
		.looseObject({
			payment_provider: z.string().nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			icon: z.string().nullish(),
		})
		.nullish(),
	status: z
		.looseObject({ name: z.string().nullish(), slug: z.string().nullish() })
		.nullish(),
	card: z
		.looseObject({
			brand: z.string().nullish(),
			number: z.string().nullish(),
			country: z.string().nullish(),
		})
		.nullish(),
	available_actions: z.array(z.string()).nullish(),
	created_at: outDate.nullish(),
	notes: z.string().nullish(),
});
const outSettlement = z.looseObject({
	id: reference.nullish(),
	reference_id: reference.nullish(),
	amount: numeric.nullish(),
	status: z.string().nullish(),
});
const outSettlementResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outSettlement.nullish(),
});
const outTax = z.looseObject({
	id: reference.nullish(),
	tax: numeric.nullish(),
	status: z.string().nullish(),
	country: z.string().nullish(),
});
const inTaxRequestBody = z.strictObject({
	tax: z.string(),
	country_id: identifier.optional(),
});
const outTaxResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outTax.nullish(),
});
const outCurrencies = z.looseObject({
	name: z.string().nullish(),
	code: z.string().nullish(),
	symbol: z.string().nullish(),
	status: z.string().nullish(),
});
const outAvailableCurrencies = z.looseObject({
	id: reference.nullish(),
	country_name_en: z.string().nullish(),
	country_name_ar: z.string().nullish(),
	country_code: z.string().nullish(),
	currency_code: z.string().nullish(),
	currency_name_en: z.string().nullish(),
	currency_name_ar: z.string().nullish(),
});
const outCurrenciesResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.array(outCurrencies).nullish(),
});
const outLanguages = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	rtl: z.boolean().nullish(),
	flag: z.string().nullish(),
	iso_code: z.string().nullish(),
	country_code: z.string().nullish(),
	sort_order: z.union([z.string(), z.number()]).nullish(),
});
const outLanguagesResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.array(outLanguages).nullish(),
});
const outCity = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	name_en: z.string().nullish(),
	country_id: reference.nullish(),
});
const outDNS = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	content: z.string().nullish(),
	priority: numeric.nullish(),
});
const inDNSRecordRequestBody = z.strictObject({
	type: z.enum(['A', 'AAAA', 'CNAME', 'SPF', 'TXT', 'MX']),
	name: z.string(),
	value: z.string(),
	priority: z.number().int().optional(),
});
const outDNSRecordResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outDNS.nullish(),
});
const inExportTemplateRequestBody = z.strictObject({
	name: z.string(),
	entity: z.enum(['orders', 'products']),
	columns: z.array(z.string()),
});
const outTemplatesResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z.looseObject({ message: z.string().nullish() }).nullish(),
});
const outWebhook = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	event: z.string().nullish(),
	type: z.string().nullish(),
	url: z.string().nullish(),
	version: numeric.nullish(),
	rule: z.string().nullish(),
	headers: z
		.looseObject({
			Authorization: z.string().nullish(),
			'Accept-Language': z.string().nullish(),
		})
		.nullish(),
});
const outEvents = z.looseObject({
	id: reference.nullish(),
	label: z.string().nullish(),
	event: z.string().nullish(),
});
const inPutProductRequestBody = z.strictObject({
	name: z.string().optional(),
	price: z.number().optional(),
	status: z.enum(['sale', 'out', 'hidden', 'deleted']).optional(),
	quantity: z.number().optional(),
	booking_details: z
		.strictObject({
			location: z.string().optional(),
			type: z.enum(['date_time', 'date']).optional(),
			session_duration: z.number().optional(),
			session_gap: z.number().optional(),
			session_count: z.number().optional(),
			time_strict_value: z.number().optional(),
			time_strict_type: z.enum(['minutes', 'hours', 'days']).optional(),
			availabilities: z
				.array(
					z.strictObject({
						day: z
							.enum([
								'sunday',
								'monday',
								'tuesday',
								'wednesday',
								'thursday',
								'friday',
								'saturday',
							])
							.optional(),
						is_available: z.boolean().optional(),
						times: z
							.array(
								z.strictObject({
									from: z.string().optional(),
									to: z.string().optional(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			overrides: z
				.array(
					z.strictObject({
						day: z.string().optional(),
						date: z.string().optional(),
					}),
				)
				.optional(),
			sessions_count: z.number().optional(),
		})
		.optional(),
	unlimited_quantity: z.boolean().optional(),
	description: z.string().optional(),
	categories: z.array(z.number()).optional(),
	min_amount_donating: z.number().optional(),
	max_amount_donating: z.number().optional(),
	sale_price: z.number().optional(),
	cost_price: z.number().optional(),
	sale_end: z.string().optional(),
	sale_start: z.string().optional(),
	require_shipping: z.boolean().optional(),
	maximum_quantity_per_order: z.number().optional(),
	weight: z.number().optional(),
	weight_type: z.enum(['kg', 'g', 'lb', 'oz']).optional(),
	sku: z.string().optional(),
	mpn: z.string().optional(),
	gtin: z.string().optional(),
	calories: z.string().optional(),
	with_tax: z.boolean().optional(),
	tax_reason_code: z
		.enum([
			'VATEX-SA-29',
			'VATEX-SA-29-7',
			'VATEX-SA-30',
			'VATEX-SA-32',
			'VATEX-SA-33',
			'VATEX-SA-34-1',
			'VATEX-SA-34-2',
			'VATEX-SA-34-3',
			'VATEX-SA-34-4',
			'VATEX-SA-34-5',
			'VATEX-SA-35',
			'VATEX-SA-36',
			'VATEX-SA-EDU',
			'VATEX-SA-HEA',
			'VATEX-SA-MLTRY',
		])
		.optional(),
	hide_quantity: z.boolean().optional(),
	show_in_web: z.boolean().optional(),
	channels: z.array(z.enum(['app', 'web'])).optional(),
	enable_upload_image: z.boolean().optional(),
	enable_note: z.boolean().optional(),
	pinned: z.boolean().optional(),
	active_advance: z.boolean().optional(),
	subtitle: z.string().optional(),
	promotion_title: z.string().optional(),
	promotion_subtitle: z.string().optional(),
	metadata_title: z.string().optional(),
	metadata_description: z.string().optional(),
	metadata_url: z.string().optional(),
	scoped_prices: z
		.strictObject({
			scope_id: identifier.optional(),
			price: z.number().optional(),
			cost_price: z.number().optional(),
			sale_price: z.number().optional(),
			sale_end: z.string().optional(),
			sale_start: z.string().optional(),
		})
		.optional(),
	brand_id: identifier.optional(),
	tags: z.array(z.number()).optional(),
});
const outSeoResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: z
		.looseObject({
			title: z.string().nullish(),
			keywords: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
			friendly_urls_status: z.boolean().nullish(),
			refersh_sitemap: z.string().nullish(),
		})
		.nullish(),
});
const outWebhookResponseBody = z.looseObject({
	status: numeric.nullish(),
	success: z.boolean().nullish(),
	data: outWebhook.nullish(),
});

export const sallaEndpointInputSchemas = {
	'store.get': z.strictObject({}),
	'store.getUser': z.strictObject({}),
	'employees.list': z.strictObject({ page: z.number().int().optional() }),
	'scopes.list': z.strictObject({ page: z.number().int().optional() }),
	'scopes.get': z.strictObject({ scope: segment }),
	'settings.list': z.strictObject({
		entity: z.enum([
			'products',
			'orders',
			'customers',
			'reports',
			'blogs',
			'mahally',
			'feedbacks',
			'shipping',
			'store',
		]),
	}),
	'settings.get': z.strictObject({ slug: segment }),
	'settings.update': z.strictObject({
		slug: segment,
		body: inSettingsRequestBody,
	}),
	'products.list': z.strictObject({
		page: z.number().int().optional(),
		keyword: z.string().optional(),
		status: z.string().optional(),
		category: z.string().optional(),
		per_page: z.number().int().optional(),
		format: z.enum(['light']).optional(),
		created_from: z.string().optional(),
		created_to: z.string().optional(),
		updated_from: z.string().optional(),
		updated_to: z.string().optional(),
	}),
	'products.get': z.strictObject({ product: segment }),
	'products.getBySku': z.strictObject({ sku: segment }),
	'products.delete': z.strictObject({ product: segment }),
	'products.deleteBySku': z.strictObject({ sku: segment }),
	'products.updateBySku': z.strictObject({
		sku: segment,
		body: z.strictObject({
			name: z.string().optional(),
			price: z.number().optional(),
			status: z.enum(['sale', 'out', 'hidden', 'deleted']).optional(),
			quantity: z.number().optional(),
			booking_details: z
				.strictObject({
					location: z.string().optional(),
					type: z.enum(['date_time', 'date']).optional(),
					session_duration: z.number().optional(),
					session_gap: z.number().optional(),
					session_count: z.number().optional(),
					time_strict_value: z.number().optional(),
					time_strict_type: z.enum(['minutes', 'hours', 'days']).optional(),
					availabilities: z
						.array(
							z.strictObject({
								day: z
									.enum([
										'sunday',
										'monday',
										'tuesday',
										'wednesday',
										'thursday',
										'friday',
										'saturday',
									])
									.optional(),
								is_available: z.boolean().optional(),
								times: z
									.array(
										z.strictObject({
											from: z.string().optional(),
											to: z.string().optional(),
										}),
									)
									.optional(),
							}),
						)
						.optional(),
					overrides: z
						.array(
							z.strictObject({
								day: z.string().optional(),
								date: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			unlimited_quantity: z.boolean().optional(),
			description: z.string().optional(),
			categories: z.array(z.number()).optional(),
			min_amount_donating: z.number().optional(),
			max_amount_donating: z.number().optional(),
			sale_price: z.number().optional(),
			cost_price: z.number().optional(),
			sale_end: z.string().optional(),
			sale_start: z.string().optional(),
			require_shipping: z.boolean().optional(),
			maximum_quantity_per_order: z.number().optional(),
			weight: z.number().optional(),
			weight_type: z.enum(['kg', 'g', 'lb', 'oz']).optional(),
			sku: z.string().optional(),
			mpn: z.string().optional(),
			gtin: z.string().optional(),
			calories: z.string().optional(),
			with_tax: z.boolean().optional(),
			tax_reason_code: z
				.enum([
					'VATEX-SA-29',
					'VATEX-SA-29-7',
					'VATEX-SA-30',
					'VATEX-SA-32',
					'VATEX-SA-33',
					'VATEX-SA-34-1',
					'VATEX-SA-34-2',
					'VATEX-SA-34-3',
					'VATEX-SA-34-4',
					'VATEX-SA-34-5',
					'VATEX-SA-35',
					'VATEX-SA-36',
					'VATEX-SA-EDU',
					'VATEX-SA-HEA',
					'VATEX-SA-MLTRY',
				])
				.optional(),
			hide_quantity: z.boolean().optional(),
			show_in_web: z.boolean().optional(),
			channels: z.array(z.enum(['app', 'web'])).optional(),
			enable_upload_image: z.boolean().optional(),
			enable_note: z.boolean().optional(),
			pinned: z.boolean().optional(),
			active_advance: z.boolean().optional(),
			subtitle: z.string().optional(),
			promotion_title: z.string().optional(),
			promotion_subtitle: z.string().optional(),
			metadata_title: z.string().optional(),
			metadata_description: z.string().optional(),
			metadata_url: z.string().optional(),
			scoped_prices: z
				.strictObject({
					scope_id: identifier.optional(),
					price: z.number().optional(),
					cost_price: z.number().optional(),
					sale_price: z.number().optional(),
					sale_end: z.string().optional(),
					sale_start: z.string().optional(),
				})
				.optional(),
			brand_id: identifier.optional(),
			tags: z.array(z.number()).optional(),
			sort: z.number().int().nullable().optional(),
		}),
	}),
	'products.setStatus': z.strictObject({
		product: segment,
		body: z.strictObject({ status: z.enum(['out', 'sale', 'hidden']) }),
	}),
	'products.setPriceBySku': z.strictObject({
		sku: segment,
		body: z.strictObject({ price: z.number() }),
	}),
	'products.setPrices': z.strictObject({
		body: z.strictObject({
			products: z.array(
				z.strictObject({
					id: identifier,
					price: z.number(),
					cost_price: z.number().optional(),
					sale_price: z.number().optional(),
					sale_end: z.string().optional(),
				}),
			),
		}),
	}),
	'products.runAction': z.strictObject({
		body: inBulkProductActionsRequestBody,
	}),
	'stock.list': z.strictObject({
		branch: z.union([z.number().int(), z.string()]).optional(),
		page: z.number().int().optional(),
	}),
	'stock.listChanges': z.strictObject({
		keyword: z.string().optional(),
		categories: z.array(z.string()).optional(),
		brands: z.array(z.string()).optional(),
		tags: z.array(z.string()).optional(),
		branch: z.array(z.union([z.string(), z.number()])).optional(),
		page: z.number().int().optional(),
	}),
	'stock.listReasons': z.strictObject({}),
	'stock.update': z.strictObject({ body: inUpdateBulkQuantityRequestBody }),
	'variants.list': z.strictObject({
		product: segment,
		page: z.number().int().optional(),
	}),
	'variants.get': z.strictObject({ variant: segment }),
	'variants.update': z.strictObject({
		variant: segment,
		body: z.strictObject({
			sku: z.string(),
			barcode: z.string(),
			price: z.number(),
			sale_price: z.number(),
			cost_price: z.number(),
			stock_quantity: z.number().int(),
			weight: z.number().int(),
			mpn: z.number().int(),
			gtin: z.number().int(),
			notify_low: z.number().int().optional(),
			quantities: z
				.array(
					z.strictObject({
						branch: z.number().int(),
						quantity: z.number().int(),
						reason_id: identifier.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'productTags.list': z.strictObject({ page: z.number().int().optional() }),
	'productTags.create': z.strictObject({ tag_name: z.string() }),
	'productOptions.get': z.strictObject({ option: segment }),
	'productOptions.create': z.strictObject({
		product: segment,
		body: inPostProductOptionRequestBody,
	}),
	'productOptions.update': z.strictObject({
		option: segment,
		body: inProductOptionRequestBody,
	}),
	'productOptions.delete': z.strictObject({ option: segment }),
	'productOptions.getValue': z.strictObject({ value: segment }),
	'productOptions.addValue': z.strictObject({
		option: segment,
		body: inProductOptionValueRequestBody,
	}),
	'productOptions.updateValue': z.strictObject({
		value: segment,
		body: inProductOptionValueRequestBody,
	}),
	'productOptions.deleteValue': z.strictObject({ value: segment }),
	'optionTemplates.list': z.strictObject({
		with: z.enum(['details']).optional(),
		page: z.number().int().optional(),
	}),
	'optionTemplates.get': z.strictObject({
		id: segment,
		with: z.enum(['details']).optional(),
	}),
	'optionTemplates.create': z.strictObject({
		with: z.enum(['details']).optional(),
		body: inProductOptionTemplateRequestBody,
	}),
	'optionTemplates.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().optional(),
			display_type: z.enum(['text', 'image', 'color']).optional(),
			translations: z
				.strictObject({
					en: z.strictObject({ name: z.string().optional() }).optional(),
					fr: z.strictObject({ name: z.string().optional() }).optional(),
				})
				.optional(),
			details: z.union([
				z.strictObject({
					id: identifier,
					name: z.string(),
					is_default: z.boolean(),
					display_value: z.string(),
					translation: z.strictObject({
						ar: z.strictObject({ name: z.string().optional() }),
						en: z.strictObject({ name: z.string().optional() }),
						fr: z.strictObject({ name: z.string().optional() }),
					}),
				}),
				z.array(z.json()),
			]),
		}),
	}),
	'optionTemplates.delete': z.strictObject({ id: segment }),
	'productMedia.addVideo': z.strictObject({
		product: segment,
		body: inProductVideoRequestBody,
	}),
	'productMedia.addVideoBySku': z.strictObject({
		sku: segment,
		body: z.strictObject({ video_url: z.string().optional() }),
	}),
	'productMedia.delete': z.strictObject({ image: segment }),
	'digital.addCodes': z.strictObject({
		product: segment,
		body: z.strictObject({ codes: z.array(z.string()) }),
	}),
	'digital.deleteFile': z.strictObject({ file: segment }),
	'categories.list': z.strictObject({
		page: z.number().int().optional(),
		keyword: z.string().optional(),
		status: z.string().optional(),
		with: z.array(z.string()).optional(),
	}),
	'categories.get': z.strictObject({
		category: segment,
		with: z.array(z.string()).optional(),
	}),
	'categories.listChildren': z.strictObject({
		category: segment,
		page: z.number().int().optional(),
	}),
	'categories.listProducts': z.strictObject({
		id: segment,
		page: z.number().int().optional(),
	}),
	'categories.search': z.strictObject({
		keyword: z.string().optional(),
		ids: z.array(z.number()).optional(),
		page: z.number().int().optional(),
	}),
	'categories.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			image: z.string().optional(),
			metadata_title: z.string().optional(),
			metadata_description: z.string().optional(),
			metadata_url: z.string().optional(),
			shows_in: z.strictObject({ app: z.string() }).optional(),
			translations: z
				.strictObject({
					en: z
						.strictObject({
							name: z.string().optional(),
							metadata: z
								.strictObject({
									title: z.string(),
									description: z.string(),
									url: z.string(),
								})
								.optional(),
							metadata_title: z.string().optional(),
							metadata_description: z.string().optional(),
							metadata_url: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			parent_id: identifier.optional(),
			sort_order: z.number().optional(),
			products: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						sort: z.number().optional(),
					}),
				)
				.optional(),
			scope_id: identifier.optional(),
			show_in: z.strictObject({ app: z.boolean().optional() }).optional(),
		}),
	}),
	'categories.update': z.strictObject({
		category: segment,
		body: z.strictObject({
			name: z.string(),
			status: z.enum(['active', 'hidden']).optional(),
			image: z.string().optional(),
			metadata_title: z.string().optional(),
			metadata_description: z.string().optional(),
			metadata_url: z.string().optional(),
			shows_in: z.strictObject({ app: z.string() }).optional(),
			translations: z
				.strictObject({
					en: z
						.strictObject({
							name: z.string().optional(),
							metadata: z
								.strictObject({
									title: z.string(),
									description: z.string(),
									url: z.string(),
								})
								.optional(),
							metadata_title: z.string().optional(),
							metadata_description: z.string().optional(),
							metadata_url: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			parent_id: identifier.optional(),
			sort_order: z.number().optional(),
			products: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						sort: z.number().optional(),
					}),
				)
				.optional(),
			scope_id: identifier.optional(),
			show_in: z.strictObject({ app: z.boolean().optional() }).optional(),
		}),
	}),
	'categories.delete': z.strictObject({ category: segment }),
	'brands.list': z.strictObject({
		keyword: z.string().optional(),
		page: z.number().int().optional(),
		with: z.enum(['translations']).optional(),
	}),
	'brands.get': z.strictObject({
		brand: segment,
		with: z.enum(['translations']).optional(),
	}),
	'brands.create': z.strictObject({ body: inBrandRquestBody }),
	'brands.update': z.strictObject({
		brand: segment,
		body: z.strictObject({
			name: z.string().optional(),
			logo: z.string().optional(),
			banner: z.string().optional(),
			description: z.string().optional(),
			metadata_title: z.string().optional(),
			metadata_description: z.string().optional(),
			metadata_url: z.string().optional(),
			translations: z
				.strictObject({
					en: z
						.strictObject({
							name: z.string().optional(),
							description: z.string().optional(),
							metadata_title: z.string().optional(),
							metadata_description: z.string().optional(),
							metadata_url: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'brands.delete': z.strictObject({ brand: segment }),
	'orders.list': z.strictObject({
		keyword: z
			.enum([
				'customer.mobile',
				'customer.name',
				'shipping_number',
				'reference_id',
				'tag_name',
			])
			.optional(),
		payment_method: z.array(z.union([z.string(), z.number()])).optional(),
		status: z.array(z.union([z.string(), z.number()])).optional(),
		from_date: z.string().optional(),
		to_date: z.string().optional(),
		country: z.number().int().optional(),
		city: z.string().optional(),
		product: z.string().optional(),
		branch: z.array(z.union([z.string(), z.number()])).optional(),
		tags: z.array(z.union([z.string(), z.number()])).optional(),
		expanded: z.boolean().optional(),
		page: z.number().int().optional(),
		reference_id: identifier.optional(),
		coupon: z.string().optional(),
		customer_id: identifier.optional(),
		shipping_app_id: z.array(z.union([z.string(), z.number()])).optional(),
		source: z.array(z.union([z.string(), z.number()])).optional(),
		sort_by: z.enum(['id', 'total', 'updated_at', 'created_at']).optional(),
		accounting_services: z.enum(['qoyod', 'daftra', 'zoho_books']).optional(),
		unread: z.boolean().optional(),
		assign_employee: z.array(z.union([z.string(), z.number()])).optional(),
		selling_channel: z
			.array(
				z.enum(['mobile', 'mobile-app', 'desktop', 'affiliate', 'mahly-app']),
			)
			.optional(),
		created_by: z.number().int().optional(),
	}),
	'orders.get': z.strictObject({
		order_id: segment,
		format: z.enum(['light']).optional(),
	}),
	'orders.create': z.strictObject({ body: inPostOrderRequestBody }),
	'orders.createDraft': z.strictObject({}),
	'orders.duplicate': z.strictObject({
		body: z.strictObject({ order_id: identifier }),
	}),
	'orders.createExternal': z.strictObject({
		body: z.strictObject({
			external_order_id: identifier,
			date: z.string().optional(),
			source: z.string().optional(),
			status_name: z.string().optional(),
			currency: z.string(),
			exchange_currency_rate: z.number().optional(),
			subtotal: z.number(),
			tax: z.strictObject({ rate: z.number().optional(), value: z.number() }),
			customer: z.strictObject({
				id: identifier.optional(),
				name: z.string().optional(),
				mobile: z.string().optional(),
				email: z.string().optional(),
				is_guest: z.boolean().optional(),
			}),
			products: z.array(
				z.strictObject({
					name: z.string().optional(),
					price: z.number(),
					cost_price: z.number().optional(),
					sku: z.string().optional(),
					weight: z.number().optional(),
					quantity: z.number().int().optional(),
					weight_type: z.string().optional(),
					require_shipping: z.boolean().optional(),
					product_type: z.string().optional(),
					mpn: z.string().optional(),
					gtin: z.string().optional(),
					product_discount: z.number().optional(),
					thumbnail: z.string().optional(),
					tax: z.strictObject({
						rate: z.number().optional(),
						value: z.number(),
					}),
					identifier_type: z.enum(['id', 'sku']).optional(),
					identifier: z.string().optional(),
					sku_price: z.number().optional(),
					options: z
						.array(
							z.strictObject({
								id: identifier,
								value: z
									.union([z.string(), z.number(), z.array(z.string())])
									.optional(),
								price: z.number().optional(),
							}),
						)
						.optional(),
				}),
			),
			discounts: z
				.strictObject({
					code: z.string(),
					amount: z.number(),
					shipping_amount: z.number(),
				})
				.optional(),
			payment: z.strictObject({
				status: z.string(),
				method: z.string(),
				gateway: z.strictObject({
					label: z.string(),
					reference_id: identifier,
				}),
				cash_on_delivery: z.strictObject({ amount: z.number() }),
			}),
			receiver: z.strictObject({
				name: z.string(),
				phone: z.string(),
				country_code: z.string(),
				email: z.string(),
				notify: z.number().int(),
			}),
			delivery_method: z.string().optional(),
			courier_id: identifier.optional(),
			shipping_cost: z.number().optional(),
			ship_to: z
				.strictObject({
					country: z.number().int(),
					city: z.number().int(),
					block: z.string().optional(),
					district: z.number().int().optional(),
					street_number: z.string().optional(),
					address: z.string().optional(),
					address_line: z.string().optional(),
					postal_code: z.string().optional(),
					geo_coordinates: z
						.strictObject({ lat: z.number(), lng: z.number() })
						.optional(),
					house_desc: z.string().optional(),
					branch_id: identifier.optional(),
				})
				.optional(),
			generate_invoice: z.boolean().optional(),
		}),
	}),
	'orders.update': z.strictObject({
		order_id: segment,
		body: z.strictObject({
			customer: z
				.strictObject({
					id: identifier.optional(),
					name: z.string().optional(),
					mobile: z.string().optional(),
					email: z.string().optional(),
				})
				.optional(),
			receiver: z
				.strictObject({
					name: z.string().optional(),
					country_code: z.string().optional(),
					phone: z.string().optional(),
					email: z.string().optional(),
					notify: z.boolean().optional(),
				})
				.optional(),
			delivery_method: z.string().optional(),
			branch_id: identifier.optional(),
			courier_id: identifier.optional(),
			ship_to: z
				.strictObject({
					country: z.number().int(),
					city: z.number().int(),
					district: z.number().int(),
					block: z.string(),
					street_number: z.string(),
					address_line: z.string(),
					postal_code: z.string(),
					short_address: z.string().optional(),
					building_number: z.string().optional(),
					additional_number: z.string().optional(),
					address: z.string().optional(),
					geo_coordinates: z.strictObject({ lat: z.number(), lng: z.number() }),
				})
				.optional(),
			payment: z
				.strictObject({
					status: z.string().optional(),
					method: z.string().optional(),
					store_bank_id: identifier.optional(),
					receipt_image_path: z.string().optional(),
					accepted_methods: z.array(z.string()).optional(),
					cash_on_delivery: z
						.strictObject({
							amount: z.number().int().optional(),
							currency: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			coupon_code: z.string().optional(),
			employees: z.array(z.number().int()).optional(),
		}),
	}),
	'orders.setStatus': z.strictObject({
		order_id: segment,
		body: z.strictObject({
			status_id: identifier.optional(),
			slug: z.string().optional(),
			note: z.string().optional(),
			restore_items: z.boolean().optional(),
			send_status_sms: z.boolean().optional(),
		}),
	}),
	'orders.runAction': z.strictObject({ body: inBulkActionsRequestBody }),
	'orders.relocateStock': z.strictObject({
		order_id: segment,
		body: inRelocateOrderStockRequestBody,
	}),
	'orders.listHistory': z.strictObject({
		order_id: segment,
		page: z.number().int().optional(),
	}),
	'orders.addNote': z.strictObject({
		order_id: segment,
		body: z.strictObject({ note: z.string() }),
	}),
	'orderItems.list': z.strictObject({ order_id: identifier }),
	'orderItems.create': z.strictObject({ body: inOrderItemRequestBody }),
	'orderItems.update': z.strictObject({
		item_id: segment,
		body: z.strictObject({
			quantity: z.number().int().optional(),
			branch_id: identifier.optional(),
			price: z.number().int().optional(),
			weight: z.number().optional(),
			weight_type: z.string().optional(),
			options: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						value: z.array(z.string()).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'orderItems.delete': z.strictObject({ item_id: segment }),
	'orderItems.attachDigital': z.strictObject({
		order_item: segment,
		body: z.strictObject({
			file_url: z.string().nullable().optional(),
			code: z.string().nullable().optional(),
		}),
	}),
	'orderStatuses.list': z.strictObject({}),
	'orderStatuses.get': z.strictObject({ status_id: segment }),
	'orderStatuses.create': z.strictObject({
		body: inPostCustomSubStatusRequestBody,
	}),
	'orderStatuses.update': z.strictObject({
		status_id: segment,
		body: inPutUpdateStatusesRequestBody,
	}),
	'orderStatuses.sort': z.strictObject({
		body: z.array(
			z.strictObject({ status_id: identifier, sort: z.number().int() }),
		),
	}),
	'orderTags.list': z.strictObject({
		search: z.string().optional(),
		order_id: identifier.optional(),
		page: z.number().int().optional(),
		per_page: z.number().int().optional(),
	}),
	'orderTags.create': z.strictObject({
		body: z.strictObject({ name: z.string() }),
	}),
	'orderTags.update': z.strictObject({
		tag_id: segment,
		body: z.strictObject({ name: z.string() }),
	}),
	'orderTags.delete': z.strictObject({ tag_id: segment }),
	'orderTags.assign': z.strictObject({
		tag_id: segment,
		body: z.strictObject({ order_id: identifier }),
	}),
	'orderTags.unassign': z.strictObject({
		tag_id: segment,
		body: z.strictObject({ order_id: identifier }),
	}),
	'orderOptions.list': z.strictObject({ page: z.number().int().optional() }),
	'orderOptions.get': z.strictObject({ id: segment }),
	'orderOptions.create': z.strictObject({ body: inOrderOptionsRequestBody }),
	'orderOptions.update': z.strictObject({ id: segment, body: inOrderOptions }),
	'orderOptions.delete': z.strictObject({ id: segment }),
	'orderAssignment.listRules': z.strictObject({}),
	'orderAssignment.createRules': z.strictObject({
		body: inOrderAutoAssignmentRequestBody,
	}),
	'orderAssignment.updateRule': z.strictObject({
		rule_id: segment,
		body: z.array(z.strictObject({ entity: z.string(), value: z.string() })),
	}),
	'orderAssignment.get': z.strictObject({ order_id: segment }),
	'invoices.list': z.strictObject({
		from_date: z.string().optional(),
		to_date: z.string().optional(),
		order_id: identifier.optional(),
		page: z.number().int().optional(),
	}),
	'invoices.get': z.strictObject({ invoice_id: segment }),
	'invoices.create': z.strictObject({ body: inInvoiceRequestBody }),
	'invoices.print': z.strictObject({ order_id: segment }),
	'invoices.send': z.strictObject({ order_id: segment }),
	'reservations.list': z.strictObject({ start: z.string(), end: z.string() }),
	'customers.list': z.strictObject({
		page: z.number().int().optional(),
		keyword: z.string().optional(),
		date_from: z.string().optional(),
		date_to: z.string().optional(),
		fields: z.array(z.string()).optional(),
	}),
	'customers.get': z.strictObject({
		customer: segment,
		fields: z.array(z.string()).optional(),
	}),
	'customers.create': z.strictObject({
		body: z.strictObject({
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			mobile: z.string().optional(),
			mobile_code_country: z.string().optional(),
			email: z.string().optional(),
			gender: z.enum(['male', 'female']).optional(),
			birthday: z.string().optional(),
		}),
	}),
	'customers.update': z.strictObject({
		customer: segment,
		body: z.strictObject({
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			mobile: z.string().optional(),
			mobile_code_country: z.string().optional(),
			email: z.string().optional(),
			gender: z.enum(['male', 'female']).optional(),
			birthday: z.string().optional(),
		}),
	}),
	'customers.delete': z.strictObject({ customer: segment }),
	'customers.ban': z.strictObject({
		customer: segment,
		body: z.strictObject({ reason: z.string() }),
	}),
	'customers.unban': z.strictObject({ customer: segment }),
	'customerGroups.list': z.strictObject({ page: z.number().int().optional() }),
	'customerGroups.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			conditions: z
				.array(
					z.strictObject({
						type: z.string().optional(),
						symbol: z.enum(['>', '<', 'between']).optional(),
						value: z.number().optional(),
						min_value: z.number().optional(),
						max_value: z.number().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'customerGroups.update': z.strictObject({
		group: segment,
		body: inCustomerGroupRequestBody,
	}),
	'customerGroups.delete': z.strictObject({ group: segment }),
	'customerGroups.addCustomers': z.strictObject({
		body: inAddCustomerGroupRequestBody,
	}),
	'customerGroups.updateDefault': z.strictObject({
		body: inUpdateDefaultGroupRequestBody,
	}),
	'loyalty.list': z.strictObject({
		customer_id: identifier,
		page: z.number().int().optional(),
	}),
	'loyalty.update': z.strictObject({
		body: z.strictObject({
			points: z.number(),
			reset_points: z.boolean().optional(),
			type: z.enum(['plus', 'minus']),
			reason: z.string(),
			channel_send: z.array(z.enum(['email', 'sms', 'mobile'])).optional(),
			customers: z.array(z.number()),
			select_all: z.boolean().optional(),
			reset_point: z.boolean().optional(),
		}),
	}),
	'wallets.deposit': z.strictObject({
		body: z.strictObject({
			customer_id: identifier,
			amount: z.number(),
			notes: z.string().optional(),
			message: z.string().optional(),
			notification_channel: z
				.array(z.enum(['email', 'sms', 'mobile']))
				.optional(),
			expiry_value: z.number().int().optional(),
			expiry_unit: z.enum(['days', 'months', 'years']).optional(),
		}),
	}),
	'wallets.withdraw': z.strictObject({
		body: z.strictObject({
			customer_id: identifier,
			amount: z.number(),
			notes: z.string().optional(),
			message: z.string().optional(),
			notification_channel: z
				.array(z.enum(['email', 'sms', 'mobile']))
				.optional(),
		}),
	}),
	'carts.listAbandoned': z.strictObject({
		page: z.number().int().optional(),
		offset: z.number().int().optional(),
		per_page: z.number().optional(),
		keyword: z.string().optional(),
	}),
	'carts.getAbandoned': z.strictObject({ cart_id: segment }),
	'coupons.list': z.strictObject({
		keyword: z.string().optional(),
		creation_date: z.array(z.union([z.string(), z.number()])).optional(),
		expiration_date: z.array(z.union([z.string(), z.number()])).optional(),
		page: z.number().int().optional(),
	}),
	'coupons.get': z.strictObject({ coupon_id: segment }),
	'coupons.listCodes': z.strictObject({
		coupon_id: identifier,
		page: z.number().int().optional(),
	}),
	'coupons.getStatistics': z.strictObject({ coupon: segment }),
	'coupons.create': z.strictObject({ body: inPostCouponRequestBody }),
	'coupons.update': z.strictObject({
		coupon_id: segment,
		body: inPutCouponRequestBody,
	}),
	'coupons.delete': z.strictObject({ coupon_id: segment }),
	'specialOffers.list': z.strictObject({
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'specialOffers.get': z.strictObject({ specialoffer: segment }),
	'specialOffers.create': z.strictObject({ body: inSpecialOfferRequestBody }),
	'specialOffers.update': z.strictObject({
		specialoffer: segment,
		body: inSpecialOfferRequestBody,
	}),
	'specialOffers.setStatus': z.strictObject({
		offer: segment,
		body: z.strictObject({ status: z.string() }),
	}),
	'specialOffers.delete': z.strictObject({ specialoffer: segment }),
	'affiliates.list': z.strictObject({ page: z.number().int().optional() }),
	'affiliates.get': z.strictObject({ affiliates_id: segment }),
	'affiliates.listLinks': z.strictObject({
		affiliates_id: segment,
		page: z.number().int().optional(),
	}),
	'affiliates.create': z.strictObject({
		body: z.union([inAffiliateRequestBody, inOldAffiliateRequestBody]),
	}),
	'affiliates.update': z.strictObject({
		affiliates_id: segment,
		body: z.union([inAffiliateRequestBody, inOldAffiliateRequestBody]),
	}),
	'affiliates.delete': z.strictObject({ affiliates_id: segment }),
	'advertisements.list': z.strictObject({ page: z.number().int().optional() }),
	'advertisements.get': z.strictObject({ advertisements_id: segment }),
	'advertisements.create': z.strictObject({ body: inAdvertismentRequestBody }),
	'advertisements.update': z.strictObject({
		advertisements_id: segment,
		body: inAdvertismentRequestBody,
	}),
	'advertisements.delete': z.strictObject({ advertisements_id: segment }),
	'reviews.list': z.strictObject({
		keyword: z.string().optional(),
		type: z
			.enum(['rating', 'ask', 'shipping', 'testimonial', 'product'])
			.optional(),
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		products: z.array(z.union([z.string(), z.number()])).optional(),
		blogs: z.array(z.union([z.string(), z.number()])).optional(),
		customers: z.array(z.union([z.string(), z.number()])).optional(),
		reply: z.union([z.boolean(), z.string()]).optional(),
		stars: z.array(z.union([z.string(), z.number()])).optional(),
		publish: z.union([z.boolean(), z.string()]).optional(),
		page: z.number().int().optional(),
	}),
	'reviews.get': z.strictObject({ id: segment }),
	'reviews.setPublished': z.strictObject({
		id: segment,
		body: z.strictObject({ is_published: z.boolean().optional() }),
	}),
	'feedbacks.list': z.strictObject({
		keyword: z.string().optional(),
		type: z.string().optional(),
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		products: z.array(z.union([z.string(), z.number()])).optional(),
		blogs: z.array(z.union([z.string(), z.number()])).optional(),
		customers: z.array(z.union([z.string(), z.number()])).optional(),
		reply: z.union([z.boolean(), z.string()]).optional(),
		stars: z.array(z.union([z.string(), z.number()])).optional(),
		publish: z.union([z.boolean(), z.string()]).optional(),
		page: z.number().int().optional(),
	}),
	'feedbacks.get': z.strictObject({ feedback_id: segment }),
	'feedbacks.create': z.strictObject({
		body: z.strictObject({
			type: z.enum([
				'testimonial',
				'rating',
				'store',
				'ask',
				'page',
				'shipping',
			]),
			order_id: identifier.optional(),
			customer_id: identifier,
			page_id: identifier.optional(),
			shipping_company_id: identifier.optional(),
			product_id: identifier.optional(),
			content: z.string().nullable().optional(),
			rating: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				])
				.optional(),
			images: z.array(z.string()).optional(),
		}),
	}),
	'feedbacks.setPublished': z.strictObject({
		feedback_id: segment,
		body: z.strictObject({ is_published: z.boolean().optional() }),
	}),
	'feedbacks.reply': z.strictObject({
		feedback_id: segment,
		body: z.strictObject({ comment: z.string() }),
	}),
	'feedbacks.updateReply': z.strictObject({
		feedback_reply_id: segment,
		body: z.strictObject({ comment: z.string() }),
	}),
	'branches.list': z.strictObject({
		page: z.number().int().optional(),
		is_default: z.union([z.boolean(), z.string()]).optional(),
		keyword: z.string().optional(),
		branch_code: z.string().optional(),
		with: z.enum(['translations', 'users']).optional(),
	}),
	'branches.get': z.strictObject({
		branch: segment,
		with: z.enum(['translations', 'users']).optional(),
	}),
	'branches.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			type: z.enum(['branch', 'warehouse']),
			location: z.string(),
			country_id: identifier,
			city_id: identifier,
			district_id: identifier.nullable().optional(),
			local: z.string().nullable().optional(),
			street: z.string(),
			short_address: z.string().nullable().optional(),
			address_description: z.string(),
			additional_number: z.string().nullable().optional(),
			building_number: z.number().nullable().optional(),
			postal_code: z.string().nullable().optional(),
			is_cod_available: z.boolean().optional(),
			cod_cost: z.number().nullable().optional(),
			is_default: z.boolean().nullable().optional(),
			branch_code: z.string().nullable().optional(),
			pickable: z.boolean().nullable().optional(),
			shippable: z.boolean().nullable().optional(),
			pos: z.boolean().nullable().optional(),
			external_reference: z.string().nullable().optional(),
			always_open: z.boolean().nullable().optional(),
			order_while_closed: z.boolean().nullable().optional(),
			users: z.array(z.number().int()).nullable().optional(),
			safety_stock: z.number().int().nullable().optional(),
			contacts: z.strictObject({
				phone: z.string(),
				whatsapp: z.string(),
				telephone: z.string(),
			}),
			working_hours: z.strictObject({
				sunday: z
					.strictObject({
						enabled: z.enum(['on', 'off']).optional(),
						from: z.array(z.string()).optional(),
						to: z.array(z.string()).optional(),
					})
					.optional(),
				monday: z
					.strictObject({
						enabled: z.enum(['on', 'off']).optional(),
						from: z.array(z.string()).optional(),
						to: z.array(z.string()).optional(),
					})
					.optional(),
				tuesday: z
					.strictObject({
						enabled: z.enum(['on', 'off']).optional(),
						from: z.array(z.string()).optional(),
						to: z.array(z.string()).optional(),
					})
					.optional(),
				wednesday: z
					.strictObject({
						enabled: z.enum(['on', 'off']).optional(),
						from: z.array(z.string()).optional(),
						to: z.array(z.string()).optional(),
					})
					.optional(),
				thursday: z
					.strictObject({
						enabled: z.enum(['on', 'off']).optional(),
						from: z.array(z.string()).optional(),
						to: z.array(z.string()).optional(),
					})
					.optional(),
				friday: z
					.strictObject({
						enabled: z.enum(['on', 'off']).optional(),
						from: z.array(z.string()).optional(),
						to: z.array(z.string()).optional(),
					})
					.optional(),
				saturday: z
					.strictObject({
						enabled: z.enum(['on', 'off']).optional(),
						from: z.array(z.string()).optional(),
						to: z.array(z.string()).optional(),
					})
					.optional(),
			}),
			preparation_time: z.string().nullable().optional(),
			preparation_time_range: z
				.strictObject({
					from: z.strictObject({
						value: z.number().int(),
						unit: z.enum(['minute', 'hour', 'day']),
					}),
					to: z.strictObject({
						value: z.number().int(),
						unit: z.enum(['minute', 'hour', 'day']),
					}),
				})
				.nullable()
				.optional(),
		}),
	}),
	'branches.update': z.strictObject({
		branch: segment,
		body: inBranchRequestBody,
	}),
	'branches.delete': z.strictObject({ branch: segment }),
	'branchAllocations.list': z.strictObject({
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'branchAllocations.get': z.strictObject({ Id: segment }),
	'branchAllocations.create': z.strictObject({
		body: inCreateAllocatedBranchesRequestBody,
	}),
	'branchAllocations.update': z.strictObject({
		Id: segment,
		body: inUpdateAllocatedBranchesRequestBody,
	}),
	'branchAllocations.delete': z.strictObject({ id: segment }),
	'branchAllocations.setStrategy': z.strictObject({
		body: inUpdateAllocationSettingsRequestBody,
	}),
	'deliveryZones.list': z.strictObject({
		branch_id: identifier.optional(),
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'deliveryZones.get': z.strictObject({ zone_id: segment }),
	'deliveryZones.create': z.strictObject({
		body: inCreateBranchDeliveryZoneRequestBody,
	}),
	'deliveryZones.update': z.strictObject({
		zone_id: segment,
		body: inUpdateBranchDeliveryZonesRequestBody,
	}),
	'deliveryZones.delete': z.strictObject({ zone_id: segment }),
	'shipments.list': z.strictObject({
		order_id: identifier.optional(),
		courier_id: identifier.optional(),
		courier_slug: z.string().optional(),
		status: z
			.enum([
				'created',
				'in_progress',
				'in_transit',
				'received_at_final_hub',
				'to_be_reattempted',
				'reattempted',
				'unable_to_deliver',
				'delivering',
				'delivered',
				'partially_delivered',
				'shipped',
				'cancelled',
				'lost',
				'damaged',
				'return_to_origin',
				'return_in_progress',
			])
			.optional(),
		shipment_type: z.string().optional(),
		payment_method: z.string().optional(),
		from_date: z.string().optional(),
		to_date: z.string().optional(),
		ship_to_country_id: z.number().int().optional(),
		ship_to_country_code: z.string().optional(),
		ship_to_city_id: z.number().int().optional(),
		ship_from_country_id: z.number().int().optional(),
		ship_from_country_code: z.string().optional(),
		ship_from_city_id: z.number().int().optional(),
		source: z.string().optional(),
		per_page: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'shipments.get': z.strictObject({ shipment_id: segment }),
	'shipments.track': z.strictObject({ shipment_id: segment }),
	'shipments.create': z.strictObject({ body: inShipmentRequestBody }),
	'shipments.update': z.strictObject({
		shipment_id: segment,
		body: inPutShipmentDetailsRequestBody,
	}),
	'shipments.cancel': z.strictObject({ shipment_id: segment }),
	'shipments.return': z.strictObject({ shipment_id: segment }),
	'shipments.requestLabel': z.strictObject({
		body: z.strictObject({ shipment_id: identifier }),
	}),
	'shippingCompanies.list': z.strictObject({}),
	'shippingCompanies.get': z.strictObject({ company_id: segment }),
	'shippingCompanies.listOptions': z.strictObject({ company_id: segment }),
	'shippingCompanies.estimateRates': z.strictObject({
		city_id: identifier,
		country_id: identifier,
		order_id: identifier.optional(),
		geocode: z.string().optional(),
		postal_code: z.string().optional(),
	}),
	'shippingCompanies.listCities': z.strictObject({
		country_id: identifier.optional(),
		page: z.number().int().optional(),
	}),
	'shippingCompanies.create': z.strictObject({
		body: z.strictObject({ name: z.string() }),
	}),
	'shippingCompanies.update': z.strictObject({
		company_id: segment,
		body: z.strictObject({ name: z.string() }),
	}),
	'shippingCompanies.updateCities': z.strictObject({
		body: z.strictObject({
			cities: z.array(
				z.strictObject({
					city_id: identifier,
					external_name: z.string(),
					is_pickup: z.boolean(),
					is_delivery: z.boolean(),
					external_region_id: identifier.nullable().optional(),
				}),
			),
		}),
	}),
	'shippingCompanies.delete': z.strictObject({ company_id: segment }),
	'shippingZones.list': z.strictObject({
		company: z.number().optional(),
		page: z.number().int().optional(),
	}),
	'shippingZones.get': z.strictObject({ zone_id: segment }),
	'shippingZones.create': z.strictObject({ body: inShippingZoneRequestBody }),
	'shippingZones.update': z.strictObject({
		zone_id: segment,
		body: inShippingZoneRequestBody,
	}),
	'shippingZones.delete': z.strictObject({ zone_id: segment }),
	'shippingRoutes.list': z.strictObject({
		name: z.string().optional(),
		page: z.number().int().optional(),
	}),
	'shippingRoutes.get': z.strictObject({ id: segment }),
	'shippingRoutes.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			type: z.enum(['normal', 'auto', 'branded']),
			status: z.number().int(),
			priority: z.number().int(),
			branded: inBrandedRoute.optional(),
			companies: z.array(
				z.strictObject({
					id: identifier,
					priority: z.number().int().optional(),
					capacity: z.number().int().optional(),
				}),
			),
			condition_match: z.enum(['all', 'any']).optional(),
			conditions: z
				.array(
					z.strictObject({
						type: z.enum([
							'cart_total',
							'cart_weight',
							'cart_quantity',
							'categories',
							'areas',
							'customer_groups',
							'schedule',
							'branches',
							'branch_count',
							'specific_products_quantity',
							'excluded',
							'allowed',
						]),
						operator: z.enum([
							'==',
							'!=',
							'>',
							'>=',
							'<',
							'<=',
							'between',
							'in',
							'not_in',
							'within_range',
						]),
						value: z.union([
							z.strictObject({
								days: z
									.array(
										z.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										]),
									)
									.optional(),
								time_from: z.string().optional(),
								time_to: z.string().optional(),
								quantity: z.union([z.string(), z.number()]).optional(),
								product_ids: z.array(identifier).optional(),
								products: z
									.array(
										z.strictObject({
											id: identifier.optional(),
											name: z.string().optional(),
											thumbnail: z.string().optional(),
										}),
									)
									.optional(),
							}),
							z.strictObject({ min: z.number().int(), max: z.number().int() }),
							z.number().int(),
							z.array(
								z.union([
									z.number().int(),
									z.record(z.string(), z.json()),
									z.string(),
								]),
							),
							z.array(z.record(z.string(), z.json())),
							z.string(),
						]),
					}),
				)
				.optional(),
			strategy: inShippingRouteStrategy,
		}),
	}),
	'shippingRoutes.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().optional(),
			type: z.enum(['normal', 'auto', 'branded']).optional(),
			status: z.union([z.number().int(), z.boolean()]).optional(),
			priority: z.number().int().optional(),
			branded: z
				.strictObject({
					name: z.string().optional(),
					description: z.string().optional(),
					logo_url: z.string().optional(),
					combinable: z.boolean().optional(),
					pricing: z
						.strictObject({
							type: z.enum(['rate', 'fixed']).optional(),
							cost: z.number().int().optional(),
							amount_per_unit: z.number().int().optional(),
							up_to_weight: z.number().int().optional(),
							per_unit: z.number().int().optional(),
						})
						.optional(),
				})
				.optional(),
			companies: z
				.array(
					z.strictObject({
						id: identifier,
						priority: z.number().int().optional(),
						capacity: z.number().int().optional(),
					}),
				)
				.optional(),
			condition_match: z.enum(['all', 'any']).optional(),
			conditions: z
				.array(
					z.strictObject({
						type: z.enum([
							'cart_total',
							'cart_weight',
							'cart_quantity',
							'categories',
							'areas',
							'customer_groups',
							'schedule',
							'branches',
							'branch_count',
							'specific_products_quantity',
							'excluded',
							'allowed',
						]),
						operator: z.enum([
							'==',
							'!=',
							'>',
							'>=',
							'<',
							'<=',
							'between',
							'in',
							'not_in',
							'within_range',
						]),
						value: z.union([
							z.strictObject({
								days: z
									.array(
										z.enum([
											'Sunday',
											'Monday',
											'Tuesday',
											'Wednesday',
											'Thursday',
											'Friday',
											'Saturday',
										]),
									)
									.optional(),
								time_from: z.string().optional(),
								time_to: z.string().optional(),
								quantity: z.union([z.string(), z.number()]).optional(),
								product_ids: z.array(identifier).optional(),
								products: z
									.array(
										z.strictObject({
											id: identifier.optional(),
											name: z.string().optional(),
											thumbnail: z.string().optional(),
										}),
									)
									.optional(),
							}),
							z.strictObject({ min: z.number().int(), max: z.number().int() }),
							z.number().int(),
							z.array(
								z.union([
									z.number().int(),
									z.record(z.string(), z.json()),
									z.string(),
								]),
							),
							z.array(z.record(z.string(), z.json())),
							z.string(),
						]),
					}),
				)
				.optional(),
			strategy: inShippingRouteStrategy.optional(),
		}),
	}),
	'shippingRoutes.updateDefault': z.strictObject({
		body: z.strictObject({
			status: z.boolean().optional(),
			companies: z
				.array(
					z.strictObject({
						id: identifier,
						priority: z.number().int().optional(),
						capacity: z.number().int().optional(),
					}),
				)
				.optional(),
			strategy: inShippingRouteStrategy.optional(),
		}),
	}),
	'shippingRoutes.delete': z.strictObject({ id: segment }),
	'deliveryPromises.list': z.strictObject({}),
	'deliveryPromises.get': z.strictObject({ id: segment }),
	'deliveryPromises.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			location: z.strictObject({
				country: z.strictObject({ id: identifier }),
				region: z.strictObject({ id: identifier }),
				cities: z.array(z.strictObject({ id: identifier })),
			}),
			delivery_time: z.strictObject({
				from: z.number().int(),
				to: z.number().int(),
				type: z.enum(['minutes', 'hours', 'days']),
			}),
			preparation_time: z.strictObject({
				from: z.number().int(),
				to: z.number().int(),
				type: z.string(),
			}),
			visible: z.strictObject({
				from: z.string(),
				to: z.string(),
				adjust_by_preparation: z.boolean(),
			}),
			working_days: z.array(z.strictObject({ value: z.number().int() })),
			holidays: z.array(
				z.strictObject({
					date: z.string().optional(),
					repeats_yearly: z.boolean().optional(),
					title: z.string().optional(),
				}),
			),
			status: z.boolean(),
		}),
	}),
	'payments.listMethods': z.strictObject({
		page: z.number().int().optional(),
		status: z.enum(['enabled']).optional(),
	}),
	'payments.listBanks': z.strictObject({
		page: z.number().int().optional(),
		status: z.string().optional(),
	}),
	'payments.getBank': z.strictObject({ bank_id: segment }),
	'transactions.list': z.strictObject({
		keyword: z.string().optional(),
		last_4_digit: z.number().int().optional(),
		payment_method: z
			.enum([
				'credit_card',
				'mada',
				'stc_pay',
				'free',
				'bank',
				'cod',
				'paypal',
				'apple_pay',
				'google_pay',
			])
			.optional(),
		status: z
			.enum([
				'initiated',
				'pending',
				'paid',
				'canceled',
				'refunded',
				'partial_refunded',
			])
			.optional(),
		amount: z.number().optional(),
		order_id: identifier.optional(),
		page: z.number().int().optional(),
	}),
	'transactions.get': z.strictObject({ transaction_id: segment }),
	'transactions.refund': z.strictObject({
		transaction_id: segment,
		body: z.strictObject({
			action: z.enum(['refund', 'void', 'reverse']).optional(),
			amount: z.number().optional(),
			currency: z.string().optional(),
		}),
	}),
	'transactions.print': z.strictObject({ transaction_id: segment }),
	'settlements.list': z.strictObject({
		reference_id: identifier.optional(),
		page: z.number().int().optional(),
	}),
	'settlements.get': z.strictObject({ id: segment }),
	'settlements.create': z.strictObject({
		body: z.strictObject({ reference_id: identifier, amount: z.number() }),
	}),
	'settlements.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			amount: z.number().optional(),
			status: z.enum(['pending', 'ready']).optional(),
		}),
	}),
	'settlements.delete': z.strictObject({ id: segment }),
	'subscriptions.updatePaymentMethod': z.strictObject({
		subscription_id: segment,
	}),
	'subscriptions.cancel': z.strictObject({ subscription_id: segment }),
	'subscriptions.charge': z.strictObject({ subscription_id: segment }),
	'taxes.list': z.strictObject({ page: z.number().int().optional() }),
	'taxes.get': z.strictObject({ tax: segment }),
	'taxes.create': z.strictObject({ body: inTaxRequestBody }),
	'taxes.update': z.strictObject({ tax: segment, body: inTaxRequestBody }),
	'taxes.delete': z.strictObject({ tax: segment }),
	'currencies.list': z.strictObject({}),
	'currencies.listAvailable': z.strictObject({}),
	'currencies.activate': z.strictObject({
		body: z.strictObject({
			currencies: z
				.array(
					z.strictObject({
						code: z.string().optional(),
						status: z.boolean().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'languages.list': z.strictObject({ page: z.number().int().optional() }),
	'languages.add': z.strictObject({
		body: z.strictObject({
			locales: z
				.array(
					z.strictObject({
						iso_code: z.string().optional(),
						sort_order: z.string().nullable().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'languages.update': z.strictObject({
		locale: segment,
		body: z.strictObject({
			status: z.boolean().optional(),
			sort_order: z.number().int().optional(),
		}),
	}),
	'countries.list': z.strictObject({ page: z.number().int().optional() }),
	'countries.get': z.strictObject({ country: segment }),
	'countries.listCities': z.strictObject({
		country: segment,
		page: z.number().int().optional(),
	}),
	'countries.listDistricts': z.strictObject({
		city: segment,
		page: z.number().int().optional(),
	}),
	'seo.get': z.strictObject({}),
	'dns.list': z.strictObject({}),
	'dns.create': z.strictObject({ body: inDNSRecordRequestBody }),
	'dns.delete': z.strictObject({ dns_id: segment }),
	'exports.listColumns': z.strictObject({
		entity: z.enum(['products', 'orders']),
	}),
	'exports.listTemplates': z.strictObject({
		entity: z.enum(['products', 'orders', 'products | customers']).optional(),
	}),
	'exports.createTemplate': z.strictObject({
		body: inExportTemplateRequestBody,
	}),
	'exports.updateTemplate': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string(),
			columns: z.array(z.union([z.string(), z.record(z.string(), z.json())])),
		}),
	}),
	'exports.deleteTemplate': z.strictObject({ template_id: segment }),
	'exports.listLogs': z.strictObject({
		event: z
			.enum([
				'product.created',
				'product.updated',
				'product.deleted',
				'product.status.changed.hidden',
				'product.status.changed.sale',
				'customer.created',
				'customer.updated',
				'customer.banned',
				'customer.unbanned',
				'customer.add.to.group',
				'customer.group.created',
				'customer.group.updated',
			])
			.optional(),
		from: z.string().optional(),
		to: z.string().optional(),
		employee: z.number().int().optional(),
	}),
	'exports.emailCustomers': z.strictObject({
		body: z.strictObject({ type: z.enum(['customers', 'customers-sample']) }),
	}),
	'exports.emailOrders': z.strictObject({
		filter_orders: z.enum(['today', 'week', 'month', 'dates']),
		template_id: identifier,
		format: z.enum(['xlsx', 'csv']),
		from_date: z.string().optional(),
		to_date: z.string().optional(),
	}),
	'exports.emailProducts': z.strictObject({
		body: z.strictObject({
			type: z.enum([
				'product-sample',
				'category-sample',
				'brand-sample',
				'brand',
				'category',
				'products',
				'quantities',
				'prices',
				'seo',
				'hs-codes',
			]),
			format: z.enum(['xlsx', 'csv']),
		}),
	}),
	'webhooks.list': z.strictObject({ page: z.number().int().optional() }),
	'webhooks.listEvents': z.strictObject({}),
	'products.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			price: z.number(),
			status: z.literal('hidden'),
			product_type: z.enum([
				'product',
				'service',
				'group_products',
				'codes',
				'digital',
				'food',
				'booking',
				'donating',
			]),
			quantity: z.number().optional(),
			booking_details: z
				.strictObject({
					location: z.string().optional(),
					type: z.enum(['date_time', 'date']).optional(),
					session_duration: z.number().optional(),
					session_gap: z.number().optional(),
					session_count: z.number().optional(),
					time_strict_value: z.number().optional(),
					time_strict_type: z.enum(['minutes', 'hours', 'days']).optional(),
					availabilities: z
						.array(
							z.strictObject({
								day: z
									.enum([
										'sunday',
										'monday',
										'tuesday',
										'wednesday',
										'thursday',
										'friday',
										'saturday',
									])
									.optional(),
								is_available: z.boolean().optional(),
								times: z
									.array(
										z.strictObject({
											from: z.string().optional(),
											to: z.string().optional(),
										}),
									)
									.optional(),
							}),
						)
						.optional(),
					overrides: z
						.array(
							z.strictObject({
								day: z
									.enum([
										'sunday',
										'monday',
										'tuesday',
										'wednesday',
										'thursday',
										'friday',
										'saturday',
									])
									.optional(),
								date: z.string().optional(),
							}),
						)
						.optional(),
					sessions_count: z.number().optional(),
				})
				.optional(),
			unlimited_quantity: z.boolean().optional(),
			description: z.string().optional(),
			categories: z.array(z.number()).optional(),
			min_amount_donating: z.number().optional(),
			max_amount_donating: z.number().optional(),
			sale_price: z.number().optional(),
			cost_price: z.number().optional(),
			sale_end: z.string().optional(),
			sale_start: z.string().optional(),
			require_shipping: z.boolean().optional(),
			maximum_quantity_per_order: z.number().optional(),
			weight: z.number().optional(),
			weight_type: z.enum(['kg', 'g', 'lb', 'oz']).optional(),
			video: z
				.strictObject({
					url: z.string().optional(),
					sort: z.number().optional(),
				})
				.optional(),
			videos: z
				.array(
					z.strictObject({
						url: z.string().optional(),
						sort: z.number().optional(),
					}),
				)
				.optional(),
			sku: z.string().optional(),
			mpn: z.string().optional(),
			gtin: z.string().optional(),
			calories: z.string().optional(),
			with_tax: z.boolean().nullable().optional(),
			tax_reason_code: z
				.enum([
					'VATEX-SA-29',
					'VATEX-SA-29-7',
					'VATEX-SA-30',
					'VATEX-SA-32',
					'VATEX-SA-33',
					'VATEX-SA-34-1',
					'VATEX-SA-34-2',
					'VATEX-SA-34-3',
					'VATEX-SA-34-4',
					'VATEX-SA-34-5',
					'VATEX-SA-35',
					'VATEX-SA-36',
					'VATEX-SA-EDU',
					'VATEX-SA-HEA',
					'VATEX-SA-MLTRY',
				])
				.optional(),
			hide_quantity: z.boolean().optional(),
			show_in_web: z.boolean().optional(),
			enable_upload_image: z.boolean().optional(),
			enable_note: z.boolean().optional(),
			pinned: z.boolean().optional(),
			active_advance: z.boolean().optional(),
			subtitle: z.string().optional(),
			promotion_title: z.string().optional(),
			promotion_subtitle: z.string().optional(),
			metadata_title: z.string().optional(),
			metadata_description: z.string().optional(),
			metadata_url: z.string().optional(),
			scoped_prices: z
				.union([
					z.strictObject({
						scope_id: identifier.optional(),
						price: z.number().optional(),
						cost_price: z.number().optional(),
						sale_price: z.number().optional(),
						sale_end: z.string().optional(),
						sale_start: z.string().optional(),
					}),
					z.array(z.json()),
				])
				.optional(),
			brand_id: identifier.optional(),
			tags: z.array(z.number()).optional(),
			consisted_products: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						quantity: z.number().optional(),
					}),
				)
				.optional(),
			images: z
				.array(
					z.strictObject({
						original: z.string(),
						thumbnail: z.string().optional(),
						alt: z.string().optional(),
						default: z.boolean().optional(),
						sort: z.number().optional(),
					}),
				)
				.optional(),
			channels: z.array(z.enum(['app', 'web'])).optional(),
			options: z.array(inProductOptionRequestBody).optional(),
			sort: z.number().int().nullable().optional(),
			branches_quantities: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'products.createAndSell': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			price: z.number(),
			status: z.enum(['sale', 'out', 'hidden', 'deleted']).optional(),
			product_type: z.enum([
				'product',
				'service',
				'group_products',
				'codes',
				'digital',
				'food',
				'booking',
				'donating',
			]),
			quantity: z.number().optional(),
			booking_details: z
				.strictObject({
					location: z.string().optional(),
					type: z.enum(['date_time', 'date']).optional(),
					session_duration: z.number().optional(),
					session_gap: z.number().optional(),
					session_count: z.number().optional(),
					time_strict_value: z.number().optional(),
					time_strict_type: z.enum(['minutes', 'hours', 'days']).optional(),
					availabilities: z
						.array(
							z.strictObject({
								day: z
									.enum([
										'sunday',
										'monday',
										'tuesday',
										'wednesday',
										'thursday',
										'friday',
										'saturday',
									])
									.optional(),
								is_available: z.boolean().optional(),
								times: z
									.array(
										z.strictObject({
											from: z.string().optional(),
											to: z.string().optional(),
										}),
									)
									.optional(),
							}),
						)
						.optional(),
					overrides: z
						.array(
							z.strictObject({
								day: z
									.enum([
										'sunday',
										'monday',
										'tuesday',
										'wednesday',
										'thursday',
										'friday',
										'saturday',
									])
									.optional(),
								date: z.string().optional(),
							}),
						)
						.optional(),
					sessions_count: z.number().optional(),
				})
				.optional(),
			unlimited_quantity: z.boolean().optional(),
			description: z.string().optional(),
			categories: z.array(z.number()).optional(),
			min_amount_donating: z.number().optional(),
			max_amount_donating: z.number().optional(),
			sale_price: z.number().optional(),
			cost_price: z.number().optional(),
			sale_end: z.string().optional(),
			sale_start: z.string().optional(),
			require_shipping: z.boolean().optional(),
			maximum_quantity_per_order: z.number().optional(),
			weight: z.number().optional(),
			weight_type: z.enum(['kg', 'g', 'lb', 'oz']).optional(),
			video: z
				.strictObject({
					url: z.string().optional(),
					sort: z.number().optional(),
				})
				.optional(),
			videos: z
				.array(
					z.strictObject({
						url: z.string().optional(),
						sort: z.number().optional(),
					}),
				)
				.optional(),
			sku: z.string().optional(),
			mpn: z.string().optional(),
			gtin: z.string().optional(),
			calories: z.string().optional(),
			with_tax: z.boolean().nullable().optional(),
			tax_reason_code: z
				.enum([
					'VATEX-SA-29',
					'VATEX-SA-29-7',
					'VATEX-SA-30',
					'VATEX-SA-32',
					'VATEX-SA-33',
					'VATEX-SA-34-1',
					'VATEX-SA-34-2',
					'VATEX-SA-34-3',
					'VATEX-SA-34-4',
					'VATEX-SA-34-5',
					'VATEX-SA-35',
					'VATEX-SA-36',
					'VATEX-SA-EDU',
					'VATEX-SA-HEA',
					'VATEX-SA-MLTRY',
				])
				.optional(),
			hide_quantity: z.boolean().optional(),
			show_in_web: z.boolean().optional(),
			enable_upload_image: z.boolean().optional(),
			enable_note: z.boolean().optional(),
			pinned: z.boolean().optional(),
			active_advance: z.boolean().optional(),
			subtitle: z.string().optional(),
			promotion_title: z.string().optional(),
			promotion_subtitle: z.string().optional(),
			metadata_title: z.string().optional(),
			metadata_description: z.string().optional(),
			metadata_url: z.string().optional(),
			scoped_prices: z
				.union([
					z.strictObject({
						scope_id: identifier.optional(),
						price: z.number().optional(),
						cost_price: z.number().optional(),
						sale_price: z.number().optional(),
						sale_end: z.string().optional(),
						sale_start: z.string().optional(),
					}),
					z.array(z.json()),
				])
				.optional(),
			brand_id: identifier.optional(),
			tags: z.array(z.number()).optional(),
			consisted_products: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						quantity: z.number().optional(),
					}),
				)
				.optional(),
			images: z
				.array(
					z.strictObject({
						original: z.string(),
						thumbnail: z.string().optional(),
						alt: z.string().optional(),
						default: z.boolean().optional(),
						sort: z.number().optional(),
					}),
				)
				.optional(),
			channels: z.array(z.enum(['app', 'web'])).optional(),
			options: z.array(inProductOptionRequestBody).optional(),
			sort: z.number().int().nullable().optional(),
			branches_quantities: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'products.update': z.strictObject({
		product: segment,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			weight: z.number().optional(),
			weight_type: z.enum(['kg', 'g', 'lb', 'oz']).optional(),
			sku: z.string().optional(),
			mpn: z.string().optional(),
			gtin: z.string().optional(),
			calories: z.string().optional(),
			subtitle: z.string().optional(),
			promotion_title: z.string().optional(),
			promotion_subtitle: z.string().optional(),
			metadata_title: z.string().optional(),
			metadata_description: z.string().optional(),
		}),
	}),
	'products.updateSale': z.strictObject({
		product: segment,
		body: inPutProductRequestBody,
	}),
	'seo.update': z.strictObject({
		body: z.strictObject({
			title: z.string().optional(),
			description: z.string().optional(),
			keywords: z.string().optional(),
		}),
	}),
	'seo.updateUrls': z.strictObject({
		body: z.strictObject({
			friendly_urls_status: z.boolean().optional(),
			refersh_sitemap: z.boolean().optional(),
		}),
	}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			event: z.string().min(1),
			url: callback,
			version: z.union([z.literal(1), z.literal(2)]).optional(),
			rule: z.string().optional(),
			security_strategy: z.enum(['signature', 'token']).optional(),
			secret: z
				.string()
				.min(1)
				.refine((v) => v !== '***', 'Enter the real value')
				.optional(),
			headers: z
				.array(
					z.strictObject({
						key: z.string(),
						value: z
							.string()
							.refine((v) => v !== '***', 'Enter the real value'),
					}),
				)
				.optional(),
		}),
	}),
	'webhooks.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string().optional(),
			url: callback.optional(),
			version: z.union([z.literal(1), z.literal(2)]).optional(),
			rule: z.string().optional(),
			security_strategy: z.enum(['signature', 'token']).optional(),
			secret: z
				.string()
				.min(1)
				.refine((v) => v !== '***', 'Enter the real value')
				.optional(),
			headers: z
				.array(
					z.strictObject({
						key: z.string(),
						value: z
							.string()
							.refine((v) => v !== '***', 'Enter the real value'),
					}),
				)
				.optional(),
		}),
	}),
	'webhooks.delete': z.strictObject({ id: identifier }),
};
export const sallaEndpointOutputSchemas = {
	'store.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			entity: z.string().nullish(),
			email: z.string().nullish(),
			avatar: z.string().nullish(),
			plan: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			verified: z.boolean().nullish(),
			currency: z.string().nullish(),
			domain: z.string().nullish(),
			description: z.string().nullish(),
			licenses: z
				.looseObject({
					tax_number: z.string().nullish(),
					cالمحمديةercial_number: z.string().nullish(),
					freelance_number: z.string().nullish(),
				})
				.nullish(),
			social: z
				.looseObject({
					telegram: z.string().nullish(),
					twitter: z.string().nullish(),
					facebook: z.string().nullish(),
					maroof: z.string().nullish(),
					youtube: z.string().nullish(),
					snapchat: z.string().nullish(),
					whatsapp: z.string().nullish(),
					appstore_link: z.string().nullish(),
					googleplay_link: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'store.getUser': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outUserInformation,
	}),
	'employees.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outEmployees),
		pagination: outPagination2.nullish(),
	}),
	'scopes.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outListStoreScopes),
		pagination: outPagination2.nullish(),
	}),
	'scopes.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outShowStoreScopesDetails,
	}),
	'settings.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outSettings),
	}),
	'settings.get': z.looseObject({ data: z.json().optional() }),
	'settings.update': outProgressActionSuccess,
	'products.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outProductDetails),
		pagination: outPagination2.nullish(),
	}),
	'products.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outProductDetails,
	}),
	'products.getBySku': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outProductDetails,
	}),
	'products.delete': outDeleteSuccess,
	'products.deleteBySku': outDeleteSuccess,
	'products.updateBySku': outProductResponseBody,
	'products.setStatus': outProgressActionSuccess,
	'products.setPriceBySku': outProductResponseBody,
	'products.setPrices': outProgressActionSuccess,
	'products.runAction': outBulkProductActionsResponseBody,
	'stock.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outProductQuantities),
		pagination: outPagination2.nullish(),
	}),
	'stock.listChanges': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outQuantityAudit),
		pagination: outPagination2.nullish(),
	}),
	'stock.listReasons': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
		),
	}),
	'stock.update': outProgressActionSuccess,
	'variants.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outProductVariant),
		pagination: outPagination2.nullish(),
	}),
	'variants.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outProductVariant,
	}),
	'variants.update': outProductVariantResponseBody,
	'productTags.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(z.union([outProductTag, z.array(z.json())])),
		pagination: outPagination2.nullish(),
		pagenation: z
			.looseObject({
				count: numeric.nullish(),
				total: numeric.nullish(),
				perPage: numeric.nullish(),
				currentPage: numeric.nullish(),
				totalPages: numeric.nullish(),
				links: z.array(z.json()).nullish(),
			})
			.nullish(),
	}),
	'productTags.create': outProductTagResponseBody,
	'productOptions.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outProductOption,
	}),
	'productOptions.create': outProductOptionResponseBody,
	'productOptions.update': outProductOptionResponseBody,
	'productOptions.delete': outDeleteSuccess,
	'productOptions.getValue': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outProductValue,
	}),
	'productOptions.addValue': outProductOptionResponseBody,
	'productOptions.updateValue': outProductValueResponseBody,
	'productOptions.deleteValue': outDeleteSuccess,
	'optionTemplates.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(z.union([outOptionsTemplate, z.array(z.json())])),
		pagination: outPagination2.nullish(),
	}),
	'optionTemplates.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.union([outOptionsTemplate, z.array(z.json())]),
	}),
	'optionTemplates.create': outProductOptionTemplateResponse,
	'optionTemplates.update': outProductOptionTemplateResponse,
	'optionTemplates.delete': outDeleteSuccess,
	'productMedia.addVideo': outProductImagesVideosResponseBody,
	'productMedia.addVideoBySku': outProductImagesVideosResponseBody,
	'productMedia.delete': outDeleteSuccess,
	'digital.addCodes': outProgressActionSuccess,
	'digital.deleteFile': outProgressActionSuccess,
	'categories.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outCategory),
		pagination: outPagination2.nullish(),
	}),
	'categories.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outCategory,
	}),
	'categories.listChildren': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				urls: z
					.looseObject({
						customer: z.string().nullish(),
						admin: z.string().nullish(),
					})
					.nullish(),
				sort_order: numeric.nullish(),
				items: z.array(z.string()).nullish(),
			}),
		),
		pagination: outPagination3.nullish(),
	}),
	'categories.listProducts': outCategoriesProductsResponseBody,
	'categories.search': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outCategory),
		pagination: outPagination2.nullish(),
	}),
	'categories.create': outCategoryResponseBody,
	'categories.update': outCategoryResponseBody,
	'categories.delete': outDeleteSuccess,
	'brands.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outBrand),
		pagination: outPagination2.nullish(),
	}),
	'brands.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outBrand,
	}),
	'brands.create': outBrandResponseBody,
	'brands.update': outBrandResponseBody,
	'brands.delete': outDeleteSuccess,
	'orders.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outListOrders),
		pagination: outPagination.nullish(),
	}),
	'orders.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outOrderDetails,
	}),
	'orders.create': outOrderResponseBody,
	'orders.createDraft': outDraftedOrderResponseBody,
	'orders.duplicate': outOrderResponseBody,
	'orders.createExternal': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				id: reference.nullish(),
				reference_id: reference.nullish(),
			})
			.nullish(),
	}),
	'orders.update': outOrderResponseBody,
	'orders.setStatus': outProgressActionSuccess,
	'orders.runAction': outBulkActionsResponseBody,
	'orders.relocateStock': outRelocateOrderStockResponseBody,
	'orders.listHistory': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outListOrderHistories),
		pagination: outPagination.nullish(),
	}),
	'orders.addNote': outPostOrderHistoriesResponseBody,
	'orderItems.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outOrderItem),
	}),
	'orderItems.create': outOrderItemResponseBody,
	'orderItems.update': outOrderItemResponseBody,
	'orderItems.delete': outDeleteSuccess,
	'orderItems.attachDigital': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({ message: z.string().nullish(), code: numeric.nullish() })
			.nullish(),
	}),
	'orderStatuses.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outListOrderStatuses),
	}),
	'orderStatuses.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outOrderStatuses,
	}),
	'orderStatuses.create': outOrderStatusesResponseBody,
	'orderStatuses.update': outOrderStatusesResponseBody,
	'orderStatuses.sort': outProgressActionSuccess,
	'orderTags.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outOrderTag),
		pagination: outPagination.nullish(),
	}),
	'orderTags.create': outOrderTagResponseBody,
	'orderTags.update': outOrderTagResponseBody,
	'orderTags.delete': outDeleteSuccess,
	'orderTags.assign': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({ message: z.string().nullish(), code: numeric.nullish() })
			.nullish(),
	}),
	'orderTags.unassign': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({ message: z.string().nullish(), code: numeric.nullish() })
			.nullish(),
	}),
	'orderOptions.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
		),
		pagination: outPagination.nullish(),
	}),
	'orderOptions.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outOrderOption,
	}),
	'orderOptions.create': outOrderOptionsDetailsResponseBody,
	'orderOptions.update': outOrderOptionsDetailsResponseBody,
	'orderOptions.delete': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				code: z.string().nullish(),
				message: z.string().nullish(),
			})
			.nullish(),
	}),
	'orderAssignment.listRules': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outOrderAutoAssignment),
	}),
	'orderAssignment.createRules': outOrderAutoAssignmentResponseBody,
	'orderAssignment.updateRule': outOrderAutoAssignmentResponseBody,
	'orderAssignment.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outOrderAssignedEmployees),
	}),
	'invoices.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outInvoice),
		pagination: outPagination2.nullish(),
	}),
	'invoices.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outInvoiceDetails,
	}),
	'invoices.create': outInvoiceResponseBody,
	'invoices.print': outPrintOrderResponseBody,
	'invoices.send': outOrdersMessageResponseBody,
	'reservations.list': z.looseObject({
		status: numeric.nullish(),
		success: z.union([z.string(), z.boolean()]).nullish(),
		data: z.array(outReservation),
	}),
	'customers.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outCustomer),
		pagination: outPagination2.nullish(),
	}),
	'customers.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outCustomer,
	}),
	'customers.create': outCustomerResponseBody,
	'customers.update': outCustomerResponseBody,
	'customers.delete': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(z.string()).nullish(),
	}),
	'customers.ban': outProgressActionSuccess,
	'customers.unban': outDeleteSuccess,
	'customerGroups.list': z.looseObject({
		status: z.union([z.string(), z.number()]).nullish(),
		success: z.union([z.string(), z.boolean()]).nullish(),
		data: z.array(outCustomerGroup),
		pagination: outPagination2.nullish(),
	}),
	'customerGroups.create': outCustomerGroupResponseBody,
	'customerGroups.update': outCustomerGroupResponseBody,
	'customerGroups.delete': outDeleteSuccess,
	'customerGroups.addCustomers': outAddCustomerToGroupCustomersResponseBody,
	'customerGroups.updateDefault': outProgressActionSuccess,
	'loyalty.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outLoyaltyPoints),
		pagination: outPagination2.nullish(),
	}),
	'loyalty.update': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({ message: z.string().nullish(), code: numeric.nullish() })
			.nullish(),
	}),
	'wallets.deposit': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				status: z.string().nullish(),
				amount: numeric.nullish(),
				date: z
					.looseObject({
						date: numeric.nullish(),
						timezone_type: numeric.nullish(),
						timezone: z.string().nullish(),
					})
					.nullish(),
				wallet: z
					.looseObject({
						id: reference.nullish(),
						balance: numeric.nullish(),
						created_at: numeric.nullish(),
					})
					.nullish(),
				notes: z.string().nullish(),
			})
			.nullish(),
	}),
	'wallets.withdraw': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				status: z.string().nullish(),
				amount: numeric.nullish(),
				date: z
					.looseObject({
						date: numeric.nullish(),
						timezone_type: numeric.nullish(),
						timezone: z.string().nullish(),
					})
					.nullish(),
				wallet: z
					.looseObject({
						id: reference.nullish(),
						balance: numeric.nullish(),
						created_at: numeric.nullish(),
					})
					.nullish(),
				notes: z.string().nullish(),
			})
			.nullish(),
	}),
	'carts.listAbandoned': z.looseObject({
		status: z.string().nullish(),
		success: z.string().nullish(),
		data: z.array(outAbandonedCart),
		pagination: outPagination2.nullish(),
	}),
	'carts.getAbandoned': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outAbandonedCartDetails,
	}),
	'coupons.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				code: z.string().nullish(),
				type: z.string().nullish(),
				status: z.string().nullish(),
				is_apply_with_offer: z.boolean().nullish(),
				amount: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				minimum_amount: z
					.union([
						z.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						}),
						z.number(),
					])
					.nullish(),
				maximum_amount: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				show_maximum_amount: z.boolean().nullish(),
				expiry_date: z.string().nullish(),
				start_date: z.string().nullish(),
				free_shipping: z.boolean().nullish(),
				usage_limit: numeric.nullish(),
				usage_limit_per_user: numeric.nullish(),
				include_product_ids: z.array(reference).nullish(),
				exclude_product_ids: z.array(reference).nullish(),
				is_sale_products_exclude: z.boolean().nullish(),
				include_category_ids: z.array(reference).nullish(),
				exclude_category_ids: z.array(reference).nullish(),
				include_customer_group_ids: z.array(reference).nullish(),
				exclude_customer_group_ids: z.array(reference).nullish(),
				exclude_brands_ids: z.array(reference).nullish(),
				exclude_shipping_ids: z.array(reference).nullish(),
				include_customer_ids: z.array(reference).nullish(),
				include_payment_methods: z.array(z.string()).nullish(),
				applied_in: z.string().nullish(),
				is_group: z.boolean().nullish(),
				group_name: z.string().nullish(),
				group_coupons_count: numeric.nullish(),
				group_coupon_suffix: z.string().nullish(),
				beneficiary_domain: z.string().nullish(),
				created_at: z
					.looseObject({
						date: z.string().nullish(),
						timezone_type: numeric.nullish(),
						timezone: z.string().nullish(),
					})
					.nullish(),
				updated_at: z
					.looseObject({
						date: z.string().nullish(),
						timezone_type: numeric.nullish(),
						timezone: z.string().nullish(),
					})
					.nullish(),
				marketing_active: z.boolean().nullish(),
				marketing_name: z.string().nullish(),
				marketing_email: z.string().nullish(),
				marketing_type: z.string().nullish(),
				marketing_amount: z
					.union([
						z.looseObject({
							amount: numeric.nullish(),
							currency: z.string().nullish(),
						}),
						z.number(),
					])
					.nullish(),
				marketing_hide_total_sales: z.boolean().nullish(),
				marketing_show_maximum_amount: z.boolean().nullish(),
				marketing_maximum_amount: numeric.nullish(),
				marketing_info: z.string().nullish(),
				marketing_visits_count: numeric.nullish(),
				marketing_url: z.string().nullish(),
				marketing_statistics_url: z.string().nullish(),
				group_coupons: z
					.array(z.looseObject({ code: z.string().nullish() }))
					.nullish(),
				statistics: z
					.looseObject({
						num_of_usage: numeric.nullish(),
						num_of_customers: numeric.nullish(),
						coupon_sales: z
							.looseObject({
								amount: numeric.nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
		pagination: outPagination2.nullish(),
	}),
	'coupons.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outCoupon,
	}),
	'coupons.listCodes': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outChildCouponCodes),
		pagination: outPagination2.nullish(),
	}),
	'coupons.getStatistics': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({
			num_of_usage: numeric.nullish(),
			num_of_customers: numeric.nullish(),
			coupon_sales: z
				.looseObject({
					amount: numeric.nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'coupons.create': outCouponResponseBody,
	'coupons.update': outCouponResponseBody,
	'coupons.delete': outDeleteSuccess,
	'specialOffers.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outSpecialOffer2),
		pagination: outPagination2.nullish(),
	}),
	'specialOffers.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outSpecialOffer,
	}),
	'specialOffers.create': outSpecialOfferResponseBody,
	'specialOffers.update': outSpecialOfferResponseBody,
	'specialOffers.setStatus': outProgressActionSuccess,
	'specialOffers.delete': outDeleteSuccess,
	'affiliates.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				apply_to: z.string().nullish(),
				commission: z
					.looseObject({
						type: z.string().nullish(),
						value: numeric.nullish(),
						minimum_apply: numeric.nullish(),
					})
					.nullish(),
				discount: z
					.looseObject({ type: z.string().nullish(), value: numeric.nullish() })
					.nullish(),
				scopes: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							id: reference.nullish(),
							operation: z.string().nullish(),
							thumbnail: z.string().nullish(),
							name: z.string().nullish(),
							link: z.string().nullish(),
						}),
					)
					.nullish(),
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		pagination: outPagination2.nullish(),
	}),
	'affiliates.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			type: z.string().nullish(),
			apply_to: z.string().nullish(),
			commission: z
				.looseObject({
					type: z.string().nullish(),
					value: numeric.nullish(),
					minimum_apply: numeric.nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({ type: z.string().nullish(), value: numeric.nullish() })
				.nullish(),
			scopes: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						id: reference.nullish(),
						operation: z.string().nullish(),
						thumbnail: z.string().nullish(),
						name: z.string().nullish(),
						link: z.string().nullish(),
					}),
				)
				.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			status: z.string().nullish(),
			hide_total_stats: z.boolean().nullish(),
			statistics: outAffiliateStatistics.nullish(),
		}),
	}),
	'affiliates.listLinks': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outAffiliateLink),
		pagination: outPagination2.nullish(),
	}),
	'affiliates.create': outAffiliateResponseBody,
	'affiliates.update': outAffiliateResponseBody,
	'affiliates.delete': outDeleteSuccess,
	'advertisements.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outAdvertisement),
		pagination: outPagination2.nullish(),
	}),
	'advertisements.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outAdvertisement,
	}),
	'advertisements.create': outAdvertisementResponseBody,
	'advertisements.update': outAdvertisementResponseBody,
	'advertisements.delete': outDeleteSuccess,
	'reviews.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outReviews),
		pagination: outPagination2.nullish(),
	}),
	'reviews.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outReviews,
	}),
	'reviews.setPublished': outReviewResponseBody,
	'feedbacks.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				rating: numeric.nullish(),
				content: z.string().nullish(),
				order_id: reference.nullish(),
				reference_id: reference.nullish(),
				is_published: z.boolean().nullish(),
				created_at: z.string().nullish(),
				likes_count: numeric.nullish(),
				images: z.array(z.string()).nullish(),
				customer: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						mobile: numeric.nullish(),
						email: z.string().nullish(),
						avatar: z.string().nullish(),
						country: z.string().nullish(),
						city: z.string().nullish(),
					})
					.nullish(),
				reply: z
					.looseObject({
						id: reference.nullish(),
						content: z.string().nullish(),
					})
					.nullish(),
				shipping_company: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						thumbnail: z.string().nullish(),
					})
					.nullish(),
				product: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						thumbnail: z.string().nullish(),
					})
					.nullish(),
				page: z
					.looseObject({
						id: z.json().nullish(),
						name: z.string().nullish(),
						thumbnail: z.string().nullish(),
					})
					.nullish(),
				blog: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						thumbnail: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		pagination: z
			.looseObject({
				count: numeric.nullish(),
				total: numeric.nullish(),
				perPage: numeric.nullish(),
				currentPage: numeric.nullish(),
				totalPages: numeric.nullish(),
				links: z.looseObject({ next: z.string().nullish() }).nullish(),
			})
			.nullish(),
	}),
	'feedbacks.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			rating: numeric.nullish(),
			content: z.string().nullish(),
			order_id: reference.nullish(),
			reference_id: reference.nullish(),
			is_published: z.boolean().nullish(),
			created_at: z.string().nullish(),
			likes_count: numeric.nullish(),
			images: z.array(z.string()).nullish(),
			customer: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					mobile: numeric.nullish(),
					email: z.string().nullish(),
					avatar: z.string().nullish(),
					country: z.string().nullish(),
					city: z.string().nullish(),
				})
				.nullish(),
			reply: z
				.looseObject({ id: reference.nullish(), content: z.string().nullish() })
				.nullish(),
			shipping_company: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					thumbnail: z.string().nullish(),
				})
				.nullish(),
			product: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					thumbnail: z.string().nullish(),
				})
				.nullish(),
			page: z
				.looseObject({
					id: z.json().nullish(),
					name: z.string().nullish(),
					thumbnail: z.string().nullish(),
				})
				.nullish(),
			blog: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					thumbnail: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'feedbacks.create': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				rating: numeric.nullish(),
				content: z.string().nullish(),
				order_id: reference.nullish(),
				is_published: z.boolean().nullish(),
				created_at: z.string().nullish(),
				likes_count: numeric.nullish(),
				images: z.json().nullish(),
			})
			.nullish(),
	}),
	'feedbacks.setPublished': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				rating: numeric.nullish(),
				content: z.string().nullish(),
				order_id: reference.nullish(),
				is_published: z.boolean().nullish(),
				created_at: z.string().nullish(),
				likes_count: numeric.nullish(),
				images: z.json().nullish(),
			})
			.nullish(),
	}),
	'feedbacks.reply': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({ reply: numeric.nullish() }).nullish(),
	}),
	'feedbacks.updateReply': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({ reply: numeric.nullish() }).nullish(),
	}),
	'branches.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outBranch),
		pagination: outPagination2.nullish(),
	}),
	'branches.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outBranch,
	}),
	'branches.create': outBranchResponseBody,
	'branches.update': outBranchResponseBody,
	'branches.delete': outDeleteSuccess,
	'branchAllocations.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outAllocatedBranch),
		pagination: outPagination2.nullish(),
	}),
	'branchAllocations.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outAllocatedBranch2,
	}),
	'branchAllocations.create': outAllocatedBranchResponseBody,
	'branchAllocations.update': outAllocatedBranchResponseBody,
	'branchAllocations.delete': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outDeleteSuccess2.nullish(),
	}),
	'branchAllocations.setStrategy': outAllocationBranchSettingsResponseBody,
	'deliveryZones.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outBranchDeliveryZone),
		pagination: outPagination2.nullish(),
	}),
	'deliveryZones.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outBranchDeliveryZone,
	}),
	'deliveryZones.create': outBranchDeliveryZoneDetailsResponseBody,
	'deliveryZones.update': outBranchDeliveryZoneDetailsResponseBody,
	'deliveryZones.delete': z.looseObject({
		message: z.string().nullish(),
		code: numeric.nullish(),
	}),
	'shipments.list': z.looseObject({
		status: z.string().nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				order_id: reference.nullish(),
				order_reference_id: reference.nullish(),
				created_at: z
					.looseObject({
						date: z.string().nullish(),
						timezone_type: numeric.nullish(),
						timezone: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
				tags: z.array(outOrderTag).nullish(),
				courier_id: reference.nullish(),
				courier_name: z.string().nullish(),
				courier_logo: z.string().nullish(),
				shipping_number: z.string().nullish(),
				tracking_number: z.string().nullish(),
				pickup_id: z.union([z.json(), z.string()]).nullish(),
				trackable: z.boolean().nullish(),
				tracking_link: z.string().nullish(),
				label: z
					.looseObject({
						format: z.string().nullish(),
						url: z.string().nullish(),
					})
					.nullish(),
				payment_method: z.string().nullish(),
				source: z.string().nullish(),
				status: z.string().nullish(),
				total: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				cash_on_delivery: z
					.looseObject({
						amount: numeric.nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				is_international: z.boolean().nullish(),
				total_weight: z
					.looseObject({
						value: numeric.nullish(),
						units: z.string().nullish(),
					})
					.nullish(),
				packages: z
					.array(
						z.looseObject({
							item_id: reference.nullish(),
							external_id: reference.nullish(),
							name: z.string().nullish(),
							sku: z.string().nullish(),
							price: z
								.looseObject({
									amount: numeric.nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							quantity: numeric.nullish(),
							weight: z
								.looseObject({
									value: numeric.nullish(),
									units: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				ship_from: z
					.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						phone: z.string().nullish(),
						country: z.string().nullish(),
						city: z.string().nullish(),
						address_line: z.string().nullish(),
						street_number: z.union([z.json(), z.string()]).nullish(),
						block: z.union([z.json(), z.string()]).nullish(),
						postal_code: z.union([z.json(), z.string()]).nullish(),
						latitude: numeric.nullish(),
						longitude: numeric.nullish(),
						branch_id: reference.nullish(),
					})
					.nullish(),
				ship_to: z
					.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						phone: z.string().nullish(),
						country: z.string().nullish(),
						city: z.string().nullish(),
						address_line: z.string().nullish(),
						street_number: z.string().nullish(),
						block: z.string().nullish(),
						postal_code: z.string().nullish(),
						latitude: numeric.nullish(),
						longitude: numeric.nullish(),
					})
					.nullish(),
				meta: z
					.looseObject({
						app_id: reference.nullish(),
						policy_options: z
							.looseObject({
								shipment_content_type: z.array(z.string()).nullish(),
								packaging_type: z.array(z.string()).nullish(),
								boxes: numeric.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				billing_account: z.string().nullish(),
				pagination: z.record(z.string(), z.json()).nullish(),
			}),
		),
	}),
	'shipments.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outShipment,
	}),
	'shipments.track': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			order_id: reference.nullish(),
			order_reference_id: reference.nullish(),
			type: z.string().nullish(),
			courier_id: reference.nullish(),
			courier_name: z.string().nullish(),
			courier_logo: z.string().nullish(),
			shipping_number: z.string().nullish(),
			tracking_number: z.string().nullish(),
			pickup_id: z.json().nullish(),
			trackable: z.boolean().nullish(),
			tracking_link: z.string().nullish(),
			label: z
				.looseObject({
					format: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			history: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						note: z.string().nullish(),
						create_at: z
							.looseObject({
								date: z.string().nullish(),
								timezone_type: numeric.nullish(),
								timezone: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'shipments.create': outShipmentResponseBody,
	'shipments.update': outShipmentResponseBody,
	'shipments.cancel': outShipmentResponse,
	'shipments.return': outShipmentResponse,
	'shipments.requestLabel': outShipmentLabelResponseBody,
	'shippingCompanies.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outShippingCompany),
	}),
	'shippingCompanies.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			app_id: reference.nullish(),
			activation_type: z.string().nullish(),
			slug: z.string().nullish(),
		}),
	}),
	'shippingCompanies.listOptions': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outShippingCompanyOptions),
	}),
	'shippingCompanies.estimateRates': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outEstimateRates),
	}),
	'shippingCompanies.listCities': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outCompanyCity),
		pagination: z
			.looseObject({
				count: numeric.nullish(),
				total: numeric.nullish(),
				perPage: numeric.nullish(),
				currentPage: numeric.nullish(),
				totalPages: numeric.nullish(),
				links: z
					.union([z.array(z.string()), z.record(z.string(), z.json())])
					.nullish(),
			})
			.nullish(),
	}),
	'shippingCompanies.create': outShippingCompanyResponseBody,
	'shippingCompanies.update': outShippingCompanyResponseBody,
	'shippingCompanies.updateCities': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({ total: numeric.nullish() }).nullish(),
	}),
	'shippingCompanies.delete': outDeleteSuccess,
	'shippingZones.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.union([z.array(outShippingZone), z.record(z.string(), z.json())]),
		pagination: outPagination2.nullish(),
	}),
	'shippingZones.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outShippingZone,
	}),
	'shippingZones.create': outShippingZoneResponseBody,
	'shippingZones.update': outShippingZoneResponseBody,
	'shippingZones.delete': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.record(z.string(), z.json()).nullish(),
	}),
	'shippingRoutes.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				status: z.boolean().nullish(),
				priority: numeric.nullish(),
				strategy: z.string().nullish(),
				combinable: z.boolean().nullish(),
			}),
		),
		pagination: outPagination2.nullish(),
	}),
	'shippingRoutes.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			priority: numeric.nullish(),
			status: z.boolean().nullish(),
			type: z.string().nullish(),
			branded: outBrandedRoute.nullish(),
			companies: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						priority: numeric.nullish(),
						capacity: numeric.nullish(),
					}),
				)
				.nullish(),
			condition_match: z.string().nullish(),
			conditions: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						operator: z.string().nullish(),
						value: z
							.union([
								z.looseObject({
									days: z.array(z.string()).nullish(),
									time_from: z.string().nullish(),
									time_to: z.string().nullish(),
									quantity: z.union([z.string(), z.number()]).nullish(),
									product_ids: z.array(reference).nullish(),
									products: z
										.array(
											z.looseObject({
												id: reference.nullish(),
												name: z.string().nullish(),
												thumbnail: z.string().nullish(),
											}),
										)
										.nullish(),
								}),
								z.looseObject({
									min: numeric.nullish(),
									max: numeric.nullish(),
								}),
								numeric,
								z.array(z.union([numeric, z.record(z.string(), z.json())])),
								z.array(z.record(z.string(), z.json())),
								z.string(),
							])
							.nullish(),
					}),
				)
				.nullish(),
			strategy: outShippingRouteStrategy.nullish(),
		}),
	}),
	'shippingRoutes.create': outShippingRouteResponseBody,
	'shippingRoutes.update': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				priority: numeric.nullish(),
				status: z.boolean().nullish(),
				type: z.string().nullish(),
				branded: outBrandedRoute.nullish(),
				companies: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							priority: numeric.nullish(),
							capacity: numeric.nullish(),
						}),
					)
					.nullish(),
				condition_match: z.string().nullish(),
				conditions: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							operator: z.string().nullish(),
							value: z
								.union([
									z.looseObject({
										days: z.array(z.string()).nullish(),
										time_from: z.string().nullish(),
										time_to: z.string().nullish(),
										quantity: z.union([z.string(), z.number()]).nullish(),
										product_ids: z.array(reference).nullish(),
										products: z
											.array(
												z.looseObject({
													id: reference.nullish(),
													name: z.string().nullish(),
													thumbnail: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
									z.looseObject({
										min: numeric.nullish(),
										max: numeric.nullish(),
									}),
									numeric,
									z.array(z.union([numeric, z.record(z.string(), z.json())])),
									z.array(z.record(z.string(), z.json())),
									z.string(),
								])
								.nullish(),
						}),
					)
					.nullish(),
				strategy: outShippingRouteStrategy.nullish(),
			})
			.nullish(),
	}),
	'shippingRoutes.updateDefault': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				priority: numeric.nullish(),
				status: z.boolean().nullish(),
				type: z.string().nullish(),
				branded: outBrandedRoute.nullish(),
				companies: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							priority: numeric.nullish(),
							capacity: numeric.nullish(),
						}),
					)
					.nullish(),
				condition_match: z.string().nullish(),
				conditions: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							operator: z.string().nullish(),
							value: z
								.union([
									z.looseObject({
										days: z.array(z.string()).nullish(),
										time_from: z.string().nullish(),
										time_to: z.string().nullish(),
										quantity: z.union([z.string(), z.number()]).nullish(),
										product_ids: z.array(reference).nullish(),
										products: z
											.array(
												z.looseObject({
													id: reference.nullish(),
													name: z.string().nullish(),
													thumbnail: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
									z.looseObject({
										min: numeric.nullish(),
										max: numeric.nullish(),
									}),
									numeric,
									z.array(z.union([numeric, z.record(z.string(), z.json())])),
									z.array(z.record(z.string(), z.json())),
									z.string(),
								])
								.nullish(),
						}),
					)
					.nullish(),
				strategy: outShippingRouteStrategy.nullish(),
			})
			.nullish(),
	}),
	'shippingRoutes.delete': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outDeleteSuccess2.nullish(),
	}),
	'deliveryPromises.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outShippingDeliveryZone),
	}),
	'deliveryPromises.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outShippingDeliveryZoneDetails,
	}),
	'deliveryPromises.update': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outShippingDeliveryZoneDetails.nullish(),
	}),
	'payments.listMethods': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outPayment),
		pagination: outPagination2.nullish(),
	}),
	'payments.listBanks': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outBanks),
		pagination: outPagination2.nullish(),
	}),
	'payments.getBank': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outBanks,
	}),
	'transactions.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outTransaction),
		pagination: outPagination2.nullish(),
	}),
	'transactions.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outTransaction,
	}),
	'transactions.refund': outProgressActionSuccess,
	'transactions.print': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({ url: z.string().nullish() }).nullish(),
	}),
	'settlements.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outSettlement),
		pagination: outPagination2.nullish(),
	}),
	'settlements.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outSettlement,
	}),
	'settlements.create': outSettlementResponseBody,
	'settlements.update': outSettlementResponseBody,
	'settlements.delete': z.looseObject({
		status: z.string().nullish(),
		success: z.boolean().nullish(),
		data: z.record(z.string(), z.json()).nullish(),
	}),
	'subscriptions.updatePaymentMethod': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				code: numeric.nullish(),
				message: z.json().nullish(),
				checkout_url: z.string().nullish(),
			})
			.nullish(),
	}),
	'subscriptions.cancel': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({ code: numeric.nullish(), message: z.json().nullish() })
			.nullish(),
	}),
	'subscriptions.charge': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				code: numeric.nullish(),
				message: z.json().nullish(),
				subscription_id: reference.nullish(),
			})
			.nullish(),
	}),
	'taxes.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outTax),
		pagination: outPagination2.nullish(),
	}),
	'taxes.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outTax,
	}),
	'taxes.create': outTaxResponseBody,
	'taxes.update': outTaxResponseBody,
	'taxes.delete': outDeleteSuccess,
	'currencies.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outCurrencies),
	}),
	'currencies.listAvailable': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outAvailableCurrencies),
	}),
	'currencies.activate': outCurrenciesResponseBody,
	'languages.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outLanguages),
	}),
	'languages.add': outLanguagesResponseBody,
	'languages.update': outLanguagesResponseBody,
	'countries.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outCountry),
		pagination: outPagination2.nullish(),
	}),
	'countries.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: outCountry,
	}),
	'countries.listCities': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outCity),
		pagination: outPagination2.nullish(),
		country: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				code: z.string().nullish(),
			})
			.nullish(),
	}),
	'countries.listDistricts': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				name_en: z.string().nullish(),
			}),
		),
		city: z
			.looseObject({ id: reference.nullish(), name: z.string().nullish() })
			.nullish(),
		pagination: outPagination2.nullish(),
	}),
	'seo.get': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({
			title: z.string().nullish(),
			keywords: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
			friendly_urls_status: z.boolean().nullish(),
			refersh_sitemap: z.string().nullish(),
		}),
	}),
	'dns.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outDNS),
	}),
	'dns.create': outDNSRecordResponseBody,
	'dns.delete': outDeleteSuccess,
	'exports.listColumns': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				title: z.string().nullish(),
				name: z.string().nullish(),
				section: z.string().nullish(),
				table: z.string().nullish(),
			}),
		),
	}),
	'exports.listTemplates': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				columns: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'exports.createTemplate': outTemplatesResponseBody,
	'exports.updateTemplate': outTemplatesResponseBody,
	'exports.deleteTemplate': outTemplatesResponseBody,
	'exports.listLogs': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(
			z.looseObject({
				type: z.string().nullish(),
				user: z
					.looseObject({ id: reference.nullish(), name: z.string().nullish() })
					.nullish(),
				created_at: z.string().nullish(),
				url: z.string().nullish(),
			}),
		),
	}),
	'exports.emailCustomers': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({ message: z.string().nullish() }).nullish(),
	}),
	'exports.emailOrders': outOrdersMessageResponseBody,
	'exports.emailProducts': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.looseObject({ message: z.string().nullish() }).nullish(),
	}),
	'webhooks.list': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outWebhook),
		pagination: outPagination2.nullish(),
	}),
	'webhooks.listEvents': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z.array(outEvents),
	}),
	'products.create': outProductResponseBody,
	'products.createAndSell': outProductResponseBody,
	'products.update': outProductResponseBody,
	'products.updateSale': outProductResponseBody,
	'seo.update': outSeoResponseBody,
	'seo.updateUrls': outSeoResponseBody,
	'webhooks.create': outWebhookResponseBody,
	'webhooks.update': z.looseObject({
		status: numeric.nullish(),
		success: z.boolean().nullish(),
		data: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				event: z.string().nullish(),
				version: numeric.nullish(),
				rule: z.string().nullish(),
				url: z.string().nullish(),
				headers: z
					.looseObject({ 'Your Secret token key name': z.string().nullish() })
					.nullish(),
				type: z.string().nullish(),
				security: z
					.looseObject({
						strategy: z.string().nullish(),
						secret: z.json().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'webhooks.delete': outDeleteSuccess,
};
