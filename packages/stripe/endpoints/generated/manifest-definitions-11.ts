// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are OpenApiSchema values; manifest.ts reads them.
export const definitionData11: Record<string, () => unknown> = {
	tax_rate: () => ({
		type: 'object',
		description:
			'Tax rates can be applied to [invoices](https://docs.stripe.com/invoicing/taxes/tax-rates), [subscriptions](https://docs.stripe.com/billing/taxes/tax-rates) and [Checkout Sessions](https://docs.stripe.com/payments/checkout/use-manual-tax-rates) to collect tax. Related guide: [Tax rates](https://docs.stripe.com/billing/taxes/tax-rates)',
		required: [
			'active',
			'country',
			'created',
			'description',
			'display_name',
			'effective_percentage',
			'flat_amount',
			'id',
			'inclusive',
			'jurisdiction',
			'jurisdiction_level',
			'livemode',
			'metadata',
			'object',
			'percentage',
			'rate_type',
			'state',
			'tax_type',
		],
		properties: {
			active: {
				type: 'boolean',
				description:
					'Defaults to `true`. When set to `false`, this tax rate cannot be used with new applications or Checkout Sessions, but will still work for subscriptions and invoices that already have it set.',
			},
			country: {
				type: 'string',
				nullable: true,
				description:
					'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
				maxLength: 5000,
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.',
				maxLength: 5000,
			},
			display_name: {
				type: 'string',
				description:
					'The display name of the tax rates as it will appear to your customer on their receipt email, PDF, and the hosted invoice page.',
				maxLength: 5000,
			},
			effective_percentage: {
				type: 'number',
				nullable: true,
				description:
					"Actual/effective tax rate percentage out of 100. For tax calculations with automatic_tax[enabled]=true, this percentage reflects the rate actually used to calculate tax based on the product's taxability and whether the user is registered to collect taxes in the corresponding jurisdiction.",
			},
			flat_amount: {
				nullable: true,
				description:
					'The amount of the tax rate when the `rate_type` is `flat_amount`. Tax rates with `rate_type` `percentage` can vary based on the transaction, resulting in this field being `null`. This field exposes the amount and currency of the flat tax rate.',
				anyOf: [{ $ref: 'tax_rate_flat_amount' }],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			inclusive: {
				type: 'boolean',
				description:
					'This specifies if the tax rate is inclusive or exclusive.',
			},
			jurisdiction: {
				type: 'string',
				nullable: true,
				description:
					'The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer’s invoice.',
				maxLength: 5000,
			},
			jurisdiction_level: {
				type: 'string',
				nullable: true,
				description:
					'The level of the jurisdiction that imposes this tax rate. Will be `null` for manually defined tax rates.',
				enum: ['city', 'country', 'county', 'district', 'multiple', 'state'],
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['tax_rate'],
			},
			percentage: {
				type: 'number',
				description:
					'Tax rate percentage out of 100. For tax calculations with automatic_tax[enabled]=true, this percentage includes the statutory tax rate of non-taxable jurisdictions.',
			},
			rate_type: {
				type: 'string',
				nullable: true,
				description:
					'Indicates the type of tax rate applied to the taxable amount. This value can be `null` when no tax applies to the location. This field is only present for TaxRates created by Stripe Tax.',
				enum: ['flat_amount', 'percentage'],
			},
			state: {
				type: 'string',
				nullable: true,
				description:
					'[ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2), without country prefix. For example, "NY" for New York, United States.',
				maxLength: 5000,
			},
			tax_type: {
				type: 'string',
				nullable: true,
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
	}),
	tax_rate_flat_amount: () => ({
		type: 'object',
		description:
			'The amount of the tax rate when the `rate_type`` is `flat_amount`. Tax rates with `rate_type` `percentage` can vary based on the transaction, resulting in this field being `null`. This field exposes the amount and currency of the flat tax rate.',
		required: ['amount', 'currency'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'Amount of the tax when the `rate_type` is `flat_amount`. This positive integer represents how much to charge in the smallest currency unit (e.g., 100 cents to charge $1.00 or 100 to charge ¥100, a zero-decimal currency). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).',
			},
			currency: {
				type: 'string',
				description: 'Three-letter ISO currency code, in lowercase.',
				maxLength: 5000,
			},
		},
	}),
	'terminal.configuration': () => ({
		type: 'object',
		description:
			'A Configurations object represents how features should be configured for terminal readers. For information about how to use it, see the [Terminal configurations documentation](https://docs.stripe.com/terminal/fleet/configurations-overview).',
		required: ['id', 'is_account_default', 'livemode', 'name', 'object'],
		properties: {
			bbpos_wisepad3: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			bbpos_wisepos_e: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			cellular: {
				$ref: 'terminal_configuration_configuration_resource_cellular_config',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			is_account_default: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether this Configuration is the default for your account',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			name: {
				type: 'string',
				nullable: true,
				description:
					'String indicating the name of the Configuration object, set by the user',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['terminal.configuration'],
			},
			offline: {
				$ref: 'terminal_configuration_configuration_resource_offline_config',
			},
			reader_security: {
				$ref: 'terminal_configuration_configuration_resource_reader_security_config',
			},
			reboot_window: {
				$ref: 'terminal_configuration_configuration_resource_reboot_window',
			},
			stripe_s700: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			stripe_s710: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			stripe_t600: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			tipping: {
				$ref: 'terminal_configuration_configuration_resource_tipping',
			},
			verifone_m425: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			verifone_p400: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			verifone_p630: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			verifone_ux700: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			verifone_v660p: {
				$ref: 'terminal_configuration_configuration_resource_device_type_specific_config',
			},
			wifi: {
				$ref: 'terminal_configuration_configuration_resource_wifi_config',
			},
		},
	}),
	'terminal.connection_token': () => ({
		type: 'object',
		description:
			'A Connection Token is used by the Stripe Terminal SDK to connect to a reader. Related guide: [Fleet management](https://docs.stripe.com/terminal/fleet/locations)',
		required: ['object', 'secret'],
		properties: {
			location: {
				type: 'string',
				description:
					'The id of the location that this connection token is scoped to. Note that location scoping only applies to internet-connected readers. For more details, see [the docs on scoping connection tokens](https://docs.stripe.com/terminal/fleet/locations-and-zones?dashboard-or-api=api#connection-tokens).',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['terminal.connection_token'],
			},
			secret: {
				type: 'string',
				description:
					'Your application should pass this token to the Stripe Terminal SDK.',
				maxLength: 5000,
			},
		},
	}),
	'terminal.location': () => ({
		type: 'object',
		description:
			'A Location represents a grouping of readers. Related guide: [Fleet management](https://docs.stripe.com/terminal/fleet/locations)',
		required: [
			'address',
			'display_name',
			'id',
			'livemode',
			'metadata',
			'object',
		],
		properties: {
			address: { $ref: 'address_api_resource_terminal' },
			address_kana: { $ref: 'legal_entity_japan_address' },
			address_kanji: { $ref: 'legal_entity_japan_address' },
			configuration_overrides: {
				type: 'string',
				description:
					'The ID of a configuration that will be used to customize all readers in this location.',
				maxLength: 5000,
			},
			display_name: {
				type: 'string',
				description: 'The display name of the location.',
				maxLength: 5000,
			},
			display_name_kana: {
				type: 'string',
				description: 'The Kana variation of the display name of the location.',
				maxLength: 5000,
			},
			display_name_kanji: {
				type: 'string',
				description: 'The Kanji variation of the display name of the location.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['terminal.location'],
			},
			phone: {
				type: 'string',
				description: 'The phone number of the location.',
				maxLength: 5000,
			},
		},
	}),
	'terminal.onboarding_link': () => ({
		type: 'object',
		description:
			'Returns redirect links used for onboarding onto Tap to Pay on iPhone.',
		required: [
			'link_options',
			'link_type',
			'object',
			'on_behalf_of',
			'redirect_url',
		],
		properties: {
			link_options: { $ref: 'terminal_onboarding_link_link_options' },
			link_type: {
				type: 'string',
				description: 'The type of link being generated.',
				enum: ['apple_terms_and_conditions'],
			},
			object: { type: 'string', enum: ['terminal.onboarding_link'] },
			on_behalf_of: {
				type: 'string',
				nullable: true,
				description: 'Stripe account ID to generate the link for.',
				maxLength: 5000,
			},
			redirect_url: {
				type: 'string',
				description: 'The link passed back to the user for their onboarding.',
				maxLength: 5000,
			},
		},
	}),
	'terminal.reader': () => ({
		type: 'object',
		description:
			'A Reader represents a physical device for accepting payment details. Related guide: [Connecting to a reader](https://docs.stripe.com/terminal/payments/connect-reader)',
		required: [
			'action',
			'device_sw_version',
			'device_type',
			'id',
			'ip_address',
			'label',
			'last_seen_at',
			'livemode',
			'location',
			'metadata',
			'object',
			'serial_number',
			'status',
		],
		properties: {
			action: {
				nullable: true,
				description: 'The most recent action performed by the reader.',
				anyOf: [{ $ref: 'terminal_reader_reader_resource_reader_action' }],
			},
			device_sw_version: {
				type: 'string',
				nullable: true,
				description: 'The current software version of the reader.',
				maxLength: 5000,
			},
			device_type: {
				type: 'string',
				description: 'Device type of the reader.',
				enum: [
					'bbpos_chipper2x',
					'bbpos_wisepad3',
					'bbpos_wisepos_e',
					'mobile_phone_reader',
					'simulated_stripe_s700',
					'simulated_stripe_s710',
					'simulated_stripe_t600',
					'simulated_verifone_m425',
					'simulated_verifone_p630',
					'simulated_verifone_ux700',
					'simulated_verifone_v660p',
					'simulated_wisepos_e',
					'stripe_m2',
					'stripe_s700',
					'stripe_s700_devkit',
					'stripe_s710',
					'stripe_s710_devkit',
					'stripe_t600',
					'stripe_t600_devkit',
					'verifone_P400',
					'verifone_m425',
					'verifone_p630',
					'verifone_ux700',
					'verifone_ux700_devkit',
					'verifone_v660p',
					'verifone_v660p_devkit',
				],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			ip_address: {
				type: 'string',
				nullable: true,
				description: 'The local IP address of the reader.',
				maxLength: 5000,
			},
			label: {
				type: 'string',
				description:
					'Custom label given to the reader for easier identification.',
				maxLength: 5000,
			},
			last_seen_at: {
				type: 'integer',
				format: 'unix-time',
				nullable: true,
				description:
					'The last time this reader reported to Stripe backend. Timestamp is measured in milliseconds since the Unix epoch. Unlike most other Stripe timestamp fields which use seconds, this field uses milliseconds.',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			location: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded terminal.location object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The location identifier of the reader.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['terminal.reader'],
			},
			serial_number: {
				type: 'string',
				description: 'Serial number of the reader.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				nullable: true,
				description:
					'The networking status of the reader. This value is `null` for mobile readers. We do not recommend using this field in flows that may block taking payments.',
				enum: ['offline', 'online'],
			},
		},
	}),
	terminal_configuration_configuration_resource_cellular_config: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				description:
					'Whether a cellular-capable reader can connect to the internet over cellular.',
			},
		},
	}),
	terminal_configuration_configuration_resource_currency_specific_config:
		() => ({
			type: 'object',
			description: '',
			properties: {
				fixed_amounts: {
					type: 'array',
					nullable: true,
					description: 'Fixed amounts displayed when collecting a tip',
					items: { type: 'integer' },
				},
				percentages: {
					type: 'array',
					nullable: true,
					description: 'Percentages displayed when collecting a tip',
					items: { type: 'integer' },
				},
				smart_tip_threshold: {
					type: 'integer',
					description:
						'Below this amount, fixed amounts will be displayed; above it, percentages will be displayed',
				},
			},
		}),
	terminal_configuration_configuration_resource_device_type_specific_config:
		() => ({
			type: 'object',
			description: '',
			properties: {
				splashscreen: {
					anyOf: [
						{ type: 'string' },
						{
							type: 'object',
							description:
								'The expanded file object (when this field is listed in `expand`).',
							properties: {
								id: { type: 'string' },
								object: { type: 'string' },
							},
							additionalProperties: true,
						},
					],
					description:
						'A File ID representing an image to display on the reader',
				},
			},
		}),
	terminal_configuration_configuration_resource_enterprise_peap_wifi: () => ({
		type: 'object',
		description: '',
		required: ['password', 'ssid', 'username'],
		properties: {
			ca_certificate_file: {
				type: 'string',
				description:
					'A File ID representing a PEM file containing the server certificate',
				maxLength: 5000,
			},
			password: {
				type: 'string',
				description: 'Password for connecting to the WiFi network',
				maxLength: 5000,
			},
			ssid: {
				type: 'string',
				description: 'Name of the WiFi network',
				maxLength: 5000,
			},
			username: {
				type: 'string',
				description: 'Username for connecting to the WiFi network',
				maxLength: 5000,
			},
		},
	}),
	terminal_configuration_configuration_resource_enterprise_tls_wifi: () => ({
		type: 'object',
		description: '',
		required: ['client_certificate_file', 'private_key_file', 'ssid'],
		properties: {
			ca_certificate_file: {
				type: 'string',
				description:
					'A File ID representing a PEM file containing the server certificate',
				maxLength: 5000,
			},
			client_certificate_file: {
				type: 'string',
				description:
					'A File ID representing a PEM file containing the client certificate',
				maxLength: 5000,
			},
			private_key_file: {
				type: 'string',
				description:
					'A File ID representing a PEM file containing the client RSA private key',
				maxLength: 5000,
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
	}),
	terminal_configuration_configuration_resource_offline_config: () => ({
		type: 'object',
		description: '',
		required: ['enabled'],
		properties: {
			enabled: {
				type: 'boolean',
				nullable: true,
				description:
					'Determines whether to allow transactions to be collected while reader is offline. Defaults to false.',
			},
		},
	}),
	terminal_configuration_configuration_resource_personal_psk_wifi: () => ({
		type: 'object',
		description: '',
		required: ['password', 'ssid'],
		properties: {
			password: {
				type: 'string',
				description: 'Password for connecting to the WiFi network',
				maxLength: 5000,
			},
			ssid: {
				type: 'string',
				description: 'Name of the WiFi network',
				maxLength: 5000,
			},
		},
	}),
	terminal_configuration_configuration_resource_reader_security_config: () => ({
		type: 'object',
		description: '',
		required: ['admin_menu_passcode'],
		properties: {
			admin_menu_passcode: {
				type: 'string',
				description: "Passcode used to access a reader's admin menu.",
				maxLength: 5000,
			},
		},
	}),
	terminal_configuration_configuration_resource_reboot_window: () => ({
		type: 'object',
		description: '',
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
	}),
	terminal_configuration_configuration_resource_tipping: () => ({
		type: 'object',
		description: '',
		properties: {
			aed: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			aud: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			cad: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			chf: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			czk: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			dkk: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			eur: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			gbp: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			gip: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			hkd: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			huf: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			jpy: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			mxn: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			myr: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			nok: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			nzd: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			pln: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			ron: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			sek: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			sgd: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
			usd: {
				$ref: 'terminal_configuration_configuration_resource_currency_specific_config',
			},
		},
	}),
	terminal_configuration_configuration_resource_wifi_config: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			enterprise_eap_peap: {
				$ref: 'terminal_configuration_configuration_resource_enterprise_peap_wifi',
			},
			enterprise_eap_tls: {
				$ref: 'terminal_configuration_configuration_resource_enterprise_tls_wifi',
			},
			personal_psk: {
				$ref: 'terminal_configuration_configuration_resource_personal_psk_wifi',
			},
			type: {
				type: 'string',
				description:
					'Security type of the WiFi network. The hash with the corresponding name contains the credentials for this security type.',
				enum: ['enterprise_eap_peap', 'enterprise_eap_tls', 'personal_psk'],
			},
		},
	}),
	terminal_onboarding_link_apple_terms_and_conditions: () => ({
		type: 'object',
		description:
			'Options associated with the Apple Terms and Conditions link type.',
		required: ['allow_relinking', 'merchant_display_name'],
		properties: {
			allow_relinking: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the link should also support users relinking their Apple account.',
			},
			merchant_display_name: {
				type: 'string',
				description:
					"The business name of the merchant accepting Apple's Terms and Conditions.",
				maxLength: 5000,
			},
		},
	}),
	terminal_onboarding_link_link_options: () => ({
		type: 'object',
		description:
			'Link type options associated with the current onboarding link object.',
		required: ['apple_terms_and_conditions'],
		properties: {
			apple_terms_and_conditions: {
				nullable: true,
				description:
					'The options associated with the Apple Terms and Conditions link type.',
				anyOf: [
					{ $ref: 'terminal_onboarding_link_apple_terms_and_conditions' },
				],
			},
		},
	}),
	terminal_reader_reader_resource_cart: () => ({
		type: 'object',
		description: 'Represents a cart to be displayed on the reader',
		required: ['currency', 'line_items', 'tax', 'total'],
		properties: {
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			line_items: {
				type: 'array',
				description: 'List of line items in the cart.',
				items: { $ref: 'terminal_reader_reader_resource_line_item' },
			},
			tax: {
				type: 'integer',
				nullable: true,
				description:
					'Tax amount for the entire cart. A positive integer in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
			},
			total: {
				type: 'integer',
				description:
					'Total amount for the entire cart, including tax. A positive integer in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
			},
		},
	}),
	terminal_reader_reader_resource_choice: () => ({
		type: 'object',
		description: 'Choice to be selected on a Reader',
		required: ['id', 'style', 'text'],
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					'The identifier for the selected choice. Maximum 50 characters.',
				maxLength: 5000,
			},
			style: {
				type: 'string',
				nullable: true,
				description:
					'The button style for the choice. Can be `primary` or `secondary`.',
				enum: ['primary', 'secondary'],
			},
			text: {
				type: 'string',
				description: 'The text to be selected. Maximum 30 characters.',
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_collect_config: () => ({
		type: 'object',
		description:
			'Represents a per-transaction override of a reader configuration',
		properties: {
			enable_customer_cancellation: {
				type: 'boolean',
				description:
					'Enable customer-initiated cancellation when processing this payment.',
			},
			skip_tipping: {
				type: 'boolean',
				description:
					'Override showing a tipping selection screen on this transaction.',
			},
			tipping: { $ref: 'terminal_reader_reader_resource_tipping_config' },
		},
	}),
	terminal_reader_reader_resource_collect_inputs_action: () => ({
		type: 'object',
		description: 'Represents a reader action to collect customer inputs',
		required: ['inputs', 'metadata'],
		properties: {
			inputs: {
				type: 'array',
				description: 'List of inputs to be collected.',
				items: { $ref: 'terminal_reader_reader_resource_input' },
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
		},
	}),
	terminal_reader_reader_resource_collect_payment_method_action: () => ({
		type: 'object',
		description: 'Represents a reader action to collect a payment method',
		required: ['payment_intent'],
		properties: {
			collect_config: {
				$ref: 'terminal_reader_reader_resource_collect_config',
			},
			payment_intent: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_intent object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'Most recent PaymentIntent processed by the reader.',
			},
			payment_method: { $ref: 'payment_method' },
		},
	}),
	terminal_reader_reader_resource_confirm_config: () => ({
		type: 'object',
		description:
			'Represents a per-transaction override of a reader configuration',
		properties: {
			return_url: {
				type: 'string',
				description:
					"If the customer doesn't abandon authenticating the payment, they're redirected to this URL after completion.",
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_confirm_payment_intent_action: () => ({
		type: 'object',
		description: 'Represents a reader action to confirm a payment',
		required: ['payment_intent'],
		properties: {
			confirm_config: {
				$ref: 'terminal_reader_reader_resource_confirm_config',
			},
			payment_intent: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_intent object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'Most recent PaymentIntent processed by the reader.',
			},
		},
	}),
	terminal_reader_reader_resource_custom_text: () => ({
		type: 'object',
		description:
			'Represents custom text to be displayed when collecting the input using a reader',
		required: ['description', 'skip_button', 'submit_button', 'title'],
		properties: {
			description: {
				type: 'string',
				nullable: true,
				description: 'Customize the default description for this input',
				maxLength: 5000,
			},
			skip_button: {
				type: 'string',
				nullable: true,
				description: "Customize the default label for this input's skip button",
				maxLength: 5000,
			},
			submit_button: {
				type: 'string',
				nullable: true,
				description:
					"Customize the default label for this input's submit button",
				maxLength: 5000,
			},
			title: {
				type: 'string',
				nullable: true,
				description: 'Customize the default title for this input',
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_email: () => ({
		type: 'object',
		description: 'Information about a email being collected using a reader',
		required: ['value'],
		properties: {
			value: {
				type: 'string',
				nullable: true,
				description: 'The collected email address',
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_file_metadata: () => ({
		type: 'object',
		description: 'Metadata of an uploaded file',
		required: ['created_at', 'filename', 'size', 'type'],
		properties: {
			created_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Creation time of the object (in seconds since the Unix epoch).',
			},
			filename: {
				type: 'string',
				description:
					'The original name of the uploaded file (e.g. `receipt.png`).',
				maxLength: 5000,
			},
			size: {
				type: 'integer',
				description: 'The size (in bytes) of the uploaded file.',
			},
			type: {
				type: 'string',
				description: 'The format of the uploaded file.',
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_input: () => ({
		type: 'object',
		description: 'Represents an input to be collected using the reader',
		required: ['custom_text', 'required', 'toggles', 'type'],
		properties: {
			custom_text: {
				nullable: true,
				description: 'Default text of input being collected.',
				anyOf: [{ $ref: 'terminal_reader_reader_resource_custom_text' }],
			},
			email: { $ref: 'terminal_reader_reader_resource_email' },
			numeric: { $ref: 'terminal_reader_reader_resource_numeric' },
			phone: { $ref: 'terminal_reader_reader_resource_phone' },
			required: {
				type: 'boolean',
				nullable: true,
				description:
					'Indicate that this input is required, disabling the skip button.',
			},
			selection: { $ref: 'terminal_reader_reader_resource_selection' },
			signature: { $ref: 'terminal_reader_reader_resource_signature' },
			skipped: {
				type: 'boolean',
				description: 'Indicate that this input was skipped by the user.',
			},
			text: { $ref: 'terminal_reader_reader_resource_text' },
			toggles: {
				type: 'array',
				nullable: true,
				description:
					'List of toggles being collected. Values are present if collection is complete.',
				items: { $ref: 'terminal_reader_reader_resource_toggle' },
			},
			type: {
				type: 'string',
				description: 'Type of input being collected.',
				enum: ['email', 'numeric', 'phone', 'selection', 'signature', 'text'],
			},
		},
	}),
	terminal_reader_reader_resource_line_item: () => ({
		type: 'object',
		description: 'Represents a line item to be displayed on the reader',
		required: ['amount', 'description', 'quantity'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The amount of the line item. A positive integer in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
			},
			description: {
				type: 'string',
				description: 'Description of the line item.',
				maxLength: 5000,
			},
			quantity: {
				type: 'integer',
				description: 'The quantity of the line item.',
			},
		},
	}),
	terminal_reader_reader_resource_numeric: () => ({
		type: 'object',
		description: 'Information about a number being collected using a reader',
		required: ['value'],
		properties: {
			value: {
				type: 'string',
				nullable: true,
				description: 'The collected number',
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_phone: () => ({
		type: 'object',
		description:
			'Information about a phone number being collected using a reader',
		required: ['value'],
		properties: {
			value: {
				type: 'string',
				nullable: true,
				description: 'The collected phone number',
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_print_content: () => ({
		type: 'object',
		description: 'Represents a reader action to print content',
		required: ['type'],
		properties: {
			image: { $ref: 'terminal_reader_reader_resource_file_metadata' },
			type: {
				type: 'string',
				description:
					'The type of content to print. Currently supports `image`.',
				enum: ['image'],
			},
		},
	}),
	terminal_reader_reader_resource_process_config: () => ({
		type: 'object',
		description:
			'Represents a per-transaction override of a reader configuration',
		properties: {
			enable_customer_cancellation: {
				type: 'boolean',
				description:
					'Enable customer-initiated cancellation when processing this payment.',
			},
			return_url: {
				type: 'string',
				description:
					"If the customer doesn't abandon authenticating the payment, they're redirected to this URL after completion.",
				maxLength: 5000,
			},
			skip_tipping: {
				type: 'boolean',
				description:
					'Override showing a tipping selection screen on this transaction.',
			},
			tipping: { $ref: 'terminal_reader_reader_resource_tipping_config' },
		},
	}),
	terminal_reader_reader_resource_process_payment_intent_action: () => ({
		type: 'object',
		description: 'Represents a reader action to process a payment intent',
		required: ['payment_intent'],
		properties: {
			payment_intent: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_intent object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'Most recent PaymentIntent processed by the reader.',
			},
			process_config: {
				$ref: 'terminal_reader_reader_resource_process_config',
			},
		},
	}),
	terminal_reader_reader_resource_process_setup_config: () => ({
		type: 'object',
		description: 'Represents a per-setup override of a reader configuration',
		properties: {
			enable_customer_cancellation: {
				type: 'boolean',
				description:
					'Enable customer-initiated cancellation when processing this SetupIntent.',
			},
		},
	}),
	terminal_reader_reader_resource_process_setup_intent_action: () => ({
		type: 'object',
		description: 'Represents a reader action to process a setup intent',
		required: ['setup_intent'],
		properties: {
			generated_card: {
				type: 'string',
				description:
					'ID of a card PaymentMethod generated from the card_present PaymentMethod that may be attached to a Customer for future transactions. Only present if it was possible to generate a card PaymentMethod.',
				maxLength: 5000,
			},
			process_config: {
				$ref: 'terminal_reader_reader_resource_process_setup_config',
			},
			setup_intent: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded setup_intent object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'Most recent SetupIntent processed by the reader.',
			},
		},
	}),
	terminal_reader_reader_resource_reader_action: () => ({
		type: 'object',
		description: 'Represents an action performed by the reader',
		required: [
			'api_error',
			'failure_code',
			'failure_message',
			'status',
			'type',
		],
		properties: {
			api_error: {
				nullable: true,
				description:
					'The reader action failed due to an [API error](https://docs.stripe.com/api/errors). Only present when `status` is `failed` and the underlying failure was an API error. Avoid parsing the `message` field for programmatic logic; use `type` or `code` instead. The `message` field is for display to humans only and may be updated at anytime. Requires [reader version](https://docs.stripe.com/terminal/readers/stripe-reader-s700-s710#reader-software-version) 2.42 or later. Readers on older versions always return null.',
				anyOf: [{ $ref: 'api_errors' }],
			},
			collect_inputs: {
				$ref: 'terminal_reader_reader_resource_collect_inputs_action',
			},
			collect_payment_method: {
				$ref: 'terminal_reader_reader_resource_collect_payment_method_action',
			},
			confirm_payment_intent: {
				$ref: 'terminal_reader_reader_resource_confirm_payment_intent_action',
			},
			failure_code: {
				type: 'string',
				nullable: true,
				description: 'Failure code, only set if status is `failed`.',
				maxLength: 5000,
			},
			failure_message: {
				type: 'string',
				nullable: true,
				description:
					'Detailed failure message, only set if status is `failed`.',
				maxLength: 5000,
			},
			print_content: { $ref: 'terminal_reader_reader_resource_print_content' },
			process_payment_intent: {
				$ref: 'terminal_reader_reader_resource_process_payment_intent_action',
			},
			process_setup_intent: {
				$ref: 'terminal_reader_reader_resource_process_setup_intent_action',
			},
			refund_payment: {
				$ref: 'terminal_reader_reader_resource_refund_payment_action',
			},
			set_reader_display: {
				$ref: 'terminal_reader_reader_resource_set_reader_display_action',
			},
			status: {
				type: 'string',
				description: 'Status of the action performed by the reader.',
				enum: ['failed', 'in_progress', 'succeeded'],
			},
			type: {
				type: 'string',
				description: 'Type of action performed by the reader.',
				enum: [
					'collect_inputs',
					'collect_payment_method',
					'confirm_payment_intent',
					'print_content',
					'process_payment_intent',
					'process_setup_intent',
					'refund_payment',
					'set_reader_display',
				],
			},
		},
	}),
	terminal_reader_reader_resource_refund_payment_action: () => ({
		type: 'object',
		description: 'Represents a reader action to refund a payment',
		properties: {
			amount: { type: 'integer', description: 'The amount being refunded.' },
			charge: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded charge object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'Charge that is being refunded.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			payment_intent: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_intent object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'Payment intent that is being refunded.',
			},
			reason: {
				type: 'string',
				description: 'The reason for the refund.',
				enum: ['duplicate', 'fraudulent', 'requested_by_customer'],
			},
			refund: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded refund object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'Unique identifier for the refund object.',
			},
			refund_application_fee: {
				type: 'boolean',
				description:
					'Boolean indicating whether the application fee should be refunded when refunding this charge. If a full charge refund is given, the full application fee will be refunded. Otherwise, the application fee will be refunded in an amount proportional to the amount of the charge refunded. An application fee can be refunded only by the application that created the charge.',
			},
			refund_payment_config: {
				$ref: 'terminal_reader_reader_resource_refund_payment_config',
			},
			reverse_transfer: {
				type: 'boolean',
				description:
					'Boolean indicating whether the transfer should be reversed when refunding this charge. The transfer will be reversed proportionally to the amount being refunded (either the entire or partial amount). A transfer can be reversed only by the application that created the charge.',
			},
		},
	}),
	terminal_reader_reader_resource_refund_payment_config: () => ({
		type: 'object',
		description:
			'Represents a per-transaction override of a reader configuration',
		properties: {
			enable_customer_cancellation: {
				type: 'boolean',
				description:
					'Enable customer-initiated cancellation when refunding this payment.',
			},
		},
	}),
	terminal_reader_reader_resource_selection: () => ({
		type: 'object',
		description: 'Information about a selection being collected using a reader',
		required: ['choices', 'id', 'text'],
		properties: {
			choices: {
				type: 'array',
				description: 'List of possible choices to be selected',
				items: { $ref: 'terminal_reader_reader_resource_choice' },
			},
			id: {
				type: 'string',
				nullable: true,
				description: 'The id of the selected choice',
				maxLength: 5000,
			},
			text: {
				type: 'string',
				nullable: true,
				description: 'The text of the selected choice',
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_set_reader_display_action: () => ({
		type: 'object',
		description: 'Represents a reader action to set the reader display',
		required: ['cart', 'type'],
		properties: {
			cart: {
				nullable: true,
				description:
					'Cart object to be displayed by the reader, including line items, amounts, and currency.',
				anyOf: [{ $ref: 'terminal_reader_reader_resource_cart' }],
			},
			type: {
				type: 'string',
				description:
					'Type of information to be displayed by the reader. Only `cart` is currently supported.',
				enum: ['cart'],
			},
		},
	}),
	terminal_reader_reader_resource_signature: () => ({
		type: 'object',
		description: 'Information about a signature being collected using a reader',
		required: ['value'],
		properties: {
			value: {
				type: 'string',
				nullable: true,
				description: 'The File ID of a collected signature image',
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_text: () => ({
		type: 'object',
		description: 'Information about text being collected using a reader',
		required: ['value'],
		properties: {
			value: {
				type: 'string',
				nullable: true,
				description: 'The collected text value',
				maxLength: 5000,
			},
		},
	}),
	terminal_reader_reader_resource_tipping_config: () => ({
		type: 'object',
		description: 'Represents a per-transaction tipping configuration',
		properties: {
			amount_eligible: {
				type: 'integer',
				description:
					'Amount used to calculate tip suggestions on tipping selection screen for this transaction. Must be a positive integer in the smallest currency unit (e.g., 100 cents to represent $1.00 or 100 to represent ¥100, a zero-decimal currency).',
			},
		},
	}),
	terminal_reader_reader_resource_toggle: () => ({
		type: 'object',
		description: "Information about an input's toggle",
		required: ['default_value', 'description', 'title', 'value'],
		properties: {
			default_value: {
				type: 'string',
				nullable: true,
				description:
					"The toggle's default value. Can be `enabled` or `disabled`.",
				enum: ['disabled', 'enabled'],
			},
			description: {
				type: 'string',
				nullable: true,
				description: "The toggle's description text. Maximum 50 characters.",
				maxLength: 5000,
			},
			title: {
				type: 'string',
				nullable: true,
				description: "The toggle's title text. Maximum 50 characters.",
				maxLength: 5000,
			},
			value: {
				type: 'string',
				nullable: true,
				description:
					"The toggle's collected value. Can be `enabled` or `disabled`.",
				enum: ['disabled', 'enabled'],
			},
		},
	}),
	'test_helpers.test_clock': () => ({
		type: 'object',
		description:
			'A test clock enables deterministic control over objects in testmode. With a test clock, you can create objects at a frozen time in the past or future, and advance to a specific future time to observe webhooks and state changes. After the clock advances, you can either validate the current state of your scenario (and test your assumptions), change the current state of your scenario (and test more complex scenarios), or keep advancing forward in time.',
		required: [
			'created',
			'deletes_after',
			'frozen_time',
			'id',
			'livemode',
			'name',
			'object',
			'status',
			'status_details',
		],
		properties: {
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			deletes_after: {
				type: 'integer',
				format: 'unix-time',
				description: 'Time at which this clock is scheduled to auto delete.',
			},
			frozen_time: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which all objects belonging to this clock are frozen.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			name: {
				type: 'string',
				nullable: true,
				description: 'The custom name supplied at creation.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['test_helpers.test_clock'],
			},
			status: {
				type: 'string',
				description: 'The status of the Test Clock.',
				enum: ['advancing', 'internal_failure', 'ready'],
			},
			status_details: {
				$ref: 'billing_clocks_resource_status_details_status_details',
			},
		},
	}),
	'three_d_secure.authentication': () => ({
		type: 'object',
		description:
			'The Standalone 3DS API allows you to run EMV 3D Secure (3DS) authentication using Stripe while authorizing the payment with any PSP. Related guide: [Standalone 3DS](https://docs.stripe.com/payments/3d-secure/standalone-3d-secure)',
		required: [
			'channel',
			'created',
			'directory_server',
			'id',
			'livemode',
			'message_category',
			'metadata',
			'object',
			'payment_method',
			'status',
		],
		properties: {
			acquirer_details: {
				$ref: 'three_d_secure_standalone_resource_acquirer_details',
			},
			amount: {
				type: 'integer',
				description: 'The amount for this 3DS Authentication.',
			},
			challenge_url: {
				type: 'string',
				description:
					'The URL for presenting a challenge to your cardholder, present if status is requires_challenge.',
				maxLength: 5000,
			},
			channel: { $ref: 'three_d_secure_standalone_resource_channel' },
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			directory_server: {
				type: 'string',
				description:
					'The 3DS directory server with which this 3DS Authentication was processed.',
				enum: [
					'american_express',
					'cartes_bancaires',
					'discover',
					'mastercard',
					'visa',
				],
			},
			fingerprinting_url: {
				type: 'string',
				description:
					'The URL for performing issuer fingerprinting, present if fingerprinting is supported for the given payment method.',
				maxLength: 5000,
			},
			flow_preference: {
				$ref: 'three_d_secure_standalone_resource_flow_preference',
			},
			future_usage: { $ref: 'three_d_secure_standalone_resource_future_usage' },
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			message_category: {
				type: 'string',
				description:
					'Indicates whether this 3DS Authentication is being performed for a payment or non-payment use case.',
				enum: ['non_payment_authentication', 'payment_authentication'],
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['three_d_secure.authentication'],
			},
			outcome: {
				type: 'string',
				description: 'The outcome of this 3DS Authentication.',
				enum: [
					'abandoned',
					'attempt_acknowledged',
					'authenticated',
					'canceled',
					'denied',
					'informational',
					'internal_error',
					'not_supported',
					'not_triggered',
					'processing_error',
					'rejected',
				],
			},
			outcome_details: {
				$ref: 'three_d_secure_standalone_resource_outcome_details',
			},
			payment_method: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'ID of the payment method (a PaymentMethod object) to attach to this 3DS Authentication.',
			},
			reason: {
				type: 'string',
				description: 'The reason for invoking this 3DS Authentication.',
				enum: [
					'cardholder_authentication',
					'issuer_requested',
					'liability_shift',
					'processing_costs',
					'regulatory_compliance',
				],
			},
			shipping_address: {
				$ref: 'three_d_secure_standalone_resource_shipping_address',
			},
			status: {
				type: 'string',
				description: 'Status of this Authentication.',
				enum: [
					'canceled',
					'error',
					'failed',
					'requires_challenge',
					'requires_submission',
					'succeeded',
				],
			},
		},
	}),
	three_d_secure_details: () => ({
		type: 'object',
		description: '',
		required: [
			'authentication_flow',
			'electronic_commerce_indicator',
			'result',
			'result_reason',
			'transaction_id',
			'version',
		],
		properties: {
			authentication_flow: {
				type: 'string',
				nullable: true,
				description:
					'For authenticated transactions: how the customer was authenticated by the issuing bank.',
				enum: ['challenge', 'frictionless'],
			},
			electronic_commerce_indicator: {
				type: 'string',
				nullable: true,
				description:
					'The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.',
				enum: ['01', '02', '05', '06', '07'],
			},
			result: {
				type: 'string',
				nullable: true,
				description: 'Indicates the outcome of 3D Secure authentication.',
				enum: [
					'attempt_acknowledged',
					'authenticated',
					'data_share_only',
					'exempted',
					'failed',
					'not_supported',
					'processing_error',
				],
			},
			result_reason: {
				type: 'string',
				nullable: true,
				description:
					'Additional information about why 3D Secure succeeded or failed based on the `result`.',
				enum: [
					'abandoned',
					'bypassed',
					'canceled',
					'card_not_enrolled',
					'network_not_supported',
					'protocol_error',
					'rejected',
				],
			},
			transaction_id: {
				type: 'string',
				nullable: true,
				description:
					'The 3D Secure 1 XID or 3D Secure 2 Directory Server Transaction ID (dsTransId) for this payment.',
				maxLength: 5000,
			},
			version: {
				type: 'string',
				nullable: true,
				description: 'The version of 3D Secure that was used.',
				enum: ['1.0.2', '2.1.0', '2.2.0', '2.3.0', '2.3.1'],
			},
		},
	}),
	three_d_secure_details_charge: () => ({
		type: 'object',
		description: '',
		required: [
			'authentication_flow',
			'electronic_commerce_indicator',
			'exemption_indicator',
			'result',
			'result_reason',
			'transaction_id',
			'version',
		],
		properties: {
			authentication_flow: {
				type: 'string',
				nullable: true,
				description:
					'For authenticated transactions: how the customer was authenticated by the issuing bank.',
				enum: ['challenge', 'frictionless'],
			},
			electronic_commerce_indicator: {
				type: 'string',
				nullable: true,
				description:
					'The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.',
				enum: ['01', '02', '05', '06', '07'],
			},
			exemption_indicator: {
				type: 'string',
				nullable: true,
				description:
					'The exemption requested via 3DS and accepted by the issuer at authentication time.',
				enum: ['low_risk', 'none'],
			},
			exemption_indicator_applied: {
				type: 'boolean',
				description:
					"Whether Stripe requested the value of `exemption_indicator` in the transaction. This will depend on the outcome of Stripe's internal risk assessment.",
			},
			result: {
				type: 'string',
				nullable: true,
				description: 'Indicates the outcome of 3D Secure authentication.',
				enum: [
					'attempt_acknowledged',
					'authenticated',
					'data_share_only',
					'exempted',
					'failed',
					'not_supported',
					'processing_error',
				],
			},
			result_reason: {
				type: 'string',
				nullable: true,
				description:
					'Additional information about why 3D Secure succeeded or failed based on the `result`.',
				enum: [
					'abandoned',
					'bypassed',
					'canceled',
					'card_not_enrolled',
					'network_not_supported',
					'protocol_error',
					'rejected',
				],
			},
			transaction_id: {
				type: 'string',
				nullable: true,
				description:
					'The 3D Secure 1 XID or 3D Secure 2 Directory Server Transaction ID (dsTransId) for this payment.',
				maxLength: 5000,
			},
			version: {
				type: 'string',
				nullable: true,
				description: 'The version of 3D Secure that was used.',
				enum: ['1.0.2', '2.1.0', '2.2.0', '2.3.0', '2.3.1'],
			},
		},
	}),
	three_d_secure_standalone_resource_acquirer_details: () => ({
		type: 'object',
		description:
			'Contains additional details about the acquirer for a 3DS Authentication.',
		properties: {
			acquirer_bin: {
				type: 'string',
				description: 'The Acquirer BIN (specific to the directory_server).',
				maxLength: 5000,
			},
			acquirer_country: {
				type: 'string',
				description:
					'The two-letter country code of the acquirer ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
				maxLength: 5000,
			},
			acquirer_merchant_id: {
				type: 'string',
				description:
					'The Merchant ID (or Card Acceptor ID) that your acquirer assigned you (specific to the directory_server).',
				maxLength: 5000,
			},
			mcc: {
				type: 'string',
				description:
					'The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) as defined by each payment system or directory server.',
				maxLength: 5000,
			},
			merchant_name: {
				type: 'string',
				description:
					'The merchant name assigned by the acquirer or payment system. Same name used in the authorization message as defined in [ISO 8583](https://en.wikipedia.org/wiki/ISO_8583).',
				maxLength: 5000,
			},
			requestor_id: {
				type: 'string',
				description:
					'Requestor ID if you’re enrolled in the card network’s 3DS program. Otherwise, you can omit this field because Stripe assigns a Requestor ID with the card networks.',
				maxLength: 5000,
			},
		},
	}),
	three_d_secure_standalone_resource_browser_details: () => ({
		type: 'object',
		description:
			'Contains details on the browser for a standalone 3DS Authentication.',
		required: [
			'accept_header',
			'ip_address',
			'javascript_enabled',
			'language',
			'user_agent',
		],
		properties: {
			accept_header: {
				type: 'string',
				description: "The HTTP accept headers from the cardholder's browser.",
				maxLength: 5000,
			},
			color_depth: {
				type: 'integer',
				description: 'The color depth of the cardholder’s screen.',
			},
			ip_address: {
				type: 'string',
				description: 'The IP address of the browser.',
				maxLength: 5000,
			},
			java_enabled: {
				type: 'boolean',
				description: 'The cardholder browser’s ability to execute Java.',
			},
			javascript_enabled: {
				type: 'boolean',
				description: 'The cardholder browser’s ability to execute JavaScript.',
			},
			language: {
				type: 'string',
				description:
					'An IETF BCP 47 language tag representing the browser language.',
				maxLength: 5000,
			},
			screen_height: {
				type: 'integer',
				description: 'The total height of the cardholder’s screen in pixels.',
			},
			screen_width: {
				type: 'integer',
				description: 'The total width of the cardholder’s screen in pixels.',
			},
			timezone_offset: {
				type: 'integer',
				description:
					'The time difference between UTC time and the local time of the cardholder’s browser, in minutes.',
			},
			user_agent: {
				type: 'string',
				description: 'The browser user agent.',
				maxLength: 5000,
			},
		},
	}),
	three_d_secure_standalone_resource_cartes_bancaires: () => ({
		type: 'object',
		description:
			'Contains details for Cartes Bancaires specific fields in the authentication outcomes.',
		required: ['avalgo', 'cb_exemption', 'cb_score'],
		properties: {
			avalgo: {
				type: 'string',
				description:
					"The cryptogram calculation algorithm used by the card Issuer's ACS to calculate the Authentication cryptogram. Also known as cavvAlgorithm. ARes/RReq messageExtension: `CB-AVALGO`",
				maxLength: 5000,
			},
			cb_exemption: {
				type: 'string',
				nullable: true,
				description:
					'The exemption indicator returned from Cartes Bancaires in the ARes. This is a 3 byte bitmap (lowest significant byte first and most significant bit first) that has been Base64 encoded. String (4 characters). ARes message extension: `CB-EXEMPTION`',
				maxLength: 5000,
			},
			cb_score: {
				type: 'string',
				nullable: true,
				description:
					'The risk score returned from Cartes Bancaires in the ARes. Numeric value 0-99. ARes/RReq message extension: `CB-SCORE`',
				maxLength: 5000,
			},
		},
	}),
	three_d_secure_standalone_resource_challenge_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description:
					'Type of challenge flow you requested for this 3DS Authentication.',
				enum: ['mandated', 'preferred'],
			},
		},
	}),
	three_d_secure_standalone_resource_channel: () => ({
		type: 'object',
		description:
			'Contains details on the channel used (browser, 3RI) for a standalone 3DS Authentication.',
		required: ['type'],
		properties: {
			browser: { $ref: 'three_d_secure_standalone_resource_browser_details' },
			three_r_i: {
				$ref: 'three_d_secure_standalone_resource_three_ri_details',
			},
			type: {
				type: 'string',
				description:
					'Type of channel you would prefer to use for this 3DS Authentication. Only browser.',
				enum: ['browser', 'three_r_i'],
			},
		},
	}),
	three_d_secure_standalone_resource_data_share_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description:
					'Type of data share flow you requested for this 3DS Authentication.',
				enum: ['ds_specific', 'emv_standard'],
			},
		},
	}),
	three_d_secure_standalone_resource_expiry: () => ({
		type: 'object',
		description: 'Information about recurring payment expiry',
		required: ['type'],
		properties: {
			date: { type: 'string', maxLength: 5000 },
			type: { type: 'string', enum: ['date', 'never'] },
		},
	}),
	three_d_secure_standalone_resource_flow_preference: () => ({
		type: 'object',
		description:
			'Contains details of the flow preference used for a standalone 3DS Authentication.',
		required: ['type'],
		properties: {
			challenge: {
				$ref: 'three_d_secure_standalone_resource_challenge_details',
			},
			data_share: {
				$ref: 'three_d_secure_standalone_resource_data_share_details',
			},
			frictionless: {
				$ref: 'three_d_secure_standalone_resource_frictionless_details',
			},
			type: {
				type: 'string',
				description: 'Type of flow you requested for this 3DS Authentication.',
				enum: ['challenge', 'data_share', 'frictionless'],
			},
		},
	}),
	three_d_secure_standalone_resource_frictionless_details: () => ({
		type: 'object',
		description: '',
		required: ['type'],
		properties: {
			type: {
				type: 'string',
				description:
					'Type of frictionless flow you requested for this 3DS Authentication.',
				enum: ['low_risk', 'none'],
			},
		},
	}),
	three_d_secure_standalone_resource_future_usage: () => ({
		type: 'object',
		description:
			'Contains information about the future authorisations related to this authentication',
		required: ['type'],
		properties: {
			installment: { $ref: 'three_d_secure_standalone_resource_installment' },
			recurring: { $ref: 'three_d_secure_standalone_resource_recurring' },
			type: {
				type: 'string',
				description:
					'The type of future usage declared for this 3DS Authentication.',
				enum: ['card_on_file', 'installment', 'recurring'],
			},
		},
	}),
	three_d_secure_standalone_resource_installment: () => ({
		type: 'object',
		description: 'Details about installment payments',
		required: ['expiry', 'interval', 'interval_count', 'number'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'A non-negative integer representing the amount in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
			},
			expiry: { $ref: 'three_d_secure_standalone_resource_expiry' },
			interval: {
				type: 'string',
				description: 'The unit of time for `interval_count`.',
				enum: ['day'],
			},
			interval_count: {
				type: 'integer',
				description:
					'The minimum number of time intervals between authorizations.',
			},
			number: {
				type: 'integer',
				description: 'The maximum number of installments.',
			},
		},
	}),
	three_d_secure_standalone_resource_network_details: () => ({
		type: 'object',
		description: 'Contains details specific to the individual network.',
		properties: {
			cartes_bancaires: {
				$ref: 'three_d_secure_standalone_resource_cartes_bancaires',
			},
		},
	}),
	three_d_secure_standalone_resource_outcome_details: () => ({
		type: 'object',
		description:
			'Contains details on the result for a standalone 3DS Authentication.',
		required: ['protocol_version', 'three_ds_server_transaction_id'],
		properties: {
			acs_transaction_id: {
				type: 'string',
				description:
					'Universally unique transaction identifier assigned by the issuer to identify the transaction.',
				maxLength: 5000,
			},
			ares: {
				type: 'string',
				description:
					"The Authentication Response Message (ARes) is the issuer's response to the AReq message.",
				maxLength: 5000,
			},
			ares_trans_status: {
				type: 'string',
				description: 'TransStatus field on the ARes',
				enum: ['A', 'C', 'D', 'I', 'N', 'R', 'S', 'U', 'Y'],
			},
			cryptogram: {
				type: 'string',
				description:
					'A 28-character Base64 string proving that 3DS was completed. Store this value securely, and don’t reuse it for multiple authorizations.',
				maxLength: 5000,
			},
			ds_transaction_id: {
				type: 'string',
				description: 'The 3DS2 Directory Server Transaction ID.',
				maxLength: 5000,
			},
			eci: {
				type: 'string',
				description:
					'Electronic Commerce Indicator provided by the issuer to indicate the result of this 3DS Authentication.',
				maxLength: 5000,
			},
			network_details: {
				$ref: 'three_d_secure_standalone_resource_network_details',
			},
			protocol_version: {
				type: 'string',
				description:
					'The 3DS protocol version used for this 3DS Authentication.',
				enum: ['2.1.0', '2.2.0', '2.3.1'],
			},
			requestor_challenge_indicator: {
				type: 'string',
				description:
					'The indicator provided to the issuer by Stripe in the AReq that indicates whether a challenge is requested for this Authentication. This indicator should match the flow_preference you specified but may be overridden (for compliance reasons for example).',
				enum: ['01', '02', '03', '04', '05', '06'],
			},
			rreq: {
				type: 'string',
				description:
					'The Results Request Message (RReq) communicates the results of the authentication or verification.',
				maxLength: 5000,
			},
			rreq_trans_status: {
				type: 'string',
				description: 'TransStatus field on the RReq',
				enum: ['A', 'C', 'D', 'I', 'N', 'R', 'S', 'U', 'Y'],
			},
			three_ds_server_transaction_id: {
				type: 'string',
				description:
					'Universally unique transaction identifier assigned by Stripe to identify the transaction.',
				maxLength: 5000,
			},
		},
	}),
	three_d_secure_standalone_resource_recurring: () => ({
		type: 'object',
		description: 'Details about recurring payments',
		required: ['expiry', 'interval', 'interval_count'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'A non-negative integer representing the amount in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
			},
			expiry: { $ref: 'three_d_secure_standalone_resource_expiry' },
			interval: {
				type: 'string',
				description: 'The unit of time for `interval_count`.',
				enum: ['day'],
			},
			interval_count: {
				type: 'integer',
				description:
					'The minimum number of time intervals between authorizations.',
			},
		},
	}),
	three_d_secure_standalone_resource_shipping_address: () => ({
		type: 'object',
		description:
			'Contains details about the shipping address for a 3DS Authentication.',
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
					'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
				maxLength: 5000,
			},
		},
	}),
	three_d_secure_standalone_resource_three_ri_details: () => ({
		type: 'object',
		description: 'Contains details for a 3RI standalone 3DS Authentication.',
		required: ['previous_authentication', 'type'],
		properties: {
			previous_authentication: {
				type: 'string',
				description:
					'ID of the previous initial authenticated 3DS Authentication object.',
				maxLength: 5000,
			},
			type: {
				type: 'string',
				description: 'Type of the 3RI Authentication.',
				enum: [
					'delayed_shipment',
					'other_payment',
					'recurring',
					'split_shipment',
				],
			},
		},
	}),
	three_d_secure_usage: () => ({
		type: 'object',
		description: '',
		required: ['supported'],
		properties: {
			supported: {
				type: 'boolean',
				description: 'Whether 3D Secure is supported on this card.',
			},
		},
	}),
	thresholds_resource_usage_alert_filter: () => ({
		type: 'object',
		description: '',
		required: ['customer', 'type'],
		properties: {
			customer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded customer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'Limit the scope of the alert to this customer ID',
			},
			type: { type: 'string', enum: ['customer'] },
		},
	}),
	thresholds_resource_usage_threshold_config: () => ({
		type: 'object',
		description:
			'The usage threshold alert configuration enables setting up alerts for when a certain usage threshold on a specific meter is crossed.',
		required: ['filters', 'gte', 'meter', 'recurrence'],
		properties: {
			filters: {
				type: 'array',
				nullable: true,
				description:
					'The filters allow limiting the scope of this usage alert. You can only specify up to one filter at this time.',
				items: { $ref: 'thresholds_resource_usage_alert_filter' },
			},
			gte: {
				type: 'integer',
				description: 'The value at which this alert will trigger.',
			},
			meter: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded billing.meter object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The [Billing Meter](https://docs.stripe.com/api/billing/meter) ID whose usage is monitored.',
			},
			recurrence: {
				type: 'string',
				description: 'Defines how the alert will behave.',
				enum: ['one_time'],
			},
		},
	}),
	token: () => ({
		type: 'object',
		description:
			"Tokenization is the process Stripe uses to collect sensitive card or bank account details, or personally identifiable information (PII), directly from your customers in a secure manner. A token representing this information is returned to your server to use. Use our [recommended payments integrations](https://docs.stripe.com/payments) to perform this process on the client-side. This guarantees that no sensitive card data touches your server, and allows your integration to operate in a PCI-compliant way. If you can't use client-side tokenization, you can also create tokens using the API...",
		required: [
			'client_ip',
			'created',
			'id',
			'livemode',
			'object',
			'type',
			'used',
		],
		properties: {
			bank_account: { $ref: 'bank_account' },
			card: { $ref: 'card' },
			client_ip: {
				type: 'string',
				nullable: true,
				description: 'IP address of the client that generates the token.',
				maxLength: 5000,
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['token'],
			},
			type: {
				type: 'string',
				description:
					'Type of the token: `account`, `bank_account`, `card`, or `pii`.',
				maxLength: 5000,
			},
			used: {
				type: 'boolean',
				description:
					'Determines if you have already used this token (you can only use tokens once).',
			},
		},
	}),
	token_card_networks: () => ({
		type: 'object',
		description: '',
		required: ['preferred'],
		properties: {
			preferred: {
				type: 'string',
				nullable: true,
				description:
					'The preferred network for co-branded cards. Can be `cartes_bancaires`, `mastercard`, `visa` or `invalid_preference` if requested network is not valid for the card.',
				maxLength: 5000,
			},
		},
	}),
	topup: () => ({
		type: 'object',
		description:
			'To top up your Stripe balance, you create a top-up object. You can retrieve individual top-ups, as well as list all top-ups. Top-ups are identified by a unique, random ID. Related guide: [Topping up your platform account](https://docs.stripe.com/connect/top-ups)',
		required: [
			'amount',
			'balance_transaction',
			'created',
			'currency',
			'description',
			'expected_availability_date',
			'failure_code',
			'failure_message',
			'id',
			'initiated_by',
			'livemode',
			'metadata',
			'object',
			'source',
			'statement_descriptor',
			'status',
			'transfer_group',
		],
		properties: {
			amount: { type: 'integer', description: 'Amount transferred.' },
			balance_transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded balance_transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the balance transaction that describes the impact of this top-up on your account balance. May not be specified depending on status of top-up.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				maxLength: 5000,
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			expected_availability_date: {
				type: 'integer',
				nullable: true,
				description:
					'Date the funds are expected to arrive in your Stripe account for payouts. This factors in delays like weekends or bank holidays. May not be specified depending on status of top-up.',
			},
			failure_code: {
				type: 'string',
				nullable: true,
				description:
					'Error code explaining reason for top-up failure if available (see [the errors section](https://docs.stripe.com/api/errors) for a list of codes).',
				maxLength: 5000,
			},
			failure_message: {
				type: 'string',
				nullable: true,
				description:
					'Message to user further explaining reason for top-up failure if available.',
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			initiated_by: {
				type: 'string',
				nullable: true,
				description:
					'Indicates whether the top-up was initiated by Stripe or by the user.',
				enum: ['stripe', 'user'],
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['topup'],
			},
			payment_method: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded payment_method object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'The ID of a PaymentMethod representing the payment method used for the top-up. A PaymentMethod of type `us_bank_account` can be used.',
			},
			payment_method_options: {
				nullable: true,
				description: 'Payment-method-specific configuration for this top-up.',
				anyOf: [{ $ref: 'topup_resource_payment_method_options' }],
			},
			source: {
				nullable: true,
				description:
					'The source field is deprecated. It might not always be present in the API response.',
				anyOf: [{ $ref: 'source' }],
			},
			statement_descriptor: {
				type: 'string',
				nullable: true,
				description:
					"Extra information about a top-up. This will appear on your source's bank statement. It must contain at least one letter.",
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'The status of the top-up is either `canceled`, `failed`, `pending`, `reversed`, or `succeeded`.',
				enum: ['canceled', 'failed', 'pending', 'reversed', 'succeeded'],
			},
			transfer_group: {
				type: 'string',
				nullable: true,
				description: 'A string that identifies this top-up as part of a group.',
				maxLength: 5000,
			},
		},
	}),
	topup_resource_payment_method_options: () => ({
		type: 'object',
		description: '',
		required: ['us_bank_account'],
		properties: {
			us_bank_account: {
				nullable: true,
				description:
					'If this top-up is to be used with a `us_bank_account` payment method, this sub-hash contains configuration for it.',
				anyOf: [{ $ref: 'topup_resource_us_bank_account' }],
			},
		},
	}),
	topup_resource_us_bank_account: () => ({
		type: 'object',
		description: '',
		required: ['network'],
		properties: {
			network: {
				type: 'string',
				description:
					'The US bank transfer network used for this top-up. The default is `ach`.',
				enum: ['ach'],
			},
		},
	}),
	transfer: () => ({
		type: 'object',
		description:
			'A `Transfer` object is created when you move funds between Stripe accounts as part of Connect. Before April 6, 2017, transfers also represented movement of funds from a Stripe account to a card or bank account. This behavior has since been split out into a [Payout](https://docs.stripe.com/api#payout_object) object, with corresponding payout endpoints. For more information, read about the [transfer/payout split](https://docs.stripe.com/transfer-payout-split). Related guide: [Creating separate charges and transfers](https://docs.stripe.com/connect/separate-charges-and-transfers)',
		required: [
			'amount',
			'amount_reversed',
			'balance_transaction',
			'created',
			'currency',
			'description',
			'destination',
			'id',
			'livemode',
			'metadata',
			'object',
			'reversals',
			'reversed',
			'source_transaction',
			'transfer_group',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount in cents (or local equivalent) to be transferred.',
			},
			amount_reversed: {
				type: 'integer',
				description:
					'Amount in cents (or local equivalent) reversed (can be less than the amount attribute on the transfer if a partial reversal was issued).',
			},
			balance_transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded balance_transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'Balance transaction that describes the impact of this transfer on your account balance.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description: 'Time that this record of the transfer was first created.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			destination: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded account object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'ID of the Stripe account the transfer was sent to.',
			},
			destination_payment: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded charge object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'If the destination is a Stripe account, this will be the ID of the payment that the destination account received for the transfer.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['transfer'],
			},
			reversals: {
				type: 'object',
				description:
					'A list of reversals that have been applied to the transfer.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'transfer_reversal' },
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
			reversed: {
				type: 'boolean',
				description:
					'Whether the transfer has been fully reversed. If the transfer is only partially reversed, this attribute will still be false.',
			},
			source_transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded charge object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'ID of the charge that was used to fund the transfer. If null, the transfer was funded from the available balance.',
			},
			source_type: {
				type: 'string',
				description:
					'The source balance this transfer came from. One of `card`, `fpx`, or `bank_account`.',
				maxLength: 5000,
			},
			transfer_group: {
				type: 'string',
				nullable: true,
				description:
					'A string that identifies this transaction as part of a group. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options) for details.',
				maxLength: 5000,
			},
		},
	}),
	transfer_data: () => ({
		type: 'object',
		description: '',
		required: ['destination'],
		properties: {
			amount: {
				type: 'integer',
				description:
					'The amount transferred to the destination account. This transfer will occur automatically after the payment succeeds. If no amount is specified, by default the entire payment amount is transferred to the destination account. The amount must be less than or equal to the [amount](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-amount), and must be a positive integer representing how much to transfer in the smallest currency unit (e.g., 100 cents to charge $1.00).',
			},
			description: {
				type: 'string',
				description:
					'An arbitrary string attached to the transfer. Often useful for displaying to users.',
				maxLength: 5000,
			},
			destination: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded account object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description:
					'The account (if any) that the payment is attributed to for tax reporting, and where funds from the payment are transferred to after payment success.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			payment_data: { $ref: 'payment_data' },
		},
	}),
	transfer_reversal: () => ({
		type: 'object',
		description:
			"[Stripe Connect](https://docs.stripe.com/connect) platforms can reverse transfers made to a connected account, either entirely or partially, and can also specify whether to refund any related application fees. Transfer reversals add to the platform's balance and subtract from the destination account's balance. Reversing a transfer that was made for a [destination charge](https://docs.stripe.com/docs/connect/destination-charges) is allowed only up to the amount of the charge. It is possible to reverse a...",
		required: [
			'amount',
			'balance_transaction',
			'created',
			'currency',
			'destination_payment_refund',
			'id',
			'metadata',
			'object',
			'source_refund',
			'transfer',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount, in cents (or local equivalent).',
			},
			balance_transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded balance_transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description:
					'Balance transaction that describes the impact on your account balance.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			destination_payment_refund: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded refund object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'Linked payment refund for the transfer reversal.',
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['transfer_reversal'],
			},
			source_refund: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded refund object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'ID of the refund responsible for the transfer reversal.',
			},
			transfer: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded transfer object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'ID of the transfer that was reversed.',
			},
		},
	}),
	transfer_schedule: () => ({
		type: 'object',
		description: '',
		required: ['delay_days', 'interval'],
		properties: {
			delay_days: {
				type: 'integer',
				description:
					'The number of days charges for the account will be held before being paid out.',
			},
			interval: {
				type: 'string',
				description:
					'How frequently funds will be paid out. One of `manual` (payouts only created via API call), `daily`, `weekly`, or `monthly`.',
				maxLength: 5000,
			},
			monthly_anchor: {
				type: 'integer',
				description:
					'The day of the month funds will be paid out. Only shown if `interval` is monthly. Payouts scheduled between the 29th and 31st of the month are sent on the last day of shorter months.',
			},
			monthly_payout_days: {
				type: 'array',
				description:
					'The days of the month funds will be paid out. Only shown if `interval` is monthly. Payouts scheduled between the 29th and 31st of the month are sent on the last day of shorter months.',
				items: { type: 'integer' },
			},
			weekly_anchor: {
				type: 'string',
				description:
					"The day of the week funds will be paid out, of the style 'monday', 'tuesday', etc. Only shown if `interval` is weekly.",
				maxLength: 5000,
			},
			weekly_payout_days: {
				type: 'array',
				description:
					'The days of the week when available funds are paid out, specified as an array, for example, [`monday`, `tuesday`]. Only shown if `interval` is weekly.',
				items: {
					type: 'string',
					enum: ['friday', 'monday', 'thursday', 'tuesday', 'wednesday'],
				},
			},
		},
	}),
	transform_quantity: () => ({
		type: 'object',
		description: '',
		required: ['divide_by', 'round'],
		properties: {
			divide_by: {
				type: 'integer',
				description: 'Divide usage by this number.',
			},
			round: {
				type: 'string',
				description: 'After division, either round the result `up` or `down`.',
				enum: ['down', 'up'],
			},
		},
	}),
	transform_usage: () => ({
		type: 'object',
		description: '',
		required: ['divide_by', 'round'],
		properties: {
			divide_by: {
				type: 'integer',
				description: 'Divide usage by this number.',
			},
			round: {
				type: 'string',
				description: 'After division, either round the result `up` or `down`.',
				enum: ['down', 'up'],
			},
		},
	}),
	'treasury.credit_reversal': () => ({
		type: 'object',
		description:
			'Legacy CreditReversals are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Received Credits](https://docs.stripe.com/api/v2/money-management/received-credits?api-version=preview) instead of building a new v1 integration. You can reverse some [ReceivedCredits](https://docs.stripe.com/api#received_credits) depending on their network and source flow. Reversing a ReceivedCredit leads to the creation of a new object known as a CreditReversal.',
		required: [
			'amount',
			'created',
			'currency',
			'financial_account',
			'hosted_regulatory_receipt_url',
			'id',
			'livemode',
			'metadata',
			'network',
			'object',
			'received_credit',
			'status',
			'status_transitions',
			'transaction',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount (in cents) transferred.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			financial_account: {
				type: 'string',
				description: 'The FinancialAccount to reverse funds from.',
				maxLength: 5000,
			},
			hosted_regulatory_receipt_url: {
				type: 'string',
				nullable: true,
				description:
					"A [hosted transaction receipt](https://docs.stripe.com/treasury/moving-money/regulatory-receipts) URL that is provided when money movement is considered regulated under Stripe's money transmission licenses.",
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			network: {
				type: 'string',
				description: 'The rails used to reverse the funds.',
				enum: ['ach', 'stripe'],
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.credit_reversal'],
			},
			received_credit: {
				type: 'string',
				description: 'The ReceivedCredit being reversed.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description: 'Status of the CreditReversal',
				enum: ['canceled', 'posted', 'processing'],
			},
			status_transitions: {
				$ref: 'treasury_received_credits_resource_status_transitions',
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The Transaction associated with this object.',
			},
		},
	}),
	'treasury.debit_reversal': () => ({
		type: 'object',
		description:
			'Legacy DebitReversals are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). You can reverse some [ReceivedDebits](https://docs.stripe.com/api#received_debits) depending on their network and source flow. Reversing a ReceivedDebit leads to the creation of a new object known as a DebitReversal.',
		required: [
			'amount',
			'created',
			'currency',
			'financial_account',
			'hosted_regulatory_receipt_url',
			'id',
			'linked_flows',
			'livemode',
			'metadata',
			'network',
			'object',
			'received_debit',
			'status',
			'status_transitions',
			'transaction',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount (in cents) transferred.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			financial_account: {
				type: 'string',
				nullable: true,
				description: 'The FinancialAccount to reverse funds from.',
				maxLength: 5000,
			},
			hosted_regulatory_receipt_url: {
				type: 'string',
				nullable: true,
				description:
					"A [hosted transaction receipt](https://docs.stripe.com/treasury/moving-money/regulatory-receipts) URL that is provided when money movement is considered regulated under Stripe's money transmission licenses.",
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			linked_flows: {
				nullable: true,
				description: 'Other flows linked to a DebitReversal.',
				anyOf: [
					{
						$ref: 'treasury_received_debits_resource_debit_reversal_linked_flows',
					},
				],
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			network: {
				type: 'string',
				description: 'The rails used to reverse the funds.',
				enum: ['ach', 'card'],
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.debit_reversal'],
			},
			received_debit: {
				type: 'string',
				description: 'The ReceivedDebit being reversed.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description: 'Status of the DebitReversal',
				enum: ['failed', 'processing', 'succeeded'],
			},
			status_transitions: {
				$ref: 'treasury_received_debits_resource_status_transitions',
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The Transaction associated with this object.',
			},
		},
	}),
	'treasury.financial_account': () => ({
		type: 'object',
		description:
			'Legacy FinancialAccounts are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Financial Accounts](https://docs.stripe.com/api/v2/money-management/financial-accounts) instead of building a new v1 integration. Stripe Treasury for Platforms provides users with a container for money called a FinancialAccount that is separate from their Payments balance. FinancialAccounts serve as the source and destination of Treasury for Platform’s money movement APIs.',
		required: [
			'balance',
			'country',
			'created',
			'financial_addresses',
			'id',
			'livemode',
			'metadata',
			'object',
			'status',
			'status_details',
			'supported_currencies',
		],
		properties: {
			active_features: {
				type: 'array',
				description:
					'The array of paths to active Features in the Features hash.',
				items: {
					type: 'string',
					enum: [
						'card_issuing',
						'deposit_insurance',
						'financial_addresses.aba',
						'financial_addresses.aba.forwarding',
						'inbound_transfers.ach',
						'intra_stripe_flows',
						'outbound_payments.ach',
						'outbound_payments.us_domestic_wire',
						'outbound_transfers.ach',
						'outbound_transfers.us_domestic_wire',
						'remote_deposit_capture',
					],
				},
			},
			balance: { $ref: 'treasury_financial_accounts_resource_balance' },
			country: {
				type: 'string',
				description:
					'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
				maxLength: 5000,
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			features: { $ref: 'treasury.financial_account_features' },
			financial_addresses: {
				type: 'array',
				description:
					'The set of credentials that resolve to a FinancialAccount.',
				items: {
					$ref: 'treasury_financial_accounts_resource_financial_address',
				},
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			is_default: { type: 'boolean' },
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				nullable: true,
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			nickname: {
				type: 'string',
				nullable: true,
				description: 'The nickname for the FinancialAccount.',
				maxLength: 5000,
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.financial_account'],
			},
			pending_features: {
				type: 'array',
				description:
					'The array of paths to pending Features in the Features hash.',
				items: {
					type: 'string',
					enum: [
						'card_issuing',
						'deposit_insurance',
						'financial_addresses.aba',
						'financial_addresses.aba.forwarding',
						'inbound_transfers.ach',
						'intra_stripe_flows',
						'outbound_payments.ach',
						'outbound_payments.us_domestic_wire',
						'outbound_transfers.ach',
						'outbound_transfers.us_domestic_wire',
						'remote_deposit_capture',
					],
				},
			},
			platform_restrictions: {
				nullable: true,
				description:
					'The set of functionalities that the platform can restrict on the FinancialAccount.',
				anyOf: [
					{
						$ref: 'treasury_financial_accounts_resource_platform_restrictions',
					},
				],
			},
			restricted_features: {
				type: 'array',
				description:
					'The array of paths to restricted Features in the Features hash.',
				items: {
					type: 'string',
					enum: [
						'card_issuing',
						'deposit_insurance',
						'financial_addresses.aba',
						'financial_addresses.aba.forwarding',
						'inbound_transfers.ach',
						'intra_stripe_flows',
						'outbound_payments.ach',
						'outbound_payments.us_domestic_wire',
						'outbound_transfers.ach',
						'outbound_transfers.us_domestic_wire',
						'remote_deposit_capture',
					],
				},
			},
			status: {
				type: 'string',
				description: 'Status of this FinancialAccount.',
				enum: ['closed', 'open'],
			},
			status_details: {
				$ref: 'treasury_financial_accounts_resource_status_details',
			},
			supported_currencies: {
				type: 'array',
				description:
					'The currencies the FinancialAccount can hold a balance in. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase.',
				items: { type: 'string' },
			},
		},
	}),
	'treasury.financial_account_features': () => ({
		type: 'object',
		description:
			'Encodes whether a FinancialAccount has access to a particular Feature, with a `status` enum and associated `status_details`. Stripe or the platform can control Features via the requested field.',
		required: ['object'],
		properties: {
			card_issuing: {
				$ref: 'treasury_financial_accounts_resource_toggle_settings',
			},
			deposit_insurance: {
				$ref: 'treasury_financial_accounts_resource_toggle_settings',
			},
			financial_addresses: {
				$ref: 'treasury_financial_accounts_resource_financial_addresses_features',
			},
			inbound_transfers: {
				$ref: 'treasury_financial_accounts_resource_inbound_transfers',
			},
			intra_stripe_flows: {
				$ref: 'treasury_financial_accounts_resource_toggle_settings',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.financial_account_features'],
			},
			outbound_payments: {
				$ref: 'treasury_financial_accounts_resource_outbound_payments',
			},
			outbound_transfers: {
				$ref: 'treasury_financial_accounts_resource_outbound_transfers',
			},
		},
	}),
	'treasury.inbound_transfer': () => ({
		type: 'object',
		description:
			'Legacy InboundTransfers are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Inbound Transfers](https://docs.stripe.com/api/v2/money-management/inbound-transfers) instead of building a new v1 integration. Use [InboundTransfers](https://docs.stripe.com/docs/treasury/moving-money/financial-accounts/into/inbound-transfers) to add funds to your [FinancialAccount](https://docs.stripe.com/api#financial_accounts) via a PaymentMethod that is owned by you. The funds will...',
		required: [
			'amount',
			'cancelable',
			'created',
			'currency',
			'description',
			'failure_details',
			'financial_account',
			'hosted_regulatory_receipt_url',
			'id',
			'linked_flows',
			'livemode',
			'metadata',
			'object',
			'origin_payment_method',
			'origin_payment_method_details',
			'returned',
			'statement_descriptor',
			'status',
			'status_transitions',
			'transaction',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount (in cents) transferred.',
			},
			cancelable: {
				type: 'boolean',
				description:
					'Returns `true` if the InboundTransfer is able to be canceled.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			failure_details: {
				nullable: true,
				description:
					"Details about this InboundTransfer's failure. Will be set when `status=failed` or `returned=true`.",
				anyOf: [
					{ $ref: 'treasury_inbound_transfers_resource_failure_details' },
				],
			},
			financial_account: {
				type: 'string',
				description: 'The FinancialAccount that received the funds.',
				maxLength: 5000,
			},
			hosted_regulatory_receipt_url: {
				type: 'string',
				nullable: true,
				description:
					"A [hosted transaction receipt](https://docs.stripe.com/treasury/moving-money/regulatory-receipts) URL that is provided when money movement is considered regulated under Stripe's money transmission licenses.",
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			linked_flows: {
				$ref: 'treasury_inbound_transfers_resource_inbound_transfer_resource_linked_flows',
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.inbound_transfer'],
			},
			origin_payment_method: {
				type: 'string',
				nullable: true,
				description:
					'The origin payment method to be debited for an InboundTransfer.',
				maxLength: 5000,
			},
			origin_payment_method_details: {
				nullable: true,
				description: 'Details about the PaymentMethod for an InboundTransfer.',
				anyOf: [{ $ref: 'inbound_transfers' }],
			},
			returned: {
				type: 'boolean',
				nullable: true,
				description:
					'Returns `true` if the funds for an InboundTransfer were returned after the InboundTransfer went to the `succeeded` state.',
			},
			statement_descriptor: {
				type: 'string',
				description:
					'Statement descriptor shown when funds are debited from the source. Not all payment networks support `statement_descriptor`.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'Status of the InboundTransfer: `processing`, `succeeded`, `failed`, and `canceled`. An InboundTransfer is `processing` if it is created and pending. The status changes to `succeeded` once the funds have been "confirmed" and a `transaction` is created and posted. The status changes to `failed` if the transfer fails.',
				enum: ['canceled', 'failed', 'processing', 'succeeded'],
			},
			status_transitions: {
				$ref: 'treasury_inbound_transfers_resource_inbound_transfer_resource_status_transitions',
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The Transaction associated with this object.',
			},
		},
	}),
	'treasury.outbound_payment': () => ({
		type: 'object',
		description:
			"Legacy OutboundPayments are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Outbound Payments](https://docs.stripe.com/api/v2/money-management/outbound-payments) instead of building a new v1 integration. Use [OutboundPayments](https://docs.stripe.com/docs/treasury/moving-money/financial-accounts/out-of/outbound-payments) to send funds to another party's external bank account or [FinancialAccount](https://docs.stripe.com/api#financial_accounts). To send money to...",
		required: [
			'amount',
			'cancelable',
			'created',
			'currency',
			'customer',
			'description',
			'destination_payment_method',
			'destination_payment_method_details',
			'end_user_details',
			'expected_arrival_date',
			'financial_account',
			'hosted_regulatory_receipt_url',
			'id',
			'livemode',
			'metadata',
			'object',
			'returned_details',
			'statement_descriptor',
			'status',
			'status_transitions',
			'tracking_details',
			'transaction',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount (in cents) transferred.',
			},
			cancelable: {
				type: 'boolean',
				description:
					'Returns `true` if the object can be canceled, and `false` otherwise.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			customer: {
				type: 'string',
				nullable: true,
				description:
					'ID of the [customer](https://docs.stripe.com/api/customers) to whom an OutboundPayment is sent.',
				maxLength: 5000,
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			destination_payment_method: {
				type: 'string',
				nullable: true,
				description:
					'The PaymentMethod via which an OutboundPayment is sent. This field can be empty if the OutboundPayment was created using `destination_payment_method_data`.',
				maxLength: 5000,
			},
			destination_payment_method_details: {
				nullable: true,
				description: 'Details about the PaymentMethod for an OutboundPayment.',
				anyOf: [{ $ref: 'outbound_payments_payment_method_details' }],
			},
			end_user_details: {
				nullable: true,
				description: 'Details about the end user.',
				anyOf: [
					{
						$ref: 'treasury_outbound_payments_resource_outbound_payment_resource_end_user_details',
					},
				],
			},
			expected_arrival_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The date when funds are expected to arrive in the destination account.',
			},
			financial_account: {
				type: 'string',
				description: 'The FinancialAccount that funds were pulled from.',
				maxLength: 5000,
			},
			hosted_regulatory_receipt_url: {
				type: 'string',
				nullable: true,
				description:
					"A [hosted transaction receipt](https://docs.stripe.com/treasury/moving-money/regulatory-receipts) URL that is provided when money movement is considered regulated under Stripe's money transmission licenses.",
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.outbound_payment'],
			},
			returned_details: {
				nullable: true,
				description:
					'Details about a returned OutboundPayment. Only set when the status is `returned`.',
				anyOf: [
					{ $ref: 'treasury_outbound_payments_resource_returned_status' },
				],
			},
			statement_descriptor: {
				type: 'string',
				description:
					'The description that appears on the receiving end for an OutboundPayment (for example, bank statement for external bank transfer).',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'Current status of the OutboundPayment: `processing`, `failed`, `posted`, `returned`, `canceled`. An OutboundPayment is `processing` if it has been created and is pending. The status changes to `posted` once the OutboundPayment has been "confirmed" and funds have left the account, or to `failed` or `canceled`. If an OutboundPayment fails to arrive at its destination, its status will change to `returned`.',
				enum: ['canceled', 'failed', 'posted', 'processing', 'returned'],
			},
			status_transitions: {
				$ref: 'treasury_outbound_payments_resource_outbound_payment_resource_status_transitions',
			},
			tracking_details: {
				nullable: true,
				description:
					'Details about network-specific tracking information if available.',
				anyOf: [
					{
						$ref: 'treasury_outbound_payments_resource_outbound_payment_resource_tracking_details',
					},
				],
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The Transaction associated with this object.',
			},
		},
	}),
	'treasury.outbound_transfer': () => ({
		type: 'object',
		description:
			'Legacy OutboundTransfers are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Outbound Transfers](https://docs.stripe.com/api/v2/money-management/outbound-transfers?api-version=preview) instead of building a new v1 integration. Use [OutboundTransfers](https://docs.stripe.com/docs/treasury/moving-money/financial-accounts/out-of/outbound-transfers) to transfer funds from a [FinancialAccount](https://docs.stripe.com/api#financial_accounts) to a PaymentMethod...',
		required: [
			'amount',
			'cancelable',
			'created',
			'currency',
			'description',
			'destination_payment_method',
			'destination_payment_method_details',
			'expected_arrival_date',
			'financial_account',
			'hosted_regulatory_receipt_url',
			'id',
			'livemode',
			'metadata',
			'object',
			'returned_details',
			'statement_descriptor',
			'status',
			'status_transitions',
			'tracking_details',
			'transaction',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount (in cents) transferred.',
			},
			cancelable: {
				type: 'boolean',
				description:
					'Returns `true` if the object can be canceled, and `false` otherwise.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			destination_payment_method: {
				type: 'string',
				nullable: true,
				description:
					'The PaymentMethod used as the payment instrument for an OutboundTransfer.',
				maxLength: 5000,
			},
			destination_payment_method_details: {
				$ref: 'outbound_transfers_payment_method_details',
			},
			expected_arrival_date: {
				type: 'integer',
				format: 'unix-time',
				description:
					'The date when funds are expected to arrive in the destination account.',
			},
			financial_account: {
				type: 'string',
				description: 'The FinancialAccount that funds were pulled from.',
				maxLength: 5000,
			},
			hosted_regulatory_receipt_url: {
				type: 'string',
				nullable: true,
				description:
					"A [hosted transaction receipt](https://docs.stripe.com/treasury/moving-money/regulatory-receipts) URL that is provided when money movement is considered regulated under Stripe's money transmission licenses.",
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			metadata: {
				type: 'object',
				description:
					'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
				additionalProperties: { type: 'string', maxLength: 500 },
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.outbound_transfer'],
			},
			returned_details: {
				nullable: true,
				description:
					'Details about a returned OutboundTransfer. Only set when the status is `returned`.',
				anyOf: [
					{ $ref: 'treasury_outbound_transfers_resource_returned_details' },
				],
			},
			statement_descriptor: {
				type: 'string',
				description:
					'Information about the OutboundTransfer to be sent to the recipient account.',
				maxLength: 5000,
			},
			status: {
				type: 'string',
				description:
					'Current status of the OutboundTransfer: `processing`, `failed`, `canceled`, `posted`, `returned`. An OutboundTransfer is `processing` if it has been created and is pending. The status changes to `posted` once the OutboundTransfer has been "confirmed" and funds have left the account, or to `failed` or `canceled`. If an OutboundTransfer fails to arrive at its destination, its status will change to `returned`.',
				enum: ['canceled', 'failed', 'posted', 'processing', 'returned'],
			},
			status_transitions: {
				$ref: 'treasury_outbound_transfers_resource_status_transitions',
			},
			tracking_details: {
				nullable: true,
				description:
					'Details about network-specific tracking information if available.',
				anyOf: [
					{
						$ref: 'treasury_outbound_transfers_resource_outbound_transfer_resource_tracking_details',
					},
				],
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The Transaction associated with this object.',
			},
		},
	}),
	'treasury.received_credit': () => ({
		type: 'object',
		description:
			'Legacy ReceivedCredits are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Received Credits](https://docs.stripe.com/api/v2/money-management/received-credits?api-version=preview) instead of building a new v1 integration. ReceivedCredits represent funds sent to a [FinancialAccount](https://docs.stripe.com/api#financial_accounts) (for example, via ACH or wire). These money movements are not initiated from the FinancialAccount.',
		required: [
			'amount',
			'created',
			'currency',
			'description',
			'failure_code',
			'financial_account',
			'hosted_regulatory_receipt_url',
			'id',
			'initiating_payment_method_details',
			'linked_flows',
			'livemode',
			'network',
			'object',
			'reversal_details',
			'status',
			'transaction',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount (in cents) transferred.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			description: {
				type: 'string',
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			failure_code: {
				type: 'string',
				nullable: true,
				description:
					'Reason for the failure. A ReceivedCredit might fail because the receiving FinancialAccount is closed or frozen.',
				enum: [
					'account_closed',
					'account_frozen',
					'international_transaction',
					'other',
				],
			},
			financial_account: {
				type: 'string',
				nullable: true,
				description: 'The FinancialAccount that received the funds.',
				maxLength: 5000,
			},
			hosted_regulatory_receipt_url: {
				type: 'string',
				nullable: true,
				description:
					"A [hosted transaction receipt](https://docs.stripe.com/treasury/moving-money/regulatory-receipts) URL that is provided when money movement is considered regulated under Stripe's money transmission licenses.",
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			initiating_payment_method_details: {
				$ref: 'treasury_shared_resource_initiating_payment_method_details_initiating_payment_method_details',
			},
			linked_flows: { $ref: 'treasury_received_credits_resource_linked_flows' },
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			network: {
				type: 'string',
				description: 'The rails used to send the funds.',
				enum: ['ach', 'card', 'rtp', 'stripe', 'us_domestic_wire'],
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.received_credit'],
			},
			reversal_details: {
				nullable: true,
				description:
					'Details describing when a ReceivedCredit may be reversed.',
				anyOf: [
					{ $ref: 'treasury_received_credits_resource_reversal_details' },
				],
			},
			status: {
				type: 'string',
				description:
					'Status of the ReceivedCredit. ReceivedCredits are created either `succeeded` (approved) or `failed` (declined). If a ReceivedCredit is declined, the failure reason can be found in the `failure_code` field.',
				enum: ['failed', 'succeeded'],
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The Transaction associated with this object.',
			},
		},
	}),
	'treasury.received_debit': () => ({
		type: 'object',
		description:
			'Legacy ReceivedDebits are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Received Debits](https://docs.stripe.com/api/v2/money-management/received-debits?api-version=preview) instead of building a new v1 integration. ReceivedDebits represent funds pulled from a [FinancialAccount](https://docs.stripe.com/api#financial_accounts). These are not initiated from the FinancialAccount.',
		required: [
			'amount',
			'created',
			'currency',
			'description',
			'failure_code',
			'financial_account',
			'hosted_regulatory_receipt_url',
			'id',
			'linked_flows',
			'livemode',
			'network',
			'object',
			'reversal_details',
			'status',
			'transaction',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount (in cents) transferred.',
			},
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			description: {
				type: 'string',
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			failure_code: {
				type: 'string',
				nullable: true,
				description:
					"Reason for the failure. A ReceivedDebit might fail because the FinancialAccount doesn't have sufficient funds, is closed, or is frozen.",
				enum: [
					'account_closed',
					'account_frozen',
					'insufficient_funds',
					'international_transaction',
					'other',
				],
			},
			financial_account: {
				type: 'string',
				nullable: true,
				description: 'The FinancialAccount that funds were pulled from.',
				maxLength: 5000,
			},
			hosted_regulatory_receipt_url: {
				type: 'string',
				nullable: true,
				description:
					"A [hosted transaction receipt](https://docs.stripe.com/treasury/moving-money/regulatory-receipts) URL that is provided when money movement is considered regulated under Stripe's money transmission licenses.",
				maxLength: 5000,
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			initiating_payment_method_details: {
				$ref: 'treasury_shared_resource_initiating_payment_method_details_initiating_payment_method_details',
			},
			linked_flows: { $ref: 'treasury_received_debits_resource_linked_flows' },
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			network: {
				type: 'string',
				description: 'The network used for the ReceivedDebit.',
				enum: ['ach', 'card', 'stripe'],
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.received_debit'],
			},
			reversal_details: {
				nullable: true,
				description:
					'Details describing when a ReceivedDebit might be reversed.',
				anyOf: [{ $ref: 'treasury_received_debits_resource_reversal_details' }],
			},
			status: {
				type: 'string',
				description:
					'Status of the ReceivedDebit. ReceivedDebits are created with a status of either `succeeded` (approved) or `failed` (declined). The failure reason can be found under the `failure_code`.',
				enum: ['failed', 'succeeded'],
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				nullable: true,
				description: 'The Transaction associated with this object.',
			},
		},
	}),
	'treasury.transaction': () => ({
		type: 'object',
		description:
			"Legacy Transactions are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Transactions](https://docs.stripe.com/api/v2/money-management/transactions) instead of building a new v1 integration. Transactions represent changes to a [FinancialAccount's](https://docs.stripe.com/api#financial_accounts) balance.",
		required: [
			'amount',
			'balance_impact',
			'created',
			'currency',
			'description',
			'financial_account',
			'flow',
			'flow_type',
			'id',
			'livemode',
			'object',
			'status',
			'status_transitions',
		],
		properties: {
			amount: {
				type: 'integer',
				description: 'Amount (in cents) transferred.',
			},
			balance_impact: { $ref: 'treasury_transactions_resource_balance_impact' },
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			description: {
				type: 'string',
				description:
					'An arbitrary string attached to the object. Often useful for displaying to users.',
				maxLength: 5000,
			},
			entries: {
				type: 'object',
				nullable: true,
				description:
					'A list of TransactionEntries that are part of this Transaction. This cannot be expanded in any list endpoints.',
				required: ['data', 'has_more', 'object', 'url'],
				properties: {
					data: {
						type: 'array',
						description: 'Details about each object.',
						items: { $ref: 'treasury.transaction_entry' },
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
						pattern: '^/v1/treasury/transaction_entries',
					},
				},
			},
			financial_account: {
				type: 'string',
				description: 'The FinancialAccount associated with this object.',
				maxLength: 5000,
			},
			flow: {
				type: 'string',
				nullable: true,
				description: 'ID of the flow that created the Transaction.',
				maxLength: 5000,
			},
			flow_details: {
				nullable: true,
				description: 'Details of the flow that created the Transaction.',
				anyOf: [{ $ref: 'treasury_transactions_resource_flow_details' }],
			},
			flow_type: {
				type: 'string',
				description: 'Type of the flow that created the Transaction.',
				enum: [
					'credit_reversal',
					'debit_reversal',
					'inbound_transfer',
					'issuing_authorization',
					'other',
					'outbound_payment',
					'outbound_transfer',
					'received_credit',
					'received_debit',
				],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.transaction'],
			},
			status: {
				type: 'string',
				description: 'Status of the Transaction.',
				enum: ['open', 'posted', 'void'],
			},
			status_transitions: {
				$ref: 'treasury_transactions_resource_abstract_transaction_resource_status_transitions',
			},
		},
	}),
	'treasury.transaction_entry': () => ({
		type: 'object',
		description:
			'Legacy TransactionEntries are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Transaction Entries](https://docs.stripe.com/api/v2/money-management/transaction-entries) instead of building a new v1 integration. TransactionEntries represent individual units of money movements within a single [Transaction](https://docs.stripe.com/api#transactions).',
		required: [
			'balance_impact',
			'created',
			'currency',
			'effective_at',
			'financial_account',
			'flow',
			'flow_type',
			'id',
			'livemode',
			'object',
			'transaction',
			'type',
		],
		properties: {
			balance_impact: { $ref: 'treasury_transactions_resource_balance_impact' },
			created: {
				type: 'integer',
				format: 'unix-time',
				description:
					'Time at which the object was created. Measured in seconds since the Unix epoch.',
			},
			currency: {
				type: 'string',
				format: 'currency',
				description:
					'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
			},
			effective_at: {
				type: 'integer',
				format: 'unix-time',
				description:
					"When the TransactionEntry will impact the FinancialAccount's balance.",
			},
			financial_account: {
				type: 'string',
				description: 'The FinancialAccount associated with this object.',
				maxLength: 5000,
			},
			flow: {
				type: 'string',
				nullable: true,
				description: 'Token of the flow associated with the TransactionEntry.',
				maxLength: 5000,
			},
			flow_details: {
				nullable: true,
				description:
					'Details of the flow associated with the TransactionEntry.',
				anyOf: [{ $ref: 'treasury_transactions_resource_flow_details' }],
			},
			flow_type: {
				type: 'string',
				description: 'Type of the flow associated with the TransactionEntry.',
				enum: [
					'credit_reversal',
					'debit_reversal',
					'inbound_transfer',
					'issuing_authorization',
					'other',
					'outbound_payment',
					'outbound_transfer',
					'received_credit',
					'received_debit',
				],
			},
			id: {
				type: 'string',
				description: 'Unique identifier for the object.',
				maxLength: 5000,
			},
			livemode: {
				type: 'boolean',
				description:
					'If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.',
			},
			object: {
				type: 'string',
				description:
					"String representing the object's type. Objects of the same type share the same value.",
				enum: ['treasury.transaction_entry'],
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The Transaction associated with this object.',
			},
			type: {
				type: 'string',
				description:
					'The specific money movement that generated the TransactionEntry.',
				enum: [
					'credit_reversal',
					'credit_reversal_posting',
					'debit_reversal',
					'inbound_transfer',
					'inbound_transfer_return',
					'issuing_authorization_hold',
					'issuing_authorization_release',
					'other',
					'outbound_payment',
					'outbound_payment_cancellation',
					'outbound_payment_failure',
					'outbound_payment_posting',
					'outbound_payment_return',
					'outbound_transfer',
					'outbound_transfer_cancellation',
					'outbound_transfer_failure',
					'outbound_transfer_posting',
					'outbound_transfer_return',
					'received_credit',
					'received_debit',
				],
			},
		},
	}),
	treasury_financial_accounts_resource_aba_record: () => ({
		type: 'object',
		description:
			'ABA Records contain U.S. bank account details per the ABA format.',
		required: [
			'account_holder_name',
			'account_number_last4',
			'bank_name',
			'routing_number',
		],
		properties: {
			account_holder_name: {
				type: 'string',
				description:
					'The name of the person or business that owns the bank account.',
				maxLength: 5000,
			},
			account_number: {
				type: 'string',
				nullable: true,
				description: 'The account number.',
				maxLength: 5000,
			},
			account_number_last4: {
				type: 'string',
				description: 'The last four characters of the account number.',
				maxLength: 5000,
			},
			bank_name: {
				type: 'string',
				description: 'Name of the bank.',
				maxLength: 5000,
			},
			routing_number: {
				type: 'string',
				description: 'Routing number for the account.',
				maxLength: 5000,
			},
		},
	}),
	treasury_financial_accounts_resource_aba_toggle_settings: () => ({
		type: 'object',
		description:
			'Toggle settings for enabling/disabling the ABA address feature',
		required: ['requested', 'status', 'status_details'],
		properties: {
			requested: {
				type: 'boolean',
				description: 'Whether the FinancialAccount should have the Feature.',
			},
			status: {
				type: 'string',
				description: 'Whether the Feature is operational.',
				enum: ['active', 'pending', 'restricted'],
			},
			status_details: {
				type: 'array',
				description:
					'Additional details; includes at least one entry when the status is not `active`.',
				items: {
					$ref: 'treasury_financial_accounts_resource_toggles_setting_status_details',
				},
			},
		},
	}),
	treasury_financial_accounts_resource_balance: () => ({
		type: 'object',
		description: 'Balance information for the FinancialAccount',
		required: ['cash', 'inbound_pending', 'outbound_pending'],
		properties: {
			cash: {
				type: 'object',
				description: 'Funds the user can spend right now.',
				additionalProperties: { type: 'integer' },
			},
			inbound_pending: {
				type: 'object',
				description:
					'Funds not spendable yet, but will become available at a later time.',
				additionalProperties: { type: 'integer' },
			},
			outbound_pending: {
				type: 'object',
				description:
					'Funds in the account, but not spendable because they are being held for pending outbound flows.',
				additionalProperties: { type: 'integer' },
			},
		},
	}),
	treasury_financial_accounts_resource_closed_status_details: () => ({
		type: 'object',
		description: '',
		required: ['reasons'],
		properties: {
			reasons: {
				type: 'array',
				description:
					'The array that contains reasons for a FinancialAccount closure.',
				items: {
					type: 'string',
					enum: ['account_rejected', 'closed_by_platform', 'other'],
				},
			},
		},
	}),
	treasury_financial_accounts_resource_financial_address: () => ({
		type: 'object',
		description:
			'FinancialAddresses contain identifying information that resolves to a FinancialAccount.',
		required: ['type'],
		properties: {
			aba: { $ref: 'treasury_financial_accounts_resource_aba_record' },
			supported_networks: {
				type: 'array',
				description: 'The list of networks that the address supports',
				items: { type: 'string', enum: ['ach', 'rtp', 'us_domestic_wire'] },
			},
			type: {
				type: 'string',
				description: 'The type of financial address',
				enum: ['aba'],
			},
		},
	}),
	treasury_financial_accounts_resource_financial_addresses_features: () => ({
		type: 'object',
		description:
			'Settings related to Financial Addresses features on a Financial Account',
		properties: {
			aba: { $ref: 'treasury_financial_accounts_resource_aba_toggle_settings' },
		},
	}),
	treasury_financial_accounts_resource_inbound_ach_toggle_settings: () => ({
		type: 'object',
		description:
			'Toggle settings for enabling/disabling an inbound ACH specific feature',
		required: ['requested', 'status', 'status_details'],
		properties: {
			requested: {
				type: 'boolean',
				description: 'Whether the FinancialAccount should have the Feature.',
			},
			status: {
				type: 'string',
				description: 'Whether the Feature is operational.',
				enum: ['active', 'pending', 'restricted'],
			},
			status_details: {
				type: 'array',
				description:
					'Additional details; includes at least one entry when the status is not `active`.',
				items: {
					$ref: 'treasury_financial_accounts_resource_toggles_setting_status_details',
				},
			},
		},
	}),
	treasury_financial_accounts_resource_inbound_transfers: () => ({
		type: 'object',
		description:
			'InboundTransfers contains inbound transfers features for a FinancialAccount.',
		properties: {
			ach: {
				$ref: 'treasury_financial_accounts_resource_inbound_ach_toggle_settings',
			},
		},
	}),
	treasury_financial_accounts_resource_outbound_ach_toggle_settings: () => ({
		type: 'object',
		description:
			'Toggle settings for enabling/disabling an outbound ACH specific feature',
		required: ['requested', 'status', 'status_details'],
		properties: {
			requested: {
				type: 'boolean',
				description: 'Whether the FinancialAccount should have the Feature.',
			},
			status: {
				type: 'string',
				description: 'Whether the Feature is operational.',
				enum: ['active', 'pending', 'restricted'],
			},
			status_details: {
				type: 'array',
				description:
					'Additional details; includes at least one entry when the status is not `active`.',
				items: {
					$ref: 'treasury_financial_accounts_resource_toggles_setting_status_details',
				},
			},
		},
	}),
	treasury_financial_accounts_resource_outbound_payments: () => ({
		type: 'object',
		description:
			'Settings related to Outbound Payments features on a Financial Account',
		properties: {
			ach: {
				$ref: 'treasury_financial_accounts_resource_outbound_ach_toggle_settings',
			},
			us_domestic_wire: {
				$ref: 'treasury_financial_accounts_resource_toggle_settings',
			},
		},
	}),
	treasury_financial_accounts_resource_outbound_transfers: () => ({
		type: 'object',
		description:
			'OutboundTransfers contains outbound transfers features for a FinancialAccount.',
		properties: {
			ach: {
				$ref: 'treasury_financial_accounts_resource_outbound_ach_toggle_settings',
			},
			us_domestic_wire: {
				$ref: 'treasury_financial_accounts_resource_toggle_settings',
			},
		},
	}),
	treasury_financial_accounts_resource_platform_restrictions: () => ({
		type: 'object',
		description:
			'Restrictions that a Connect Platform has placed on this FinancialAccount.',
		required: ['inbound_flows', 'outbound_flows'],
		properties: {
			inbound_flows: {
				type: 'string',
				nullable: true,
				description: 'Restricts all inbound money movement.',
				enum: ['restricted', 'unrestricted'],
			},
			outbound_flows: {
				type: 'string',
				nullable: true,
				description: 'Restricts all outbound money movement.',
				enum: ['restricted', 'unrestricted'],
			},
		},
	}),
	treasury_financial_accounts_resource_status_details: () => ({
		type: 'object',
		description: '',
		required: ['closed'],
		properties: {
			closed: {
				nullable: true,
				description: 'Details related to the closure of this FinancialAccount',
				anyOf: [
					{
						$ref: 'treasury_financial_accounts_resource_closed_status_details',
					},
				],
			},
		},
	}),
	treasury_financial_accounts_resource_toggle_settings: () => ({
		type: 'object',
		description: 'Toggle settings for enabling/disabling a feature',
		required: ['requested', 'status', 'status_details'],
		properties: {
			requested: {
				type: 'boolean',
				description: 'Whether the FinancialAccount should have the Feature.',
			},
			status: {
				type: 'string',
				description: 'Whether the Feature is operational.',
				enum: ['active', 'pending', 'restricted'],
			},
			status_details: {
				type: 'array',
				description:
					'Additional details; includes at least one entry when the status is not `active`.',
				items: {
					$ref: 'treasury_financial_accounts_resource_toggles_setting_status_details',
				},
			},
		},
	}),
	treasury_financial_accounts_resource_toggles_setting_status_details: () => ({
		type: 'object',
		description:
			'Additional details on the FinancialAccount Features information.',
		required: ['code', 'resolution'],
		properties: {
			code: {
				type: 'string',
				description:
					'Represents the reason why the status is `pending` or `restricted`.',
				enum: [
					'activating',
					'capability_not_requested',
					'financial_account_closed',
					'rejected_other',
					'rejected_unsupported_business',
					'requirements_past_due',
					'requirements_pending_verification',
					'restricted_by_platform',
					'restricted_other',
				],
			},
			resolution: {
				type: 'string',
				nullable: true,
				description:
					'Represents what the user should do, if anything, to activate the Feature.',
				enum: ['contact_stripe', 'provide_information', 'remove_restriction'],
			},
			restriction: {
				type: 'string',
				description:
					'The `platform_restrictions` that are restricting this Feature.',
				enum: ['inbound_flows', 'outbound_flows'],
			},
		},
	}),
	treasury_inbound_transfers_resource_failure_details: () => ({
		type: 'object',
		description: '',
		required: ['code', 'network_details'],
		properties: {
			code: {
				type: 'string',
				description: 'Reason for the failure.',
				enum: [
					'account_closed',
					'account_frozen',
					'bank_account_restricted',
					'bank_ownership_changed',
					'debit_not_authorized',
					'incorrect_account_holder_address',
					'incorrect_account_holder_name',
					'incorrect_account_holder_tax_id',
					'insufficient_funds',
					'invalid_account_number',
					'invalid_currency',
					'no_account',
					'other',
				],
			},
			network_details: {
				nullable: true,
				description:
					'Money movement network-specific details regarding the failure.',
				anyOf: [
					{
						$ref: 'treasury_inbound_transfers_resource_failure_details_resource_network_details',
					},
				],
			},
		},
	}),
	treasury_inbound_transfers_resource_failure_details_resource_network_details:
		() => ({
			type: 'object',
			description: '',
			required: ['ach'],
			properties: {
				ach: {
					nullable: true,
					description: 'ACH return details.',
					anyOf: [{ $ref: 'treasury_shared_resource_failure_details_ach' }],
				},
			},
		}),
	treasury_inbound_transfers_resource_inbound_transfer_resource_linked_flows:
		() => ({
			type: 'object',
			description: '',
			required: ['received_debit'],
			properties: {
				received_debit: {
					type: 'string',
					nullable: true,
					description:
						'If funds for this flow were returned after the flow went to the `succeeded` state, this field contains a reference to the ReceivedDebit return.',
					maxLength: 5000,
				},
			},
		}),
	treasury_inbound_transfers_resource_inbound_transfer_resource_status_transitions:
		() => ({
			type: 'object',
			description: '',
			required: ['failed_at', 'succeeded_at'],
			properties: {
				canceled_at: {
					type: 'integer',
					format: 'unix-time',
					nullable: true,
					description:
						'Timestamp describing when an InboundTransfer changed status to `canceled`.',
				},
				failed_at: {
					type: 'integer',
					format: 'unix-time',
					nullable: true,
					description:
						'Timestamp describing when an InboundTransfer changed status to `failed`.',
				},
				succeeded_at: {
					type: 'integer',
					format: 'unix-time',
					nullable: true,
					description:
						'Timestamp describing when an InboundTransfer changed status to `succeeded`.',
				},
			},
		}),
	treasury_outbound_payments_resource_ach_tracking_details: () => ({
		type: 'object',
		description: '',
		required: ['trace_id'],
		properties: {
			trace_id: {
				type: 'string',
				description:
					'ACH trace ID of the OutboundPayment for payments sent over the `ach` network.',
				maxLength: 5000,
			},
		},
	}),
	treasury_outbound_payments_resource_outbound_payment_resource_end_user_details:
		() => ({
			type: 'object',
			description: '',
			required: ['ip_address', 'present'],
			properties: {
				ip_address: {
					type: 'string',
					nullable: true,
					description:
						'IP address of the user initiating the OutboundPayment. Set if `present` is set to `true`. IP address collection is required for risk and compliance reasons. This will be used to help determine if the OutboundPayment is authorized or should be blocked.',
					maxLength: 5000,
				},
				present: {
					type: 'boolean',
					description:
						'`true` if the OutboundPayment creation request is being made on behalf of an end user by a platform. Otherwise, `false`.',
				},
			},
		}),
	treasury_outbound_payments_resource_outbound_payment_resource_status_transitions:
		() => ({
			type: 'object',
			description: '',
			required: ['canceled_at', 'failed_at', 'posted_at', 'returned_at'],
			properties: {
				canceled_at: {
					type: 'integer',
					format: 'unix-time',
					nullable: true,
					description:
						'Timestamp describing when an OutboundPayment changed status to `canceled`.',
				},
				failed_at: {
					type: 'integer',
					format: 'unix-time',
					nullable: true,
					description:
						'Timestamp describing when an OutboundPayment changed status to `failed`.',
				},
				posted_at: {
					type: 'integer',
					format: 'unix-time',
					nullable: true,
					description:
						'Timestamp describing when an OutboundPayment changed status to `posted`.',
				},
				returned_at: {
					type: 'integer',
					format: 'unix-time',
					nullable: true,
					description:
						'Timestamp describing when an OutboundPayment changed status to `returned`.',
				},
			},
		}),
	treasury_outbound_payments_resource_outbound_payment_resource_tracking_details:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				ach: {
					$ref: 'treasury_outbound_payments_resource_ach_tracking_details',
				},
				type: {
					type: 'string',
					description: 'The US bank account network used to send funds.',
					enum: ['ach', 'us_domestic_wire'],
				},
				us_domestic_wire: {
					$ref: 'treasury_outbound_payments_resource_us_domestic_wire_tracking_details',
				},
			},
		}),
	treasury_outbound_payments_resource_returned_status: () => ({
		type: 'object',
		description: '',
		required: ['code', 'network_details', 'transaction'],
		properties: {
			code: {
				type: 'string',
				description: 'Reason for the return.',
				enum: [
					'account_closed',
					'account_frozen',
					'bank_account_restricted',
					'bank_ownership_changed',
					'declined',
					'incorrect_account_holder_name',
					'invalid_account_number',
					'invalid_currency',
					'no_account',
					'other',
				],
			},
			network_details: {
				nullable: true,
				description:
					'Money movement network-specific details regarding the failure.',
				anyOf: [
					{ $ref: 'treasury_shared_resource_failure_details_network_details' },
				],
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The Transaction associated with this object.',
			},
		},
	}),
	treasury_outbound_payments_resource_us_domestic_wire_tracking_details:
		() => ({
			type: 'object',
			description: '',
			required: ['chips', 'imad', 'omad'],
			properties: {
				chips: {
					type: 'string',
					nullable: true,
					description:
						'CHIPS System Sequence Number (SSN) of the OutboundPayment for payments sent over the `us_domestic_wire` network.',
					maxLength: 5000,
				},
				imad: {
					type: 'string',
					nullable: true,
					description:
						'IMAD of the OutboundPayment for payments sent over the `us_domestic_wire` network.',
					maxLength: 5000,
				},
				omad: {
					type: 'string',
					nullable: true,
					description:
						'OMAD of the OutboundPayment for payments sent over the `us_domestic_wire` network.',
					maxLength: 5000,
				},
			},
		}),
	treasury_outbound_transfers_resource_ach_tracking_details: () => ({
		type: 'object',
		description: '',
		required: ['trace_id'],
		properties: {
			trace_id: {
				type: 'string',
				description:
					'ACH trace ID of the OutboundTransfer for transfers sent over the `ach` network.',
				maxLength: 5000,
			},
		},
	}),
	treasury_outbound_transfers_resource_outbound_transfer_resource_tracking_details:
		() => ({
			type: 'object',
			description: '',
			required: ['type'],
			properties: {
				ach: {
					$ref: 'treasury_outbound_transfers_resource_ach_tracking_details',
				},
				type: {
					type: 'string',
					description: 'The US bank account network used to send funds.',
					enum: ['ach', 'us_domestic_wire'],
				},
				us_domestic_wire: {
					$ref: 'treasury_outbound_transfers_resource_us_domestic_wire_tracking_details',
				},
			},
		}),
	treasury_outbound_transfers_resource_returned_details: () => ({
		type: 'object',
		description: '',
		required: ['code', 'network_details', 'transaction'],
		properties: {
			code: {
				type: 'string',
				description: 'Reason for the return.',
				enum: [
					'account_closed',
					'account_frozen',
					'bank_account_restricted',
					'bank_ownership_changed',
					'declined',
					'incorrect_account_holder_name',
					'invalid_account_number',
					'invalid_currency',
					'no_account',
					'other',
				],
			},
			network_details: {
				nullable: true,
				description:
					'Money movement network-specific details regarding the failure.',
				anyOf: [
					{ $ref: 'treasury_shared_resource_failure_details_network_details' },
				],
			},
			transaction: {
				anyOf: [
					{ type: 'string' },
					{
						type: 'object',
						description:
							'The expanded treasury.transaction object (when this field is listed in `expand`).',
						properties: { id: { type: 'string' }, object: { type: 'string' } },
						additionalProperties: true,
					},
				],
				description: 'The Transaction associated with this object.',
			},
		},
	}),
};
