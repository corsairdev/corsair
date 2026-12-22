// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData5: Record<string, () => unknown> = {
	'disputes.update': () => ({
		id: 'disputes.update',
		method: 'POST',
		path: '/v1/disputes/{dispute}',
		request: 'form',
		response: 'json',
		fields: [
			['dispute', 'path', 'dispute'],
			['evidence', 'body', 'evidence'],
			['expand', 'body', 'expand'],
			['intended_submission_method', 'body', 'intended_submission_method'],
			['metadata', 'body', 'metadata'],
			['submit', 'body', 'submit'],
		],
		input: {
			type: 'object',
			properties: {
				dispute: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				evidence: {
					type: 'object',
					description:
						'Evidence to upload, to respond to a dispute. Updating any field in the hash will submit all fields in the hash for review. The combined character count of all fields is limited to 150,000.',
					properties: {
						access_activity_log: {
							type: 'string',
							description:
								'Any server or activity logs showing proof that the customer accessed or downloaded the purchased digital product. This information should include IP addresses, corresponding timestamps, and any detailed recorded activity. Has a maximum character count of 20,000.',
							maxLength: 20000,
						},
						appeal: {
							description: 'Evidence to submit when appealing a dispute.',
							anyOf: [
								{
									type: 'object',
									properties: {
										card: {
											description: 'Evidence for a card dispute appeal.',
											anyOf: [
												{
													type: 'object',
													properties: {
														reason_for_filing: {
															description:
																'An explanation of the reason for filing the appeal.',
															anyOf: [
																{ type: 'string', maxLength: 20000 },
																{ type: 'string', enum: [''] },
															],
														},
														supporting_files: {
															description:
																'One or more document IDs returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `dispute_evidence` to support the appeal.',
															anyOf: [
																{ type: 'array', items: { type: 'string' } },
																{ type: 'string', enum: [''] },
															],
														},
													},
												},
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						billing_address: {
							type: 'string',
							description: 'The billing address provided by the customer.',
							maxLength: 5000,
						},
						cancellation_policy: {
							type: 'string',
							description:
								'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Your subscription cancellation policy, as shown to the customer.',
						},
						cancellation_policy_disclosure: {
							type: 'string',
							description:
								'An explanation of how and when the customer was shown your refund policy prior to purchase. Has a maximum character count of 20,000.',
							maxLength: 20000,
						},
						cancellation_rebuttal: {
							type: 'string',
							description:
								"A justification for why the customer's subscription was not canceled. Has a maximum character count of 20,000.",
							maxLength: 20000,
						},
						customer_communication: {
							type: 'string',
							description:
								'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any communication with the customer that you feel is relevant to your case. Examples include emails proving that the customer received the product or service, or demonstrating their use of or satisfaction with the product or service.',
						},
						customer_email_address: {
							type: 'string',
							description: 'The email address of the customer.',
							maxLength: 5000,
						},
						customer_name: {
							type: 'string',
							description: 'The name of the customer.',
							maxLength: 5000,
						},
						customer_purchase_ip: {
							type: 'string',
							description:
								'The IP address that the customer used when making the purchase.',
							maxLength: 5000,
						},
						customer_signature: {
							type: 'string',
							description:
								"(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) A relevant document or contract showing the customer's signature.",
						},
						duplicate_charge_documentation: {
							type: 'string',
							description:
								'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation for the prior charge that can uniquely identify the charge, such as a receipt, shipping label, work order, etc. This document should be paired with a similar document from the disputed payment that proves the two payments are separate.',
						},
						duplicate_charge_explanation: {
							type: 'string',
							description:
								'An explanation of the difference between the disputed charge versus the prior charge that appears to be a duplicate. Has a maximum character count of 20,000.',
							maxLength: 20000,
						},
						duplicate_charge_id: {
							type: 'string',
							description:
								'The Stripe ID for the prior charge which appears to be a duplicate of the disputed charge.',
							maxLength: 5000,
						},
						enhanced_evidence: {
							description:
								'Additional evidence for qualifying evidence programs.',
							anyOf: [
								{
									type: 'object',
									properties: {
										mastercard_compliance: {
											type: 'object',
											description:
												'Evidence provided for Mastercard compliance evidence submission.',
											properties: {
												fee_acknowledged: {
													type: 'boolean',
													description:
														'A field acknowledging the fee incurred when countering a Mastercard compliance dispute. If this field is set to true, evidence can be submitted for the compliance dispute.',
												},
											},
										},
										visa_compelling_evidence_3: {
											type: 'object',
											description:
												'Evidence provided for Visa Compelling Evidence 3.0 evidence submission.',
											properties: {
												disputed_transaction: {
													type: 'object',
													description:
														'Disputed transaction details for Visa Compelling Evidence 3.0 evidence submission.',
													properties: {
														customer_account_id: {
															description:
																'User Account ID used to log into business platform. Must be recognizable by the user.',
															anyOf: [
																{ type: 'string', maxLength: 5000 },
																{ type: 'string', enum: [''] },
															],
														},
														customer_device_fingerprint: {
															description:
																'Unique identifier of the cardholder’s device derived from a combination of at least two hardware and software attributes. Must be at least 20 characters.',
															anyOf: [
																{ type: 'string', maxLength: 5000 },
																{ type: 'string', enum: [''] },
															],
														},
														customer_device_id: {
															description:
																'Unique identifier of the cardholder’s device such as a device serial number (e.g., International Mobile Equipment Identity [IMEI]). Must be at least 15 characters.',
															anyOf: [
																{ type: 'string', maxLength: 5000 },
																{ type: 'string', enum: [''] },
															],
														},
														customer_email_address: {
															description: 'The email address of the customer.',
															anyOf: [
																{ type: 'string', maxLength: 5000 },
																{ type: 'string', enum: [''] },
															],
														},
														customer_purchase_ip: {
															description:
																'The IP address that the customer used when making the purchase.',
															anyOf: [
																{ type: 'string', maxLength: 5000 },
																{ type: 'string', enum: [''] },
															],
														},
														merchandise_or_services: {
															type: 'string',
															description:
																'Categorization of disputed payment.',
															enum: ['merchandise', 'services'],
														},
														product_description: {
															description:
																'A description of the product or service that was sold.',
															anyOf: [
																{ type: 'string', maxLength: 5000 },
																{ type: 'string', enum: [''] },
															],
														},
														shipping_address: {
															type: 'object',
															description:
																'The address to which a physical product was shipped. All fields are required for Visa Compelling Evidence 3.0 evidence submission.',
															properties: {
																city: {
																	description:
																		'City, district, suburb, town, or village.',
																	anyOf: [
																		{ type: 'string', maxLength: 5000 },
																		{ type: 'string', enum: [''] },
																	],
																},
																country: {
																	description:
																		'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
																	anyOf: [
																		{ type: 'string', maxLength: 5000 },
																		{ type: 'string', enum: [''] },
																	],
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
																		'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
																	anyOf: [
																		{ type: 'string', maxLength: 5000 },
																		{ type: 'string', enum: [''] },
																	],
																},
															},
														},
													},
												},
												prior_undisputed_transactions: {
													type: 'array',
													description:
														'List of exactly two prior undisputed transaction objects for Visa Compelling Evidence 3.0 evidence submission.',
													items: {
														type: 'object',
														required: ['charge'],
														properties: {
															charge: {
																type: 'string',
																description:
																	'Stripe charge ID for the Visa Compelling Evidence 3.0 eligible prior charge.',
																maxLength: 5000,
															},
															customer_account_id: {
																description:
																	'User Account ID used to log into business platform. Must be recognizable by the user.',
																anyOf: [
																	{ type: 'string', maxLength: 5000 },
																	{ type: 'string', enum: [''] },
																],
															},
															customer_device_fingerprint: {
																description:
																	'Unique identifier of the cardholder’s device derived from a combination of at least two hardware and software attributes. Must be at least 20 characters.',
																anyOf: [
																	{ type: 'string', maxLength: 5000 },
																	{ type: 'string', enum: [''] },
																],
															},
															customer_device_id: {
																description:
																	'Unique identifier of the cardholder’s device such as a device serial number (e.g., International Mobile Equipment Identity [IMEI]). Must be at least 15 characters.',
																anyOf: [
																	{ type: 'string', maxLength: 5000 },
																	{ type: 'string', enum: [''] },
																],
															},
															customer_email_address: {
																description:
																	'The email address of the customer.',
																anyOf: [
																	{ type: 'string', maxLength: 5000 },
																	{ type: 'string', enum: [''] },
																],
															},
															customer_purchase_ip: {
																description:
																	'The IP address that the customer used when making the purchase.',
																anyOf: [
																	{ type: 'string', maxLength: 5000 },
																	{ type: 'string', enum: [''] },
																],
															},
															product_description: {
																description:
																	'A description of the product or service that was sold.',
																anyOf: [
																	{ type: 'string', maxLength: 5000 },
																	{ type: 'string', enum: [''] },
																],
															},
															shipping_address: {
																type: 'object',
																description:
																	'The address to which a physical product was shipped. All fields are required for Visa Compelling Evidence 3.0 evidence submission.',
																properties: {
																	city: {
																		description:
																			'City, district, suburb, town, or village.',
																		anyOf: [
																			{ type: 'string', maxLength: 5000 },
																			{ type: 'string', enum: [''] },
																		],
																	},
																	country: {
																		description:
																			'Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).',
																		anyOf: [
																			{ type: 'string', maxLength: 5000 },
																			{ type: 'string', enum: [''] },
																		],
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
																			'State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).',
																		anyOf: [
																			{ type: 'string', maxLength: 5000 },
																			{ type: 'string', enum: [''] },
																		],
																	},
																},
															},
														},
													},
												},
											},
										},
										visa_compliance: {
											type: 'object',
											description:
												'Evidence provided for Visa compliance evidence submission.',
											properties: {
												fee_acknowledged: {
													type: 'boolean',
													description:
														'A field acknowledging the fee incurred when countering a Visa compliance dispute. If this field is set to true, evidence can be submitted for the compliance dispute. Stripe collects a 500 USD (or local equivalent) amount to cover the network costs associated with resolving compliance disputes. Stripe refunds the 500 USD network fee if you win the dispute.',
												},
											},
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						product_description: {
							type: 'string',
							description:
								'A description of the product or service that was sold. Has a maximum character count of 20,000.',
							maxLength: 20000,
						},
						receipt: {
							type: 'string',
							description:
								'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any receipt or message sent to the customer notifying them of the charge.',
						},
						refund_policy: {
							type: 'string',
							description:
								'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Your refund policy, as shown to the customer.',
						},
						refund_policy_disclosure: {
							type: 'string',
							description:
								'Documentation demonstrating that the customer was shown your refund policy prior to purchase. Has a maximum character count of 20,000.',
							maxLength: 20000,
						},
						refund_refusal_explanation: {
							type: 'string',
							description:
								'A justification for why the customer is not entitled to a refund. Has a maximum character count of 20,000.',
							maxLength: 20000,
						},
						service_date: {
							type: 'string',
							description:
								'The date on which the customer received or began receiving the purchased service, in a clear human-readable format.',
							maxLength: 5000,
						},
						service_documentation: {
							type: 'string',
							description:
								'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation showing proof that a service was provided to the customer. This could include a copy of a signed contract, work order, or other form of written agreement.',
						},
						shipping_address: {
							type: 'string',
							description:
								'The address to which a physical product was shipped. You should try to include as complete address information as possible.',
							maxLength: 5000,
						},
						shipping_carrier: {
							type: 'string',
							description:
								'The delivery service that shipped a physical product, such as Fedex, UPS, USPS, etc. If multiple carriers were used for this purchase, please separate them with commas.',
							maxLength: 5000,
						},
						shipping_date: {
							type: 'string',
							description:
								'The date on which a physical product began its route to the shipping address, in a clear human-readable format.',
							maxLength: 5000,
						},
						shipping_documentation: {
							type: 'string',
							description:
								"(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation showing proof that a product was shipped to the customer at the same address the customer provided to you. This could include a copy of the shipment receipt, shipping label, etc. It should show the customer's full shipping address, if possible.",
						},
						shipping_tracking_number: {
							type: 'string',
							description:
								'The tracking number for a physical product, obtained from the delivery service. If multiple tracking numbers were generated for this purchase, please separate them with commas.',
							maxLength: 5000,
						},
						uncategorized_file: {
							type: 'string',
							description:
								'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any additional evidence or statements.',
						},
						uncategorized_text: {
							type: 'string',
							description:
								'Any additional evidence or statements. Has a maximum character count of 20,000.',
							maxLength: 20000,
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				intended_submission_method: {
					type: 'string',
					description: 'Intended submission method for the dispute.',
					enum: [
						'manual',
						'prefer_manual',
						'prefer_smart_disputes',
						'smart_disputes',
					],
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				submit: {
					type: 'boolean',
					description:
						'Whether to immediately submit evidence to the bank. If `false`, evidence is staged on the dispute. Staged evidence is visible in the API and Dashboard, and can be submitted to the bank by making another request with this attribute set to `true` (the default).',
				},
			},
			required: ['dispute'],
		},
		output: { $ref: 'dispute' },
		empty: false,
		bodyAlternatives: [],
	}),
	'entitlements.activeEntitlements.get': () => ({
		id: 'entitlements.activeEntitlements.get',
		method: 'GET',
		path: '/v1/entitlements/active_entitlements/{id}',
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
					description: 'The ID of the entitlement.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'entitlements.active_entitlement' },
		empty: false,
		bodyAlternatives: [],
	}),
	'entitlements.activeEntitlements.list': () => ({
		id: 'entitlements.activeEntitlements.list',
		method: 'GET',
		path: '/v1/entitlements/active_entitlements',
		request: 'none',
		response: 'json',
		fields: [
			['customer', 'query', 'customer'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the customer.',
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
			required: ['customer'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					items: { $ref: 'entitlements.active_entitlement' },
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
	'entitlements.features.create': () => ({
		id: 'entitlements.features.create',
		method: 'POST',
		path: '/v1/entitlements/features',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['lookup_key', 'body', 'lookup_key'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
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
				lookup_key: {
					type: 'string',
					description:
						'A unique key you provide as your own system identifier. This may be up to 80 characters.',
					maxLength: 80,
				},
				metadata: {
					type: 'object',
					description:
						'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
					additionalProperties: { type: 'string' },
				},
				name: {
					type: 'string',
					description:
						"The feature's name, for your own purpose, not meant to be displayable to the customer.",
					maxLength: 80,
				},
			},
			required: ['lookup_key', 'name'],
		},
		output: { $ref: 'entitlements.feature' },
		empty: false,
		bodyAlternatives: [],
	}),
	'entitlements.features.get': () => ({
		id: 'entitlements.features.get',
		method: 'GET',
		path: '/v1/entitlements/features/{id}',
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
					description: 'The ID of the feature.',
				},
			},
			required: ['id'],
		},
		output: { $ref: 'entitlements.feature' },
		empty: false,
		bodyAlternatives: [],
	}),
	'entitlements.features.list': () => ({
		id: 'entitlements.features.list',
		method: 'GET',
		path: '/v1/entitlements/features',
		request: 'none',
		response: 'json',
		fields: [
			['archived', 'query', 'archived'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['lookup_key', 'query', 'lookup_key'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				archived: {
					type: 'boolean',
					description:
						'If set, filter results to only include features with the given archive status.',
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
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				lookup_key: {
					type: 'string',
					maxLength: 5000,
					description:
						'If set, filter results to only include features with the given lookup_key.',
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
				data: { type: 'array', items: { $ref: 'entitlements.feature' } },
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
					pattern: '^/v1/entitlements/features',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'entitlements.features.update': () => ({
		id: 'entitlements.features.update',
		method: 'POST',
		path: '/v1/entitlements/features/{id}',
		request: 'form',
		response: 'json',
		fields: [
			['id', 'path', 'id'],
			['active', 'body', 'active'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['name', 'body', 'name'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				active: {
					type: 'boolean',
					description:
						'Inactive features cannot be attached to new products and will not be returned from the features list endpoint.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				metadata: {
					description:
						'Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				name: {
					type: 'string',
					description:
						"The feature's name, for your own purpose, not meant to be displayable to the customer.",
					maxLength: 80,
				},
			},
			required: ['id'],
		},
		output: { $ref: 'entitlements.feature' },
		empty: false,
		bodyAlternatives: [],
	}),
	'ephemeralKeys.create': () => ({
		id: 'ephemeralKeys.create',
		method: 'POST',
		path: '/v1/ephemeral_keys',
		request: 'form',
		response: 'json',
		fields: [
			['customer', 'body', 'customer'],
			['expand', 'body', 'expand'],
			['issuing_card', 'body', 'issuing_card'],
			['nonce', 'body', 'nonce'],
			['verification_session', 'body', 'verification_session'],
		],
		input: {
			type: 'object',
			properties: {
				customer: {
					type: 'string',
					description:
						"The ID of the Customer you'd like to modify using the resulting ephemeral key.",
					maxLength: 5000,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				issuing_card: {
					type: 'string',
					description:
						"The ID of the Issuing Card you'd like to access using the resulting ephemeral key.",
					maxLength: 5000,
				},
				nonce: {
					type: 'string',
					description:
						'A single-use token, created by Stripe.js, used for creating ephemeral keys for Issuing Cards without exchanging sensitive information.',
					maxLength: 5000,
				},
				verification_session: {
					type: 'string',
					description:
						"The ID of the Identity VerificationSession you'd like to access using the resulting ephemeral key",
					maxLength: 5000,
				},
			},
			required: [],
		},
		output: { $ref: 'ephemeral_key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'ephemeralKeys.delete': () => ({
		id: 'ephemeralKeys.delete',
		method: 'DELETE',
		path: '/v1/ephemeral_keys/{key}',
		request: 'form',
		response: 'json',
		fields: [
			['key', 'path', 'key'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				key: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['key'],
		},
		output: { $ref: 'ephemeral_key' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.get': () => ({
		id: 'events.get',
		method: 'GET',
		path: '/v1/events/{id}',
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
		output: { $ref: 'event' },
		empty: false,
		bodyAlternatives: [],
	}),
	'events.list': () => ({
		id: 'events.list',
		method: 'GET',
		path: '/v1/events',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['delivery_success', 'query', 'delivery_success'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['type', 'query', 'type'],
			['types', 'query', 'types'],
		],
		input: {
			type: 'object',
			properties: {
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
					description:
						'Only return events that were created during the given date interval.',
				},
				delivery_success: {
					type: 'boolean',
					description:
						'Filter events by whether all webhooks were successfully delivered. If false, events which are still pending or have failed all delivery attempts to a webhook endpoint will be returned.',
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
					maxLength: 5000,
					description:
						'A string containing a specific event name, or group of events using * as a wildcard. The list will be filtered to include only events with a matching event property.',
				},
				types: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'An array of up to 20 strings containing specific event names. The list will be filtered to include only events with a matching event property. You may pass either `type` or `types`, but not both.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'event' } },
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
					pattern: '^/v1/events',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'exchangeRates.get': () => ({
		id: 'exchangeRates.get',
		method: 'GET',
		path: '/v1/exchange_rates/{rate_id}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['rate_id', 'path', 'rate_id'],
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
				rate_id: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['rate_id'],
		},
		output: { $ref: 'exchange_rate' },
		empty: false,
		bodyAlternatives: [],
	}),
	'exchangeRates.list': () => ({
		id: 'exchangeRates.list',
		method: 'GET',
		path: '/v1/exchange_rates',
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
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `ending_before` is the currency that defines your place in the list. For instance, if you make a list request and receive 100 objects, starting with the exchange rate for currency X your subsequent call can include `ending_before=obj_bar` in order to fetch the previous page of the list.',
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
						'A limit on the number of objects to be returned. Limit can range between 1 and total number of supported payout currencies, and the default is the max.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is the currency that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with the exchange rate for currency X, your subsequent call can include `starting_after=X` in order to fetch the next page of the list.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'exchange_rate' } },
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
					pattern: '^/v1/exchange_rates',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'fileLinks.create': () => ({
		id: 'fileLinks.create',
		method: 'POST',
		path: '/v1/file_links',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
			['file', 'body', 'file'],
			['metadata', 'body', 'metadata'],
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
				expires_at: {
					type: 'integer',
					format: 'unix-time',
					description: "The link isn't usable after this future timestamp.",
				},
				file: {
					type: 'string',
					description:
						"The ID of the file. The file's `purpose` must be one of the following: `business_icon`, `business_logo`, `customer_signature`, `dispute_evidence`, `finance_report_run`, `financial_account_statement`, `identity_document_downloadable`, `issuing_regulatory_reporting`, `pci_document`, `selfie`, `sigma_scheduled_query`, `tax_document_user_upload`, `terminal_android_apk`, or `terminal_reader_splashscreen`.",
					maxLength: 5000,
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['file'],
		},
		output: { $ref: 'file_link' },
		empty: false,
		bodyAlternatives: [],
	}),
	'fileLinks.get': () => ({
		id: 'fileLinks.get',
		method: 'GET',
		path: '/v1/file_links/{link}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['link', 'path', 'link'],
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
				link: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
			},
			required: ['link'],
		},
		output: { $ref: 'file_link' },
		empty: false,
		bodyAlternatives: [],
	}),
	'fileLinks.list': () => ({
		id: 'fileLinks.list',
		method: 'GET',
		path: '/v1/file_links',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['expired', 'query', 'expired'],
			['file', 'query', 'file'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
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
					description:
						'Only return links that were created during the given date interval.',
				},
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
				expired: {
					type: 'boolean',
					description:
						'Filter links by their expiration status. By default, Stripe returns all links.',
				},
				file: {
					type: 'string',
					maxLength: 5000,
					description: 'Only return links for the given file.',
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
					items: { $ref: 'file_link' },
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
					pattern: '^/v1/file_links',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'fileLinks.update': () => ({
		id: 'fileLinks.update',
		method: 'POST',
		path: '/v1/file_links/{link}',
		request: 'form',
		response: 'json',
		fields: [
			['link', 'path', 'link'],
			['expand', 'body', 'expand'],
			['expires_at', 'body', 'expires_at'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				link: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				expires_at: {
					description:
						'A future timestamp after which the link will no longer be usable, or `now` to expire the link immediately.',
					anyOf: [
						{ type: 'string', enum: ['now'], maxLength: 5000 },
						{ type: 'integer', format: 'unix-time' },
						{ type: 'string', enum: [''] },
					],
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
			},
			required: ['link'],
		},
		output: { $ref: 'file_link' },
		empty: false,
		bodyAlternatives: [],
	}),
	'files.create': () => ({
		id: 'files.create',
		method: 'POST',
		path: '/v1/files',
		host: 'https://files.stripe.com',
		request: 'multipart',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['file', 'body', 'file'],
			['file_link_data', 'body', 'file_link_data'],
			['purpose', 'body', 'purpose'],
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
				file: {
					type: 'string',
					format: 'binary',
					description:
						'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers for the `multipart/form-data` protocol.',
				},
				file_link_data: {
					type: 'object',
					description:
						'Optional parameters that automatically create a [file link](https://docs.stripe.com/api#file_links) for the newly created file.',
					required: ['create'],
					properties: {
						create: {
							type: 'boolean',
							description:
								"Set this to `true` to create a file link for the newly created file. Creating a link is only possible when the file's `purpose` is one of the following: `business_icon`, `business_logo`, `customer_signature`, `dispute_evidence`, `issuing_regulatory_reporting`, `pci_document`, `tax_document_user_upload`, `terminal_android_apk`, or `terminal_reader_splashscreen`.",
						},
						expires_at: {
							type: 'integer',
							format: 'unix-time',
							description:
								"The link isn't available after this future timestamp.",
						},
						metadata: {
							description:
								'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
							anyOf: [
								{ type: 'object', additionalProperties: { type: 'string' } },
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				purpose: {
					type: 'string',
					description:
						'The [purpose](https://docs.stripe.com/file-upload#uploading-a-file) of the uploaded file.',
					enum: [
						'account_requirement',
						'additional_verification',
						'business_icon',
						'business_logo',
						'customer_signature',
						'dispute_evidence',
						'identity_document',
						'issuing_regulatory_reporting',
						'pci_document',
						'platform_terms_of_service',
						'tax_document_user_upload',
						'terminal_android_apk',
						'terminal_reader_splashscreen',
						'terminal_wifi_certificate',
						'terminal_wifi_private_key',
					],
				},
			},
			required: ['file', 'purpose'],
		},
		output: { $ref: 'file' },
		empty: false,
		bodyAlternatives: [],
	}),
	'files.get': () => ({
		id: 'files.get',
		method: 'GET',
		path: '/v1/files/{file}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['file', 'path', 'file'],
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
				file: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['file'],
		},
		output: { $ref: 'file' },
		empty: false,
		bodyAlternatives: [],
	}),
	'files.list': () => ({
		id: 'files.list',
		method: 'GET',
		path: '/v1/files',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['purpose', 'query', 'purpose'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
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
					description:
						'Only return files that were created during the given date interval.',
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
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				purpose: {
					type: 'string',
					enum: [
						'account_requirement',
						'additional_verification',
						'business_icon',
						'business_logo',
						'customer_signature',
						'dispute_evidence',
						'document_provider_identity_document',
						'finance_report_run',
						'financial_account_statement',
						'identity_document',
						'identity_document_downloadable',
						'issuing_regulatory_reporting',
						'pci_document',
						'platform_terms_of_service',
						'selfie',
						'sigma_scheduled_query',
						'tax_document_user_upload',
						'terminal_android_apk',
						'terminal_reader_splashscreen',
						'terminal_wifi_certificate',
						'terminal_wifi_private_key',
					],
					maxLength: 5000,
					description:
						"Filter queries by the file purpose. If you don't provide a purpose, the queries return unfiltered files.",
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
				data: { type: 'array', items: { $ref: 'file' } },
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
					pattern: '^/v1/files',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.accounts.disconnect': () => ({
		id: 'financialConnections.accounts.disconnect',
		method: 'POST',
		path: '/v1/financial_connections/accounts/{account}/disconnect',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['account'],
		},
		output: { $ref: 'financial_connections.account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.accounts.get': () => ({
		id: 'financialConnections.accounts.get',
		method: 'GET',
		path: '/v1/financial_connections/accounts/{account}',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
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
			required: ['account'],
		},
		output: { $ref: 'financial_connections.account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.accounts.list': () => ({
		id: 'financialConnections.accounts.list',
		method: 'GET',
		path: '/v1/financial_connections/accounts',
		request: 'none',
		response: 'json',
		fields: [
			['account_holder', 'query', 'account_holder'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['session', 'query', 'session'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				account_holder: {
					type: 'object',
					properties: {
						account: {
							type: 'string',
							description:
								'The ID of the Stripe account whose accounts you will retrieve.',
							maxLength: 5000,
						},
						customer: {
							type: 'string',
							description:
								'The ID of the Stripe customer whose accounts you will retrieve.',
							maxLength: 5000,
						},
						customer_account: {
							type: 'string',
							description:
								'The ID of the Account representing a customer whose accounts you will retrieve.',
							maxLength: 5000,
						},
					},
					description:
						'If present, only return accounts that belong to the specified account holder. `account_holder[customer]` and `account_holder[account]` are mutually exclusive.',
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
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				session: {
					type: 'string',
					maxLength: 5000,
					description:
						'If present, only return accounts that were collected as part of the given session.',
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
					items: { $ref: 'financial_connections.account' },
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
					pattern: '^/v1/financial_connections/accounts',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.accounts.listOwners': () => ({
		id: 'financialConnections.accounts.listOwners',
		method: 'GET',
		path: '/v1/financial_connections/accounts/{account}/owners',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['ownership', 'query', 'ownership'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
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
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				ownership: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the ownership object to fetch owners from.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['account', 'ownership'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'financial_connections.account_owner' },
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
	'financialConnections.accounts.refresh': () => ({
		id: 'financialConnections.accounts.refresh',
		method: 'POST',
		path: '/v1/financial_connections/accounts/{account}/refresh',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['expand', 'body', 'expand'],
			['features', 'body', 'features'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				features: {
					type: 'array',
					description:
						'The list of account features that you would like to refresh.',
					items: {
						type: 'string',
						enum: ['balance', 'ownership', 'transactions'],
					},
				},
			},
			required: ['account', 'features'],
		},
		output: { $ref: 'financial_connections.account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.accounts.subscribe': () => ({
		id: 'financialConnections.accounts.subscribe',
		method: 'POST',
		path: '/v1/financial_connections/accounts/{account}/subscribe',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['expand', 'body', 'expand'],
			['features', 'body', 'features'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				features: {
					type: 'array',
					description:
						'The list of account features to which you would like to subscribe.',
					items: { type: 'string', enum: ['transactions'] },
				},
			},
			required: ['account', 'features'],
		},
		output: { $ref: 'financial_connections.account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.accounts.unsubscribe': () => ({
		id: 'financialConnections.accounts.unsubscribe',
		method: 'POST',
		path: '/v1/financial_connections/accounts/{account}/unsubscribe',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['expand', 'body', 'expand'],
			['features', 'body', 'features'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				features: {
					type: 'array',
					description:
						'The list of account features from which you would like to unsubscribe.',
					items: { type: 'string', enum: ['transactions'] },
				},
			},
			required: ['account', 'features'],
		},
		output: { $ref: 'financial_connections.account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.sessions.create': () => ({
		id: 'financialConnections.sessions.create',
		method: 'POST',
		path: '/v1/financial_connections/sessions',
		request: 'form',
		response: 'json',
		fields: [
			['account_holder', 'body', 'account_holder'],
			['expand', 'body', 'expand'],
			['filters', 'body', 'filters'],
			['limits', 'body', 'limits'],
			['manual_entry', 'body', 'manual_entry'],
			['permissions', 'body', 'permissions'],
			['prefetch', 'body', 'prefetch'],
			['return_url', 'body', 'return_url'],
		],
		input: {
			type: 'object',
			properties: {
				account_holder: {
					type: 'object',
					description: 'The account holder to link accounts for.',
					required: ['type'],
					properties: {
						account: {
							type: 'string',
							description:
								'The ID of the Stripe account whose accounts you will retrieve. Only available when `type` is `account`.',
							maxLength: 5000,
						},
						customer: {
							type: 'string',
							description:
								'The ID of the Stripe customer whose accounts you will retrieve. Only available when `type` is `customer`.',
							maxLength: 5000,
						},
						customer_account: {
							type: 'string',
							description:
								'The ID of Account representing a customer whose accounts you will retrieve. Only available when `type` is `customer`.',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description: 'Type of account holder to collect accounts for.',
							enum: ['account', 'customer'],
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				filters: {
					type: 'object',
					description: 'Filters to restrict the kinds of accounts to collect.',
					properties: {
						account_subcategories: {
							type: 'array',
							description:
								'Restricts the Session to subcategories of accounts that can be linked. Valid subcategories are: `checking`, `savings`, `mortgage`, `line_of_credit`, `credit_card`.',
							items: {
								type: 'string',
								enum: [
									'checking',
									'credit_card',
									'line_of_credit',
									'mortgage',
									'savings',
								],
							},
						},
						country: {
							type: 'string',
							description:
								'Country from which to collect accounts. Supported values are `US` and `CA`.',
							maxLength: 5000,
						},
						require_payment_method_support: {
							type: 'string',
							description:
								'Whether the session should require payment method support and successful account number retrieval before completion.',
							enum: ['all', 'at_least_one', 'none'],
						},
					},
				},
				limits: {
					type: 'object',
					description: 'Settings for configuring Session-specific limits.',
					required: ['accounts'],
					properties: {
						accounts: {
							description:
								'The number of accounts that can be linked in this Session. Pass an empty value to allow any number of accounts.',
							anyOf: [{ type: 'integer' }, { type: 'string', enum: [''] }],
						},
					},
				},
				manual_entry: {
					type: 'object',
					description: 'Customize manual entry behavior',
					properties: {
						mode: {
							type: 'string',
							description: 'How manual entry should be handled.',
							enum: ['automatic', 'disabled'],
						},
					},
				},
				permissions: {
					type: 'array',
					description:
						'List of data features that you would like to request access to. Possible values are `balances`, `transactions`, `ownership`, and `payment_method`.',
					items: {
						type: 'string',
						enum: ['balances', 'ownership', 'payment_method', 'transactions'],
						maxLength: 5000,
					},
				},
				prefetch: {
					type: 'array',
					description:
						'List of data features that you would like to retrieve upon account creation.',
					items: {
						type: 'string',
						enum: ['balances', 'ownership', 'transactions'],
					},
				},
				return_url: {
					type: 'string',
					description:
						'For webview integrations only. Upon completing OAuth login in the native browser, the user will be redirected to this URL to return to your app.',
					maxLength: 5000,
				},
			},
			required: ['account_holder', 'permissions'],
		},
		output: { $ref: 'financial_connections.session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.sessions.get': () => ({
		id: 'financialConnections.sessions.get',
		method: 'GET',
		path: '/v1/financial_connections/sessions/{session}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['session', 'path', 'session'],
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
				session: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['session'],
		},
		output: { $ref: 'financial_connections.session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.transactions.get': () => ({
		id: 'financialConnections.transactions.get',
		method: 'GET',
		path: '/v1/financial_connections/transactions/{transaction}',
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
		output: { $ref: 'financial_connections.transaction' },
		empty: false,
		bodyAlternatives: [],
	}),
	'financialConnections.transactions.list': () => ({
		id: 'financialConnections.transactions.list',
		method: 'GET',
		path: '/v1/financial_connections/transactions',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'query', 'account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['transacted_at', 'query', 'transacted_at'],
			['transaction_refresh', 'query', 'transaction_refresh'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description:
						'The ID of the Financial Connections Account whose transactions will be retrieved.',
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
				transacted_at: {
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
					description:
						'A filter on the list based on the object `transacted_at` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with the following options:',
				},
				transaction_refresh: {
					type: 'object',
					required: ['after'],
					properties: {
						after: {
							type: 'string',
							description:
								'Return results where the transactions were created or updated by a refresh that took place after this refresh (non-inclusive).',
							maxLength: 5000,
						},
					},
					description:
						'A filter on the list based on the object `transaction_refresh` field. The value can be a dictionary with the following options:',
				},
			},
			required: ['account'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: {
					type: 'array',
					description: 'Details about each object.',
					items: { $ref: 'financial_connections.transaction' },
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
					pattern: '^/v1/financial_connections/transactions',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'forwarding.requests.create': () => ({
		id: 'forwarding.requests.create',
		method: 'POST',
		path: '/v1/forwarding/requests',
		request: 'form',
		response: 'json',
		fields: [
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['payment_method', 'body', 'payment_method'],
			['replacements', 'body', 'replacements'],
			['request', 'body', 'request'],
			['url', 'body', 'url'],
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
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
				payment_method: {
					type: 'string',
					description:
						'The PaymentMethod to insert into the forwarded request. Forwarding previously consumed PaymentMethods is allowed.',
					maxLength: 5000,
				},
				replacements: {
					type: 'array',
					description:
						'The field kinds to be replaced in the forwarded request.',
					items: {
						type: 'string',
						enum: [
							'card_cvc',
							'card_expiry',
							'card_number',
							'cardholder_name',
							'request_signature',
						],
					},
				},
				request: {
					type: 'object',
					description:
						'The request body and headers to be sent to the destination endpoint.',
					properties: {
						body: {
							type: 'string',
							description:
								'The body payload to send to the destination endpoint.',
							maxLength: 5000,
						},
						headers: {
							type: 'array',
							description:
								'The headers to include in the forwarded request. Can be omitted if no additional headers (excluding Stripe-generated ones such as the Content-Type header) should be included.',
							items: {
								type: 'object',
								required: ['name', 'value'],
								properties: {
									name: {
										type: 'string',
										description: 'The header name.',
										maxLength: 5000,
									},
									value: {
										type: 'string',
										description: 'The header value.',
										maxLength: 5000,
									},
								},
							},
						},
					},
				},
				url: {
					type: 'string',
					description:
						'The destination URL for the forwarded request. Must be supported by the config.',
					maxLength: 5000,
				},
			},
			required: ['payment_method', 'replacements', 'url'],
		},
		output: { $ref: 'forwarding.request' },
		empty: false,
		bodyAlternatives: [],
	}),
	'forwarding.requests.get': () => ({
		id: 'forwarding.requests.get',
		method: 'GET',
		path: '/v1/forwarding/requests/{id}',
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
		output: { $ref: 'forwarding.request' },
		empty: false,
		bodyAlternatives: [],
	}),
	'forwarding.requests.list': () => ({
		id: 'forwarding.requests.list',
		method: 'GET',
		path: '/v1/forwarding/requests',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				created: {
					type: 'object',
					properties: {
						gt: {
							type: 'integer',
							description:
								'Return results where the `created` field is greater than this value.',
						},
						gte: {
							type: 'integer',
							description:
								'Return results where the `created` field is greater than or equal to this value.',
						},
						lt: {
							type: 'integer',
							description:
								'Return results where the `created` field is less than this value.',
						},
						lte: {
							type: 'integer',
							description:
								'Return results where the `created` field is less than or equal to this value.',
						},
					},
					description:
						'Similar to other List endpoints, filters results based on created timestamp. You can pass gt, gte, lt, and lte timestamp values.',
				},
				ending_before: {
					type: 'string',
					maxLength: 5000,
					description:
						'A pagination cursor to fetch the previous page of the list. The value must be a ForwardingRequest ID.',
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
						'A pagination cursor to fetch the next page of the list. The value must be a ForwardingRequest ID.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			description: 'List of ForwardingRequest data.',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'forwarding.request' } },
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
	'identity.verificationReports.get': () => ({
		id: 'identity.verificationReports.get',
		method: 'GET',
		path: '/v1/identity/verification_reports/{report}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['report', 'path', 'report'],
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
				report: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['report'],
		},
		output: { $ref: 'identity.verification_report' },
		empty: false,
		bodyAlternatives: [],
	}),
	'identity.verificationReports.list': () => ({
		id: 'identity.verificationReports.list',
		method: 'GET',
		path: '/v1/identity/verification_reports',
		request: 'none',
		response: 'json',
		fields: [
			['client_reference_id', 'query', 'client_reference_id'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['starting_after', 'query', 'starting_after'],
			['type', 'query', 'type'],
			['verification_session', 'query', 'verification_session'],
		],
		input: {
			type: 'object',
			properties: {
				client_reference_id: {
					type: 'string',
					maxLength: 5000,
					description:
						'A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.',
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
					description:
						'Only return VerificationReports that were created during the given date interval.',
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
					enum: ['document', 'id_number'],
					description: 'Only return VerificationReports of this type',
				},
				verification_session: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return VerificationReports created by this VerificationSession ID. It is allowed to provide a VerificationIntent ID.',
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
					items: { $ref: 'identity.verification_report' },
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
					pattern: '^/v1/identity/verification_reports',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'identity.verificationSessions.cancel': () => ({
		id: 'identity.verificationSessions.cancel',
		method: 'POST',
		path: '/v1/identity/verification_sessions/{session}/cancel',
		request: 'form',
		response: 'json',
		fields: [
			['session', 'path', 'session'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				session: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['session'],
		},
		output: { $ref: 'identity.verification_session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'identity.verificationSessions.create': () => ({
		id: 'identity.verificationSessions.create',
		method: 'POST',
		path: '/v1/identity/verification_sessions',
		request: 'form',
		response: 'json',
		fields: [
			['client_reference_id', 'body', 'client_reference_id'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['options', 'body', 'options'],
			['provided_details', 'body', 'provided_details'],
			['related_customer', 'body', 'related_customer'],
			['related_customer_account', 'body', 'related_customer_account'],
			['related_person', 'body', 'related_person'],
			['return_url', 'body', 'return_url'],
			['type', 'body', 'type'],
			['verification_flow', 'body', 'verification_flow'],
		],
		input: {
			type: 'object',
			properties: {
				client_reference_id: {
					type: 'string',
					description:
						'A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.',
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
				options: {
					type: 'object',
					description:
						'A set of options for the session’s verification checks.',
					properties: {
						document: {
							description:
								'Options that apply to the [document check](https://docs.stripe.com/identity/verification-checks?type=document).',
							anyOf: [
								{
									type: 'object',
									properties: {
										allowed_types: {
											type: 'array',
											description:
												'Array of strings of allowed identity document types. If the provided identity document isn’t one of the allowed types, the verification check will fail with a document_type_not_allowed error code.',
											items: {
												type: 'string',
												enum: ['driving_license', 'id_card', 'passport'],
											},
										},
										require_id_number: {
											type: 'boolean',
											description:
												'Collect an ID number and perform an [ID number check](https://docs.stripe.com/identity/verification-checks?type=id-number) with the document’s extracted name and date of birth.',
										},
										require_live_capture: {
											type: 'boolean',
											description:
												'Disable image uploads, identity document images have to be captured using the device’s camera.',
										},
										require_matching_selfie: {
											type: 'boolean',
											description:
												'Capture a face image and perform a [selfie check](https://docs.stripe.com/identity/verification-checks?type=selfie) comparing a photo ID and a picture of your user’s face. [Learn more](https://docs.stripe.com/identity/selfie).',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				provided_details: {
					type: 'object',
					description:
						'Details provided about the user being verified. These details might be shown to the user.',
					properties: {
						email: {
							type: 'string',
							description: 'Email of user being verified',
							maxLength: 800,
						},
						phone: {
							type: 'string',
							description: 'Phone number of user being verified',
						},
					},
				},
				related_customer: {
					type: 'string',
					description: 'Customer ID',
					maxLength: 5000,
				},
				related_customer_account: {
					type: 'string',
					description: 'The ID of the Account representing a customer.',
					maxLength: 5000,
				},
				related_person: {
					type: 'object',
					description:
						'Tokens referencing a Person resource and its associated account.',
					required: ['account', 'person'],
					properties: {
						account: {
							type: 'string',
							description:
								'A token representing a connected account. If provided, the person parameter is also required and must be associated with the account.',
							maxLength: 5000,
						},
						person: {
							type: 'string',
							description:
								'A token referencing a Person resource that this verification is being used to verify.',
							maxLength: 5000,
						},
					},
				},
				return_url: {
					type: 'string',
					description:
						'The URL that the user will be redirected to upon completing the verification flow.',
				},
				type: {
					type: 'string',
					description:
						'The type of [verification check](https://docs.stripe.com/identity/verification-checks) to be performed. You must provide a `type` if not passing `verification_flow`.',
					enum: ['document', 'id_number'],
				},
				verification_flow: {
					type: 'string',
					description:
						'The ID of a verification flow from the Dashboard. See https://docs.stripe.com/identity/verification-flows.',
					maxLength: 5000,
				},
			},
			required: [],
		},
		output: { $ref: 'identity.verification_session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'identity.verificationSessions.get': () => ({
		id: 'identity.verificationSessions.get',
		method: 'GET',
		path: '/v1/identity/verification_sessions/{session}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['session', 'path', 'session'],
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
				session: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['session'],
		},
		output: { $ref: 'identity.verification_session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'identity.verificationSessions.list': () => ({
		id: 'identity.verificationSessions.list',
		method: 'GET',
		path: '/v1/identity/verification_sessions',
		request: 'none',
		response: 'json',
		fields: [
			['client_reference_id', 'query', 'client_reference_id'],
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['related_customer', 'query', 'related_customer'],
			['related_customer_account', 'query', 'related_customer_account'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
				client_reference_id: {
					type: 'string',
					maxLength: 5000,
					description:
						'A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.',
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
					description:
						'Only return VerificationSessions that were created during the given date interval.',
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
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				related_customer: {
					type: 'string',
					maxLength: 5000,
					description: 'Customer ID',
				},
				related_customer_account: {
					type: 'string',
					maxLength: 5000,
					description: 'The ID of the Account representing a customer.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['canceled', 'processing', 'requires_input', 'verified'],
					description:
						'Only return VerificationSessions with this status. [Learn more about the lifecycle of sessions](https://docs.stripe.com/identity/how-sessions-work).',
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
					items: { $ref: 'identity.verification_session' },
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
					pattern: '^/v1/identity/verification_sessions',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'identity.verificationSessions.redact': () => ({
		id: 'identity.verificationSessions.redact',
		method: 'POST',
		path: '/v1/identity/verification_sessions/{session}/redact',
		request: 'form',
		response: 'json',
		fields: [
			['session', 'path', 'session'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				session: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['session'],
		},
		output: { $ref: 'identity.verification_session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'identity.verificationSessions.update': () => ({
		id: 'identity.verificationSessions.update',
		method: 'POST',
		path: '/v1/identity/verification_sessions/{session}',
		request: 'form',
		response: 'json',
		fields: [
			['session', 'path', 'session'],
			['expand', 'body', 'expand'],
			['metadata', 'body', 'metadata'],
			['options', 'body', 'options'],
			['provided_details', 'body', 'provided_details'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				session: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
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
				options: {
					type: 'object',
					description:
						'A set of options for the session’s verification checks.',
					properties: {
						document: {
							description:
								'Options that apply to the [document check](https://docs.stripe.com/identity/verification-checks?type=document).',
							anyOf: [
								{
									type: 'object',
									properties: {
										allowed_types: {
											type: 'array',
											description:
												'Array of strings of allowed identity document types. If the provided identity document isn’t one of the allowed types, the verification check will fail with a document_type_not_allowed error code.',
											items: {
												type: 'string',
												enum: ['driving_license', 'id_card', 'passport'],
											},
										},
										require_id_number: {
											type: 'boolean',
											description:
												'Collect an ID number and perform an [ID number check](https://docs.stripe.com/identity/verification-checks?type=id-number) with the document’s extracted name and date of birth.',
										},
										require_live_capture: {
											type: 'boolean',
											description:
												'Disable image uploads, identity document images have to be captured using the device’s camera.',
										},
										require_matching_selfie: {
											type: 'boolean',
											description:
												'Capture a face image and perform a [selfie check](https://docs.stripe.com/identity/verification-checks?type=selfie) comparing a photo ID and a picture of your user’s face. [Learn more](https://docs.stripe.com/identity/selfie).',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				provided_details: {
					type: 'object',
					description:
						'Details provided about the user being verified. These details may be shown to the user.',
					properties: {
						email: {
							type: 'string',
							description: 'Email of user being verified',
							maxLength: 800,
						},
						phone: {
							type: 'string',
							description: 'Phone number of user being verified',
						},
					},
				},
				type: {
					type: 'string',
					description:
						'The type of [verification check](https://docs.stripe.com/identity/verification-checks) to be performed.',
					enum: ['document', 'id_number'],
				},
			},
			required: ['session'],
		},
		output: { $ref: 'identity.verification_session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoicePayments.get': () => ({
		id: 'invoicePayments.get',
		method: 'GET',
		path: '/v1/invoice_payments/{invoice_payment}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['invoice_payment', 'path', 'invoice_payment'],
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
				invoice_payment: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['invoice_payment'],
		},
		output: { $ref: 'invoice_payment' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoicePayments.list': () => ({
		id: 'invoicePayments.list',
		method: 'GET',
		path: '/v1/invoice_payments',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['invoice', 'query', 'invoice'],
			['limit', 'query', 'limit'],
			['payment', 'query', 'payment'],
			['starting_after', 'query', 'starting_after'],
			['status', 'query', 'status'],
		],
		input: {
			type: 'object',
			properties: {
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
					description:
						'Only return invoice payments that were created during the given date interval.',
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
				invoice: {
					type: 'string',
					maxLength: 5000,
					description:
						'The identifier of the invoice whose payments to return.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				payment: {
					type: 'object',
					required: ['type'],
					properties: {
						payment_intent: {
							type: 'string',
							description:
								'Only return invoice payments associated by this payment intent ID.',
							maxLength: 5000,
						},
						payment_record: {
							type: 'string',
							description:
								'Only return invoice payments associated by this payment record ID.',
							maxLength: 5000,
						},
						type: {
							type: 'string',
							description:
								'Only return invoice payments associated by this payment type.',
							enum: ['payment_intent', 'payment_record'],
						},
					},
					description: 'The payment details of the invoice payments to return.',
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
				status: {
					type: 'string',
					enum: ['canceled', 'open', 'paid'],
					description: 'The status of the invoice payments to return.',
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
					items: { $ref: 'invoice_payment' },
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
	'invoiceRenderingTemplates.archive': () => ({
		id: 'invoiceRenderingTemplates.archive',
		method: 'POST',
		path: '/v1/invoice_rendering_templates/{template}/archive',
		request: 'form',
		response: 'json',
		fields: [
			['template', 'path', 'template'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				template: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['template'],
		},
		output: { $ref: 'invoice_rendering_template' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoiceRenderingTemplates.get': () => ({
		id: 'invoiceRenderingTemplates.get',
		method: 'GET',
		path: '/v1/invoice_rendering_templates/{template}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['template', 'path', 'template'],
			['version', 'query', 'version'],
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
				template: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				version: { type: 'integer' },
			},
			required: ['template'],
		},
		output: { $ref: 'invoice_rendering_template' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoiceRenderingTemplates.list': () => ({
		id: 'invoiceRenderingTemplates.list',
		method: 'GET',
		path: '/v1/invoice_rendering_templates',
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
				status: { type: 'string', enum: ['active', 'archived'] },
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
					items: { $ref: 'invoice_rendering_template' },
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
	'invoiceRenderingTemplates.unarchive': () => ({
		id: 'invoiceRenderingTemplates.unarchive',
		method: 'POST',
		path: '/v1/invoice_rendering_templates/{template}/unarchive',
		request: 'form',
		response: 'json',
		fields: [
			['template', 'path', 'template'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				template: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
			},
			required: ['template'],
		},
		output: { $ref: 'invoice_rendering_template' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoiceitems.create': () => ({
		id: 'invoiceitems.create',
		method: 'POST',
		path: '/v1/invoiceitems',
		request: 'form',
		response: 'json',
		fields: [
			['amount', 'body', 'amount'],
			['currency', 'body', 'currency'],
			['customer', 'body', 'customer'],
			['customer_account', 'body', 'customer_account'],
			['description', 'body', 'description'],
			['discountable', 'body', 'discountable'],
			['discounts', 'body', 'discounts'],
			['expand', 'body', 'expand'],
			['invoice', 'body', 'invoice'],
			['metadata', 'body', 'metadata'],
			['period', 'body', 'period'],
			['price_data', 'body', 'price_data'],
			['pricing', 'body', 'pricing'],
			['quantity', 'body', 'quantity'],
			['quantity_decimal', 'body', 'quantity_decimal'],
			['subscription', 'body', 'subscription'],
			['tax_behavior', 'body', 'tax_behavior'],
			['tax_code', 'body', 'tax_code'],
			['tax_rates', 'body', 'tax_rates'],
			['unit_amount_decimal', 'body', 'unit_amount_decimal'],
		],
		input: {
			type: 'object',
			properties: {
				amount: {
					type: 'integer',
					description:
						'The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. Passing in a negative `amount` will reduce the `amount_due` on the invoice.',
				},
				currency: {
					type: 'string',
					format: 'currency',
					description:
						'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
				},
				customer: {
					type: 'string',
					description: 'The ID of the customer to bill for this invoice item.',
					maxLength: 5000,
				},
				customer_account: {
					type: 'string',
					description:
						'The ID of the account representing the customer to bill for this invoice item.',
					maxLength: 5000,
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.',
					maxLength: 5000,
				},
				discountable: {
					type: 'boolean',
					description:
						'Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items.',
				},
				discounts: {
					description:
						'The coupons and promotion codes to redeem into discounts for the invoice item or invoice line item.',
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'object',
								properties: {
									coupon: {
										type: 'string',
										description:
											'ID of the coupon to create a new discount for.',
										maxLength: 5000,
									},
									discount: {
										type: 'string',
										description:
											'ID of an existing discount on the object (or one of its ancestors) to reuse.',
										maxLength: 5000,
									},
									promotion_code: {
										type: 'string',
										description:
											'ID of the promotion code to create a new discount for.',
										maxLength: 5000,
									},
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
				invoice: {
					type: 'string',
					description:
						"The ID of an existing invoice to add this invoice item to. For subscription invoices, when left blank, the invoice item will be added to the next upcoming scheduled invoice. For standalone invoices, the invoice item won't be automatically added unless you pass `pending_invoice_item_behavior: 'include'` when creating the invoice. This is useful when adding invoice items in response to an invoice.created webhook. You can only add invoice items to draft invoices and there is a maximum of 250 items per invoice.",
					maxLength: 5000,
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				period: {
					type: 'object',
					description:
						'The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.',
					required: ['end', 'start'],
					properties: {
						end: {
							type: 'integer',
							format: 'unix-time',
							description:
								'The end of the period, which must be greater than or equal to the start. This value is inclusive.',
						},
						start: {
							type: 'integer',
							format: 'unix-time',
							description: 'The start of the period. This value is inclusive.',
						},
					},
				},
				price_data: {
					type: 'object',
					description:
						'Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.',
					required: ['currency', 'product'],
					properties: {
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
						},
						product: {
							type: 'string',
							description:
								'The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.',
							maxLength: 5000,
						},
						tax_behavior: {
							type: 'string',
							description:
								'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
							enum: ['exclusive', 'inclusive', 'unspecified'],
						},
						unit_amount: {
							type: 'integer',
							description:
								'A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.',
						},
						unit_amount_decimal: {
							type: 'string',
							format: 'decimal',
							description:
								'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
						},
					},
				},
				pricing: {
					type: 'object',
					description: 'The pricing information for the invoice item.',
					properties: {
						price: {
							type: 'string',
							description: 'The ID of the price object.',
							maxLength: 5000,
						},
					},
				},
				quantity: {
					type: 'integer',
					description:
						'Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.',
				},
				quantity_decimal: {
					type: 'string',
					format: 'decimal',
					description:
						'Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.',
				},
				subscription: {
					type: 'string',
					description:
						'The ID of a subscription to add this invoice item to. When left blank, the invoice item is added to the next upcoming scheduled invoice. When set, scheduled invoices for subscriptions other than the specified subscription will ignore the invoice item. Use this when you want to express that an invoice item has been accrued within the context of a particular subscription. You can use this parameter with either `customer` or `customer_account`. The subscription must belong to the customer you specify.',
					maxLength: 5000,
				},
				tax_behavior: {
					type: 'string',
					description:
						'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
					enum: ['exclusive', 'inclusive', 'unspecified'],
				},
				tax_code: {
					description:
						'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				tax_rates: {
					type: 'array',
					description:
						'The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item.',
					items: { type: 'string', maxLength: 5000 },
				},
				unit_amount_decimal: {
					type: 'string',
					format: 'decimal',
					description:
						'The decimal unit amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. This `unit_amount_decimal` will be multiplied by the quantity to get the full amount. Passing in a negative `unit_amount_decimal` will reduce the `amount_due` on the invoice. Accepts at most 12 decimal places.',
				},
			},
			required: [],
		},
		output: { $ref: 'invoiceitem' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoiceitems.delete': () => ({
		id: 'invoiceitems.delete',
		method: 'DELETE',
		path: '/v1/invoiceitems/{invoiceitem}',
		request: 'none',
		response: 'json',
		fields: [['invoiceitem', 'path', 'invoiceitem']],
		input: {
			type: 'object',
			properties: {
				invoiceitem: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['invoiceitem'],
		},
		output: { $ref: 'deleted_invoiceitem' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoiceitems.get': () => ({
		id: 'invoiceitems.get',
		method: 'GET',
		path: '/v1/invoiceitems/{invoiceitem}',
		request: 'none',
		response: 'json',
		fields: [
			['expand', 'query', 'expand'],
			['invoiceitem', 'path', 'invoiceitem'],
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
				invoiceitem: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['invoiceitem'],
		},
		output: { $ref: 'invoiceitem' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoiceitems.list': () => ({
		id: 'invoiceitems.list',
		method: 'GET',
		path: '/v1/invoiceitems',
		request: 'none',
		response: 'json',
		fields: [
			['created', 'query', 'created'],
			['customer', 'query', 'customer'],
			['customer_account', 'query', 'customer_account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['invoice', 'query', 'invoice'],
			['limit', 'query', 'limit'],
			['pending', 'query', 'pending'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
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
					description:
						'Only return invoice items that were created during the given date interval.',
				},
				customer: {
					type: 'string',
					maxLength: 5000,
					description:
						'The identifier of the customer whose invoice items to return. If none is provided, returns all invoice items.',
				},
				customer_account: {
					type: 'string',
					maxLength: 5000,
					description:
						'The identifier of the account representing the customer whose invoice items to return. If none is provided, returns all invoice items.',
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
				invoice: {
					type: 'string',
					maxLength: 5000,
					description:
						'Only return invoice items belonging to this invoice. If none is provided, all invoice items will be returned. If specifying an invoice, no customer identifier is needed.',
				},
				limit: {
					type: 'integer',
					description:
						'A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.',
				},
				pending: {
					type: 'boolean',
					description:
						'Set to `true` to only show pending invoice items, which are not yet attached to any invoices. Set to `false` to only show invoice items already attached to invoices. If unspecified, no filter is applied.',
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
				data: { type: 'array', items: { $ref: 'invoiceitem' } },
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
					pattern: '^/v1/invoiceitems',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'invoiceitems.update': () => ({
		id: 'invoiceitems.update',
		method: 'POST',
		path: '/v1/invoiceitems/{invoiceitem}',
		request: 'form',
		response: 'json',
		fields: [
			['invoiceitem', 'path', 'invoiceitem'],
			['amount', 'body', 'amount'],
			['description', 'body', 'description'],
			['discountable', 'body', 'discountable'],
			['discounts', 'body', 'discounts'],
			['expand', 'body', 'expand'],
			['invoicing_rules', 'body', 'invoicing_rules'],
			['metadata', 'body', 'metadata'],
			['period', 'body', 'period'],
			['price_data', 'body', 'price_data'],
			['pricing', 'body', 'pricing'],
			['quantity', 'body', 'quantity'],
			['quantity_decimal', 'body', 'quantity_decimal'],
			['tax_behavior', 'body', 'tax_behavior'],
			['tax_code', 'body', 'tax_code'],
			['tax_rates', 'body', 'tax_rates'],
			['unit_amount_decimal', 'body', 'unit_amount_decimal'],
		],
		input: {
			type: 'object',
			properties: {
				invoiceitem: { type: 'string', maxLength: 5000 },
				amount: {
					type: 'integer',
					description:
						"The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. If you want to apply a credit to the customer's account, pass a negative amount.",
				},
				description: {
					type: 'string',
					description:
						'An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.',
					maxLength: 5000,
				},
				discountable: {
					type: 'boolean',
					description:
						'Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items. Cannot be set to true for prorations.',
				},
				discounts: {
					description:
						'The coupons, promotion codes & existing discounts which apply to the invoice item or invoice line item. Item discounts are applied before invoice discounts. Pass an empty string to remove previously-defined discounts.',
					anyOf: [
						{
							type: 'array',
							items: {
								type: 'object',
								properties: {
									coupon: {
										type: 'string',
										description:
											'ID of the coupon to create a new discount for.',
										maxLength: 5000,
									},
									discount: {
										type: 'string',
										description:
											'ID of an existing discount on the object (or one of its ancestors) to reuse.',
										maxLength: 5000,
									},
									promotion_code: {
										type: 'string',
										description:
											'ID of the promotion code to create a new discount for.',
										maxLength: 5000,
									},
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
				invoicing_rules: {
					type: 'string',
					description:
						'Pass an empty string to remove previously-defined invoicing rules. Setting invoicing rules is not supported.',
					enum: [''],
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				period: {
					type: 'object',
					description:
						'The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.',
					required: ['end', 'start'],
					properties: {
						end: {
							type: 'integer',
							format: 'unix-time',
							description:
								'The end of the period, which must be greater than or equal to the start. This value is inclusive.',
						},
						start: {
							type: 'integer',
							format: 'unix-time',
							description: 'The start of the period. This value is inclusive.',
						},
					},
				},
				price_data: {
					type: 'object',
					description:
						'Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.',
					required: ['currency', 'product'],
					properties: {
						currency: {
							type: 'string',
							format: 'currency',
							description:
								'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
						},
						product: {
							type: 'string',
							description:
								'The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.',
							maxLength: 5000,
						},
						tax_behavior: {
							type: 'string',
							description:
								'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
							enum: ['exclusive', 'inclusive', 'unspecified'],
						},
						unit_amount: {
							type: 'integer',
							description:
								'A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.',
						},
						unit_amount_decimal: {
							type: 'string',
							format: 'decimal',
							description:
								'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
						},
					},
				},
				pricing: {
					type: 'object',
					description: 'The pricing information for the invoice item.',
					properties: {
						price: {
							type: 'string',
							description: 'The ID of the price object.',
							maxLength: 5000,
						},
					},
				},
				quantity: {
					type: 'integer',
					description:
						'Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.',
				},
				quantity_decimal: {
					type: 'string',
					format: 'decimal',
					description:
						'Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.',
				},
				tax_behavior: {
					type: 'string',
					description:
						'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
					enum: ['exclusive', 'inclusive', 'unspecified'],
				},
				tax_code: {
					description:
						'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
					anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
				},
				tax_rates: {
					description:
						'The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item. Pass an empty string to remove previously-defined tax rates.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
				unit_amount_decimal: {
					type: 'string',
					format: 'decimal',
					description:
						'The decimal unit amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. This `unit_amount_decimal` will be multiplied by the quantity to get the full amount. Passing in a negative `unit_amount_decimal` will reduce the `amount_due` on the invoice. Accepts at most 12 decimal places.',
				},
			},
			required: ['invoiceitem'],
		},
		output: { $ref: 'invoiceitem' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.addLines': () => ({
		id: 'invoices.addLines',
		method: 'POST',
		path: '/v1/invoices/{invoice}/add_lines',
		request: 'form',
		response: 'json',
		fields: [
			['invoice', 'path', 'invoice'],
			['expand', 'body', 'expand'],
			['invoice_metadata', 'body', 'invoice_metadata'],
			['lines', 'body', 'lines'],
		],
		input: {
			type: 'object',
			properties: {
				invoice: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				invoice_metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				lines: {
					type: 'array',
					description: 'The line items to add.',
					items: {
						type: 'object',
						properties: {
							amount: {
								type: 'integer',
								description:
									"The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. If you want to apply a credit to the customer's account, pass a negative amount.",
							},
							description: {
								type: 'string',
								description:
									'An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.',
								maxLength: 5000,
							},
							discountable: {
								type: 'boolean',
								description:
									'Controls whether discounts apply to this line item. Defaults to false for prorations or negative line items, and true for all other line items. Cannot be set to true for prorations.',
							},
							discounts: {
								description:
									'The coupons, promotion codes & existing discounts which apply to the line item. Item discounts are applied before invoice discounts. Pass an empty string to remove previously-defined discounts.',
								anyOf: [
									{
										type: 'array',
										items: {
											type: 'object',
											properties: {
												coupon: {
													type: 'string',
													description:
														'ID of the coupon to create a new discount for.',
													maxLength: 5000,
												},
												discount: {
													type: 'string',
													description:
														'ID of an existing discount on the object (or one of its ancestors) to reuse.',
													maxLength: 5000,
												},
												promotion_code: {
													type: 'string',
													description:
														'ID of the promotion code to create a new discount for.',
													maxLength: 5000,
												},
											},
										},
									},
									{ type: 'string', enum: [''] },
								],
							},
							invoice_item: {
								type: 'string',
								description:
									'ID of an unassigned invoice item to assign to this invoice. If not provided, a new item will be created.',
								maxLength: 5000,
							},
							metadata: {
								description:
									'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
								anyOf: [
									{ type: 'object', additionalProperties: { type: 'string' } },
									{ type: 'string', enum: [''] },
								],
							},
							period: {
								type: 'object',
								description:
									'The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.',
								required: ['end', 'start'],
								properties: {
									end: {
										type: 'integer',
										format: 'unix-time',
										description:
											'The end of the period, which must be greater than or equal to the start. This value is inclusive.',
									},
									start: {
										type: 'integer',
										format: 'unix-time',
										description:
											'The start of the period. This value is inclusive.',
									},
								},
							},
							price_data: {
								type: 'object',
								description:
									'Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.',
								required: ['currency'],
								properties: {
									currency: {
										type: 'string',
										format: 'currency',
										description:
											'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
									},
									product: {
										type: 'string',
										description:
											'The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to. One of `product` or `product_data` is required.',
										maxLength: 5000,
									},
									product_data: {
										type: 'object',
										description:
											'Data used to generate a new [Product](https://docs.stripe.com/api/products) object inline. One of `product` or `product_data` is required.',
										required: ['name'],
										properties: {
											description: {
												type: 'string',
												description:
													"The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
												maxLength: 40000,
											},
											images: {
												type: 'array',
												description:
													'A list of up to 8 URLs of images for this product, meant to be displayable to the customer.',
												items: { type: 'string' },
											},
											metadata: {
												type: 'object',
												description:
													'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
												additionalProperties: { type: 'string' },
											},
											name: {
												type: 'string',
												description:
													"The product's name, meant to be displayable to the customer.",
												maxLength: 5000,
											},
											tax_code: {
												type: 'string',
												description:
													'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
												maxLength: 5000,
											},
											tax_details: {
												type: 'object',
												description:
													'Tax details for this product, including the [tax code](https://docs.stripe.com/tax/tax-codes) and an optional performance location.',
												properties: {
													performance_location: {
														type: 'string',
														description:
															'A tax location ID. Depending on the [tax code](https://docs.stripe.com/tax/tax-for-tickets/reference/tax-location-performance), this is required, optional, or not supported.',
														maxLength: 5000,
													},
													tax_code: {
														description:
															'A [tax code](https://docs.stripe.com/tax/tax-categories) ID.',
														anyOf: [
															{ type: 'string' },
															{ type: 'string', enum: [''] },
														],
													},
												},
											},
											unit_label: {
												type: 'string',
												description:
													"A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.",
												maxLength: 12,
											},
										},
									},
									tax_behavior: {
										type: 'string',
										description:
											'Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.',
										enum: ['exclusive', 'inclusive', 'unspecified'],
									},
									unit_amount: {
										type: 'integer',
										description:
											'A non-negative integer in cents (or local equivalent) representing how much to charge. One of `unit_amount` or `unit_amount_decimal` is required.',
									},
									unit_amount_decimal: {
										type: 'string',
										format: 'decimal',
										description:
											'Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.',
									},
								},
							},
							pricing: {
								type: 'object',
								description: 'The pricing information for the invoice item.',
								properties: {
									price: {
										type: 'string',
										description: 'The ID of the price object.',
										maxLength: 5000,
									},
								},
							},
							quantity: {
								type: 'integer',
								description:
									'Non-negative integer. The quantity of units for the line item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.',
							},
							quantity_decimal: {
								type: 'string',
								format: 'decimal',
								description:
									'Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.',
							},
							tax_amounts: {
								description:
									'A list of up to 20 tax amounts for this line item. This can be useful if you calculate taxes on your own or use a third-party to calculate them. You cannot set tax amounts if any line item has [tax_rates](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-tax_rates) or if the invoice has [default_tax_rates](https://docs.stripe.com/api/invoices/object#invoice_object-default_tax_rates) or uses [automatic tax](https://docs.stripe.com/tax/invoicing). Pass an empty string to remove previously defined tax amounts.',
								anyOf: [
									{
										type: 'array',
										items: {
											type: 'object',
											required: ['amount', 'tax_rate_data', 'taxable_amount'],
											properties: {
												amount: {
													type: 'integer',
													description:
														'The amount, in cents (or local equivalent), of the tax.',
												},
												tax_rate_data: {
													type: 'object',
													description:
														'Data to find or create a TaxRate object. Stripe automatically creates or reuses a TaxRate object for each tax amount. If the `tax_rate_data` exactly matches a previous value, Stripe will reuse the TaxRate object. TaxRate objects created automatically by Stripe are immediately archived, do not appear in the line item’s `tax_rates`, and cannot be directly added to invoices, payments, or line items.',
													required: ['display_name', 'inclusive', 'percentage'],
													properties: {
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
															maxLength: 200,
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
															maxLength: 200,
														},
														jurisdiction_level: {
															type: 'string',
															description:
																'The level of the jurisdiction that imposes this tax rate.',
															enum: [
																'city',
																'country',
																'county',
																'district',
																'multiple',
																'state',
															],
														},
														percentage: {
															type: 'number',
															description:
																'The statutory tax rate percent. This field accepts decimal values between 0 and 100 inclusive with at most 4 decimal places. To accommodate fixed-amount taxes, set the percentage to zero. Stripe will not display zero percentages on the invoice unless the `amount` of the tax is also zero.',
														},
														state: {
															type: 'string',
															description:
																'[ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2:US), without country prefix. For example, "NY" for New York, United States.',
															maxLength: 5000,
														},
														tax_type: {
															type: 'string',
															description:
																'The high-level tax type, such as `vat` or `sales_tax`.',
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
												},
												taxability_reason: {
													type: 'string',
													description:
														'The reasoning behind this tax, for example, if the product is tax exempt.',
													enum: [
														'customer_exempt',
														'not_collecting',
														'not_subject_to_tax',
														'not_supported',
														'portion_product_exempt',
														'portion_reduced_rated',
														'portion_standard_rated',
														'product_exempt',
														'product_exempt_holiday',
														'proportionally_rated',
														'reduced_rated',
														'reverse_charge',
														'standard_rated',
														'taxable_basis_reduced',
														'zero_rated',
													],
												},
												taxable_amount: {
													type: 'integer',
													description:
														'The amount on which tax is calculated, in cents (or local equivalent).',
												},
											},
										},
									},
									{ type: 'string', enum: [''] },
								],
							},
							tax_rates: {
								description:
									'The tax rates which apply to the line item. When set, the `default_tax_rates` on the invoice do not apply to this line item. Pass an empty string to remove previously-defined tax rates.',
								anyOf: [
									{ type: 'array', items: { type: 'string', maxLength: 5000 } },
									{ type: 'string', enum: [''] },
								],
							},
						},
					},
				},
			},
			required: ['invoice', 'lines'],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
	'invoices.attachPayment': () => ({
		id: 'invoices.attachPayment',
		method: 'POST',
		path: '/v1/invoices/{invoice}/attach_payment',
		request: 'form',
		response: 'json',
		fields: [
			['invoice', 'path', 'invoice'],
			['expand', 'body', 'expand'],
			['payment_intent', 'body', 'payment_intent'],
			['payment_record', 'body', 'payment_record'],
		],
		input: {
			type: 'object',
			properties: {
				invoice: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				payment_intent: {
					type: 'string',
					description: 'The ID of the PaymentIntent to attach to the invoice.',
					maxLength: 5000,
				},
				payment_record: {
					type: 'string',
					description: 'The ID of the PaymentRecord to attach to the invoice.',
					maxLength: 5000,
				},
			},
			required: ['invoice'],
		},
		output: { $ref: 'invoice' },
		empty: false,
		bodyAlternatives: [],
	}),
};
