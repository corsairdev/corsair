// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData16: Record<string, () => unknown> = {
	'tax.calculations.create': () => ({
		id: 'tax.calculations.create',
		method: 'POST',
		path: '/v1/tax/calculations',
		request: 'form',
		response: 'json',
		fields: [
			['currency', 'body', 'currency'],
			['customer', 'body', 'customer'],
			['customer_details', 'body', 'customer_details'],
			['expand', 'body', 'expand'],
			['line_items', 'body', 'line_items'],
			['ship_from_details', 'body', 'ship_from_details'],
			['shipping_cost', 'body', 'shipping_cost'],
			['tax_date', 'body', 'tax_date'],
		],
		input: {
			type: 'object',
			properties: {
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				customer: {
					type: 'string',
					description:
						"The ID of an existing customer to use for this calculation. If provided, the customer's address and tax IDs are copied to `customer_details`.",
					maxLength: 5000,
				},
				customer_details: {
					type: 'object',
					description:
						'Details about the customer, including address and tax IDs.',
					properties: {
						address: {
							type: 'object',
							description:
								"The customer's postal address (for example, home or business location).",
							required: ['country'],
							properties: {
								city: {
									description: 'City, district, suburb, town, or village.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								line2: {
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								postal_code: {
									description: 'ZIP or postal code.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								state: {
									description:
										'State, county, province, or region. We recommend sending [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) subdivision code value when possible.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						address_source: {
							type: 'string',
							description: 'The type of customer address provided.',
							enum: ['billing', 'shipping'],
						},
						ip_address: {
							type: 'string',
							description: "The customer's IP address (IPv4 or IPv6).",
						},
						tax_ids: {
							type: 'array',
							description:
								"The customer's tax IDs. Stripe Tax might consider a transaction with applicable tax IDs to be B2B, which might affect the tax calculation result. Stripe Tax doesn't validate tax IDs for correctness.",
							items: {
								type: 'object',
								required: ['type', 'value'],
								properties: {
									type: {
										type: 'string',
										description:
											'Type of the tax ID, one of `ad_nrt`, `ae_trn`, `al_tin`, `am_tin`, `ao_tin`, `ar_cuit`, `au_abn`, `au_acn`, `au_arn`, `au_wpn`, `aw_tin`, `az_tin`, `ba_tin`, `bb_tin`, `bd_bin`, `bf_ifu`, `bg_uic`, `bh_vat`, `bj_ifu`, `bo_tin`, `br_cnpj`, `br_cpf`, `bs_tin`, `bw_vat`, `by_tin`, `ca_bn`, `ca_gst_hst`, `ca_pst_bc`, `ca_pst_mb`, `ca_pst_sk`, `ca_qst`, `cd_nif`, `ch_uid`, `ch_vat`, `ci_vat`, `cl_tin`, `cm_niu`, `cn_tin`, `co_nit`, `cr_tin`, `cv_nif`, `cz_dic`, `de_stn`, `do_rcn`, `ec_ruc`, `eg_tin`, `es_cif`, `et_tin`, `eu_oss_vat`, `eu_vat`, `fo_vat`, `fr_siren`, `fr_siret`, `fr_spi`,...',
										enum: [
											'ad_nrt',
											'ae_trn',
											'al_tin',
											'am_tin',
											'ao_tin',
											'ar_cuit',
											'au_abn',
											'au_acn',
											'au_arn',
											'au_wpn',
											'aw_tin',
											'az_tin',
											'ba_tin',
											'bb_tin',
											'bd_bin',
											'bf_ifu',
											'bg_uic',
											'bh_vat',
											'bj_ifu',
											'bo_tin',
											'br_cnpj',
											'br_cpf',
											'bs_tin',
											'bw_vat',
											'by_tin',
											'ca_bn',
											'ca_gst_hst',
											'ca_pst_bc',
											'ca_pst_mb',
											'ca_pst_sk',
											'ca_qst',
											'cd_nif',
											'ch_uid',
											'ch_vat',
											'ci_vat',
											'cl_tin',
											'cm_niu',
											'cn_tin',
											'co_nit',
											'cr_tin',
											'cv_nif',
											'cz_dic',
											'de_stn',
											'do_rcn',
											'ec_ruc',
											'eg_tin',
											'es_cif',
											'et_tin',
											'eu_oss_vat',
											'eu_vat',
											'fo_vat',
											'fr_siren',
											'fr_siret',
											'fr_spi',
											'gb_vat',
											'ge_vat',
											'gh_tin',
											'gi_tin',
											'gn_nif',
											'hk_br',
											'hr_oib',
											'hu_tin',
											'ic_nif',
											'id_npwp',
											'il_vat',
											'in_gst',
											'is_kt',
											'is_vat',
											'it_cf',
											'jp_cn',
											'jp_rn',
											'jp_trn',
											'ke_pin',
											'kg_tin',
											'kh_tin',
											'kr_brn',
											'kz_bin',
											'la_tin',
											'li_uid',
											'li_vat',
											'lk_vat',
											'ma_vat',
											'md_cf',
											'md_vat',
											'me_pib',
											'mk_vat',
											'mr_nif',
											'mu_vat',
											'mx_rfc',
											'my_frp',
											'my_itn',
											'my_sst',
											'mz_nuit',
											'ng_tin',
											'no_vat',
											'no_voec',
											'np_pan',
											'nz_bn',
											'nz_gst',
											'om_vat',
											'pe_ruc',
											'ph_tin',
											'pl_nip',
											'pt_nif',
											'py_ruc',
											'ro_tin',
											'rs_pib',
											'ru_inn',
											'ru_kpp',
											'sa_vat',
											'sg_gst',
											'sg_uen',
											'si_tin',
											'sm_coe',
											'sn_ninea',
											'sr_fin',
											'sv_nit',
											'th_vat',
											'tj_tin',
											'tr_tin',
											'tt_bir',
											'tt_vat',
											'tw_vat',
											'tz_vat',
											'ua_vat',
											'ug_tin',
											'us_ein',
											'uy_ruc',
											'uz_tin',
											'uz_vat',
											've_rif',
											'vn_tin',
											'za_vat',
											'zm_tin',
											'zw_tin',
										],
										maxLength: 5000,
									},
									value: {
										type: 'string',
										description: 'Value of the tax ID.',
									},
								},
							},
						},
						taxability_override: {
							type: 'string',
							description:
								"Overrides the tax calculation result to allow you to not collect tax from your customer. Use this if you've manually checked your customer's tax exemptions. Prefer providing the customer's `tax_ids` where possible, which automatically determines whether `reverse_charge` applies.",
							enum: ['customer_exempt', 'none', 'reverse_charge'],
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				line_items: {
					type: 'array',
					description:
						'A list of items the customer is purchasing. You can pass up to 100 line items, or 1,000 if your account has an increased limit.',
					items: {
						type: 'object',
						required: ['amount'],
						properties: {
							amount: {
								type: 'integer',
								description:
									"A positive integer representing the line item's total price in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units). If `tax_behavior=inclusive`, then this amount includes taxes. Otherwise, taxes are calculated on top of this amount.",
							},
							metadata: {
								type: 'object',
								description:
									'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
								additionalProperties: { type: 'string' },
							},
							performance_location: {
								type: 'string',
								description:
									'A tax location ID. Depending on the [tax code](https://docs.stripe.com/tax/tax-for-tickets/reference/tax-location-performance), this is required, optional, or not supported.',
								maxLength: 5000,
							},
							product: {
								type: 'string',
								description:
									"If provided, the product's `tax_code` will be used as the line item's `tax_code`.",
								maxLength: 5000,
							},
							quantity: {
								type: 'integer',
								description:
									'The number of units of the item being purchased. Used to calculate the per-unit price from the total `amount` for the line. For example, if `amount=100` and `quantity=4`, the calculated unit price is 25.',
							},
							reference: {
								type: 'string',
								description:
									'A custom identifier for this line item, which must be unique across the line items in the calculation. The reference helps identify each line item in exported [tax reports](https://docs.stripe.com/tax/reports).',
								maxLength: 500,
							},
							tax_behavior: {
								type: 'string',
								description:
									'Specifies whether the `amount` includes taxes. Defaults to `exclusive`.',
								enum: ['exclusive', 'inclusive'],
							},
							tax_code: {
								type: 'string',
								description:
									'A [tax code](https://docs.stripe.com/tax/tax-categories) ID to use for this line item. If not provided, we will use the tax code from the provided `product` param. If neither `tax_code` nor `product` is provided, we will use the default tax code from your Tax Settings.',
							},
						},
					},
				},
				ship_from_details: {
					type: 'object',
					description:
						'Details about the address from which the goods are being shipped.',
					required: ['address'],
					properties: {
						address: {
							type: 'object',
							description:
								'The address from which the goods are being shipped from.',
							required: ['country'],
							properties: {
								city: {
									description: 'City, district, suburb, town, or village.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								line2: {
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								postal_code: {
									description: 'ZIP or postal code.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
								state: {
									description:
										'State/province as an [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) subdivision code, without country prefix, such as "NY" or "TX".',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
					},
				},
				shipping_cost: {
					type: 'object',
					description: 'Shipping cost details to be used for the calculation.',
					properties: {
						amount: {
							type: 'integer',
							description:
								'A positive integer in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units) representing the shipping charge. If `tax_behavior=inclusive`, then this amount includes taxes. Otherwise, taxes are calculated on top of this amount.',
						},
						shipping_rate: {
							type: 'string',
							description:
								"If provided, the [shipping rate](https://docs.stripe.com/api/shipping_rates/object)'s `amount`, `tax_code` and `tax_behavior` are used. If you provide a shipping rate, then you cannot pass the `amount`, `tax_code`, or `tax_behavior` parameters.",
							maxLength: 5000,
						},
						tax_behavior: {
							type: 'string',
							description:
								'Specifies whether the `amount` includes taxes. If `tax_behavior=inclusive`, then the amount includes taxes. Defaults to `exclusive`.',
							enum: ['exclusive', 'inclusive'],
						},
						tax_code: {
							type: 'string',
							description:
								'The [tax code](https://docs.stripe.com/tax/tax-categories) used to calculate tax on shipping. If not provided, the default shipping tax code from your [Tax Settings](https://dashboard.stripe.com/settings/tax) is used.',
						},
					},
				},
				tax_date: {
					type: 'integer',
					description:
						"The calculation uses the tax rules and rates that are in effect at this timestamp. You can use a date up to 31 days in the past or up to 31 days in the future. If you use a future date, Stripe doesn't guarantee that the expected tax rules and rate being used match the actual rules and rate that will be in effect on that date. We deploy tax changes before their effective date, but not within a fixed window.",
				},
			},
			required: ['currency', 'line_items'],
		},
		output: { $ref: 'tax.calculation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.calculations.get': () => ({
		id: 'tax.calculations.get',
		method: 'GET',
		path: '/v1/tax/calculations/{calculation}',
		request: 'none',
		response: 'json',
		fields: [
			['calculation', 'path', 'calculation'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				calculation: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: ['calculation'],
		},
		output: { $ref: 'tax.calculation' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.calculations.listLineItems': () => ({
		id: 'tax.calculations.listLineItems',
		method: 'GET',
		path: '/v1/tax/calculations/{calculation}/line_items',
		request: 'none',
		response: 'json',
		fields: [
			['calculation', 'path', 'calculation'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				calculation: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				ending_before: {
					type: 'string',
					maxLength: 500,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 500,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['calculation'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'tax.calculation_line_item' },
				},
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/tax/calculations/[^/]+/line_items',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.locations.create': () => ({
		id: 'tax.locations.create',
		method: 'POST',
		path: '/v1/tax/locations',
		request: 'form',
		response: 'json',
		fields: [
			['address', 'body', 'address'],
			['description', 'body', 'description'],
			['expand', 'body', 'expand'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				address: {
					type: 'object',
					description: 'The physical address of the tax location.',
					required: ['country'],
					properties: {
						city: {
							description: 'City, district, suburb, town, or village.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						country: {
							type: 'string',
							description:
								'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
							maxLength: 5000,
						},
						line1: {
							description:
								'Address line 1, such as the street, PO Box, or company name.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						line2: {
							description:
								'Address line 2, such as the apartment, suite, unit, or building.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						postal_code: {
							description: 'ZIP or postal code.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
						state: {
							description:
								'State/province as an [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) subdivision code, without country prefix, such as "NY" or "TX".',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				description: {
					type: 'string',
					description:
						'Details to identify the tax location by its venue, types of events held, or available services, such as "A spacious auditorium suitable for large concerts and events.".',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				type: {
					type: 'string',
					description:
						'The type of tax location. The only supported value is "performance".',
					enum: ['performance'],
				},
			},
			required: ['address', 'type'],
		},
		output: { $ref: 'tax.location' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.locations.get': () => ({
		id: 'tax.locations.get',
		method: 'GET',
		path: '/v1/tax/locations/{location}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['location', 'path', 'location'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				location: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['location'],
		},
		output: { $ref: 'tax.location' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.locations.list': () => ({
		id: 'tax.locations.list',
		method: 'GET',
		path: '/v1/tax/locations',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['type', 'query', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				type: {
					type: 'string',
					enum: ['performance'],
					description:
						'Type of the tax location. Currently the only option is `performance`.',
				},
			},
			required: ['type'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'tax.location' },
				},
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/tax/locations',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.registrations.create': () => ({
		id: 'tax.registrations.create',
		method: 'POST',
		path: '/v1/tax/registrations',
		request: 'form',
		response: 'json',
		fields: [
			['active_from', 'body', 'active_from'],
			['country', 'body', 'country'],
			['country_options', 'body', 'country_options'],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				active_from: {
					description:
						'Time at which the Tax Registration becomes active. It can be either `now` to indicate the current time, or a future timestamp measured in seconds since the Unix epoch.',
					anyOf: [
						{ type: 'string', enum: ['now'], maxLength: 5000 },
						{ type: 'integer', format: 'unix-time' },
					],
				},
				country: {
					type: 'string',
					description:
						'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
					maxLength: 5000,
				},
				country_options: {
					type: 'object',
					description:
						'Specific options for a registration in the specified `country`.',
					properties: {
						ae: {
							type: 'object',
							description: 'Options for the registration in AE.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						al: {
							type: 'object',
							description: 'Options for the registration in AL.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						am: {
							type: 'object',
							description: 'Options for the registration in AM.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						ao: {
							type: 'object',
							description: 'Options for the registration in AO.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						at: {
							type: 'object',
							description: 'Options for the registration in AT.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						au: {
							type: 'object',
							description: 'Options for the registration in AU.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						aw: {
							type: 'object',
							description: 'Options for the registration in AW.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						az: {
							type: 'object',
							description: 'Options for the registration in AZ.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						ba: {
							type: 'object',
							description: 'Options for the registration in BA.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						bb: {
							type: 'object',
							description: 'Options for the registration in BB.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						bd: {
							type: 'object',
							description: 'Options for the registration in BD.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						be: {
							type: 'object',
							description: 'Options for the registration in BE.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						bf: {
							type: 'object',
							description: 'Options for the registration in BF.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						bg: {
							type: 'object',
							description: 'Options for the registration in BG.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						bh: {
							type: 'object',
							description: 'Options for the registration in BH.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						bj: {
							type: 'object',
							description: 'Options for the registration in BJ.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						bs: {
							type: 'object',
							description: 'Options for the registration in BS.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						bw: {
							type: 'object',
							description: 'Options for the registration in BW.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						by: {
							type: 'object',
							description: 'Options for the registration in BY.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						ca: {
							type: 'object',
							description: 'Options for the registration in CA.',
							required: ['type'],
							properties: {
								province_standard: {
									type: 'object',
									description: 'Options for the provincial tax registration.',
									required: ['province'],
									properties: {
										province: {
											type: 'string',
											description:
												'Two-letter CA province code ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
											maxLength: 5000,
										},
									},
								},
								type: {
									type: 'string',
									description: 'Type of registration to be created in Canada.',
									enum: ['province_standard', 'simplified', 'standard'],
								},
							},
						},
						cd: {
							type: 'object',
							description: 'Options for the registration in CD.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						ch: {
							type: 'object',
							description: 'Options for the registration in CH.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						ci: {
							type: 'object',
							description: 'Options for the registration in CI.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						cl: {
							type: 'object',
							description: 'Options for the registration in CL.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						cm: {
							type: 'object',
							description: 'Options for the registration in CM.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						co: {
							type: 'object',
							description: 'Options for the registration in CO.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						cr: {
							type: 'object',
							description: 'Options for the registration in CR.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						cv: {
							type: 'object',
							description: 'Options for the registration in CV.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						cy: {
							type: 'object',
							description: 'Options for the registration in CY.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						cz: {
							type: 'object',
							description: 'Options for the registration in CZ.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						de: {
							type: 'object',
							description: 'Options for the registration in DE.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						dk: {
							type: 'object',
							description: 'Options for the registration in DK.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						ec: {
							type: 'object',
							description: 'Options for the registration in EC.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						ee: {
							type: 'object',
							description: 'Options for the registration in EE.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						eg: {
							type: 'object',
							description: 'Options for the registration in EG.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						es: {
							type: 'object',
							description: 'Options for the registration in ES.',
							required: ['type'],
							properties: {
								igic: {
									type: 'object',
									description: 'Options for the IGIC registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an IGIC registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description: 'Type of registration to be created in ES.',
									enum: [
										'igic',
										'ioss',
										'oss_non_union',
										'oss_union',
										'standard',
									],
								},
							},
						},
						et: {
							type: 'object',
							description: 'Options for the registration in ET.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						fi: {
							type: 'object',
							description: 'Options for the registration in FI.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						fr: {
							type: 'object',
							description: 'Options for the registration in FR.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						gb: {
							type: 'object',
							description: 'Options for the registration in GB.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						ge: {
							type: 'object',
							description: 'Options for the registration in GE.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						gh: {
							type: 'object',
							description: 'Options for the registration in GH.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						gn: {
							type: 'object',
							description: 'Options for the registration in GN.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						gr: {
							type: 'object',
							description: 'Options for the registration in GR.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						hr: {
							type: 'object',
							description: 'Options for the registration in HR.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						hu: {
							type: 'object',
							description: 'Options for the registration in HU.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						id: {
							type: 'object',
							description: 'Options for the registration in ID.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						ie: {
							type: 'object',
							description: 'Options for the registration in IE.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						in: {
							type: 'object',
							description: 'Options for the registration in IN.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						is: {
							type: 'object',
							description: 'Options for the registration in IS.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						it: {
							type: 'object',
							description: 'Options for the registration in IT.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						jp: {
							type: 'object',
							description: 'Options for the registration in JP.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						ke: {
							type: 'object',
							description: 'Options for the registration in KE.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						kg: {
							type: 'object',
							description: 'Options for the registration in KG.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						kh: {
							type: 'object',
							description: 'Options for the registration in KH.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						kr: {
							type: 'object',
							description: 'Options for the registration in KR.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						kz: {
							type: 'object',
							description: 'Options for the registration in KZ.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						la: {
							type: 'object',
							description: 'Options for the registration in LA.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						lk: {
							type: 'object',
							description: 'Options for the registration in LK.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						lt: {
							type: 'object',
							description: 'Options for the registration in LT.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						lu: {
							type: 'object',
							description: 'Options for the registration in LU.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						lv: {
							type: 'object',
							description: 'Options for the registration in LV.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						ma: {
							type: 'object',
							description: 'Options for the registration in MA.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						md: {
							type: 'object',
							description: 'Options for the registration in MD.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						me: {
							type: 'object',
							description: 'Options for the registration in ME.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						mk: {
							type: 'object',
							description: 'Options for the registration in MK.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						mr: {
							type: 'object',
							description: 'Options for the registration in MR.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						mt: {
							type: 'object',
							description: 'Options for the registration in MT.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						mu: {
							type: 'object',
							description: 'Options for the registration in MU.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						mx: {
							type: 'object',
							description: 'Options for the registration in MX.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						my: {
							type: 'object',
							description: 'Options for the registration in MY.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						ng: {
							type: 'object',
							description: 'Options for the registration in NG.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						nl: {
							type: 'object',
							description: 'Options for the registration in NL.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						no: {
							type: 'object',
							description: 'Options for the registration in NO.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						np: {
							type: 'object',
							description: 'Options for the registration in NP.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						nz: {
							type: 'object',
							description: 'Options for the registration in NZ.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						om: {
							type: 'object',
							description: 'Options for the registration in OM.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						pe: {
							type: 'object',
							description: 'Options for the registration in PE.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						ph: {
							type: 'object',
							description: 'Options for the registration in PH.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						pl: {
							type: 'object',
							description: 'Options for the registration in PL.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						pt: {
							type: 'object',
							description: 'Options for the registration in PT.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						ro: {
							type: 'object',
							description: 'Options for the registration in RO.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						rs: {
							type: 'object',
							description: 'Options for the registration in RS.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						ru: {
							type: 'object',
							description: 'Options for the registration in RU.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						sa: {
							type: 'object',
							description: 'Options for the registration in SA.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						se: {
							type: 'object',
							description: 'Options for the registration in SE.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						sg: {
							type: 'object',
							description: 'Options for the registration in SG.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						si: {
							type: 'object',
							description: 'Options for the registration in SI.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						sk: {
							type: 'object',
							description: 'Options for the registration in SK.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									required: ['place_of_supply_scheme'],
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an EU standard registration.',
											enum: ['inbound_goods', 'small_seller', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in an EU country.',
									enum: ['ioss', 'oss_non_union', 'oss_union', 'standard'],
								},
							},
						},
						sn: {
							type: 'object',
							description: 'Options for the registration in SN.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						sr: {
							type: 'object',
							description: 'Options for the registration in SR.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						th: {
							type: 'object',
							description: 'Options for the registration in TH.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						tj: {
							type: 'object',
							description: 'Options for the registration in TJ.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						tr: {
							type: 'object',
							description: 'Options for the registration in TR.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						tw: {
							type: 'object',
							description: 'Options for the registration in TW.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						tz: {
							type: 'object',
							description: 'Options for the registration in TZ.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						ua: {
							type: 'object',
							description: 'Options for the registration in UA.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						ug: {
							type: 'object',
							description: 'Options for the registration in UG.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						us: {
							type: 'object',
							description: 'Options for the registration in US.',
							required: ['state', 'type'],
							properties: {
								admissions_tax: {
									type: 'object',
									description: 'Options for the admission tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=admissions_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								attendance_tax: {
									type: 'object',
									description: 'Options for the attendance tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=attendance_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								entertainment_tax: {
									type: 'object',
									description:
										'Options for the entertainment tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=entertainment_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								gross_receipts_tax: {
									type: 'object',
									description:
										'Options for the gross receipts tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=gross_receipts_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								hospitality_tax: {
									type: 'object',
									description: 'Options for the hospitality tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=hospitality_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								local_amusement_tax: {
									type: 'object',
									description:
										'Options for the local amusement tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=amusement_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								local_lease_tax: {
									type: 'object',
									description: 'Options for the local lease tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A [FIPS code](https://www.census.gov/library/reference/code-lists/ansi.html) representing the local jurisdiction. Supported FIPS codes are: `14000` (Chicago).',
											maxLength: 5000,
										},
									},
								},
								luxury_tax: {
									type: 'object',
									description: 'Options for the luxury tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=luxury_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								mass_transit_parking_tax: {
									type: 'object',
									description:
										'Options for the mass transit parking tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=mass_transit_parking_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								parking_tax: {
									type: 'object',
									description: 'Options for the parking tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=parking_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								resort_tax: {
									type: 'object',
									description: 'Options for the resort tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=resort_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								state: {
									type: 'string',
									description:
										'Two-letter US state code ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
									maxLength: 5000,
								},
								state_sales_tax: {
									type: 'object',
									description: 'Options for the state sales tax registration.',
									required: ['elections'],
									properties: {
										elections: {
											type: 'array',
											description:
												'Elections for the state sales tax registration.',
											items: {
												type: 'object',
												required: ['type'],
												properties: {
													jurisdiction: {
														type: 'string',
														description:
															'A [FIPS code](https://www.census.gov/library/reference/code-lists/ansi.html) representing the local jurisdiction.',
														maxLength: 5000,
													},
													type: {
														type: 'string',
														description:
															'The type of the election for the state sales tax registration.',
														enum: [
															'local_use_tax',
															'simplified_sellers_use_tax',
															'single_local_use_tax',
														],
													},
												},
											},
										},
									},
								},
								tourism_tax: {
									type: 'object',
									description: 'Options for the tourism tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=tourism_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
								type: {
									type: 'string',
									description: 'Type of registration to be created in the US.',
									enum: [
										'admissions_tax',
										'attendance_tax',
										'digital_excise_tax',
										'entertainment_tax',
										'gross_receipts_tax',
										'hospitality_tax',
										'local_amusement_tax',
										'local_lease_tax',
										'luxury_tax',
										'mass_transit_parking_tax',
										'parking_tax',
										'resort_tax',
										'state_communications_tax',
										'state_retail_delivery_fee',
										'state_sales_tax',
										'tourism_tax',
										'utility_users_tax',
									],
								},
								utility_users_tax: {
									type: 'object',
									description:
										'Options for the utility users tax registration.',
									required: ['jurisdiction'],
									properties: {
										jurisdiction: {
											type: 'string',
											description:
												'A jurisdiction code representing the [local jurisdiction](https://docs.stripe.com/tax/registering?type=utility_users_tax#registration-types).',
											maxLength: 5000,
										},
									},
								},
							},
						},
						uy: {
							type: 'object',
							description: 'Options for the registration in UY.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						uz: {
							type: 'object',
							description: 'Options for the registration in UZ.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						vn: {
							type: 'object',
							description: 'Options for the registration in VN.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						za: {
							type: 'object',
							description: 'Options for the registration in ZA.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
						zm: {
							type: 'object',
							description: 'Options for the registration in ZM.',
							required: ['type'],
							properties: {
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['simplified'],
								},
							},
						},
						zw: {
							type: 'object',
							description: 'Options for the registration in ZW.',
							required: ['type'],
							properties: {
								standard: {
									type: 'object',
									description: 'Options for the standard registration.',
									properties: {
										place_of_supply_scheme: {
											type: 'string',
											description:
												'Place of supply scheme used in an standard registration.',
											enum: ['inbound_goods', 'standard'],
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Type of registration to be created in `country`.',
									enum: ['standard'],
								},
							},
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				expires_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'If set, the Tax Registration stops being active at this time. If not set, the Tax Registration will be active indefinitely. Timestamp measured in seconds since the Unix epoch.',
				},
			},
			required: ['active_from', 'country', 'country_options'],
		},
		output: { $ref: 'tax.registration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.registrations.get': () => ({
		id: 'tax.registrations.get',
		method: 'GET',
		path: '/v1/tax/registrations/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'tax.registration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.registrations.list': () => ({
		id: 'tax.registrations.list',
		method: 'GET',
		path: '/v1/tax/registrations',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['active', 'all', 'expired', 'scheduled'],
					description: 'The status of the Tax Registration.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'tax.registration' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/tax/registrations',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.registrations.update': () => ({
		id: 'tax.registrations.update',
		method: 'POST',
		path: '/v1/tax/registrations/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['active_from', 'body', 'active_from'],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active_from: {
					description:
						'Time at which the registration becomes active. It can be either `now` to indicate the current time, or a timestamp measured in seconds since the Unix epoch.',
					anyOf: [
						{ type: 'string', enum: ['now'], maxLength: 5000 },
						{ type: 'integer', format: 'unix-time' },
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				expires_at: {
					description:
						'If set, the registration stops being active at this time. If not set, the registration will be active indefinitely. It can be either `now` to indicate the current time, or a timestamp measured in seconds since the Unix epoch.',
					anyOf: [
						{ type: 'string', enum: ['now'], maxLength: 5000 },
						{ type: 'integer', format: 'unix-time' },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['id'],
		},
		output: { $ref: 'tax.registration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.settings.get': () => ({
		id: 'tax.settings.get',
		method: 'GET',
		path: '/v1/tax/settings',
		request: 'none',
		response: 'json',
		fields: [['expand', 'query', 'expand']],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: [],
		},
		output: { $ref: 'tax.settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.settings.update': () => ({
		id: 'tax.settings.update',
		method: 'POST',
		path: '/v1/tax/settings',
		request: 'form',
		response: 'json',
		fields: [
			['defaults', 'body', 'defaults'],
			['expand', 'body', 'expand'],
			['head_office', 'body', 'head_office'],
		],
		input: {
			type: 'object',
			properties: {
				defaults: {
					type: 'object',
					description:
						'Default configuration to be used on Stripe Tax calculations.',
					properties: {
						tax_behavior: {
							type: 'string',
							description:
								"Specifies the default [tax behavior](https://stripe.com/docs/tax/products-prices-tax-categories-tax-behavior#tax-behavior) to be used when the item's price has unspecified tax behavior. One of inclusive, exclusive, or inferred_by_currency. Once specified, it cannot be changed back to null.",
							enum: ['exclusive', 'inclusive', 'inferred_by_currency'],
						},
						tax_code: {
							type: 'string',
							description:
								'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				head_office: {
					type: 'object',
					description: 'The place where your business is located.',
					required: ['address'],
					properties: {
						address: {
							type: 'object',
							description: 'The location of the business for tax purposes.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 5000,
								},
								country: {
									type: 'string',
									description:
										'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
									maxLength: 5000,
								},
								line1: {
									type: 'string',
									description:
										'Address line 1, such as the street, PO Box, or company name.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'ZIP or postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description:
										'State/province as an [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) subdivision code, without country prefix, such as "NY" or "TX".',
									maxLength: 5000,
								},
							},
						},
					},
				},
			},
			required: [],
		},
		output: { $ref: 'tax.settings' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.transactions.createFromCalculation': () => ({
		id: 'tax.transactions.createFromCalculation',
		method: 'POST',
		path: '/v1/tax/transactions/create_from_calculation',
		request: 'form',
		response: 'json',
		fields: [
			['calculation', 'body', 'calculation'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['posted_at', 'body', 'posted_at'],
			['reference', 'body', 'reference'],
		],
		input: {
			type: 'object',
			properties: {
				calculation: {
					type: 'string',
					description:
						'Tax Calculation ID to be used as input when creating the transaction.',
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				posted_at: {
					type: 'integer',
					format: 'unix-time',
					description:
						'The Unix timestamp representing when the tax liability is assumed or reduced, which determines the liability posting period and handling in tax liability reports. The timestamp must fall within the `tax_date` and the current time, unless the `tax_date` is scheduled in advance. Defaults to the current time.',
				},
				reference: {
					type: 'string',
					description:
						"A custom order or sale identifier, such as 'myOrder_123'. Must be unique across all transactions, including reversals.",
					maxLength: 500,
				},
			},
			required: ['calculation', 'reference'],
		},
		output: { $ref: 'tax.transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.transactions.createReversal': () => ({
		id: 'tax.transactions.createReversal',
		method: 'POST',
		path: '/v1/tax/transactions/create_reversal',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['flat_amount', 'body', 'flat_amount'],
			['line_items', 'body', 'line_items'],
			['metadata', 'body', 'metadata'],
			['mode', 'body', 'mode'],
			['original_transaction', 'body', 'original_transaction'],
			['reference', 'body', 'reference'],
			['shipping_cost', 'body', 'shipping_cost'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				flat_amount: {
					type: 'integer',
					description:
						'A flat amount to reverse across the entire transaction, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units) in negative. This value represents the total amount to refund from the transaction, including taxes.',
				},
				line_items: {
					type: 'array',
					description: 'The line item amounts to reverse.',
					items: {
						type: 'object',
						required: [
							'amount',
							'amount_tax',
							'original_line_item',
							'reference',
						],
						properties: {
							amount: {
								type: 'integer',
								description:
									'The amount to reverse, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units) in negative.',
							},
							amount_tax: {
								type: 'integer',
								description:
									'The amount of tax to reverse, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units) in negative.',
							},
							metadata: {
								type: 'object',
								description:
									'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
								additionalProperties: { type: 'string' },
							},
							original_line_item: {
								type: 'string',
								description:
									'The `id` of the line item to reverse in the original transaction.',
								maxLength: 5000,
							},
							quantity: {
								type: 'integer',
								description:
									'The quantity reversed. Appears in [tax exports](https://docs.stripe.com/tax/reports), but does not affect the amount of tax reversed.',
							},
							reference: {
								type: 'string',
								description:
									"A custom identifier for this line item in the reversal transaction, such as 'L1-refund'.",
								maxLength: 500,
							},
						},
					},
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				mode: {
					type: 'string',
					description:
						'If `partial`, the provided line item or shipping cost amounts are reversed. If `full`, the original transaction is fully reversed.',
					enum: ['full', 'partial'],
				},
				original_transaction: {
					type: 'string',
					description:
						'The ID of the Transaction to partially or fully reverse.',
					maxLength: 5000,
				},
				reference: {
					type: 'string',
					description:
						'A custom identifier for this reversal, such as `myOrder_123-refund_1`, which must be unique across all transactions. The reference helps identify this reversal transaction in exported [tax reports](https://docs.stripe.com/tax/reports).',
					maxLength: 500,
				},
				shipping_cost: {
					type: 'object',
					description: 'The shipping cost to reverse.',
					required: ['amount', 'amount_tax'],
					properties: {
						amount: {
							type: 'integer',
							description:
								'The amount to reverse, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units) in negative.',
						},
						amount_tax: {
							type: 'integer',
							description:
								'The amount of tax to reverse, in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units) in negative.',
						},
					},
				},
			},
			required: ['mode', 'original_transaction', 'reference'],
		},
		output: { $ref: 'tax.transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.transactions.get': () => ({
		id: 'tax.transactions.get',
		method: 'GET',
		path: '/v1/tax/transactions/{transaction}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['transaction', 'path', 'transaction'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				transaction: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['transaction'],
		},
		output: { $ref: 'tax.transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'tax.transactions.listLineItems': () => ({
		id: 'tax.transactions.listLineItems',
		method: 'GET',
		path: '/v1/tax/transactions/{transaction}/line_items',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['transaction', 'path', 'transaction'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 500,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 500,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				transaction: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['transaction'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'tax.transaction_line_item' },
				},
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/tax/transactions/[^/]+/line_items',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'taxCodes.get': () => ({
		id: 'taxCodes.get',
		method: 'GET',
		path: '/v1/tax_codes/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'tax_code' },
		empty: false,
		bodyAlternatives: [],
	}),
	'taxCodes.list': () => ({
		id: 'taxCodes.list',
		method: 'GET',
		path: '/v1/tax_codes',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'tax_code' },
				},
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'taxIds.create': () => ({
		id: 'taxIds.create',
		method: 'POST',
		path: '/v1/tax_ids',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['owner', 'body', 'owner'],
			['type', 'body', 'type'],
			['value', 'body', 'value'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				owner: {
					type: 'object',
					description:
						'The account or customer the tax ID belongs to. Defaults to `owner[type]=self`.',
					required: ['type'],
					properties: {
						account: {
							type: 'string',
							description:
								'Connected Account the tax ID belongs to. Required when `type=account`',
						},
						customer: {
							type: 'string',
							description:
								'Customer the tax ID belongs to. Required when `type=customer`',
							maxLength: 5000,
						},
						customer_account: {
							type: 'string',
							description:
								'ID of the Account representing the customer that the tax ID belongs to. Can be used in place of `customer` when `type=customer`',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description: 'Type of owner referenced.',
							enum: ['account', 'application', 'customer', 'self'],
						},
					},
				},
				type: {
					type: 'string',
					description:
						'Type of the tax ID, one of `ad_nrt`, `ae_trn`, `al_tin`, `am_tin`, `ao_tin`, `ar_cuit`, `au_abn`, `au_acn`, `au_arn`, `au_wpn`, `aw_tin`, `az_tin`, `ba_tin`, `bb_tin`, `bd_bin`, `bf_ifu`, `bg_uic`, `bh_vat`, `bj_ifu`, `bo_tin`, `br_cnpj`, `br_cpf`, `bs_tin`, `bw_vat`, `by_tin`, `ca_bn`, `ca_gst_hst`, `ca_pst_bc`, `ca_pst_mb`, `ca_pst_sk`, `ca_qst`, `cd_nif`, `ch_uid`, `ch_vat`, `ci_vat`, `cl_tin`, `cm_niu`, `cn_tin`, `co_nit`, `cr_tin`, `cv_nif`, `cz_dic`, `de_stn`, `do_rcn`, `ec_ruc`, `eg_tin`, `es_cif`, `et_tin`, `eu_oss_vat`, `eu_vat`, `fo_vat`, `fr_siren`, `fr_siret`, `fr_spi`,...',
					enum: [
						'ad_nrt',
						'ae_trn',
						'al_tin',
						'am_tin',
						'ao_tin',
						'ar_cuit',
						'au_abn',
						'au_acn',
						'au_arn',
						'au_wpn',
						'aw_tin',
						'az_tin',
						'ba_tin',
						'bb_tin',
						'bd_bin',
						'bf_ifu',
						'bg_uic',
						'bh_vat',
						'bj_ifu',
						'bo_tin',
						'br_cnpj',
						'br_cpf',
						'bs_tin',
						'bw_vat',
						'by_tin',
						'ca_bn',
						'ca_gst_hst',
						'ca_pst_bc',
						'ca_pst_mb',
						'ca_pst_sk',
						'ca_qst',
						'cd_nif',
						'ch_uid',
						'ch_vat',
						'ci_vat',
						'cl_tin',
						'cm_niu',
						'cn_tin',
						'co_nit',
						'cr_tin',
						'cv_nif',
						'cz_dic',
						'de_stn',
						'do_rcn',
						'ec_ruc',
						'eg_tin',
						'es_cif',
						'et_tin',
						'eu_oss_vat',
						'eu_vat',
						'fo_vat',
						'fr_siren',
						'fr_siret',
						'fr_spi',
						'gb_vat',
						'ge_vat',
						'gh_tin',
						'gi_tin',
						'gn_nif',
						'hk_br',
						'hr_oib',
						'hu_tin',
						'ic_nif',
						'id_npwp',
						'il_vat',
						'in_gst',
						'is_kt',
						'is_vat',
						'it_cf',
						'jp_cn',
						'jp_rn',
						'jp_trn',
						'ke_pin',
						'kg_tin',
						'kh_tin',
						'kr_brn',
						'kz_bin',
						'la_tin',
						'li_uid',
						'li_vat',
						'lk_vat',
						'ma_vat',
						'md_cf',
						'md_vat',
						'me_pib',
						'mk_vat',
						'mr_nif',
						'mu_vat',
						'mx_rfc',
						'my_frp',
						'my_itn',
						'my_sst',
						'mz_nuit',
						'ng_tin',
						'no_vat',
						'no_voec',
						'np_pan',
						'nz_bn',
						'nz_gst',
						'om_vat',
						'pe_ruc',
						'ph_tin',
						'pl_nip',
						'pt_nif',
						'py_ruc',
						'ro_tin',
						'rs_pib',
						'ru_inn',
						'ru_kpp',
						'sa_vat',
						'sg_gst',
						'sg_uen',
						'si_tin',
						'sm_coe',
						'sn_ninea',
						'sr_fin',
						'sv_nit',
						'th_vat',
						'tj_tin',
						'tr_tin',
						'tt_bir',
						'tt_vat',
						'tw_vat',
						'tz_vat',
						'ua_vat',
						'ug_tin',
						'us_ein',
						'uy_ruc',
						'uz_tin',
						'uz_vat',
						've_rif',
						'vn_tin',
						'za_vat',
						'zm_tin',
						'zw_tin',
					],
					maxLength: 5000,
				},
				value: { type: 'string', description: 'Value of the tax ID.' },
			},
			required: ['type', 'value'],
		},
		output: { $ref: 'tax_id' },
		empty: false,
		bodyAlternatives: [],
	}),
	'taxIds.delete': () => ({
		id: 'taxIds.delete',
		method: 'DELETE',
		path: '/v1/tax_ids/{id}',
		request: 'none',
		response: 'json',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'deleted_tax_id' },
		empty: false,
		bodyAlternatives: [],
	}),
	'taxIds.get': () => ({
		id: 'taxIds.get',
		method: 'GET',
		path: '/v1/tax_ids/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'tax_id' },
		empty: false,
		bodyAlternatives: [],
	}),
	'taxIds.list': () => ({
		id: 'taxIds.list',
		method: 'GET',
		path: '/v1/tax_ids',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['owner', 'query', 'owner'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				owner: {
					type: 'object',
					required: ['type'],
					properties: {
						account: {
							type: 'string',
							description:
								'Connected Account the tax ID belongs to. Required when `type=account`',
						},
						customer: {
							type: 'string',
							description:
								'Customer the tax ID belongs to. Required when `type=customer`',
							maxLength: 5000,
						},
						customer_account: {
							type: 'string',
							description:
								'ID of the Account representing the customer that the tax ID belongs to. Can be used in place of `customer` when `type=customer`',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description: 'Type of owner referenced.',
							enum: ['account', 'application', 'customer', 'self'],
						},
					},
					description:
						'The account or customer the tax ID belongs to. Defaults to `owner[type]=self`.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'tax_id' },
				},
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'taxRates.create': () => ({
		id: 'taxRates.create',
		method: 'POST',
		path: '/v1/tax_rates',
		request: 'form',
		response: 'json',
		fields: [
			['active', 'body', 'active'],
			['country', 'body', 'country'],
			['description', 'body', 'description'],
			['display_name', 'body', 'display_name'],
			['expand', 'body', 'expand'],
			['inclusive', 'body', 'inclusive'],
			['jurisdiction', 'body', 'jurisdiction'],
			['metadata', 'body', 'metadata'],
			['percentage', 'body', 'percentage'],
			['state', 'body', 'state'],
			['tax_type', 'body', 'tax_type'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Flag determining whether the tax rate is active or inactive (archived). Inactive tax rates cannot be used with new applications or Checkout Sessions, but will still work for subscriptions and invoices that already have it set.',
				},
				country: {
					type: 'string',
					description:
						'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
					maxLength: 5000,
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.',
					maxLength: 5000,
				},
				display_name: {
					type: 'string',
					description:
						'The display name of the tax rate, which will be shown to users.',
					maxLength: 50,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				inclusive: {
					type: 'boolean',
					description:
						'This specifies if the tax rate is inclusive or exclusive.',
				},
				jurisdiction: {
					type: 'string',
					description:
						'The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer’s invoice.',
					maxLength: 50,
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				percentage: {
					type: 'number',
					description: 'This represents the tax rate percent out of 100.',
				},
				state: {
					type: 'string',
					description:
						'[ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2), without country prefix. For example, "NY" for New York, United States.',
					maxLength: 5000,
				},
				tax_type: {
					type: 'string',
					description: 'The high-level tax type, such as `vat` or `sales_tax`.',
					enum: [
						'admissions_tax',
						'amusement_tax',
						'attendance_tax',
						'communications_tax',
						'digital_excise_tax',
						'entertainment_tax',
						'get_fund',
						'gross_receipts_tax',
						'gst',
						'hospitality_tax',
						'hst',
						'igst',
						'jct',
						'lease_tax',
						'luxury_tax',
						'mass_transit_parking_tax',
						'nhil',
						'parking_tax',
						'pst',
						'qst',
						'resort_tax',
						'retail_delivery_fee',
						'rst',
						'sales_tax',
						'service_tax',
						'tourism_tax',
						'utility_users_tax',
						'vat',
					],
				},
			},
			required: ['display_name', 'inclusive', 'percentage'],
		},
		output: { $ref: 'tax_rate' },
		empty: false,
		bodyAlternatives: [],
	}),
	'taxRates.get': () => ({
		id: 'taxRates.get',
		method: 'GET',
		path: '/v1/tax_rates/{tax_rate}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['tax_rate', 'path', 'tax_rate'],
		],
		input: {
			type: 'object',
			properties: {
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				tax_rate: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['tax_rate'],
		},
		output: { $ref: 'tax_rate' },
		empty: false,
		bodyAlternatives: [],
	}),
	'taxRates.list': () => ({
		id: 'taxRates.list',
		method: 'GET',
		path: '/v1/tax_rates',
		request: 'none',
		response: 'json',
		fields: [
			['active', 'query', 'active'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['inclusive', 'query', 'inclusive'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				active: {
					type: 'boolean',
					description:
						'Optional flag to filter by tax rates that are either active or inactive (archived).',
				},
				created: {
					anyOf: [
						{
							type: 'object',
							properties: {
								gt: {
									type: 'integer',
									description: 'Minimum value to filter by (exclusive)',
								},
								gte: {
									type: 'integer',
									description: 'Minimum value to filter by (inclusive)',
								},
								lt: {
									type: 'integer',
									description: 'Maximum value to filter by (exclusive)',
								},
								lte: {
									type: 'integer',
									description: 'Maximum value to filter by (inclusive)',
								},
							},
						},
						{ type: 'integer' },
					],
					description: 'Optional range for filtering created date.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				inclusive: {
					type: 'boolean',
					description:
						'Optional flag to filter by tax rates that are inclusive (or those that are not inclusive).',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'tax_rate' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/tax_rates',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'taxRates.update': () => ({
		id: 'taxRates.update',
		method: 'POST',
		path: '/v1/tax_rates/{tax_rate}',
		request: 'form',
		response: 'json',
		fields: [
			['tax_rate', 'path', 'tax_rate'],
			['active', 'body', 'active'],
			['country', 'body', 'country'],
			['description', 'body', 'description'],
			['display_name', 'body', 'display_name'],
			['expand', 'body', 'expand'],
			['jurisdiction', 'body', 'jurisdiction'],
			['metadata', 'body', 'metadata'],
			['state', 'body', 'state'],
			['tax_type', 'body', 'tax_type'],
		],
		input: {
			type: 'object',
			properties: {
				tax_rate: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active: {
					type: 'boolean',
					description:
						'Flag determining whether the tax rate is active or inactive (archived). Inactive tax rates cannot be used with new applications or Checkout Sessions, but will still work for subscriptions and invoices that already have it set.',
				},
				country: {
					type: 'string',
					description:
						'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
					maxLength: 5000,
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.',
					maxLength: 5000,
				},
				display_name: {
					type: 'string',
					description:
						'The display name of the tax rate, which will be shown to users.',
					maxLength: 50,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				jurisdiction: {
					type: 'string',
					description:
						'The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer’s invoice.',
					maxLength: 50,
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				state: {
					type: 'string',
					description:
						'[ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2), without country prefix. For example, "NY" for New York, United States.',
					maxLength: 5000,
				},
				tax_type: {
					type: 'string',
					description: 'The high-level tax type, such as `vat` or `sales_tax`.',
					enum: [
						'admissions_tax',
						'amusement_tax',
						'attendance_tax',
						'communications_tax',
						'digital_excise_tax',
						'entertainment_tax',
						'get_fund',
						'gross_receipts_tax',
						'gst',
						'hospitality_tax',
						'hst',
						'igst',
						'jct',
						'lease_tax',
						'luxury_tax',
						'mass_transit_parking_tax',
						'nhil',
						'parking_tax',
						'pst',
						'qst',
						'resort_tax',
						'retail_delivery_fee',
						'rst',
						'sales_tax',
						'service_tax',
						'tourism_tax',
						'utility_users_tax',
						'vat',
					],
				},
			},
			required: ['tax_rate'],
		},
		output: { $ref: 'tax_rate' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.configurations.create': () => ({
		id: 'terminal.configurations.create',
		method: 'POST',
		path: '/v1/terminal/configurations',
		request: 'form',
		response: 'json',
		fields: [
			['bbpos_wisepad3', 'body', 'bbpos_wisepad3'],
			['bbpos_wisepos_e', 'body', 'bbpos_wisepos_e'],
			['cellular', 'body', 'cellular'],
			['expand', 'body', 'expand'],
			['name', 'body', 'name'],
			['offline', 'body', 'offline'],
			['reader_security', 'body', 'reader_security'],
			['reboot_window', 'body', 'reboot_window'],
			['stripe_s700', 'body', 'stripe_s700'],
			['stripe_s710', 'body', 'stripe_s710'],
			['stripe_t600', 'body', 'stripe_t600'],
			['tipping', 'body', 'tipping'],
			['verifone_m425', 'body', 'verifone_m425'],
			['verifone_p400', 'body', 'verifone_p400'],
			['verifone_p630', 'body', 'verifone_p630'],
			['verifone_ux700', 'body', 'verifone_ux700'],
			['verifone_v660p', 'body', 'verifone_v660p'],
			['wifi', 'body', 'wifi'],
		],
		input: {
			type: 'object',
			properties: {
				bbpos_wisepad3: {
					type: 'object',
					description:
						'An object containing device type specific settings for BBPOS WisePad 3 readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image you want to display on the reader.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				bbpos_wisepos_e: {
					type: 'object',
					description:
						'An object containing device type specific settings for BBPOS WisePOS E readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image to display on the reader',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				cellular: {
					description: 'Configuration for cellular connectivity.',
					anyOf: [
						{
							type: 'object',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Determines whether to allow the reader to connect to a cellular network.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				name: {
					type: 'string',
					description: 'Name of the configuration',
					maxLength: 100,
				},
				offline: {
					description: 'Configurations for collecting transactions offline.',
					anyOf: [
						{
							type: 'object',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Determines whether to allow transactions to be collected while reader is offline.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				reader_security: {
					description: 'Configurations for reader security settings.',
					anyOf: [
						{
							type: 'object',
							properties: {
								admin_menu_passcode: {
									description: "Passcode used to access a reader's admin menu.",
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				reboot_window: {
					type: 'object',
					description:
						'Reboot time settings for readers. that support customized reboot time configuration.',
					required: ['end_hour', 'start_hour'],
					properties: {
						end_hour: {
							type: 'integer',
							description:
								'Integer between 0 to 23 that represents the end hour of the reboot time window. The value must be different than the start_hour.',
						},
						start_hour: {
							type: 'integer',
							description:
								'Integer between 0 to 23 that represents the start hour of the reboot time window.',
						},
					},
				},
				stripe_s700: {
					type: 'object',
					description:
						'An object containing device type specific settings for Stripe S700 readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image you want to display on the reader.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				stripe_s710: {
					type: 'object',
					description:
						'An object containing device type specific settings for Stripe S710 readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image you want to display on the reader.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				stripe_t600: {
					type: 'object',
					description:
						'An object containing device type specific settings for Stripe T600 readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image you want to display on the reader.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				tipping: {
					description:
						'Tipping configurations for readers that support on-reader tips.',
					anyOf: [
						{
							type: 'object',
							properties: {
								aed: {
									type: 'object',
									description: 'Tipping configuration for AED',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								aud: {
									type: 'object',
									description: 'Tipping configuration for AUD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								cad: {
									type: 'object',
									description: 'Tipping configuration for CAD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								chf: {
									type: 'object',
									description: 'Tipping configuration for CHF',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								czk: {
									type: 'object',
									description: 'Tipping configuration for CZK',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								dkk: {
									type: 'object',
									description: 'Tipping configuration for DKK',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								eur: {
									type: 'object',
									description: 'Tipping configuration for EUR',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								gbp: {
									type: 'object',
									description: 'Tipping configuration for GBP',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								gip: {
									type: 'object',
									description: 'Tipping configuration for GIP',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								hkd: {
									type: 'object',
									description: 'Tipping configuration for HKD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								huf: {
									type: 'object',
									description: 'Tipping configuration for HUF',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								jpy: {
									type: 'object',
									description: 'Tipping configuration for JPY',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								mxn: {
									type: 'object',
									description: 'Tipping configuration for MXN',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								myr: {
									type: 'object',
									description: 'Tipping configuration for MYR',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								nok: {
									type: 'object',
									description: 'Tipping configuration for NOK',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								nzd: {
									type: 'object',
									description: 'Tipping configuration for NZD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								pln: {
									type: 'object',
									description: 'Tipping configuration for PLN',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								ron: {
									type: 'object',
									description: 'Tipping configuration for RON',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								sek: {
									type: 'object',
									description: 'Tipping configuration for SEK',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								sgd: {
									type: 'object',
									description: 'Tipping configuration for SGD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								usd: {
									type: 'object',
									description: 'Tipping configuration for USD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				verifone_m425: {
					type: 'object',
					description:
						'An object containing device type specific settings for Verifone M425 readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image you want to display on the reader.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				verifone_p400: {
					type: 'object',
					description:
						'An object containing device type specific settings for Verifone P400 readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image you want to display on the reader.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				verifone_p630: {
					type: 'object',
					description:
						'An object containing device type specific settings for Verifone P630 readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image you want to display on the reader.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				verifone_ux700: {
					type: 'object',
					description:
						'An object containing device type specific settings for Verifone UX700 readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image you want to display on the reader.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				verifone_v660p: {
					type: 'object',
					description:
						'An object containing device type specific settings for Verifone V660p readers.',
					properties: {
						splashscreen: {
							description:
								'A File ID representing an image you want to display on the reader.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
					},
				},
				wifi: {
					description: 'Configurations for connecting to a WiFi network.',
					anyOf: [
						{
							type: 'object',
							required: ['type'],
							properties: {
								enterprise_eap_peap: {
									type: 'object',
									description:
										'Credentials for a WPA-Enterprise WiFi network using the EAP-PEAP authentication method.',
									required: ['password', 'ssid', 'username'],
									properties: {
										ca_certificate_file: {
											type: 'string',
											description:
												'A File ID representing a PEM file containing the server certificate',
										},
										password: {
											type: 'string',
											description:
												'Password for connecting to the WiFi network',
											maxLength: 5000,
										},
										ssid: {
											type: 'string',
											description: 'Name of the WiFi network',
											maxLength: 5000,
										},
										username: {
											type: 'string',
											description:
												'Username for connecting to the WiFi network',
											maxLength: 5000,
										},
									},
								},
								enterprise_eap_tls: {
									type: 'object',
									description:
										'Credentials for a WPA-Enterprise WiFi network using the EAP-TLS authentication method.',
									required: [
										'client_certificate_file',
										'private_key_file',
										'ssid',
									],
									properties: {
										ca_certificate_file: {
											type: 'string',
											description:
												'A File ID representing a PEM file containing the server certificate',
										},
										client_certificate_file: {
											type: 'string',
											description:
												'A File ID representing a PEM file containing the client certificate',
										},
										private_key_file: {
											type: 'string',
											description:
												'A File ID representing a PEM file containing the client RSA private key',
										},
										private_key_file_password: {
											type: 'string',
											description: 'Password for the private key file',
											maxLength: 5000,
										},
										ssid: {
											type: 'string',
											description: 'Name of the WiFi network',
											maxLength: 5000,
										},
									},
								},
								personal_psk: {
									type: 'object',
									description: 'Credentials for a WPA-Personal WiFi network.',
									required: ['password', 'ssid'],
									properties: {
										password: {
											type: 'string',
											description:
												'Password for connecting to the WiFi network',
											maxLength: 63,
										},
										ssid: {
											type: 'string',
											description: 'Name of the WiFi network',
											maxLength: 5000,
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Security type of the WiFi network. Fill out the hash with the corresponding name to provide the set of credentials for this security type.',
									enum: [
										'enterprise_eap_peap',
										'enterprise_eap_tls',
										'personal_psk',
									],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: [],
		},
		output: { $ref: 'terminal.configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.configurations.delete': () => ({
		id: 'terminal.configurations.delete',
		method: 'DELETE',
		path: '/v1/terminal/configurations/{configuration}',
		request: 'none',
		response: 'json',
		fields: [['configuration', 'path', 'configuration']],
		input: {
			type: 'object',
			properties: {
				configuration: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['configuration'],
		},
		output: { $ref: 'deleted_terminal.configuration' },
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.configurations.get': () => ({
		id: 'terminal.configurations.get',
		method: 'GET',
		path: '/v1/terminal/configurations/{configuration}',
		request: 'none',
		response: 'json',
		fields: [
			['configuration', 'path', 'configuration'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				configuration: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: ['configuration'],
		},
		output: {
			anyOf: [
				{ $ref: 'terminal.configuration' },
				{ $ref: 'deleted_terminal.configuration' },
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.configurations.list': () => ({
		id: 'terminal.configurations.list',
		method: 'GET',
		path: '/v1/terminal/configurations',
		request: 'none',
		response: 'json',
		fields: [
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['is_account_default', 'query', 'is_account_default'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with `obj_bar`, your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				is_account_default: {
					type: 'boolean',
					description:
						'if present, only return the account default or non-default configurations.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'terminal.configuration' } },
				has_more: {
					type: 'boolean',
					description:
						'True if this list has another page of items after this one that can be fetched.',
				},
				object: {
					type: 'string',
					description:
						"String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
					enum: ['list'],
				},
				url: {
					type: 'string',
					description: 'The URL where this list can be accessed.',
					maxLength: 5000,
					pattern: '^/v1/terminal/configurations',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'terminal.configurations.update': () => ({
		id: 'terminal.configurations.update',
		method: 'POST',
		path: '/v1/terminal/configurations/{configuration}',
		request: 'form',
		response: 'json',
		fields: [
			['configuration', 'path', 'configuration'],
			['bbpos_wisepad3', 'body', 'bbpos_wisepad3'],
			['bbpos_wisepos_e', 'body', 'bbpos_wisepos_e'],
			['cellular', 'body', 'cellular'],
			['expand', 'body', 'expand'],
			['name', 'body', 'name'],
			['offline', 'body', 'offline'],
			['reader_security', 'body', 'reader_security'],
			['reboot_window', 'body', 'reboot_window'],
			['stripe_s700', 'body', 'stripe_s700'],
			['stripe_s710', 'body', 'stripe_s710'],
			['stripe_t600', 'body', 'stripe_t600'],
			['tipping', 'body', 'tipping'],
			['verifone_m425', 'body', 'verifone_m425'],
			['verifone_p400', 'body', 'verifone_p400'],
			['verifone_p630', 'body', 'verifone_p630'],
			['verifone_ux700', 'body', 'verifone_ux700'],
			['verifone_v660p', 'body', 'verifone_v660p'],
			['wifi', 'body', 'wifi'],
		],
		input: {
			type: 'object',
			properties: {
				configuration: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				bbpos_wisepad3: {
					description:
						'An object containing device type specific settings for BBPOS WisePad 3 readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image you want to display on the reader.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				bbpos_wisepos_e: {
					description:
						'An object containing device type specific settings for BBPOS WisePOS E readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image to display on the reader',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				cellular: {
					description: 'Configuration for cellular connectivity.',
					anyOf: [
						{
							type: 'object',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Determines whether to allow the reader to connect to a cellular network.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				name: {
					type: 'string',
					description: 'Name of the configuration',
					maxLength: 100,
				},
				offline: {
					description: 'Configurations for collecting transactions offline.',
					anyOf: [
						{
							type: 'object',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description:
										'Determines whether to allow transactions to be collected while reader is offline.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				reader_security: {
					description: 'Configurations for reader security settings.',
					anyOf: [
						{
							type: 'object',
							properties: {
								admin_menu_passcode: {
									description: "Passcode used to access a reader's admin menu.",
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				reboot_window: {
					description:
						'Reboot time settings for readers. that support customized reboot time configuration.',
					anyOf: [
						{
							type: 'object',
							required: ['end_hour', 'start_hour'],
							properties: {
								end_hour: {
									type: 'integer',
									description:
										'Integer between 0 to 23 that represents the end hour of the reboot time window. The value must be different than the start_hour.',
								},
								start_hour: {
									type: 'integer',
									description:
										'Integer between 0 to 23 that represents the start hour of the reboot time window.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				stripe_s700: {
					description:
						'An object containing device type specific settings for Stripe S700 readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image you want to display on the reader.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				stripe_s710: {
					description:
						'An object containing device type specific settings for Stripe S710 readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image you want to display on the reader.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				stripe_t600: {
					description:
						'An object containing device type specific settings for Stripe T600 readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image you want to display on the reader.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				tipping: {
					description:
						'Tipping configurations for readers that support on-reader tips.',
					anyOf: [
						{
							type: 'object',
							properties: {
								aed: {
									type: 'object',
									description: 'Tipping configuration for AED',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								aud: {
									type: 'object',
									description: 'Tipping configuration for AUD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								cad: {
									type: 'object',
									description: 'Tipping configuration for CAD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								chf: {
									type: 'object',
									description: 'Tipping configuration for CHF',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								czk: {
									type: 'object',
									description: 'Tipping configuration for CZK',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								dkk: {
									type: 'object',
									description: 'Tipping configuration for DKK',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								eur: {
									type: 'object',
									description: 'Tipping configuration for EUR',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								gbp: {
									type: 'object',
									description: 'Tipping configuration for GBP',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								gip: {
									type: 'object',
									description: 'Tipping configuration for GIP',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								hkd: {
									type: 'object',
									description: 'Tipping configuration for HKD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								huf: {
									type: 'object',
									description: 'Tipping configuration for HUF',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								jpy: {
									type: 'object',
									description: 'Tipping configuration for JPY',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								mxn: {
									type: 'object',
									description: 'Tipping configuration for MXN',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								myr: {
									type: 'object',
									description: 'Tipping configuration for MYR',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								nok: {
									type: 'object',
									description: 'Tipping configuration for NOK',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								nzd: {
									type: 'object',
									description: 'Tipping configuration for NZD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								pln: {
									type: 'object',
									description: 'Tipping configuration for PLN',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								ron: {
									type: 'object',
									description: 'Tipping configuration for RON',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								sek: {
									type: 'object',
									description: 'Tipping configuration for SEK',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								sgd: {
									type: 'object',
									description: 'Tipping configuration for SGD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
								usd: {
									type: 'object',
									description: 'Tipping configuration for USD',
									properties: {
										fixed_amounts: {
											type: 'array',
											description:
												'Fixed amounts displayed when collecting a tip',
											items: { type: 'integer' },
										},
										percentages: {
											type: 'array',
											description:
												'Percentages displayed when collecting a tip',
											items: { type: 'integer' },
										},
										smart_tip_threshold: {
											type: 'integer',
											description:
												'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
										},
									},
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				verifone_m425: {
					description:
						'An object containing device type specific settings for Verifone M425 readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image you want to display on the reader.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				verifone_p400: {
					description:
						'An object containing device type specific settings for Verifone P400 readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image you want to display on the reader.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				verifone_p630: {
					description:
						'An object containing device type specific settings for Verifone P630 readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image you want to display on the reader.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				verifone_ux700: {
					description:
						'An object containing device type specific settings for Verifone UX700 readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image you want to display on the reader.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				verifone_v660p: {
					description:
						'An object containing device type specific settings for Verifone V660p readers.',
					anyOf: [
						{
							type: 'object',
							properties: {
								splashscreen: {
									description:
										'A File ID representing an image you want to display on the reader.',
									anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				wifi: {
					description: 'Configurations for connecting to a WiFi network.',
					anyOf: [
						{
							type: 'object',
							required: ['type'],
							properties: {
								enterprise_eap_peap: {
									type: 'object',
									description:
										'Credentials for a WPA-Enterprise WiFi network using the EAP-PEAP authentication method.',
									required: ['password', 'ssid', 'username'],
									properties: {
										ca_certificate_file: {
											type: 'string',
											description:
												'A File ID representing a PEM file containing the server certificate',
										},
										password: {
											type: 'string',
											description:
												'Password for connecting to the WiFi network',
											maxLength: 5000,
										},
										ssid: {
											type: 'string',
											description: 'Name of the WiFi network',
											maxLength: 5000,
										},
										username: {
											type: 'string',
											description:
												'Username for connecting to the WiFi network',
											maxLength: 5000,
										},
									},
								},
								enterprise_eap_tls: {
									type: 'object',
									description:
										'Credentials for a WPA-Enterprise WiFi network using the EAP-TLS authentication method.',
									required: [
										'client_certificate_file',
										'private_key_file',
										'ssid',
									],
									properties: {
										ca_certificate_file: {
											type: 'string',
											description:
												'A File ID representing a PEM file containing the server certificate',
										},
										client_certificate_file: {
											type: 'string',
											description:
												'A File ID representing a PEM file containing the client certificate',
										},
										private_key_file: {
											type: 'string',
											description:
												'A File ID representing a PEM file containing the client RSA private key',
										},
										private_key_file_password: {
											type: 'string',
											description: 'Password for the private key file',
											maxLength: 5000,
										},
										ssid: {
											type: 'string',
											description: 'Name of the WiFi network',
											maxLength: 5000,
										},
									},
								},
								personal_psk: {
									type: 'object',
									description: 'Credentials for a WPA-Personal WiFi network.',
									required: ['password', 'ssid'],
									properties: {
										password: {
											type: 'string',
											description:
												'Password for connecting to the WiFi network',
											maxLength: 63,
										},
										ssid: {
											type: 'string',
											description: 'Name of the WiFi network',
											maxLength: 5000,
										},
									},
								},
								type: {
									type: 'string',
									description:
										'Security type of the WiFi network. Fill out the hash with the corresponding name to provide the set of credentials for this security type.',
									enum: [
										'enterprise_eap_peap',
										'enterprise_eap_tls',
										'personal_psk',
									],
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['configuration'],
		},
		output: {
			anyOf: [
				{ $ref: 'terminal.configuration' },
				{ $ref: 'deleted_terminal.configuration' },
			],
		},
		empty: false,
		bodyAlternatives: [],
	}),
};
